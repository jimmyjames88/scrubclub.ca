import { phone, serviceAreas } from './homepage';
import { commercial, navigation, residential } from './routes';

export const siteName = 'Scrub Club';

export function getStructuredData(canonical: URL, description: string) {
	const url = (path: string) => new URL(path, canonical).href;
	const path = canonical.pathname.replace(/\/?$/, '/');
	const businessRef = { '@id': url('/#business') };
	const province = {
		'@type': 'AdministrativeArea',
		name: 'Alberta',
		containedInPlace: { '@type': 'Country', name: 'Canada' },
	};
	const areaServed = serviceAreas.map((name) => ({ '@type': 'City', name, containedInPlace: province }));
	const business = {
		'@type': 'LocalBusiness',
		...businessRef,
		name: siteName,
		url: url('/'),
		description: 'Calgary cleaning referral agency connecting households and businesses with vetted, insured cleaners.',
		telephone: phone.href.slice('tel:'.length),
		logo: url('/new-logo-house-minimal.png'),
		areaServed,
	};
	const context = 'https://schema.org';
	if (path === '/') {
		return {
			'@context': context,
			'@graph': [business, {
				'@type': 'WebSite',
				'@id': url('/#website'),
				name: siteName,
				url: url('/'),
				inLanguage: 'en-CA',
				publisher: businessRef,
			}],
		};
	}

	const residentialService = residential.children.find(({ href }) => href === path);
	const page = residentialService ?? navigation.find(({ href }) => href === path);
	if (!page) return undefined;

	const crumbs = [{ label: 'Home', href: '/' }, ...(residentialService ? [residential] : []), page];
	const breadcrumbs = {
		'@type': 'BreadcrumbList',
		itemListElement: crumbs.map(({ label, href }, index) => ({
			'@type': 'ListItem',
			position: index + 1,
			name: label,
			item: index === crumbs.length - 1 ? canonical.href : url(href),
		})),
	};
	const serviceName = residentialService?.label ?? (path === commercial.href ? 'Office Cleaning & Janitorial Services' : undefined);
	const pageType = path === '/about/' ? 'AboutPage' : path === '/contact/' ? 'ContactPage' : undefined;
	const mainEntity = serviceName ? {
		'@type': 'Service',
		'@id': `${canonical.href}#service`,
		name: serviceName,
		url: canonical.href,
		description,
		broker: businessRef,
		areaServed,
	} : pageType ? {
		'@type': pageType,
		url: canonical.href,
		name: page.label,
		description,
		mainEntity: businessRef,
	} : undefined;

	return {
		'@context': context,
		'@graph': [business, breadcrumbs, ...(mainEntity ? [mainEntity] : [])],
	};
}
