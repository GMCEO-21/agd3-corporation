# AGD3 Corporation — Homepage

Vite + React + TypeScript + Tailwind CSS v4.

## Run it

```bash
npm install
npm run dev       # local dev server at http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve the built site locally
```

Requires Node 20.19+ (or 22.12+).

## Where things are

```
public/media/        photos, logos and videos (served as /media/...)
src/data/            all editable content (see below)
src/sections/        one component per page section, in page order
src/components/      sticky header, back-to-top button, video modal, footer
src/hooks/           useScrollNav (sticky header + progress ring logic)
src/lib/inquiry.ts   contact form submit (connect a form service here)
src/styles/index.css Tailwind setup, brand colors/fonts, animations
```

## Pages

| Address | File | Contents |
|---|---|---|
| `/` | `src/pages/HomePage.tsx` | Hero, stats, community cards, service shortcuts, Why AGD3 (with chairman quote), latest update, inquiry banner with hiring line |
| `/communities` | `src/pages/CommunitiesPage.tsx` | Community cards, video tours, turnovers |
| `/services` | `src/pages/ServicesPage.tsx` | All services; `/services#land` (or `#documents`, `#construction`, …) opens that service |
| `/about` | `src/pages/AboutPage.tsx` | Chairman's message, about, leadership, credentials, awards, life at AGD3 |
| `/news` | `src/pages/NewsPage.tsx` | All updates |
| `/careers` | `src/pages/CareersPage.tsx` | Open positions |
| `/contact` | `src/pages/ContactPage.tsx` | Inquiry form (Netlify Forms) and FAQs side by side |

Routing is a small built-in router (`src/lib/router.tsx`): use `<Link to="/about">` or `<Link to="/services#land">` for links between pages. Every menu item is its own page.
To add a page: create it in `src/pages/`, add a `case` in `src/App.tsx`, and add its title and description to `PAGES` in `src/data/site.ts`. The build uses `PAGES` for the sitemap and the HTML metadata served on direct visits to each route.
Netlify serves those built pages directly, so refreshing `/about` works.
Styles added in the seven-page update (page transition, focus ring, phone menu, layout fixes) are in `src/styles/pages.css`, loaded after `index.css`.

## Updating content

Most changes only need a data file:

| To change… | Edit |
|---|---|
| News in **Updates** | `src/data/updates.ts` (add new items at the top; photo in `public/media/`) |
| Open positions in **Careers** | `src/data/careers.ts` |
| **FAQs** | `src/data/faqs.ts` |
| Community cards | `src/data/communities.ts` |
| Video tours | `src/data/tours.ts` |
| Homeowner photo strip | `src/data/homeowners.ts` |
| Services accordion | `src/data/services.ts` |
| Stats bar numbers | `src/data/stats.ts` |
| Phone, email, menu items, page titles | `src/data/site.ts` |
| Awards | `src/data/awards.ts` |

## Styling notes

- Brand colors are Tailwind theme colors: `navy`, `navy-2`, `gold`, `brand-red`, `mist`, `line` (e.g. `bg-gold`, `text-navy-2`).
- Fonts: `font-sans` (Manrope) and `font-display` (Bricolage Grotesque).
- Tailwind's Preflight reset is intentionally not imported, so the page matches the approved design exactly.
- Animations, hover effects and a few responsive layouts are named classes in `src/styles/index.css` (`@layer components`).

## Before going live

- `netlify.toml` enables indexing for `https://agd3corporation.com` in production. Local builds, Deploy Previews, and branch deploys use `noindex`.
- After the production deploy, submit `https://agd3corporation.com/sitemap.xml` in Google Search Console. Use URL Inspection to test the homepage and request indexing.
- Contact form uses Netlify Forms (form name `inquiry`). Enable form detection and set up email notifications in Netlify → Forms.
- The full tour videos (`public/media/tour.mp4`, `dum-tour.mp4`) are large; consider hosting them on a video/CDN service and updating `src/data/tours.ts`.

## Deploying

Netlify: `netlify.toml` is included (build `npm run build`, publish `dist`).
Vercel: framework preset "Vite" works with the defaults.
