# Design package: Camping Pionier Etrusco (Tier 1)

Deploy folder: `pionier-etrusco/` (index.html + assets/). Raw generations and review files live in `review/`, outside it.

## 1. The brand premise

**Di casa, dal 1953.** The logo is an Etruscan banqueter raising his cup to welcome a guest: the gesture of hospitality. Three generations of the same family have run this pineta since 1953, guests come back every summer, and the whole marina is three minutes on foot. The site teaches and sells one idea: under these pines you are at home. Every section answers "what does home look like here": who welcomes you (the family), where you sleep (your home for the week), your neighbourhood (the marina on foot), the family table (restaurant, bar, pool), day trips and back home at night, the whole family including the dog (camper stop), and the closing line invites the visitor to come home this summer.

## 2. The palette as CSS tokens

Taken from the brand guide (Declinaz_LOGO Pionier2021: teal #00ADAA, light teal #A6D9D7, brown #745E51, sand #D3C4B9, off-white) and tuned to the dusk grade of the hero. Declared deviation: sand canvas + a serif display is close to a banned default look, but here it IS the brand's own printed palette, the accent is the brand teal (not terracotta), and the signature line motif keeps it off the stock template. Final dusk tones get sampled from the approved footage after the video gate.

```css
:root{
  --canvas:#F3EEE7;        /* sabbia chiara, never pure white */
  --panel:#E9E0D5;         /* raised cards, sand */
  --night:#17211D;         /* pineta at dusk: hero stage, footer */
  --accent:#00807E;        /* deep brand teal: CTA fill with white text (4.8:1) */
  --accent-hover:#006B69;
  --accent-bright:#00ADAA; /* the logo's teal: lines and marks on dark */
  --accent-muted:#A6D9D7;  /* acqua chiara: whisper glows, particles, borders */
  --text-secondary:#6A574B;
  --text-primary:#33271F;  /* tronco di pino */
}
```

## 3. The type trio

- Display: **Young Serif** 400. Warm, heavy, vintage; the painted signs of a 1950s Italian seaside.
- Body: **Figtree** 400, 500, 600. Quiet and legible.
- Mono labels: **Courier Prime** 400, 700. The typewriter of a 1953 guest register. Since rev 92 the labels above the headings are in Figtree, and since rev 93 Courier Prime is not used anywhere.

## 4. The band map (hero ~480vh, starting points for the flick test)

Footage: one 6s shot. 0 to 1.5s high above the umbrella-pine canopy at sunset, sea glowing on the horizon. 1.5 to 3.5s straight vertical descent into the crowns, needles brushing the lens, sun flaring through branches. 3.5 to 5s through the branches, the camp below with warm string lights. 5 to 6s at rest at eye level: the A-frame glamping glowing under the pines. Action lane: the vertical centre; text lives left, in the sky and canopy shadow. Settle: glamping right of centre, text left.

| Band | Range | Footage moment | Copy (verbatim) | Entrance |
|---|---|---|---|---|
| 1 | 0.00 to 0.22 | above the canopy, sunset haze | kicker "Montalto Marina · dal 1953" / h1 "Sotto i pini, a tre minuti dal mare." | blur-to-sharp (the haze clears), one-time load ramp |
| 2 | 0.25 to 0.50 | descent into the crowns, needles on the lens | "Tre generazioni della stessa famiglia." / "Dal 1953 accogliamo chi torna ogni estate." | drift-down (words fall with the camera) |
| 3 | 0.53 to 0.76 | through the branches, lights appear below | "Il mare, i locali, il paese." / "Tutto a piedi." | scatter (characters gather like lights coming on) |
| 4 | 0.82 to 1.00 | at rest before the glamping | h2 "Bentornati a casa." / "Piazzole, bungalow e glamping nella pineta di Montalto Marina. Aperti da aprile a settembre." / CTA "Richiedi disponibilità" + "Scopri il campeggio" | word-by-word rise into staged settle |

## 5. The static-hero copy block (phones, reduced motion)

Over the ending frame (glamping at dusk), cropped to keep the A-frame:
- kicker: "Montalto Marina · dal 1953"
- headline: "Sotto i pini, a tre minuti dal mare."
- subline: "Tre generazioni della stessa famiglia vi accolgono nella pineta di Montalto Marina. Aperti da aprile a settembre."
- CTA: "Richiedi disponibilità"

## 6. The below-fold outline (every section funnels to #richiesta)

Nav: logo mark + "Pionier Etrusco" · La famiglia · Dove dormire · Il mare · In campeggio · Dintorni · button "Richiedi disponibilità".

**S1 La famiglia** (the logo figure draws itself in line; register-style year stamps)
- label: "Registro ospiti · dal 1953"
- h2: "Tre generazioni, la stessa pineta."
- body: "Il Pionier Etrusco nasce nel 1953 nella pineta di Montalto Marina. Oggi lo porta avanti la terza generazione della stessa famiglia."
- body: "Ci trovi alla reception, al bar, tra le piazzole. Sappiamo chi arriva e chi torna, e tanti ospiti tornano ogni estate con figli e nipoti."
- stamps: "1953 · si apre il campeggio" / "Poi · seconda generazione" / "Oggi · terza generazione"
- album captions: "La reception" / "I fiori della reception"

**S2 Dove dormire** (tabbed showcase with real photos; different skeleton from S1)
- label: "Dove dormire"
- h2: "Scegli la tua casa per l'estate."
- Piazzole: "Per camper, roulotte e tende, all'ombra dei pini. Corrente, acqua e servizi con docce calde." (photos 19, 129, 135)
- Bungalow: "Sette bungalow in legno, con cucina, bagno e veranda. Letti matrimoniali e a castello per le famiglie." (photos 133, 72, 102, 91)
- Glamping: "Due capanne in legno nella pineta. La sera si accendono le lucine." (photos 1, 125)
- Home: "Due case luminose con veranda coperta, per chi vuole più spazio." (photos 121, 166?)  [check which photos are the Home units with the owner]
- Mobile home: "Due mobile home più semplici, per una vacanza essenziale a due passi dal mare." (photos to confirm)
- CTA link: "Chiedi se è libera"

**S3 Il mare** (THE interactive moment)
- label: "Il mare"
- h2: "Il mare è a tre minuti. Provalo."
- button: "Tieni premuto per andare al mare"
- while holding: a line path draws from "La tua piazzola" through drawn pines to "La spiaggia"; a typewriter clock runs 0:00 to 3:00. Release early: eases back.
- on completion: "Sei arrivato." then "Spiagge, locali, negozi: la marina è tutta a piedi. La macchina resta ferma per tutta la vacanza." (photos 140 sunset, 14 kayak and SUP)
- reduced motion: final state shown, no hold required.

**S4 In campeggio**
- label: "In campeggio"
- h2: "Tutto quello che serve, sotto casa."
- Ristorante: "Pizza, pesce e cucina di casa, a pochi passi dalla tua piazzola."
- Bar: "Il caffè del mattino e l'aperitivo della sera."
- Piscina: "Una piccola piscina per i pomeriggi più caldi."
- Animazione: "Giochi e serate per i bambini, e un po' anche per i grandi."
- E-bike: "Noleggio e-bike per la costa e l'entroterra." (photo 185)
- Kitesurf: "Siamo convenzionati con una scuola di kitesurf a Pescia Romana."
- note (only if no photos arrive): line illustrations instead of photos for restaurant, bar, pool, animation. No invented photos of real facilities.

**S5 Con il cane**
- h2: "Viaggi con il cane? Nell'area camper stop è il benvenuto."
- body: "Nella zona camper stop i cani sono ammessi. Scrivicelo nella richiesta e ti teniamo una piazzola lì."
- link: "Richiedi una piazzola camper stop"

**S6 Dintorni** (a drawn map strip, approximate times by car)
- label: "Dintorni"
- h2: "Una gita al giorno. La sera si torna a casa."
- Vulci: "Il parco archeologico e il ponte dell'Abbadia. Circa 25 minuti."
- Tarquinia: "Le tombe etrusche dipinte, con i banchetti che ricordano il nostro logo. Circa 25 minuti."
- Argentario: "Porto Santo Stefano, Porto Ercole, le cale. Circa 50 minuti."
- Isola del Giglio: "Il traghetto parte da Porto Santo Stefano."
- La Tuscia: "Borghi di tufo, lago di Bolsena, Tuscania."
- Pescia Romana: "Spiagge ampie e kitesurf. Circa 10 minuti."

**S7 Dicono di noi** (slow marquee of short verbatim phrases from public reviews)
- "Pineta fantastica" · "Personale cordiale e molto presente" · "Ben ombreggiato" · "La pizza è una goduria al palato" · "Bungalow molto carini" · "Tranquillo"
- attribution: "Dalle recensioni degli ospiti"

**S8 Domande frequenti** (h2: "Prima di partire.")
- "I cani sono ammessi?" / "Sì, nell'area camper stop. Se viaggi con il cane, scrivilo nella richiesta e ti diamo una piazzola lì."
- "Quanto è lontano il mare?" / "Tre minuti a piedi. Il campeggio è al centro della marina: spiaggia, locali e negozi si raggiungono senza auto."
- "Le piazzole sono all'ombra?" / "Sì, sono sotto i pini della pineta. Ci sono piazzole per camper, roulotte e tende."
- "Quando conviene venire?" / "Siamo aperti da aprile a settembre. Luglio e agosto sono i mesi più pieni. Se cerchi più calma e più scelta, giugno e settembre sono perfetti."
- "Cosa c'è dentro il campeggio?" / "Ristorante, bar, una piccola piscina, animazione e noleggio e-bike. Per il kitesurf siamo convenzionati con una scuola a Pescia Romana."
- "Come prenoto?" / "Compila la richiesta qui sotto: si apre la tua email con tutto già scritto. Oppure chiamaci allo 0766 802807 o al 329 3671083. Ti rispondiamo noi, di persona."

**S9 Richiesta (the single CTA, id="richiesta")**
- h2: "Quest'estate, torna a casa."
- sub: "Dicci quando vuoi venire e come viaggi. Ti rispondiamo noi, di persona."
- fields: Nome / Email / Telefono (facoltativo) / Arrivo / Partenza / Sistemazione [Piazzola camper, Piazzola roulotte, Piazzola tenda, Area camper stop con cane, Bungalow, Glamping, Home, Mobile home, Non so ancora] / Adulti / Bambini / Messaggio (placeholder "Per esempio: viaggiamo con un cane, arriviamo in serata...")
- button: "Prepara la richiesta"
- handling: mailto to info@pionieretrusco.com with subject and body pre-filled.
- success state: "La tua email è pronta. Controlla i dati e premi Invia." / fallback: "Non si è aperta? Scrivici a info@pionieretrusco.com o chiamaci allo 0766 802807."

**Footer**
- logo, "Camping Pionier Etrusco", "Via Vulsinia 2, 01014 Montalto Marina (VT)", "0766 802807 · 329 3671083", "info@pionieretrusco.com", "Aperto da aprile a settembre"
- disclosure: "Il video iniziale è un'illustrazione creata con l'intelligenza artificiale. Le foto nelle sezioni sono del campeggio."

## 7. The vector layer plan

- **Signature: la linea etrusca.** One thin teal line in the logo's single-line drawing style. It draws itself on scroll: under the hero it becomes the Etruscan running wave from the brand guide (page 5) as the divider; in S3 it becomes the path from the pitch to the sea. Absence test: without it the page loses both the Etruscan identity and the walk-to-the-sea story.
- The logo banqueter traced to SVG and drawn on in S1.
- Hand-drawn umbrella-pine silhouettes (single line) along the S3 path and the S6 map strip.
- Whisper particles: pine pollen motes drifting in warm light over the hero settle and S3.
- Environment layer: one fixed background of dappled pine shade moving slowly over the sand canvas, 70s cycle.
- Reduced motion: every line fully drawn, particles and drift stopped.

## 8. The engineering list

Blob fetch with the loading ring (streamed if over 8 MB), dt-normalized lerp, gated deadlock-safe seeks, delta-gated DOM writes, band pacing in vh with the flick test, the four-layer legibility system with the worst-frame audit, the five static-hero gates live in CSS and JS with change listeners, complete without video, the quality floor, and the whole-site-animated standard. All per `scrub-pipeline.md`.

## 9. The copy gate

Every viewer-facing line above ships verbatim. The built page must pass the Phase 9 gate: zero em dashes, zero stock words (leverage, seamless, empower, unlock, robust, actionable, data-driven, solutions), plus the body-copy sweep for AI tells. Deliberate devices here ("Il mare, i locali, il paese." / "Tutto a piedi.") are craft and stay.

---

## Revision 2 (owner feedback, 25 Sep 2026)

Hero band copy (verbatim, owner's wording):
| Band | Copy |
|---|---|
| 1 | chip "Camping Pionier Etrusco · dal 1953" / h1 "Dove il mare incontra la Maremma." |
| 2 | "Sotto una pineta, a 3 minuti dal mare." |
| 3 | "3 generazioni della stessa famiglia." / "Dal 1953 accogliamo chi torna ogni estate." |
| 4 | "Bentornati al Camping Pionier Etrusco." / "Piazzole, bungalow, glamping e home nella pineta di Montalto Marina. Aperti da aprile a settembre." / CTA "Prenota" + "Le sistemazioni" |

Static hero: chip as band 1, "Dove il mare incontra la Maremma.", "Sotto una pineta, a 3 minuti dal mare. 3 generazioni della stessa famiglia vi accolgono dal 1953.", CTA "Prenota".

Menu (from the current site): Il camping · Sistemazioni (Piazzole e camper stop, Bungalow, Glamping, Home) · Servizi · Spiagge · Tariffe · Escursioni · Contatti · button "Prenota".

Home page order: hero, Il camping (storia, fauna della pineta), Sistemazioni (4 cards to detail pages, ombrellone incluso), Il mare e le spiagge (walk + Montalto Marina, Murelle, Burano, Argentario), Servizi (ristorante e pizzeria, bar, piscina e area relax, animazione e Mini Club, kayak e kitesurf, noleggio bike + extras), Cani (camper stop pet friendly rules), Tariffe 2026 (season bar, tabs: Bungalow / Glamping e Home / Piazzole / Abbonamenti, offerte strip, PDF), Escursioni (map + 7 places), Dicono di noi, FAQ (6), Prenota form, footer with P. IVA.

Detail pages (generated from one template): piazzole.html, bungalow.html (Monolocale 20, Trilocale 28, Trilocale Superior 48), glamping.html (Luxury Lodge 45), home.html (Premium Comfort 34). Each: photo hero, intro + dotazioni, tipologie with planimetrie, gallery with lightbox, tariffe 2026, incluso / da sapere, CTA to the form with the type preselected (?sist=), other accommodations.

Facts source: current site campingpionieretrusco.it and the official PDF "tariffe-2026.pdf" (PDF wins where they differ: silence from 22:00, short stays 4/4 to 14/6). Mobile homes removed on owner's request.

## Revision 3 (owner feedback, 25 Sep 2026)
- Band 4 headline: "Bentornati al Pionier Etrusco."
- The mono chip is replaced by a round campsite badge (embroidered-patch style, inline SVG): double ring, "CAMPING PIONIER ETRUSCO" on the top arc in Young Serif, "MONTALTO MARINA" on the bottom arc, two small umbrella pines at the sides, the banqueter mark in the centre, "dal 1953". Used in band 1 (rotates in with the load ramp) and in the static hero.
- Detail pages: breadcrumbs over the photo removed. Replaced by an accommodation switcher on solid surfaces: "← Tutte le sistemazioni" + segmented Piazzole · Bungalow · Glamping · Home with the current page in teal.
- Logo PNGs regenerated with pure white strokes (straight alpha).

## Revision 4 (owner feedback, 25 Sep 2026)
- Band 1 badge: replaced by the OFFICIAL round logo from the brand guide (page 2, "declinazioni formato e colore", round version). Extracted as pure vector from the PDF (review/logo/logo-round.svg), inlined once as <symbol id="logo-round">, shown in cream with a soft round backing.
- Band 4: no more heavy black plateau. The scrim now sits on the headline only, with a soft falloff (--sa .78). The subline was removed so the block stays below the string lights, and the band starts at 0.87 so the text lands when the camera is at rest. Audit 3.77 to 4.72 on four screens; flick test OK.
- Camper stop / dogs block (home and piazzole page): quiet card on sand (small photo, smaller heading, plain text link) instead of the full teal band.

## Revision 5 (owner feedback, 25 Sep 2026)
- Hero captions rewritten as ONE sentence told across the four bands (owner's pick):
  1 "Dove il mare incontra la Maremma," / 2 "sotto una pineta a 3 minuti dal mare," / 3 "una famiglia accende le luci per voi, dal 1953." / 4 "Bentornati al Pionier Etrusco."
  Band 3 lands exactly when the string lights appear in the footage (echo principle). Static hero: headline band 1 + subline "sotto una pineta a 3 minuti dal mare, una famiglia accende le luci per voi, dal 1953."
- Historic photos: 4 of 6 from the owner's PDF (25092026_IrJ.pdf), extracted at native resolution, rotated upright: vintage "Camping Pionier" postcard, black and white entrance, colour postcard of the avenue under the pines, family at table. Left out: donkey cart (partial crop) and the hammock postcard (sideways, low detail). Shown as "Dall'archivio di famiglia" polaroid album in the story section, replacing the reception photos.
- Legibility audit after the change: bands 4.05 to 7.91 at 1440x900 and 1280x800.

## Revision 6 (owner feedback, 25 Sep 2026)
- Interactive moment: press-and-hold replaced by a single click. Button "Vai al mare"; one click runs the walk along the path with an eased 1.4 s animation while the clock counts 0:00 to 3:00, then the arrival content appears. Button becomes "Rifai la passeggiata" (click replays). Works with mouse, touch and Enter/Space; reduced motion jumps straight to 3:00.

## Revision 7 (owner feedback, 25 Sep 2026)
- Servizi: 5 cards instead of 6. The big photo card is now "Sport" and holds all sport info: Noleggio bike / Kayak sul fiume Fiora ("Weekend in kayak, anche con una notte in tenda sulle rive. Non serve essere atleti. Offerte Camping + Kayak in primavera e a settembre.", from the current site's offer page) / Kitesurf (scuola convenzionata di Pescia Romana) / Beach volley, bocce e calcetto (area relax, accanto alla piscina). The separate "Kayak e kitesurf" card was removed; the pool card no longer repeats the sports. Grid now fills exactly: big card 2x2 + four cards.

## Revision 8 (owner feedback, 25 Sep 2026)
- Accommodation cards: subtitle aligned across cards (titles reserve two lines and sit on the bottom line on multi-column layouts), subtitle in Figtree 500 15.5px; price row grouped ("da € 9 a notte"), "+ € 10 a persona" removed (home and detail pages).
- Band 4: "Benvenuti al Pionier Etrusco." bigger, one wide line across the lawn at the bottom (clamp 38px to 76px, capped by viewport height), buttons on the same row at the right; soft scrim on the headline only.
- One entrance for every phrase: all four bands use the same word-by-word rise (same ramp 0.06); the round logo fades and rises with band 1.
- Audit: bands 3.75 to 9.47 on four screens (band 3 gets a deeper scrim below 760px of height).

## Revision 9 (owner feedback, 25 Sep 2026)
- Accommodation card title "Piazzole" (was "Piazzole e camper stop"), home and detail pages; the two-line title reservation removed, all titles and subtitles align on one line.
- Camper stop CTA (home dog card and piazzole page): "Richiedi info" calls 0766 802807, with the note "Le tariffe del camper stop si ricevono per telefono: 0766 802807" (camper stop prices are not public).
- Contacts in the Prenota section: list with icons, phones and email in Young Serif 21 to 26px, small mono labels (Fisso, Cellulare, Email, Indirizzo).

## Revision 10 (owner feedback, 25 Sep 2026)
- The "casa" concept is replaced by "camping" in all copy:
  - storia: "Il nostro obiettivo è semplice: che il Pionier Etrusco diventi il vostro camping, quello a cui tornare ogni estate."
  - sistemazioni h2: "Scegli il tuo modo di fare camping."
  - servizi h2: "Tutto quello che serve, dentro il camping."
  - escursioni h2: "Una gita al giorno. La sera si torna in camping."
  - prenota h2: "Quest'estate, ci vediamo in camping."
  - bungalow lede "Bungalow in legno immersi nella pineta secolare, ..."; intro h2 "Camping sotto i pini, in un bungalow di legno."
  - glamping lede "... con tutti i comfort: cucina, bagno privato e due camere. Il camping in tenda, ma comodo."
- Headings: max-width 24ch with balanced wrapping (no orphan word on the last line).

## Revision 11 (owner feedback, 25 Sep 2026)
- Escursioni map: campsite pin moved inland from (374,232), which sat 8 units on the sea side of the coast, to (390,206), 24 units on land; label "Pionier Etrusco" moved to the right of the pin (408,212), 37+ units above the coastline, no crossing. Also fixed two labels the coast line touched: Tarquinia now right of its point (576,337), Argentario below its symbol (40,170).

## Revision 12 (owner photo and video selection, 28 Sep 2026)
- 9 owner videos encoded as silent vertical reels (540x960, H.264, no audio track, ~1 to 2 MB each, poster frames), loaded lazily near the viewport, autoplaying muted only while at least 55% visible, paused off screen and on hidden tabs; click, tap or Enter toggles pause; reduced motion never autoplays. Instagram-like card: progress bar, avatar with the logo mark, caption.
- Home: new dark section "Il camping, dal vivo." with 7 reels (pineta, glamping, piazzole, docce e servizi, e-bike sulle strade bianche, fino a Vulci, kitesurf) and prev/next buttons, placed after Servizi.
- Detail pages: "Dal vivo." reels (piazzole 2, glamping 2, bungalow 1).
- Photos: bungalow types get their own mini galleries from the owner's 2/4/6-posti folders (lightbox browses per gallery); new heroes (bungalow exterior, glamping at night with lights, piazzole at sunset, Home at dusk); refreshed galleries; bathrooms added to the piazzole gallery; Sport card photo = e-bike at the lake near Vulci; "Oggi" row of three flower photos above the family archive.
- Left out: the photo of a woman holding a dog next to the pool loungers (dogs are not allowed in the pool area).

## Revision 13 (owner feedback, 28 Sep 2026)
- Duplicates removed, best kept: Home (keep home-2 golden light as hero and card; drop home-esterno with grey structure and photographer shadow, drop home-1 hidden by a tree); Glamping (one daylight shot glam-fiori, one night shot glam-notte as hero; dropped glamping-giorno, glam-bici, glamping-sera, interiors 2 and 4); Bungalow (hero bung-hero cropped to remove the camper at the left; dropped bungalow-pineta, bung-esterno-2 with camper, and general-gallery photos that repeated the Monolocale room, veranda and bathroom); Piazzole (dropped viale-camper = camper-stop, piaz-3 cluttered, hero piaz-11 no longer repeated in the gallery). Home page cards now use bung-hero, glam-fiori, home-2.
- Professional grade on all 53 site photos, rendered from the originals (HEIC) in one pass (scratchpad grade.py): exteriors = S-curve with opened shadows + vibrance 0.2 + clarity; wood interiors = cooled orange cast (colortemperature 7800 mix 0.5 + colour balance), bright airy mids, clean whites, wood saturation 0.9; night = lifted shadows; sunsets = richer contrast; old-site interiors = light clarity only. Pre-grade copies kept in review/foto-prima-correzione.

## Revision 14 (owner feedback, 28 Sep 2026)
- Piazzole page: the "Area camper stop" block moved to the bottom (after Tariffe, before the final CTA band), photo removed (.cani-band.no-photo, single column).
- bung-pino (bungalow gallery): pink paving slabs cleaned of bird droppings, stains and debris and made uniform. Higgsfield gpt_image_2_5 retouch on a 4:5 crop of the paving only (2.75 credits), colour-matched to the graded photo (U +3, V -5, Y +2) and composited back with a feathered mask on the tree and step side; tree, deck, stones and weeds stay original. Master saved as review/bung-pino-pulita.png; manifest marks it 'keep' so re-grading never overwrites it.

## Revision 15 (owner feedback, 28 Sep 2026)
- Detail pages: the separate "Dal vivo." reels section is gone. Owner picked "Reel dentro la galleria": the reels are now tiles inside the "Guarda da vicino." masonry, mixed with the photos (slots 2 and 5), full column width, 9:16, same Instagram-style card (progress bar, avatar, caption), autoplay muted only while visible. Lightbox still browses photos only.
- Gallery subtitle on pages with video (owner's pick): "Il verde della pineta, in pochi secondi." Not shown on home.html, which has no video.

## Revision 16 (owner feedback, 28 Sep 2026)
- Camper stop / dog banner: no photo anywhere on the site (home #cani and piazzole #camper-stop both use .cani-band.no-photo). No page references camper-stop.jpg any more.
- Spacing rule: wherever a section meets a neighbour with a different background, its content keeps at least 24px from that edge (home #cani now has 48px on top, like piazzole #camper-stop). Automated audit on all 5 pages, desktop and phone: passes.

## Revision 17 (owner photo review, 28 Sep 2026)
- Bungalow types use ALL photos from the owner's reviewed folders, graded with the same pipeline:
  - Monolocale (2 posti, 6): mono-passerella, mono-camera, mono-cucina, mono-veranda, mono-bagno, mono-doccia.
  - Trilocale 28 (4 posti, 8): tri-esterno, tri-ingresso, tri-104, tri-cucina, tri-camera, tri-bagno, tri-veranda, tri-veranda-2.
  - Superior 48 (6 posti, 8): sup-esterno, sup-soggiorno, sup-soggiorno-2, sup-cucina, sup-camera, sup-bagno, sup-bagno-2, sup-veranda.
- Cover ("Immagine copertina bungalow", 6 posti folder): bungalow page hero = bung-cover.jpg (16:9 from the 3024x4032 original, left 25% cropped out to remove the grey building); home and detail-page cards = bung-cover-card.jpg (4:5 crop centred on the bungalow).
- Fix: plan figures had the browser's default figure margin (tiny plans, overflow on phones); .type .plan now margin 0.

## Revision 18 (owner feedback, 28 Sep 2026)
- New bungalow cover = "EXT bungalow 4 posti" (tiled roof, awnings, hedge, globe lamp): bung-cover.jpg (16:9 band from the 3024x4032 original, centred on the bungalow) for the bungalow page hero; bung-cover-card.jpg (4:5, full width) for the home and detail-page cards. The photo also stays in the Trilocale 28 gallery.
- The previous cover ("Immagine copertina bungalow", 6 posti folder) moves into the Superior gallery as sup-pineta.jpg (grey building cropped out), so every photo in the 2/4/6 posti folders is still used.

## Revision 19 (owner feedback, 28 Sep 2026)
- Sea section ("Il mare è a 3 minuti. Provalo."): collapsed before the click. The arrival content and the four beaches sit in .mare-more (grid rows 0fr, aria-hidden) and open to 1fr with a 0.9s ease when the walk reaches 3:00 (.mare.open). It stays open on "Rifai la passeggiata". Collapse is applied by the script, so without JS the content stays visible; reduced motion opens it immediately. Measured: desktop 930px closed / 1633px open; phone 696px / 2077px.

## Revision 20 (owner feedback, 28 Sep 2026)
- Removed from the Superior gallery: "Bagno bungalow grande" (window with checkered curtain) = sup-bagno-2.
- Missing rooms taken from the current site (campingpionieretrusco.it/bungalow/ and its three detail pages, saved in review/oldsite-bung): Trilocale 28 gets the bunk-bed room (T-06 -> tri-castello); Superior gets the second bedroom with two beds (2026 photo, Trilocale-cameretta -> sup-cameretta) and the bunk-bed room (S-02-2 -> sup-castello). Monolocale: nothing missing (the site's older bathroom photos show the pre-renovation bathroom).
- Not added, pending owner: the 2026 Superior kitchen photo (Trilocale-cucina.png, induction hob) differs from the owner's kitchen photo.

## Revision 21 (owner confirmation, 28 Sep 2026)
- Superior kitchen: the current kitchen is the induction one. sup-cucina.jpg now comes from the site's 2026 photo (Trilocale-cucina.png, 1400px); the owner's older kitchen photo ("Cucina bungalow grande buona") is no longer used. Alt: "Trilocale Superior: la cucina con piano a induzione".

## Revision 22 (owner feedback, 28 Sep 2026)
- Removed bung-veranda-cappello (veranda table with the branded tote bag, hat and books) from the bungalow gallery.

## Revision 23 (owner feedback, 28 Sep 2026)
- mono-camera (Monolocale bedroom) retouched with Higgsfield gpt_image_2_5 (2k, 2.75 credits): bedspread smoothed and neatly made, the hat hanging at the top left removed, window light balanced (garden and pines visible, luminous curtain). Master review/mono-camera-ritoccata.png, pre-retouch copy in review/foto-prima-correzione; manifest marks it keep.
- mono-camera, 2 more retouches (5.5 credits): more daylight and a sunbeam on bed and floor; through the window a distant umbrella pine on the left with a reed fence (cannucce) behind; then the sheer curtain closed across the window, pine softly visible through it. Master replaced in review/mono-camera-ritoccata.png.

## Revision 24 (owner feedback, 28 Sep 2026)
- Detail-page footer: removed the photo-credits line ("Foto del campeggio. Le foto degli interni e le planimetrie provengono dal sito del campeggio."). The home footer keeps the AI note about the opening video.

## Revision 25 (owner feedback, 28 Sep 2026)
- Settle band ("Benvenuti al Pionier Etrusco.") moved to the LEFT as a block: two lines ("Benvenuti al" / "Pionier Etrusco.", max-width 8.6em) with the two buttons below, top at 38vh, beside the narrowing A-frame (left edge ~39% of the frame at mid height). Size follows the free room: clamp(34px, (50vw - 19.6vh - gut - 40px) / 8.1, 96px); checked on 6 screens (1024 to 2560 wide), never touches the glamping.
- Band now starts at 0.9 (ramp 0.05) so the text lands once the camera rests; soft plateau scrim on the headline (--sa .83, fades to 0 at the edges); ghost button gets a dark translucent fill over the string lights. Audit: band 4 at 3.68 to 4.15 on four screens; flick test 6/3/2 for every band.

## Revision 26 (owner feedback, 28 Sep 2026)
- End cue: a round arrow at the bottom centre of the last scene (54px, dark translucent fill, soft bob), fades in with the settle (progress 0.94 to 0.985), links to #camping (smooth scroll). Always visible on the static hero (phones, reduced motion), hidden on very short screens. Tested: hidden at top and mid video, visible at the end, click lands on the story section; phone OK.

## Revision 27 (owner feedback, 28 Sep 2026)
- The small "SCORRI" mono label with chevron is gone. One scroll cue for the whole video: the same round arrow (54px, dark translucent fill, cream border, soft bob) at the bottom centre of every scene, visible once the video is ready (or failed). Click = next phrase (scrolls to where that phrase is assembled: 0.32, 0.59, 0.96), from the last scene = #camping. aria-label "Avanti". Tested through all four scenes.

## Revision 28 (owner feedback, 28 Sep 2026)
- Camper stop / dog section spacing balanced on home (#cani) and piazzole (#camper-stop): 72px above and below the card; the card spans the full content width (like the other sections) with inner padding clamp(24-36px) x clamp(24-44px). Measured 72/72 on desktop and phone.

## Revision 29 (owner feedback, 28 Sep 2026)
- Escursioni map: the teal ring (was the Bolsena lake around La Tuscia) now circles Vulci (ellipse translated to centre 420,132); Vulci label moved right of the ring (482,137); La Tuscia label placed next to its point (560,83, end-anchored). No label overlaps on desktop or phone.

## Revision 30 (owner feedback, 28 Sep 2026)
- The address opens Google Maps (new tab; the Maps app on phones): contacts in Prenota (label "Indirizzo · apri in Google Maps") and the footer address on all 5 pages. URL: google.com/maps/search/?api=1&query=Camping Pionier Etrusco, Via Vulsinia 2, Montalto Marina.

## Revision 31 (owner pick, 28 Sep 2026)
- Story stamps under the logo (owner picked "La pineta"): "1953 · Le prime tende, all'ombra dei pini." / "Poi · I pini crescono. Anche la famiglia." / "Oggi · Terza generazione, stessa ombra." (.stamps max-width 420px, one line each on desktop).
- Rev 31b: third stamp ("Oggi") removed on owner request; two lines remain.

### Rev 32: detail hero facts no longer look like buttons
The owner found the pill chips under the lede looked clickable. `.facts` is now a plain info line: a hairline rule above, Figtree 500 15.5px text with a small teal dot before each item, no border, no fill. The rule spans only the row (`width:fit-content`). One row on desktop; wraps to 2 or 3 rows on phones with no overflow.

### Rev 33: camping map redrawn in the site style (preview only)
The owner supplied the printed camping map. Redrawn as SVG, traced in the source pixel space (2000x1381) so the layout stays faithful. It has 185 pitch cells with numbers, 7 bungalows, glamping, technical rooms, 31 service markers and the left zone (area mediterranea, laghetto, parcheggio, camper stop, area sport, piscina).
Style: cream ground; muted sage land with filled crown pattern; teal fence line; earthy pitch tones (P #E6C9A8, T #C4855C, G #7A4E3D); Courier Prime numbers; white marker discs with teal line icons.
Views: "Tutto il camping" and "Zoom sulle piazzole" (viewBox tween; numbers only in zoom). Legend buttons filter by type or service; tooltips on hover or tap. Phones: 1000px map in a horizontal scroller.
Files:
- `assets/mappa.css`, `assets/mappa.js`;
- preview page `mappa-anteprima.html` (noindex). Delete it before deploy;
- generator `scratchpad/mappa/gen-mappa.mjs`.
Placement not decided yet. The original map has no Home category.

### Rev 34: map placed in the home page and anchor fix
- The map section `#mappa` now sits after Servizi, on a panel background. Heading "Ogni piazzola, ogni servizio." `gen-mappa.mjs` injects it between `<!-- mappa:start -->` and `<!-- mappa:end -->`. The preview page is deleted.
- `index.html` links `assets/mappa.css` and `assets/mappa.js`.
- The Piazzole page intro links to `index.html?vista=piazzole#mappa`, which opens the map on the zoom view.
- Bug fix, older than the map: links from other pages to home anchors (for example `#richiesta` from the detail CTAs) landed 600 to 1200px too low. Cause: the sea section collapsed with its 0.9s transition after the browser had already jumped. Fix: the initial collapse runs with no transition, and a one-time re-align to the hash runs on rAF and on load, skipped if the visitor has already scrolled. All anchors now land at 64px, under the nav.

### Rev 35: map services trimmed
The owner asked to keep one Reception icon only, the one in the camp (right side), and to remove Presa di corrente, Area TV and Area Wi-Fi from both the map and the legend. Bar and ristorante markers are spread across the freed space. There are now 27 markers and 19 legend services.

### Rev 36: glamping and home units on the map
- Glamping: 117+118 are merged into Glamping 117, and 130+131 into Glamping 130. There are now 2 glamping instead of 4.
- Home: 121+122 are merged into Home 121, and 124+125 into Home 124. New type H, colour slate blue #587486, with its own legend button "Home". Legend order: P, T, G, B, GL, H, L.
- Each merged unit keeps the first number of its pair. All other pitch numbers are unchanged, since they match the signs on the ground. 181 cells.

### Rev 37: hero shortened to 3 steps
The owner found the header too long. The third band ("una famiglia accende le luci per voi, dal 1953.") is removed, and band 2 now ends with a period: "sotto una pineta a 3 minuti dal mare."
- Timings: b1 0 to 0.30 (ramp .06); b2 0.36 to 0.68 (ramp .07); b4 0.86 to 1 (ramp .06).
- `.hero` height goes from 560vh to 420vh.
- `.b3` rules are removed.
- The static phone copy is updated to match.
- The settle scrim `--sa` goes from .83 to .86, because 1280x800 measured 3.49.
Worst-frame audit (`t4b.mjs`), headline contrast by band:
| Viewport | b1 | b2 | b4 |
|---|---|---|---|
| 1440x900 | 7.12 | 4.30 | 3.83 |
| 1366x680 | 8.10 | 3.71 | 4.52 |
| 1920x1000 | 9.02 | 3.63 | 4.26 |
| 1280x800 | 7.43 | 4.32 | 3.69 |
The arrow now stops at 0.44, then 0.93, then goes to #camping.

### Rev 38: second hero step aligned right
On owner request, `.b2` now sits at the bottom right: `right:var(--gut)`, `text-align:right`, and the headline pushed right with `margin-left:auto`.
Worst headline contrast at full opacity:
| Viewport | Contrast |
|---|---|
| 1440x900 | 5.17 |
| 1366x680 | 5.32 |
| 1920x1000 | 5.73 |
| 1280x800 | 5.03 |
All four are better than the left position.

### Rev 39: new glamping detail hero
- The owner supplied `foto-selezione/Camping/Glamping/copertina glamping.JPG`, a portrait photo at 1200x1600.
- It got the ext grade at full size and is saved as `assets/foto/glam-cover.jpg`, logged in `manifest.py`.
- The glamping hero is now `glam-cover.jpg` at `50% 56%`. `glam-notte` stays in the gallery.
- On desktop the title partly covers the tent. A split layout (photo on the right, text on the night background) was offered, and the owner chose to keep full width, consistent with the other pages.

### Rev 40: reception reel
The owner added `foto-selezione/Camping/Verde/Verde reception.MP4`, a 17.9s clip at 464x832.
- Encoded as `assets/video/reel-reception.mp4`: 464x832 native size, 24 fps, H.264 main, crf 31, no audio, faststart, 2.36 MB.
- Poster: `reel-reception.jpg`.
- Placed in the home reels as the second card, after La pineta. Caption "La reception", with "tra fiori e piante" below it. There are now 8 reels.

### Rev 41: usability test round (two testers, about 60 years old); all six fixes approved by the owner

1. **Price calculator (`assets/calc.js`, listino 2026).**
   - Placement: at the top of #tariffe on home (`#calcola`, all 7 types) and in #prezzi on every detail page (only that page's types).
   - Steps:
     - Step 1: large radio cards.
     - Step 2, weeks: arrival-week select with the price in each option, plus a weeks stepper (Sat to Sat for bungalows, Sun to Sun for glamping and home).
     - Step 2, piazzole: arrival and departure dates, adult and child steppers, second car.
     - Result: a dark panel with the total, one line per week or per season, notes, and "Richiedi disponibilità per queste date".
   - Rules applied: minimum 2 people billed per pitch; high-season warning under 7 nights; €50 kitchenette cleaning note; short-stay note.
   - The CTA fills the form (`window.prefillRequest`, or `?sist&arrivo&partenza&adulti&bambini` from the detail pages).
   - Numbers use a dot for thousands. Dates use Italian elision ("dall'8", "all'11", "1°").
   - **Next season:** update YEAR, the band dates and the prices at the top of calc.js.
2. **Full listino.** On home it sits inside `<details class="listino">` ("Vedi tutte le tariffe"). Table dates are now written in words everywhere ("dal 4 aprile al 23 maggio").
3. **Detail pages** (`tools/gen-pages.mjs`).
   - Header: lower (64vh), and facts are real links (#tipologie, #prezzi) with an arrow.
   - Photo-first type cards right after the header. Each card has:
     - a scroll-snap photo strip with arrows, "1 di N", and a tap to open the lightbox;
     - the price;
     - "Richiedi disponibilità" and "Calcola il prezzo" (→ #calcola, preselects the type);
     - a "Guarda la planimetria" thumbnail.
   - Glamping and Home now have photos in their card. Piazzole shows its gallery first.
   - Fixed action bar "Prezzi / Richiedi disponibilità": appears once the hero, CTA band and footer are out of view.
4. **Home hero cue.** It is now a labelled pill, "Scopri il camping". After 4.5s idle at the top, a "Scorri o tocca qui" bubble and a pulse appear (desktop scrub only).
5. **Story.**
   - "1953" and "Poi" are buttons with a thumbnail and "Guarda le foto di allora / di oggi", opening the archive and today's photos in the lightbox.
   - The Oggi row and the archive album images open the lightbox too.
6. **Services.**
   - Cards have "Guarda le foto (n)" (the whole card opens the photos) and "Vedi sulla mappa".
   - The service list items are links that scroll to the map and highlight that service (the map accepts several keys, e.g. "bagni,docce"). Wi-fi stays plain text.
   - New photos come from the owner's current site: piscina-1/2, piscina-giochi, ristorante-esterno, animazione-prato, beach-volley. Stock photos there (seafood, group on the beach) were not used.
   - The bar still has no photo.
7. **Beaches.** Now cards.
   - Montalto Marina has 6 photos (new: mare-onde, mare-bici, mare-orizzonte).
   - Le Murelle, Burano and Argentario open Google Maps (photos and route) until the owner sends photos.
8. **Shared lightbox.** Adds a caption, "n di N", touch swipe, and any `[data-photos]` trigger.
9. **Scroll fixes.** In-page anchors re-align after scroll ends, because lazy images above the target shift the page. `.detail` got `scroll-margin-top`.

**Maintenance:** the generators and helpers now live in `tools/` (`gen-pages.mjs`, `gen-mappa.mjs`, `manifest.py`, `grade.py`, `cdp.mjs`). The system temp cleaner had deleted some older scratchpad files.

### Rev 42: service cards without buttons
The owner disliked the "Guarda le foto (n)" and "Vedi sulla mappa" buttons on the service cards, so both are removed.
- Cards that have photos now carry `data-photos`, `role=button` and `tabindex`, so the whole card opens the lightbox.
- Small cards show a polaroid-style stack of up to 3 thumbnails in the top-right corner, with a teal camera badge showing the count. The stack fans out on hover.
- The Sport photo card shows a "5 foto" badge on its picture.
- The Bar has no photos and stays a plain card.
- The service list under the cards still links to the map.

### Rev 43: owner feedback on the usability round

- **Story.** The 1953/Poi buttons are removed. Under the logo there is only "dal 1953" (Young Serif, teal).
- **Beaches.** The "Guarda le foto" button on the Montalto card is removed; the photo with its "6 foto" badge still opens the gallery.
- **Services.** "Wi-fi gratuito" is removed from the services list.
- **Map.**
  - The camping entrance is added, as on the 2025 printed map (`review/mappa/mappa-camping-2025.jpg`, re-downloaded because the temp cleaner deleted the source image). It sits on the left fence at about (1006,668), just below the reception: an accent marker with an always-visible "Ingresso" pill and a gap in the fence.
  - It is also listed first in the services legend.
  - Tapping a map icon now selects that service, and tapping it again deselects it.
  - A "Togli la selezione" button appears whenever something is selected, and the intro says "Toccalo di nuovo per tornare alla mappa completa".
  - The camp zoom view is widened to [925,515,1030,414] so the label fits.
- **Calculator, redesigned.**
  - One card with three columns of equal height: 1 Dove vuoi dormire (a native select; a fixed label on single-type pages), 2 Quando arrivi, 3 Il tuo prezzo (light teal column). All three are visible from the start.
  - Before a choice, step 2 shows a disabled select "Prima scegli la sistemazione" and step 3 shows "€ ...".
  - Labels are short enough for phones: "5 → 12 luglio, € 1.150", with "(da domenica a domenica)" in the field label.
  - Stacked on screens under 960px.
- **Excursions.** Each time now shows how to get there: a car icon with "circa 25 min in auto"; the Giglio shows a ferry icon with "in traghetto".
- **Detail pages.** The facts tags are removed from the header. A new page structure has been proposed to the owner and is awaiting approval.

### Rev 44: detail pages rebuilt with structure A (approved by the owner)

Sections in order, each answering one question, with no repeats:
1. **Header.** Title, one sentence, "Richiedi disponibilità" and "Vedi i prezzi". No tags.
2. **Le foto (#foto).** One mosaic grid: the first photo is 2×2 and the reels are 2 rows tall (4 columns on desktop, 2 on phones). Glamping and Home now show their photos here.
3. **Quale scegliere (#tipologie).** Bungalow only. Three equal cards, each with:
   - a cover photo with a "N foto" badge (it opens all photos of that type in the lightbox, starting at the cover);
   - the name, number of people and description;
   - the price, aligned at the bottom;
   - the links "Guarda la planimetria" and "Calcola il prezzo" (→ #calcola, preselects the type).
4. **Cosa trovi (#dentro).** On the left, the description (plus the map link on Piazzole, plus the floor plan on single-type pages). On the right, the equipment and an "Incluso nel prezzo" checklist.
   - Camper stop: on Piazzole only, right after this section.
5. **Quanto costa (#prezzi).** The calculator, then the full listino, then the PDF.
6. **Da sapere.** The rules as a two-column list with info icons.
7. **Closing.** The CTA band, then "Altre sistemazioni", then the footer. The action bar stays.

The old photo-strip type cards and the dark "Da sapere" box are gone. Template: `tools/gen-pages.mjs`. Backup of the previous version: `tools/gen-pages.backup-rev43.mjs`.

### Rev 45: detail page order adjusted by the owner

- **Section order.**
  - Bungalow, Glamping and Home: header, Quale scegliere / La sistemazione (#tipologie), Cosa è incluso (#dentro), Quanto costa (#prezzi), Le foto (#foto), Da sapere, CTA band, Altre sistemazioni.
  - Glamping and Home get one wide card (photo on the left, details on the right; stacked on phones). It carries "N foto", the price, "Guarda la planimetria" and "Calcola il prezzo".
  - Piazzole: header, foto, Cosa trovi, prezzi, Da sapere, CTA "Ti teniamo la piazzola giusta", **camper stop**, Altre sistemazioni.
- **Included items.** The "Incluso nel prezzo" checklist card is removed on every page.
  - Units: the four useful items are merged into the equipment grid as "Dotazioni e servizi": Pulizia iniziale e finale, Biancheria da letto, Parcheggio di 1 auto, Wi-fi (new icons: clean, linen).
  - Piazzole: the equipment list already said "Incluso nel prezzo", so the card was a duplicate.
- **Spacing.**
  - Every section boundary is 96px.
  - Sections after the coloured price band get their own 96px top.
  - The first photo section gets a 96px top.
  - The camper stop has a 96px top under the dark band.
  - The single-type card photo no longer sets the card height (it is absolutely positioned, minimum 400px).

### Rev 46: calendar calculator, and deselecting the map by tapping outside

- **Map.** A click anywhere outside the icons, the legend, the highlighted pitches, the view toggle and the "Vedi sulla mappa" links clears the selection. The intro now says "toccalo di nuovo o tocca un punto qualsiasi fuori".
- **Calculator.** Rebuilt again: the weeks dropdown is gone. One card, three columns:
  1. **Column 1.** Step 1 "Dove vuoi dormire?" (select), then step 2 "Quanti siete?".
     - Adults and children steppers start at 0.
     - The maximum per type is enforced, and the plus buttons switch off at the limit: Monolocale 2 (+ lettino), Trilocale 4, Superior 5 or 6, Glamping 4, Home 4, Piazzola 8.
     - Pitches get "Bambini (3-7 anni)", the second-car checkbox and the minimum-2-people note.
  2. **Column 2.** Step 3 "Quando arrivi?": a month calendar with Monday as the first day, plus month navigation.
     - Weekly stays (Sat to Sat bungalows, Sun to Sun glamping and home): hovering highlights the whole week. A tap selects the arrival week; a tap on a later week extends the stay to the end of that week; a tap on an earlier week restarts.
     - Pitches: tap the arrival day, then the departure day.
     - A summary line ("Dal sabato 4 luglio al sabato 18 luglio (2 settimane)") with a "Cambia date" link.
     - Days before today are disabled, except when the listed season is already over (as now), so it can still be tested.
  3. **Column 3.** Step 4 "Il tuo prezzo": no price until type, at least one adult and full dates are set. Until then it shows a checklist of what is still missing.
- The request now carries the adults and children for every type.
- **Verified:** Trilocale 2 weeks from 4 July = € 2.000; pitch 3 to 10 August with 4 adults = € 588.

### Rev 47: calendar days can be deselected

- Tapping the **first day** again clears all the dates.
- Tapping the **last day** again:
  - pitches: removes the departure, so you choose it again;
  - weekly stays: removes the last week, or clears everything if there was only one week.
- The chosen first and last days are always tappable, even when outside a bookable week (for example the final checkout day).
- The summary line explains it: "Per togliere un giorno toccalo di nuovo, oppure cancella le date".

### Rev 48: new display typography, "Editoriale" (owner choice: version C, terracotta)

- **Display face.** Young Serif is replaced by **Playfair Display**, loaded as a variable font (`ital,wght@0,400..900;1,400..900`). The token `--f-display` now points to it.
- **Weights.**
  - 900: hero captions, `.h2`, page-hero h1, "dal 1953" (italic), the "Sei arrivato" line, the calculator title. Letter-spacing -.015 to -.02em.
  - 700: every other display use (card titles, prices, calendar month, contacts, marquee (italic), footer name).
- **Editorial accent.** One key word per heading is wrapped in `<em>` and set in italic terracotta.
  - New tokens: `--terra:#A65A33` on light backgrounds (4.4:1 on canvas) and `--terra-light:#E8A27A` on dark ones (hero, page heroes, mare, reels, CTA band, richiesta).
  - The hero split script keeps `<em>` words as accent words (`.w.k`).
  - Hero accents: mare, Maremma / pineta, mare / Pionier Etrusco.
- **Figures.** `font-variant-numeric:lining-nums` is set on html, because Playfair defaults to old-style numbers; the price table uses lining-nums with tabular-nums.
- **Hero sizes.** `.hero-h` is clamp(46px,6.6vw,104px). The settle headline divisor is now 8.4 with a 96px max, so "Etrusco." stays clear of the lit A-frame on wide screens.
- **Legibility audit** (`tools/audit-hero.mjs`, now kept in the project), worst plain / accent contrast:

| Screen | Band 1 | Band 2 | Band 4 |
|---|---|---|---|
| 1440x900 | 8.4 / 4.9 | 5.7 / 3.5 | 8.0 / 6.7 |
| 1280x800 | 8.4 / 4.8 | 5.8 / 3.4 | 7.0 / 6.7 |
| 1366x680 | 9.5 / 5.2 | 6.0 / 4.0 | 7.8 / 5.9 |
| 1920x1000 | 9.2 / 4.9 | 4.8 / 3.7 | 6.2 / 4.0 |

- **Backups:** `review/site.backup-rev47.css` and `review/index.backup-rev47.html`.

### Rev 49: bigger settle headline
On request ("questa scritta deve essere più grande"), the last hero phrase now sets on three lines: Benvenuti al / *Pionier* / *Etrusco.*
- `max-width:6.2em` forces the breaks.
- Font size: `clamp(40px, (50vw - 19.6vh - gut - 40px)/5.8, 132px)` with line-height 1. That is about 45% larger: 116px at 2000x1100, 74px at 1440x900.
- The widest line sits highest, where the A-frame leaves the most room, and the shorter lines follow the tent's slope.
- `.b4` moved from top 38vh to 34vh.
- Scrim: `--sa` .93, and the inset is widened to -40% -30% -58% -40% to cover the lit trunk at the lower left.

Worst-frame audit, plain / accent: 2000x1100 5.0/7.9 · 1920x1000 5.4/8.2 · 1440x900 5.8/5.7 · 1280x800 5.7/6.7 · 1366x680 5.5/8.0.

### Rev 50: Etruscan running-dog waves
The owner sent the classic angular "running dog" frieze (the teal wave on the printed map and old site), and all waves now follow it.

The shape is a polyline per unit (fractions of unit width and height): crest (.42,.12), crest end (.84,.38), hook back (.58,.53), down (.50,.81), foot (.82,.90). The long diagonal then runs up to the next crest. Joins are miter, caps butt.

Where it is used:
- **Divider under the hero.** Generated in `site.js` (`drawWaves`) at the real rendered width, with unit 40 and height 26px, stroke 5. It is redrawn on resize, so the units no longer shrink on phones. The scroll-draw animation is unchanged.
- **Walk to the sea.** Two rows (4 and 3 units, unit 22), stroke 3, drawn on arrival.
- **Excursions map.** Two runs off Giglio (unit 18), stroke 2.4.
- **Camping map lake.** Two small runs (unit 11), stroke 1.8, generated in `tools/gen-mappa.mjs`.

### Rev 51: Piazzole wording
- The Piazzole page h1 is now just "Piazzole"; "camper stop" is removed from the title. The camper stop stays in the lede, in its own section, and in the nav label "Piazzole e camper stop".
- The calculator option now reads "Piazzola per camper, roulotte o tenda", adding roulotte. The listino rows already said "roulotte, camper, tendauto o tenda".

### Rev 52: pitches selectable on the map like services
Tapping any cell (pitch, bungalow, glamping, home, technical room) works like a service icon:
- it selects that type, so every cell of the type lights up, the others dim and the legend button shows pressed;
- the tapped cell gets a dark outline (`.cell.cur`) and its label;
- in the full view, it zooms in first;
- tapping the same cell again clears everything. A tap on another cell moves the selection, and a tap outside clears it.

### Rev 53: one pitch at a time
Tapping a cell now highlights only that cell (`curCell`). Every other cell, including those of the same type, and every service icon fade out. The legend type stays unpressed, and the tapped cell keeps its dark outline and label. A second tap on it, "Togli la selezione", or a tap outside clears it. The legend "Sistemazioni" buttons still highlight a whole type.

### Rev 54: a stronger "switched off" state on the map
At 16% opacity the dimmed cells still showed their colour and number, so the owner still saw "all of them". When anything is selected (one cell, a type or a service), every other cell now becomes flat light grey (#E9E4DC) with no number, and the teal halo layer fades out. Only the selected place keeps its colour, its number and its outline.

### Rev 55: tapping a pitch only outlines it
Owner correction: the other pitches must stay enabled. Tapping a cell now only adds the dark outline (`.cur`, 2.6px) and its label, and nothing is dimmed. A second tap on the same cell, "Togli la selezione", or a tap outside removes the outline. The switched-off grey state (rev 54) now applies only when a type is chosen from the legend or a service is selected.

### Rev 56: request form, every field required
- **Required.** Nome, email, telefono (no longer "facoltativo"), arrivo, partenza, sistemazione, adulti and bambini. Only the message stays optional, and its label says so.
- **Starting values.** The accommodation select starts on a disabled "Scegli la sistemazione" option; "Non so ancora" is still a valid choice. Adults start empty (placeholder "Quanti?"). Children start at 0.
- **On submit,** each field with a problem:
  - turns red (label, 2px red border, light red fill);
  - shows a plain message underneath, e.g. "Scrivi il tuo nome.", "Controlla l'email: deve essere come nome@esempio.it", "Controlla il numero di telefono." (fewer than 6 digits), "La partenza deve essere dopo l'arrivo.", "Scegli la sistemazione.", "Scrivi quanti adulti siete (almeno 1).".
- **Summary.** A red line under the button says "Ti mancano ancora N campi: li trovi in rosso" and updates live as fields get fixed.
- **Focus.** The page scrolls to the first field to fix and focuses it.
- **Other.** Fixed fields clear their own error as you type. The email body now always includes the phone. A note "Tutti i campi sono obbligatori, tranne il messaggio." sits above the fields.

### Rev 57: map toolbar
The "Togli la selezione" button is replaced by a permanent "Vedi le tariffe" link (`.cmap-prices`, teal outline pill with an arrow) that goes to #tariffe. Selections are still cleared by tapping the same item again or tapping anywhere outside the map; following the link also clears them.

### Rev 58: menu label
The nav item "Il camping" is renamed "Chi siamo" in the desktop nav and the mobile menu on all five pages. It still links to #camping.

### Rev 59: phone version, option A ("same page, laid out the mobile way")
Desktop is unchanged (checked). On screens up to 720px:
- **Shortcut chips.** A sticky row under the header: Sistemazioni, Prezzi, Mappa, Servizi, Spiagge, Escursioni, Domande, Contatti. A scrollspy highlights the current section and the row scrolls to keep it in view. Section `scroll-margin` accounts for the chips.
- **Bottom bar on the home page** (`.home-bar`): "Chiama" (tel) and "Prenota" (#richiesta). It shows after the hero and hides over the request form, the footer and the calculator (`data-hide`). The detail-page bar also hides over #calcola.
- **Sideways swipe.** Accommodation cards (home and "Altre sistemazioni"), service cards, beaches, archive album, the bungalow "Quale scegliere" cards and the excursion places are scroll-snap rows. Each card is 80% wide, so the next one peeks in. The services list is one swipeable line of chips.
- **Story.** Only the first paragraph shows, then "Leggi tutta la storia". The logo is smaller.
- **Map.** A full-width preview plus an "Apri la mappa" button; any tap opens it full screen. Full screen has a sticky "Chiudi" bar, the zoom view at 1100px in a horizontal scroller, and the legend underneath. It locks page scroll and closes on Esc. "Vedi sulla mappa" links also open it full screen.
- **Calculator.** One step at a time with a progress bar (Chi e quanti, Date, Prezzo). Buttons: "Avanti" (enabled once a type and at least one adult are chosen), "Indietro", "Vedi il prezzo" (enabled once dates are set), "Cambia le date" and "Cambia sistemazione o persone". The step circles are hidden.
- **Detail pages.** The full price list folds into "Vedi il listino completo" (`details[data-open-wide]`, forced open and summary hidden on desktop). The equipment list uses two columns.
- **Spacing.** Section padding is 52px top and bottom on phones. The footer is lighter (two columns, small logo).

Result at 390x844:

| Page | Before | After |
|---|---|---|
| Home | 19,099px (~23 screens) | 12,117px (~14 screens) |
| Bungalow | 13,079px | 7,003px |

Backups: `review/index.backup-rev58.html` and `review/site.backup-rev58.css`.

### Rev 60: phone refinements and beaches without photos
- **Phones.**
  - The sticky anchor chips are removed (markup, CSS and the scrollspy now never run).
  - "Tutte le sistemazioni" is hidden in the detail-page tab bar; only the four tabs remain.
  - The hero "Scopri il camping" pill is hidden and the static copy sits lower.
- **Services on phones.** They no longer swipe, because uneven card heights left short cards mostly empty next to the long Sport card. They now form one list:
  - Sport is a full-width photo card;
  - the others are compact rows, with the icon on the left and the title and text on the right, each as tall as its own content;
  - the photo stack is scaled to 68% in the corner.
- **Beaches, all screens.** All photos are removed (the Montalto gallery button and the three Google Maps placeholders). The cards are text only, and every card's link reads "Apri su Google Maps".

### Rev 61: free date selection, whole weeks required in summer (bungalow, glamping, home)
- **Bug fixed.** With the old weekly logic, tapping the departure day after the arrival (the natural gesture) was read as "remove the last week", and the whole selection vanished.
- **New selection.** Bungalow, glamping and home now use the same free selection as pitches: tap the arrival, then the departure. Tapping a chosen day again removes it. Bounds: 4 Apr to 26 Sep for bungalows, 5 Apr to 27 Sep for glamping and home.
- **Summer rule.** A stay that touches 1 June to 31 August must arrive and leave on the changeover day (Saturday for bungalows, Sunday for glamping and home) and last 7, 14 or 21+ nights.
  - **Guides:** changeover days in Jun to Aug have a terracotta dot, with a legend under the calendar. Once a valid arrival is chosen, the valid departures (arrival + 7k) get a dashed teal ring.
  - **Errors:** the range turns red and a red box explains exactly what is wrong (arrival day, departure day or number of nights). The box offers one button, "Usa invece: …", which snaps to the nearest valid stay (back to the previous changeover day, rounded whole weeks). The price column shows a red message, and on phones "Vedi il prezzo" is disabled.
- **Pricing.**
  - Whole weeks are priced week by week from the band of each week's first night. That includes 7-night stays starting midweek outside summer.
  - Stays that are not whole weeks, which are only possible outside summer, show "Su richiesta – soggiorno breve" with a "Chiedi il prezzo e la disponibilità" button. The listino has no nightly prices, so the calculator does not invent one.
- **Open question for the owner:** the listino allows short stays until 14 June, while the summer rule above starts on 1 June.

### Rev 62: side arrows on phone carousels
On phones, every horizontal row gets two round dark arrows (`.swipe-btn`, 44px, night background, white chevron): accommodation cards (home and "Altre sistemazioni"), beaches, family archive, the bungalow "Quale scegliere" cards, excursions and reels. They are told apart from the cream "→" link badge on the cards.
- **Markup.** `site.js` wraps each track in `.swipe` (`min-width:0` so it fits inside grids). Reveal classes (`rv` / `rv2`) move to the wrapper so the arrows fade in with the cards.
- **Placement.** Arrows sit on the middle of the first card's photo (`--arrow-y`), at the screen edges.
- **Behaviour.** Each tap scrolls one card. The left arrow hides at the start and the right one at the end. Arrows only show when the row actually overflows.
- **Reels.** The reels header arrows are hidden on phones in favour of the side arrows. Desktop is unchanged.

### Rev 63: summer rule, simpler and reachable
- **Problem.** The owner reported the June to August booking still "did not work". Reproduced with real taps on a phone: when the dates were wrong, "Vedi il prezzo" was disabled and the explanation sat below the calendar, often off screen, so the step looked stuck.
- **Calendar.** Stays free, with no red range, no error box and no fix button.
  - Changeover days in June to August (Saturdays for bungalows, Sundays for glamping and home) carry a green dot (#2F9D55).
  - Legend: "Bollino verde: i sabati / le domeniche di giugno, luglio e agosto, gli unici giorni di arrivo e partenza in estate".
  - After a valid arrival, the valid departures keep their teal ring.
- **"Vedi il prezzo".** Enabled as soon as both dates are chosen.
- **"Il tuo prezzo" with a wrong summer selection.** It shows a red box, with no price:
  - title: "In questo periodo la prenotazione è settimanale";
  - text: "Da giugno ad agosto si arriva e si riparte di sabato/domenica, per 7, 14 o 21 notti. Seleziona correttamente le date: … bollino verde";
  - then the specific reason (arrival day, departure day or number of nights).
  - On phones the empty "€ ..." placeholder is hidden there.
- **Detail-page subtitle:** "Scegli il giorno di arrivo e quello di partenza: il totale compare subito."

### Rev 64: clearer summer message
The "Il tuo prezzo" box for a wrong summer selection now reads, in order:
- "Rivedi le date";
- "Hai selezionato da <arrivo> a <partenza>" (bold);
- "Da giugno ad agosto si prenota solo da sabato a sabato: scegli un sabato per l'arrivo e un sabato per la partenza, una, due o tre settimane dopo";
- "I sabati sono segnati nel calendario con il bollino verde".
Glamping and home read domenica / domeniche. The separate technical reason line is removed.

### Rev 65: owner text changes (desktop and phone)
- **Monolocale.** The lettino da campeggio is "su prenotazione" in the calculator note and on the type card.
- **Bungalow description.** It now reads "È composto da: camera matrimoniale, cucina attrezzata, bagno con doccia e aria condizionata… I trilocali hanno anche una seconda camera: con letto a castello nel Trilocale 28 mq, con letti singoli nel Superior 48 mq."
  - The equipment list splits into "Letto a castello (Trilocale 28 mq)" and "Letti singoli (Superior 48 mq)".
  - The Superior card's second bedroom becomes "una camera con letti singoli". The Superior photo labelled "camera con letto a castello" is still in its gallery; the owner has been asked whether to remove it.
- **Superior 48 mq prices.** The rows read "4 posti" (was 4 o 5) and "5 o 6 posti" (was 6) in the home price list, the page price list, the calculator option labels and the card. Calculator caps: 4 and 6.
- **Services list.** A "Camper stop" chip next to "Parcheggio ombreggiato" opens the map on the camper stop.
- **Tarquinia.** "Le tombe etrusche affrescate, in cui potete trovare l'originale del nostro logo, e il famoso museo etrusco."
- **Offers.** "25 aprile" is added after Pasqua.
- **Opening dates.** "Aperto dal 15 aprile al 26 settembre 2027" in all footers; the price list lede reads "La stagione va dal 15 aprile al 26 settembre 2027".
- **Short stays.** "Su richiesta, periodi brevi dal 15 aprile al 13 giugno e da settembre" in Da sapere, the price-list note and the FAQ.
- **Waiting on the owner:** the 2027 band dates (and any price change). Until then the price list tables, the calculator (YEAR 2026) and the PDF still carry the 2026 periods.

### Rev 66: listino 2027
Source: "TARIFFE 2027.pdf", copied to `assets/tariffe-2027.pdf`. The 2026 PDF is removed; it stays in git history. Prices are unchanged from 2026; the periods change, and glamping and home now have different bands.

Periods (weekly bands are [start, next start)):

| Season | Pitches (nightly) | Bungalow (Sat to Sat) | Home (Sun to Sun) | Glamping (Sun to Sun) |
|---|---|---|---|---|
| Bassissima | 15/04 to 20/05; 14/09 to 26/09 | 17/04 to 22/05; 11/09 to 25/09 | 18/04 to 23/05; 12/09 to 26/09 | 18/04 to 23/05; 12/09 to 26/09 |
| Bassa | 21/05 to 17/06; 01/09 to 13/09 | 22/05 to 19/06; 28/08 to 11/09 | 23/05 to 20/06; 29/08 to 12/09 | 23/05 to 13/06; 29/08 to 12/09 |
| Media | 18/06 to 22/07*; 25/08 to 31/08 | 19/06 to 24/07; 21/08 to 28/08 | 20/06 to 25/07; 22/08 to 29/08 | 13/06 to 01/08; 22/08 to 29/08 |
| Alta | 23/07 to 24/08 | 24/07 to 21/08 | 25/07 to 22/08 | 01/08 to 22/08 |

\* The PDF lists Media "18/06-23/07" and Alta "23/07-24/08". The night of 23 July is treated as Alta, and the site shows Media as "al 22 luglio". This was flagged to the owner.

**Calculator.**
- YEAR is 2027 and the season runs from 15 April to 26 September; the calendar opens on April 2027.
- Each house has `bands` (bung, home, glam) separate from `band` (its changeover day).
- The summer whole-weeks rule now starts on **14 June** (until 31 August), at the owner's request, matching short stays allowed until 13 June. All the messages say "Dal 14 giugno al 31 agosto".

**Pages.**
- The generator SEASONS now have bung, home, glam and day keys.
- The home "Glamping e Home" tab shows two tables, each with its own periods.
- The season bar is recomputed from the bungalow weeks.
- The seasonal subscription now runs 15 April to 19 September.
- All "2026" labels and links are now 2027.

**Superior.** The bunk-bed photo (`sup-castello.jpg`) is removed from the Superior photos, which are now 9.

**PDF vs site.** The PDF still says "Trilocale 48 mq 4/5 posti / 6 posti" and short stays "dal 04/04 al 14/06". The site keeps the owner's requested wording ("4 posti", "5 o 6 posti", "dal 15 aprile al 13 giugno"); flagged.

### Rev 67: "Vai al mare" under the title
The walk button `#hold` moves from the walk controls to the section header, right under "Il mare è a 3 minuti. Provalo." (`.mare-cta`, reveal index 2). The clock stays with the path. The walk behaves as before (one tap, 3:00, "Rifai la passeggiata"); checked on desktop and phone.

### Rev 68: "Vai al mare" on the right of the title
`.mare-head` is a two-column grid (title | button). The label spans both columns, and the button is aligned with the bottom of the title at the right edge. On phones (up to 720px) it falls back under the title, since there is no room beside it.

### Rev 69: dog photo in the camper stop banners
The owner sent IMG_9563.heic, a small dog on the beach at sunset. It is copied to `materiali/`, logged in `tools/manifest.py` as cani-spiaggia (ext grade), and saved as `assets/foto/cani-spiaggia.jpg` (1169x1400).
It goes into both camper stop banners: home #cani and the Piazzole #camper-stop, generated by `tools/gen-pages.mjs`.
- `.cani-band.with-photo`: photo column 220 to 300px, cover crop centred on the dog (50% 64%), padding 24 to 32px.
- Phones: photo on top at 4:3, padding 24px.

### Rev 70: excursions map picks the place in the list; Vulci text restored
- **Bug.** In rev 65, the regex for the Tarquinia text matched the map's `data-place="tarquinia"` first and overwrote **Vulci's** description. Fixed:
  - Vulci reads "Il parco archeologico e il ponte dell'Abbadia, tra storia e natura." again;
  - Tarquinia now has the owner's new text.
- **Map.**
  - Clicking a point (circle or name; there is an invisible 24px tap target) pins that place: the point turns teal, and the list item gets `.sel` (teal tint, left bar and teal name; on phones a teal-outlined card).
  - The list item is brought into view: the phone carousel scrolls to the card, and the page scrolls if the card is off screen.
  - Clicking the same point again, or anywhere else, clears the pin. Clicking a list item pins or unpins it too.
  - Hover on either side still previews.
  - Points are focusable buttons (Enter or Space).
- **Phone arrows.** Rows of text-only cards (excursions, beaches) get the swipe arrows as a pair under the cards (`.swipe.text-only`), so they no longer cover the words.

### Rev 71: "Vai al mare" right after the title
The grid version left a large gap, because the title box was wider than its words. Now the title is inline (one line on desktop) and the button sits inline right after "Provalo.", 20 to 32px away and vertically centred on the text. Checked at 1024, 1440 and 1920. Phones keep the button under the title.

### Rev 72: restaurant photos
- **Source.** The owner sent four photos: the dining room and three dishes (risotto alla pescatora, spaghetti with squid and yellow tomatoes, fried polpette with rocket and orange peel). The originals are kept in `materiali/ristorante/`.
- **Grade.** Each photo gets one light grade of its own (`rist-*` in `tools/grade.py`), approved by the owner side by side with the original:
  - Dining room: shadows opened a touch, whites a little less yellow, the warm bulb light kept.
  - Risotto and spaghetti: the plates sat in shade and read blue, so they are now a clean white. The spaghetti is balanced only in the highlights, so the yellow tomatoes keep their own hue (measured 36.1° before, 35.9° after).
  - Polpette: cleaner whites, slightly richer colour.
- **Restaurant card (Servizi).** The gallery goes from 1 to 5 photos: dining room, risotto, spaghetti, polpette, exterior. The pile shows the risotto on top, with a count of 5.
- **Phones.** The three-photo pile reached into the first line of the text, so that line keeps a 52px float clear on cards with photos.

### Rev 73: old exterior photo out
At the owner's request, the old exterior photo (`ristorante-esterno.jpg`, from the previous site) is removed from the restaurant gallery, which now holds 4 photos. The file stays in `assets/foto` but is no longer referenced, so the build leaves it out.

### Rev 74: square dog photo
- **Crop.** The camper stop banners (home page and Piazzole page) now show the dog photo as a square, framed like the owner's own crop: the horizon near the top and the dog large in the middle. The crop is taken from the original HEIC (`CROP['cani-spiaggia']` in `tools/grade.py`, 1006x1006).
- **Display.** The image is now square everywhere: 300x300 beside the text on desktop, full width on phones (it was 300x359 on desktop and 4:3 on phones).

### Rev 75: "Vai al mare" back beside the clock
At the owner's request, the button goes back to its original place in `.walk-ui`, right after the minutes counter, on desktop and phones. This reverts revs 66 to 71: the title-line styles (`.mare-head`, `.mare-cta`) are removed, and the title is a normal block again. Checked at 1440 and 390: the tap still walks the route to 3:00 and opens the beaches.

### Rev 76: camping cot tick box (Monolocale)
- **Calculator.** When the house allows a camping cot (`cot: true` in `TYPES`, today only the Monolocale), step 1 shows "Aggiungi il lettino da campeggio" under the capacity line. When ticked, the price box shows "Lettino da campeggio aggiunto alla richiesta", for both full weeks and short stays.
- **No price.** The 2027 PDF lists no price for the cot, so the total does not change.
- **Request form.** The calculator passes `lettino=1` to the request, both through the link from detail pages and through the in-page prefill. The form has the same tick box, visible only while "Bungalow monolocale 20 mq" is selected, and the email gets the line "Lettino da campeggio: sì".
- **Checked.** Bungalow page and home page at 1440, phone at 390. Picking another house hides the box. No errors.

### Rev 77: hammock video on the Glamping page
- **Source.** The owner's walk "from the hammock to the glamping", 21.6 s, portrait 480x848. The original is kept in `materiali/video/glamping-amaca.mp4`.
- **Stabilization.** Two-pass vid.stab: detect with shakiness 8 and accuracy 15, then transform with smoothing 24, adaptive zoom (`optzoom=2`, zoomspeed 0.15) and bicubic interpolation, plus a light unsharp. The fixed zoom cropped about 25% of the picture; the adaptive one only zooms when needed. Checked frame by frame: no empty corners.
- **File.** `assets/video/reel-glamping-amaca.mp4`, H.264 main, crf 28, 30 fps, no audio (the owner chose muted, like every reel; the original sound was near-silent ambience), 2.4 MB. The poster is the hammock frame at 0.6 s, the sharpest of the opening.
- **Gallery.** Third reel on the Glamping page, captioned "Dall'amaca al glamping". So that three reels fill the grid with no holes, a gallery photo can be marked `'big'` (2x2 cells) in `tools/gen-pages.mjs`; here that is the night photo. Checked at 1440 and 390.

### Rev 78: new glamping card photo and an interior
- **Source.** The owner sent two photos: "glamping esterno" (the A-frame with the veranda, surfboards and the table) and an interior with the surfboards. The originals are in `materiali/glamping/`.
- **Grade.** One light grade each, approved by the owner side by side with the original (`glam-esterno` and `glam-interno` in `tools/grade.py`):
  - Exterior: shade opened, sky and pines a little richer.
  - Interior: brighter, canvas kept warm.
- **Card.** `glam-esterno.jpg` is now the glamping card image everywhere: the home page, the lodge card on the Glamping page, and the "altre sistemazioni" cards on the other detail pages.
- **Lodge card gallery.** It opens on the two new photos (7 photos in all).
- **Page gallery.** 7 photos and 3 videos: the new exterior is first and large, followed by the interior, and the hero photo `glam-cover.jpg` fills the last cell. A new per-page `reelSlots: [2, 6, 7]` places the videos so that the 4-column grid (2 columns on phones) has no holes. The `'big'` tile option from rev 77 is no longer needed and is removed.
- **Checked.** 1440 and 390: grid fully packed, all images load, no errors.

### Rev 79: hosting moved to GitHub Pages
- **Why.** Netlify's free plan gives 300 credits a month, and each production deploy costs 15. Two Netlify projects (`playful-duckanoo-9045d3` and `vocal-yeot-9ae6f5`) were both linked to this repo, so every push cost 30. The credits ran out on 23 October, and every deploy after `1fc1858` was skipped. Builds themselves were fast (16 s), so the repo size was not the cause.
- **New address.** https://ilaria1604.github.io/pionier-etrusco/ (GitHub Pages, free, no limit on deploys).
- **How to publish.** Run `sh tools/publish.sh` after pushing main. The script:
  - builds `dist/` with the Pages address (`og:url`, `og:image`);
  - commits `dist/` to the `gh-pages` branch, without a checkout;
  - pushes `gh-pages`.

  Only changed files are uploaded, because photos and videos are the same objects already on main. GitHub serves the result in about a minute.
- **Not a workflow.** The GitHub token has no `workflow` scope, so a GitHub Actions workflow cannot be pushed. The branch deploy needs nothing more.
- **Netlify.** The old Netlify addresses stay on the 23 October version. When the credits reset on 10 November, both projects would start deploying from main again unless they are deleted.

### Rev 80: request form, privacy page, cookie choice and Analytics
- **Why.** The form only opened the visitor's email app, so a visitor with no mail app configured could not send anything. The site had no privacy information. The old site's Iubenda document no longer exists ("Documento inesistente"), so nothing could be reused.
- **Form.** `FORM_URL` in `assets/site.js` points to a Google Apps Script web app (`tools/modulo-richieste.gs`), which lives in a Google Sheet.
  - Each request becomes a row in the Sheet and an email to info@pionieretrusco.com, with the guest as reply-to.
  - Bots: a hidden field (`.hp`, named `sito`) and a minimum of 2.5 s between page load and sending. Both get a fake success.
  - Cells starting with `= + - @` get a leading apostrophe, so Sheets cannot run a message as a formula.
  - If sending fails, the form stays filled in and offers the email app or the phone. The `generate_lead` event goes to Analytics on success.
  - While `FORM_URL` is empty, the form behaves as before and opens the email app.
- **Cookie choice.** `assets/consent.js`. `GA_ID` is `G-JLL505H4Y3`, the old site's property (the owner has access to it), so the history carries on. It runs only on campingpionieretrusco.it: until the domain moves, no address shows a banner, a "Preferenze cookie" link or cookies, and the old site's statistics stay clean.
  - On the real domain, nothing loads from Google Analytics until the visitor accepts. This is a choice to load nothing at all, not Consent Mode's cookieless pings.
  - "Rifiuta" and "Accetta" have the same weight, as the Garante's 2021 guidelines ask. The choice is kept in `localStorage` (`cp-consenso`) for 6 months, then asked again.
  - "Preferenze cookie" in the footer reopens the choice. Refusing after accepting also deletes the `_ga` cookies.
  - Advertising signals are off.
- **Privacy page.** `privacy.html`, generated by `tools/gen-pages.mjs`, one page for privacy and cookies, linked from every footer and from the form. Company name and retention (24 months) confirmed by the owner. Rows in the Sheet and the emails need deleting once a year to keep to the 24 months.
- **Fonts.** Figtree, Playfair Display and Courier Prime are now in `assets/fonts/` (latin and latin-ext, the `@font-face` rules are at the top of `site.css`), and the pages no longer call Google Fonts. No visitor data reaches Google before consent.
- **Checked.** On a test copy with a fake ID and a fake receiver: first visit, refuse, reopen, accept, revoke, 6-month expiry, sending, failed sending, 375 px. The Apps Script logic ran in Node with stand-ins for Google's services (valid request, hidden field, too fast, bad email, bad date, broken JSON, formula in the message). The real web app was then tested from the form: accepted by Google in 4 s.

### Rev 81: English site and production files
- **How it works.** `tools/gen-en.mjs` builds `pionier-etrusco/en/*.html` and `assets/{site,calc,consent}.en.js` from the Italian sources, so layout, photos and prices stay in one place. The words are in `tools/en-testi.mjs`: `TEXT` (whole text nodes and attributes), `MARKUP` (sentences with tags inside) and `CODE` (strings inside the scripts). Never edit the files in `en/` by hand.
- **Safety.** A text with no translation stops the script, and `tools/publish.sh` runs it first, so a half-Italian page cannot go online. An entry no longer used is listed, not fatal.
- **Terms.** British English. Pitch, motorhome, caravan, pine wood, beach club, sunlounger, travel cot, studio (monolocale), two-bedroom (trilocale). Camper stop keeps its name. Phone numbers get +39, prices use English thousands (`€ 2,300`).
- **Form.** The options keep the Italian value, so the Sheet and the email stay in Italian. Requests from the English site start the message with `[EN]`, so the campsite knows to answer in English, and the Google script did not need redeploying.
- **Language link.** "EN" in the header and "English" in the menu, on every page, leading to the same page in the other language. `hreflang` and `canonical` tags are in every head.
- **Italian fix.** The answer to "Come prenoto?" still said that the form opens the visitor's email app. It now says to press Invia.
- **Still in Italian.** The 2027 price list PDF (labelled "in Italian" on the English pages) and the labels on the floor plans.
- **Production files.** `tools/build.mjs` now also writes `sitemap.xml`, `robots.txt` and `_redirects`, from `tools/redirects.txt`. None of the old WordPress pages is kept: all 78 old addresses from its sitemap land on the matching section of the new site. `404.html` is a small self-contained page.
- **Not done yet.** The owner has no access to the Cloudflare account that holds the domain, so the domain still shows the old site. `tools/redirects.txt` uses addresses without `.html`, as Cloudflare Pages serves them. On the day of the move:
  - set `URL` in `tools/publish.sh` to the real domain and move publishing to Cloudflare Pages;
  - drop `.html` from canonical, `hreflang`, `og:url` and the sitemap;
  - switch off GitHub Pages, whose terms do not allow it to host an online business.
- **Checked.** Calculator totals match the Italian pages (bungalow, home, pitch); summer date errors, short stays, form errors and sending in English; 375 px with no sideways scroll on all six English pages and the Italian home and bungalow pages; no console errors, no missing files.

### Rev 82: the walk dot can be dragged
- **What.** In the sea section the dot can now be dragged along the path with the mouse or a finger, as well as walked with the button. The clock and the button's fill follow the dot, and reaching 98.5% of the path counts as arrival.
- **Letting go halfway.** The dot stays where it is. It can be dragged further, or the button finishes the walk from there (`hp0`).
- **Target.** An invisible `#walker-hit` circle (radius 34) follows the dot, so it is easy to grab.
- **Phones.** The drawing slides while the dot moves, so the dot's path on screen is measured on grabbing it (`screenPath`, which reads the slide at `--hp` 0 and 1 instead of repeating the CSS value). The dot stays under the pointer.
- **Hint.** The dot pulses slowly until it first moves (`.at-start`), because nothing else says it can be dragged. Off with reduced motion.
- **After arrival.** The dot can no longer be grabbed. "Rifai la passeggiata" starts again.
- **Checked.** Real mouse drags at 1280 and at 665 px, where the drawing slides: the dot lands exactly under the pointer, arrival opens the beaches, the button continues from a half-way dot, and it restarts after arrival. Italian and English, no errors. Not tried with a real finger on a phone.

### Rev 83: dragging the dot, fixed
- **The fault.** The owner could not drag the dot. With a finger it stopped after a few pixels: `touch-action` on the inner `circle` has no effect in Chrome, so the browser took the gesture for scrolling and sent `pointercancel`. Rev 82 had only been tried with the mouse, in one long move.
- **Fix.** `touch-action:pan-y` now sits on the `svg` itself: a sideways finger drags the dot, a vertical one still scrolls the page.
- **Fast hands.** During a drag the moves are read on the window, not on the circle, so a quick hand that leaves the dot behind keeps dragging. If the button is let go outside the window, the next move ends the drag.
- **Stale files.** GitHub Pages lets browsers keep files for 10 minutes, so a new page could run with an old script. `tools/build.mjs` now adds `?v=<hash of the file>` to every style and script in `dist/`, so each page asks for its exact version.
- **Test.** The script dispatches real input to Chrome, in small steps as a hand does: mouse at 1920 and 1000, big jumps off the dot, touch at 390, and a vertical swipe on the dot, which scrolls the page. Safari cannot be driven from here and is not tested.

### Rev 84: only one glamping in the hero
- **Request.** The owner asked to remove the second A-frame on the right and to leave everything else identical. A first attempt with new keyframes and a beach before the sea was dropped on request, so the sky, the horizon and the descent are unchanged.
- **Video.** The base is still the original Wan generation (`e52a0f5e`). Only a box on the right changes: it follows the tent from 1.7 s, with a 13 px feather, and starts at x 1524 of 1920, just past the big trunk. The content of the box comes from Kling 3.0 Omni Edit (`06d26e56`, std, with the retouched `2103e418` frame as reference), which was run on an earlier FLUX removal (`a03ab2e8`). Colours are matched to the original on pixels next to the box. A second FLUX edit (`840262da`) was rejected: round topiary bushes and extra lights.
- **Encode.** Same as before: 1728x972, 24 fps, crf 25, keyframe every 8, no audio. 6.9 MB.
- **Stills.** `hero-ending.jpg` and `og.jpg` keep their original pixels outside the same box, and the box comes from the video's last frame, so the end of the scroll has no jump. `hero-ending-m.jpg` uses its own retouch (`d42026f1`), aligned on the area around the zone. `hero-poster.jpg` has no tent and does not change.
- **Kept.** The vela, the small white tent on the left, the gazebo and the small lights behind the tent stay as in the approved edit.
- **Checked.** Scroll at 1440x900, the hand-over from video to ending still, the static hero and the request section on a phone, the English home. Worst contrast at 1440x900: band 1 8.3 / 4.9, band 2 6.1 / 3.6, band 4 5.7 / 5.7. At 1280x600 band 2 reads 1.83 with the old video too: the audit measures the light border of the "Scopri il camping" pill, not the video.

### Rev 85: the camping map on phones works like a maps app
- **Request.** Option A of the phone proposals: the full-screen map moves and zooms like a maps app. Desktop and tablets are unchanged; the 1440 and 740 px sections are pixel-identical to before.
- **Layout (up to 720 px, full screen).** The title bar with "Chiudi" stays at the top. The map takes all the remaining height, and the legend lives in a panel that slides up from the bottom. Its handle says "Piazzole e servizi" plus what is lit, for example "· Bagni" or "· Piazzola 39". "Vedi le tariffe" moves to the bottom of the panel. The view toggle and the "Scorri la mappa di lato" hint are gone on phones.
- **Gestures.** One finger moves the map and two fingers zoom around the fingers. A double tap zooms in by 2, and the mouse wheel also zooms. There are round buttons for zoom in, zoom out and the whole campsite. The view is kept as a centre and a zoom, with the viewBox in the screen's proportions. Zoom goes from the whole drawing up to 6 px per map unit, and the centre cannot leave the drawing. `touch-action:none` on the map, and Safari's `gesturestart` is blocked so the page itself does not zoom.
- **Opening.** The map opens on the pitches across the screen's width. Pitch numbers appear from 1.25 px per unit. Service icons stay between 13 and 30 px on screen at any zoom. "Due dita per ingrandire, un dito per spostarti" shows once per session for 4.5 s.
- **Taps.** A tap on a pitch smaller than 24 px zooms in on it and outlines it. A tap on an icon below 0.8 px per unit zooms in. Otherwise taps select as before. A tap after a drag or a pinch does nothing.
- **Legend and links.** Choosing a type or a service closes the panel and flies to the area that holds the results. The zoom is capped at 2.2, and a single icon also gets its label. "Tocca un servizio per vederlo sulla mappa" links open the map on the result in the same way.
- **Back button.** Opening adds a history entry, so Back closes the map instead of leaving the page. "Chiudi" and Esc go back the same way. The page does not move while the map is open, so it closes where the guest left it, for example in the services list.
- **Files.** `tools/gen-mappa.mjs` (zoom buttons, gesture hint, panel around the legend), `assets/mappa.css`, `assets/mappa.js`, six new strings in `tools/en-testi.mjs`.
- **Checked.** Real touch input in Chrome at 390x844: open, pinch x3, drag, a tap on a pitch, a double tap, the minus and whole-campsite buttons, a small pitch at low zoom, the panel with Bagni and Piscina, Back, the Lavanderia link from the services, Chiudi, and "Vedi le tariffe" from the panel. No script errors. 360x640 checked as well. Not tested on Safari or on a real phone.

### Rev 86: phone header fits again
- **The fault.** Since the EN link (rev 81), the header was 26 px wider than the screen between 390 and 414 px, the most common iPhone widths, and "Menu" showed only in part. English pages were 8 px over. The empty desktop `<nav>` also kept a gap of its own after its links were hidden.
- **Fix.** Up to 1180 px the empty `<nav>` is hidden as well as its links. Up to 520 px: gap 8 px, brand name 16 px, "Prenota" padding 12 px, "Menu" padding 13 px, EN link 40 px tall. Up to 400 px: brand name 15 px, EN padding 4 px. The brand name now hides at 389 px instead of 380 px; only the logo shows there, as it already did below 380.
- **Checked.** Six pages (home, bungalow, privacy and their English versions) at 15 widths from 320 to 1024 px: no item overflows, and the right margin equals the left one. Transparent and solid header, open menu. The desktop header at 1440 is pixel-identical to before.

### Rev 87: phone services slide sideways, Sport is a card like the others
- **Sport on phones.** No background photo. Like the other cards it has a bike icon, the title, one short text and the photo pile with "5". The text: "Bici a noleggio, kayak sul fiume Fiora, kitesurf con la scuola di Pescia Romana, beach volley, bocce e calcetto nella pineta." The detailed list of four activities stays on tablet and desktop.
- **Row.** Up to 720 px the five service cards are one row that slides sideways, like the units and the beaches: 80 % wide cards, snap at the start, gap 12 px, all as tall as the tallest. Every card is built the same way: 40 px icon, 21 px title, 15 px text, photo pile at 80 % in the top right corner. The side arrows sit under the row, as on other text cards.
- **Files.** `index.html` (pile, icon and text in the Sport card, hidden above 720 px), `assets/site.css` (`.item.photo>img` now targets only the background photo), `assets/site.js` (`.bento` gets the arrows), one new string in `tools/en-testi.mjs`.
- **Checked.** 390 and 320 px, Italian and English: no page overflow, swipe, arrow, and a tap on Sport opens its 5 photos. No script errors. Desktop 1280 and tablet 820 are pixel-identical to before. Not tested on Safari or on a real phone.

### Rev 88: services arrows on the sides, no stuck shadow
- **Arrows.** In the services row the arrows now sit on the sides at the middle of the cards, as on the accommodation cards, instead of under the row. The card being read snaps to the centre, so the arrows lie on the edges of the cards next to it and never on its words. The first and last cards stay at the edge as before. The height is taken from the card's resting place (`offsetTop`), not from where its fade-in has it.
- **Shadow.** Up to 720 px the cards have no hover look. On phones a tap left the desktop hover shadow on the card, and the sideways row cut it off flat under the card; it showed on the last card after looking at its photos.
- **All rows.** The arrow height is measured again when a row changes size (ResizeObserver), for example when the web fonts arrive.
- **Checked.** 390 px Italian and 320 px English: arrow centres on the card centres at every step, the prev arrow hidden at the start and the next one at the end, no shadow after tapping the last card and closing its photos. Other rows on home, piazzole and bungalow keep the same arrow heights. Tablet 820 is pixel-identical. Not tested on Safari or on a real phone.

### Rev 89: side arrows on every row, request form fields made even
- **Arrows.** Excursions and beaches now have the side arrows at the middle of the cards, like accommodation and services; the "arrows under the row" mode for text cards is gone. Text cards (services, beaches, excursions) snap to the centre, so the arrows lie on the cards next to the one in view. A tap on a place on the map brings its card to the centre. The small photos of a pile no longer count as a card photo when placing the arrows.
- **Beaches.** On the dark sea section the arrows are light (cream circle, dark chevron). The folding panel around the beaches now cuts only top and bottom (`overflow-y:clip`, `min-width:0`), so the row reaches the screen edges like the others and the arrows are whole.
- **Form.** All fields drop the native look (`appearance:none`): iPhone added its own inner shadow and rounding and centred the dates. Text, email, phone, dates, list and numbers are all 50 px high with the text in the middle; the message box is 110 px. Placeholders, the empty list and empty dates are grey. The list has its own teal arrow. On iPhone and iPad an empty date field shows a calendar icon. Fields filled in by the browser keep the cream background. The error look keeps the list arrow.
- **Checked.** 390 px Italian and 320 px English: arrows on the card centres at every step for services, excursions and beaches, the map tap, the beaches panel closed and open, no page overflow. Form empty, filled and with two errors, phone and desktop. Rows on piazzole and bungalow keep their arrow heights. Not tested on Safari or on a real phone.

### Rev 91: back to the colours before rev 90
- **Owner's choice.** Rev 90 (every colour from the logo palette: brown dark sections, teal italics, map in sand, brown and teal) was published and then undone at the owner's request. The site is back to the rev 89 colours: pine green dark sections, terracotta italics, the earlier map colours, light teal #A6D9D7 and secondary text #6A574B.

### Rev 92: grey labels in the body font, black prices
- **Labels above the headings** (`.label`, every page): Figtree 600, 13px, capitals spaced .12em, instead of Courier Prime 14px in teal. The colour is a neutral grey, so the heading is the first thing the eye reads. The grey is #716A64 on the canvas (4.6:1), #6B645F on the darker sand sections (Sistemazioni, Mappa, Tariffe, Dicono di noi; 4.5:1), and #A9A39D on the dark sections (Il mare, Video, Prenota; 6.6:1 or more). Tokens `--label` and `--label-on-night`.
- **Prices in the accommodation cards.** The "Sistemazioni" cards on the home page (`.unit .price`) and the "Quale scegliere" cards on the Bungalow, Glamping and Home pages (`.ch-price`): the amount is Figtree 600 instead of Playfair, 22px and 26px, and the whole line (da, amount, a notte or a settimana) is the main text colour #33271F instead of teal and brown.
- **Not changed.** The small teal mono captions under the card titles ("Fino a 4 persone"), the map labels, the clock in the sea section and the footer headings.
- **Checked.** Home, Bungalow at 1440 and 390 px, before and after: labels on light, sand and dark sections, prices in both kinds of card.

### Rev 93: no more Courier Prime, one grey for all small type
- **Owner's request.** Courier Prime is removed from the whole site: its @font-face rules and the `--f-mono` token are gone, so the font is never downloaded. The files stay in `assets/fonts` but nothing loads them.
- **Everything that used it is now Figtree.** Small capitals headings (map legend, beaches list, "Incluso nel prezzo" notes, "Cosa è incluso" boxes, footer columns, Fisso / Cellulare / Email under the contacts, "Minuti a piedi") use the label style: Figtree 600, 13px, capitals spaced .12em. Small lowercase text (captions under the card titles such as "Fino a 6 persone", travel times of the excursions, excursion map names, months of the season bar, notes in the price tables, album captions, "Dalle recensioni degli ospiti", "La tua piazzola" / "La spiaggia", map hint, submenu notes, step numbers in the calculator) is Figtree 400 at 13 to 14.5px, without letter spacing.
- **One colour.** All of it uses the label grey: `--label` #716A64 on the canvas, #6B645F on the sand sections, and on the dark sections (Il mare, Video, Prenota, footer, photo viewer) `--label` switches to #A9A39D. The teal and the on-night beige that some of these texts had are gone.
- **Kept as they were, apart from the font.** The clock digits stay cream (Figtree 600; tabular numbers, so the width does not change while it counts). The pitch numbers and zone names inside the camping map keep their colours, which are set for each pitch colour. The "EN" link stays the colour of the menu.
- **Checked.** Home and Bungalow at 1440 and 390 px; map zoomed in, numbers readable on every pitch type.

### Rev 94: no "dal 1953" under the logo
- **Owner's request.** The big italic "dal 1953" under the drawn logo in "La nostra storia" (home, Italian and English) is removed, with its `.since` styles and its translation. The year stays in the label above the heading ("La nostra storia · dal 1953") and in the text. Checked at 1440 and 390 px.

### Rev 95: square corners on the selected excursion
- **Owner's request.** On desktop the selected excursion in the list (`.places li.sel`, after a click on the list or the map) no longer has rounded corners on the right: the light teal band is now a plain rectangle with the teal line on the left. On phones the excursions stay rounded cards, like the other cards.
- **Right padding.** The selected row also gets 16px on the right (`padding-right`, animated like the left one), so the travel time no longer touches the end of the band.

### Rev 96: the excursion text never re-wraps
- **Owner's question.** Why did some lines wrap when clicking an excursion? The 16px padding on both sides of the selected row (rev 95) made the text 32px narrower, so at 1440px Capalbio and Argentario went from one line to two. The 10px hover shift did the same on a smaller scale.
- **Selected row.** The band now grows outward instead of inward: `margin-inline:-16px` with `padding-inline:16px`, animated together, so the text keeps its place and width and the band runs 16px past the column on each side. The selected row has no bottom line, because a line wider than the others looked off. It still clears the map (about 40px at 1440px).
- **Hover.** The name and the description move 10px right with `transform` instead of padding, so nothing re-wraps. The travel time stays at the right edge. The shift is skipped on the selected row.
- **Phones.** No change. The cards keep their padding, with no shift and no negative margins.
- **Checked.** At 1440, 1280, 1100, 900, 800 and 390px, every row keeps its height and line count with no state, on hover, selected, and selected while hovered.

### Rev 97: the story logo is drawn like a pen while the section scrolls
- **Owner's request.** Animate the logo in "La nostra storia" while the text and the photos scroll. Before, the logo filled in from the bottom as it came on screen. It was complete before it stuck beside the text, so it stood still while the photos went by.
- **Pen drawing.** The logo's lines were traced from `logo-mark.png` into 67 strokes (8.5 KB of inline SVG in `index.html`, carried into `en/`). They are ordered like a hand drawing: head band and face, the raised arm and hand, the robe down to its hem, the hair, shoulder and right arm, and the cup last. Each stroke is a wide teal pen line clipped by the logo image used as an SVG mask, so the finished drawing is exactly the original logo. Each stroke has its slot in the progress `--d` (`--a` start, `--w` length, a pen jump costs a quarter of its distance), and CSS turns `--d` into `stroke-dashoffset`. The faint full logo stays underneath as a guide, and the soft glow is unchanged.
- **Timing.** On wide screens, where the logo stays put beside the text, the drawing starts as the logo comes in and finishes when the last archive photo is in view (`site.js`, computed from the `.fam-grid` box). On phones the logo sits above the text, so it is drawn while it crosses the screen, as before. With reduced motion it is shown complete.
- **Checked.** 1440 px at eight scroll positions, the drawing stages at 2x, 390 px phone, English page (the mask image loads from `../assets/`), no console errors.

### Rev 98: back to the logo of rev 96, the cup rocks in the hand
- **Owner's request.** The pen drawing of rev 97 is removed: the logo fills in from the bottom again as it comes on screen, as in rev 96. While the section scrolls, the cup the figure holds moves instead.
- **Cup layer.** The logo is split into two masks cut from `logo-mark.png`: `logo-body.png` (everything except the cup) and `logo-cup.png` (bowl, handles, rim, the waves inside and the top of the stem). The cut follows the gap between the cup and the robe stripes, the robe lines under the bowl and the forearm. The body uses the same ghost, ink and glow layers as before. The cup has its own set inside `.cup`, so its fill from the bottom and its glow match the body. At rest the two layers add up to the original logo exactly. `logo-mark.png` is still used by the small logo in the menu and on the videos.
- **Movement.** The cup rocks around the grip of the hand (`transform-origin` 69.6% 53.2%), up to 5 degrees each way. It makes two full rocks over the section, smoothed with a 0.6s ease. On wide screens, where the logo stays put beside the text, the rocking follows the scroll of the whole text and photos. On phones it follows the logo crossing the screen. With reduced motion the cup stays still.
- **Checked.** 1440 px at eight scroll positions with zoom on the cup at both tilts and at rest, 390 px phone, no console errors.

### Rev 99: the cup reacts to the scroll, the waves slosh
- **Owner's feedback.** The rocking of rev 98 could not be seen: it was 5 degrees spread over hundreds of pixels of scroll, so the cup hardly moved at any moment.
- **New motion.** The cup now reacts to how fast the page scrolls, as if it had weight. Scrolling down tips it clockwise and scrolling up tips it the other way, up to 9 degrees (11 at the most with the spring's overshoot). When the scroll stops it wobbles back to rest in about a second and a half, with one or two smaller swings. It is a damped spring in `site.js` (gain 0.45 degrees per px per frame, stiffness 0.06, damping 0.9). It runs only while the logo is on screen and stops when the cup is at rest. The CSS transition is removed. It works the same on wide screens and on phones.
- **Waves.** The waves inside the bowl are a third mask (`logo-waves.png`) inside the cup layer. They slide toward the lower side of the bowl by 0.22% of the logo width per degree, so they slosh like a liquid. Body, cup and waves add up to `logo-mark.png` exactly. The cup mask is renamed `logo-coppa.png`, so a browser that kept the old `logo-cup.png` (which still had the waves) does not show the waves twice. CSS images carry no version tag, and GitHub Pages lets browsers keep them for 10 minutes.
- **Reduced motion.** The cup stays still, even if the setting is switched on while the page is open.
- **Checked.** A real burst of mouse-wheel scrolling at 1440 px: the cup peaks at 11 degrees, swings back to -2.5 and 1.4, and settles. Frames are zoomed on the cup.

### Rev 100: accommodation in two blocks that open sideways
- **Owner's request.** Split "Scegli il tuo modo di fare camping" into two blocks: Piazzole first, Sistemazioni second. A click on Piazzole opens the pitch detail to its right. A click on Sistemazioni opens its three choices to its left.
- **Blocks.** Two large photo blocks share the row at rest. They are buttons with `aria-expanded`. Piazzole uses `piazzole-pineta.jpg`, with the kicker "Con la tua attrezzatura" and "Camper, roulotte e tende · da € 9 a notte". Sistemazioni uses `bungalow-pineta.jpg`, with "Trovi tutto pronto" and "Bungalow, glamping e home · da € 350 a settimana". Each block has a round + in the corner that turns into × when it is open. The title scales with the block width (`12cqi`), so "Sistemazioni" fits when the block narrows.
- **Opening.** The row is `[Piazzole][its panel][Sistemazioni panel][Sistemazioni]`. The block you click narrows to 26% and its panel grows beside it. The other block shrinks to a 92px strip with its name written vertically, and a click on the strip switches. A second click on the open block closes it. Flex sizes and margins animate over 0.8s, and the panel content fades in after 0.25s. The content has its final width from the start (`74cqw - 92px - 32px`), so it is uncovered rather than squeezed. Closed panels are `inert` and `aria-hidden`.
- **Pitch panel.** One wide card links to `piazzole.html`: photo `piazzola-camper.jpg`, a text from the pitches page, the included items as chips (Corrente 3 A, Docce calde, Parcheggio di 1 auto, Wi-fi gratuito, Camper service), "da € 9 a notte" and "Vedi le piazzole". A bar below it links to `piazzole.html#camper-stop` ("Area camper stop · Per le soste brevi, anche con il cane").
- **Accommodation panel.** The Bungalow, Glamping and Home cards fill the panel height, with the photo taking the free space. The beach note (umbrella and 2 sunloungers) sits under them.
- **Smaller screens.** At 1060 px and below, the blocks stack (230 px tall, 190 px on phones) with a darker gradient behind the text. Each block opens below itself, and the page scrolls to the opened content if it falls below the screen. On phones the pitch card stacks (photo on top) and the three accommodations are the usual sideways carousel, running to the screen edges.
- **Naming.** The classes are `.duo`, `.duo-tile` and `.duo-panel`, because `.split` is already taken by the split headline text.
- **English.** Eight new strings were added to `tools/en-testi.mjs`.
- **Checked.** 1440 and 1280 px in all three states, 1024 and 390 px with each block open, and clicks in a real browser (open, switch, close), with no console errors.

### Rev 101: the fixed accommodation looks premium, in the hero terracotta
- **Owner's request.** The fixed accommodation should feel premium and stand apart from the pitches, with different colours, gradients and buttons. A gold version was previewed first. The owner then asked for the colour of the hero instead: the terracotta light #E8A27A of the italic hero words.
- **Tokens.** These are scoped to `.duo`: `--warm` = `var(--terra-light)`, `--warm-grad` = 135° from #F4C3A3 through #E8A27A to #C9794F, `--warm-line` = rgba(232,162,122,.34), and `--warm-ink` #2B1B12 for text on the warm buttons. The pitches keep the light, natural look.
- **Sistemazioni block.** It has a darker pine veil with a warm light from the top right corner and a warm hairline border. The kicker "Trovi tutto pronto" is terracotta, and the title "Sistemazioni" uses the terracotta gradient (also on the vertical strip).
- **Buttons on both blocks.** Each block has a pill button under its text that swaps between "Scopri le ..." and "Chiudi", and its + turns into ×. The Piazzole pill is cream and turns teal on hover. The Sistemazioni pill uses the terracotta gradient with a soft glow. The round + in the corner now shows only on the narrow strip, and never on stacked layouts.
- **Accommodation panel.** A deep pine box (#24342D to #131C18) with the warm light and hairline. Dark cards with light text, terracotta gradient prices, terracotta arrow circles and a warm border on hover. The beach note is on a warm-tinted ground, with a new "Richiedi disponibilità" button that links to `#richiesta`. On phones the box runs edge to edge, and its padding opens with the panel so nothing shows when it is closed.
- **Also.** The card photos take the free height (the card body no longer grows). The veil behind the block texts is stronger, so the small kicker reads on bright skies, and stronger still on stacked layouts. Stacked blocks are 260 px tall (240 px on phones).
- **English.** "Explore the pitches" and "Explore the accommodation" were added.

### Rev 102: flat terracotta, teal hover like the pitches
- **Owner's request.** Remove the gradient from the accommodation block, and give its button the same hover as the pitches button.
- **Flat terracotta.** The title "Sistemazioni" (and its vertical strip), the pill button, the round + on the strip, the card prices, the card arrows and "Richiedi disponibilità" are now flat #E8A27A, with dark text #2B1B12 on the buttons. The terracotta glow shadows under the buttons are gone, and the `--warm-grad` token is removed. The dark pine veil and box, with their soft warm light and hairline, stay as they were.
- **Hover.** Like the Piazzole pill, the Sistemazioni pill and "Richiedi disponibilità" turn teal (`--accent`) with white text, and the button still lifts 2px. The card arrows go back to the site's standard: teal, white arrow, turned 45°.
- **Checked.** Real mouse hover at 1440 px on the block button, a card and the request button.

### Rev 103: the Home on the accommodation block
- **Owner's request.** Put a photo of the Home on the Sistemazioni block of the home page, instead of the bungalow.
- **Photo.** `home-3.jpg` (1050×1400): the Home in warm evening light among the trees. It replaces `bungalow-pineta.jpg`. `home-2.jpg` is not used here because it is already the photo of the Home card, which sits right next to the block when it opens. Checked closed and open at 1440 px, and on a 390 px phone (centre crop, the Home stays in view).

### Rev 104: round service photos, no accommodation submenu, cleaner excursions map
- **Services, round photos.** The small photos on the service cards (Ristorante, Piscina, Animazione, and Sport on phones) are no longer a tilted pile of white-framed prints. They are round, like Instagram stories: 54 px circles with a 2 px white gap and a 2 px teal ring, set side by side and overlapping by 14 px. On hover they spread out (4 px overlap) and lift 2 px. The photo count badge stays at the bottom right. The Sport circles are still hidden on wide screens, where that card is a full photo.
- **Menu.** The second-level menu under "Sistemazioni" (Piazzole, Bungalow, Glamping, Home) is removed from the desktop bar and from the phone menu on every page, including the template in `tools/gen-pages.mjs`. "Sistemazioni" is now a plain link to the section (`#sistemazioni`, or `index.html#sistemazioni` on the other pages). The submenu styles and script stay but match nothing. Four translations that only the submenu used were removed.
- **"Alloggi".** The fixed accommodation block is called "Alloggi" (title, vertical strip, button "Scopri gli alloggi"). In English it is "Rentals" and "Explore the rentals".
- **Excursions map.** The outlines around Argentario, Isola del Giglio and Vulci (the teal lake) are removed, and only their dots stay. Their names now sit next to their dots like the others: Vulci at the right of its dot, Argentario centred under its dot (clear of the coast), and Isola del Giglio at the right of its dot. The campsite dot moves from (390,206) to (378,217), right against the coastline.
- **Checked.** Services at 1440 and 390 px, the map at 1440 and 390 px, the menu links in the page, a click on Vulci on the map selecting it in the list, and no console errors.

### Rev 105: white rentals button, terracotta on hover
- **Owner's request.** The "Scopri gli alloggi" button is white at rest, the same cream-white pill as "Scopri le piazzole". On hover it turns terracotta (#E8A27A) with dark text. The pitches button still turns teal on hover. Checked with a real mouse hover at 1440 px.

### Rev 106: no photo count badges, round photos on Sport too
- **Owner's request.** Remove the camera-and-number badge from all service cards, and give the Sport card the same round photos.
- **Badges.** The badges are removed from the markup and the styles: the small teal count pill (`.pile b`) on Ristorante, Piscina, Animazione and Sport, and the dark "5 foto" pill (`.ph-badge`) on the large Sport photo card. Each card still opens its photos with a click, as before.
- **Sport.** The three round photos (bike in the pine wood, kayak and SUP, e-bikes) now also show on wide screens, at the top right of the large Sport photo card, with the same teal ring and hover spread as the other cards.
- **Checked.** At 1440 and 390 px.

### Rev 107: map without "Vedi le tariffe", Prenota only on a tapped pitch
- **Owner's request.** Remove the "Vedi le tariffe" button from the camping map. A "Prenota" button should appear only when a pitch is tapped.
- **Removed.** Both "Vedi le tariffe" links (above the map, and in the phone full-screen sheet) are gone from `index.html` and `tools/gen-mappa.mjs`, with their styles, their script and the translation.
- **Prenota.** A tap on a pitch (or on a bungalow, glamping or home; not on the technical room) shows its label with a teal "Prenota" pill and an arrow inside it. Hovering shows only the name, as before. While a pitch is selected, hovering other places does not replace its label, and a tap on the label keeps the selection. The button text lives in the page as a hidden `<a class="cmap-book">`, so the English page gets "Book". The script clones it into the label.
- **What Prenota does.** It closes the full-screen map if it is open and goes to the request form. It fills in the message with the place, for example "Piazzola tenda 164.", unless the guest already wrote something. It sets the type when it is unambiguous: Piazzola tenda, Glamping Luxury Lodge or Home Premium Comfort. Plain pitches and bungalows leave the choice to the guest.
- **Checked.** At 1440 px with real clicks (zoom, tap on pitch 164, hover on 88, Prenota leading to the form with the type and message filled in), and on a 390 px phone with real taps (full-screen map, zoom, tap on pitch 42, Prenota closing the map and reaching the form).

### Rev 108: no service chips
- **Owner's request.** Remove the chips under the service cards (Reception sempre presente, 3 gruppi di bagni con docce calde, Lavanderia a gettoni, Camper service, Parcheggio ombreggiato, Camper stop), together with the hint "Tocca un servizio per vederlo sulla mappa del camping."
- **What changed.** The list and the hint are removed from the home page. Their five translations that are no longer used were removed too. "Camper service" and "Camper stop" are still used elsewhere. The section now ends 100 px (its padding) under the cards. The map legend still lists every service, so those places can still be found on the map.

### Rev 109: pitch card on the map (option D), sheet from the bottom on phones (option E)
- **Owner's choice.** Out of five mock-ups (A the current label, B a card at the bottom of the map, C a big button at the bottom, D a card on the pitch, E a sheet from the bottom on phones), the owner picked D on wide screens and E on phones.
- **Card (wide screens and tablets).** A tap on a pitch, bungalow, glamping or home opens a 310 px cream card on it, with a small pointer that aims at the place. It sits above the place, or below it when there is no room above, and stays inside the map. It shows:
  - the name and number ("Piazzola 99", "Glamping 117");
  - who it is for or its size;
  - three included items as chips;
  - the starting price over a dashed line, next to a teal "Prenota" pill.
  Hovering other places does not replace it. A tap elsewhere closes it. The technical room still shows only its name.
- **Sheet (phones, full-screen map).** The same content slides up from the bottom across the full width, without the chips: name (26 px), description, price, a full-width 52 px "Prenota" button and a round × to close. The × also clears the selection.
- **Content per type.** The text lives in a hidden `.cmap-info` block in the page, so the English page is translated by `gen-en`. The facts come from the detail pages and the price list:
  - Piazzola: for motorhomes, caravans and tents; Corrente 3 A, Docce calde, Wi-fi gratuito; from € 9 per night.
  - Piazzola tenda: for your tent; the same three items; from € 9 per night.
  - Large pitch: for large tents, caravans and motorhomes; the same three items; from € 9 per night.
  - Bungalow: 20 to 48 sqm, up to 6 people; kitchen, bathroom with shower, air conditioning; from € 350 per week.
  - Glamping: Luxury Lodge 45 sqm, 4 people; kitchen, private bathroom, bed linen; from € 450 per week.
  - Home: Premium Comfort 34 sqm, 4 people; equipped kitchen, 2 bathrooms, furnished veranda; from € 600 per week.
- **Prenota.** It works as in rev 107: it closes the full-screen map, goes to the form, fills in the message with the place, and fills in the type when it is unambiguous.
- **Checked.** At 1440 px with real clicks on a pitch in the middle (card above), places at the top (card below), and a bungalow, the glamping, a home, a large pitch and the technical room. Prenota from the glamping filled in "Glamping Luxury Lodge" and "Glamping 117.". On a 390 px phone with real taps: full-screen map, tap on pitch 42, the sheet, the ×, tap on 43, then Prenota closing the map and reaching the form. The English page shows "Home 121 · Premium Comfort 34 sqm · 4 guests · from € 600 per week · Book". No console errors.

### Rev 110: summer days that cannot be booked are disabled, no green dot
- **Owner's request.** In the price calendar, show the dates that cannot be booked (mid June, July and August) as disabled, and remove the green dot.
- **Rule.** From 14 June to 31 August, bungalow, glamping and home are booked by whole weeks, from changeover day to changeover day: Saturday for bungalows, Sunday for glamping and home. The calendar now enforces this instead of only marking it:
  - Within that period only the changeover days can be tapped as an arrival. Every other day is disabled, with the same grey look as past days.
  - Once an arrival is chosen, a departure that makes the stay touch the period must be a changeover day a whole number of weeks later, so only those days stay enabled. They keep the dashed ring.
  - A stay that arrives before 14 June on another weekday can only end by 14 June.
  - Pitches have no change: every day is open.
  - In `calc.js`, `arrivalOk` and `stayOk` feed `selectable`. The "Rivedi le date" message stays as a safety net for dates that arrive from a link.
- **Green dot removed.** The `.wk` dot on the changeover days, the legend under the calendar ("Bollino verde: ...") and its styles are gone. The help line now reads "Dal 14 giugno al 31 agosto si prenota a settimane, da sabato a sabato: gli altri giorni non si possono scegliere." The English texts were updated.
- **Checked.** With real clicks on the home page calculator:
  - Bungalow: in June, days 1 to 13, 19 and 26 are enabled; in July, 3, 10, 17, 24 and 31; in August, 7, 14, 21 and 28; all of September. After arriving on 3 July, only 10, 17, 24 and 31 July are enabled.
  - Glamping, July: 4, 11, 18 and 25.
  - Pitch, July: every day.

### Rev 111: rentals as a showcase (proposal 2, keeping the Home photo)
- **Owner's choice.** Proposal 2 "Vetrina", but with the block photo of proposal 1: the Home in evening light (`home-3.jpg`) instead of the glamping at night.
- **At rest (wide screens).** The Alloggi block is wider than Piazzole (flex 3 to 2, about 60/40). Under its line it lists three inclusions with terracotta ticks: "Biancheria e pulizie incluse", "Aria condizionata", "Ombrellone in spiaggia". They are hidden on phones, where the block is short.
- **Inside.** The Home is the large card on the left, spanning two rows. Bungalow and Glamping are stacked on the right (CSS `order` and `grid-row`, with the markup order unchanged). Every card is a full photo with a dark pine veil from the bottom, and the name (36 px on the Home), the size and the terracotta price written over it.
- **Tags.** Each card has a tag at the top left, a dark glass pill with a terracotta hairline: "Fino a 6 posti" (bungalow), "Su due piani" (glamping), "Nuove · 2 bagni" (home).
- **Included strip.** The beach note is replaced by four terracotta line icons: "Biancheria da letto inclusa", "Pulizia iniziale e finale", "Aria condizionata", "Ombrellone e 2 lettini in spiaggia". "Richiedi disponibilità" stays beside them. These four are listed as included on all three detail pages.
- **Tablets.** The same showcase sits under the block (two rows of 240 px).
- **Phones.** The cards stay a sideways carousel with the Home first. Each card is 380 px tall with the photo filling it (`aspect-ratio:auto` overrides the 4:3 phone rule) and a lighter veil. The included strip is two by two, with the button across the full width.
- **English.** Five new strings were added and the old beach-note translation was removed.
- **Checked.** At 1440 px closed and open, 1024 px open, and 390 px open.

### Rev 112: no included strip, "Strutture" instead of "Alloggi"
- **Owner's request.** Remove the strip of included services under the rental cards, and call the block "Strutture" instead of "Alloggi".
- **Strip.** The four icons and their "Richiedi disponibilità" button are removed, with the `.perks` and `.pr-cta` styles and the one translation they alone used. The three cards now fill the whole panel. The three ticks in the block itself ("Biancheria e pulizie incluse", "Aria condizionata", "Ombrellone in spiaggia") stay.
- **Name.** The title, the vertical strip and the button now read "Strutture" and "Scopri le strutture". The English stays "Rentals" and "Explore the rentals".
- **Checked.** At 1440 px closed and open, and 390 px open.

### Rev 113: the two blocks' texts aligned
- **Owner's request.** Align the texts of the Piazzole and Strutture blocks. The Strutture block has an extra line of ticks, so its text started higher. The titles also had different sizes, because each scaled with its own block width.
- **Fix (wide screens, at rest).** The Piazzole button gets the height of that missing line as extra space above it (`margin-top: calc(10px + 14px * 1.3 + 8px)`). Both titles use the same size, `clamp(38px, 3.6vw, 52px)`. The open and narrow states keep the size that follows the block width. On stacked layouts nothing changes.
- **Checked.** The kickers, titles, lines and buttons sit at the same pixel height at 1440, 1280 and 1100 px.

### Rev 114: no accommodation switcher on the detail pages
- **Owner's request.** Remove the pill switcher (Piazzole · Bungalow · Glamping · Home) from the top of every accommodation page.
- **What changed.** The list is removed from `piazzole.html`, `bungalow.html`, `glamping.html` and `home.html` (and so from the English pages), and from the template in `tools/gen-pages.mjs`. On wide screens the "Tutte le sistemazioni" back link stays at the top left, as before. On phones that link was already hidden, so the top of the photo is now clear. The switcher styles stay but match nothing.
- **Checked.** Bungalow page at 1440 px and glamping page at 390 px.

### Rev 115: white prices and arrows on the rental cards
- **Owner's request.** On the rental cards (Home, Bungalow, Glamping), the arrows and the prices should be white, and the arrow should change colour only on hover.
- **What changed.** The price is white (#fff) instead of terracotta. The round arrow is white with a dark arrow. On hover it turns terracotta (#E8A27A) with a dark arrow and turns 45° like the other cards on the site.
- **Checked.** Real mouse hover on the bungalow card at 1440 px (bungalow arrow terracotta, the others white, every price white).

### Rev 116: bed linen and cleaning are not included
- **Owner's correction.** Bed linen and cleaning are not included in the price of bungalow, glamping and home. The whole site was updated.
- **Removed as "included":**
  - "Biancheria e pulizie incluse", the tick in the Strutture block. Two ticks stay: Aria condizionata, Ombrellone in spiaggia.
  - "Biancheria da letto" among the glamping chips on the map card, now "Aria condizionata", also in `tools/gen-mappa.mjs`.
  - "pulizia iniziale e finale, biancheria da letto" in both "Incluso nel prezzo" notes of the price section. They now read "Ombrellone e 2 lettini allo stabilimento, acqua, luce e gas, parcheggio di 1 auto, wi-fi, Mini Club e area relax."
  - "Pulizia iniziale e finale" and "Biancheria da letto" in the "Cosa è incluso" lists of the bungalow, glamping and home pages.
  - The same items in `tools/gen-pages.mjs`: the three gear lists, plus `INCL_UNIT`, which the pages do not use.
- **Added as "not included".** "Biancheria da letto e pulizia non sono incluse nel prezzo" is now in the "Da sapere" note of the price section and in the "Prima di arrivare" lists of the three detail pages (and in `KNOW_UNIT`), right before the kitchenette cleaning fee (€ 50), which stays.
- **English.** The texts were updated and the translations no longer used were removed.
- **Checked.** Every page in both languages: the only remaining mentions are "not included" and the kitchenette cleaning fee. The two blocks are still aligned at 1440, 1280 and 1100 px.
- **Note.** In rev 104, 109 and 111 linen and cleaning were described as included, because the detail pages listed them that way at the time.

### Rev 117: "Clicca qui" and a still dot on the walk to the sea
- **Owner's request.** The walk button in the sea section reads "Clicca qui" instead of "Vai al mare" ("Click here" in English). While walking it still reads "In cammino...", then "Rifai la passeggiata". The dot at the start of the path no longer pulses: the `walker-hint` animation and its reduced-motion override are removed, so it sits still until the walk starts or it is dragged.
- **Checked.** At 1440 px the dot at rest has no animation and a 3 px ring.

### Rev 118: the site follows the 2027 price-list PDF in every point
- **Owner's request.** "Aggiorna le tariffe e le date" with `TARIFFE 2027 (1).pdf`. That file is byte-identical to `assets/tariffe-2027.pdf`, which is already on the site. Every price and season band already matched it. Four points differed because of earlier owner requests (rev ~85 and rev 116). Asked about them, the owner chose to follow the PDF in all four.
- **1. Bed linen and cleaning are included again.** The PDF says the rental price includes "pulizia iniziale e finale (escluso angolo cottura € 50)" and "biancheria da letto (con cambio settimanale su richiesta)". Rev 116 was undone with `git revert` on the site files, keeping the log, so all its edits came back:
  - the "Biancheria e pulizie incluse" tick in the Strutture block;
  - the "Biancheria da letto" chip on the glamping map card;
  - "pulizia iniziale e finale, biancheria da letto" in the two "Incluso nel prezzo" notes;
  - the two items in the "Cosa è incluso" lists of the three detail pages;
  - the generators and the English texts.
  The "non sono incluse" lines are gone.
- **2. Bungalow Superior 48 mq.** The tiers are "4 o 5 posti" (€ 500 / 700 / 1.150 / 1.400) and "6 posti" (€ 560 / 750 / 1.200 / 1.500), instead of "4 posti" and "5 o 6 posti". This applies to the home and bungalow price lists, the Superior card ("a settimana per 4 o 5 posti, € 560 per 6 posti"), the calculator labels and `gen-pages.mjs`. The calculator caps are now 5 and 6, so 5 people pay the 4/5 tier.
- **3. Short stays.** The text now reads "dal 4 aprile al 14 giugno e dal 1° settembre", instead of "dal 15 aprile al 13 giugno e da settembre". This is in the price-list note, the FAQ, the "Prima di arrivare" lists of the three detail pages and the generator. The calculator rule is unchanged (whole weeks for stays that touch 14 June to 31 August).
- **4. 23 July for pitches.** The tables show Media "dal 18 giugno al 23 luglio" and Alta "dal 23 luglio al 24 agosto", as the PDF does. The calculator prices the night of 23 July as Media: one night for 2 adults costs € 42, and from 24 July it costs € 52 (Alta).
- **English.** Updated. "5 o 6 posti" and the old short-stay sentence were removed as no longer used.
- **Checked.** With the home page calculator: pitch 23 to 24 July € 42, pitch 24 to 25 July € 52, Superior 4/5 accepts 5 adults (€ 500 in the lowest season), Superior 6 accepts 6 (€ 560). Text checks on every page.

### Rev 119: sheets included, bath linen on request
- **Owner's request.** Make it clear that for the rentals the sheets are included in the price (bed linen included) and the bath linen is on request. This matches the PDF: "biancheria da letto (con cambio settimanale su richiesta)" is included, and "asciugamani da bagno 2 pezzi € 5,00 (su richiesta)" is an extra.
- **Strutture block.** The tick reads "Lenzuola e pulizie incluse" (was "Biancheria e pulizie incluse").
- **Price section.** In both "Incluso nel prezzo" notes, "biancheria da letto" is now "biancheria da letto (lenzuola)". In "Da sapere", "Asciugamani (2 pezzi) € 5 su richiesta" is now "Biancheria da bagno su richiesta: 2 asciugamani € 5".
- **Bungalow, glamping and home pages.**
  - In "Dotazioni e servizi", "Biancheria da letto" becomes "Biancheria da letto (lenzuola)". A new item follows it, "Biancheria da bagno su richiesta", with a towel icon (also added to the `ICONS` of `tools/gen-pages.mjs`).
  - In "Prima di arrivare", the towels line becomes "Biancheria da bagno su richiesta: 2 asciugamani € 5".
- **English.** "Sheets and cleaning included", "Bed linen (sheets)", "Bath linen on request", "Bath linen on request: 2 towels € 5".
- **Checked.** The Home page list and notes. The two blocks are still aligned at 1440, 1280 and 1100 px.

### Rev 120: Sistemazioni, Mappa and Tariffe come first
- **Owner's request.** After reviewing the information hierarchy (proposals A, B and C were not adopted), the owner wants to highlight three things: accommodation, the map and the prices.
- **New home page order.** Hero → quick path → Sistemazioni → Mappa → Tariffe → Il mare → Servizi → Recensioni → Escursioni → Video → La nostra storia → Cani → Domande → Richiesta. Before, it was hero, storia, sistemazioni, mare, servizi, mappa, video, cani, tariffe, escursioni, recensioni, domande, richiesta. The blocks were moved whole, and the content is unchanged.
- **Where they now start.**

  | Section | Wide screen, before → now (screen) | Phone, before → now (screen) |
  |---|---|---|
  | Sistemazioni | 6.2 → 4.6 (right after the 4.2-screen opening video) | 2.5 → 1.6 |
  | Mappa | 9.4 → 5.7 | 4.8 → 2.6 |
  | Tariffe | 12.4 → 7.1 | 7.1 → 3.0 |

- **Quick path.** A new `nav.pianifica` sits right under the opening, labelled "Organizza la vacanza". It has three cards, numbered 1 to 3 and each with a teal icon tile: Sistemazioni ("Piazzole, bungalow, glamping e home"), La mappa ("Trova il posto che preferisci"), Tariffe 2027 ("Calcola il prezzo in un minuto"). Each card lifts on hover and its arrow slides. The cards are three across on wide screens and stacked under 860 px. The scroll cue at the end of the opening ("Scopri il camping") now leads here.
- **Numbered labels.** The labels of the three sections carry the same number in a teal disc: 1 Sistemazioni, 2 La mappa (also in `tools/gen-mappa.mjs`), 3 Tariffe 2027.
- **Backgrounds.** The map section now sits on the page colour instead of the sand panel, so the three sections alternate sand, page, sand.
- **Menus.** The menus of every page (and `tools/gen-pages.mjs`) are Sistemazioni · Mappa · Tariffe · Servizi · Spiagge · Escursioni · Chi siamo · Contatti. "Mappa" is new. The desktop bar still fits at 1440 px.
- **English.** Five new strings were added.

### Rev 121: no quick path
- **Owner's request.** Remove the "Organizza la vacanza" quick path added in rev 120. The owner had not asked for it, and it repeated the menu and the sections right under it.
- **What changed.** The `nav.pianifica` block, its styles and its four translations are gone. The scroll cue at the end of the opening leads to `#sistemazioni` again. The numbered labels (1 Sistemazioni, 2 La mappa, 3 Tariffe 2027), the new order and the menus stay.
- **Where they now start (wide screen).** Sistemazioni 4.3 screens, Mappa 5.4, Tariffe 6.9.

### Rev 122: the wave band in the same sand as Sistemazioni
- **Owner's request.** The band with the Etruscan wave under the opening video was on the page colour, and the Sistemazioni section under it is sand. Since rev 120 put Sistemazioni right after it, the two looked like separate stripes. The band (`.divider`) now has the sand panel colour (`var(--panel)`, rgb 233/224/213), so the wave and the section read as one block. Checked at 1440 and 390 px.

### Rev 123: dogs right after the prices
- **Owner's request.** The "Viaggi con il cane?" section (dogs welcome in the camper stop area, camper stop prices by phone) now sits right under the price section, where it was between "La nostra storia" and the FAQ. The order is now: Sistemazioni, Mappa, Tariffe, Cani, Il mare, Servizi, Recensioni, Escursioni, Video, La nostra storia, Domande, Richiesta. The backgrounds alternate: sand prices, then the page colour for the dog card, then the dark sea section. Checked at 1440 px.

### Rev 124: the dog card under "Offerte e last minute"
- **Owner's request.** Put "Viaggi con il cane" right under the "Offerte e last minute" box. After rev 123 it was a separate section after the prices, on the page colour, with its own 72 px padding.
- **What changed.** The dog card moved inside the price section, 16 px under the offers box, on the same sand background. It is a nested `section.cani-in` that keeps `id="cani"` and its heading. The old `section.cani` is gone (its rule stays but matches nothing). After the prices comes the sea section. Checked at 1440 and 390 px.

### Rev 125: no "Offerte e last minute" banner
- **Owner's request.** Remove the dark "Offerte e last minute" banner at the end of the price section. It had the line "Pasqua, 25 aprile, 1° maggio, ponte del 2 giugno, last minute di giugno, Camping + Kayak sul Fiora e kitesurf. Chiamaci per le date libere." and the buttons "Chiama lo 0766 802807" and "Scarica il listino 2027".
- **What changed.** The banner, its five `.offerte` rules and three translations are gone. The dog card now sits 34 px under "Vedi tutte le tariffe". The 2027 price-list PDF can still be downloaded from the footer ("Listino 2027 in PDF") and from the price section of each detail page. Checked at 1440 px.

### Rev 126: no numbers on the three labels
- **Owner's request.** Remove the 1, 2, 3 discs from the labels of Sistemazioni, La mappa and Tariffe 2027, which were added in rev 120. The labels are plain again, in the home page and in `tools/gen-mappa.mjs`, and the `.label .pf-k` style is gone. The order of the sections stays.

### Rev 127: "Prenota" on the detail pages
- **Owner's request.** On the accommodation detail pages, "Richiedi disponibilità" becomes "Prenota".
- **What changed.** On piazzole, bungalow, glamping and home (and in `tools/gen-pages.mjs`), the hero button, the button of the closing band and the phone bar button now read "Prenota". They still lead to the request form with the type preselected. The calculator's button reads "Prenota" on the detail pages and keeps "Richiedi disponibilità" on the home page (`onHome` in `calc.js`). In English it is "Book" and "Check availability", and the "Richiedi disponibilità" text translation, no longer used, was removed.
- **Checked.** The glamping page buttons, plus a filled-in calculator on the glamping page and on the home page.

### Rev 128: detail pages with the prices higher and the bar always on
- **Owner's request.** The floating "Prezzi / Prenota" bar on the detail pages must stay visible for the whole scroll, prices included. The prices move between the accommodation choice and "Cosa è incluso", with care for the background colours.
- **Bar.** It used to hide while the opening photo, the calculator, the closing band or the footer were on screen. Now the four detail pages use `data-hide="none"` (also in `tools/gen-pages.mjs`). `site.js` shows the bar from the start when there is nothing to hide it, and the footer gets 110 px at the bottom so the bar never covers its last line. The home page bar keeps its own rule.
- **New order.**
  - Bungalow, glamping and home: tipologie, prezzi, cosa è incluso, foto, da sapere, closing band, other accommodation. Before, the prices came after "cosa è incluso".
  - Piazzole: foto, prezzi, cosa trovi, da sapere, closing band, camper stop, other accommodation.
  - In the generator, the choice (or photos) block comes before the price section, and the inside block right after it.
- **Backgrounds.** The prices keep the sand panel between two sections on the page colour (tipologie or foto above, cosa è incluso below), so the alternation reads clearly. The existing spacing rules give 96 px on each side on wide screens and 52 px on phones.
- **Checked.** Bungalow and piazzole at 1440 px and glamping at 390 px: the colour and spacing sequence, and the bar shown at the top, on the prices, on the calculator, on the closing band and on the footer.

### Rev 129: the detail-page bar comes in with the first scroll
- **Owner's request.** The "Prezzi / Prenota" bar must not be there when the page opens. It must appear at the first scroll and then stay.
- **What changed.** On the detail pages (`data-hide="none"`) the bar is shown when the page is scrolled more than 8 px, and it slides in as before. It stays all the way down, prices and footer included, and hides again only back at the very top. The home page bar is unchanged.
- **Checked.** With a real mouse-wheel step at 1440 and 390 px: hidden at the top, shown after the first step (60 px), on the prices and at the bottom, hidden again at the top.

### Rev 130: "Richiedi disponibilità" everywhere instead of "Prenota"
- **Owner's request.** Every "Prenota" becomes "Richiedi disponibilità". This reverts the detail-page wording of rev 127 and extends it to the whole site.
- **What changed.**
  - The header button on every page (also in `tools/gen-pages.mjs`).
  - The opening buttons on the home page and the label of the request section.
  - The home page phone bar.
  - On the detail pages: the hero button, the closing band and the floating bar.
  - The calculator button, now on every page.
  - The map card button (also in `tools/gen-mappa.mjs`).
  - English: "Check availability". The "Prenota" translation is removed.
- **Layout.**
  - The header button never wraps (`white-space:nowrap`). Below 460 px the header shows the logo mark without the "Pionier Etrusco" name, so it stays on one line at 430, 390 and 360 px. Before, that happened only below 390 px.
  - On the map card the longer button sits on its own full-width line under the price. Because the card got taller, `placeCard` now puts it above the place, otherwise below, otherwise beside it (left or right, with the pointer on that side, `--ay`). It always stays inside the drawn part of the map.
- **Checked.**
  - The header at 1440, 1280, 1100, 430, 390 and 360 px.
  - The phone bars at 360 px, with both buttons on one line.
  - The map card on pitch 99 (beside it), on a top-row pitch (below it) and on the rentals. Prenota from the glamping still fills in the form.

### Rev 131: pitches and rentals easier to find and to tell apart
- **Owner's request.** Apply the findability options previewed on the local branch `anteprima-sistemazioni` (1, 2, 5, 9, 10, 11), with two changes: the comparison table goes only on the rental pages, near the end; cleaning comes off the home page tile.
- **Home page tiles.**
  - "Strutture" becomes "Alloggi" (title, vertical label, "Scopri gli alloggi"). English: "Rentals".
  - The rentals tile shows Bungalow, Glamping and Home as pills that go straight to each page. They sit inside the tile button for mouse and touch (`data-href`, handled in `site.js`) and are `aria-hidden`: keyboard and screen-reader users reach the same pages in the panel the button opens.
  - The price sits next to the pills ("da € 350 a settimana"); a shared `.st-row` keeps the two titles and the two buttons on the same lines.
  - The pitches tile gets three ticks like the rentals (teal): "Corrente e docce calde", "Camper service", "Wi-fi gratuito". The old button offset for the pitches tile is removed.
  - The rentals ticks read "Lenzuola incluse": the owner says cleaning is not included but compulsory. The 2027 PDF says initial and final cleaning are included, except the kitchenette (€ 50 on arrival, compulsory); the detail pages still follow the PDF, pending the owner's answer.
- **Menu (all pages, `tools/gen-pages.mjs` too).** "Piazzole" (to `piazzole.html`) and "Alloggi" (to `index.html#alloggi`) replace "Sistemazioni". `#alloggi` is the rentals tile; `site.js` opens its panel on load, on hash change and on click. Menu items no longer wrap, with a 16px gap up to 1320px; checked at 1181–1440px in Italian and English.
- **Colours (existing palette only): teal = pitches, terracotta = rentals.**
  - Price tabs: a dot in the group colour (`.g-pz`, `.g-al`).
  - Map legend: two headed groups, "Piazzole" and "Alloggi", with "Locali tecnici" apart (`tools/gen-mappa.mjs`).
  - Map card: a "Piazzola" or "Alloggio" tag, read from the `.k` text and `data-g` of each `.cmap-info` template, so the English page translates it.
- **Comparison table on the bungalow, glamping and home pages** (`compare()` in `tools/gen-pages.mjs`), after "Prima di arrivare" and before the closing band, on the sand panel so it stands apart from the canvas sections around it. Four columns, the pitches tinted teal; the current page's column has `aria-current` and no link to itself. Yes/no marks carry hidden text for screen readers. On phones the row labels stay fixed and the columns scroll, with a hint above. Not on the pitches page or the home page.

### Rev 132: the comparison table shows only the rentals
- **Owner's request.** Take the pitches out of the comparison on the rental pages.
- **What changed.**
  - The table now has three columns, Bungalow, Glamping and Home (`compare()` in `tools/gen-pages.mjs`).
  - The group row ("Porti la tua attrezzatura" / "Alloggi · trovi tutto pronto") is gone, and so are the "—" marks. The heading reads "Gli alloggi a confronto." (English: "Our rentals, compared.").
  - The styles for the pitch column, the group row and the dash are removed. The table's minimum width drops to 640px.
  - English: the six translations that are no longer used are removed.
- **Checked.** Glamping at 1440 px; the English Home page at 1024 px; Glamping on a 390 px phone, where the labels stay fixed and the three columns scroll. No horizontal overflow on the rental pages and no script errors.

### Rev 133: "Strutture" again instead of "Alloggi"
- **Owner's request.** Replace "Alloggi" with "Strutture" again; the owner keeps "Strutture" as the name for bungalow, glamping and home.
- **What changed.**
  - Home page tile: title, vertical label, "Scopri le strutture".
  - Menu on every page: "Strutture". The anchor becomes `#strutture`: the tile id, the `site.js` hash handling, `scroll-margin-top`, and the links in `tools/gen-pages.mjs`.
  - Map: the legend group "Strutture" and the card tag "Struttura" (`tools/gen-mappa.mjs`).
  - Rental pages: "Le strutture a confronto." and the phone hint "Scorri di lato per vedere tutte le strutture".
  - English keeps "Rentals"; only the Italian keys in `tools/en-testi.mjs` change.
  - Left as it was: the glamping type text "Alloggio in tenda su due piani…", which describes the unit and is not the group name.
- **Checked.** The menu stays on one line at 1181 and 1440 px. "Strutture" from the Home page opens the panel on the home page. No script errors.

### Rev 134: a wave divider between "Chi siamo" and the questions
- **Owner's request.** A divider between the "Chi siamo" section and the FAQ.
- **What changed.** The same Etruscan wave as the divider under the opening (`.divider`, drawn on scroll by `data-draw` and shaped by `data-wave="40,26"`) now sits between `.famiglia` and `.domande` too. Its class `.divider.mid` drops the sand background and the padding: both sections are on the page colour, and their own spacing (120px above, 110px below on computers) keeps the wave centred. The English page gets it through `gen-en`.
- **Checked.** At 1440 px and on a 390 px phone the wave draws fully and spans the content width. No script errors.

### Rev 135: "Home" becomes "Mobile home"
- **Owner's request.** Replace "Home" with "Mobile home".
- **Wording.**
  - A label or name reads "Mobile home" ("Mobile home Premium Comfort").
  - In a sentence it reads "mobile home", feminine and invariable: "la mobile home", "le mobile home", "glamping e mobile home".
  - Generated labels say "della mobile home…" (`ofUnit()` in `tools/gen-pages.mjs`).
- **Where.**
  - Home page: meta description, intro, the Strutture tile pill and panel card, map description, legend and card, the price tab "Glamping e mobile home", the price table, the FAQ, the request form option and the footer.
  - The detail page: title, description, h1, texts and photo captions (`tools/gen-pages.mjs`). The comparison column, "Vedi le mobile home" and the "others" card.
  - The map types (`tools/gen-mappa.mjs`): "Mobile home 121".
  - The calculator name, label and form value (`calc.js`) and the map prefill (`mappa.js`), so the form still preselects "Mobile home Premium Comfort" from the calculator, the map and the detail page.
- **English.** "Mobile home(s)"; `gen-en.mjs` patterns updated for "Mobile home 121" and "foto della…".
- **Phones.** The three pills now take two rows, so under 560 px the Strutture tile is 300 px tall instead of 260 px. Tablets keep 260 px because the pills fit on one row.
- **Not changed.** The file name `home.html`, the photo file names and the code keys (`home`). The 2027 PDF still says "Home premium confort".

### Rev 136: the "Strutture" title is readable on the photo
- **Owner's feedback.** None of the four premium options (local branch `anteprima-strutture-premium`, not published) convinced the owner, and the terracotta title was still hard to read.
- **Why it was hard to read.** Measured on the photo behind the letters (letters hidden, screenshot pixels): the median contrast was fine (6–7.5:1), but the brightest spots behind the title (walls, sky) dropped to 2.5–3.8:1. The warm wood of the house also has a hue close to the terracotta.
- **Fix (colours unchanged).**
  - A darker, even backdrop under the text on the Strutture tile. On computers: .88 at 46%, .5 at 66%, .1 at 86%. Up to 1060 px: .83 at 56%, .54 at the top.
  - A soft shadow behind the title (`0 2px 20px rgba(12,19,16,.6)`).
- **Checked.** Contrast at the brightest 2% of the backdrop:
  - 1440 px closed: 7.1:1. 1440 px open: 5.5:1.
  - 1100 px: 7.3:1.
  - Tablet 768 px: 4.6:1.
  - Phones 390 px: 5.8:1. 360 px: 5.3:1.
  - The upper half of the photo stays bright.

### Rev 137: the same dark backdrop on the Piazzole tile
- **Owner's request.** Put the black shadow on Piazzole too.
- **What changed.** The base `.duo-tile::after` now uses the rev 136 backdrop, which is near-black (`rgba(12,19,16)`) instead of the old green-black (`rgba(23,33,29)`). On computers: .96 at the bottom, .88 at 46%, .5 at 66%, .1 at 86%. Up to 1060 px: .95, .83 at 56%, .54 at the top. The title shadow now applies to both tiles (`.duo-tile .st-title`). The Strutture tile keeps its own rule with the terracotta glow at the top right.
- **Checked.** Both tiles at 1440 px and on a 390 px phone: same darkness under the text; the upper part of the photos stays bright.

### Rev 138: comparison table removed
- **Owner's request.** Remove the comparison table.
- **What changed.**
  - `compare()`, `CMP_ROWS`, `CMP_COLS` and `CMP_Y` are gone from `tools/gen-pages.mjs`, and so is the `.d-compare` / `.cmp` block in `site.css`.
  - The rental pages go back to "Prima di arrivare" → closing band → other accommodation, as before rev 131.
  - English: the 25 translations only the table used are removed.
- **Checked.** The order of the sections on bungalow, glamping, mobile home (Italian and English) and pitches. No script errors.

### Rev 139: one address everywhere
- **Owner's request.** Use "Via Vulsinia 2, 01014 Marina di Montalto di Castro" everywhere, so Google sees the same name, address and phone on every page.
- **What changed.**
  - The contacts section on the home page ("Via Vulsinia 2, Montalto Marina (VT)" before).
  - The footer of every page and the privacy page: "(VT)" removed, to match the owner's form exactly.
  - The Google Maps search links now use the same address.
  - English: the address stays as it is. The privacy text adds ", Italy".
- **Not changed.** The 2027 PDF still says "Via Vulsinia, snc 01014 Montalto di Castro"; it is the owner's document.
- **Checked.** 14 occurrences in Italian and English, all identical. The contacts item wraps to two lines on a 390 px phone with no overflow.

### Rev 140: the place in the detail page titles
- **Owner's request.** Point 4 of the SEO review: put the place in the page titles. Before, only the home page title said where the campsite is.
- **New titles.** The accommodation and the place come first, the brand last; if Google cuts a long title, only the brand is lost. They are also the `og:title` used by link previews.
  - "Piazzole e camper stop a Montalto Marina · Camping Pionier Etrusco"
  - "Bungalow in legno a Montalto Marina · Camping Pionier Etrusco"
  - "Glamping Luxury Lodge a Montalto Marina · Camping Pionier Etrusco"
  - "Mobile home a Montalto Marina · Camping Pionier Etrusco"
- **English.** "Pitches and camper stop in Montalto Marina", "Wooden bungalows in Montalto Marina", "Glamping Luxury Lodge in Montalto Marina", "Mobile homes in Montalto Marina", each followed by "· Camping Pionier Etrusco".
- **Not changed.** The home page title already says "Montalto Marina"; the descriptions already name the place.

### Rev 141: every photo in the size the page shows
- **Owner's request.** Point 5 of the SEO review: lighter photos.
- **What we measured.**
  - The photos are very detailed (pine needles, leaves): WebP or AVIF instead of JPEG saves only 5–15%.
  - The real waste was size. Many photos are shown small (grids, cards, the 54 px service circles) but were downloaded at 1050–1400 px.
- **How.**
  - `tools/foto-sizes.py` (Pillow) writes `assets/foto/sizes/NAME-200/400/640/960.jpg`, JPEG quality 72. At 2x zoom it shows no visible difference from the original. Run it again after adding photos.
  - `tools/build.mjs` reads each published page as a tree of elements and gives every photo `srcset` (the copies plus the original at its real width) and `sizes`. `sizes` comes from the classes around the photo (table `SIZES`, measured at 1440, 1024 and 390 px). Lazy photos start with `auto`, so browsers that support it use the real width. Photos in an unknown place get `100vw`, which means no saving but no loss either.
  - The build copies only the copies the pages use (220 of 440).
  - The source pages and the generators are unchanged; the lightbox still opens the originals.
- **Result** (photos downloaded while scrolling the whole page):

  | Page | Device | Before | After |
  |---|---|---|---|
  | Home page | computer | 10.9 MB | 1.9 MB |
  | Home page | phone 2x | 9.0 MB | 2.0 MB |
  | Home page | phone 3x | 9.0 MB | 3.8 MB |
  | Bungalow | computer | 6.4 MB | 2.3 MB |
  | Bungalow | phone 2x / 3x | 5.1 MB | 1.3 / 3.5 MB |

- **Checked.** No broken photo on any page, in Italian and English, at 1440 px and on a 390 px phone. The services area looks identical at 2x.
- **Local check of the published version.** `.claude/launch.json` has a second server, "pionier-dist" (port 8322), that serves `dist/`.
- **Not changed.** The opening video (6.9 MB, computers only) and the hero stills.

### Rev 142: the logo's verde acqua instead of the "rosa salmone"
- **Owner's request.** Replace the light terracotta #E8A27A, which the owner called "rosa salmone".
- **Options shown before publishing.** All were applied in the test browser only, on the live site:
  - copper #D07A4C;
  - the logo teal #00AAAB and the light teal #84D0D3, from `materiali/Declinaz_LOGO Pionier2021.pdf`;
  - the logo brown #6A4F43 instead of the terracotta on light backgrounds.
- **Chosen.** The owner approved the recommendation: logo teal #00AAAB on dark backgrounds, terracotta #A65A33 kept on light backgrounds (the warm accent, and the colour of the Strutture group).
- **What changed (`site.css`).**
  - `--terra-light` is replaced by `--accent-on-dark:#00AAAB`. It is used for the italics on dark sections: opening, page heroes, Spiagge, Video, Richiesta, the closing band.
  - The Strutture tile and panel (`--warm`) follow it. The 13 `rgba(232,162,122,…)` lines and glows are now `rgba(0,170,171,…)`.
  - New `--beige:#D7C6BB` (logo beige) for the dot of the selected Strutture price tab, so it never looks like a pitches one.
  - Up to 1060 px both tiles get a slightly darker top (.86 at 56%, .64 at the top) because the teal is darker than the salmon.
- **Checked.** Strutture title contrast at the brightest 2% of the photo behind it:
  - computer: 5.3:1 closed, 4.1:1 open; 1100 px: 5.4:1;
  - tablet: 4.0:1;
  - phones: 4.8:1 at 390 px, 4.5:1 at 360 px;
  - median about 6:1. Large text needs 3:1.

### Rev 143: the three structures side by side
- **Owner's request.** In the open Strutture panel, the cards side by side. The owner also asked for another option for the panel background; options are previewed, the current background stays until the owner chooses.
- **What changed (`site.css`).**
  - Computers and tablets: three equal columns instead of the large Mobile home card with Bungalow and Glamping stacked (rev 111 showcase). The order follows the pills on the tile: Bungalow, Glamping, Mobile home. All three cards have the same title size (28 px). Up to 1060 px the cards are 380 px tall.
  - Phones keep the sideways carousel.
  - The descriptions get room for two lines (`min-height:2.8em`), so the three titles and prices stay on one line even when "Premium Comfort 34 mq · 4 posti" wraps. Between 1061 and 1320 px the card text is a little smaller (title `clamp(21px,2.05vw,24px)`, description 13.5 px), so "Mobile home" never wraps.
- **Checked.** Titles and prices aligned at 1440, 1320, 1280, 1180, 1100, 1080, 1061, 1024, 820 and 768 px; phone carousel unchanged; no script errors.
- **Background options shown (test browser only):** the current dark green gradient; solid night green #17211D; light sand #F3EEE7; deep verde acqua #0E4E4E; dark logo brown #4A372E.

### Rev 144: light sand behind the three structures
- **Owner's choice.** Of the four options shown in rev 143, the owner chose the light sand.
- **What changed (`site.css`).** The open Strutture panel's `.sp-in` is now light sand #F3EEE7, with a thin warm line and a soft shadow (`inset 0 0 0 1px rgba(106,87,75,.16), 0 24px 50px -30px rgba(51,39,31,.45)`). Before, it was a dark green gradient with a verde acqua glow. The dark cards keep their own styles.
- **Checked.** 1440 px, an 820 px tablet and a 390 px phone (where the band runs to the screen edges); no script errors.

### Rev 145: one style for the CTAs; a white button in the third step of the opening
- **Owner's request.**
  - All CTAs stay as they are: intense verde acqua #00807E with white text.
  - The logo teal #00AAAB, terracotta, logo brown and neutral alternatives were previewed in the test browser and not chosen.
  - In Strutture the buttons use the intense teal too.
  - Only in the third step of the opening video, "Richiedi disponibilità" becomes white with black text.
- **Strutture tile (`site.css`).** These now react like every other CTA, with the intense teal and white text or icon: "Scopri le strutture" on hover, the Bungalow / Glamping / Mobile home pills on hover, the card arrows of the open panel on hover. The round "+" button is white at rest and teal on hover, as on the Piazzole tile; before, it was light teal. Title, kicker, ticks and pill outlines stay in the logo teal (text on a dark background).
- **Opening, third step (`.b4`).** `.b4 .btn:not(.ghost)` is white with #17211D text, and #F3EEE7 on hover with a neutral shadow. "Le sistemazioni" (ghost) is unchanged. The header button, the phone version of the opening (`.static-copy`) and every other button stay teal.
- **Checked.** At 1440 px, scrolled to the third step: white button, black text, cream on hover. Header and form buttons are still #00807E. No script errors.

### Rev 146: the third-step button in sand
- **Owner's request.** The white "Richiedi disponibilità" of rev 145 in the third step of the opening did not convince: sand instead.
- **Options shown (test browser only).**
  1. Light sand #F3EEE7.
  2. Sand #E9E0D5.
  3. Logo beige #D7C6BB.
  4. Warm sand #E3CFAF.

  All four with the dark brown text #33271F. The owner chose 2.
- **What changed (`site.css`).** `.b4 .btn:not(.ghost)` uses `var(--panel)` (#E9E0D5, the sand of the site's sections) with `var(--text-primary)` text (contrast 11:1), and #DDD1C2 on hover. Everything else is unchanged.

### Rev 147: no pure white in texts and CTAs
- **Owner's request.** No white texts and white elements in text and CTAs; use the sands.
- **Rule (`site.css`, `mappa.css`).**
  - **Text and icons on dark backgrounds, on photos and on buttons:** light sand `--on-night` #F3EEE7. This covers button labels, the prices and pills of the Strutture cards, the reels captions, the photo counters, the FAQ minus sign, the calculator's numbered dots and chosen dates, the map filters and the "Piazzola" tag.
  - **Light filled elements:** sand `--panel` #E9E0D5 with dark brown text #33271F. This covers "Scopri le piazzole / le strutture" and "Chiudi", the round card arrows, the "+" button, the gallery arrows, the map zoom and close buttons, and the hover of the "Tutte le sistemazioni" link.
  - **Teal fills behind light-sand text:** new `--btn` #006B69 (hover `--btn-hover` #005856), one step deeper than `--accent` #00807E. Light sand on #00807E would be 4.1:1; on #006B69 it is 5.5:1. `--accent` stays for links and icons on light backgrounds.
  - **"Struttura" tag on the map:** new `--terra-deep` #94502D behind light-sand text (5.3:1).
- **Not changed.** Cream surfaces on light sections (#FBF8F3: cards, tables, calculator, form fields, calendar days) and the symbols inside the map.
- **Checked.** At 1440 px: the tiles, the open panel, the request form, the map card for a pitch and for a mobile home, an open FAQ. On a 390 px phone: the bottom bar. No script errors.

### Rev 148: light texts in warm sand
- **Owner's feedback.** The light sand of rev 147 was not perceived as different from white.
- **Options shown (test browser only).** A, sand #E9E0D5; B, warm sand #E3CFAF. The owner chose B.
- **What changed.**
  - `--on-night` is now #E3CFAF (warm sand). It covers all light text on dark backgrounds and photos: the opening headings, the menu over the opening, the tile titles, the dark sections, contacts, the ghost buttons, the reels captions.
  - 20 rules that used `var(--canvas)` and 2 that used #F3EEE7 for light text, icons or the opening badge now use `--on-night`.
  - New `--on-btn:#E9E0D5` (sand) for text and icons on filled teal, terracotta or red (26 places): buttons, map buttons and tag, calculator dots and dates, selected pills, hover icons. Warm sand on `--btn` would be 4.2:1; sand is 4.9:1.
  - The third-step opening button keeps its sand fill with dark brown text.
- **Checked.** Computed colours locally: headings, tile title, Richiesta heading, menu and ghost button #E3CFAF; teal buttons and map button #E9E0D5; the third-step button text #33271F. Opening, third step, tiles, Richiesta section and phone bar look right; no script errors.

### Rev 149: one structure for pitches and rentals (option B)
- **Owner's request.** Make the menu and the site coherent around Piazzole, Strutture and Sistemazioni. Of two options (A: a "Sistemazioni" menu with a submenu; B: two menu items, each to a page), the owner chose B. Merging Spiagge and Escursioni into "Dintorni" is on hold.
- **Naming rule.**
  - **Sistemazioni** is everything you sleep in. It is used only where pitches and rentals appear together: the home page section, the form and calculator field, "Altre sistemazioni", the footer heading.
  - The two families are **Piazzole** and **Strutture**.
  - The three structures are **Bungalow, Glamping, Mobile home**.
  - The order is always Piazzole first, then Bungalow, Glamping, Mobile home.
- **New page `strutture.html`** (`tools/gen-pages.mjs`, after the detail pages; English `en/strutture.html`).
  - Opening: "Strutture", back link "Tutte le sistemazioni".
  - The three structures as cards with three distinguishing points each (`.u-pts`) and the price "da".
  - Two shared lines (`.hub-all`): what every structure has, and how booking works.
  - The closing band, the Piazzole card under "Altre sistemazioni", and the actbar (Chiama / Richiedi disponibilità).
  - Title "Bungalow, glamping e mobile home a Montalto Marina · Camping Pionier Etrusco".
- **Menu (all pages).** "Strutture" links to `strutture.html` instead of the home page tile. The `#strutture` id and its script stay, harmless.
- **Back links.** Bungalow, Glamping and Mobile home: "Tutte le strutture" → `strutture.html`. Piazzole keeps "Tutte le sistemazioni" → `index.html#sistemazioni`.
- **Price tabs.** Order Piazzole · Bungalow · Glamping e mobile home · Abbonamenti; the pitches panel is open first.
- **Request form.** `<optgroup>` "Piazzole" (4) and "Strutture" (5). `gen-en.mjs` now translates `label` attributes too.
- **Calculator.** `GROUPS` is Piazzole / Strutture, shown only when both are on offer (home page). The bungalow options read "Bungalow monolocale / trilocale / superior…".
- **Footer.** Under "Sistemazioni": "Piazzole e camper stop" and "Strutture", with Bungalow, Glamping and Mobile home one step in.
- **Checked.**
  - Menu and back links on every page, in Italian and English.
  - Tabs, including switching between them.
  - Form and calculator groups, in Italian and English.
  - The map still prefills the form ("Mobile home Premium Comfort").
  - The bungalow page calculator has no groups.
  - The new page at 1440 px and on a 390 px phone. No script errors.

### Rev 150: light texts back to light sand
- **Owner's request.** All texts back to light sand.
- **What changed.** `--on-night` and `--on-btn` are both #F3EEE7 again. That covers all light text on dark backgrounds, photos and filled buttons; the warm sand #E3CFAF of rev 148 is gone. The buttons stay `--btn` #006B69 (5.5:1). The third-step opening button keeps its sand fill with dark brown text.
- **Checked.** Computed colours: opening heading, tile title, Richiesta heading, menu, teal and ghost buttons, map button and pills all #F3EEE7; the third-step button text #33271F. No script errors.

### Rev 151: every light writing in light sand
- **Owner's feedback.** Some writings still looked sand after rev 150.
- **Found** (computed colours of all light text on every page): 11 hand-written light colours.
  - Darker sands #EDE6DC, #E7DFD5, #DDD4C9 and #E2D9CE: opening subtitle, beach and services texts, Richiesta and reels ledes.
  - Light sand with transparency (.82–.92): tile subtitles and ticks, reels captions.
  - A teal-tinted white #E6F4F3: the photo pills.
  - Plus the tokens `--label-on-night` #A9A39D (labels and kickers on dark) and `--on-night-2` #C9BFB4 (secondary text, footer).
- **What changed.** The 11 colours now use `var(--on-night)`. `--label-on-night` and `--on-night-2` are #F3EEE7. The map symbols are unchanged.
- **Checked.** On index, strutture, bungalow, piazzole, glamping, home, privacy and the English home page, the only light text colour is now rgb(243,238,231).

### Rev 152: a side veil instead of the dark halo behind the opening headings
- **Owner's feedback.** The backdrop behind "Benvenuti al Pionier Etrusco." looked like a black blotch: a radial halo at 93% that stayed solid to 58% and then dropped off quickly, so its edge showed. The first and second steps had the same kind of halo, lighter.
- **Options shown (test browser only, all three steps).**
  - A: a larger halo with a long even fade.
  - B: a veil from the side of the screen the words are on.
  - C: no backdrop, only a deeper text shadow and a vignette.

  Contrast of the teal words at the third step:

  | Option | Median | Brightest spots |
  |---|---|---|
  | Before | 6.9 | 6.3 |
  | A | 6.2 | 3.9 |
  | B | 6.3 | 3.7 |
  | C | 4.3 | 1.2 |

  The owner chose B.
- **What changed (`site.css`).**
  - `.band::before` is now a 75vw × 100vh linear veil: rgba(5,8,7,.84) at the edge, then .72 / .48 / .22 / .07, clear by 80%. It fades in with the band as before.
  - Each band places it at the screen edge. `.b1` and `.b4` on the left (bottom −14vh, top −34vh). `.b2` on the right (`--veil:270deg`, bottom −12vh).
  - The old `.b1 .hero-h::before` and `.b4 .hero-h::before` halos are removed.
  - The phone version of the opening (`.static-copy`) keeps its own soft radial backdrop.
- **Checked.** Steps 1–3 at 1440 px: no edge, veil from the screen edge. Teal heading contrast at step 3: median 6.3:1, brightest 3.7:1.

### Rev 153: the Piazzole page like the others, and the map on every detail page
- **Owner's request.** On the Piazzole page, the same cards as on the Bungalow page and all the information in the same order. The interactive map on every detail page.
- **Piazzole page (`tools/gen-pages.mjs`).** It now has `types`, like the other pages, in two cards (`.choose.two`).
  - **Piazzola:** 6 photos, "Camper, roulotte, tendauto o tenda", from € 9 a night plus the people, "Guarda sulla mappa" and "Calcola il prezzo".
  - **Area camper stop** (id `camper-stop`, so the home page link still lands on it): 2 photos, the camper stop and dog details from the old band, "Tariffe al telefono", "Guarda sulla mappa" and "Chiama per le tariffe".
  - The old camper stop band is removed, and so are its CSS rules (`#camper-stop` paddings, which also hit the new card).
  - Cards without plans or calculator show the map link or the phone link; `fromText` replaces the price when there is none; `ofUnit()` says "della piazzola" and "dell'area camper stop".
- **Same order on all four detail pages.** Opening, types, prices, what is included, photos, map, before you arrive, closing band, other accommodation.
- **The map on every detail page.**
  - `gen-pages` copies the home page map block (between `<!-- mappa:start/end -->`, written by `gen-mappa`), with `data-focus` and a page heading:
    - Piazzole: the zoom view, "Ogni piazzola, ogni servizio.";
    - Bungalow: B lit, "Dove sono i bungalow.";
    - Glamping: GL lit, "Dove si trova il glamping.";
    - Mobile home: H lit, "Dove sono le mobile home.".
  - The pages also load `mappa.css` and `mappa.js`.
  - `mappa.js` opens on that focus. On a page with no request form, "Richiedi disponibilità" goes to `index.html?sist=…&msg=…#richiesta`, and `site.js` now fills the message from `msg`.
  - The Piazzole intro link points to `#mappa` on the page.
- **English.** New texts and headings translated; the old camper stop texts and "Cosa trovi" are removed. `gen-en` reads "foto della / dell'…".
- **Checked.**
  - Section order and map focus on the four pages (Italian and English bungalow).
  - The home page map is unchanged.
  - The camper stop lightbox opens.
  - Booking from the map on the mobile home page lands on the home page form with "Mobile home Premium Comfort" and "Mobile home 121." filled in.
  - Cards at 1440 px and on a 390 px phone. No script errors.

### Rev 154: the Piazzole and Strutture tiles in the same colour
- **Owner's request.** The two home page tiles in the same colour, "tutto bianco" (the owner chose the light option over verde acqua from a preview). No icon in "Scopri le strutture".
- **Strutture tile (`site.css`).** The kicker, title and side label are no longer teal: they inherit the light sand (#F3EEE7) of the Piazzole tile. The teal glow in the top corner and the teal hairline are removed, on desktop and phone, so the two tiles share the same dark backdrop. `--warm-line` is removed; `--warm` stays for the ticks and the three name pills.
- **"Scopri le strutture" (`index.html`).** The + icon is removed, and with it the rotated × in "Chiudi"; the pill gets even 18 px padding. "Scopri le piazzole" keeps its +.
- **Checked.** Italian and English at 1440 px and 390 px: same colours on both tiles, no glow or hairline, no icon in the Strutture pill, "Chiudi" when the panel is open. No script errors.

### Rev 155: no "Scorri o tocca qui" bubble
- **Owner's request.** Remove the "Scorri o tocca qui" bubble above the opening's "Scopri il camping" pill.
- **Removed.** The `.hint` span in `index.html` (and "Scroll or tap here" in English, `tools/en-testi.mjs`), and its `.end-cue .hint` rules in `site.css`, desktop and phone.
- **Kept.** The "Scopri il camping" pill and its pulse after a few idle seconds (`.nudge`).
- **Checked.** Italian and English at 1440 px, after the idle wait: the pill pulses, no bubble. No script errors.

### Rev 156: no icon in "Scopri le piazzole"
- **Owner's request.** Remove the + icon from "Scopri le piazzole", as in "Scopri le strutture" (rev 154).
- **Changed.** The icon is removed from `index.html`; both pills are words only. `.st-cta` now has even 18 px padding for both tiles, and the unused `.st-cta svg` rules (including the × rotation on "Chiudi") are removed. The round + on the narrow strip (`.st-btn`) stays.
- **Checked.** Italian and English at 1440 px and 390 px: no icon in either pill, even padding, "Chiudi" when a panel is open. No script errors.

### Rev 157: the opening's words all in light sand
- **Owner's request.** The words of the opening, as they scroll in, all in the same colour. From a preview (light sand or verde acqua) the owner chose light sand.
- **Changed (`site.css`).** `.hero-h em` and `.hero-h .w.k` (the split accent words) leave the teal list and take `color:inherit`, the light sand #F3EEE7 of their line. This covers the three scroll steps and the phone's static opening. The accent words keep their italics.
- **Kept.** The teal italic word in the other headings (sea, cta band, request form, detail page openings).
- **Checked.** Italian and English at 1440 px and 390 px: one colour in every step and in the static copy, italics kept, the other headings still teal. No script errors.

### Rev 158: no nav "Richiedi disponibilità" at the opening's third step
- **Owner's request.** At the opening's third step ("Benvenuti al Pionier Etrusco.", with its own "Richiedi disponibilità") the nav's "Richiedi disponibilità" top right is not needed.
- **Changed.**
  - `site.js`: when the last band (`.b4`) goes live, the page gets class `hero-end`; it is removed when the band goes, and when the scrub is switched off. `site.en.js` is rebuilt by `gen-en`.
  - `site.css`: `.hero-end .nav:not(.solid) .btn-sm` fades out and is hidden (no focus, no clicks). It keeps its place, so the nav does not shift. Once the page scrolls past the opening, the nav turns solid and the button comes back.
  - The stale "Scorri o tocca qui" comment in `site.js` is corrected.
- **Kept.** The phone's static opening (no scroll steps) keeps the nav button.
- **Checked.** Italian and English at 1440 px:
  - steps 1 and 2, nav button shown;
  - step 3, hidden while the step's own button is up;
  - below the opening, shown again;
  - scrolling back up, hidden at step 3 and shown again at step 2.
  - No script errors.

### Rev 159: both buttons of the opening's third step secondary
- **Owner's request.** The two buttons under "Benvenuti al Pionier Etrusco." both secondary.
- **Changed.** "Richiedi disponibilità" in `.b4` gets `ghost`, like "Le sistemazioni": dark glass, light sand text, light sand border. The sand main-button rules of rev 146 (`.b4 .btn:not(.ghost)`) are removed. The English page is rebuilt.
- **Kept.** The phone's static opening keeps its filled "Richiedi disponibilità".
- **Checked.** Italian and English at 1440 px, step 3: two identical ghost buttons. No script errors.

### Rev 160: no wave frieze under the opening
- **Owner's request.** Remove the Etruscan wave frieze under the opening.
- **Removed.** The `.divider` block between the hero and Sistemazioni in `index.html`; the English page is rebuilt. Sistemazioni keeps its own 110 px top padding (72 px from the hero to its label on a phone).
- **Kept.** The `.divider.mid` wave between Chi siamo and Domande frequenti, still drawn by `site.js`, and the `.divider` styles it uses.
- **Checked.** Italian and English at 1440 px and 390 px: Sistemazioni follows the opening directly, the FAQ wave is drawn. No script errors.

### Rev 161: a minimal "Scorri" cue in place of the "Scopri il camping" pill
- **Owner's request.** In place of the "Scopri il camping" pill at the bottom of the opening, "Scorri" with a line, something more minimal.
- **Changed.**
  - `index.html`: the cue is now `<span class="cue-t">Scorri</span><span class="cue-line">` (English "Scroll" in `tools/en-testi.mjs`, replacing "Discover the campsite").
  - `site.css`: no pill, background, border or arrow. A small uppercase "Scorri" (12 px, tracking .26em, light sand) sits over a 1 × 56 px line in faint light sand. A light sand segment runs down the line every 2.4 s; the line holds still with reduced motion. The link area is about 92 × 90 px, centred at the bottom (20 px up, 14 px on the static opening).
  - The idle nudge (pulse ring) and its CSS and JS are removed, along with the unused `cue` keyframes.
- **Kept.** A click still moves the story to the next phrase and, from the last one, to Sistemazioni. Phones under 720 px still show no cue.
- **Checked.**
  - Italian and English at 1440 px (scroll opening) and 768 × 1024 (static opening): shown, centred, animated.
  - With reduced motion: still.
  - A click moves to step 2.
  - No script errors.

### Rev 162: light opening (proposal B) on Strutture and Piazzole; Strutture lists one structure per row
- **Owner's request.** After the previews (four openings for Strutture, then two ways to go on below B), the owner said "ok fai la b anche per le piazzole con un piccolo mosaico di foto a destra senza mettere nessun tag sulle foto".
- **Opening (`.page-hero.ph-light`, both pages, made by `tools/gen-pages.mjs`).**
  - Layout: the words sit on the light sand (`--canvas`) at the left, in dark brown. They are a small label, the title, the lede, "Richiedi disponibilità" and a line button ("Vedi le strutture" / "Vedi i prezzi").
  - Mosaic at the right (`.ph-mosaic`):
    - Strutture (`m3`): the glamping tall, plus the bungalow and the mobile home. Each photo links to its page and carries a tag such as "Glamping · da € 450"; the prices come from `UNITS`.
    - Piazzole (`m4`): four photos, staggered in two columns, with no tags and no links (aria-hidden). The photos are piazzole-pineta, piazzola-tenda, piazzola-camper and viale-camper.
  - The section has no `data-nav-over`, so the nav is solid from the top.
  - Phone: the mosaic goes under the words, 380 px high.
  - Labels: "Trovi tutto pronto" (Strutture, as in the preview) and "A 100 metri dal mare" (Piazzole, from the page's facts).
- **Strutture below the opening (`.hub-rows`).**
  - One row per structure, in place of the three cards: a 4:3 photo of the inside or the veranda (bungalow-veranda, glam-interno-surf, home-soggiorno), so the outside photos of the opening are not repeated.
  - Next to it: name, size and places, the three points, the "da" price and a line button ("Scopri i bungalow / il glamping / le mobile home").
  - The photos alternate left and right; on the phone they stack.
  - The unused `.hub-units` rules are removed.
- **Unchanged.** Bungalow, glamping and mobile home pages keep their photo opening.
- **English.** Seven new texts were added to `tools/en-testi.mjs`.
- **Checked.**
  - Italian and English at 1440 and 390: the opening is light and the nav solid; the mosaics load 3/3 and 4/4; Strutture has 3 tags and Piazzole none; Strutture has 3 rows with the right links; nothing is wider than the screen.
  - The other detail pages are unchanged.
  - No script errors.

### Rev 163: one button in the light openings, "Vedi dettagli"
- **Owner's request.** Leave only one button, "Vedi dettagli", in the outline style, also in Strutture. The owner chose this from three options: "Vedi dettagli" filled, outline, or "Richiedi disponibilità" alone.
- **Changed.** In the Piazzole and Strutture openings, "Richiedi disponibilità" is removed. It stays in the nav and in the action bar at the bottom. The second button becomes "Vedi dettagli" (`btn line`):
  - on Piazzole it goes to the kinds of pitch (`#tipologie`);
  - on Strutture it goes to the list (`#elenco`).
- **English.** "See details" is added; "Vedi le strutture" is no longer used, so its translation is removed.
- **Checked.** Italian and English at 1440 and 390: one button and the mosaics loaded; nothing is wider than the screen; no script errors.

### Rev 164: the light openings in the logo beige, with breadcrumbs
- **Owner's request.** The owner chose option 2 (logo beige #D7C6BB) from a preview of six backgrounds: today's sand, sand #E9E0D5, beige, cream, very light aqua, and night green. The owner also asked for breadcrumbs in place of the "Tutte le sistemazioni" button.
- **Changed.**
  - `.page-hero.ph-light` has the background `var(--beige)`. To read well on it:
    - lede #4E3E33;
    - label #5A4D44;
    - line button border at .5.
  - The nav stays light sand; the owner was offered matching it.
  - Breadcrumbs: `<nav class="crumbs" aria-label="Percorso">` with Home › Sistemazioni (`index.html#sistemazioni`) › the page (`aria-current`).
    - Style: 14 px; links underlined in #4E3E33; drawn chevrons; 44 px touch height.
    - They sit at the top of the opening, where the pill was, and they now show on the phone too.
  - The unused dark-hero `.crumbs` rules are replaced.
- **English.** "Percorso" becomes "Breadcrumb"; "Tutte le sistemazioni" is no longer used, so its translation is removed.
- **Unchanged.** Bungalow, glamping and mobile home keep their dark opening and the "Tutte le strutture" pill.
- **Checked.** Italian and English at 1440 and 390: beige ground; breadcrumbs with the right links; mosaics loaded; nothing is wider than the screen; no script errors.

### Rev 165: the light openings fade from water to sand
- **Owner's request.** The owner said the beige "recalled the sea too little". From a preview of five sea colours (very light aqua, lagoon, the logo's light turquoise, water to sand, deep sea), the owner chose option 4.
- **Changed.** `.page-hero.ph-light` now has the background `linear-gradient(180deg,#B5DEDC 0%,#D6ECEA 45%,var(--canvas) 100%)`: water at the top, fading to the light sand of the page. The opening runs into the section below with no edge.
- **Kept from rev 164.** Dark brown words, the darker lede and label, the breadcrumbs, and the light sand nav.
- **Checked.** Italian and English at 1440 and 390, local and live: mosaics loaded, breadcrumbs, nothing wider than the screen, no script errors.

### Rev 166: Strutture cards side by side again, and the gradient ends in the list
- **Owner's request.** "Nella parte delle strutture metti di nuovo le card affiancate e fai finire il gradiente anche in quella sezione".
- **Cards.** The rev 162 rows are replaced by the three cards side by side again (`.units.hub-units`, `hubCard`):
  - photos of the inside, so the outside photos of the opening are not repeated: bungalow-veranda, glam-interno-surf, home-soggiorno, with alt texts (one new, two already used on the detail pages);
  - same layout as before rev 162: 3 columns, 2 under 900 px, and a sideways carousel on the phone;
  - the `.hub-row` rules and the "Scopri i …" texts are removed.
- **Gradient (Strutture only).** The opening goes from water #B5DEDC to a paler water #D3EBE8. The list section (`.hub-list`) carries on from #D3EBE8 through #E6EEE8 to the page sand, and ends there, above the dark band. Piazzole keeps its gradient inside the opening.
- **Checked.** Italian and English at 1440, 820 and 390: 3 cards loaded (one row on desktop, two columns on tablet, carousel on phone), the two gradients meet on the same colour, nothing wider than the screen, no script errors.

### Rev 167: no prices on the Strutture opening photos
- **Owner's request.** "Togli i prezzi dalle foto nell'header".
- **Changed.** The tags on the three photos of the Strutture opening now show only the name: Glamping, Bungalow, Mobile home. The prices stay on the cards below. The three "· da €" texts are removed from `tools/en-testi.mjs`.
- **Checked.** Italian and English at 1440 and 390, local and live: 3 tags with the name only, Piazzole still without tags, nothing wider than the screen, no script errors.

### Rev 168: Bungalow opening with the three type cards straight under the title
- **Owner's request.** The bungalow detail page had to change in its opening. From four previews (A like Strutture, B like Piazzole, C three photos under the title, D one big photo and three thumbnails), the owner said "fai la c ma direttamente con le 3 card".
- **Opening (`.page-hero.ph-light.ph-top`, `typesTop` in `tools/gen-pages.mjs`).**
  - Breadcrumbs: Home › Sistemazioni › Strutture › Bungalow.
  - Title row: the label "Da 20 a 48 mq · fino a 6 posti" and the title "Bungalow" at the left, the lede at the right.
  - No buttons in the opening: "Richiedi disponibilità" stays in the nav and the action bar.
  - The nav is solid.
- **Cards.** The "Quale scegliere" cards (Monolocale, Trilocale, Trilocale Superior) follow right under the title (`.d-choose.ch-top`).
  - The section heading "Tre misure, da 2 a 6 persone" is removed; the section is labelled "Quale scegliere" for screen readers, and its English translation is removed.
  - The cards themselves are unchanged: photos, gallery, prices, floor plan and calculator links, and the phone carousel.
- **Gradient.** Water #B5DEDC to #C8E5E2 in the opening, then #C8E5E2 → #DCEBE7 → page sand behind the cards, ending under them. On the phone, the forced section padding is overridden so the cards stay close to the title.
- **Unchanged.** Glamping and mobile home keep their photo opening.
- **Checked.**
  - Italian and English at 1440, 820 and 390: the first card starts 6–8 px under the opening and is in the first screen; 3 cards; breadcrumbs; nothing wider than the screen.
  - Glamping, mobile home and Piazzole are unchanged.
  - No script errors.

### Rev 169: the same opening on Glamping and Mobile home; title and lede lower
- **Owner's request.** "fai lo stesso anche per glamping e mobile home e abbassa la scritta del titolo e descrizione destra".
- **Glamping and Mobile home.** They now have the rev 168 opening (`typesTop` in `tools/gen-pages.mjs`):
  - light water-to-sand gradient;
  - breadcrumbs Home › Sistemazioni › Strutture › page;
  - the label ("Luxury Lodge 45 mq · 4 posti" / "Premium Comfort 34 mq · 4 posti") and the title at the left, the lede at the right;
  - the card ("La sistemazione") right under the title.
- **Removed.** The section headings "Una tenda su due piani, per 4 persone" and "Due camere e due bagni, per 4 persone", the dark photo opening with "Tutte le strutture", "Richiedi disponibilità" and "Vedi i prezzi", and the English translations no longer used.
- **Title and lede lower.** The gap under the breadcrumbs grows from 46 to 96 px (44 px on the phone, `.ph-top .crumbs`), on all three pages.
- **Checked.**
  - Bungalow, Glamping and Mobile home, Italian and English, at 1440, 820 and 390: the cards start right under the opening and are in the first screen; nothing is wider than the screen.
  - Piazzole and Strutture are unchanged.
  - No script errors.

### Rev 170: Strutture opening photos without name pills
- **Owner's request.** "togli le cta da qui", about the three photos in the Strutture opening, which had the pills "Glamping", "Bungalow" and "Mobile home".
- **Change.** The three photos are now plain photos, as on Piazzole:
  - no pills and no links (`<span>` tiles; the mosaic is `aria-hidden`, images with `alt=""`);
  - the cards right below still link to each page;
  - "Vedi dettagli" stays.
- **Checked.** Italian and English at 1440 and 390: 3 photos loaded, 0 links, 0 pills, 3 cards, nothing wider than the screen, no script errors.

### Rev 171: REA and share capital in the footer
- **Owner's request.** Asked whether the company details and the privacy and cookie links of the old site's footer were on the new site. Privacy, cookies and P. IVA were already there; REA and share capital were not.
- **Change.** The footer line on every page now reads "© Camping Pionier Etrusco · P. IVA 01513620565 · REA 90814 · Capitale sociale € 25.822,84" (English: "VAT no. … · REA 90814 · Share capital € 25,822.84"). Non-breaking spaces keep each label with its number on phones.
- **Already there.** "Privacy e cookie" leads to `privacy.html`. The "Preferenze cookie" button appears only on campingpionieretrusco.it, together with the cookie banner (rev 80).
- **Checked.** Home, Bungalow and English home at 1440 and 390: nothing wider than the screen; no label split from its number.

### Rev 172: credit line in the footer
- **Owner's request.** "sotto scrivi powered by ladylana & seralfa".
- **Change.** Under the company details (© · P. IVA · REA · capital), every page now shows "Powered by ladylana & seralfa". It is the same text in English, in plain text with no link and slightly dimmer (`.foot .firma .by`, opacity .7). The two lines are wrapped in `.foot .firma`, a column.
- **Checked.** Home, Bungalow and English home at 1440 and 390: nothing wider than the screen.

### Rev 173: ready for www.campingpionieretrusco.com on Netlify
- **Owner's decision.** The new site goes on a new domain, campingpionieretrusco.com, which was free on 16 December 2026. The old WordPress site on campingpionieretrusco.it redirects there, with a rule built together in WordPress. The request form and its emails stay as they are (Google Apps Script, rev 80).
- **Real site.** `tools/publish-sito.sh`:
  - builds `dist/` for `https://www.campingpionieretrusco.com` (canonical, hreflang, og:url, sitemap, robots), adds a `netlify.toml` that publishes the files as they are, and commits it to the `produzione` branch;
  - is run only when the owner asks to publish the real site, because each Netlify deploy costs credits (about 20 deploys a month on the free plan).
- **Preview.** `tools/publish.sh` (GitHub Pages) stays the everyday preview. Its build now carries `<meta name="robots" content="noindex">` and a robots.txt without a sitemap, so only the real domain goes to search engines.
- **Cookies and Analytics.** `assets/consent.js` now also runs on campingpionieretrusco.com.
- **Redirects.** In `tools/redirects.txt` (Netlify's `_redirects`), the old WordPress paths now point at the real files (`/bungalow.html`, `/en/glamping.html` …), because Netlify serves the `.html` files. The WordPress site will send every old address to the same path on the .com, and this file then lands each one on the right page.
- **Still to do, by the owner.** Buy the .com, point the Netlify project at the `produzione` branch, add the domain in Netlify and its DNS records at the registrar, then the redirect in WordPress and Search Console.

### Rev 174
Controllo del sito su Netlify (campingpionieretrusco.netlify.app) prima di comprare il dominio: 14 pagine IT/EN, 335 risorse, 73 redirect, 404, robots e sitemap a posto. Corretto gen-en: anche srcset prende ../ (la foto di sfondo della richiesta su telefono, in inglese, dava 404).

### Rev 175
Indirizzo principale senza www, per scelta della titolare: il sito vero si costruisce su https://campingpionieretrusco.com (canonical, og:url, hreflang, sitemap, robots). Netlify manda www al dominio senza www. Il redirect da WordPress va verso https://campingpionieretrusco.com/$1.

### Rev 176
Pagina Regolamento 2027 in italiano e inglese (`regolamento.html`, `en/regolamento.html`), con il link nel footer di tutte le pagine accanto a Privacy e cookie. I testi delle due lingue stanno affiancati in `tools/regolamento.mjs`; le versioni da stampare sono in `materiali/regolamento/` e vanno aggiornate insieme. Caparra e disdette (art. 5) confermate dalla titolare, uguali per strutture e piazzole. I vecchi indirizzi `/regolamento/` e `/en/regulations/` portano alla pagina nuova. Solo anteprima GitHub: il sito vero su Netlify esce in un unico rilascio, quando lo chiede la titolare.

### Rev 177
Telefono: toccare più volte di seguito + e − nel listino (o qualsiasi altro tasto) non ingrandisce più la schermata: `touch-action: manipulation` sui comandi e su tutta la scheda del listino. Lo zoom con due dita resta attivo.

### Rev 178
"Richiedi disponibilità" (barra, card, mappa, calcolo del listino, pagine interne) porta direttamente al modulo (`#form`), non più ai recapiti sopra. "Contatti" resta su `#richiesta`, con telefono, email e indirizzo.

### Rev 179
Telefono e tablet: al posto del tasto con la scritta "Menu" c'è l'icona con le tre linee (area da toccare 44×44), che diventa una X a menu aperto. Il nome "Menu" resta per i lettori di schermo.

### Rev 180
Telefono: "Richiedi disponibilità" compare una sola volta per schermata. Tolto dalla barra in alto (resta nelle pagine senza barra in basso: Privacy e Regolamento); la barra in basso si nasconde quando la pagina mostra già il suo tasto (chiusura, scheda della mappa, risultato del listino). Nelle pagine interne la barra in basso c'è da subito. Computer invariato.

### Rev 181
Telefono: i due "Richiedi disponibilità" non stanno insieme nemmeno per un attimo. Prima, passando in fretta sul riquadro finale, la barra in basso impiegava mezzo secondo a uscire (circa 0,15 s con due tasti). Ora esce 200px prima e in 0,12 s; quando il listino mostra il prezzo sparisce subito. Misurato con scorrimenti a 800 e 2500 px/s: 0 ms insieme.

### Rev 182
Foto aperte: sotto non c'è più la descrizione, resta solo il contatore "1 di N" (la descrizione rimane nel testo alternativo, per i lettori di schermo). I video di "Il camping, dal vivo." e quelli nelle gallerie delle pagine interne si aprono in grande al clic, nella stessa finestra delle foto: su telefono a tutto schermo, muti e in ciclo come nelle schede, con frecce, dito e tastiera per passare da uno all'altro; un tocco sul video aperto lo mette in pausa. Mentre un video è aperto le schede dietro si fermano. Corretto anche lo scorrimento col dito tra le foto aperte, che sui telefoni non cambiava foto (`touch-action`), e "Chiudi" resta sempre sullo schermo, anche con il telefono in orizzontale.

### Rev 183
iPhone: le card si aprono al primo tocco. Dopo averla fatta scorrere, una fila di card continuava a muoversi da sola per 1,3-2,5 secondi e un tocco in quel tempo la fermava soltanto: serviva il secondo. Ora la fila si ferma sulla sua card in circa 0,3 s (`settle` in `site.js`, solo per il motore di iPhone e iPad) e il tocco apre subito; se la fila viene presa a metà, si ferma sulla card toccata. Vale per video, servizi, strutture, piazzole, escursioni e foto storiche. Le frecce laterali si fermano esatte sulla card anche nella fila dei video.

Mappa a schermo intero: un dito che trema fino a 14px conta come tocco (prima 6), e un'icona mostra il suo nome con lo stesso tocco che ingrandisce.

Pagina Piazzole: nella card "Area camper stop" la foto dei camper in fila è sostituita da `camper-stop-pineta.jpg` (il vecchio file resta nel progetto, non più usato). Le due card hanno la stessa altezza, con le righe del prezzo allineate, su telefono e computer. Glamping: tolta la frase "Il camping in tenda, ma comodo.", anche in inglese.

### Rev 184
Regolamento, art. 4: la cassa di pomeriggio è aperta dalle 16:00 alle 20:00 (prima 20:30), per scelta della titolare; mattina invariata, 8:30-13:00. Cambiato in italiano e inglese: pagine del sito, PDF e Word in `materiali/regolamento/`. Il listino `assets/tariffe-2027.pdf` riporta ancora 20:30 in quattro punti, uno per pagina: da correggere se la titolare conferma.

### Rev 185
Home, "Scegli il tuo modo di fare camping": prima la card Strutture, poi Piazzole, in italiano e inglese. Su computer Strutture sta a sinistra (resta la più larga) e apre le tre scelte verso destra, Piazzole sta a destra e apre verso sinistra; su telefono e tablet Strutture è sopra. L'ordine nel menu non cambia.

Telefono e tablet: aprendo una card mentre l'altra, sopra, si chiude, quella toccata resta ferma sotto il dito (prima saltava in alto e la foto finiva sotto la barra). Poi la pagina scorre finché le scelte aperte si vedono tra la barra in alto e quella in basso; se sono più alte dello schermo, si parte dall'inizio.

### Rev 186
Modulo di richiesta: su iPhone, iPad e Safari per Mac la data scelta in Arrivo e Partenza stava contro il bordo alto della casella; ora è al centro come negli altri campi (spazio sopra e sotto 18 e 20px, prima 5 e 33). La regola vale solo per Safari: in Chrome per computer sposterebbe l'icona del calendario accanto alla data. Su Android e su computer la data era già al centro. L'invio del modulo non cambia.

Calcolo del prezzo: negli stessi browser il menu "Sistemazione" era alto 30px (26 su Mac) invece di 54; ora ha la stessa altezza ovunque.

### Rev 187
Telefono: tolta la barra fissa in basso ("Chiama" o "Prezzi", più "Richiedi disponibilità") da tutte le pagine, in italiano e inglese, anche con il telefono di lato. "Richiedi disponibilità" resta dentro le pagine: apertura della home, scheda della mappa, risultato del calcolo, chiusura delle pagine delle sistemazioni; mai due volte nella stessa schermata. La barra in alto non lo riprende (solo Privacy e Regolamento, che non hanno un tasto loro, lo tengono lì). Il piè di pagina perde lo spazio vuoto che serviva alla barra.

Computer e tablet invariati: nelle pagine delle sistemazioni la barra c'è ancora e compare dopo il primo scorrimento.

### Rev 188
Listino `assets/tariffe-2027.pdf`: la cassa di pomeriggio chiude alle 20:00 (prima 20:30) su tutte e quattro le pagine, come nel regolamento, per scelta del campeggio. Cambiate solo quelle quattro righe, dentro il PDF: prezzi, stagioni, impaginazione e nome del file sono gli stessi. Se arriva un nuovo PDF fatto da Excel, controllare questo orario: il file Excel di partenza potrebbe avere ancora 20:30. L'intestazione del listino riporta ancora il vecchio indirizzo www.campingpionieretrusco.it.

### Rev 189
Quattro modifiche approvate dal campeggio.

1. **Date del modulo su Android.** Le caselle Arrivo e Partenza vuote mostrano la stessa icona del calendario di iPhone. L'icona sta una volta sola in `--cal` (`site.css`). Sui computer touch, dove Chrome ha già la sua, quella del browser diventa invisibile e sta sopra la nostra, così il tocco apre ancora il calendario. Computer con il mouse: niente di cambiato.
2. **Menu.** Strutture viene prima di Piazzole, come nelle card della home: barra in alto e menu con le tre linee, tutte le pagine, italiano e inglese. Il piè di pagina è rimasto com'era.
3. **"Richiedi disponibilità" nel menu del telefono** (`.menu-ask`). Sta in fondo e resta sempre in vista; se lo schermo è basso scorrono le voci. Il menu aperto riempie lo schermo, così sotto non si vede un secondo tasto. Sotto i 740px di altezza le voci sono più vicine (48px invece di 58) e si vedono tutte e dieci. Privacy e Regolamento hanno già il tasto nella barra in alto e nel menu non lo ripetono. Tablet e computer: niente di cambiato.
4. **Listino PDF.** L'intestazione delle quattro pagine riporta campingpionieretrusco.com al posto di www.campingpionieretrusco.it. Il file Excel di partenza potrebbe avere ancora il vecchio indirizzo e le 20:30: controllare tutti e due se arriva un PDF nuovo.

### Rev 190
Telefono, prima visita: finché non si rispondeva ai cookie, il riquadro in basso copriva il tasto "Richiedi disponibilità" del menu aperto (rev 189) e le ultime voci. Ora, mentre il menu è aperto, il riquadro si fa da parte (`body:has(.menu.open) .cookie-box`) e torna appena il menu si chiude; la scelta non viene saltata. Computer e tablet: niente di cambiato.

Il riquadro compare solo sul dominio vero. Per provarlo in locale: Chrome con `--host-resolver-rules=MAP campingpionieretrusco.com 127.0.0.1` e l'indirizzo http://campingpionieretrusco.com:PORTA/.

Pubblicazioni sul sito vero del 30 dicembre 2026: rev 187 e rev 189 (main@393605c). La rev 190 è solo nell'anteprima.

### Rev 191
Due testi cambiati su richiesta del campeggio, 1° gennaio 2027, italiano e inglese.

- **Strutture, "Come si prenota":** nei periodi di alta e media stagione con formula settimanale, nei periodi di bassa e bassissima stagione anche per periodi brevi. Prima: in estate a settimane; su richiesta, periodi brevi dal 4 aprile al 14 giugno e dal 1° settembre.
- **Piazzole, "Incluso nel prezzo":** "Animazione" diventa "Animazione mini club nel periodo in cui è prevista".

**Da decidere.** Il listino PDF, il calcolatore, le domande frequenti e le pagine delle singole strutture usano ancora le date (periodi brevi fino al 14 giugno e dal 1° settembre). La bassa stagione del listino è un po' più lunga: fino al 19 giugno e dal 28 agosto per i bungalow, fino al 20 giugno e dal 29 agosto per le mobile home, dal 29 agosto per i glamping. In quei giorni il calcolatore fa scegliere solo settimane intere. Domanda fatta al campeggio, in attesa di risposta.

Solo anteprima: sul sito vero c'è la rev 189.

### Rev 192
La regola delle stagioni vale ovunque, per scelta del campeggio (chiude il punto aperto della rev 191): alta e media stagione a settimane, bassa e bassissima anche per periodi brevi. Le date fisse (4 aprile, 14 giugno, 1° settembre) non ci sono più.

- **Calcolatore** (`calc.js`): il periodo a sole settimane si ricava dalle fasce di ogni struttura (`peakOf`, dalla prima alla fine dell'ultima fascia media o alta). Nel 2027: bungalow 19 giugno - 28 agosto, mobile home 20 giugno - 29 agosto, glamping 13 giugno - 29 agosto. Cambiando le fasce per il nuovo anno si aggiorna da solo, testi compresi.
- **Testi:** nota "Periodi brevi" e domanda "Si può restare meno di una settimana?" nella home; "Da sapere" nelle pagine di bungalow, glamping e mobile home.
- **Listino PDF:** la frase sui periodi brevi nelle due pagine delle strutture. Cambiate solo quelle due righe. Il file Excel di partenza ha ancora la frase vecchia.
- **Home, prezzi delle piazzole:** "animazione mini club nel periodo in cui è prevista", come nella pagina Piazzole.

Pubblicate sul sito vero il 1° gennaio 2027, in un solo rilascio, le rev 190, 191 e 192 (main@df4008a).
