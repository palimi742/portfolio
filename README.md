# Personal Portfolio

My personal portfolio, inspired by the world of One Piece and built with React and Vite. It brings together an interactive project map, animated navigation, an about section, a toolkit, and contact links in a responsive layout with light and dark themes.

## Stack

- React 19 + JavaScript
- Vite 7 for development and production builds
- CSS for styling and responsive layouts
- Motion for animation

## Getting started

1. Install dependencies:

   ```sh
   npm install
   ```

2. Start the development server:

   ```sh
   npm run dev
   ```

3. Open [localhost:4174](http://127.0.0.1:4174) in your browser. Changes update automatically while you work.

## Configuration

No environment variables are required for the current app. The quote feature requests Zoro quotes from the Animechan API and uses browser storage for its cache and request limit.

| File | Purpose |
| --- | --- |
| `src/data/projects.js` | Project content, map positions, and island labels |
| `src/data/site.js` | Chart revision displayed on the site |
| `src/components/` | Page sections and interactive components |
| `src/styles/` | Theme, typography, and section styles |
| `public/assets/` | Images and SVG artwork |
| `src/services/quote-service.mjs` | Quote requests, caching, and quota handling |

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Generate production files in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm test` | Run the quote service tests |

## Deployment

Build the site with `npm run build` and serve the generated `dist/` directory. The existing deployment uses Sites.

For a published site update, advance `chartRevision` in `src/data/site.js` once before packaging. Development builds do not need a revision change.
