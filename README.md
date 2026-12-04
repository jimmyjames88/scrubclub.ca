# Scrub Club

Astro site for Scrub Club’s residential and commercial cleaning services in the Calgary area.

## Development

```powershell
npm install
npm run astro -- dev --background
npm run astro -- dev status
npm run astro -- dev stop
npm run build
```

## Deploying to Vercel

Use the **Astro** framework preset, `npm run build`, and no Output Directory override. The Vercel adapter generates `.vercel/output/` with prerendered marketing pages, routing for the legacy redirects, and a serverless function for `/api/quote`. Use the deployment’s `.vercel.app` address to verify routing before switching the custom domain.

## Updating the site

- `src/pages/index.astro` assembles the homepage and its marketing sections.
- The homepage uses the animated `src/components/Hero.astro`. About uses `src/components/PhotoHero.astro` with page-specific copy. To switch the homepage to the photo hero, point the homepage’s `Hero` import to `src/components/PhotoHero.astro` without passing About’s props.
- `src/components/` contains the reusable `Section`, `SectionHeading`, `Button`, `Badge`, and `Card` components, along with the site header, footer, and illustrated hero. `Section` and `SectionHeading` should use the same `id` so the section has an accessible heading. Use the optional `eyebrow` prop to show a badge above the title.
- Use `Heading.astro` for standalone headings, for example `<Heading level={3}>Title</Heading>`. Choose `level` for the document outline (`1`–`6`), and use `variant` only when the visual style should differ from the default for that level. Keep section titles in `SectionHeading`, which uses `Heading` internally.
- `Button` supports `primary`, `navy`, `cyan`, `purple`, and `outline` variants. The commercial proposal link uses `variant="purple"`.
- Import Lucide icons as named Astro components from `@lucide/astro`. Hide decorative icons from assistive technology when adjacent text already conveys their meaning.
- Tailwind CSS runs through Astro’s Vite plugin. `src/styles/global.css` defines the theme tokens and base typography; use Tailwind utilities in the Astro templates for layout and styling. Keep variant classes as complete strings so Tailwind can detect them. The illustrated hero’s custom animation keyframes live in `src/components/HeroArt.astro`.
- `src/data/homepage.ts` owns the phone number, Google rating, service areas, and service card content. `src/data/routes.ts` owns the shared navigation and quote service options; `src/data/residential.ts` contains the residential detail copy. `src/data/photos.ts` holds the shared stock photo metadata for the optimized WebP copies in `public/services/`. The source PNGs remain in `public/`.
- Set a unique title and description in each page’s `SiteLayout` call. The layout generates canonical, Open Graph, and Twitter/X tags; pass `socialImage` to use a page-specific photo. `src/data/seo.ts` generates linked Schema.org business, service, and breadcrumb data for indexable pages. The business markup lists service areas rather than a street address; Google requires a physical address for its Local Business rich result, so don’t use the Calgary map as a substitute.
- House Cleaning has a dedicated template at `src/pages/residential/house-cleaning.astro`. Keep its `#membership` anchor for the `/recurring-service` redirect. Deep Cleaning, Move-In & Move-Out Cleaning, and Short-Term Rental Cleaning follow the same section order in `src/pages/residential/[service].astro`, with per-service content in `src/data/residential.ts`. The residential overview and detail pages share `src/components/Questions.astro` for their FAQs.
- House Cleaning, Deep Cleaning, and Move-In & Move-Out Cleaning share an expandable checklist and print layout in `src/components/CleaningChecklist.astro`. Keep the checklist directly inside the `#scope` section’s content wrapper so print mode can hide the rest of the page. Select **Print checklist** to print the same tasks or save them as a PDF through the browser.
- Commercial follows the residential service-page layout and reuses the process, FAQ, and review components. Its workplace cards are examples for scoping a quote, not a fixed checklist of inclusions.
- `src/components/ReviewCards.astro` displays summaries of the customer stories published on the original Scrub Club homepage in the Why Scrub Club section. Keep the summaries attributed and avoid adding individual star ratings or verification badges without a source.

## Quote form and launch

Contact is phone-first. The homepage and Contact share `HeroQuoteForm.astro` for choosing a service and adding optional job details. With online submissions disabled (the default), Contact uses these details to guide a call. Returning clients can use the separate hosted BookingKoala booking link. The embedded Google map shows the Calgary area, not an office address.

Both forms pass only the selected service, optional measurements, and frequency to Contact. When online requests are enabled, they lead to a separate step on Contact to collect contact information and send a request for personal follow-up, not a confirmed booking. The homepage itself does not send an inquiry or collect contact information.

The optional job details are validated on the server and included in the quote email. The condition scale runs from 1 (light upkeep) to 10 (heavy buildup throughout); room counts and size estimates refer to the space that needs cleaning.

1. Confirm the residential checklists and exclusions with the owner, and replace the noindex Terms and Privacy drafts with approved copy. Update sitemap inclusion when those pages are ready. Verify legacy customer account and booking URLs with the host separately before switching production traffic.
2. Choose a business-approved TLS SMTP relay and receiving inbox. Set `QUOTE_SMTP_URL` (`smtps://` or `smtp://` with STARTTLS), `QUOTE_FROM`, and `QUOTE_TO` in the **server runtime**. Keep relay credentials out of source control. The relay URL accepts an optional percent-encoded username and password. Test receipt using non-customer data before launch.
3. Set `PUBLIC_QUOTE_FORM_ENABLED=true` **at build time** to enable the fields, and `QUOTE_FORM_ENABLED=true` **at runtime** to accept submissions. Leave both unset until legal copy and delivery are approved. Configure the variables for the intended Vercel environment and redeploy after changing them. Do not send live inquiry details to analytics. For quote testing on a staging domain, add that specific hostname to the Astro allowlist. For local quote testing, use `http://localhost:<port>` as the browser origin.
