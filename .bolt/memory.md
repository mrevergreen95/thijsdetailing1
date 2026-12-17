# Project memory

## Product intent & audience

- Website voor autodetailingstudio in **Monster (Westland, Zuid-Holland)**; volledig losgekoppeld van de oude loodgieterscontext (ABC Loodgieter).
- Doelgroep: particulieren (en deels verzamelaars/vloot) die lakverzorging, lakcorrectie en coating zoeken; leads via aanvraagformulier (`/#lead-form`) met webhook + WhatsApp-bevestiging.
- **Definitieve dienstenlijst (20 diensten, 5 categorieën):** Exterieur Detailing & Lakverzorging (decontaminatie/kleien, velgen/wielkasten/remklauwen, cabriodak, motorruimte); Lakcorrectie & Polijsten (1-staps, meerstaps, spot repair, koplampen); Coatings & Lakbescherming (keramisch/glascoating lak, velg- & remklauwcoating, glascoating ruiten, coating-onderhoud); Interieur (dieptereiniging, bekleding/tapijt, leder); Specifiek & Aanvullend (verkoopklaar, afleveringspakket nieuwe auto, detailing op locatie/mobiel, oldtimer & sportwagen, exclusief wagenparkbeheer).
- **Definitieve pakketten (5):**
  - 01 Refresh — vanaf €300 — 1 dag — 1-staps polijsten, interieur, 2 mnd bescherming
  - 02 Enhance — vanaf €425 — 1,5 dag — meerstaps polijsten, interieur, 6 mnd bescherming
  - 03 Refine — €550 — 2 dagen — meerstaps polijsten, diepgaande interieurreiniging, 6 mnd bescherming
  - 04 Keramische Coating — prijs op aanvraag — SiO₂-coating lak, velgen & glas
  - 05 Signature Detail — prijs op aanvraag na inspectie — maximale correctie + coating lak, ruiten, velgen (uitgelicht, "Meest gekozen")
- Vervallen diensten (wasbeurt, PPF, ozon, hondenhaar, stickers e.d.) verdwijnen uit data, menu, footer en formulier.

## Brand personality & voice

- Donkere editorial stijl: serif-italic koppen, goudaccenten, 0px-hoeken, zwevende labels. Premium zakelijke toon; vanaf-prijzen met disclaimer (incl. btw, eindprijs na lakdiktemeting/intake). Stijl is leidraad voor **alle** subpagina's.
- **Geen kickernummering meer:** gebruiker wil geen "01 /"-stijl nummers op homepage-secties of specialisatiekaarten — koppen staan gewoon als label ("BEHANDELPAKKETTEN", "ONZE FILOSOFIE" enz.).

## Visual design & UX direction

- Homepage-volgorde: Hero → USP → Pakketten (`#pakketten`) → Specialisaties (`#specialisaties`) → Behandelingen-index → Studio & Regio → Portfolio.
- **Header-menu definitief (desktop + mobiel):** Home · Behandelingen · Pakketten · Gallery · Werkgebied · Over ons · Blog · Contact. "Specialisaties" en "Projecten" zijn vervangen door "Gallery" (portfolio-sectie) en "Over ons".
- Pakketkaarten: 5 naast elkaar (desktop), groot nummer, SEO-subtitel, gouden prijsregel, checkmark-features, gouden knop naar `#lead-form`; Signature Detail donkerder vlak + gouden rand + badge.
- Subpagina's gestyled als donkere kaarten (`#393b39`-randen), gouden checkmark-blokjes, donkere FAQ-details, breadcrumbs; leadform-sidebar behouden.
- Specialisatiekaart "Complete interieur dieptereiniging" gebruikt nieuwe foto (schone lederen sportstoelen + middenconsole, studielicht), passend bij de donkere stijl.
- **Footer:** openingstijden als rustige lijst (dag links, tijden rechts in goud), geen omkaderd doosje; Studio-links eronder.
- Content-engine per pagina: `src/lib/serviceContent.ts` (20) en `src/lib/locationContent.ts` (15) met unieke SEO-titel (45–58), meta-desc (135–155), keywords, voordelen, unieke secties en 3–5 FAQ's per pagina.
- Interne linkarchitectuur: alle kaarten, menu- en footerlinks wijzen naar echte pagina's (`/diensten/[slug]`, `/locaties/[slug]`); alleen conversie-CTA's mogen naar `/#lead-form`.

## Decisions, constraints & rationale

- Stack: Astro v5 + Tailwind v4, volledig statisch, geen database; Lucide-iconen; `@/`-alias en beperkte packages volgens `.bolt/prompt`.
- Prijzen en duur per pakket zijn door gebruiker definitief bevestigd.
- **Les uit linkbug:** bij het aanpassen van Header/Footer/homepage-kaarten geen loop-variabelen (bijv. `l.slug`, `loc`) buiten hun eigen `.map`/lus gebruiken — heeft eerder build-fouten veroorzaakt. Verificatie via productiebuild (45 pagina's); eerder gecontereerd op 86 echte dienstlinks en 76 locatielinks op de homepage.

## Open questions & assumptions

- Blog: mogen de drie oude loodgietersartikelen vervangen worden door nieuwe detailing-artikelen (incl. nieuwe afbeeldingen)? (aan gebruiker gesteld)
- Oude contactgegevens/kaart (uit loodgieterstijd) mogelijk verouderd; controleren.
- Garantietermijn keramische coating en exacte featurelijsten per dienstpagina nog te bevestigen.