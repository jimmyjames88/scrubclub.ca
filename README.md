# Scrub Club

Astro site for Scrub Club’s residential and commercial cleaning services in the Calgary area.

## Development

[.env.example](./.env.example) lists the application settings. For local setup, copy it to `.env` if you do not already have one. Quote delivery and analytics are disabled by default. The quote endpoint reads `process.env`, so make sure its settings are loaded into the server process when testing email delivery. For deployment, configure the values in Vercel rather than committing a populated environment file.

```powershell
npm install
npm run astro -- dev --background
npm run astro -- dev status
npm run astro -- dev stop
npm run build
```

## Deploying to Vercel

Use the **Astro** framework preset, `npm run build`, and no Output Directory override. The Vercel adapter generates `.vercel/output/` with prerendered marketing pages, routing for the legacy redirects, and a serverless function for `/api/quote`. Use the deployment’s `.vercel.app` address to verify routing before switching the custom domain.

### Google Analytics

1. In the GA4 web stream, turn off **Enhanced measurement** so it doesn't collect automatic form or outbound-link events alongside the site's explicit events.
2. Set `PUBLIC_GA_MEASUREMENT_ID` to your `G-...` measurement ID in Vercel's **Production** environment and redeploy. Keep access to Vercel system environment variables enabled so the build can read `VERCEL_ENV`. The tag is omitted from development and Preview builds and won't load on `.vercel.app` URLs. Leave the ID unset to disable analytics.
3. Use GA4 Realtime or DebugView to verify the events below on `scrubclub.ca`, then mark `generate_lead` as a key event. Treat clicks as intent, not completed calls or bookings; mark them separately as key events only if you want to report those actions as such.

| Event | When it fires |
| --- | --- |
| `generate_lead` | The quote API confirms a successful submission from the homepage or Contact. |
| `phone_click` | A visitor clicks a Scrub Club phone link. |
| `booking_link_click` | A visitor clicks through to the returning-client BookingKoala page. |

Page views omit URL queries and fragments. Referrers are reduced to the origin, and quote entries are never attached to analytics events.

## Updating the site

- `src/pages/index.astro` assembles the homepage and its marketing sections.
- The homepage uses the animated `src/components/Hero.astro`. About uses `src/components/PhotoHero.astro` with page-specific copy. To switch the homepage to the photo hero, point the homepage’s `Hero` import to `src/components/PhotoHero.astro` without passing About’s props.
- The homepage hero centers the introduction above stacked Google reviews on the left and the quote form on the right. On smaller screens the reviews appear above the form in a swipeable slider that advances every six seconds. Manual navigation pauses rotation; reduced-motion users navigate manually.
- `src/components/` contains the reusable `Section`, `SectionHeading`, `Button`, `Badge`, and `Card` components, along with the site header, footer, and illustrated hero. `Section` and `SectionHeading` should use the same `id` so the section has an accessible heading. Use the optional `eyebrow` prop to show a badge above the title.
- Use `Heading.astro` for standalone headings, for example `<Heading level={3}>Title</Heading>`. Choose `level` for the document outline (`1`–`6`), and use `variant` only when the visual style should differ from the default for that level. Keep section titles in `SectionHeading`, which uses `Heading` internally.
- `Button` supports `primary`, `navy`, `cyan`, `purple`, and `outline` variants. The commercial proposal link uses `variant="purple"`.
- Import Lucide icons as named Astro components from `@lucide/astro`. Hide decorative icons from assistive technology when adjacent text already conveys their meaning.
- Tailwind CSS runs through Astro’s Vite plugin. `src/styles/global.css` defines the theme tokens and base typography. Prefer standard utilities such as `text-sm`, `leading-snug`, and `gap-2` in Astro templates. Keep arbitrary values for cases where the standard scale would change a deliberate design or behavior. Keep variant classes as complete strings so Tailwind can detect them. The illustrated hero’s custom animation keyframes live in `src/components/HeroArt.astro`.
- `src/data/homepage.ts` owns the phone number, Google rating, service areas, and service card content. `src/data/routes.ts` owns the shared navigation and quote service options; `src/data/residential.ts` contains the residential detail copy. `src/data/photos.ts` holds the alt text and exact pixel dimensions of the optimized stock WebPs in `public/services/`. Use the WebP copies in page markup and keep any source originals outside `public/`.
- Give each indexable page a distinct search title and description that match its service and visible copy. Use Calgary where it helps orient the reader, and link to the Contact page’s service-area section instead of repeating the full list on each service page. The homepage, Contact, footer, and structured data share the service areas in `src/data/homepage.ts`.
- `SiteLayout` generates canonical, Open Graph, and Twitter/X tags; pass `socialImage` to use a page-specific photo. `src/data/seo.ts` places Scrub Club’s Schema.org `Organization` data on the homepage, and generates service and breadcrumb data for the relevant pages. Service markup identifies Scrub Club as the referral agency, and the organization markup lists Alberta communities rather than a street address. Use `LocalBusiness` markup only if a physical business address can be provided; the Calgary map shows service-area context, not an office.
- House Cleaning has a dedicated template at `src/pages/residential/house-cleaning.astro`. Keep its `#membership` anchor for the `/recurring-service` redirect. Deep Cleaning, Move-In & Move-Out Cleaning, and Short-Term Rental Cleaning follow the same section order in `src/pages/residential/[service].astro`, with per-service content in `src/data/residential.ts`. The residential overview and detail pages share `src/components/Questions.astro` for their FAQs.
- House Cleaning, Deep Cleaning, and Move-In & Move-Out Cleaning share an expandable checklist and print layout in `src/components/CleaningChecklist.astro`. Keep the checklist directly inside the `#scope` section’s content wrapper so print mode can hide the rest of the page. Select **Print checklist** to print the tasks with empty boxes to mark by hand, or save them as a PDF through the browser.
- Commercial follows the residential service-page layout and reuses the process, FAQ, and review components. Its workplace cards are examples for scoping a quote, not a fixed checklist of inclusions.
- `src/data/reviews.ts` contains the attributed Google review excerpts shown by `src/components/ReviewCards.astro`. Each review section displays three excerpts; residential pages use service-relevant reviews, while Commercial uses general excerpts without house or home references because no workplace-specific review is available. Add individual star ratings only for reviews verified at that rating.

## Quote form and launch

The homepage and Contact share `HeroQuoteForm.astro`. Contact places the form inside its hero at `#quote-form`, beside the call button and introduction on desktop and below them on mobile. **Continue** advances through service and space details, job details, and contact details without sending anything. **Submit** on the third step sends the entire request to `/api/quote/` for personal follow-up, not a confirmed booking. Visitors can call if online submission is unavailable. Returning clients can use the separate hosted BookingKoala booking link. The embedded Google map shows the Calgary area, not an office address.

Service, bedroom and bathroom counts, square footage, frequency, property type, furnishing, pets, name, city, and at least one contact method are required and validated on the server. Frequency defaults to “Other or not sure.” The condition slider defaults to 5 and shifts from green at 1 (light upkeep) to red at 10 (heavy buildup); timing and special requests are optional.

1. Confirm the residential checklists and exclusions with the owner, and have the Privacy Policy reviewed before launch. Verify legacy customer account and booking URLs with the host separately before switching production traffic.
2. Verify a sender domain in Resend and create a sending API key. Set `RESEND_API_KEY`, `QUOTE_FROM` (on the verified domain), and `QUOTE_TO` (the receiving inbox) in the **server runtime**. Keep the key out of source control and never prefix it with `PUBLIC_`. Test receipt using non-customer data before launch.
3. Set `QUOTE_FORM_ENABLED=true` **at runtime** to accept submissions once the Privacy Policy and email delivery are approved. Configure the variables for the intended Vercel environment and redeploy after changing them. Do not send live inquiry details to analytics. For quote testing on a staging domain, add that specific hostname to the Astro allowlist. For local quote testing, use `http://localhost:<port>` as the browser origin.
