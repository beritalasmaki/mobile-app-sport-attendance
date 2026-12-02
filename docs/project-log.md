# Project log: CLUB COACH, sports club app design

Portfolio case file. Chronological record of how the design evolved, why decisions were made, what went wrong and what is next.
Rules and tokens live in `docs/design.md`; this file keeps the story.

## 1. Brief
- **Product:** mobile app for sports-club families: attendance, events, membership, messages, shop. Finnish UI. A parent can have several
  children and several clubs, so switching person and club must be obvious.
- **Goal of this phase:** a token-based UI kit and a home screen in light and dark mode, themable per club, documented well enough to hand over.
- **Way of working:** designer (owner) directs, an AI assistant builds in Figma through the Figma MCP and keeps the repo documentation.
  Rule agreed early: planning decisions are confirmed, token deviations are asked first, every change is checked in light and dark.
- **Inputs:** owner's mid- and hi-fi frames, design principles (Nielsen, Krug, consistency, Gestalt), reference sports cards (Panini, Topps).

## 2. Timeline
1. **Reset.** Three first colour variations were rejected: clashing purple and cyan, flat fills, photo dropped in without framing rules.
   Decision: stop styling screens, build foundations (tokens, roles, components) first.
2. **Palette and texture.** Three palette boards (Pace, Pitch, Violet). Pitch chosen, beige rejected, cool "Frost" neutrals instead.
   A procedural motion-blur texture was tried, tuned twice and later dropped in favour of the card-style hero.
3. **Glass direction.** Home screen built with glassmorphism; accepted first, later judged niche and hard to read.
4. **Token system.** Colour: Primitives -> semantic roles with Light/Dark modes. Shape tokens (spacing, radius, blur, shadow, glow). Heroicons set.
   Every frame audited for raw colours and unbound spacing (target: zero).
5. **Components.** Eleven component sets with variants and properties: button, card, list row, badges, counter, day cell, nav item, bottom bar,
   selector, event row. Documentation frame per component.
6. **Sports-card direction.** Owner supplied card references. New concept: club picks two colours, big graphic shapes, gold/silver accents,
   glass only over photos. Implemented as a variable collection (`Seura`, later renamed `Teema`) (modes per club) that all roles alias, so one switch re-themes a screen.
7. **Real content.** Owner's cut-out player photo as hero, club crest and team names per theme (KTP, HJK, KuPS), long example texts for stress testing.
8. **Rework after feedback.** Nav label wrapped, glass looked bad in dark mode, bottom of home screen was cluttered. New rules: radius 8/16/24,
   solid surfaces, one row of quick actions, week strip with the selected day's events.
9. **Polish loop.** Contrast audit for 6 club x mode combinations; active nav colour per club; metal per club (gold warm, silver cool); photo
   cut-outs without outlines, feathered, drop shadow; club-specific hero backgrounds with depth.
10. **Layout exploration.** Three layouts (A week first, B sheet, C week on top) for one club, B chosen and rolled out to all clubs.
11. **Mid-fi rebuild.** Third Club Coach mode (grey) so wireframes reuse real components; new search, tab, chip, RSVP and event-card components; six grey screens (Tapahtumat list and detail, Ilmoittautumiset, Jäsenkortit, Viestit ja laskut, Aloitussivu) with status bar and bottom nav.
12. **Feedback round on event and invoices.** Owner asked for event tabs (info, participants, messages), description with links and attachments, Google Maps link, participant photos with full names, and a clearer invoice list with a billing message. Six new components and six grey screens added.
13. **Rationale blocks.** Each of the 11 mid-fi screens got a text card above it answering "which user friction does this solve and why is it designed this way", labelled as hypotheses for the case study.
14. **Owner redesign of event detail.** The owner edited the detail screen directly (summary card with RSVP first); I had overwritten it by rebuilding. Lesson: read the current frame state before editing and never rebuild a frame the owner has touched. Added copy action, map block and stronger selected RSVP.
15. **Scope change and rename.** No permission to redesign the original club app, so the owner builds an own product, **Club Coach**. Shop removed from navigation for now (four items). Variable collections, styles and the Figma page were renamed from the old name to Club Coach.
16. **Cleanup.** Pages restructured into sections, old drafts archived, component docs updated, repo docs reduced to one `design.md`.

17. **Information architecture.** The mid-fi screens copied the original app's structure, so a new IA was drafted (`docs/information-architecture.md`).
    The owner asked whether coaches and parents could have separate apps. Decision: design two apps, **Club Coach** and **Club Coach Valmentaja**, on one design system and account.
    Announcements are read-only; invoices are paid by links to the bank and MobilePay. Mid-fi is redrawn only after the owner approves the IA.

18. **Technology and portfolio scope.** The owner builds front-end and design; backend and security would be hired. Decision: portfolio version = Figma prototype plus an installable PWA with mock data (React, Vite, TypeScript, Tailwind, Vercel), two apps from one monorepo. Backend is specified as an interface (`docs/technology.md`). Owner answers to the IA: invoices get their own tab (five tabs for parents), the coach app gets a purple accent and icon, repo name stays.

19. **Parent app redraw started and process timeline.** Five-item bottom bar component, new Tänään (RSVP in the next-event card, reminder rows for invoice and sign-up deadline) and Kalenteri screens in Figma section `06`. A process timeline (five phases, items marked Valmis / Käynnissä / Tulossa with icon, fill or dashed outline, never colour alone) is in section `07 · Prosessi · timeline` for the case study; it is updated as phases progress.

20. **Token architecture.** Text styles grouped into Heading / Body / Component. Primitives regrouped by palette (brand primary / secondary / tertiary per club, neutral, status, effect, metal); `Seura` renamed `Teema` with groups primary, secondary, tertiary, metal, nav; role `fill/green` renamed `fill/club` (it is not always green). Names only changed, all bindings and values verified unchanged. Architecture diagram added in Figma section `08 · Design system -arkkitehtuuri`.

21. **Home C "Tarra" (sticker hero) ideated.** Merged the owner's two favourites: the sticker-like player cut-out with a white edge (earlier V1) and the Home B sheet with club hero background. In Figma frame `Frame 15` (page Brainstorming & archive): 6 screens, 3 club themes x light/dark, cloned from Home B. The player is a larger cut-out (face about 140 px) with a 7 px white outline and one soft shadow, cut off behind the person selector pill so it reads as a sticker standing on the sheet. Outline colour is the primitive `neutral/light/bg/raised` (white in both modes), shadow `shadow/depth`; no new tokens. Technique: Figma drop shadows follow the alpha only when applied to a no-fill wrapper frame, not on the image rectangle (which gave a white box). Each club photo has its own crop, so scale and offset are set per club. Pending: design.md still says "no outline" for player photos; waiting for the owner to approve the change. Code prototype not started.
    Follow-up: scope narrowed to the HJK example only (Pitch and Yellow copies deleted, Light and Dark kept). Soft drop shadows (blur 8-16) removed from selectors, next-event card, buttons and quick tiles in these two frames; thin borders and radii kept. Done as overrides on the Home C frames, the components are unchanged. Sheet and bottom bar shadows kept for now.
    Second follow-up (Home C, HJK Light and Dark): (1) dark active nav item now has a pill like light mode, fill `brand/deep`, label and icon `text/primary` (7.2:1; `text/accent` on the pill was only 3.7:1, below 4.5:1 for 11 px text), top marker line hidden. (2) Name shown as "Jaakko Jokiperä" in sentence case, selector height 56 -> 44 px (instance override of the component min height, avatar stays 40 px); the sheet gains 24 px. (3) One surface language: selectors, next-event card, quick tiles and button use radius 16, flat, 1 px `border/default` (selector glass rim 2 px replaced). Sheet and bottom bar keep radius 24 and one shadow as the only elevated layer. Lesson: a variable-bound paint needs the resolved colour set before binding, or it renders black; paint opacity is lost on bound paints.
    Third follow-up (Home C, HJK): (1) hero blue was inverted: `brand/deep` is deep navy `#0a2a66` in light and bright `#1b4fb3` in dark. Swapped on the hero only, light now uses `secondary/base-dark` (bright), dark uses `secondary/base` (deep). The names are now misleading, so a role such as `hero/base` is worth adding (not done, needs approval). (2) Texture: hero ring discs (`fill/club` at 7-13 % node opacity, centred on the hero edge so the rings continue into the sheet) plus the brushed-line image (soft light 30-35 %) in a clipped layer `Sivu · tausta` behind the cards. Text stays on solid cards, so the readability intent of "hero only" holds; the `design.md` wording ("never behind body text", hero area only) needs a decision. (3) Dark cards did not separate from the sheet (card vs sheet 1.16:1). Primitive `neutral/dark/bg/raised` `#12261f` -> `#223c34` (1.54:1; text 7.9:1 or more, `text/accent` 5.9:1). Global change: all dark screens get lighter cards. Rollback value `#12261f`. Other dark screens not re-checked yet.
    Fourth follow-up: dark surfaces were green tinted (a leftover from the KTP green palette) and looked odd under the blue HJK theme. Dark surface primitives `neutral/dark/bg/base`, `bg/raised`, `bg/sunken`, `border/default` changed to neutral greys with the same luminance, so every contrast ratio is unchanged: base `#0a1613` -> `#141414`, raised `#223c34` -> `#373737`, sunken `#060f0c` -> `#0d0d0d`, border `#23403a` -> `#3b3b3b`. Global change for all dark screens (Pitch and Yellow dark too); dark text colours still have a faint green tint, not changed.
    Fifth follow-up: dark surfaces changed from neutral grey to a cool bluish grey, same luminance (base `#131415`, raised `#34383b`, sunken `#0c0d0e`, border `#373b3e`), contrast unchanged. Accessibility check of the blue action colour in all 6 theme x mode combos (script, `resolveForConsumer`): light passes everywhere (button vs card 8.3-14.8:1). Dark failed: `action/primary` button vs card only 2.3-2.4:1 for Blue and Pitch (needs 3:1 for a UI component), active nav pill vs bar 1.6:1 (Blue), 1.8:1 (Pitch), 1.3:1 (Yellow); Yellow button was fine (7.2:1). Fix in the HJK dark frame only: Avaa button, active nav pill and selected day cell use `fill/club` (`#8db8ff`, 5.9:1 vs card) with `text/on-accent` (9.5:1); blue icons that used `action/primary` now use `text/accent`. This is a frame override; the system-level fix (dark `action/primary` = `fill/club` for Blue and Pitch, the same pattern Yellow already has) is proposed but not applied because it changes all dark screens. Yellow dark nav pill (1.3:1) not fixed yet.
    Pending owner decisions: full name vs `design.md` rule "child shown by first name only"; whether to apply the 44 px selector, flat cards and radius 16 to the components (affects all screens).

22. **Code started: parent home screen as a PWA front-end.** Home C (HJK, light and dark) built in React + Vite + TypeScript in `apps/parent`; shared package `packages/shared` holds generated tokens, types, Finnish date formatting and fictional mock data. Tokens come from `design/tokens.json` (mirror of the Figma variables) through a generator script, so a theme or mode is a set of CSS variable values. All 3 club themes x light/dark render (checked with screenshots at 402 x 848), and 70 vitest tests pass (WCAG contrast of every token pair used, date formatting). Before this: quick tiles enlarged to 80 px high, dark `border/default` lightened to `#575e63` (1.8:1 against the card, 2.8:1 against the sheet) so dark cards have a visible edge, dark action colour raised to the bright club fill. Decisions: plain CSS first, Tailwind later; the sticker is a neutral placeholder silhouette because no real photos or crests are used; the action colour in dark mode is `fill/club` with `text/on-accent` in code for all themes (frame override in Figma, proposed as system role). Problems: the repo root `package.json`, `packages/shared/package.json` and `package-lock.json` appeared uncommitted in the working tree during the session (not created by this work); they are included because the app depends on the workspace. npm hoisted a second React version (19) next to React 18 from the icon package, so the app uses React 19 and Vite 7 to match the hoisted versions. Not done: manifest and service worker, top safe-area inset, hero ring drop shadows (CSS filters on SVG shapes are unreliable in Safari), Yellow dark nav pill check in Figma.
23. **Installable PWA.** Added web manifest, icons (rings and a dot in the HJK blue tokens; separate maskable version with a larger safe zone; apple-touch icon), service worker and the top safe-area inset. Decision: a hand-written 40-line worker instead of Workbox, because the app is one shell and hashed assets; trade-off: no precache list for hashed files, so a first offline visit only works after one online load (verified: worker controls the page and the screen renders with the network off). Navigations use network first so a new deploy shows up without a manual cache bump; assets stale-while-revalidate. Registered in production only so the dev server never serves stale files. Manifest colours are literal hex copies of `hero/base` and `bg/base` (manifests cannot read CSS variables), so they must be updated with the tokens. Not done: update prompt, icons from a real crest, dark-mode theme colour (needs a second meta tag, to be checked with the hero colour).
24. **Vercel config prepared.** Added root `vercel.json` (npm ci, root build, output `apps/parent/dist`, no-cache for `sw.js` and manifest so updates arrive, immutable cache for hashed assets). Verified a clean `npm ci` + build from scratch. The actual deploy needs the owner's Vercel account; this cloud session has no CLI or token, so it is done by importing the repo (steps in README).
25. **Vercel connected to the GitHub repo.** First deploy went to a project linked to a different repo, so the PR got no preview; relinked the project to this repo. Lesson: a Vercel project only listens to the repo it is connected to, so check Settings -> Git first when previews are missing.

## 3. Key decisions and trade-offs
| Decision | Why | Cost |
|---|---|---|
| Tokens before screens | Colours chosen per screen produced random combinations | Slower start, much faster iteration later |
| Primitives -> roles -> club modes | One switch themes everything, light/dark independent | More variables to maintain |
| Solid surfaces, glass only on photos | Glass was unreadable and inaccessible in dark mode | Less "trendy" look, better legibility |
| Radius 8/16/24 instead of max 8 | Owner liked rounded forms, hierarchy by size | Rule changed mid-project, all components rebound |
| Metal by colour temperature | Cool club = silver, warm = gold reads coherent | Extra Teema variables |
| `text/accent` role | No single colour passed contrast in both modes | Dark gold instead of yellow in light Keltainen theme |
| Club-specific hero backgrounds | Each club should feel different, like trading cards | More layers, opacity set on nodes |
| Two apps (parent, coach) instead of one with role switch | Different jobs and mental models (home vs work), smaller navigation per app, no wrong-audience messages, no role-per-team UI | Two store listings and releases, two notification streams for dual-role users (shared account, deep links, per-app settings); fallback: one app with Koti / Työ mode |
| Portfolio PWA with mock data, backend as interface | Shows the owner's real skills (front-end to production) without collecting children's data or claiming security work | Not a full-stack product; must be stated honestly in the case study |
| Invoices as own tab (5 tabs) | Payment is a frequent, time-critical task and needs a visible badge | Tab items narrower (80 px), a fifth tab is the practical iOS maximum |
| Purple accent for the coach app | Home and work apps are told apart at a glance on the home screen | New accent needs contrast checks in both modes |
| Announcements read-only | General notices; replies would turn them into mixed threads | Questions must go to event or invoice threads |
| Invoice payment by bank / MobilePay links | No payment integration or card handling needed in v1 | User leaves the app to pay; no automatic paid status until later |
| Layout B (sheet) | Keeps hero emotion and first-screen essentials; week on second screen | Week view needs scrolling |

## 4. Problems and what they taught
- **Opacity lost on variable-bound paints** in Figma: set node opacity, not paint opacity.
- **Instance overrides hid component fixes** (old translucent fills stayed): reset overrides and re-bind after component edits.
- **Shadow colour too faint for depth**: added a dedicated `shadow/depth` role instead of abusing the UI shadow.
- **Contrast surprises**: club blue and green fail as text on dark cards (3.1-3.2:1); fixed by a role, not by ad hoc colours.
- **Failing scripts roll back everything** in Figma; scripts were written to be idempotent and verified with screenshots in both modes.
- **Fonts must be loaded for every text style** before creating text in Figma scripts; a missing font rolled a whole script back. Text node heights can also be stale; fixed heights solved overlapping headings.
- **Process lesson:** announcing why a change was made and asking before deviating built trust; checking only dark mode once broke light mode.

## 5. Results
- 1 design file, 3 club themes x 2 modes, 6 full home screens + 6 scrolled week screens, 11 component sets + 1 background set.
- Token layers: colour roles with light/dark values, club variables, spacing 9, radius 7, effects 8, text styles 13, paint styles for metal.
- Contrast verified for all club x mode pairs; one rule per exception (`action/primary` never as text on dark).
- Documentation: `docs/design.md` (rulebook, under 100 lines) and this log. Figma pages organised into numbered sections with an archive.

## 6. Next
- More views: Tapahtumat, Omat tiedot, Jäsenkortit, Saavutukset, built from the same components.
- Pressed/disabled states, motion tokens, HJK crest file, rights for photos and crests, hand-off notes for developers.
- Code: not started; tokens map 1:1 to CSS variables (colour roles, spacing, radius, shadows) when implementation begins.
