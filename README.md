# Club Coach

Mobile app for sports-club families: events, sign-ups, messages, invoices and membership. Design system and wireframes live in Figma; rules in `docs/design.md`, project story in `docs/project-log.md`.

## Run the prototype
```bash
npm install
npm run dev      # parent app home screen, http://localhost:5173 (?theme=blue|pitch|yellow&mode=light|dark)
npm test         # contrast checks of the token pairs and date formatting
npm run build    # type check and production build
```
Layout: `apps/parent` (React + Vite + TypeScript), `packages/shared` (generated tokens, types, mock data), `design/tokens.json` (token source, mirrors the Figma variables), `scripts/build-tokens.mjs`.


## Deploy (Vercel)
Import the repo in Vercel with the repository root as Root Directory; `vercel.json` sets install, build and output (`apps/parent/dist`) and cache headers for the service worker. Open the URL on a phone and use "Add to Home Screen". PWA install needs HTTPS, which Vercel provides. If a Vercel project uses `apps/parent` as Root Directory instead, `apps/parent/vercel.json` gives the same install, build and headers with output `dist` (a root `outputDirectory` of `apps/parent/dist` would resolve to a non-existent path there).
