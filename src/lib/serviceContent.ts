export interface ServiceSEOContent {
  metaTitle: string;
  metaDescription: string;
  keywords: string;
  subheading: string;
  benefits: string[];
  sections: { id: string; heading: string; paragraphs: string[]; bullets?: string[] }[];
  faqs: { question: string; answer: string }[];
}

export const serviceContent: Record<string, ServiceSEOContent> = {
  'lak-decontaminatie-kleien': {
    metaTitle: 'Lak decontaminatie & kleien Monster | Thijs Detailing',
    metaDescription: 'Vliegroest, teer en hars veilig verwijderd van uw lak door Thijs Detailing in Monster. Spiegelgladde basis voor polijsten of coating. Vraag uw offerte aan.',
    keywords: 'lak decontaminatie Monster, kleien auto Westland, vliegroest verwijderen, teer hars lak Monster, Thijs Detailing',
    subheading: 'Vliegroest, ingetrokken teer en hars maken uw lak ruw en dof, hoe vaak u ook wast. Met chemische decontaminatie en kleiprocedures herstellen wij het glasvlakke oppervlak — de onmisbare basis voor elke correctie of coating.',
    benefits: [
      'Chemische ontvetting vóór mechanische kleiprocedure',
      'Ook velgen, ruiten en chroom decontaminatie',
      'Lakdiktemeting vóór en na de behandeling',
      'Ideale voorbereiding op polijsten of coating',
      'Inspectie onder daglichtlampen en studielicht',
    ],
    sections: [
      {
        id: 'waarom',
        heading: 'Waarom uw lak ruw aanvoelt',
        paragraphs: [
          'Aan de kust en tussen de kassen van het Westland porreert uw lak continu met ijzerdeeltjes, teerverbindingen en plantensappen die een gewone shampoo niet oplost. U voelt het aan een schone auto nog het duidelijkst: zet uw hand in een plastic zakje en strijk over het paneel — het korrelige gevoel is de decontaminatie-dosis die uw lak heeft opgelopen.',
          'Wij verwijderen deze vervuiling in twee fasen: eerst lossen ijzer- en teerreactiemiddelen de metaaldeeltjes op kleurrijk af, daarna glijdt een speciale kleibar met glijmiddel de laatste vastzittende deeltjes uit het oppervlak. Uw lak voelt daarna aan als vers gelakt glas.',
        ],
      },
      {
        id: 'aanpak',
        heading: 'Onze aanpak in de studio',
        paragraphs: [
          'Elke decontaminatie start met lakdiktemeting per paneel, zodat we weten hoeveel materiaalweefsel er is en waar voorzichtigheid vereist is. Vervolgens werken we paneel voor paneel: wielkasten eerst, dan dakheling, motorkap en kofferbak — daar waar vliegroest en teer zich het meest verzamelen.',
        ],
        bullets: [
          'pH-neutrale voorwas en snow foam om grof vuil op te lossen',
          'IJzerreactiemiddel en teeroplosmiddel, paneel voor paneel',
          'Kleibar-procedure met glijmiddel, nooit droog',
          'Slotbeurt met ontvettingswash voor een vetvrij oppervlak',
        ],
      },
      {
        id: 'combineren',
        heading: 'Combineren met polijsten of coating',
        paragraphs: [
          'Decontaminatie is zelden een afzonderlijke behandeling: zij is de voorwaarde om te kunnen polijsten of coaten. Een coating op een vervuilde lak hecht niet en laat na enkele maanden los. Daarom is decontaminatie standaard onderdeel van elk pakket bij Thijs Detailing in Monster — van Refresh tot Signature Detail.',
          'Twijfelt u of uw auto aan de beurt is? Kom langs voor een gratis inspectie: één handpalm op de motorkap zegt ons meer dan een uur online zoeken.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Is kleien slecht voor mijn lak?',
        answer: 'Niet als het vakkundig gebeurt. Wij werken uitsluitend met voldoende glijmiddel en kleimiddelen die de vervuiling opnemen zonder te schuren. Door vooraf de lakdikte te meten weten wij precies waar voorzichtigheid geboden is. Na de behandeling voelt de lak glad aan, niet dof.',
      },
      {
        question: 'Hoe vaak moet een auto gedecontamineerd worden?',
        answer: 'Dat hangt af van stallen, kilometers en de omgeving. In kustgebieden en langs kassen ervaart u sneller vliegroest en teer. In de praktijk is één tot twee keer per jaar voldoende voor een auto die buiten staat, en een keer per jaar voor een gecoate auto die in een garage staat.',
      },
      {
        question: 'Kan ik zelf vliegen met een kleiproduct van de bouwmarkt?',
        answer: 'Dat raden wij af. Zonder glijmiddel en lakmeting kras je de lak met vastzittende deeltjes, en creëer je zwirmafzettingen die daarna weggepoetst moeten worden — een dure correctie. Laat het uit handen van een specialist die met de juiste materialen en procedures werkt.',
      },
      {
        question: 'Wat kost lakdecontaminatie bij Thijs Detailing?',
        answer: 'Decontaminatie is onderdeel van elk pakket. Los vanaf € 150 afhankelijk van de mate van vervuiling en de omvang van het voertuig; wij bevestigen de prijs vooraf na een korte inspectie.',
      },
    ],
  },
  'velgen-wielkasten-remklauwen': {
    metaTitle: 'Velgen & remklauwen dieptereiniging | Thijs Detailing',
    metaDescription: 'Ingebrande remstof en pekelvuil van velgen, wielkasten en remklauwen verwijderd door Thijs Detailing in Monster. Boek uw velgendetailing vandaag nog.',
    keywords: 'velgen reinigen Monster, remklauwen reinigen Westland, wielkast detailing, remstof verwijderen velg, Thijs Detailing',
    subheading: 'Ingebrande remstof, pekel en straatvuil tasten velglak en remwerk aan en laten uw auto er verwaarloosd uitzien — zelfs na een wasbeurt. Wij halen velgen, wielkasten en remklauwen uit elkaar tot op het schroefdraad en brengen ze terug in nieuwstaat.',
    benefits: [
      'Velgen los van de auto of op locatie gedemonteerd behandeld',
      'Ijzer- en remstofoplosmiddel veilig in- en uitgewerkt',
      'Wielkasten gestoomd en gedecontamineerd',
      'Remklauwen gereinigd met detailkwasten en borstels',
      'Banden en kunststoffen met matte, niet-vette dressing',
    ],
    sections: [
      {
        id: 'probleem',
        heading: 'Waarom remstof niet met een spons verdwijnt',
        paragraphs: [
          'Remstof is metaalachtig en brandt bij het remmen in op de velglak. Een wasbeurt verandert er niets aan: het deeltje zit vastgebrand in de laag. Wacht u te lang, dan etsen de deeltjes zich in het velglak en wordt het een permanente verkleuring die alleen met polijsten of een nieuw velglak te herstellen is.',
          'In het Westland komt daar pekel en strooizout bij in de winter, en kalkresidu van kasbesproeiing in de zomer. Samen maken die van een duurde velg in twee jaar een grauwe schotel.',
        ],
      },
      {
        id: 'werkwijze',
        heading: 'Onze werkwijze',
        paragraphs: [
          'Wij demonteren de wielen en behandelen velg, wielkast en remklauw apart. Zo bereiken we de plekken waar een wasstraat of wasbeurt stopt: achter de spaak, onder de naafmoer, in de spreidring van de band en op de remzuiger zelf.',
        ],
        bullets: [
          'Wielen los, ook de binnenkant van de velg behandeld',
          'IJzerreactiemiddel laat remstof oplossen, zonder schuren',
          'Wielkasten gestoomd, gedecontamineerd en gedroogd',
          'Remklauwen met detailborstels tot op de zuiger schoon',
          'Banden zijwand met matte dressing, geen glans',
        ],
      },
      {
        id: 'bescherming',
        heading: 'Bescherming tegen opnieuw vervuilen',
        paragraphs: [
          'Na de reiniging adviseren wij een velgencoating of remklauwcoating: een hittebestendige keramische laag die remstof minder vast laat blijven zitten en het straatvuil afstoot. Uw volgende wasbeurt gaat sneller, en de velg houdt zijn kleur.',
          'Velgendetailing is standaard inbegrepen in pakketten vanaf Refine en als losse behandeling beschikbaar in onze studio aan de Havenstraat in Monster.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Kunnen jullie ook velgen behandelen die al beschadigd zijn?',
        answer: 'Lichte verkleuring en etsvlekken lossen we vaak nog op met decontaminatie en polijsten. Is het velglak zelf al door de remstof heen aangetast, dan adviseren wij velglak of een renovatie door een specialist — wij vertellen u eerlijk waar de grens ligt.',
      },
      {
        question: 'Moeten de wielen van de auto?',
        answer: 'Voor een volledige behandeling wel: zo reinigen wij de binnenkant van de velg, de wielkast en de remklauw afzonderlijk. Voor een onderhoudsbeurt is dat niet altijd nodig; wij geven vooraf aan wat uw velgen nodig hebben.',
      },
      {
        question: 'Helpt een velgencoating tegen remstof?',
        answer: 'Ja. Een keramische velgencoating maakt het oppervlak glad en hittebestendig, waardoor remstof minder vasthecht en u met een vochtige microvezel doorgaans al het grootste deel verwijdert. Wij adviseren coating bij sportief gebruik en aluminium velgen met gevoelig velglak.',
      },
      {
        question: 'Hoe lang duurt een velgendetailing?',
        answer: 'Reken op twee tot drie uur voor een complete set inclusief wielkasten en remklauwen. Met coating erbij bent u een dag kwijt, omdat de laag voldoende uithardingstijd nodig heeft.',
      },
    ],
  },
  'cabriodak-reinigen-impregneren': {
    metaTitle: 'Cabriodak reinigen & impregneren Monster | Thijs Detailing',
    metaDescription: 'Stoffen cabriodak dieptereiniging en impregnering door Thijs Detailing in Monster. Water- en vuilafstotend resultaat met behoud van structuur. Plan uw afspraak.',
    keywords: 'cabriodak reinigen Monster, cabriodak impregneren Westland, stoffen kap detailing, cabrio verzorging Zuid-Holland, Thijs Detailing',
    subheading: 'Een stoffen cabriodak vangt mos, vogelpoep en zonlicht en verkleurt of lekt het eerst. Met de juiste reinigers en impregneerprocedures brengen wij de kap terug naar een diepe, gelijkmatige kleur — zonder de stofstructuur te vernielen.',
    benefits: [
      'Specifieke stofkap-reinigers, geen agressieve ontvetters',
      'Zachte borstels en lagedruk-spuitmethodes',
      'Verzorging van kunststof achterrruit en ritsen',
      'Impregnering die water- en vuilafstotend werkt',
      'Ook verzorging van cabriodak mechs en afvoeren',
    ],
    sections: [
      {
        id: 'gevoeligheid',
        heading: 'Waarom een stoffen kap specialistenwerk is',
        paragraphs: [
          'Stoffen cabriodaken zijn geweven met een waterdichte membr aan de binnenzijde. Foute reinigers of een hogedrukspuit duwen vuil in de vezel of breken de membr, waarna de kap lekt — een dure cabriodak-reparatie. Daarom werken wij met reinigers die specifiek voor stofkappen zijn ontwikkeld, lage druk en veel geduld.',
          'Mos en alg groeien in de naden en langs de ritsen. Wij reinigen die met kleine borstels zodat de kap weer waterdicht afvoert en de rits soepel blijft lopen.',
        ],
      },
      {
        id: 'impregneren',
        heading: 'Impregneren: de beursverzekering van uw kap',
        paragraphs: [
          'Na reiniging brengen wij een impregneermiddel aan dat water, vuil en UV-licht deels afstoot. Het voorkomt dat vogelpoep en bladvlekken zich vastzetten en dat de kap in de winter verzadigd raakt met vocht. Een impregnering is geen glans-laag maar een onzichtbare bescherming die de levensduur van de kap aanzienlijk verlengt.',
          'Wij adviseren impregnering één keer per jaar, het liefst in het voorjaar vóór het cabrio-seizoen. Ook de kunststof achterruit polijsten wij met een speciale reiniger die krassen en dofheid vermindert.',
        ],
      },
      {
        id: 'onderhoud',
        heading: 'Onderhoud na de behandeling',
        paragraphs: [
          'Wij geven u een kort onderhoudsadvies mee: hoe vaak u de kap kunt borstelen, welke producten veilig zijn en waarop u moet letten bij het inklappen van een natte kap. Zo blijft uw cabrio het hele seizoen in conditie — ook als hij in de open lucht staat aan de kust.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Kan een cabriodak lekkend worden gemaakt door reiniging?',
        answer: 'Als het vakkundig gebeurt, niet. Onze reinigers zijn ontworpen voor stofkappen en wij gebruiken geen hogedruk op de membr. Is de membr al beschadigd, dan zien wij dat tijdens de inspectie en adviseren wij een specialist voor herstel vóórdat wij impregneren.',
      },
      {
        question: 'Verwijdert u ook mos en groene aanslag?',
        answer: 'Ja. Mos en alg in de naden en langs de ritsen halen wij met borstels en specifieke reinigers weg. Het is precies dit vuil dat de kap vochtig houdt en in de winter tot lekkage leidt, dus het hoort altijd bij de behandeling.',
      },
      {
        question: 'Kunnen jullie de kunststof achterruit ook helder maken?',
        answer: 'Wij polijsten de kunststof ruit met een speciale reiniger die lichte krassen en dofheid vermindert. Diepe kraslijnen door een slobberdoek of een bumper wijzen wij eerlijk aan als blijvend — dan is vervanging van de ruit de enige oplossing.',
      },
      {
        question: 'Hoe vaak moet een cabriodak geïmpregneerd worden?',
        answer: 'Eén keer per jaar is in onze regio voldoende, het liefst in het voorjaar. Staat uw cabrio buiten, dan kan een extra behandeling vóór de winter het verschil maken tussen een kap die meegaat en een kap die lekt.',
      },
    ],
  },
  'motorruimte-reinigen-beschermen': {
    metaTitle: 'Motorruimte reinigen & beschermen | Thijs Detailing',
    metaDescription: 'Motorruimte veilig gereinigd en gedresd door Thijs Detailing in Monster. Netjes voor onderhoud, verkoop of show. Vraag vandaag een afspraak aan.',
    keywords: 'motorruimte reinigen Monster, motor wassen Westland, motor detailing Zuid-Holland, motorruimte dressing, Thijs Detailing',
    subheading: 'Een schoon motorruimte koelt beter, maakt lekkages direct zichtbaar en overtuigt bij verkoop of beurt. Wij reinigen de motorruimte met veilige methodes die elektronicas, sensoren en luchtleidingen respecteren — en dresseren daarna kunststof en rubber.',
    benefits: [
      'Elektronica, sensoren en luchtinlaat afgedekt vóór reiniging',
      'Lagedruk ontvetting in plaats van hogedruk op connectoren',
      'Aluminium, kunststof en rubber met eigen behandeling',
      'Dressing met matte, niet-vette finish',
      'Lekkages en slijtage direct zichtbaar gemaakt',
    ],
    sections: [
      {
        id: 'waarom',
        heading: 'Waarom een motorruimte reinigen?',
        paragraphs: [
          'Olie, stof en bladafval blijven in het motorruimte hangen en houden vocht vast. Bij verkoop is het eerste wat een koper of occasioneur opent de motorkap: een vettig, vervuilde motorruimte suggereert achterstallig onderhoud, een schoon ruimte suggereert het omgekeerde. En voor de werkplaats geldt het omgekeerde: op een schoon blok ziet u lekkages, gebarsten slangen en losse connectoren veel eerder.',
          'Modern motorruimten zijn bovendien vol elektronica: sensoren, stekkers en regelmodules die niet tegen hogedruk of agressieve ontvetters kunnen. Onze werkwijze is daarop afgestemd.',
        ],
      },
      {
        id: 'aanpak',
        heading: 'Veilige werkwijze, paneel voor paneel',
        paragraphs: [
          'Wij dekken wat gedekt moet worden, ontvetten met lage druk en van afstand, spoelen zorgvuldig na en blazen met perslucht na waar water mag weg. Daarna drogen wij het ruimte en behandelen kunststoffen, rubbers en aluminium met elk een eigen product — zodat het resultaat niet vettig glimt maar stil zwart en origineel oogt.',
        ],
        bullets: [
          'Alternator, elektronica en luchtinlaat afgedekt',
          'Ontvetter inwerktijd gecontroleerd, nooit laten opdrogen',
          'Na-drogen met perslucht en microvezel',
          'Dressing op kunststof en rubbers, matte originele finish',
        ],
      },
      {
        id: 'moment',
        heading: 'Wanneer een motorruimte reinigen?',
        paragraphs: [
          'Bij verkoop of inruil, vóór een grote beurt, na een olielekkage die is hersteld, of simpelweg als de ruimte er verwaarloosd bijligt. In combinatie met een coating of verkoopklaar-pakket nemen wij het motorruimte gratis mee — het hoort bij een compleet detailingsresultaat.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Is het veilig om een moderne motor te wassen?',
        answer: 'Met de juiste werkwijze wel. Wij dekken gevoelige elektronica af, gebruiken geen hogedruk op stekkers en modules, en drogen na met perslucht. Al jaren werken zo in de studio in Monster zonder een enkele storing door de behandeling.',
      },
      {
        question: 'Wordt mijn motor vettig van de dressing?',
        answer: 'Nee. Wij gebruiken matte dressings die intrekken in het kunststof in plaats van er op te blijven liggen. Het resultaat is een diepe, originele zwart-wit ton instead van een glans die stof aantrekt.',
      },
      {
        question: 'Kan ik direct na de behandeling rijden?',
        answer: 'Ja, na het afdrogen is de auto direct rijklar. Wij plannen de behandeling wel ruim genoeg zodat het motorruimte voldoende kan drogen vóórdat u vertrekt — reken op een half uur tot een uur.',
      },
      {
        question: 'Helpt een schoon motorruimte bij verkoop?',
        answer: 'Absoluut. Het is vaak het eerste onderdeel dat een koper of trader inspecteert, en het bepaalt de eerste indruk van het onderhoud van de hele auto. In ons verkoopklaar-pakket is het motorruimte standaard inbegrepen.',
      },
    ],
  },
  '1-staps-polijsten': {
    metaTitle: '1-staps polijsten & glansherstel Monster | Thijs Detailing',
    metaDescription: 'Lichte swirls en waskrassen verwijderd met 1-staps polijsten door Thijs Detailing in Monster. Direct zichtbare glansverdieping. Vraag uw offerte aan.',
    keywords: '1 staps polijsten Monster, auto polijsten Westland, glansherstel auto, swirls verwijderen Zuid-Holland, Thijs Detailing',
    subheading: 'Lichte swirls, waskrassen en een dof oppervlak verdwijnen met één polijststap — zonder uw lak te veel af te nemen. De perfecte behandeling voor een auto in goede staat die er weer glanzend uit moet zien.',
    benefits: [
      'Lakdiktemeting per paneel vóór de behandeling',
      'Eén polijststap met de juiste compound en pad',
      'Verwijdering van lichte swirls en waskrassen',
      'Direct zichtbare glansverdieping onder daglicht',
      'Afgesloten met sealant voor bescherming',
    ],
    sections: [
      {
        id: 'wat',
        heading: 'Wat doet 1-staps polijsten?',
        paragraphs: [
          'Polijsten is gecontroleerd lak afnemen: de compound schuurt met een polijstpad de bovenste microscopische laag weg waar de swirls en waskrassen in zitten. Bij 1-staps polijsten gebruiken wij een compound die corrigeert en afwerkt tegelijk — minder diepte van correctie, maar ook minder lakverlies en minder tijd. Voor een auto met lichte tot gemiddelde vervuiling is dat de efficiëntste weg naar glans.',
          'Diepe krassen die tot in de kleurlaag lopen, verdwijnen niet met één stap; daarvoor heeft u meerstaps lakcorrectie nodig. Wij meten dat vooraf met lakdiktemeting en vertellen u eerlijk wat haalbaar is.',
        ],
      },
      {
        id: 'proces',
        heading: 'Ons proces in de studio',
        paragraphs: [
          'Na de was en decontaminatie meten wij elke laklaag per paneel. Vervolgens polijsten wij met de combinatie van machine, pad en compound die bij uw lak en uw lakdikte past — een hardere lak vraagt een andere aanpak dan een zachte Japanse lak. Wij werken onder daglichtlampen en inspectielicht zodat u zwirmafzettingen ziet vóórdat wij afronden.',
        ],
        bullets: [
          'Gedekte randen en rubbers omopolijstvlekken te voorkomen',
          'Paneel voor paneel gecorrigeerd met controle na elke stap',
          'Slotbeurt met isopropanol-mix om de ware glans te beoordelen',
          'Sealant of wax als afsluiting tegen weersinvloeden',
        ],
      },
      {
        id: 'resultaat',
        heading: 'Hoe lang blijft het resultaat?',
        paragraphs: [
          'Met een goede sealant en zorgvuldige wasbeurt houdt u de glans maandenlang vast. Wilt u langer genieten, dan adviseren wij een keramische coating over de gecorrigeerde lak: zij vergrendelt het resultaat voor jaren. Ook dat kan direct aansluitend in de studio in Monster.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Neemt polijsten veel lak af?',
        answer: 'Bij vakkundig werk minimaal. Wij meten de lakdikte vooraf en houden per correctie rekening met de maximaal veilige afname. Bij een auto die al vaak gepolijst is, adviseren wij soms afzien van correctie — eerlijk advies staat boven een rekening.',
      },
      {
        question: 'Wat is het verschil met 2-staps of 3-staps polijsten?',
        answer: 'Meerstaps werkt met aparte snij- en finishstappen en kan diepere fouten verwijderen, maar kost meer tijd en lak. Eén stap is voldoende voor lichte swirls en een auto die grotendeels in goede staat is. Wij bevelen de lichtst effectieve behandeling aan die uw lak nodig heeft.',
      },
      {
        question: 'Verdwijnen alle krassen?',
        answer: 'Lichte tot gemiddelde swirls en waskrassen wel. Krassen die u met uw nagel kunt vasthaken lopen te diep en blijven (deels) zichtbaar — die worden aangepakt met meerstaps correctie of spot repair, of blijven acceptabel als de lak te dun is.',
      },
      {
        question: 'Moet mijn auto daarna in de garage blijven?',
        answer: 'Nee, na de afsluitende sealant is de auto gewoon buiten te gebruiken. Vermijd alleen de eerste dagen automatische wasstraten en droog schoonborstels — die hebben de swirls veroorzaakt die we net hebben verwijderd.',
      },
    ],
  },
  'meerstaps-lakcorrectie': {
    metaTitle: 'Meerstaps lakcorrectie Monster | Thijs Detailing',
    metaDescription: 'Diepe krassen, hologrammen en lakdefecten verwijderd met meerstaps lakcorrectie door Thijs Detailing in Monster. Spiegelglans op uw lak. Plan een inspectie.',
    keywords: 'meerstaps lakcorrectie Monster, lakcorrectie Westland, diepe krassen verwijderen auto, hologrammen polijsten, Thijs Detailing',
    subheading: 'Diepe krassen, hologrammen en jaren wasstraat-schade worden in meerdere polijststappen verwijderd — paneel voor paneel, gecontroleerd met lakdiktemeting. Het verschil tussen een nette auto en een auto die spiegelt.',
    benefits: [
      'Lakdiktemeting per paneel als startpunt',
      'Meerdere polijststappen: snijstap, tussenstap en finish',
      'Verwijdering van diepe swirls, hologrammen en lakdefecten',
      'Spiegelglans en kleurdiepte onder inspectielicht',
      'Resultaat vastgelegd in voor- en nafoto\u2019s',
    ],
    sections: [
      {
        id: 'waarom',
        heading: 'Wanneer is meerstaps correctie nodig?',
        paragraphs: [
          'Als de lak behalve lichte swirls ook diepe krassen, hologrammen van eerdere slecht werk of jaren wasstraat heeft, komt één polijststap tekort. Meerstaps correctie werkt in twee of drie stappen: eerst een snijdende compound voor de diepere fouten, daarna een tussenstap en een finishstap die het oppervlak tot spiegelglans verfijnt.',
          'Elke stap neemt lak af, dus de correctie wordt geleid door metingen: wij meten per paneel en houden rekening met wat veilig kan. Dat is het verschil tussen een correctie en een gok.',
        ],
      },
      {
        id: 'proces',
        heading: 'Ons correctieproces',
        paragraphs: [
          'Wij corrigeren paneel voor paneel onder inspectielicht, met tussencontrole met een isopropanol-mix die de ware staat van de lak toont zonder glansvulling. Randen, spiegels en emblemen worden met de hand of kleine pad afgewerkt — daar zit de zwirkom van een wasstraat zich immers te verzamelen.',
        ],
        bullets: [
          'Snijstap, tussenstap en finish op basis van lakmeting',
          'Kleine pad en handwerk voor randen en moeilijke plekken',
          'Controle per paneel onder studielicht en daglicht',
          'Voor- en nafoto\u2019s voor uw eigen vergelijking',
        ],
      },
      {
        id: 'bescherming',
        heading: 'Wat na de correctie?',
        paragraphs: [
          'Een gecorrigeerde lak is kaal: zij heeft haar maximale schoonheid bereikt, maar ook haar maximale kwetsbaarheid. Daarom sluiten wij een correctie altijd af met bescherming — sealant voor kortetermijngenot, of een keramische coating die het resultaat jaren vasthoudt. Bij de Signature Detail combineren wij maximale correctie met coating op lak, velgen en glas in één behandeling.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Hoeveel tijd neemt een meerstaps correctie in beslag?',
        answer: 'Reken op een tot drie dagen afhankelijk van de grootte van de auto, de hardheid van de lak en de omvang van de schade. Wij plannen het werk in overleg in en geven vooraf een realistische inschatting — geen verrassingen bij oplevering.',
      },
      {
        question: 'Kunnen alle krassen verwijderd worden?',
        answer: 'Krassen tot in de basislak of primer niet zonder lakspuitwerk. Wij meten de diepte met de lakdiktemeter en vertellen u vooraf wat haalbaar is. Vaak is een kras na correctie zoveel minder zichtbaar dat spuiten niet nodig is.',
      },
      {
        question: 'Wat zijn hologrammen en hoe ontstaan ze?',
        answer: 'Hologrammen zijn kraspatronen van een polijstmachine die op het laatst niet is bijgewerkt — vaak het gevolg van werk bij een wasstraat of een snelkliniek. Zij zijn zichtbaar in zonlicht als kringen of web-achtige patronen. Meerstaps correctie met een goede finishstap verwijdert ze volledig.',
      },
      {
        question: 'Is de correctie geschikt voor elke kleur lak?',
        answer: 'Ja, maar het effect ziet u het duidelijkst op donkere lakken — zwart, blauw, donkergrijs — waar zwirmafzettingen en kleurdiepte het best zichtbaar zijn. Op lichte en metallic lakken is het verschil subtieler maar nog steeds duidelijk aanwezig.',
      },
    ],
  },
  'spot-repair-krasverwijdering': {
    metaTitle: 'Spot repair & krasverwijdering Monster | Thijs Detailing',
    metaDescription: 'Plaatselijke krasverwijdering door Thijs Detailing in Monster. Parkeerschades en diepe krassen gericht aangepakt zonder volledige correctie. Vraag een offerte.',
    keywords: 'spot repair Monster, kras verwijderen auto Westland, parkeerschade polijsten, plaatselijke lakcorrectie Zuid-Holland, Thijs Detailing',
    subheading: 'Een parkeerkras langs de portier of een diepe lijn op de bumper hoeft geen volledige correctie te zijn. Met spot repair behandelen wij alléén het getroffen paneel — sneller, goedkoper en met minimaal lakverlies.',
    benefits: [
      'Alleen het getroffen paneel behandeld',
      'Lakdiktemeting bepaalt de aanpak',
      'Vaak op één dag klaar',
      'Ideaal na parkeerschade of een tankbeurt-marge',
      'Combinabel met een coating of pakket',
    ],
    sections: [
      {
        id: 'voor-wie',
        heading: 'Voor wie is spot repair?',
        paragraphs: [
          'Voor iedereen die één of enkele lokale krassen heeft — van een parkeerkras tot een kraslijn van een verticaal geladen fietsdrager. Waar een volledige correctie de hele auto omvat, richten wij ons op het paneel: dezelfde werkwijze, dezelfde materialen, alleen kleiner.',
          'Een bijkomend voordeel: omdat we slechts één paneel behandelen, blijft de rest van uw lak onaangetast — met de daarbij horende dikte intact voor de toekomst.',
        ],
      },
      {
        id: 'grenzen',
        heading: 'Wat spot repair wél en niet kan',
        paragraphs: [
          'Spot repair verwijdert krassen in de blank lak-laag. Loopt een kras tot in de kleurlaag of de primer, dan is het nog steeds de moeite waard: vaak is de kras na correctie zoveel minder opvallend dat een spuitbeurt onnodig is. Is de kleur door de kras heen gebroken, dan verwijzen wij u eerlijk door naar een spuitbedrijf voor lakstift- of spuitwerk.',
          'Wij beoordelen dit altijd met de lakdiktemeter en met het blote oog onder inspectielicht, en geven u vooraf een eerlijk advies over wat haalbaar is.',
        ],
      },
      {
        id: 'planning',
        heading: 'Snel geregeld in de studio',
        paragraphs: [
          'Spot repair is doorgaans op één dag klaar, en kan vaak tussendoor gepland worden. Combineer het met een wasbeurt of een coating op het betreffende paneel, en uw auto vertrekt weer beschermde dan hij binnenkwam.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Hoe diep mag een kras zijn voor spot repair?',
        answer: 'Zolang de kras in de blank lak-laag zit, is hij te corrigeren. Zit hij in de kleur of primer, dan kan wij vaak de zichtbaarheid sterk verminderen, maar volledig verwijderen zonder spuiten is niet mogelijk. Met de lakdiktemeter bepalen wij dat vooraf.',
      },
      {
        question: 'Kost spot repair veel minder dan een volledige correctie?',
        answer: 'Ja, omdat wij alleen het getroffen paneel behandelen. Dat scheelt niet alleen geld maar ook tijd en lakverlies op de rest van de auto. Voor één of twee lokale krassen is het bijna altijd de slimste keuze.',
      },
      {
        question: 'Ziet u na spot repair een verschil tussen oud en nieuw lak?',
        answer: 'Nee. Wij passen dezelfde polijststappen toe als bij een volledige correctie, met de finishstap tot slot. Na de afsluiting is er geen zichtbare overgang tussen het gecorrigeerde paneel en de rest.',
      },
      {
        question: 'Kunnen jullie krassen op kunststof bumpers behandelen?',
        answer: 'Lichte krasjes in gelakte bumpers wel. Is de bumper uit kunststof zonder laklaag en is de kras wit van het gevreeste materiaal, dan is verwarming of vervanging de enige oplossing — dat valt buiten detailing en dat vertellen wij u eerlijk.',
      },
    ],
  },
  'koplampen-polijsten-verzegelen': {
    metaTitle: 'Koplampen polijsten & herstellen Monster | Thijs Detailing',
    metaDescription: 'Doffe of vergeelde koplampen hersteld naar kristalhelder door Thijs Detailing in Monster, inclusief UV-verzegeling. Veiliger rijden en een jongere auto. Plan afspraak.',
    keywords: 'koplampen polijsten Monster, koplamp herstellen Westland, vergeelde koplampen, koplamp coating Zuid-Holland, Thijs Detailing',
    subheading: 'Verweerde, doffe of vergeelde koplampen verminderen uw zicht in het donker en laten uw auto ouder lijken dan hij is. Wij polijsten de lens terug naar kristalhelder en verzegelen met een duurzame UV-coating.',
    benefits: [
      'Volledig herstel van doffe en vergeelde lenzen',
      'Meer lichtopbrengst en veiliger zicht in het donker',
      'UV-beschermende coating tegen opnieuw vergelen',
      'Ook achterlichten en mistlampen mogelijk',
      'Snel resultaat, vaak op dezelfde dag',
    ],
    sections: [
      {
        id: 'waarom',
        heading: 'Waarom koplampen dof worden',
        paragraphs: [
          'Koplampen zijn van polycarbonaat, een stevig maar UV-gevoelig kunststof. Fabrieksmatig zijn zij gecoat, maar die coating slijt na jaren zon, zandstralen en carwash. Het kunststof oxideert en wordt geel of melkachtig: uw lampen geven minder licht, en de kijk op de auto veroudert mee.',
          'In Nederland is het bovendien een onderwerp bij de APK: een doffe koplamp kan tot afkeuring leiden. Polijsten lost dat op vóórdat het zover is.',
        ],
      },
      {
        id: 'proces',
        heading: 'Ons herstelproces',
        paragraphs: [
          'Wij schuren de lens met oplopende korreligheid tot de oxideerlaag volledig weg is, polijsten daarna met steeds fijner middelen tot glashelderheid, en sluiten af met een UV-coating die het kunststof opnieuw beschermt. Zonder die laatste stap vergeelt de lens binnen enkele maanden opnieuw — met onze coating houdt u het resultaat jaren.',
        ],
        bullets: [
          'Oxideerlaag volledig weggeschuurd, niet alleen ingevet',
          'Polijststappen tot kristalheldere lens',
          'UV-coating als slotbeurt tegen opnieuw vergelen',
          'Ook achterlichten, mistlampen en knipperlampen',
        ],
      },
      {
        id: 'resultaat',
        heading: 'Direct zichtbaar, direct veiliger',
        paragraphs: [
          'Het verschil is meteen zichtbaar: heldere lens, scherpere lichtbundel, jongere auto. Het is een van de goedkoopste manieren om een occasion of een verwaarloosde leaseauto jaren jonger te laten ogen — en een vast onderdeel van onze verkoopklaar- en Signature Detail behandelingen.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Hoe lang blijft het resultaat?',
        answer: 'Met onze UV-coating reken u op enkele jaren heldere lenzen. Zonder coating is een gepolijste lens binnen enkele maanden weer doof — daarom is de verzegeling bij ons geen optie maar standaard.',
      },
      {
        question: 'Kunnen krassen in de koplamp ook weg?',
        answer: 'Lichte krasjes en slaapschade ja, die gaan mee in de schuurstappen. Diepe gaatjes of barsten in het kunststof zelf zijn blijvend; dan adviseren wij vervanging van de lens of de unit.',
      },
      {
        question: 'Moet ik hiervoor een hele dag naar de studio?',
        answer: 'Nee, een set koplampen is doorgaans binnen twee tot drie uur klaar. U kunt wachten in de buurt of de auto later ophalen — wij plannen het met u in.',
      },
      {
        question: 'Help koplamp polijsten ook bij de APK?',
        answer: 'Ja. Een doffe koplamp kan tot afkeuring leiden omdat de lichtsterkte onder de norm zakt. Polijsten herstelt de lichtopbrengst en de lens, en voorkomt dat u voor een eenvoudig probleem een nieuwe koplamp moet kopen.',
      },
    ],
  },
  'keramische-coating-lak': {
    metaTitle: 'Keramische coating aanbrengen Monster | Thijs Detailing',
    metaDescription: 'SiO₂ keramische coating op uw lak door Thijs Detailing in Monster. Jarenlange hydrofobe bescherming en diepe glans. Vraag een inspectie en offerte aan.',
    keywords: 'keramische coating Monster, glascoating Westland, SiO2 coating auto, auto lak bescherming Zuid-Holland, Thijs Detailing',
    subheading: 'Een SiO₂ keramische coating vergrendelt uw gecorrigeerde lak achter een keiharde, hydrofobe laag die jaren meegaat. Water parelt af, vuil hecht minder en uw auto behoudt diepglans — was na was.',
    benefits: [
      'Keuze uit coating-varianten met verschillende standtijd',
      'Voorbereiding met decontaminatie en polish inbegrepen',
      'Hydrofoob effect: water en vuil rollen af',
      'Bescherming tegen UV, pekel, vogelpoep en chemicaliën',
      'Onderhoudsadvies en onderhoudskaart bij aflevering',
    ],
    sections: [
      {
        id: 'wat',
        heading: 'Wat is een keramische coating?',
        paragraphs: [
          'Een keramische coating is een vloeibaar silica-polymeer dat op de lak uithardt tot een vaste, doorzichtige laag. Die laag bindt zich moleculair met de lak en is veel harder en duurzamer dan wax of sealant: waar wax na weken verdwijnt, houdt een coating jaren stand.',
          'Het grote effect is hydrofoob: water wordt tot strakke parels gevormd die van het paneel rollen en vuil meenemen. Uw auto blijft langer schoon en wast makkelijker.',
        ],
      },
      {
        id: 'voorbereiding',
        heading: 'Voorbereiding bepaalt de levensduur',
        paragraphs: [
          'Een coating is maar zo goed als de lak eronder. Daarom begint elke coating bij ons met een volledige decontaminatie en een polish die de lak in conditie brengt. Coating over swirls betekent: jarenlang genieten van swirls, dus die halen wij er eerst uit.',
          'Na de polish ontvetten wij de lak met een isopropanol-mix, zodat de coating op kaal, vetvrij oppervlak hecht. Vandaar dat een coating bij ons geen losse dienst is maar een behandeling van een dag of meer.',
        ],
      },
      {
        id: 'onderhoud',
        heading: 'Onderhoud na de coating',
        paragraphs: [
          'Een coating vervangt verzorging niet, zij maakt het makkelijker. Wij geven u een onderhoudskaart mee: hoe vaak u wast, welke producten veilig zijn en wanneer een onderhoudsbeurt bij ons in de studio uw coating weer op peil brengt. Bij correct onderhoud haalt u de volledige standtijd uit de laag.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Hoe lang gaat een keramische coating mee?',
        answer: 'Afhankelijk van de gekozen variant en het onderhoud: van ongeveer twee tot vijf jaar of meer. Wij vertellen u bij de inspectie eerlijk wat u van elke variant mag verwachten in uw gebruik — buiten stallen of in een garage maakt een verschil.',
      },
      {
        question: 'Maakt een coating mijn auto krasvrij?',
        answer: 'Nee. Een coating is hard maar niet krasbestendig tegen steenslag of een wasborstel. Wat zij wél doet: lichte krasjes uit het dagelijkse gebruik (een doek, een struik langs de portier) minder snel maken, en het wassen veiliger maken doordat vuil minder vasthecht.',
      },
      {
        question: 'Kan ik over een bestaande coating heen coaten?',
        answer: 'Niet zinvol. Coating hecht op kaal lak, niet op een oude laag. Wij verwijderen de oude coating met decontaminatie en polish vóórdat wij opnieuw aanbrengen — daarom is coating onderhoudsbeurt periodiek een beter verhaal dan stapelen.',
      },
      {
        question: 'Wat kost een keramische coating?',
        answer: 'Die prijs hangt af van de coating-variant, de staat van de lak en de omvang van het voertuig. Na een gratis inspectie met lakdiktemeting krijgt u een vaste prijs vooraf — inclusief voorbereiding, coating en onderhoudsadvies.',
      },
    ],
  },
  'velgencoating-remklauwcoating': {
    metaTitle: 'Velgencoating & remklauwcoating Monster | Thijs Detailing',
    metaDescription: 'Hittebestendige keramische velgen- en remklauwcoating door Thijs Detailing in Monster. Bescherming tegen remstof en pekel, jaar in jaar uit. Plan uw afspraak.',
    keywords: 'velgencoating Monster, remklauw coating Westland, velgen beschermen, keramische coating velgen Zuid-Holland, Thijs Detailing',
    subheading: 'Velgen en remklauwen vangen het meeste vuil en de meeste warmte van uw auto. Een hittebestendige keramische coating houdt remstof en pekel van het velglak en houdt uw remwerk in kleur — jaar in jaar uit.',
    benefits: [
      'Hittebestendige coating specifiek voor velgen en remklauwen',
      'Bescherming tegen remstof, pekel en strooizout',
      'Makkelijker wassen: vuil hecht minder vast',
      'Ook de binnenkant van de velg behandeld',
      'Combineerbaar met lak- en glascoating',
    ],
    sections: [
      {
        id: 'waarom',
        heading: 'Waarom velgen en remklauwen extra bescherming nodig hebben',
        paragraphs: [
          'Uw velgen vangen continu remstof op dat door de warmte van het remmen inbrandt in het velglak. Remklauwen worden bovendien heet genoeg om gewone wax of sealant meteen te vernietigen. En in de winter komt daar pekel en strooizout bij dat aluminium en velglak aantast.',
          'Een velgencoating is daarom geen luxe maar voor een auto met gevoelige velgen een voorraadbescherming: het voorkomt de grijze waas en de etsvlekken die anders onomkeerbaar zijn.',
        ],
      },
      {
        id: 'proces',
        heading: 'Ons coatingproces',
        paragraphs: [
          'Wij demonteren de wielen, reinigen en decontamineren velg en wielkast volledig — ook de binnenkant van de velg. Na ontvetting brengen wij de hittebestendige coating aan op velg en remklauw en laten die uitharden. Het resultaat is een gladde, afstotende laag die remstof minder kans geeft om in te branden.',
        ],
        bullets: [
          'Wielen los voor behandeling van binnen- én buitenkant',
          'Wielkasten meegenomen in de reiniging',
          'Hittebestendige coating op remklauwen',
          'Uithardingstijd gerespecteerd vóór aflevering',
        ],
      },
      {
        id: 'onderhoud',
        heading: 'Onderhoud en standtijd',
        paragraphs: [
          'Met een velgencoating volstaat doorgaans een vochtige microvezel of een rustige wasbeurt om remstof te verwijderen. Wij adviseren een coating-onderhoudsbeurt één keer per jaar om de laag op peil te houden en de standtijd te maximaliseren.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Kan ik ook alleen mijn velgen laten coaten?',
        answer: 'Ja, velgencoating is een losse behandeling. Maar combineer met lak- of glascoating is voordeliger, omdat de voorbereiding en de studietaid gedeeld worden. Vraag naar de combinatieprijs.',
      },
      {
        question: 'Hoe lang gaat een velgencoating mee?',
        answer: 'Reken op twee tot vijf jaar afhankelijk van de coating-variant, het gebruik van de auto en het onderhoud. Bij sportief rijden met veel remhitte adviseren wij een jaarlijkse controle of onderhoudsbeurt.',
      },
      {
        question: 'Werkt het ook op gesmede of gepolijste velgen?',
        answer: 'Ja, zolang het oppervlak intact is. Is een velg al aangetast door ingebrande remstof of etsvlekken, dan corrigeren wij dat eerst door polijsten of decontaminatie — is het velglak doorbroken, dan moet de velg eerst opnieuw gelakt worden.',
      },
      {
        question: 'Verandert de coating de kleur of glans van mijn velg?',
        answer: 'Nee. De coating is doorzichtig en verandert niets aan de kleur of afwerking. Wat u ziet, is uw velg zoals hij uit de fabriek komt — alleen langer.',
      },
    ],
  },
  'glascoating-ruiten': {
    metaTitle: 'Glascoating op ruiten Monster | Thijs Detailing',
    metaDescription: 'Waterafstotende glascoating op alle ruiten door Thijs Detailing in Monster. Optimaal zicht bij regen, minder ruitenwissers. Vraag vandaag een afspraak.',
    keywords: 'glascoating ruiten Monster, waterafstotende ruiten, ruiten coating Westland, zicht regen auto Zuid-Holland, Thijs Detailing',
    subheading: 'Een hydrofobe glascoating laat regen van uw voorruit rollen bij snelheid — zonder ruitenwissers. Minder spiegeling in de nacht, minder ijsvorming in de winter en scherper zicht bij elke rit in de regen.',
    benefits: [
      'Alle ruiten behandeld: voorruit, zijruiten en achterruit',
      'Regen rolt af bij snelheid, minder wissers nodig',
      'Minder ijsvorming en ijs blijft makkelijker los',
      'Slijtvastheid van maanden tot meer dan een jaar',
      'Veiliger rijden bij nacht en slecht weer',
    ],
    sections: [
      {
        id: 'werkt',
        heading: 'Hoe een glascoating werkt',
        paragraphs: [
          'Glas lijkt glad maar is microscopisch poreus: water verspreidt zich erover in een film die uw zicht verstoort en bij vorst vastvriest. Een glascoating vult die poriën en maakt het oppervlak hydrofoob: water wordt tot strakke parels gevormd die bij snelheid van de ruit rollen.',
          'Het verschil merkt u vooral op de snelweg bij regen: zonder wissers ziet u scherp, omdat het water niet meer als film over de ruit ligt. In de winter hecht ijs minder vast en kunt u het makkelijker verwijderen.',
        ],
      },
      {
        id: 'aanbrengen',
        heading: 'Aanbrengen vergt kaal glas',
        paragraphs: [
          'De coating hecht alleen op echt kaal glas: elke film van wax, ruitensproeier-vet of oude waterafstoters moet er eerst af. Wij polijsten de ruiten met een glasreiniger en cerium-techniek waar nodig, ontvetten, en brengen daarna de coating aan. Is dat niet gebeurd, dan flasht de coating en verdwijnt het effect in weken.',
        ],
        bullets: [
          'Ruiten gepolijst en ontvet vóór de coating',
          'Ook de zijruiten en achterruit behandeld',
          'Uithardingstijd gerespecteerd vóór aflevering',
          'Onderhoudsadvies om de standtijd te maximaliseren',
        ],
      },
      {
        id: 'onderhoud',
        heading: 'Onderhoud en opfrissen',
        paragraphs: [
          'De hydrofobe werking vermindert langzaam door wisserslijtage en vuil. Met het juiste glasreiniger-onderhoud houdt u het effect maandenlang vast, en met een korte opfrisbeurt bij ons in de studio is het effect weer als nieuw. Vraag naar het onderhoudsadvies bij aflevering.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Moet ik mijn ruitenwissers nog gebruiken?',
        answer: 'Bij lichte regen en snelheid boven zo\u2019n 70 km/u rollet het water vanzelf af. Bij stilstaan, lage snelheid of bakregen gebruikt u gewoon uw wissers. Veel klanten merken dat zij ze significant minder nodig hebben dan vóór de coating.',
      },
      {
        question: 'Hoe lang blijft de glascoating werken?',
        answer: 'Afhankelijk van de productkeuze en het wissersgebruik: van enkele maanden tot meer dan een jaar op de voorruit, en langer op zijruiten. Met correct onderhoud verlengt u de standtijd aanzienlijk.',
      },
      {
        question: 'Kan ik zelf een waterafstoter uit de winkel gebruiken?',
        answer: 'Die bestaan, maar hechten minder goed en geven bij nacht en tegelicht soms wazig of wapperend zicht. Onze professionele coating wordt kaal aangebracht en veroorzaakt dat niet. Bovendien behandelen wij ook de zijruiten, wat zelf vaak wordt vergeten.',
      },
      {
        question: 'Is glascoating ook voor de achterruit en zijruiten zinvol?',
        answer: 'Zeker: zijruiten met coating minder vers vuil en minder ijs, en op de achterruit rollet modderwater minder in de hoogte. Wij behandelen daarom standaard alle ruiten, niet alleen de voorruit.',
      },
    ],
  },
  'coating-onderhoudsbeurt': {
    metaTitle: 'Coating onderhoudsbeurt Monster | Thijs Detailing',
    metaDescription: 'Periodieke decontaminatie en booster-behandeling voor uw keramische coating door Thijs Detailing in Monster. Maximale standtijd van uw lakbescherming. Plan afspraak.',
    keywords: 'coating onderhoud Monster, keramische coating onderhoudsbeurt, coating booster Westland, lakbescherming onderhoud Zuid-Holland, Thijs Detailing',
    subheading: 'Een keramische coating houdt zijn eigenschappen het langst met periodiek onderhoud: decontaminatie, een zachte correctie waar nodig en een booster die de hydrofobe werking vernieuwt. Zo haalt u de volledige standtijd uit uw investering.',
    benefits: [
      'Decontaminatie zonder de coating te beschadigen',
      'Booster-behandeling vernieuwt de hydrofobe werking',
      'Vroege detectie van slijtage of beschadiging',
      'Onderhoudsrapport met toestand van de coating',
      'Ideaal één keer per jaar, het liefst in het voorjaar',
    ],
    sections: [
      {
        id: 'waarom',
        heading: 'Waarom een coating onderhoud nodig heeft',
        paragraphs: [
          'Een coating is duurzaam maar niet onsterfelijk: vuil, wasstraat-chemicaliën en hard water slijten de bovenste laag langzaam af. Zonder onderhoud vermindert de hydrofobe werking in de loop van de jaren, tot de coating deels zijn functie verliest — lang vóór de opgegeven standtijd bereikt is.',
          'Een onderhoudsbeurt brengt die werking terug: wij decontamineren het oppervlak met coating-veilige middelen, verwijderen wat zich heeft vastgezet, en brengen een booster aan die de bovenste laag vernieuwt.',
        ],
      },
      {
        id: 'wat',
        heading: 'Wat wij doen tijdens de beurt',
        paragraphs: [
          'Wij inspecteren eerst de staat van de coating per paneel, meten waar nodig de waterafstoting en adviseren over de aanpak. Daarna volgt de reiniging, de decontaminatie en de booster — plus een kort rapport met de toestand van uw coating en het advies voor het komende jaar.',
        ],
        bullets: [
          'Inspectie van coating per paneel',
          'Coating-veilige decontaminatie en reiniging',
          'Booster-behandeling voor hydrofobe werking',
          'Onderhoudsrapport en advies mee',
        ],
      },
      {
        id: 'planning',
        heading: 'Wanneer plannen?',
        paragraphs: [
          'Wij adviseren één keer per jaar, het liefst in het voorjaar na de winter met pekel en strooizout. Heeft u een coating van ons gekocht, dan vindt u de eerste onderhoudsbeurt in uw onderhoudskaart — en is de beurt vaak tegen een gunstiger tarief dan een losse beurt.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Kan ik mijn gecoate auto zelf wassen?',
        answer: 'Zeker, met de juiste methode: twee-emmersmethode of snow foam, microvezel waswanten en droog zonder wrijven. Wat u moet vermijden zijn automatische wasstraten met borstels — die zijn de grootste vijand van elke lakbescherming, coating inbegrepen.',
      },
      {
        question: 'Hoe weet ik of mijn coating onderhoud nodig heeft?',
        answer: 'Een simpele test: spuit water op de motorkap. Vormen zich strakke parels die van het paneel rollen, dan is de coating in orde. Blijft het water als film liggen, dan is de bovenste laag verzadigd en is een onderhoudsbeurt nodig.',
      },
      {
        question: 'Verlengt een onderhoudsbeurt de levensduur van mijn coating?',
        answer: 'Ja. Door de bovenste laag te vernieuwen met een booster voorkomt u dat de coating vroegtijdig slijt. Klanten die jaarlijks onderhoud laten doen halen doorgaans de volledige opgegeven standtijd, en vaak meer.',
      },
      {
        question: 'Kan ik een onderhoudsbeurt ook krijgen op een coating van een ander bedrijf?',
        answer: 'Ja. Wij werken met coating-veilige producten die op elke keramische coating passen. Tijdens de inspectie zien wij meteen wat de staat is en wat uw coating nodig heeft — ook als wij de oorspronkelijke behandeling niet hebben uitgevoerd.',
      },
    ],
  },
  'complete-interieur-dieptereiniging': {
    metaTitle: 'Interieur dieptereiniging Monster | Thijs Detailing',
    metaDescription: 'Complete interieur dieptereiniging: stofzuigen, stomen en elke kier door Thijs Detailing in Monster. Een fris interieur in fabrieksstaat. Plan uw afspraak.',
    keywords: 'interieur reinigen auto Monster, autopoetsen interieur Westland, stoomreiniging auto, cockpit dieptereiniging Zuid-Holland, Thijs Detailing',
    subheading: 'Stof in de ventilatie, kruimels in de kieren, vlekken in de bekleding: een auto-interieur raakt dieper vervuild dan een handdoek kan halen. Met stoom, extractie en detailkwasten brengen wij het complete interieur terug naar fabrieksstaat.',
    benefits: [
      'Stofzuigen inclusief kofferbak en onder de stoelen',
      'Stoomreiniging van kunststof, knoppen en ventilatie',
      'Detailkwasten voor kieren, naden en roosters',
      'Glasreiniging binnen en buiten zonder strepen',
      'Frisse geur zonder masking-parfum',
    ],
    sections: [
      {
        id: 'waarom',
        heading: 'Waarom een stofzuiger niet genoeg is',
        paragraphs: [
          'Een snelle stofzuigbeurt haalt het zichtbare vuil weg, maar niet het vaste vet op de knoppen, de aanslag in de ventilatieslurven of de vlek die zich in de bekleding heeft vastgezet. Na verweide tijd ruikt uw auto naar die onzichtbare laag, ook al oogt hij redelijk schoon.',
          'Complete dieptereiniging pakt die laag aan: stoom lost vet en aanslag op, extractie haalt vloeibaar vuil uit de bekleding, en detailkwasten komen in de kieren waar geen doek bij kan.',
        ],
      },
      {
        id: 'proces',
        heading: 'Ons interieurproces',
        paragraphs: [
          'Wij beginnen met alles wat los zit: matten, opbergvakken, kofferbak. Dan volgt de diepte: stoelen verschuiven en gestoomd, tapijt en bekleding geëxtraheerd waar nodig, kunststof en leder met elk een eigen reiniging, en de ruiten als afsluiting binnen en buiten.',
        ],
        bullets: [
          'Stoom op kunststof, knoppen, stuur en schakelpook',
          'Ventilatieroosters en sluiten met detailkwasten',
          'Tapijt en stoelen geëxtraheerd bij vlekken',
          'Kunststof met matte finish, geen vetglans',
        ],
      },
      {
        id: 'combineren',
        heading: 'Combineer met leder of bekleding-extractie',
        paragraphs: [
          'Heeft uw auto lederen bekleding, dan adviseren wij de lederbehandeling erbij: reiniging, voeding en bescherming. Zitten er vlekken in stoffen bekleding of tapijt, dan is extractie de oplossing. Beide zijn los te boeken of onderdeel van de grotere pakketten.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Hoe lang duurt een complete interieurdieptereiniging?',
        answer: 'Reken op drie tot vijf uur afhankelijk van de omvang van de auto en de vervuiling. Met extractie van stoelen of tapijt erbij kan het een dag zijn. Wij geven vooraf een realistische inschatting.',
      },
      {
        question: 'Wordt mijn interieur nat na de behandeling?',
        answer: 'Bij extractie van bekleding of tapijt is dat deels zo, maar wij drogen na met stofzuigers en perslucht en laten de auto voldoende uitharden vóór aflevering. U krijgt de auto pas terug als hij droog en fris ruikt.',
      },
      {
        question: 'Verwijderen jullie ook sigaretten- of huisdierruik?',
        answer: 'Stoomreiniging en extractie verwijderen de bron van veel geuren. Voor diepgewortelde geuren zoals rook adviseren wij een ozonbehandeling of een specialistische geurbehandeling — die kunnen wij niet in de studio garanderen en wij verwijzen u eerlijk door als het nodig is.',
      },
      {
        question: 'Kunnen jullie kruimels en vuil onder de stoelen halen?',
        answer: 'Ja. Stoelen verschuiven of demonteren waar nodig hoort bij de behandeling: wij komen bij de rails, de kieren en de tapijtondergrond die normaal onzichtbaar blijft. Dat is precies het verschil met een snelle stofzuigbeurt.',
      },
    ],
  },
  'stoelbekleding-tapijt-extractie': {
    metaTitle: 'Stoelbekleding & tapijt reinigen Monster | Thijs Detailing',
    metaDescription: 'Vlekken en ingetrokken vervuiling uit stoelbekleding, tapijt en vloermatten geëxtraheerd door Thijs Detailing in Monster. Fris en vlekvrij resultaat. Vraag offerte.',
    keywords: 'autostoelen reinigen Monster, tapijt auto reinigen Westland, vlekken bekleding verwijderen, extractie auto interieur Zuid-Holland, Thijs Detailing',
    subheading: 'Koffievlekken, modder, zweet en spetters zetten zich in stoelbekleding en tapijt vast waar een doek nooit bij komt. Met sproei-extractie halen wij het vuil uit de vezel in plaats van het eroverheen te wrijven.',
    benefits: [
      'Sproei-extractie haalt vuil uit de vezel',
      'Stoelen, achterbank, tapijt en vloermatten',
      'Vlekbehandeling vóór extractie voor hardnekkige gevallen',
      'Nadrogen met krachtige extractors en ventilatie',
      'Geen vetglans, geen overstroomde bekleding',
    ],
    sections: [
      {
        id: 'extractie',
        heading: 'Wat is sproei-extractie?',
        paragraphs: [
          'Extractie spuit reinigingsvloeistof in de vezel en zuigt het met het opgeloste vuil direct weer op. Het vuil gaat dus uit de bekleding, in de machine — in plaats van er dieper in te worden gewreven met een doek of borstel. Dat is de reden waarom extractie vlekken haalt die wrijven alleen groter maakt.',
          'Vóór de extractie behandelen wij hardnekkige vlekken met een specifiek vlekkenmiddel dat past bij de soort vlek: tannine van koffie, eiwit van melk of modder vragen elk een andere aanpak.',
        ],
      },
      {
        id: 'proces',
        heading: 'Onze werkwijze',
        paragraphs: [
          'Wij behandelen stoelen, achterbank, tapijt en vloermatten afzonderlijk. Vloermatten gaan buiten de auto door de behandeling, zodat wij ze volledig kunnen uitspelen en drogen. Daarna drogen wij alles met krachtige extractors en ventilatie tot de bekleding droog en fris is.',
        ],
        bullets: [
          'Vlekdiagnose vóór elke behandeling',
          'Extractie paneel voor paneel, niet nat spuiten maar gecontroleerd',
          'Vloermatten los behandeld en gedroogd',
          'Volledig nadrogen vóór aflevering',
        ],
      },
      {
        id: 'resultaat',
        heading: 'Wat u merkt na de behandeling',
        paragraphs: [
          'Vlekken zijn weg of sterk verminderd, de bekleding voelt fris en niet vet aan, en de auto ruikt neutraal — niet naar parfum maar naar schoon. Combineer met de complete interieurdieptereiniging voor het volledige resultaat, of boek het los voor één of twee stoelen met vlekken.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Gaan alle vlekken weg?',
        answer: 'De meeste wel. Sommige vlekken — zoals bleek of inkt die de vezel heeft gekleurd — zijn geen vervuiling maar kleurverlies, en dat is niet te extraheren. Wij geven vóór de behandeling aan wat realistisch is, zodat u geen verrassingen krijgt.',
      },
      {
        question: 'Kunnen jullie ook lederen stoelen behandelen?',
        answer: 'Leder vraagt een eigen behandeling met reiniger en voeding in plaats van extractie. Die bieden wij los aan als lederbehandeling — of als onderdeel van de grotere pakketten. Bij combi-bekleding behandelen wij elk materiaal op zijn eigen manier.',
      },
      {
        question: 'Hoe lang moet mijn auto drogen na extractie?',
        answer: 'Wij drogen na met extractors en ventilatie, en laten de auto voldoende uitharden vóór aflevering. Reken dat u de eerste uren na ophalen het raam een slag open laat voor de laatste rest vocht.',
      },
      {
        question: 'Helpt extractie ook tegen geuren?',
        answer: 'Bij geuren die in de bekleding zitten — zoals melk, modder of huisdierongevallen — haalt extractie de bron weg en verdwijnt de geur mee. Zit de geur in de luchtinstallatie of in het systeem, dan is een specialistische geurbehandeling nodig. Wij vertellen u eerlijk wat wat is.',
      },
    ],
  },
  'lederen-bekleding-leercoating': {
    metaTitle: 'Leder reinigen, voeden & beschermen Monster | Thijs Detailing',
    metaDescription: 'Lederen bekleding gereinigd, gevoed en beschermd met leercoating door Thijs Detailing in Monster. Originele matte finish en bescherming tegen slijtage. Plan afspraak.',
    keywords: 'leder auto reinigen Monster, leercoating Westland, lederen stoelen onderhoud, leder beschermen auto Zuid-Holland, Thijs Detailing',
    subheading: 'Leder droogt uit, glanst op de instap en verkleurt waar u hem het meest aanraakt. Reiniging, voeding en bescherming houden het zacht, mat en in originele kleur — de treatment die uw interieur jaren jonger houdt.',
    benefits: [
      'Reiniging die vuil en oude verzorgingslagen verwijdert',
      'Voeding die het leder van binnenuit soepel houdt',
      'Bescherming tegen instapslijtage en UV-verkleuring',
      'Matte originele finish in plaats van vetglans',
      'Ook stuur, schakelpook en armsteun meegenomen',
    ],
    sections: [
      {
        id: 'waarom',
        heading: 'Waarom leder verzorging nodig heeft',
        paragraphs: [
          'Autoleder is geloosd en geverfd, en verliest met de jaren zijn vetgehalte door zon, warmte en gebruik. Eerst wordt het dof, dan voelt het droog aan, en op de plekken waar u instapt en vasthoudt slijt de kleurlaag zichtbaar af. Dat proces is niet te keren — maar wel aanzienlijk te vertragen.',
          'Het probleem van de meeste huishoudelijke leermiddelen: zij leggen een glanslaag op het leder in plaats van het te voeden. Het oogt vet, stof blijft hangen en de voeding komt niet waar hij moet zijn: in het leder.',
        ],
      },
      {
        id: 'proces',
        heading: 'Onze lederbehandeling',
        paragraphs: [
          'Wij reinigen met een schuimreiniger en zachte borstels die het vuil en de oude glanslagen uit de structuur halen zonder de kleurlaag aan te tasten. Daarna voeden wij het leder zodat het van binnenuit weer vet opneemt, en sluiten af met een bescherming die tegen UV en instapslijtage beschermt — met matte originele afwerking.',
        ],
        bullets: [
          'Reiniging met schuim en zachte borstels per vlak',
          'Voeding ingewerkt en uitgelekt, geen vetlaag',
          'Bescherming tegen UV en slijtage op instapzones',
          'Stuur, pook, armsteun en instaplijsten meegenomen',
        ],
      },
      {
        id: 'onderhoud',
        heading: 'Onderhoud na de behandeling',
        paragraphs: [
          'Wij adviseren een lichte lederreiniging elke drie tot zes maanden en een volledige voedingsbeurt één keer per jaar. Bij een auto die dagelijks buiten in de zon staat kunt u dat verzwaren; in een garage heeft u er minder aan. Wij geven het onderhoudsadvies mee bij aflevering.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Verwijdert behandeling de slijtage op mijn bestuurdersstoel?',
        answer: 'Lichte dofheid en vuilaanslag verdwijnen. Is de kleurlaag al zichtbaar door Geschenken heen, dan is dat slijtage van het leder zelf: voeding en bescherming houden het verder tegen, maar het volledig onzichtbaar maken vraagt leerherstel door een specialist. Wij vertellen u eerlijk wat haalbaar is.',
      },
      {
        question: 'Wordt mijn leder glimmend van de behandeling?',
        answer: 'Nee. Wij werken met matte producten die intrekken in plaats van op te liggen. Het resultaat is het originele matte uiterlijk van gezond leder, niet de vetglans die huishoudelijke producten achterlaten.',
      },
      {
        question: 'Hoe vaak moet ik mijn leder laten behandelen?',
        answer: 'Eén keer per jaar een volledige behandeling is voor de meeste auto\u2019s voldoende, met tussendoor een lichte reiniging bij de interieurdieptereiniging. Staat uw auto veel in de zon of gebruikt u de stoelen intensief, dan adviseren wij vaker.',
      },
      {
        question: 'Kunnen jullie ook alcantara en stof behandelen?',
        answer: 'Alcantara en stof vragen een andere aanpak dan leder en worden door ons apart behandeld: reiniging en bescherming met daarop afgestemde producten. In één interieur behandelen wij elk materiaal op zijn eigen manier.',
      },
    ],
  },
  'verkoopklaar-showroomklaar-maken': {
    metaTitle: 'Auto verkoopklaar maken Monster | Thijs Detailing',
    metaDescription: 'Uw auto verkoopklaar of showroomklaar gemaakt door Thijs Detailing in Monster. Maximale restwaarde en overtuigende presentatie op foto en bezichtiging. Plan afspraak.',
    keywords: 'auto verkoopklaar maken Monster, showroomklaar Westland, occasion detailing, auto klaarmaken verkoop Zuid-Holland, Thijs Detailing',
    subheading: 'Een koper beslist binnen enkele seconden — op foto en bij bezichtiging. Met de verkoopklaar-behandeling presenteert u uw auto in nieuwstaat: gecorrigeerde lak, fris interieur, heldere koplampen en een motorruimte die meekomt.',
    benefits: [
      'Lakcorrectie op basis van de staat van de auto',
      'Interieur dieptereiniging in fabrieksstaat',
      'Koplampen gepolijst en verzegeld',
      'Motorruimte gereinigd en gedresd',
      'Overtuigend op foto, bij bezichtiging en inruil',
    ],
    sections: [
      {
        id: 'waarom',
        heading: 'Waarom detail het verschil maakt bij verkoop',
        paragraphs: [
          'Twee identieke auto\u2019s met dezelfde kilometerstand halen andere prijzen: degene die er verzorgd uitziet verkoopt sneller en hoger. Een koper ziet een doffe lak en een vies interieur als een teken van achterstallig onderhoud — ook al is de techniek in orde.',
          'Onze verkoopklaar-behandeling haalt die belemmering weg: de lak spiegelt, het interieur frist, de koplampen helder en het motorruimte netjes. Uw auto presenteert zichzelf vóórdat u een woord zegt.',
        ],
      },
      {
        id: 'inhoud',
        heading: 'Wat de behandeling inhoudt',
        paragraphs: [
          'Wij stemmen de behandeling af op de staat van uw auto en uw verkoopkoers: van een grondige polish en interieurdieptereiniging tot een volledige correctie met coating. Koplampen en motorruimte horen standaard bij de behandeling, omdat dat de twee onderdelen zijn die een koper als eerste beoordeelt.',
        ],
        bullets: [
          'Wäs, decontaminatie en polish afgestemd op de lak',
          'Interieur compleet: stofzuigen, stomen, glas',
          'Koplampen gepolijst en verzegeld',
          'Motorruimte gereinigd en gedresd',
        ],
      },
      {
        id: 'rendement',
        heading: 'Wat het u oplevert',
        paragraphs: [
          'Bij verkoop of inruil is de investering doorgaans ruim terugverdiend in de hogere verkoopprijs of inruilwaarde — en vaak verkoopt de auto ook nog sneller. Wilt u het maximale uit uw auto halen, dan is de Signature Detail met coating de beste investering: die bescherming blijft ook voor de volgende eigenaar zichtbaar in de lak.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Wat kost verkoopklaar maken?',
        answer: 'Dat hangt af van de staat van de auto en hoeveel correctie de lak nodig heeft. Na een gratis inspectie krijgt u een vaste prijs vooraf, afgestemd op de waardevermeerdering van uw specifieke auto.',
      },
      {
        question: 'Verkoopt mijn auto daarna ook echt sneller?',
        answer: 'Onze klanten ervaren dat wel: een auto die er verzorgd uitziet krijgt meer reacties en serieuzere bezichtigingen. Wij garanderen geen verkoopprijs, maar de presentatie is de enige factor die u zelf volledig in de hand heeft.',
      },
      {
        question: 'Moet ik de foto\u2019s ná de behandeling nemen?',
        answer: 'Ja, dat is precies het moment. Wij leveren de auto in een staat waarin daglichtfoto\u2019s hem op zijn best tonen — glans op de lak, heldere koplampen, fris interieur. Verkoop met foto\u2019s van vóór de behandeling is rendementsverlies.',
      },
      {
        question: 'Kan ik de behandeling ook voor inruil laten doen?',
        answer: 'Ja, en het loont: dealers en occasioneurs beoordelen uw auto mede op presentatie en onderhoudsgeschiedenis. Een verzorgde auto levert bij inruil doorgaans een betere band op dan dezelfde auto in verwaarloosde staat.',
      },
    ],
  },
  'nieuwe-auto-lakbescherming': {
    metaTitle: 'Nieuwe auto lakbescherming Monster | Thijs Detailing',
    metaDescription: 'Afleveringspakket voor uw nieuwe auto: lakcorrectie en keramische verzegeling op nieuwstaat door Thijs Detailing in Monster. Bescherm vanaf dag één. Vraag offerte.',
    keywords: 'nieuwe auto lakbescherming Monster, afleveringspakket auto Westland, coating nieuwe auto, lakbescherming nieuwaankoop Zuid-Holland, Thijs Detailing',
    subheading: 'Ook een fabrieksnieuwe auto heeft swirly afleveringsspoor van transport en dealerbehandeling. Ons afleveringspakket corrigeert die schade vóórdat u er erg in heeft en beschermt de lak vanaf dag één met coating.',
    benefits: [
      'Correctie van afleverings- en transportschade',
      'Lakdiktemeting als nulmeting voor de toekomst',
      'Keramische verzegeling vanaf dag één',
      'Velgen en glas meegenomen in de bescherming',
      'Onderhoudsadvies voor de eerste jaren',
    ],
    sections: [
      {
        id: 'waarom',
        heading: 'Waarom een nieuwe auto niet krasvrij is',
        paragraphs: [
          'Tussen fabriek en uw oprit reist een auto door transport, overslag en dealervoorbereiding. Onderweg en bij het afleveren wordt hij gewassen met borstels, gedroogd met verkeerde doeken en buiten gestald: het resultaat is een lak met lichte swirls en waskrassen — op een auto met nul kilometer.',
          'Die schade zit in de bovenste laklaag en is perfect te corrigeren zolang de lak vers is. Wacht u enkele jaren, dan komt daar slijtage bij en is de correctie minder compleet.',
        ],
      },
      {
        id: 'pakket',
        heading: 'Wat het afleveringspakket inhoudt',
        paragraphs: [
          'Wij meten de lak als nulmeting, corrigeren de afleveringsschade met de juiste polijststappen, en brengen daarna de keramische verzegeling aan op lak, velgen en glas. Uw auto begint zo aan zijn eerste dag met een beschermde, perfecte lak — in plaats van een afleveringsspoor dat u pas ziet als de zon erop schijnt.',
        ],
        bullets: [
          'Nulmeting van lakdikte per paneel',
          'Correctie van swirls en afleveringskrassen',
          'Keramische coating op lak, velgen en glas',
          'Onderhoudsadvies en onderhoudskaart',
        ],
      },
      {
        id: 'moment',
        heading: 'Wanneer plannen?',
        paragraphs: [
          'Het liefst zo snel mogelijk na aflevering, vóórdat de auto buiten, in de wasstraat of op langere reizen gaat. Wij plannen de behandeling binnen enkele weken na uw aflevering in — soms kan de auto direct van de dealer naar onze studio.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Is lakbescherming op een nieuwe auto niet overbodig?',
        answer: 'Het omgekeerde: het is de beste levensfase om te beschermen. De lak is vers en vrij van slijtage, zodat een correctie maximaal kan zijn en de coating op een perfecte ondergrond hecht. Vanaf dag één beschermen is goedkoper dan later corrigeren.',
      },
      {
        question: 'Verliest mijn auto hiermee fabrieksgarantie?',
        answer: 'Nee. Polijsten en coaten zijn behandelingsprocessen op de bestaande fabriekslak en vallen binnen normaal gebruik en onderhoud van de auto. Wij leveren na de behandeling een rapport met lakmeting dat u bij eventuele garantievragen kunt laten zien.',
      },
      {
        question: 'Kan ik ook alleen de coating laten aanbrengen zonder correctie?',
        answer: 'Dat raden wij af bij een nieuwe auto: dan coateert u de afleveringsschade vast voor jaren. De correctie is juist het deel van de behandeling dat de lak in nieuwstaat brengt. Zonder correctie betaalt u voor bescherming van swirls.',
      },
      {
        question: 'Hoe lang blijft de bescherming werken?',
        answer: 'Afhankelijk van de coating-variant en het onderhoud: van enkele jaren tot meer dan vijf. Met het onderhoudsadvies en een jaarlijkse onderhoudsbeurt bij ons haalt u de volledige standtijd eruit.',
      },
    ],
  },
  'auto-detailing-op-locatie': {
    metaTitle: 'Auto detailing op locatie Westland | Thijs Detailing',
    metaDescription: 'Professionele detailing aan huis of op uw bedrijf in Monster en omgeving door Thijs Detailing. Dezelfde kwaliteit als in de studio. Plan een afspraak op locatie.',
    keywords: 'auto detailing op locatie Monster, mobiele detailing Westland, poetser aan huis, detailing aan huis Zuid-Holland, Thijs Detailing',
    subheading: 'Niet elke auto kan naar de studio — of u wilt gewoon niet wachten. Met detailing op locatie komt dezelfde vakmanschap naar uw oprit, bedrijfsterrein of stallung: dezelfde producten, dezelfde procedures, uw eigen omgeving.',
    benefits: [
      'Eigen stroom en water op locatie geregeld',
      'Ook bedrijfterreinen en wagenparken',
      'Dezelfde producten en procedures als in de studio',
      'Ideaal voor meerdere auto\u2019s op één adres',
      'Planning in overleg, ook buiten kantooruren',
    ],
    sections: [
      {
        id: 'voor-wie',
        heading: 'Voor wie is detailing op locatie?',
        paragraphs: [
          'Voor particulieren die hun auto niet naar Monster kunnen of willen brengen, en voor bedrijven met meerdere auto\u2019s op één adres: een leasepark, een collectie, een dealerauto\u2019s of een wagenpark dat periodiek verzorgd moet worden. Op locatie zijn wij efficiënt wanneer er meerdere voertuigen in één beurt kunnen.',
          'Niet elke behandeling is geschikt voor locatie: een volledige lakcorrectie of coating vraagt stofvrije omstandigheden en gecontroleerde uitharding. Wij geven vooraf eerlijk aan wat op uw locatie haalbaar is en wat beter in de studio gebeurt.',
        ],
      },
      {
        id: 'mogelijk',
        heading: 'Wat op locatie mogelijk is',
        paragraphs: [
          'Wassen en drogen, interieurreiniging, velgendetailing, koplampen en onderhoudsbeurten zijn op locatie prima uit te voeren. Voor correctie en coating adviseren wij de studio in Monster: daar regelen wij het licht, de stofvrijheid en de uitharding die het resultaat verdient.',
        ],
        bullets: [
          'Handwas en decontaminatie op locatie',
          'Interieurreiniging en bekleding-extractie',
          'Velgendetailing en onderhoud',
          'Wagenpark- en fleetonderhoud periodiek',
        ],
      },
      {
        id: 'planning',
        heading: 'Planning en tarieven',
        paragraphs: [
          'Wij plannen op locatie in overleg, ook buiten kantooruren voor bedrijven die overdag niet kunnen. De reistijd binnen ons werkgebied is bij de prijs inbegrepen; buiten het werkgebied rekenen wij een reistoeleg die wij vooraf aangeven. Vraag naar de mogelijkheden voor uw adres.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Hebben jullie stroom en water nodig op locatie?',
        answer: 'Wij reizen met eigen voorzieningen: een watervoorziening en stroom voor onze machines. Heeft u stroom in de buurt van de auto, dan gebruiken wij die graag. Water uit uw kraan is welkom maar niet vereist.',
      },
      {
        question: 'Kunnen jullie ook een coating op locatie aanbrengen?',
        answer: 'Wij adviseren dat niet: een coating heeft een stofvrije omgeving en gecontroleerde uitharding nodig, en een oprit of bedrijfshal biedt dat zelden. Voor coating adviseren wij de studio in Monster; alle overige behandelingen kunnen op locatie.',
      },
      {
        question: 'Reizen jullie ook buiten het Westland?',
        answer: 'Ons kernwerkgebied is Monster, het Westland en Den Haag en omstreken. Buiten dat gebied werken wij op aanvraag met een reistoeleg die wij vooraf aangeven. Vraag naar de mogelijkheden voor uw locatie.',
      },
      {
        question: 'Kan ik een vast onderhoudsritme afspreken?',
        answer: 'Ja, dat is juist handig voor wagenparken en collecties: wij komen periodiek langs voor was, interieur en onderhoud, zodat uw auto\u2019s er altijd verzorgd bij staan. Wij maken een onderhoudsplan op maat van uw aantal voertuigen en gebruik.',
      },
    ],
  },
  'oldtimer-sportwagen-detailing': {
    metaTitle: 'Oldtimer & sportwagen detailing Monster | Thijs Detailing',
    metaDescription: 'Gespecialiseerde detailing voor oldtimers en sportwagens door Thijs Detailing in Monster. Lakdiktemeting en een op maat afgestemde behandeling. Plan inspectie.',
    keywords: 'oldtimer detailing Monster, sportwagen detailing Westland, klassieker lakverzorging, exclusieve auto detailing Zuid-Holland, Thijs Detailing',
    subheading: 'Een oldtimer of sportwagen vraagt een andere hand dan een leaseauto: dunne of herstelde lakken, originele afwerkingen en materialen die je niet zomaar aanraakt. Wij behandelen deze auto\u2019s met de metrologie en geduld die zij verdienen.',
    benefits: [
      'Lakdiktemeting als basis: geen gok aan een dunne lak',
      'Kennis van herstelde lakken en herste lakbenaderingen',
      'Behandeling op maat, niet een standaardpakket',
      'Ook historische interieurs en materialen',
      'Inspectie en advies vóór elke behandeling',
    ],
    sections: [
      {
        id: 'waarom',
        heading: 'Waarom oldtimers en sportwagens specialistenwerk zijn',
        paragraphs: [
          'De lak van een oldtimer is vaak al een keer hersteld, opnieuw gespoten of dunner dan fabrieksnorm. Polijsten zonder meting is dan een gok met permanente schade als gevolg. Ook moderne sportwagens hebben vaak zachte, dunne lakken die netjes maar gevoelig zijn.',
          'Daarom begint elke behandeling bij ons met lakdiktemeting op elk paneel, en met een gesprek over de historie van de auto: wat is hersteld, wat is origineel en waar ligt de grens van wat wij verwijderen kunnen.',
        ],
      },
      {
        id: 'aanpak',
        heading: 'Onze aanpak',
        paragraphs: [
          'Wij stellen per auto een behandeling op maat samen: van een voorzichtige glansherstel op een originele lak tot een volledige meerstaps correctie op een herstelde en voldoende dikke lak. Ook interieur vragen aandacht: oudere leersoorten, houten dictierstukken en stoffen die niet tegen moderne machines kunnen worden met de hand behandeld.',
        ],
        bullets: [
          'Lakdiktemeting per paneel als startpunt',
          'Zo licht mogelijke correctie met maximale glans',
          'Handwerk waar machines te agressief zijn',
          'Ook historische interieurs met passende producten',
        ],
      },
      {
        id: 'collecties',
        heading: 'Ook voor collecties en wagenparken',
        paragraphs: [
          'Bezit u meerdere klassiekers of sportwagens, dan kijkt u naar een vast onderhoudsritme: periodieke verzorging zodat elke auto klaar is voor een rally, concours of rit. Vraag naar de mogelijkheden van structueel beheer van uw collectie, in de studio of op locatie.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Kunnen jullie ook herstelde lakken polijsten?',
        answer: 'Ja, maar alleen na meting. Herstelde lakken zijn soms dunner of juist dikker dan origineel, en de grens tussen paneel kan verschillen. Met lakdiktemeting bepalen wij per paneel wat veilig is — daarom krijgt een oldtimer bij ons nooit een standaardpolijstbeurt.',
      },
      {
        question: 'Kan ik mijn oldtimer laten coaten?',
        answer: 'Dat kan, maar is niet altijd de beste keuze. Bij een originele lak met historische waarde adviseren wij soms een verwijderbare sealant in plaats van een permanente coating. Wij bespreken de opties tijdens de inspectie en geven eerlijk aan wat bij uw auto past.',
      },
      {
        question: 'Behandelen jullie ook het interieur van oldtimers?',
        answer: 'Ja, met daarop afgestemde producten en de hand. Oudere leersoorten, houten onderdelen en historische stoffen kunnen niet tegen agressieve machines of moderne chemicaliën. Die materialen krijgen bij ons een eigen behandeling.',
      },
      {
        question: 'Kunnen jullie mijn auto klaarmaken voor een concours?',
        answer: 'Ja. Van een glansherstel en een diepe interieurbeurt tot een volledige correctie met afsluiting: wij stemmen de behandeling af op het niveau waarop u de auto presenteert. Plan de behandeling ruim vóór het evenement, zodat er tijd is voor eventuele correcties.',
      },
    ],
  },
  'exclusief-wagenpark-beheer': {
    metaTitle: 'Exclusief wagenpark beheer Monster | Thijs Detailing',
    metaDescription: 'Structureel beheer en verzorging van exclusieve wagenparken en collecties door Thijs Detailing in Monster. Periodiek onderhoud, rapportage en bescherming. Plan adviesgesprek.',
    keywords: 'wagenpark beheer Monster, collectie beheer auto Westland, wagenpark detailing, fleet detailing Zuid-Holland, Thijs Detailing',
    subheading: 'Een collectie of wagenpark vraagt geen losse beurten maar beheer: periodieke verzorging, conditierapportage en bescherming die op elkaar aansluiten. Wij nemen dat beheer over, zodat elke auto er klaar voor staat wanneer u hem nodig heeft.',
    benefits: [
      'Onderhoudsplan op maat van uw collectie',
      'Periodieke verzorging in de studio of op locatie',
      'Conditierapportage per voertuig',
      'Bescherming en coatingonderhoud gebundeld geregeld',
      'Eén aanspreekpunt voor het hele park',
    ],
    sections: [
      {
        id: 'waarom',
        heading: 'Waarom beheer beter is dan losse beurten',
        paragraphs: [
          'Bij losse beurten wacht u tot iets nodig is: een wasbeurt als de auto vies is, een correctie als de swirls zichtbaar worden. Bij een collectie is dat te laat: de lak heeft dan al slijtage opgelopen die correctie nodig heeft. Beheer draait het om: periodieke verzorging voorkomt dat het zover komt.',
          'Daarom beginnen wij met een nulmeting van uw hele park: staat van de lak, de bekleding en eventuele bestaande coatings. Daarop bouwen wij een onderhoudsplan per voertuig, met het juiste ritme en de juiste behandelingen.',
        ],
      },
      {
        id: 'inhoud',
        heading: 'Wat het beheer inhoudt',
        paragraphs: [
          'Van periodieke handwas en interieurverzorging tot jaarlijkse decontaminatie, coatingonderhoud en correctie waar nodig. Per voertuig houdt u een conditierapport bij: wat is behandeld, wat staat er gepland en waar moet u op letten. Zo weet u dat elke auto in uw collectie er op het juiste moment bij ligt.',
        ],
        bullets: [
          'Nulmeting en conditierapport per voertuig',
          'Periodieke was- en interieurverzorging',
          'Jaarlijkse decontaminatie en coatingonderhoud',
          'Correctie en spot repair waar nodig',
        ],
      },
      {
        id: 'start',
        heading: 'Hoe wij starten',
        paragraphs: [
          'Wij beginnen met een rondgang door uw collectie of park, in de studio of op uw locatie. Daaruit komt een voorstel met ritme, behandelingen en tarieven per voertuig. Na akkoord plannen wij het eerste kwartaal in en neemt het beheer zijn loop.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Vanaf hoeveel auto\u2019s is beheer interessant?',
        answer: 'Vanaf zo\u2019n drie tot vijf voertuigen wordt beheer voordeliger dan losse beurten, en neemt het gemak aanzienlijk toe. Maar ook met twee exclusieve auto\u2019s kan een vast onderhoudsplan zinvol zijn. Vraag naar de mogelijkheden voor uw situatie.',
      },
      {
        question: 'Kunnen jullie ook op locatie beheren?',
        answer: 'Ja, voor verzorging en onderhoud werken wij ook op locatie, bijvoorbeeld bij een stallung of bedrijfterrein. Voor correctie en coating adviseren wij de studio in Monster vanwege de gecontroleerde omstandigheden. Wij combineren beide naar wat het meest praktisch is.',
      },
      {
        question: 'Hoe zit het met de rapportage?',
        answer: 'Per voertuig houdt u een conditierapport bij: lakmetingen, uitgevoerde behandelingen en gepland onderhoud. Zo weet u precies waar elke auto staat, en heeft u bij verkoop of inruil direct een onderhoudsgeschiedenis die de waarde onderbouwt.',
      },
      {
        question: 'Kunnen jullie ook zakelijke wagenparken beheren?',
        answer: 'Ja, naast particuliere collecties verzorgen wij ook zakelijke wagenparken: van leaseauto\u2019s tot bedrijfsauto\u2019s die representatief moeten blijven. Het onderhoudsplan verschilt per type, het beheer werkt hetzelfde.',
      },
    ],
  },
};
