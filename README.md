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
- The homepage uses the animated `src/components/Hero.astro`. To switch to the photo hero, point the homepage’s `Hero` import to `src/components/PhotoHero.astro`.
- `src/components/` contains the reusable `Section`, `SectionHeading`, `Button`, `Badge`, and `Card` components, along with the site header, footer, and illustrated hero. `Section` and `SectionHeading` should use the same `id` so the section has an accessible heading. Use the optional `eyebrow` prop to show a badge above the title.
- `Button` supports `primary`, `navy`, `cyan`, `purple`, and `outline` variants. The commercial proposal link uses `variant="purple"`.
- Import Lucide icons as named Astro components from `@lucide/astro`. Hide decorative icons from assistive technology when adjacent text already conveys their meaning.
- Tailwind CSS runs through Astro’s Vite plugin. `src/styles/global.css` defines the theme tokens and base typography; use Tailwind utilities in the Astro templates for layout and styling. Keep variant classes as complete strings so Tailwind can detect them. The illustrated hero’s custom animation keyframes live in `src/components/HeroArt.astro`.
- `src/data/homepage.ts` owns the phone number, Google rating, service areas, navigation links, and service card content. The photos in `public/services/` and the alternate hero photo at `public/clean-team.jpg` are cropped from the supplied mockups.
- The quote flow uses phone links; the site does not collect inquiries or support online booking. Confirm any rates, policy terms, or coverage claims with the business before adding them.
- `src/components/ReviewCards.astro` displays summaries of the customer stories published on the original Scrub Club homepage in the Why Scrub Club section. Keep the summaries attributed and avoid adding individual star ratings or verification badges without a source.
