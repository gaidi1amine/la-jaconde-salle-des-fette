# Creative direction: la-joconde (Mode B Preview)

Report problems the preview must visibly solve: (1) Maps « Site Web » goes to a Facebook page that looks dormant (last post 22/09/2025);
(2) 38 Google reviews at 4,1 have nowhere to land, and a recent 1★ is seen first; (3) couples can't see the hall or ask for a date without a call.
Single action: **« Vérifier une date »** → planner form → prefilled WhatsApp to 28 888 885.

## 0. Assumptions (not confirmed)
- Occasions listed (mariages, fiançailles, outia, fêtes de famille) are inferred from the category « salle des fêtes » / FB « Wedding Planning Service ».
- No capacity, prices, inclusions, catering or hours: unknown → not shown; the form asks the guest count.
- WhatsApp on 28 888 885: verified registered (DB, 2026-12-08), not advertised by them.
- Light names (« rose poudré », « or et lavande ») describe the photos, not a menu of options they sell.

## 1. Concept
« Le tableau » : the hall carries the name of the most famous painting, and its own signature is a white plaster **arch** over the
stage (every photo shows it). The site is a night gallery: each photo hangs in an arch-topped gilt frame with a museum label
(*cartel*), and the visitor's own evening is the next work to hang.

## 2. Personality
Theatrical, warm, exact: never kitsch, never "hotel corporate".

## 3. The one memorable thing
The **arch frame**: the hero photo sits in an arch-topped window with a double gilt line drawn on load; on scroll it opens out
toward full width (CSS scroll-driven, fallback static). Every gallery photo repeats the arch, each with its cartel.

## 4. Tokens
- `vernis` #1F1D17 (dark field: the old varnish of the painting) · `toile` #F1E9DA (canvas ivory, text on dark, light wall) ·
  `dorure` #C8A35A (gilt lines, decor on dark) · `dorure-texte` #7C5F25 (gold text on light, ≥ 4.5:1) ·
  `rose` #E9AFC8 (the stage's pink light; one word per headline, focus, selection) · `sfumato` #A49C86 muted on dark / #5F5848 on light.
- Display: **Gloock** (`@fontsource/gloock`) high-contrast, theatrical. Wordmark + cartel titles: **Italiana** (`@fontsource/italiana`),
  an Italian Renaissance-inscription feel for « La Joconde ». Body: **Albert Sans Variable**.
  Differs from every other studio site (Instrument Serif, Fraunces, Bodoni, Newsreader…).
- Scale: h1 clamp(2.7rem, 8.5vw, 6.4rem)/0.98; h2 clamp(2rem, 5vw, 3.8rem); cartel 0.78rem tracked; body 1.05rem/1.65; measure 60ch.
- Grid: max 80rem; gutters 1.25 → 3rem. Radius: arch tops only (50% 50% 0 0 / 30% 30% 0 0); buttons 0 radius with gilt border. No shadows: depth from gilt lines and overlap.
- Dark theme (the hall lives at night), one light `toile` "gallery wall" section for the reviews + form.

## 5. Image direction
Client photos only (FB, 6). Night shots stay dark and glowing, no filters. Arch masks everywhere. 960 px photos never wider than ~55% on desktop; the 2048 cover is the hero.

## 6. Layout (one page, French)
```
[notice] Aperçu de proposition
[header] La Joconde (Italiana) · salle des fêtes · Sousse        [Vérifier une date]
[hero]   h1 « Votre soirée, sous l'arche et le lustre. » (« l'arche » in rose)     | arch-framed cover photo + cartel
         sub: Kalaa Kebira, Sousse · 4,1 ★ 38 avis Google · CTA + phone
[band]   giant running Gloock line: Mariages · Fiançailles · Outia · Fêtes de famille (cropped)
[lumières] « La scène sous trois lumières » : 3 tabs (rose poudré / or et lavande / vue d'ensemble) → crossfading arch photo + cartel
[galerie] salon hang: 3 arch frames different sizes (cerisiers, canapé, lustre detail) with cartels
[avis]   toile wall: 4,1 / 38 avis, distribution bars (21·9·4·0·4), 3 real excerpts with stars + age; link to all reviews on Google
[date]   planner: occasion chips, date, invités, prénom, message → WhatsApp (labelled), alt: call / e-mail
[accès]  address + plus code + map facade + itinéraire + Facebook
[footer] + sticky mobile bar: Appeler · WhatsApp · Vérifier une date
```

## 7. Motion
Hero: gilt arch line draws (stroke-dashoffset), photo rises through the arch (clip-path), headline lines stagger. Scroll: arch frame
widens (animation-timeline: view()). Section reveals differ (gallery frames rise at different speeds, review bars fill, band scrolls).
Light selector crossfade 600 ms. All off under prefers-reduced-motion.

## 8. Conversion
Primary « Vérifier une date » (header, hero, sticky bar, form). Form: occasion, date, invités (approx.), prénom, message optional →
`wa.me/21628888885?text=…`. Alternative: call, e-mail.

## 9. Arabic
Out of scope for the preview (upgrade in the sales kit). `/ar/` removed.

## 10. Default check
Default would be: white page, centred hero over a darkened photo, 3 service cards, testimonial carousel. Changed: dark gallery
with arch frames from their own stage, museum cartels from their name, light selector from their own photos, honest review
distribution instead of a carousel. Compared with la-cascade (light plaster, wave, Instrument Serif): different theme, face, device.

## 11. Critique log
Round 1 (2026-12-10, qa/2026-12-10-18-03) — QA: clipped marquee, cartel em contrast, brand aria-label mismatch, unmarked inline links, small tap targets → fixed (0/0).
Screens: SVG gilt line did not follow the photo's arch (looked broken); mobile first screen had no photo; chandelier detail blurry (960 px source zoomed); review captions in Italiana too faint →
CSS double arch outline with the same radii (clip-path reveal on load); mobile: arch photo first, compact; detail uses 1400/2048 widths; captions in body face.
Round 2 (qa/2026-12-10-18-04) — 0/0. Frames align on desktop/mobile, light selector crossfades with cartel, reviews legible. Remaining nit: chandelier crop shows plain ceiling under it (better crop needs a dedicated photo).

### Stage 6b log
Hero: arch-framed cover, gilt double line drawn on load, photo rises through the arch, staggered headline. Signature: « trois lumières » tabs (keyboard arrows/Home/End, crossfade).
Motion: varied reveals (gallery frames at different offsets/delays, review bars fill), marquee band, condensing sticky header, hover zoom on frames, underline nav.
Detail: rose selection/focus, cartels, tabular numerals, French spacing. Conversion: sticky mobile bar (Appeler · WhatsApp · Vérifier une date), planner → prefilled WhatsApp.
Perf: LCP eager + fetchpriority, AVIF/WebP, ~2 small scripts, transform/opacity animations, reduced-motion fallbacks.
