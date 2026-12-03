# design.md

Single source of truth for UI design in this project (Figma file *Design Work* and code). Finnish UI text.
Change a token here and in Figma together. Do not add colours, sizes or spacing that are not tokens without asking.

## 1. Principles
1. **Ten interaction principles (Nielsen).** Show system state, speak the user's language, give control (cancel always has an X),
   be consistent, prevent errors, recognise rather than recall, stay flexible, stay minimal, explain errors, help only when needed.
2. **Don't make me think (Krug).** Every screen is self-evident; users scan, so use hierarchy and short text. If it needs explaining it is not done.
3. **Consistency.** Same token, component and word everywhere; exceptions only with a clear reason. Reuse components, not one-off styles.
4. **Gestalt.** Proximity groups, similarity unites, common region (cards) contains, figure/ground gives contrast.
5. **Timeless UI.** Clarity over cleverness; about 70 % standard patterns; strong hierarchy; generous whitespace; tokens before flair.
6. **Process.** Grayscale structure first, strict component library, audit for muscle memory, resist fads (glass only on photos).

## 2. Colour tokens (Figma: Primitives, Club Coach, Teema)
- Layers: `Primitives` (raw values by palette: `brand/<seura>/<light|dark>/primary|secondary|tertiary|on-primary|fill`, `neutral/`, `status/`, `effect/`, `metal/`) -> `Club Coach` roles (modes **Vaalea / Tumma / Harmaa**) -> `Teema` (modes **Pitch, Sininen, Keltainen**; groups `primary/`, `secondary/`, `tertiary/`, `metal/`, `nav/`). Palette names: Primary = club colour, Secondary = deep shade, Tertiary = accent.
- Surfaces: `bg/base` page, `bg/raised` cards, `bg/sunken` panels, `bg/overlay` selectors on photos (92 %), `border/default`.
- Text: `text/primary`, `text/secondary`, `text/muted` (only on raised), `text/on-fill`, `text/on-accent`, `text/accent` (club colour, see below).
- Action: `action/primary` + `action/on-primary`; `fill/club` (club colour fill), `accent`, `brand/deep`, `status/success|danger`.
- `action/primary` is never used as text on dark surfaces. Links and active nav use `text/accent`:
  light = strong club colour (Keltainen: dark gold `#7A5A12`, yellow on white is 1.6:1), dark = `fill/club`, the club's light tint (7.4:1 or more).
- Dark palette: neutral grey base `#24272b`, raised `#333840`, border `#555d69`; per club two tones: mid tone = `action/primary` (buttons, selected chips, sign-up thumb; white label, Keltainen dark label) and light tint = `fill/club` = `text/accent` (accent text, icons, dots, rings). Dark action fills are 2:1 against cards (the label carries the meaning); light mode stays 3:1.
- Club themes: Pitch = KTP (green, gold metal), Sininen = HJK (blue, silver metal), Keltainen = KuPS (yellow, gold metal).
- Metal: paint styles `metal-club` (edges, hero frame) and `metal-nav` (active nav line: green metal / silver / gold) bound to Teema variables.
- Depth: `shadow/color` (UI, subtle), `shadow/depth` (hero only), `glass/*`, `glow/color` (club tinted via Theme `glow/light|dark`, 28-35 % alpha, blur 10; primary buttons only), `icon/detail` (decorative only), `chrome/home-indicator`.
- Sininen text accent was brightened for visibility: light `#1a56d6` (6.3:1 on white), dark `#a9c9ff` (7.0:1 on raised). `action/primary` stays `#0b3f9e`.
- Contrast: text 4.5:1, icons and graphics 3:1; colour never carries meaning alone. All six club x mode combinations checked.

## 3. Type, space, shape, depth
- Font **Raleway**. Text styles in three folders. `Club Coach/Heading/`: H1 28/34 Bold, H2 22/28 Bold, H3 18/24, Display (large numerals). `Club Coach/Body/`: Text 16/22 SemiBold, Text-strong Bold,
  Small-text 14/20 Medium, Small-text-strong SemiBold, Caption 12/16 Medium. `Club Coach/Component/`: Button 14/20 Bold, Badge 12/16 Bold, Nav 11/14 SemiBold (Nav-active Bold). Titles max 2 lines, other text 1 line with ellipsis.
- Spacing (`Club Coach · Muoto`): none 0, 2xs 2, xs 4, sm 8, md 12, lg 16, xl 20, 2xl 24, 3xl 32. Screen margin lg, card gap md, card padding lg, no gap under md.
- Radius: none 0, xs 4, sm 6, md 8, **lg 16** (cards, rows, tiles), **xl 24** (selectors, sheet, nav), full (avatars, dots).
- Effects: `shadow-sm`, `shadow-md` (low opacity, no strong shadows), `glow`, `button-glow`, `glass`, `glass-flat`, `blur-bar`, `metal-glow`.
- Icons: Heroicons v2 outline (MIT), 24 px (20 in buttons), stroke follows the text role. iOS home indicator 134x5 in a 34 px safe area.
- Touch targets at least 44 px. Cards and rows 370 px wide on a 402 px screen.

## 4. Components and layout
- Mid-fi wireframes use Club Coach mode **Harmaa (mid-fi)** (grey roles `mid/*`) on the same components; section `05 Mid-fidelity (uudet)`.
- Event detail has tabs Tiedot / Osallistujat / Viestit (description with links, attachments, Google Maps link, participants as "Sukunimi Etunimi" with photo, event message thread). Invoices (Laskukortti) show amount, subject, due date and status badge (icon + text, never colour only); detail screen has a "Lähetä viesti laskuttajalle" action.
- Tabs (Välilehti, 16 px, 4 px marker, no side padding: first tab and its underline start at the 16 px margin like the text below, 24 px between tabs) are larger than filter pills (Suodatinchip, 36 px high, 14 px text); every tab has a one-line description below it. Buttons carry a descriptive icon (e.g. credit-card for pay, chat for message). Addresses are shown large (16 px bold) with a copy button and a Google Maps link. Quick tile for sign-ups is named "Ilmoittautumiset".
- Product is two apps on one design system: **Club Coach** (parents) and **Club Coach Valmentaja** (coaches); structure in `docs/information-architecture.md`.
  Parent bottom nav has five items (Tänään, Kalenteri, Keskustelut, Laskut, Minä; component `Alapalkki · Vanhempi`, items fill the width, about 77 px, Laskut shows the unpaid count); the coach app has a purple accent and app icon, the parent app blue.
  Announcements are read-only (no replies). Invoices are paid through links to the bank and MobilePay, no in-app payment.
- Every mid-fi screen has a rationale block above it (Hypoteesi: user problem / Ratkaisu / Periaate); problem statements are design hypotheses, not research findings.
- Event detail (owner-approved, replaces the summary-card layout): compact header (back button, 44x52 date chip, title max 2 lines, team, small RSVP status chip with icon + text), block tabs Tiedot / Osallistujat / Viestit (owner's style: grey blocks, selected block raised with a 4 px accent top bar, panel below; not the underline Tab of the Events page) fixed directly below. **Tiedot** starts with the Osallistun / En osallistu choice, then time, address (large, Kopioi chip), description, attachment, map block that opens Google Maps. **Osallistujat**: description line, groups "Pelaajat (n)" and "Valmentajat", rows with avatar, bold "Sukunimi Etunimi", role caption and status icon (check-circle accent = going, x-circle = declined). **Viestit** fills the rest of the screen: scrolling thread, composer docked at the bottom, the bottom bar is hidden on this tab. RSVP chosen option is filled (`action/primary`, shadow, bold label), the other is muted.
- Dropdowns (Selector, person pick) open a Menu below them (Figma `Menu`, `Menu item`, Selector `State=Open`): card depth, 1 px `text/accent` border and a chevron turned up on the trigger, chosen row tinted `fill/club` 14 % with a check. Closes on outside tap, Escape or choosing. Each child has their own clubs/teams; picking a club switches the colour theme (blue / pitch / yellow) so the guardian sees at once whose team they are in. A crest always keeps its own club's colours, whatever theme is active. On Tapahtumat the header has one combined switcher (crest, child, team; Figma `Context pick` / `Context menu`) whose menu is grouped by child, so child and team are always chosen together; Home keeps two separate selectors.
- Kit (Figma page *UI Kit*, section *Komponentit*, grouped Painikkeet ja valinnat / Navigaatio / Tapahtumat / Viestit ja laskut / Rakenne): Osallistujarivi, Viestikupla, Viestikenttä, Liiterivi, Linkkirivi, Laskukortti, Hakukenttä, Välilehti, Suodatinchip, Ilmoittautumisvalinta, Tapahtumakortti, Painike, Kortti, Listarivi, Tilamerkki, Tyyppipiste, Laskuri, Päiväsolu, Navi-valinta, Alapalkki, Valitsin, Tapahtumarivi, Tausta / Seura.
- Surfaces are solid (`bg/raised`, thin border, `shadow-sm`). Glass is used on the hero photo (selectors with `glass-edge`, 2 px rim) and, by the owner's choice, on the floating bottom bar: `bg/raised` at 76 % with 20 px blur, `glass-stroke-mid` edge, active item on `fill/club` at 20 %. Content scrolls under it, so legibility comes from the 76 % fill, not from the blur.
- Onboarding (once, before sign-in): intro with centred logo (grow in, push, fade), then welcome plus three steps with a dot stepper, then sign in / register. Skip (`Ohita`) is on every step and goes straight to sign in. Sign in has e-mail, password and `Jatka Googlella` (Google's own multicolour G is the one allowed non-token colour). Logo: trophy, swoosh C and four-point star plus wordmark (`design/logo/`, source of truth is the Figma `Logo` page). In the app it is one colour (`action/primary` in light, `text/accent` in dark); the Figma slides also show a gradient version with elevation. App icon = white mark on `hero/base`. Onboarding motion: stepper is four solid footballs (pentagon, spokes and rim cells cut out with a mask, one colour), one bright ball is passed between slots (arc + spin, 0.62 s, three motion lines trail behind it, mirrored when going back); `Aloitetaan` fires a slapshot (wind-up, content shot right with skew and blur, 0.72 s) and sign-in glides in from the right. Backgrounds: club-tinted radial glows over a base-to-sunken gradient plus two bundles of three parallel tapered streaks that swirl in along the phone edges (bottom-left sweeping along the bottom, top-right sweeping down the right edge; the screen centre stays clear; tail fades into the background, head in `fill/club`; in the intro the bundles enter from outside the edges and are drawn as they move, then fade with the logo; afterwards each streak is drawn along its curve (about 7 s), drifts slowly, then fades; 22 s cycles, staggered); all motion stops under `prefers-reduced-motion`. Step button is not full width (min 208 px / 232 px in Figma) and carries an icon (arrow, sparkles; sign in uses log-in icon, register user-plus). Onboarding illustrations (`design/logo/illustrations/`, generator `gen.py`) share the logo's language: bold single-colour solids, gaps cut around a swoosh and a four-point star, no container; they float on the screen.
- **Home layout B (chosen):** compact hero 250 px (club background + player photo), rounded `bg/base` sheet with child and club selectors,
  next-event card and 2x2 quick tiles; week strip with the selected day's events is the scrolled second screen. Fixed bottom nav.
- Bottom nav: four equal 92 px items (Aloitussivu, Tapahtumat, Viestit ja laskut, Omat tiedot; no shop in this phase), one-line labels. Active = icon and label in `text/accent` + metal line above. Inactive = `text/secondary`.
- Hero backgrounds are club specific (KTP stripes and shapes, KuPS diagonals and circles, HJK rings), hero area only, never behind body text.
  Layers: `brand/deep`, shapes, brushed-metal lines (SOFT_LIGHT 40 %), metal rings and double frame, `shadow/depth`, edge vignette, photo.
- Player photos: cut out without outline, feathered edge, one drop shadow, same image in both modes. Shape opacity via node opacity.

## 5. Content rules
- Finnish UI. Child shown by first name only. Team names are realistic (Töölö 2017 Siniset, Kotka 2017 Vihreät). A place always has the pin icon.
- Examples use long text to expose truncation. No real people, crests or photos are final: placeholders until rights are confirmed.

## 6. Working rules
- Always check light and dark mode, and all three clubs, before reporting a change. Explain why a design choice was made and ask before deviating.
- Figma has three pages. `Toteutettavat näytöt`: one section per screen with iOS (402 x 848) and Android (412 x 915) frames, each light and dark, Sininen theme; these are what goes to code. On Android the bottom bar and content run edge to edge (no 4 px side gap). `UI Kit`: sections `Tokenit`, `Komponentit`, `Ikonit`, `Taustat`; only components used by the screens. `Arkisto`: all earlier work in numbered chapters 1-8 (start state, ideation, Home B, mid-fi, early high-fi, plan, old backgrounds, removed components), kept for the portfolio.
  Progress and decisions: `docs/project-log.md`.
- Open: pressed/disabled states, motion tokens, HJK crest file, photo and crest rights, other views (events, messages, shop, profile).

## Depth, member card and floating art (session update)

- Cards (`.card`, tiles, next-event): were flat and plain. Now a club-tinted sheen from the top (`fill/club` 10 % into `bg/raised`), a lit top edge (`glass-stroke-mid` inset) and `shadow-md`. Quick tiles carry the icon in a soft `fill/club` 20 % circle (icon 24 px + `space-sm` padding) and are 96 px high. This relaxes the earlier "surfaces are solid and flat" rule; the owner asked for depth.
- Bottom bar: active item is `fill/club` at 20 % with a 1 px `glass-stroke-mid` rim and a 4 px (`space-xs`) underline inset `space-lg` (was solid `fill/club` with a 5 px bar, which read as a heavy hover state). In Figma the tint is its own `Pill` layer (paint opacity on nested instances did not render); bar fill 76 %.
- Member card screen (`Jäsenkortti`, route `cards`, opened from the `Jäsenkortit` tile; bottom bar keeps `Koti` active): the card is a vertical ID card (54:86), slot hole, club crest, band. QR side is shown first (used at the door); the back has the member photo, name, role, valid-until, crest. Tap flips it (0.8 s, 3D). The card floats (6 s ease, 10 px, +-0.6 deg) with a breathing ground shadow. The QR is a mock until a real code exists; its white and near-black modules are the one non-token colour (a QR needs fixed contrast).
- Onboarding illustrations: gradient fill (`text/accent` to `action/primary`), a glass sheen layer (`glass-stroke-hi`, soft-light), drop shadow and the same 6 s float with ground shadow. The logo on the welcome step is unchanged and does not float.

- Code now follows the Figma frames: quick tiles have no icon circle (80 px high); member card screen is titled `Jäsenkortit`, shows the front card with the back card peeking behind (hides on flip) and the pass cards `Jalkapallopassi 2026` / `Vakuutusturva` below; dropdown selectors share the card depth. Keltainen light uses `fill/club` to `text/accent` for the illustration and logo gradient (the default navy-to-brown looked muddy).
