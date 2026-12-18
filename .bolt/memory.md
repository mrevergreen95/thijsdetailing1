# Project memory

## Product intent & audience

- Website voor autodetailingstudio in **Monster (Westland, Zuid-Holland)**; volledig losgekoppeld van de oude loodgieterscontext (ABC Loodgieter).
- Doelgroep: particulieren (en deels verzamelaars/vloot) die lakverzorging, lakcorrectie en coating zoeken; leads via aanvraagformulier (`/#lead-form`) met webhook + WhatsApp-bevestiging.
- **Definitieve dienstenlijst (20 diensten, 5 categorieën):** Exterieur Detailing & Lakverzorging (decontaminatie/kleien, velgen/wielkasten/remklauwen, cabriodak, motorruimte); Lakcorrectie & Polijsten (1-staps, meerstaps, spot repair, koplampen); Coatings & Lakbescherming (keramisch/glascoating lak, velg- & remklauwcoating, glascoating ruiten, coating-onderhoud); Interieur (dieptereiniging, bekleding/tapijt, leder); Specifiek & Aanvullend (verkoopklaar, afleveringspakket nieuwe auto, detailing op locatie/mobiel, oldtimer & sportwagen, exclusief wagenparkbeheer).
- **Definitieve pakketten (5):** 01 Refresh (v.a. €300, 1 dag, 1-staps polijsten, interieur, 2 mnd bescherming); 02 Enhance (v.a. €425, 1,5 dag, meerstaps polijsten, interieur, 6 mnd); 03 Refine (€550, 2 dagen, meerstaps polijsten, diepgaande interieurreiniging, 6 mnd); 04 Keramische Coating (op aanvraag, SiO₂ lak/velgen/glas); 05 Signature Detail (op aanvraag na inspectie, maximale correctie + coating, uitgelicht als "Meest gekozen").
- Vervallen diensten (wasbeurt, PPF, ozon, hondenhaar, stickers e.d.) verdwijnen uit data, menu, footer en formulier.

## Brand personality & voice

- Donkere editorial stijl: serif-italic koppen, goudaccenten, 0px-hoeken, zwevende labels. Premium zakelijke toon; vanaf-prijzen met disclaimer (incl. btw, eindprijs na lakdiktemeting/intake). Stijl is leidraad voor **alle** subpagina's.
- **Geen kickernummering:** geen "01 /"-stijl nummers op homepage-secties of specialisatiekaarten — koppen als label ("BEHANDELPAKKETTEN", "ONZE FILOSOFIE").

## Visual design & UX direction

- Homepage-volgorde: Hero → USP → Pakketten (`#pakketten`) → Specialisaties (`#specialisaties`) → Behandelingen-index → Studio & Regio → Portfolio.
- **Header-menu definitief (desktop + mobiel):** Home · Behandelingen · Pakketten · Gallery · Werkgebied · Over ons · Blog · Contact. "Gallery" verwijst naar de echte `/gallery`-pagina.
- **Geen telefoon-/belknop op mobiel:** expliciete gebruikerswens — belknop volledig verwijderd uit mobiele header en uitgeklapte mobiele menu (op mobiel schermen forceer verborgen); alleen op desktop zichtbaar.
- **Galerij:** homepage-galerij en `/gallery`-pagina delen dezelfde 13 foto's (centrale galerijdata). WebP-geoptimaliseerd, responsieve grid met eigen verhoudingen per foto, in kaarten netjes uitgesneden. `IMG_4818.jpeg` en `IMG_1474.jpg` waren niet beschikbaar — alsnog toevoegen zodra wel beschikbaar.
- Pakketkaarten: 5 naast elkaar (desktop), groot nummer, SEO-subtitel, gouden prijsregel, checkmark-features, gouden knop naar `#lead-form`; Signature Detail donkerder vlak + gouden rand + badge.
- Subpagina's gestyled als donkere kaarten (`#393b39`-randen), gouden checkmark-blokjes, donkere FAQ-details, breadcrumbs; leadform-sidebar behouden.
- Specialisatiekaart "Complete interieur dieptereiniging" gebruikt foto van schone lederen sportstoelen + middenconsole (studielicht).
- **Footer:** openingstijden als rustige lijst (dag links, tijden rechts in goud), geen omkaderd doosje; Studio-links eronder.
- Content-engine per pagina: `src/lib/serviceContent.ts` (20) en `src/lib/locationContent.ts` (15) met unieke SEO-titel (45–58), meta-desc (135–155), keywords, voordelen, unieke secties en 3–5 FAQ's per pagina.
- Interne linkarchitectuur: alle kaarten, menu- en footerlinks wijzen naar echte pagina's (`/diensten/[slug]`, `/locaties/[slug]`); alleen conversie-CTA's mogen naar `/#lead-form`.

## Decisions, constraints & rationale

- Stack: Astro v5 + Tailwind v4, volledig statisch, geen database; Lucide-iconen; `@/`-alias en beperkte packages volgens `.bolt/prompt`.
- Prijzen en duur per pakket zijn door gebruiker definitief bevestigd.
- **Les uit linkbug:** bij het aanpassen van Header/Footer/homepage-kaarten geen loop-variabelen buiten hun eigen `.map`/lus gebruiken — eerder build-fouten veroorzaakt. Verificatie via productiebuild (nu 46 pagina's, incl. `/gallery`).
- Nieuwe galerijfoto's centraal beheren (één databron) zodat homepage- en paginagalerij synchroon blijven; uploads altijd optimaliseren naar WebP vóór gebruik.

## Open questions & assumptions

- Blog: mogen de drie oude loodgietersartikelen vervangen worden door nieuwe detailing-artikelen (incl. nieuwe afbeeldingen)? (aan gebruiker gesteld)
- Ontbrekende galerij-uploads `IMG_4818.jpeg` en `IMG_1474.jpg` alsnog toevoegen wanneer beschikbaar.
- Oude contactgegevens/kaart (uit loodgieterstijd) mogelijk verouderd; controleren.
- Garantietermijn keramische coating en exacte featurelijsten per dienstpagina nog te bevestigen.