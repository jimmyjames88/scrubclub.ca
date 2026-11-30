# Scrub Club

Astro landing page for Scrub Club’s residential and commercial cleaning services in the Calgary area.

## Development

```powershell
npm install
npm run astro -- dev --background
npm run astro -- dev status
npm run astro -- dev stop
npm run build
```

The production build is written to `dist/`.

## Updating the site

- `src/pages/index.astro` assembles the homepage and its marketing sections.
- `src/components/` contains the reusable `Section`, `SectionHeading`, `Button`, `Badge`, and `Card` components, along with the site header, footer, and illustrated hero. `Section` and `SectionHeading` should use the same `id` so the section has an accessible heading. Use the optional `eyebrow` prop to show a badge above the title.
- Import Lucide icons as named Astro components from `@lucide/astro`. Hide decorative icons from assistive technology when adjacent text already conveys their meaning.
- `src/styles/global.css` defines the shared colour palette and page shell. `src/data/homepage.ts` owns the phone number, navigation links, service descriptions, rates, and service card photo paths. The photos in `public/services/` and the Why Scrub Club photo at `public/clean-team.jpg` are cropped from the supplied mockups.
- The quote flow uses phone links; the site does not collect inquiries or support online booking. Confirm the concept’s published rates, reviews, guarantees, hours, and coverage with the business before deploying.
