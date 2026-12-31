# Personal Portfolio

My personal portfolio built with React and Vite. It features a minimal, responsive layout with independently expanding project cards, an animated navigation pill with blur-and-rise titles and staggered entrance fades, a Luffy profile avatar, GitHub contribution history, an about section, toolkit, social links, and a circular light/dark theme reveal. A progressive blur softens the bottom edge of the viewport. The original One Piece touches remain in the animated palomo. wordmark, Zoro quote feature, and Straw Hat crew artwork in the footer.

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

## Hero artwork

Place the original Lisbon hands-and-carnation photograph at `public/assets/lisbon-art-hands.webp` (use a photo you own or have permission to publish). The browser converts the photograph into two-by-four Braille dot cells using a crop, traced silhouette masks, and ordered dithering. The hands follow the current theme, and the flower is red. If the file is missing, the existing abstract hero remains visible. No AI-generated image is used.

## Configuration

No environment variables are required for the current app. The quote feature requests Zoro quotes from the Animechan API and uses browser storage for its cache and request limit. The GitHub activity section requests public contribution history through the [GitHub Contributions API](https://github.com/grubersjoe/github-contributions-api) for `palimi742`, displays available years, and provides an unavailable state if the request fails. No GitHub token is included in the client. The theme preference is also saved locally; first visits use the system theme. Browsers without the View Transition API and users who prefer reduced motion switch themes immediately.

| File                             | Purpose                                          |
| -------------------------------- | ------------------------------------------------ |
| `src/data/projects.js`           | Existing project content and legacy map metadata |
| `src/data/site.js`               | Chart revision displayed on the site             |
| `src/components/`                | Page sections and interactive components         |
| `src/styles/minimal.css`         | Current theme, typography, and responsive layout |
| `src/hooks/useTheme.js`          | Theme persistence and circular reveal            |
| `public/assets/`                 | Images and SVG artwork                           |
| `src/services/quote-service.mjs` | Quote requests, caching, and quota handling      |

## Scripts

| Command           | Purpose                                    |
| ----------------- | ------------------------------------------ |
| `npm run dev`     | Start the local development server         |
| `npm run build`   | Generate production files in `dist/`       |
| `npm run preview` | Preview the production build locally       |
| `npm test`        | Run quote, activity, and Braille-art tests |

## Deployment

Build the site with `npm run build` and serve the generated `dist/` directory. The existing deployment uses Sites.

The earlier interactive map components and artwork remain in the repository as a reference; they are not rendered in the current layout.
