# Project memory

## Product intent & audience

- Website voor autodetailingstudio in **Monster (Westland, Zuid-Holland)**; volledig losgekoppeld van de oude loodgieterscontext (ABC Loodgieter).
- Doelgroep: particulieren (en deels verzamelaars/vloot) die lakverzorging, lakcorrectie en coating zoeken; leads via aanvraagformulier (`/#lead-form`) met webhook + WhatsApp-bevestiging.
- **Definitieve dienstenlijst vastgesteld (20 diensten, 5 categorieën):** Exterieur Detailing & Lakverzorging (decontaminatie/kleien, velgen/wielkasten/remklauwen, cabriodak, motorruimte); Lakcorrectie & Polijsten (1-staps, meerstaps, spot repair, koplampen); Coatings & Lakbescherming (keramisch/glascoating lak, velg- & remklauwcoating, glascoating ruiten, coating-onderhoud); Interieur (dieptereiniging, bekleding/tapijt, leder); Specifiek & Aanvullend (verkoopklaar, afleveringspakket nieuwe auto, detailing op locatie/mobiel, oldtimer & sportwagen, exclusief wagenparkbeheer).
- **Definitieve pakketten (5):**
  - 01 Refresh — vanaf €300 — 1 dag — 1-staps polijsten, interieur, 2 mnd bescherming
  - 02 Enhance — vanaf €425 — 1,5 dag — meerstaps polijsten, interieur, 6 mnd bescherming
  - 03 Refine — €550 — 2 dagen — meerstaps polijsten, diepgaande interieurreiniging, 6 mnd bescherming
  - 04 Keramische Coating — prijs op aanvraag — SiO₂-coating lak, velgen & glas
  - 05 Signature Detail — prijs op aanvraag na inspectie — maximale correctie + coating lak, ruiten, velgen (uitgelicht, "Meest gekozen")
- Vervallen diensten (wasbeurt, PPF, ozon, hondenhaar, stickers e.d.) verdwijnen uit data, menu, footer en formulier; pagina's generen dan niet meer. Homepage-specialisatiekaarten die ernaar verwezen worden vervangen.

## Brand personality & voice

- Donkere editorial stijl: serif-italic koppen, goudaccenten, 0px-hoeken, zwevende labels, numbered kickers ("02 / BEHANDELPAKKETTEN").
- Premium zakelijke toon; vanaf-prijzen met disclaimer (incl. btw, eindprijs na lakdiktemeting/intake). Deze stijl is leidraad voor **alle** subpagina's (V17 lead-gen architectuur, homepage-look behouden).

## Visual design & UX direction

- Homepage-volgorde: Hero → USP → Pakketten (`#pakketten`) → Specialisaties (`#specialisaties`) → Behandelingen-index → Studio & Regio → Portfolio.
- Pakketkaarten: 5 naast elkaar (desktop), groot nummer, SEO-subtitel, gouden prijsregel, checkmark-features, gouden knop naar `#lead-form`; Signature Detail donkerder vlak + gouden rand + badge.
- Subpagina's (diensten, locaties, blog, contact, over ons, review, privacy, voorwaarden) worden geherstyle naar donkere kaarten (`#393b39`-randen), gouden checkmark-blokjes, donkere FAQ-details, breadcrumbs met kicker; leadform-sidebar behouden.
- Content-engine per pagina: `src/lib/serviceContent.ts` (20) en `src/lib/locationContent.ts` (15) met unieke SEO-titel (45–58), meta-desc (135–155), keywords, voordelen, unieke secties en 3–5 FAQ's per pagina; geen template-duplicatie.

## Decisions, constraints & rationale

- Stack: Astro v5 + Tailwind v4, volledig statisch, geen database; Lucide-iconen; `@/`-alias en beperkte packages volgens `.bolt/prompt`.
- Prijzen en duur per pakket zijn door gebruiker definitief bevestigd (nieuwe bedragen vervangen eerdere voorstellen).
- Kicker-nummering van secties doornummeren voor consistentie; header/footer-quicklinks bevatten "Pakketten" → `/#pakketten`.
- Verificatie via productiebuild; resterende routes (±minder dan 55) moeten foutloos genereren.

## Open questions & assumptions

- Blog: mogen de drie oude loodgietersartikelen volledig vervangen worden door nieuwe detailing-artikelen (incl. nieuwe afbeeldingen)? (aan gebruiker gesteld)
- Pakketvolgorde bevestigd in plan: 04 Keramische Coating, 05 Signature Detail als afsluitend hoogtepunt met "Meest gekozen" — wacht op bevestiging.
- Oude contactgegevens/kaart (uit loodgieterstijd) mogelijk verouderd; controleren.
- Garantietermijn keramische coating en exacte featurelijsten per dienstpagina nog te bevestigen.