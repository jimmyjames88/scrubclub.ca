import type { APIRoute } from 'astro';
import { createHash } from 'node:crypto';
import { quoteServices } from '../../data/routes';
import { isValidMeasurement, quoteChoices, quoteCondition, quoteMeasurements } from '../../data/quote';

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
		name: get('name'), city: get('city'), service: get('service'), phone: get('phone'), email: get('email'),
		preference: get('preference'), timing: get('timing'), notes: get('notes'),
	};
	const { name, city, service, phone, email, preference, timing, notes } = values;
	const errors: Record<string, string> = {};
	const jobDetails = [...Object.entries(quoteChoices), ...Object.entries(quoteMeasurements)].map<{ label: string; value: string }>(([name, field]) => {
		const value = get(name);
		if ('options' in field && !field.options.some((option) => option === value)) {
			errors[name] = 'Choose one of the listed options.';
		}
		if ('min' in field && !isValidMeasurement(value, field)) {
			errors[name] = field.step === 1 ? `Enter a whole number from ${field.min} to ${field.max}.` : `Enter a number from ${field.min} to ${field.max} in increments of ${field.step}.`;
		}
		return { label: field.label, value };
	});
	const condition = get('condition');
	const { min, max } = quoteCondition;
	if (condition && (!/^\d+$/.test(condition) || Number(condition) < min || Number(condition) > max)) {
		errors.condition = `Choose a whole number from ${min} to ${max} for the condition.`;
	}
	jobDetails.push({ label: 'Current condition', value: condition ? `${condition}/${max} (${min} = light upkeep; ${max} = heavy buildup)` : '' });
	const selected = quoteServices.find(({ slug }) => slug === service);
	if (!name || name.length > 100) errors.name = 'Enter your name (up to 100 characters).';
	if (!city || city.length > 100) errors.city = 'Enter your city (up to 100 characters).';
	if (!selected) errors.service = 'Choose a service or select Not sure.';
	if (phone && (phone.length > 40 || !/^[+\d().\s-]+$/.test(phone) || !/^\d{7,15}$/.test(phone.replace(/\D/g, '')))) errors.phone = 'Enter a valid phone number.';
	if (email && (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))) errors.email = 'Enter a valid email address.';
	if (!phone && !email) errors[preference === 'email' ? 'email' : 'phone'] = 'Enter a phone number or email address so we can reply.';
	if (preference === 'phone' && !phone) errors.phone = 'Enter a phone number for your preferred contact method.';
	else if (preference === 'email' && !email) errors.email = 'Enter an email address for your preferred contact method.';
	else if (preference && preference !== 'phone' && preference !== 'email') errors.preference = 'Choose Phone, Email, or No preference.';
	if (timing.length > 150) errors.timing = 'Use 150 characters or fewer for timing.';
	if (notes.length > 1200) errors.notes = 'Use 1,200 characters or fewer for your notes.';
	return { values, jobDetails, errors, selected, spam: get('website') !== '' };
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
	const { values, jobDetails, errors, selected, spam } = validate(body);
	if (spam) return respond(400, 'We couldn’t accept your request. Please try again or call us.');
	if (!selected || Object.keys(errors).length) return respond(422, 'Please check the highlighted fields.', errors);

	const key = createHash('sha256').update(JSON.stringify({ values, jobDetails })).digest('hex');
	let delivery = deliveries.get(key);
	try {
		if (!delivery) {
			const { name, city, phone, email, preference, timing, notes } = values;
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
						`Name: ${name}`, `Community: ${city}`, `Service: ${selected.label}`,
						`Phone: ${phone || 'Not provided'}`, `Email: ${email || 'Not provided'}`,
						`Preferred contact: ${preference || 'No preference'}`,
						'', 'About the job:',
						...jobDetails.map(({ label, value }) => `${label}: ${value || 'Not provided'}`),
						`Preferred timing or deadline: ${timing || 'Not provided'}`,
						'', `Priorities or special requests: ${notes || 'Not provided'}`,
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
