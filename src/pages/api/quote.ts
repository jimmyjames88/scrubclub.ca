import type { APIRoute } from 'astro';
import { createHash } from 'node:crypto';
import { quoteServices } from '../../data/routes';
import { quoteCondition, quoteFrequencyOptions } from '../../data/quote';

export const prerender = false;

const windowMs = 10 * 60 * 1000;
const bodyLimit = 24 * 1024;
const attempts = new Map<string, number>();
const deliveries = new Map<string, Promise<void>>();
let windowEnd = 0;
let total = 0;

function respond(status: number, message: string, errors?: Record<string, string>) {
	return Response.json({ message, ...(errors && { errors }) }, { status, headers: { 'Cache-Control': 'no-store' } });
}

async function readBody(request: Request) {
	const reader = request.body?.getReader();
	if (!reader) return '';
	const decoder = new TextDecoder();
	let size = 0;
	let body = '';
	while (true) {
		const { done, value } = await reader.read();
		if (done) return body + decoder.decode();
		size += value.byteLength;
		if (size > bodyLimit) {
			await reader.cancel();
			return undefined;
		}
		body += decoder.decode(value, { stream: true });
	}
}

function validate(body: string) {
	const params = new URLSearchParams(body);
	const get = (field: string) => (params.get(field) ?? '').trim();
	const values = {
		firstName: get('firstName'), lastName: get('lastName'), service: get('service'),
		frequency: get('frequency'), condition: get('condition'), phone: get('phone'),
		email: get('email'), notes: get('notes'),
	};
	const { firstName, lastName, service, frequency, condition, phone, email, notes } = values;
	const errors: Record<string, string> = {};
	if (!quoteFrequencyOptions.some((option) => option === frequency)) errors.frequency = 'Choose one of the listed frequencies.';
	const { min, max } = quoteCondition;
	if (!/^\d+$/.test(condition) || Number(condition) < min || Number(condition) > max) {
		errors.condition = `Choose a whole number from ${min} to ${max} for the condition.`;
	}
	const selected = quoteServices.find(({ slug }) => slug === service);
	if (!firstName || firstName.length > 100) errors.firstName = 'Enter your first name (up to 100 characters).';
	if (!lastName || lastName.length > 100) errors.lastName = 'Enter your last name (up to 100 characters).';
	if (!selected) errors.service = 'Choose a service or select Not sure.';
	if (notes.length > 1200) errors.notes = 'Use 1,200 characters or fewer for your notes.';
	if (phone && (phone.length > 40 || !/^[+\d().\s-]+$/.test(phone) || !/^\d{7,15}$/.test(phone.replace(/\D/g, '')))) errors.phone = 'Enter a valid phone number.';
	if (email && (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))) errors.email = 'Enter a valid email address.';
	if (!phone && !email) errors.phone = 'Enter a phone number or email address so we can reply.';
	return { values, errors, selected, spam: get('website') !== '' };
}

export const POST: APIRoute = async ({ request, url, clientAddress }) => {
	const { QUOTE_FORM_ENABLED, RESEND_API_KEY, QUOTE_FROM, QUOTE_TO } = process.env;
	if (QUOTE_FORM_ENABLED !== 'true') return respond(503, 'Online quote requests are unavailable. Please call us.');
	if (!RESEND_API_KEY?.trim() || !QUOTE_FROM?.trim() || !QUOTE_TO?.trim()) {
		console.error('Quote delivery is enabled but Resend configuration is missing.');
		return respond(503, 'Online quote requests are unavailable. Please call us.');
	}
	if (request.headers.get('origin') !== url.origin) return respond(403, 'Please submit your request using the quote form on our website.');
	if (request.headers.get('content-type')?.split(';')[0] !== 'application/x-www-form-urlencoded') {
		return respond(415, 'Please submit your request using the quote form on our website.');
	}

	const now = Date.now();
	if (now >= windowEnd) {
		windowEnd = now + windowMs;
		attempts.clear();
		deliveries.clear();
		total = 0;
	}
	const attempt = attempts.get(clientAddress) ?? 0;
	if (attempt >= 8 || total >= 120) return respond(429, 'Too many requests. Please wait a few minutes or call us.');
	attempts.set(clientAddress, attempt + 1);
	total += 1;

	let body: string | undefined;
	try {
		body = await readBody(request);
	} catch {
		return respond(400, 'We couldn’t read your request. Please try again or call us.');
	}
	if (body === undefined) return respond(413, 'Your request is too large. Please shorten your notes and try again.');
	const { values, errors, selected, spam } = validate(body);
	if (spam) return respond(400, 'We couldn’t accept your request. Please try again or call us.');
	if (!selected || Object.keys(errors).length) return respond(422, 'Please check the highlighted fields.', errors);

	const key = createHash('sha256').update(JSON.stringify(values)).digest('hex');
	let delivery = deliveries.get(key);
	try {
		if (!delivery) {
			const { firstName, lastName, frequency, condition, phone, email, notes } = values;
			delivery = fetch('https://api.resend.com/emails', {
				method: 'POST',
				headers: {
					Authorization: `Bearer ${RESEND_API_KEY.trim()}`,
					'Content-Type': 'application/json',
				},
				body: JSON.stringify({
					from: QUOTE_FROM.trim(),
					to: QUOTE_TO.trim(),
					subject: `Scrub Club quote request: ${selected.label}`,
					text: [
						`Name: ${firstName} ${lastName}`, `Type of cleaning: ${selected.label}`,
						`Frequency: ${frequency}`,
						`Phone: ${phone || 'Not provided'}`, `Email: ${email || 'Not provided'}`,
						`Current condition: ${condition}/${quoteCondition.max} (${quoteCondition.min} = light upkeep; ${quoteCondition.max} = heavy buildup)`,
						`Anything else we should know: ${notes || 'Not provided'}`,
					].join('\n'),
				}),
				signal: AbortSignal.timeout(8000),
				redirect: 'error',
			}).then(async (response) => {
				if (!response.ok) throw response;
				const result: unknown = await response.json();
				if (!result || typeof result !== 'object' || !('id' in result) || typeof result.id !== 'string' || !result.id) {
					throw new Error('Resend did not return an email ID');
				}
			});
			deliveries.set(key, delivery);
		}
		await delivery;
		return respond(200, 'We received your request. We’ll contact you to talk through the details. This is not a booking.');
	} catch (error) {
		if (deliveries.get(key) === delivery) deliveries.delete(key);
		const reason = error instanceof Response ? `HTTP ${error.status}` : error instanceof Error ? error.name : 'Unknown error';
		console.error('Resend delivery failed for a quote request.', reason);
		return respond(502, 'We couldn’t send your request. Please try again or call us.');
	}
};
