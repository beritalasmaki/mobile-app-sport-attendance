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

