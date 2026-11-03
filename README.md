# Christian Palomo — portfolio

A static React portfolio built with Vite. Sites continues to serve the generated `dist/` directory with the existing owner-private access configuration.

## Local development

```sh
npm install
npm run dev
```

Open the URL Vite prints (normally `http://127.0.0.1:4174`). Edits update the preview automatically.

```sh
npm test       
# Quote storage, quota, reset, error and concurrency behavior
npm run build # Production assets in dist/
npm run preview
```

## Where to edit

- `src/App.jsx`: section order, theme and Log Pose label state.
- `src/components/`: header, intro, project map and notes, quotes, about, toolkit, contact and footer.
- `src/data/projects.js`: the five projects, tags, island labels, map positions and ship destinations.
- `src/data/site.js`: the displayed chart revision, currently 027 (following 26 saved Sites versions).
- `src/hooks/useZoroQuote.js`: quote UI state and lifecycle cleanup.
- `src/services/quote-service.mjs`: persistent quote quota, caching and request coordination.
- `src/styles/`: shared tokens in `global.css`, with one named stylesheet per section/component. `index.css` controls import order.
- `public/assets/`: source images and SVG assets, copied into the build unchanged.

Edit `src/`, `public/` and the root `index.html`; `dist/` is generated output. Long generated bundles are expected and are not intended for hand editing. Source JSX is split into small components, while project content lives in data rather than repeated markup.

## Behavior to preserve

- Every project page stays in a shared grid cell; hidden pages reserve the longest panel height. Do not replace hidden pages with conditional mounting or `display: none`.
- Project text enters with Motion over 0.6 seconds. Reduced-motion preferences skip the animation.
- Log Pose links to `#project-map`; native section/hash navigation remains available.
- The palomo. underline stays visible after its entrance animation.
- The flag waves on hover and keyboard focus, and is not a link.
- The contact section splits text and crew artwork on desktop, then stacks on mobile.
- Quote requests retain their existing persistent limit and cross-tab locking.

## Publishing


For each future published update, advance `chartRevision` in `src/data/site.js` once before packaging. Do not increment it on every development build. Package and deploy the pushed source with the Sites workflow after validation.
