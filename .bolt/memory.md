# Project memory

## Product intent & audience

- Website voor een autodetailing-/car detailing studio in **Monster (Westland, Zuid-Holland)**; vroeger geprojecteerd als loodgieterssite (ABC Loodgieter) maar huidige code en secties zijn detailing-georiënteerd (pakketten, lakcorrectie, keramische coating, studio & regio Westland).
- Doelgroep: particulieren die lakverzorging, polijsten en keramische coating zoeken; leads via aanvraagformulier (`/#lead-form`).
- Kernaanbod in 5 uitgelichte behandel­pakketten (gevraagd door gebruiker): **01 Refresh, 02 Enhance, 03 Refine, 04 Signature Detail, 05 Keramische Coating** — elk met SEO-subtitel, "vanaf"-prijs en features in `src/lib/data.ts`.

## Brand personality & voice

- Donkere editorial stijl: serif-italic koppen, goudkleurige accenten, strakke 0px-hoeken, zwevende labels, numbered kickers ("02 / BEHANDELPAKKETTEN").
- Premium maar zakelijk toon; "vanaf"-prijzen met disclaimer (incl. btw, eindprijs na lakdiktemeting/intake).

## Visual design & UX direction

- Homepage-sectievolgorde (na laatste wijziging): Hero → USP → **Pakketten (`#pakketten`)** → Specialisaties (`#specialisaties`, doornummerd 03) → Behandelingen-index (04) → Studio & Regio (05) → Portfolio (06).
- Pakketten-sectie: 5 kaarten (desktop naast elkaar, mobiel gestapeld), groot nummer, naam, SEO-subtitel, gouden prijsregel, 4–6 checkmark-features, gouden knop "VRAAG OFFERTE ↗" naar `#lead-form`; Signature Detail uitgelicht (donkerder vlak, gouden rand, badge "MEEST GEKOZEN").
- Header- en footer-snelle links bevatten "Pakketten" → `/#pakketten`.
- Bestaande patronen: `packages`-data centraal in `src/lib/data.ts`; knoppen/formulieren hergebruiken bestaande webhook-pipeline.

## Decisions, constraints & rationale

- Stack: **Astro v5 + Tailwind v4**, volledig statisch, geen database; Lucide-iconen; `@/`-alias per `.bolt/prompt` (niet herhaald hier).
- Voorgestelde pakketprijzen (gebruiker moet bevestigen): Refresh €129, Enhance €279, Refine €449, Signature Detail €795 (vlaggenschip), Keramische Coating €595. Features logisch oplopend: Refresh = wasbeurt + wax-sealant; Enhance = + decontaminatie, 1-staps polijsten, interieur; Refine = meerstaps lakcorrectie met lakdiktemeting; Signature Detail = volledige correctie + coating lak/velgen/glas + leder; Keramische Coating = SiO₂-coating met voorbereidende polish en garantie (2–5 jr).
- SEO-subtitels per pakket met lokale keywords (Monster, Westland, Zuid-Holland) in titels; kicker-nummering van volgende secties doornummeren voor consistentie.
- Verificatie door productiebuild; alle pagina's (±55) moeten blijven genereren.

## Open questions & assumptions

- Zijn de voorgestelde vanaf-prijzen correct of heeft de gebruiker eigen bedragen?
- Krijgen pakketten eigen servicepagina's/ankers, of blijft het een homepage-sectie?
- Eerdere loodgieters-context (contactgegevens, plaatsen, kaart) is mogelijk verouderd; bevestigen of het project definitief detailing is.
- Garantietermijn keramische coating en exacte feature-lijsten per pakket nog te bevestigen.