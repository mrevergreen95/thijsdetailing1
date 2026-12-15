export const company = {
  name: 'Thijs Detailing',
  clientId: 'thijsdetailing',
  domain: 'https://thijsdetailing.nl',
  skin: 1 as const,
  mapSide: 'left' as const,
  phone: '+31 6 38 45 03 12',
  phoneLink: 'tel:+31638450312',
  whatsapp: 'https://wa.me/31638450312',
  email: 'info@thijsdetailing.nl',
  leadEmail: 'info@thijsdetailing.nl',
  telegramChatId: '',
  reviewUrl: 'https://thijsdetailing.nl/review',
  portalUrl: 'https://thijsdetailing.leadswebdashagency.nl/api/leads',
  webhook: 'https://webdash-lead-router.little-king-94cc.workers.dev',
  address: 'Havenstraat 52D',
  postalCode: '2681 LC',
  city: 'Monster',
  region: 'Zuid-Holland',
  geo: { lat: 52.0264, lng: 4.1736 },
  kvk: '',
  openingHours: [
    { day: 'Maandag', hours: '08:30 - 18:00 (Op afspraak)' },
    { day: 'Dinsdag', hours: '08:30 - 18:00 (Op afspraak)' },
    { day: 'Woensdag', hours: '08:30 - 18:00 (Op afspraak)' },
    { day: 'Donderdag', hours: '08:30 - 18:00 (Op afspraak)' },
    { day: 'Vrijdag', hours: '08:30 - 18:00 (Op afspraak)' },
    { day: 'Zaterdag', hours: '09:00 - 17:00 (Op afspraak)' },
    { day: 'Zondag', hours: 'Gesloten' },
  ],
  defaultKeywords:
    'car detailing Monster, auto detailing Westland, lakcorrectie Monster, keramische coating Zuid-Holland, auto polijsten Monster, interieur dieptereiniging auto, Thijs Detailing',
};

export interface Service {
  slug: string;
  name: string;
  icon: string;
  category?: string;
  shortDesc?: string;
}

export const serviceCategories = [
  { slug: 'exterieur-detailing', name: 'Exterieur Detailing & Lakverzorging', icon: 'droplet' },
  { slug: 'lakcorrectie-polijsten', name: 'Lakcorrectie & Polijsten', icon: 'sparkles' },
  { slug: 'coatings-lakbescherming', name: 'Coatings & Lakbescherming', icon: 'shield' },
  { slug: 'interieur-detailing', name: 'Interieur Detailing & Dieptereiniging', icon: 'layers' },
  { slug: 'specifieke-diensten', name: 'Specifieke & Aanvullende Diensten', icon: 'car' },
];

export const services: Service[] = [
  // Exterieur Detailing & Lakverzorging
  { slug: 'handmatige-krasvrije-wasbeurt', name: 'Handmatige krasvrije wasbeurt (2-emmer methode / snow foam)', icon: 'droplet', category: 'exterieur-detailing', shortDesc: 'pH-neutrale voorwas en veilige handwas tot in elke sponning.' },
  { slug: 'lak-decontaminatie-kleien', name: 'Lak decontaminatie (vliegroest, teer en hars verwijderen & kleien)', icon: 'layers', category: 'exterieur-detailing', shortDesc: 'Dieptereiniging van het lakoppervlak voor spiegelgladde lak.' },
  { slug: 'velgen-wielkasten-remklauwen', name: 'Velgen, wielkasten en remklauwen dieptereiniging', icon: 'circleDot', category: 'exterieur-detailing', shortDesc: 'Grondige verwijdering van ingebrande remstof en straatvuil.' },
  { slug: 'kunststof-rubbers-trims-voeden', name: 'Kunststof delen, rubbers en trims reinigen en voeden', icon: 'sun', category: 'exterieur-detailing', shortDesc: 'Herstel van diepe satijnzwarte kleur en soepele afdichtingen.' },
  { slug: 'cabriodak-reinigen-impregneren', name: 'Cabriodak reinigen en impregneren', icon: 'wind', category: 'exterieur-detailing', shortDesc: 'Dieptereiniging van stoffen kappen met water- en vuilafstotende verzegeling.' },
  { slug: 'motorruimte-reinigen-beschermen', name: 'Motorruimte reinigen en beschermen', icon: 'gauge', category: 'exterieur-detailing', shortDesc: 'Veilige ontvetting en verzorgde dressing van alle kunststof en metalen delen.' },
  // Lakcorrectie & Polijsten
  { slug: '1-staps-polijsten', name: '1-staps polijsten (glansherstel en lichte swirls verwijderen)', icon: 'sparkles', category: 'lakcorrectie-polijsten', shortDesc: 'Direct zichtbare glansverdieping en verfijning van lichte waskrassen.' },
  { slug: 'meerstaps-lakcorrectie', name: 'Meerstaps lakcorrectie (diepe krassen, hologrammen en lakdefecten verwijderen)', icon: 'sparkles', category: 'lakcorrectie-polijsten', shortDesc: 'Maximale correctie en spiegelheldere kleurdiepte onder studio-inspectielicht.' },
  { slug: 'spot-repair-krasverwijdering', name: 'Spot repair / plaatselijke krasverwijdering', icon: 'target', category: 'lakcorrectie-polijsten', shortDesc: 'Gerichte lakcorrectie van lokale parkeerschades en diepere krassen.' },
  { slug: 'sinaasappelhuid-wetsanding', name: 'Sinaasappelhuid (orange peel) verminderen / wetsanding', icon: 'droplet', category: 'lakcorrectie-polijsten', shortDesc: 'Precisie-schuurwerk voor een glasvlakke concoursspiegeling.' },
  { slug: 'koplampen-polijsten-verzegelen', name: 'Koplampen polijsten, herstellen en verzegelen', icon: 'sun', category: 'lakcorrectie-polijsten', shortDesc: 'Herstel van doffe of vergeelde lenzen inclusief duurzame UV-coating.' },
  // Coatings & Lakbescherming
  { slug: 'keramische-coating-lak', name: 'Keramische coating / glascoating aanbrengen (lak)', icon: 'shield', category: 'coatings-lakbescherming', shortDesc: 'Keiharde SiO₂-lakverzegeling met extreme hydrofobe glans en jarenlange bescherming.' },
  { slug: 'velgencoating-remklauwcoating', name: 'Velgencoating en remklauwcoating', icon: 'circleDot', category: 'coatings-lakbescherming', shortDesc: 'Hittebestendige keramische bescherming tegen remstof en pekel.' },
  { slug: 'glascoating-ruiten', name: 'Glascoating op ruiten (waterafstotend)', icon: 'droplet', category: 'coatings-lakbescherming', shortDesc: 'Hydrofobe ruitenverzegeling voor optimaal zicht tijdens regenritten.' },
  { slug: 'wax-sealant-lakverzegeling', name: 'Wax, sealant en lakverzegeling aanbrengen', icon: 'sparkles', category: 'coatings-lakbescherming', shortDesc: 'Warme carnaubaglans of hoogwaardige polymeer-lakbescherming.' },
  { slug: 'ppf-steenslagfolie', name: 'PPF (Paint Protection Film / steenslagfolie) aanbrengen', icon: 'layers', category: 'coatings-lakbescherming', shortDesc: 'Zelfherstellende transparante beschermfolie tegen steenslag en krassen.' },
  { slug: 'coating-onderhoudsbeurt', name: 'Coating onderhoudsbeurt', icon: 'refresh', category: 'coatings-lakbescherming', shortDesc: 'Periodieke decontaminatie en booster-behandeling voor maximale standtijd.' },
  // Interieur Detailing & Dieptereiniging
  { slug: 'complete-interieur-dieptereiniging', name: 'Complete interieur dieptereiniging (stofzuigen, stomen, kieren en ventilatieroosters)', icon: 'layers', category: 'interieur-detailing', shortDesc: 'Totale vernieuwing van cockpit, consoles, roosters en bekleding.' },
  { slug: 'stoelbekleding-tapijt-extractie', name: 'Stoelbekleding, tapijt en vloermatten reinigen (extractie / shampoo)', icon: 'wind', category: 'interieur-detailing', shortDesc: 'Diepe sproei-extractie tegen vlekken en ingetrokken vervuiling.' },
  { slug: 'lederen-bekleding-leercoating', name: 'Lederen bekleding reinigen, voeden en beschermen (leercoating)', icon: 'award', category: 'interieur-detailing', shortDesc: 'Matte originele finish met bescherming tegen instapslijtage en verkleuring.' },
  { slug: 'hemelbekleding-gordels-reinigen', name: 'Hemelbekleding en gordels reinigen', icon: 'list', category: 'interieur-detailing', shortDesc: 'Voorzichtige vlekverwijdering met behoud van lijmlaag en structuur.' },
  { slug: 'ozonbehandeling-geurverwijdering', name: 'Ozonbehandeling en geurverwijdering (rook, huisdieren, schimmel)', icon: 'wind', category: 'interieur-detailing', shortDesc: 'Moleculaire neutralisatie van hardnekkige geuren en bacteriën.' },
  { slug: 'hondenhaar-vlekken-verwijderen', name: 'Hondenhaar en hardnekkige vlekken verwijderen', icon: 'target', category: 'interieur-detailing', shortDesc: 'Specialisatie-extractie van vastzittend dierenhaar uit tapijt en kofferbak.' },
  { slug: 'kunststof-dashboard-uv-bescherming', name: 'Kunststof en dashboard reinigen en voorzien van matte UV-bescherming', icon: 'sun', category: 'interieur-detailing', shortDesc: 'Antistatische, origineel-matte cockpitafwerking.' },
  // Specifieke & Aanvullende Diensten
  { slug: 'verkoopklaar-showroomklaar-maken', name: 'Verkoopklaar maken / showroomklaar maken', icon: 'star', category: 'specifieke-diensten', shortDesc: 'Maximale restwaarde en representatieve presentatie voor verkoop of inruil.' },
  { slug: 'nieuwe-auto-lakbescherming', name: 'Nieuwe auto lakbescherming (afleveringspakket)', icon: 'shield', category: 'specifieke-diensten', shortDesc: 'Direct vanaf aflevering lakcorrectie en keramische verzegeling op nieuwstaat.' },
  { slug: 'auto-detailing-op-locatie', name: 'Auto detailing op locatie (mobiele detailing)', icon: 'mapPin', category: 'specifieke-diensten', shortDesc: 'Professionele verzorging aan huis of bedrijf wanneer gewenst.' },
  { slug: 'oldtimer-sportwagen-detailing', name: 'Oldtimer en sportwagen detailing', icon: 'car', category: 'specifieke-diensten', shortDesc: 'Lakdiktemeting en op maat afgestemde behandeling voor exclusieve voertuigen.' },
  { slug: 'zakelijk-wagenpark-leaseauto', name: 'Zakelijk wagenpark en leaseauto inlever-klaar maken', icon: 'clipboard', category: 'specifieke-diensten', shortDesc: 'Representatief wagenparkbeheer en schadevrije lease-inname.' },
  { slug: 'stickers-reclame-verwijderen', name: 'Stickers en reclame lijmresten verwijderen', icon: 'sparkles', category: 'specifieke-diensten', shortDesc: 'Veilige verwijdering van belettering gevolgd door polijstcorrectie tegen schaduwlijnen.' },
];

export const specializations = [
  {
    slug: 'meerstaps-lakcorrectie',
    name: 'Lakcorrectie & Polijsten',
    image: '/spec-lakcorrectie.webp',
    imageAlt: 'Close-up van vers gepolijste diepzwarte autolak onder studio-inspectieverlichting bij Thijs Detailing',
    desc: 'Precisie-lakcorrectie in meerdere polijststappen verwijdert swirls, waskrassen en hologrammen voor maximale lakdiepte en spiegelglans.',
  },
  {
    slug: 'keramische-coating-lak',
    name: 'Keramische coating / Glascoating',
    image: '/spec-coating.webp',
    imageAlt: 'Keramische SiO2 glascoating en waterparels op een strak gecorrigeerd sportwagenpaneel',
    desc: 'Duurzame SiO₂-verzegeling voor lak, velgen en glaswerk die beschermt tegen UV, chemicaliën en weersinvloeden met extreem waterafstotend effect.',
  },
  {
    slug: 'complete-interieur-dieptereiniging',
    name: 'Complete interieur dieptereiniging',
    image: '/spec-interieur.webp',
    imageAlt: 'Perfect gereinigd lederen sportstuur en alcantara stoelbekleding in een donkere detailingstudio',
    desc: 'Stoomreiniging, diepte-extractie en lederbehandeling tot in elk stiksel en ventilatierooster voor een fris interieur in fabrieksstaat.',
  },
  {
    slug: 'koplampen-polijsten-verzegelen',
    name: 'Koplampen polijsten & herstellen',
    image: '/spec-koplampen.webp',
    imageAlt: 'Kristalhelder gepolijste koplamplens van een sportauto onder warme studiolampen',
    desc: 'Volledig herstel van verweerde en doffe koplampen naar heldere nieuwstaat, afgesloten met een beschermende UV-keramieklaag.',
  },
  {
    slug: 'ozonbehandeling-geurverwijdering',
    name: 'Ozonbehandeling & Geurverwijdering',
    image: '/spec-ozon.webp',
    imageAlt: 'Strak en hygiënisch gereinigd luxe auto-interieur tijdens een professionele geurbehandeling',
    desc: 'Diepgaande stoom- en ozonbehandeling die rook-, huisdier- en vochtgeuren blijvend bij de bron neutraliseert.',
  },
  {
    slug: 'verkoopklaar-showroomklaar-maken',
    name: 'Verkoopklaar / Showroomklaar maken',
    image: '/spec-verkoopklaar.webp',
    imageAlt: 'Showroomklare Porsche sportwagen met hoogglans lakreflectie in een donkere detailingstudio',
    desc: 'Complete in- en exterieurtransformatie waarmee uw auto direct overtuigt op foto en bezichtiging voor een optimale verkoopwaarde.',
  },
];

export interface TreatmentPackage {
  number: string;
  name: string;
  seoTitle: string;
  price: string;
  duration: string;
  features: string[];
  featured?: boolean;
}

export const packages: TreatmentPackage[] = [
  {
    number: '01',
    name: 'Refresh',
    seoTitle: 'Krasvrije wasbeurt & lakdecontaminatie Monster',
    price: '€ 129',
    duration: '± 2 uur',
    features: [
      'Snow foam voorwas en 2-emmer krasvrije handwas',
      'Velgen, wielkasten en banden dieptereiniging',
      'Handdoekdroog met luxe microvezel',
      'Wax-sealant (± 3 mnd bescherming)',
      'Interieur stofzuigen en dashboardafwerking',
    ],
  },
  {
    number: '02',
    name: 'Enhance',
    seoTitle: '1-staps polijsten & glansherstel Westland',
    price: '€ 279',
    duration: '± 4 uur',
    features: [
      'Alles uit het Refresh pakket',
      'Lakdecontaminatie (vliegroest, teer, kleien)',
      '1-staps machinaal polijsten (glansherstel)',
      'Duurzame sealant (± 6 mnd bescherming)',
      'Interieur basisreiniging en ramen binnen/buiten',
    ],
  },
  {
    number: '03',
    name: 'Refine',
    seoTitle: 'Meerstaps lakcorrectie Monster',
    price: '€ 449',
    duration: '± 1 dag',
    features: [
      'Alles uit het Enhance pakket',
      'Lakdiktemeting per paneel vóór correctie',
      'Meerstaps machinaal polijsten (2–3 stappen)',
      'Verwijdering van swirls, waskrassen en hologrammen',
      'Kwaliteitssealant met deep-gloss finish',
    ],
  },
  {
    number: '04',
    name: 'Signature Detail',
    seoTitle: 'Complete detailing & keramische coating Zuid-Holland',
    price: '€ 795',
    duration: '2–3 dagen',
    features: [
      'Volledige meerstaps lakcorrectie',
      'Keramische coating op lak (tot 5 jaar standtijd)',
      'Velgencoating en remklauwcoating',
      'Glascoating op alle ruiten',
      'Leder gereinigd, gevoed en beschermd',
      'Koplampen gepolijst en verzegeld',
    ],
    featured: true,
  },
  {
    number: '05',
    name: 'Keramische Coating',
    seoTitle: 'SiO₂ keramische coating lak, velgen & glas',
    price: '€ 595',
    duration: '1–2 dagen',
    features: [
      'Voorbereidende 1-staps polish',
      'SiO₂ keramische coating op de lak',
      'Hydrofobe glascoating op alle ruiten',
      'Keuze uit 2- of 5-jaar coating met garantie',
      'Persoonlijk onderhoudsadvies en onderhoudskaart',
    ],
  },
];

export interface Location {
  slug: string;
  name: string;
  lat: number;
  lng: number;
  neighborhoods?: string[];
}

export const locations: Location[] = [
  { slug: 'monster', name: 'Monster', lat: 52.0264, lng: 4.1736, neighborhoods: ['Centrum', 'Molenwijk', 'Polanen', 'Ter Heijde'] },
  { slug: 's-gravenzande', name: "'s-Gravenzande", lat: 52.0022, lng: 4.1653, neighborhoods: ['Centrum', 'Duinweg', 'Mariapolder', "'s-Gravenzande-Nieuweland"] },
  { slug: 'naaldwijk', name: 'Naaldwijk', lat: 51.9931, lng: 4.2122, neighborhoods: ['Centrum', 'Bloemenbuurt', 'Hoekespark', 'Kijkduin-Oost'] },
  { slug: 'wateringen', name: 'Wateringen', lat: 52.0222, lng: 4.2519, neighborhoods: ['Centrum', 'Bovenberg', 'De Compagnie', 'Hoge Hage'] },
  { slug: 'poeldijk', name: 'Poeldijk', lat: 52.0136, lng: 4.2108, neighborhoods: ['Centrum', 'Molenkade', 'Zevenhuizen'] },
  { slug: 'de-lier', name: 'De Lier', lat: 51.9917, lng: 4.2500, neighborhoods: ['Centrum', 'Oranjebuurt', 'Gaboes'] },
  { slug: 'honselersdijk', name: 'Honselersdijk', lat: 52.0128, lng: 4.2478, neighborhoods: ['Centrum', 'Bommelerbuurt', 'Westwijk'] },
  { slug: 'kwintsheul', name: 'Kwintsheul', lat: 52.0203, lng: 4.2769, neighborhoods: ['Centrum', 'Poelpolder'] },
  { slug: 'den-haag', name: 'Den Haag', lat: 52.0767, lng: 4.2986, neighborhoods: ['Loosduinen', 'Escamp', 'Haagse Hout', 'Centrum'] },
  { slug: 'kijkduin-loosduinen', name: 'Kijkduin & Loosduinen', lat: 52.0500, lng: 4.2300, neighborhoods: ['Kijkduin', 'Ockenburgh', 'Loosduinen', 'Waldeck'] },
  { slug: 'rijswijk', name: 'Rijswijk', lat: 52.0357, lng: 4.3242, neighborhoods: ['Centrum', 'Hoornwijck', 'Steenvoorde', 'Sion'] },
  { slug: 'voorburg', name: 'Voorburg', lat: 52.0764, lng: 4.3650, neighborhoods: ['Centrum', 'Leeuwensteyn', 'Het Loo', 'Essesteijn'] },
  { slug: 'delft', name: 'Delft', lat: 52.0116, lng: 4.3571, neighborhoods: ['Centrum', 'Buitenhof', 'Voorhof', 'Tanthof'] },
  { slug: 'maassluis', name: 'Maassluis', lat: 51.9222, lng: 4.2556, neighborhoods: ['Centrum', 'Aalkeetbuurt', 'Achterland'] },
  { slug: 'hoek-van-holland', name: 'Hoek van Holland', lat: 51.9800, lng: 4.1250, neighborhoods: ['Dorpskern', 'Duinstrand', 'Oostvoorne-Weg'] },
];

export const galleryImages = [
  {
    src: '/gallery-1.webp',
    alt: 'Vers gepolijste achterzijde van een Porsche 911 met spiegelende lakreflectie in een donkere detailingstudio',
    width: 800,
    height: 450,
  },
  {
    src: '/gallery-2.webp',
    alt: 'Voorsplitser en LED-koplampdetail van een McLaren met perfect afgewerkte hoogglans lak',
    width: 800,
    height: 450,
  },
  {
    src: '/gallery-3.webp',
    alt: 'Keramische coating die uithardt op een donkere metallic motorkap onder studiolicht',
    width: 800,
    height: 450,
  },
  {
    src: '/gallery-4.webp',
    alt: 'Met de hand gestikt lederen stuurwiel en alcantara cockpit tijdens interieurdetailing',
    width: 800,
    height: 450,
  },
  {
    src: '/gallery-5.webp',
    alt: 'Glanzwart gesmede velg met keramische remklauw na dieptereiniging en coating',
    width: 800,
    height: 450,
  },
  {
    src: '/gallery-6.webp',
    alt: 'Macro-opname van waterparels op een hydrofobe keramisch gecoate motorkap',
    width: 800,
    height: 450,
  },
];

export const usps = [
  { icon: 'award', title: 'Gecertificeerd Vakmanschap', subtext: 'Hoogwaardige lakcorrectie en gecertificeerde keramische coatings.' },
  { icon: 'sparkles', title: 'Lakmeting & Precisie', subtext: 'Elke behandeling start met lakdiktemeting en studio-inspectie.' },
  { icon: 'shield', title: 'Duurzame SiO₂ Bescherming', subtext: 'Jarenlange bescherming van lak, velgen, glas en leder.' },
  { icon: 'mapPin', title: 'Detailingstudio Monster', subtext: 'Beveiligde en geconditioneerde studio aan de Havenstraat 52D.' },
];
