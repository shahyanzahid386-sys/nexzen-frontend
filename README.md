# Nexzen Digital — React + Vite + Tailwind CSS

A React rebuild of the original single-file Nexzen Digital site (`nexzen-frontend-v2`). The visual design,
palette (indigo `#635BFF`, cyan `#00D4FF`, coral, lime…), Montserrat typography, dark/light themes, copy and imagery
are carried over unchanged; only the architecture is new.

## Getting started

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in /dist
npm run preview   # serve the production build locally
```

Requires Node.js 20.19+ (a Vite 7 requirement).

## Stack

React 19 · Vite 7 · Tailwind CSS 4 (`@tailwindcss/vite`) · React Router DOM 7 · Framer Motion 12 · Lucide React

## Routes

| Path               | Page                                  |
| ------------------ | ------------------------------------- |
| `/`                | Home                                  |
| `/about`           | About                                 |
| `/services`        | Services                              |
| `/work`            | Work (category filter)                |
| `/work/:slug`      | Project detail                        |
| `/journal`         | Journal (category filter, newsletter) |
| `/journal/:slug`   | Article detail                        |
| `/contact`         | Contact (validated inquiry form)      |
| `*`                | 404 (also shown for unknown slugs)    |

## Structure

```
src/
  main.jsx · App.jsx          entry + route table
  index.css                   Tailwind import, design tokens, themes, a few component classes
  pages/                      one JSX file per page
  components/                 Navbar, Footer, Layout, Button, cards, forms, modal, Reveal…
  context/                    Theme, Toast, Inquiry (modal) providers
  data/                       projects, articles, services, site copy  ← edit content here
  hooks/usePageTitle.js
public/favicon.svg
```

## Editing content

* **Projects** → `src/data/projects.js` (the `slug` becomes the URL: `/work/<slug>`).
* **Articles** → `src/data/articles.js` (`slug` → `/journal/<slug>`).
* **Services, stats, copy** → `src/data/services.js`, `src/data/site.js`.

Images are the original remote Unsplash URLs stored in the data files. To self-host, drop files into
`src/assets/images/`, import them in the data file, and use the imported value in place of the URL.
Every image goes through `components/Img.jsx`, which swaps in a gradient placeholder if an image fails to load.

## Theming

Colors live in CSS variables in `src/index.css` (`:root` for dark, `[data-theme='light']` for light) and are exposed
to Tailwind as utilities: `bg-canvas`, `bg-surface`, `text-fg`, `text-fg-2`, `text-fg-3`, `border-line`,
`text-brand`, `text-aqua`, `text-coral`, `text-grape`, `text-lime`, `text-tangerine`.
The theme choice is saved under the same `localStorage` key as the original site (`nexzen_theme_v1`).

## Notes

* **Forms have no backend.** The inquiry form (modal + `/contact`) and the newsletter form validate on the client and
  show a confirmation toast. Replace the simulated send in `components/InquiryForm.jsx` with a real request when ready.
* Motion respects `prefers-reduced-motion` (`<MotionConfig reducedMotion="user">`).
* For static hosting, configure an SPA fallback so deep links like `/work/kashyon` serve `index.html`
  (Netlify: `/* /index.html 200` in `public/_redirects`; Vercel: a rewrite to `/index.html`).
