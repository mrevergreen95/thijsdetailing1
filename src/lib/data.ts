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
  { slug: 'lak-decontaminatie-kleien', name: 'Lak decontaminatie (vliegroest, teer en hars verwijderen & kleien)', icon: 'layers', category: 'exterieur-detailing', shortDesc: 'Dieptereiniging van het lakoppervlak voor spiegelgladde lak.' },
  { slug: 'velgen-wielkasten-remklauwen', name: 'Velgen, wielkasten en remklauwen dieptereiniging', icon: 'circleDot', category: 'exterieur-detailing', shortDesc: 'Grondige verwijdering van ingebrande remstof en straatvuil.' },
  { slug: 'cabriodak-reinigen-impregneren', name: 'Cabriodak reinigen en impregneren', icon: 'wind', category: 'exterieur-detailing', shortDesc: 'Dieptereiniging van stoffen kappen met water- en vuilafstotende verzegeling.' },
  { slug: 'motorruimte-reinigen-beschermen', name: 'Motorruimte reinigen en beschermen', icon: 'gauge', category: 'exterieur-detailing', shortDesc: 'Veilige ontvetting en verzorgde dressing van alle kunststof en metalen delen.' },
  // Lakcorrectie & Polijsten
  { slug: '1-staps-polijsten', name: '1-staps polijsten (glansherstel en lichte swirls verwijderen)', icon: 'sparkles', category: 'lakcorrectie-polijsten', shortDesc: 'Direct zichtbare glansverdieping en verfijning van lichte waskrassen.' },
  { slug: 'meerstaps-lakcorrectie', name: 'Meerstaps lakcorrectie (diepe krassen, hologrammen en lakdefecten verwijderen)', icon: 'sparkles', category: 'lakcorrectie-polijsten', shortDesc: 'Maximale correctie en spiegelheldere kleurdiepte onder studio-inspectielicht.' },
  { slug: 'spot-repair-krasverwijdering', name: 'Spot repair / plaatselijke krasverwijdering', icon: 'target', category: 'lakcorrectie-polijsten', shortDesc: 'Gerichte lakcorrectie van lokale parkeerschades en diepere krassen.' },
  { slug: 'koplampen-polijsten-verzegelen', name: 'Koplampen polijsten, herstellen en verzegelen', icon: 'sun', category: 'lakcorrectie-polijsten', shortDesc: 'Herstel van doffe of vergeelde lenzen inclusief duurzame UV-coating.' },
  // Coatings & Lakbescherming
  { slug: 'keramische-coating-lak', name: 'Keramische coating / glascoating aanbrengen (lak)', icon: 'shield', category: 'coatings-lakbescherming', shortDesc: 'Keiharde SiO₂-lakverzegeling met extreme hydrofobe glans en jarenlange bescherming.' },
  { slug: 'velgencoating-remklauwcoating', name: 'Velgencoating en remklauwcoating', icon: 'circleDot', category: 'coatings-lakbescherming', shortDesc: 'Hittebestendige keramische bescherming tegen remstof en pekel.' },
  { slug: 'glascoating-ruiten', name: 'Glascoating op ruiten (waterafstotend)', icon: 'droplet', category: 'coatings-lakbescherming', shortDesc: 'Hydrofobe ruitenverzegeling voor optimaal zicht tijdens regenritten.' },
  { slug: 'coating-onderhoudsbeurt', name: 'Coating onderhoudsbeurt', icon: 'refresh', category: 'coatings-lakbescherming', shortDesc: 'Periodieke decontaminatie en booster-behandeling voor maximale standtijd.' },
  // Interieur Detailing & Dieptereiniging
  { slug: 'complete-interieur-dieptereiniging', name: 'Complete interieur dieptereiniging (stofzuigen, stomen, kieren en ventilatieroosters)', icon: 'layers', category: 'interieur-detailing', shortDesc: 'Totale vernieuwing van cockpit, consoles, roosters en bekleding.' },
  { slug: 'stoelbekleding-tapijt-extractie', name: 'Stoelbekleding, tapijt en vloermatten reinigen (extractie / shampoo)', icon: 'wind', category: 'interieur-detailing', shortDesc: 'Diepe sproei-extractie tegen vlekken en ingetrokken vervuiling.' },
  { slug: 'lederen-bekleding-leercoating', name: 'Lederen bekleding reinigen, voeden en beschermen (leercoating)', icon: 'award', category: 'interieur-detailing', shortDesc: 'Matte originele finish met bescherming tegen instapslijtage en verkleuring.' },
  // Specifieke & Aanvullende Diensten
  { slug: 'verkoopklaar-showroomklaar-maken', name: 'Verkoopklaar maken / showroomklaar maken', icon: 'star', category: 'specifieke-diensten', shortDesc: 'Maximale restwaarde en representatieve presentatie voor verkoop of inruil.' },
  { slug: 'nieuwe-auto-lakbescherming', name: 'Nieuwe auto lakbescherming (afleveringspakket)', icon: 'shield', category: 'specifieke-diensten', shortDesc: 'Direct vanaf aflevering lakcorrectie en keramische verzegeling op nieuwstaat.' },
  { slug: 'auto-detailing-op-locatie', name: 'Auto detailing op locatie (mobiele detailing)', icon: 'mapPin', category: 'specifieke-diensten', shortDesc: 'Professionele verzorging aan huis of bedrijf wanneer gewenst.' },
  { slug: 'oldtimer-sportwagen-detailing', name: 'Oldtimer en sportwagen detailing', icon: 'car', category: 'specifieke-diensten', shortDesc: 'Lakdiktemeting en op maat afgestemde behandeling voor exclusieve voertuigen.' },
  { slug: 'exclusief-wagenpark-beheer', name: 'Exclusief wagenpark beheer', icon: 'clipboard', category: 'specifieke-diensten', shortDesc: 'Structureel beheer en verzorging van exclusieve collecties en wagenparken.' },
];

export const specializations = [
  {
    slug: 'meerstaps-lakcorrectie',
    name: 'Lakcorrectie & Polijsten',
    image: '/spec-lakcorrectie.webp',
    imageAlt: 'Porsche 911 die in de detailingstudio met een polijstmachine wordt behandeld voor lakcorrectie',
    width: 760,
    height: 506,
    desc: 'Precisie-lakcorrectie in meerdere polijststappen verwijdert swirls, waskrassen en hologrammen voor maximale lakdiepte en spiegelglans.',
  },
  {
    slug: 'keramische-coating-lak',
    name: 'Keramische coating / Glascoating',
    image: '/spec-coating.webp',
    imageAlt: 'Keramische coatingverpakking voor een Porsche in de inspectiestudio van Thijs Detailing',
    width: 760,
    height: 428,
    desc: 'Duurzame SiO₂-verzegeling voor lak, velgen en glaswerk die beschermt tegen UV, chemicaliën en weersinvloeden met extreem waterafstotend effect.',
  },
  {
    slug: 'complete-interieur-dieptereiniging',
    name: 'Complete interieur dieptereiniging',
    image: '/spec-interieur-detailing.webp',
    imageAlt: 'Verzorgd lederen Ferrari-interieur met gereinigd dashboard, stuur en middenconsole',
    width: 760,
    height: 506,
    desc: 'Stoomreiniging, diepte-extractie en lederbehandeling tot in elk stiksel en ventilatierooster voor een fris interieur in fabrieksstaat.',
  },
  {
    slug: 'koplampen-polijsten-verzegelen',
    name: 'Koplampen polijsten & herstellen',
    image: '/spec-koplampen.webp',
    imageAlt: 'Helder afgewerkte koplamp en hoogglanzende lak van een witte Porsche in de detailingstudio',
    width: 760,
    height: 537,
    desc: 'Volledig herstel van verweerde en doffe koplampen naar heldere nieuwstaat, afgesloten met een beschermende UV-keramieklaag.',
  },
  {
    slug: 'exclusief-wagenpark-beheer',
    name: 'Exclusief wagenpark beheer',
    image: '/spec-wagenpark-beheer.webp',
    imageAlt: 'Exclusieve Mercedes en SUV verzorgd in de detailingstudio voor professioneel wagenparkbeheer',
    width: 760,
    height: 491,
    desc: 'Structureel beheer en verzorging van exclusieve collecties en wagenparken: periodieke lakverzorging, coatingonderhoud en conditierapportage.',
  },
  {
    slug: 'verkoopklaar-showroomklaar-maken',
    name: 'Verkoopklaar / Showroomklaar maken',
    image: '/spec-verkoopklaar.webp',
    imageAlt: 'Oranje BMW coupé met verzorgde hoogglanslak bij een showroomklare presentatie',
    width: 760,
    height: 506,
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
    seoTitle: '1-staps polijsten & interieurverzorging Monster',
    price: 'vanaf € 300',
    duration: '1 dag',
    features: [
      'Grondige voorwas en krasvrije handwas',
      '1-staps polijsten voor glansherstel',
      'Interieur gereinigd en opgefrist',
      'Lakbescherming met 2 maanden standtijd',
    ],
  },
  {
    number: '02',
    name: 'Enhance',
    seoTitle: 'Meerstaps polijsten & lakherstel Westland',
    price: 'vanaf € 425',
    duration: '1,5 dag',
    features: [
      'Alles uit het Refresh pakket',
      'Meerstaps polijsten van de lak',
      'Interieur gereinigd en opgefrist',
      'Lakbescherming met 6 maanden standtijd',
    ],
  },
  {
    number: '03',
    name: 'Refine',
    seoTitle: 'Complexe detailing & interieurreiniging Zuid-Holland',
    price: '€ 550',
    duration: '2 dagen',
    features: [
      'Meerstaps polijsten tot in detail',
      'Diepgaande interieurreiniging',
      'Lakbescherming met 6 maanden standtijd',
      'Afsluitende inspectie onder studielicht',
    ],
  },
  {
    number: '04',
    name: 'Keramische Coating',
    seoTitle: 'SiO₂ keramische coating lak, velgen & glas',
    price: 'Prijs op aanvraag',
    duration: 'op aanvraag',
    features: [
      'SiO₂ keramische coating op de lak',
      'Coating op velgen en glas',
      'Extreme hydrofobe glans en glasdichtheid',
      'Langdurige bescherming tegen weersinvloeden',
    ],
  },
  {
    number: '05',
    name: 'Signature Detail',
    seoTitle: 'Maximale lakcorrectie & coating Zuid-Holland',
    price: 'Prijs op aanvraag',
    duration: 'na inspectie',
    features: [
      'Maximale meerstaps lakcorrectie',
      'Hoogwaardige keramische coating op lak, ruiten en velgen',
      'Optimale langdurige bescherming',
      'Prijs na gratis inspectie en lakdiktemeting',
    ],
    featured: true,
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
  { src: '/gallery-1.webp', alt: 'Zwarte BMW voor de detailingstudio met diepe glans en heldere koplampen na professionele lakverzorging', width: 760, height: 1140 },
  { src: '/gallery-2.webp', alt: 'Witte Porsche 911 in de detailingstudio onder lange inspectielampen met strak afgewerkte lak', width: 760, height: 507 },
  { src: '/gallery-3.webp', alt: 'Rode Ferrari met hoogglans lak en klassieke lijnen buiten de detailingstudio', width: 760, height: 507 },
  { src: '/gallery-4.webp', alt: 'Oranje BMW coupé met spiegelende lak naast de werkplaats na nauwkeurige detailing', width: 760, height: 507 },
  { src: '/gallery-5.webp', alt: 'Groene Porsche met diepe glans en contrasterende velgen voor een moderne bedrijfspui', width: 760, height: 507 },
  { src: '/gallery-6.webp', alt: 'Zilverkleurige Porsche 911 Turbo in zijaanzicht met strak uitgelijnde carrosserielijnen', width: 760, height: 507 },
  { src: '/gallery-7.webp', alt: 'Grijze Porsche cabriolet met verzorgde lak en donkere velgen op het buitenterrein', width: 760, height: 507 },
  { src: '/gallery-8.webp', alt: 'Groene Porsche van achteren met egale reflectie in de lak en heldere achterlichtsignatuur', width: 760, height: 507 },
  { src: '/gallery-9.webp', alt: 'Zilveren McLaren sportwagen voor een bedrijfsgebouw met strak afgewerkt front', width: 760, height: 1140 },
  { src: '/gallery-10.webp', alt: 'Zwarte Porsche met glanzende lak en lichtelementen voor de moderne detailinglocatie', width: 760, height: 506 },
  { src: '/gallery-11.webp', alt: 'Donkergrijze luxe SUV met contrasterende details en verzorgde lak voor de werkplaats', width: 760, height: 506 },
  { src: '/gallery-12.webp', alt: 'Blauwe Porsche sportwagen in een donkere werkplaatsomgeving met scherpe lakreflecties', width: 760, height: 507 },
  { src: '/gallery-13.webp', alt: 'Zwarte Porsche Panamera met heldere reflecties en strak afgewerkte carrosserie buiten', width: 760, height: 506 },
  { src: '/gallery-14.webp', alt: 'Lichtgrijze sportwagen met diepe glans en verzegelde lak na de behandeling in de studio', width: 760, height: 507 },
  { src: '/gallery-15.webp', alt: 'Donkere auto met spiegelgladde lak en strakke gave velgen onder de inspectielampen', width: 760, height: 507 },
];

export const usps = [
  { icon: 'award', title: 'Gecertificeerd Vakmanschap', subtext: 'Hoogwaardige lakcorrectie en gecertificeerde keramische coatings.' },
  { icon: 'sparkles', title: 'Lakmeting & Precisie', subtext: 'Elke behandeling start met lakdiktemeting en studio-inspectie.' },
  { icon: 'shield', title: 'Duurzame SiO₂ Bescherming', subtext: 'Jarenlange bescherming van lak, velgen, glas en leder.' },
  { icon: 'mapPin', title: 'Detailingstudio Monster', subtext: 'Beveiligde en geconditioneerde studio aan de Havenstraat 52D.' },
];
