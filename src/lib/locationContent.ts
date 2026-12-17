export interface LocationSEOContent {
  metaTitle: string;
  metaDescription: string;
  keywords: string;
  subheading: string;
  benefits: string[];
  sections: { id: string; heading: string; paragraphs: string[]; bullets?: string[] }[];
  faqs: { question: string; answer: string }[];
}

export const locationContent: Record<string, LocationSEOContent> = {
  monster: {
    metaTitle: 'Car Detailing Monster | Thijs Detailing Zuid-Holland',
    metaDescription: 'Thijs Detailing is uw detailingstudio in Monster. Lakcorrectie, keramische coating en interieurverzorging op afspraak. Plan vandaag uw afspraak in de studio.',
    keywords: 'car detailing Monster, auto detailing Monster Westland, lakcorrectie Monster, keramische coating Monster, Thijs Detailing',
    subheading: 'Thijs Detailing is gevestigd aan de Havenstraat in Monster: een geconditioneerde studio waar elke behandeling start met lakdiktemeting en eindigt onder inspectielicht. Op afspraak, zodat uw auto de aandacht krijgt die hij verdient.',
    benefits: [
      'Studio aan de Havenstraat 52D in Monster',
      'Beveiligd en geconditioneerd, op afspraak',
      'Lakdiktemeting vóór elke behandeling',
      'Gratis inspectie en eerlijk advies',
      'Gemakkelijk bereikbaar vanuit heel Westland',
    ],
    sections: [
      {
        id: 'studio',
        heading: 'Onze studio in Monster',
        paragraphs: [
          'Vanuit de Havenstraat werkt Thijs Detailing voor heel Monster en het Westland. De studio is ingericht voor precisiewerk: geconditioneerd en stofarm voor coatingwerk, met daglicht- en inspectielampen waarop u elke zwirmafzetting ziet, en met beveiligde stallung zodat uw auto veilig overnacht tussen twee behandeldagen.',
          'Wij werken uitsluitend op afspraak. Zo krijgt uw auto ononderbroken aandacht in plaats van een plek in een druk schema — en weet u vooraf precies wanneer u hem terugheeft.',
        ],
      },
      {
        id: 'werkgebied',
        heading: 'Werkgebied rond Monster',
        paragraphs: [
          'Monster ligt centraal tussen Den Haag, Delft, Maassluis en het Westland: binnen twintig minuten bent u bij ons vanuit Naaldwijk, Wateringen, Poeldijk, De Lier of Hoek van Holland. Ook verzorgen wij detailing op locatie in de regio voor wagenparken en collecties die niet naar de studio kunnen.',
        ],
      },
      {
        id: 'behandelingen',
        heading: 'Behandelingen in de studio',
        paragraphs: [
          'Van een Refresh-behandeling tot de Signature Detail met coating op lak, velgen en glas: alle pakketten worden in de studio uitgevoerd. Ook losse diensten als koplampen polijsten, velgencoating of lederverzorging kunnen op afspraak worden gepland — vaak tussendoor.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Waar vind ik de studio van Thijs Detailing?',
        answer: 'Onze studio bevindt zich aan de Havenstraat 52D in Monster, goed bereikbaar vanuit het hele Westland en Den Haag. Wij werken uitsluitend op afspraak, dus u ontvangt bij het inplannen altijd een tijdslot waarin wij u persoonlijk ontvangen.',
      },
      {
        question: 'Kan ik ook terecht zonder afspraak?',
        answer: 'Onze behandelingen vragen tijd en geconcentreerde aandacht, daarom werken wij op afspraak. Voor een snelle inspectie of advies kunt u wel langs komen, maar houd er rekening mee dat wij niet altijd direct tijd kunnen vrijmaken. Een telefoontje vooraf voorkomt dat u voor niets rijdt.',
      },
      {
        question: 'Hoe lang duurt een behandeling in de studio?',
        answer: 'Dat verschilt per pakket: van één dag voor een Refresh tot meerdere dagen voor correctie en coating. Wij geven vooraf een realistische inschatting en houden u op de hoogte als er tussentijds iets verandert.',
      },
      {
        question: 'Kan ik in de studio blijven tijdens de behandeling?',
        answer: 'Dat kan in overleg, maar wij adviseren om de auto te laten staan en later op te halen. Behandelingen vragen meerdere uren geconcentreerd werk, en uw aanwezigheid maakt het werk niet sneller. Wij bellen u als de auto klaar staat.',
      },
    ],
  },
  's-gravenzande': {
    metaTitle: 'Auto Detailing \u2019s-Gravenzande | Thijs Detailing Westland',
    metaDescription: 'Lakcorrectie, keramische coating en interieur detailing in \u2019s-Gravenzande door Thijs Detailing vanuit Monster. Binnen tien minuten ter plaatse. Vraag een offerte aan.',
    keywords: 'auto detailing \u2019s-Gravenzande, lakcorrectie \u2019s-Gravenzande, keramische coating \u2019s-Gravenzande, autopoetsen Westland, Thijs Detailing',
    subheading: 'In \u2019s-Gravenzande en de Mariapolder zijn wij binnen tien minuten vanuit onze studio in Monster. Van periodicke verzorging tot een volledige coating: uw auto wordt in onze geconditioneerde studio behandeld, op afspraak.',
    benefits: [
      'Binnen ± 10 minuten vanuit \u2019s-Gravenzande',
      'Studio in Monster met geconditioneerde behandeling',
      'Gratis inspectie met lakdiktemeting',
      'Ook detailing op locatie voor wagenparken',
      'Vaste prijzen vooraf, geen verrassingen',
    ],
    sections: [
      {
        id: 'plaatselijk',
        heading: 'Detailing in \u2019s-Gravenzande',
        paragraphs: [
          '\u2019s-Gravenzande is de grootste kern van het Westland en de auto\u2019s hier rijden dezelfde routes als overal in de regio: kassen, kust en snelwegen. Vliegroest, teer van asfaltwerk en in de winter pekel bepalen de staat van de lak — vervuiling die u bij een gewone wasbeurt niet weghaalt.',
          'Klanten uit \u2019s-Gravenzande, Duinweg en Mariapolder brengen hun auto naar onze studio in Monster voor behandelingen van Refresh tot Signature Detail. De afstand is klein, het verschil groot.',
        ],
      },
      {
        id: 'praktisch',
        heading: 'Hoe het werkt',
        paragraphs: [
          'U plant een inspectie of afspraak telefonisch of via het formulier, brengt de auto naar de Havenstraat (± 10 minuten rijden vanaf het centrum van \u2019s-Gravenzande), en haalt hem op na de behandeling. Voor wagenparken en bedrijven in de regio verzorgen wij ook periodiek onderhoud op locatie.',
        ],
      },
      {
        id: 'aanbod',
        heading: 'Wat wij aanbieden',
        paragraphs: [
          'Het volledige aanbod van Thijs Detailing is beschikbaar voor klanten uit \u2019s-Gravenzande: van losse diensten als koplampen polijsten tot de pakketten Refresh, Enhance, Refine en de Signature Detail met keramische coating.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Hoe snel kan mijn auto in \u2019s-Gravenzande worden behandeld?',
        answer: 'Wij werken vanuit Monster met een planning van enkele dagen tot twee weken, afhankelijk van de behandeling. Voor een coating of correctie is er wachttijd omdat die meerdere dagen in beslag nemen; voor was en interieur is er vaak sneller ruimte.',
      },
      {
        question: 'Kunnen jullie ook bij mij op het erf werken?',
        answer: 'Voor was, interieur en onderhoud wel: detailing op locatie is mogelijk in \u2019s-Gravenzande en omgeving. Voor correctie en coating adviseren wij de studio in Monster, omdat dat stofvrije omstandigheden en gecontroleerde uitharding vraagt.',
      },
      {
        question: 'Wat kost detailing in \u2019s-Gravenzande?',
        answer: 'Onze tarieven zijn gelijk voor de hele regio. Pakketten starten vanaf € 300 voor de Refresh; voor correctie en coating krijgt u na inspectie een vaste prijs vooraf. Reistijd binnen het werkgebied is inbegrepen.',
      },
      {
        question: 'Kan ik mijn auto laten ophalen?',
        answer: 'In overleg kunnen wij voor grotere behandelingen een ophaal- en terugbrengservice regelen binnen het werkgebied. Vraag ernaar bij het inplannen — wij kijken naar wat het makkelijkst voor u werkt.',
      },
    ],
  },
  naaldwijk: {
    metaTitle: 'Auto Detailing Naaldwijk | Thijs Detailing Westland',
    metaDescription: 'Lakcorrectie, coating en interieur detailing voor Naaldwijk door Thijs Detailing in Monster. Binnen tien minuten in de studio. Plan vandaag uw afspraak.',
    keywords: 'auto detailing Naaldwijk, lakcorrectie Naaldwijk, keramische coating Naaldwijk, autopoetsen Naaldwijk Westland, Thijs Detailing',
    subheading: 'Naaldwijk, met de Bloemenbuurt, Hoekespark en de kassengebieden eromheen, ligt tien minuten van onze studio in Monster. Wij verzorgen hier lakcorrectie, coating en interieur detailing op afspraak — met vaste prijzen vooraf.',
    benefits: [
      'Binnen ± 10 minuten rijden vanuit Naaldwijk',
      'Volledig aanbod: van Refresh tot Signature Detail',
      'Lakdiktemeting en inspectie vooraf',
      'Ook periodiek wagenparkonderhoud op locatie',
      'Gemakkelijk combineren met een werkdag',
    ],
    sections: [
      {
        id: 'plaatselijk',
        heading: 'Detailing in Naaldwijk',
        paragraphs: [
          'Naaldwijk ligt in het hart van het Westland, tussen de kassen en de weg naar Den Haag. De lak van uw auto vangt hier kalkwater uit kasbesproeiing, teer van deN15 en in de winter pekel: de typische Westlandse vervuiling die een decontaminatie nodig heeft vóórdat polijsten of coaten zin heeft.',
          'Onze klanten uit Naaldwijk, Hoekespark en de Bloemenbuurt brengen hun auto naar de studio in Monster voor behandelingen van was tot coating. Bedrijven in de kassengebieden laten hun wagenpark periodiek bij ons onderhouden.',
        ],
      },
      {
        id: 'praktisch',
        heading: 'Hoe het werkt',
        paragraphs: [
          'U plant een afspraak, brengt de auto naar de Havenstraat in Monster, en haalt hem na de behandeling op. Voor bedrijven en wagenparken in Naaldwijk verzorgen wij ook onderhoud op locatie, buiten kantoortijden indien gewenst.',
        ],
      },
      {
        id: 'aanbod',
        heading: 'Ons aanbod voor Naaldwijk',
        paragraphs: [
          'Het volledige aanbod is beschikbaar: de pakketten Refresh, Enhance en Refine, de Signature Detail met coating, en losse diensten als velgendetailing, koplampen herstel of lederverzorging.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Hoe ver is het van Naaldwijk naar de studio?',
        answer: 'Ongeveer tien minuten rijden van het centrum van Naaldwijk naar onze studio aan de Havenstraat in Monster. Via de spoorbaanweg of de Poeldijkseweg bent u zo bij ons — makkelijk te combineren met een werkdag of boodschap.',
      },
      {
        question: 'Doen jullie ook zakelijke auto\u2019s in Naaldwijk?',
        answer: 'Ja. Voor bedrijven in de kassengebieden en langs deDijk verzorgen wij wagenparken, leaseauto\u2019s en representatieve auto\u2019s periodiek — op locatie of in de studio. Vraag naar een onderhoudsplan op maat.',
      },
      {
        question: 'Wat is de beste behandeling voor een auto die buiten staat in Naaldwijk?',
        answer: 'Voor een auto die buiten staat adviseren wij minimaal het Enhance-pakket: decontaminatie, polijsten en een zesmaanden bescherming. Willen u langer rust, dan is de Signature Detail met coating de investering die zichzelf terugverdient in minder wasbeurten.',
      },
      {
        question: 'Kan ik mijn auto laten behandelen tijdens werkuren?',
        answer: 'Ja. Wij plannen behandelingen in overleg, en veel klanten uit Naaldwijk combineren een afspraak met hun werkdag: auto brengen in de ochtend, ophalen na sluiting. Voor wagenparken komen wij ook buiten kantoortijden.',
      },
    ],
  },
  wateringen: {
    metaTitle: 'Auto Detailing Wateringen | Thijs Detailing Westland',
    metaDescription: 'Lakcorrectie, keramische coating en interieur detailing in Wateringen door Thijs Detailing vanuit Monster. Binnen vijftien minuten in de studio. Vraag een offerte.',
    keywords: 'auto detailing Wateringen, lakcorrectie Wateringen, keramische coating Wateringen, autopoetsen Wateringen Westland, Thijs Detailing',
    subheading: 'Wateringen, met Bovenberg, De Compagnie en de nabijheid van Den Haag, ligt vijftien minuten van onze studio in Monster. Wij verzorgen hier alle behandelingen op afspraak: van een Refresh tot de Signature Detail met coating.',
    benefits: [
      'Binnen ± 15 minuten rijden vanuit Wateringen',
      'Volledig aanbod in de studio in Monster',
      'Gratis inspectie met lakdiktemeting',
      'Ook detailing op locatie in de regio',
      'Vaste prijzen vooraf na inspectie',
    ],
    sections: [
      {
        id: 'plaatselijk',
        heading: 'Detailing in Wateringen',
        paragraphs: [
          'Wateringen ligt aan de rand van Den Haag en het Westland: een mengsel van dorpskern, nieuwbouw en kasgebied. Uw auto vangt hier stof van de glastuinbouw, teer van de N-routes en in de winter pekel. Voor de lak betekent dat: decontaminatie loont, en een coating maakt het verschil tussen jaarlijks corrigeren en jaren genieten.',
          'Klanten uit Wateringen, Bovenberg en De Compagnie vinden hun weg naar onze studio in Monster voor behandelingen van was tot coating.',
        ],
      },
      {
        id: 'praktisch',
        heading: 'Hoe het werkt',
        paragraphs: [
          'Via de Hermansweg of de Poeldijkseweg rijdt u in een kwartier naar de Havenstraat in Monster. U plant vooraf een afspraak, zodat uw auto ononderbroken aandacht krijgt en u weet wanneer u hem terugheeft.',
        ],
      },
      {
        id: 'aanbod',
        heading: 'Ons aanbod voor Wateringen',
        paragraphs: [
          'Het complete aanbod van Thijs Detailing is beschikbaar voor Wateringen: pakketten, losse diensten en wagenparkonderhoud. Voor oudere of exclusievere auto\u2019s adviseren wij de oldtimer- en sportwagenbehandeling met lakdiktemeting als startpunt.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Hoe ver is het van Wateringen naar de studio?',
        answer: 'Ongeveer vijftien minuten rijden naar onze studio aan de Havenstraat in Monster, afhankelijk van de route en het tijdstip. Wij plannen afspraken in overleg, zodat u niet in de spits hoeft te rijden.',
      },
      {
        question: 'Is detailing in Wateringen duurder dan in Monster?',
        answer: 'Nee. Onze tarieven zijn gelijk voor de hele regio; de reistijd binnen ons werkgebied is inbegrepen. U betaalt alleen de behandeling die uw auto nodig heeft — dezelfde prijs als klanten uit Monster.',
      },
      {
        question: 'Welke behandeling past bij mijn auto in Wateringen?',
        answer: 'Dat hangt af van de staat van de lak en uw gebruik. Kom langs voor een gratis inspectie: met lakdiktemeting en een korte wandeling rond de auto bepalen wij of een Refresh voldoet of dat een correctie met coating meer waar voor uw geld geeft.',
      },
      {
        question: 'Kunnen jullie ook koplampen en velgen apart behandelen?',
        answer: 'Ja, alle losse diensten zijn beschikbaar voor klanten uit Wateringen: koplampen polijsten en verzegelen, velgendetailing, coating en lederverzorging. Ook die afspraken plannen wij in overleg in.',
      },
    ],
  },
  poeldijk: {
    metaTitle: 'Auto Detailing Poeldijk | Thijs Detailing Westland',
    metaDescription: 'Lakverzorging, lakcorrectie en coating voor Poeldijk door Thijs Detailing in Monster. Binnen tien minuten in de geconditioneerde studio. Plan uw afspraak.',
    keywords: 'auto detailing Poeldijk, lakcorrectie Poeldijk, keramische coating Poeldijk, autopoetsen Westland, Thijs Detailing',
    subheading: 'Poeldijk ligt letterlijk om de hoek van onze studio in Monster: binnen tien minuten staat uw auto bij ons aan de Havenstraat. Van periodieke was tot keramische coating, alles op afspraak en met vaste prijzen vooraf.',
    benefits: [
      'Binnen ± 10 minuten rijden vanuit Poeldijk',
      'Volledig aanbod in de studio in Monster',
      'Gratis inspectie en eerlijk advies',
      'Ook onderhoud op locatie in de regio',
      'Wachttijd vaak kort door de nabijheid',
    ],
    sections: [
      {
        id: 'plaatselijk',
        heading: 'Detailing in Poeldijk',
        paragraphs: [
          'Poeldijk ligt tussen Naaldwijk, Monster en Wateringen, vlak bij de kassen en de kustroute. Uw auto vangt hier kalk, teer en zoutsproei van de kustweg: vervuiling die zich in de lak vastzet en zonder decontaminatie niet weggaat.',
          'Klanten uit Poeldijk, Molenkade en Zevenhuizen brengen hun auto naar de studio voor alles van Refresh tot Signature Detail — de afstand is zo klein dat u hem makkelijk laat staan en fietst of quad terug naar huis.',
        ],
      },
      {
        id: 'praktisch',
        heading: 'Hoe het werkt',
        paragraphs: [
          'U plant een afspraak via telefoon of het formulier, brengt de auto naar de Havenstraat en haalt hem na de behandeling op. Voor grotere behandelingen van meerdere dagen regelen wij in overleg een vervangende oplossing of halen wij de auto op.',
        ],
      },
      {
        id: 'aanbod',
        heading: 'Ons aanbod voor Poeldijk',
        paragraphs: [
          'Het volledige aanbod is beschikbaar: pakketten, losse diensten en wagenparkonderhoud. Voor bedrijven in de kasgebieden rond Poeldijk verzorgen wij ook periodiek wagenparkbeheer, op locatie of in de studio.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Hoe ver is het van Poeldijk naar de studio?',
        answer: 'Ongeveer tien minuten rijden naar de Havenstraat in Monster. Poeldijk ligt er letterlijk naast, waardoor u zelfs voor een kortere behandeling snel bij ons bent.',
      },
      {
        question: 'Kan ik mijn auto even langsbrengen voor advies?',
        answer: 'Ja, voor een gratis inspectie en advies kunt u langskomen. Wij werken op afspraak, dus bel of mail vooraf om zeker te weten dat er tijd is voor een rondgang rond uw auto.',
      },
      {
        question: 'Wat is een goede eerste behandeling voor mijn auto?',
        answer: 'Voor een auto die nog nooit professioneel is behandeld beginnen wij vaak met decontaminatie en een polish om te zien wat de lak aankan. Daarna adviseren wij of een Refresh voldoet of dat een correctie met coating meer waarde geeft.',
      },
      {
        question: 'Doen jullie ook wagenparken in Poeldijk?',
        answer: 'Ja. Voor bedrijven in de omgeving verzorgen wij wagenparken periodiek, op locatie of in de studio. Van leaseauto\u2019s tot bedrijfswagens: wij maken een onderhoudsplan dat bij uw bedrijfsvoering past.',
      },
    ],
  },
  'de-lier': {
    metaTitle: 'Auto Detailing De Lier | Thijs Detailing Westland',
    metaDescription: 'Lakcorrectie, coating en interieur detailing voor De Lier door Thijs Detailing in Monster. Binnen vijftien minuten in de studio. Vraag vandaag een offerte.',
    keywords: 'auto detailing De Lier, lakcorrectie De Lier, keramische coating De Lier, autopoetsen Westland, Thijs Detailing',
    subheading: 'De Lier, met de Oranjebuurt en Gaboes, ligt vijftien minuten van onze studio in Monster. Alle behandelingen zijn hier beschikbaar: van periodieke verzorging tot de Signature Detail met keramische coating.',
    benefits: [
      'Binnen ± 15 minuten rijden vanuit De Lier',
      'Volledig aanbod in de studio in Monster',
      'Lakdiktemeting en inspectie vooraf',
      'Ook detailing op locatie voor bedrijven',
      'Vaste prijzen vooraf na inspectie',
    ],
    sections: [
      {
        id: 'plaatselijk',
        heading: 'Detailing in De Lier',
        paragraphs: [
          'De Lier ligt aan de oostkant van het Westland, tussen Naaldwijk en Maassluis. De lak van uw auto vangt hier teer van de doorgaande wegen, kalk van de kassen en in de winter pekel: vervuiling die zich vastzet en zonder decontaminatie blijft hangen.',
          'Klanten uit De Lier, Oranjebuurt en Gaboes brengen hun auto naar de studio in Monster. Bedrijven in de omgeving laten hun wagenpark bij ons periodiek verzorgen, op locatie of in de studio.',
        ],
      },
      {
        id: 'praktisch',
        heading: 'Hoe het werkt',
        paragraphs: [
          'Via de Naaldwijkseweg of de Monsterseweg rijdt u in een kwartier naar de Havenstraat. Wij plannen afspraken in overleg, zodat u de auto makkelijk kunt brengen en ophalen rond uw eigen dag.',
        ],
      },
      {
        id: 'aanbod',
        heading: 'Ons aanbod voor De Lier',
        paragraphs: [
          'Het complete aanbod is beschikbaar: de pakketten Refresh, Enhance en Refine, de Signature Detail, en alle losse diensten van velgendetailing tot lederverzorging.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Hoe ver is het van De Lier naar de studio?',
        answer: 'Ongeveer vijftien minuten rijden naar onze studio aan de Havenstraat in Monster, via de Naaldwijkseweg of de Monsterseweg.',
      },
      {
        question: 'Kunnen jullie ook bedrijfsauto\u2019s behandelen in De Lier?',
        answer: 'Ja. Voor bedrijven in De Lier en omgeving verzorgen wij bedrijfswagens, leaseauto\u2019s en wagenparken periodiek — representatief voor klanten en schadevrij bij inname. Vraag naar een onderhoudsplan op maat.',
      },
      {
        question: 'Wat kost een behandeling in De Lier?',
        answer: 'Onze tarieven zijn gelijk voor de hele regio. Pakketten starten vanaf € 300 voor de Refresh; correctie en coating krijgt u na inspectie als vaste prijs vooraf.',
      },
      {
        question: 'Is wachten bij de studio mogelijk?',
        answer: 'Voor kortere behandelingen zoals koplampen of velgen kunt u in de buurt blijven. Voor correctie en coating adviseren wij de auto te laten staan en later op te halen — het werk vraagt meerdere uren geconcentreerde aandacht.',
      },
    ],
  },
  honselersdijk: {
    metaTitle: 'Auto Detailing Honselersdijk | Thijs Detailing Westland',
    metaDescription: 'Lakverzorging, lakcorrectie en keramische coating voor Honselersdijk door Thijs Detailing in Monster. Binnen vijftien minuten in de studio. Plan afspraak.',
    keywords: 'auto detailing Honselersdijk, lakcorrectie Honselersdijk, keramische coating Honselersdijk, autopoetsen Westland, Thijs Detailing',
    subheading: 'Honselersdijk, met de Bommelerbuurt en Westwijk, ligt vijftien minuten van onze studio in Monster. Wij verzorgen hier alle behandelingen op afspraak, met inspectie en vaste prijzen vooraf.',
    benefits: [
      'Binnen ± 15 minuten rijden vanuit Honselersdijk',
      'Volledig aanbod in de studio in Monster',
      'Gratis inspectie met lakdiktemeting',
      'Ook wagenparkonderhoud op locatie',
      'Flexibele planning rond uw dag',
    ],
    sections: [
      {
        id: 'plaatselijk',
        heading: 'Detailing in Honselersdijk',
        paragraphs: [
          'Honselersdijk ligt in het hart van het Westland, omringd door kassen en doorgaande routes. Uw auto vangt hier de typische regiovervuiling: kalk van besproeiing, teer van de wegen en pekel in de winter. Zonder decontaminatie blijft die vervuiling in de lak zitten en tast hij de glans aan.',
          'Klanten uit Honselersdijk, Bommelerbuurt en Westwijk brengen hun auto naar de studio in Monster voor behandelingen van was tot coating.',
        ],
      },
      {
        id: 'praktisch',
        heading: 'Hoe het werkt',
        paragraphs: [
          'Via de Naaldwijkseweg rijdt u in een kwartier naar de Havenstraat in Monster. Afspraak, auto brengen, behandeling, ophalen: wij plannen het rond uw dag in overleg.',
        ],
      },
      {
        id: 'aanbod',
        heading: 'Ons aanbod voor Honselersdijk',
        paragraphs: [
          'Het volledige aanbod is beschikbaar, van de pakketten Refresh t/m Signature Detail tot losse diensten als koplampen herstel, velgencoating of lederverzorging.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Hoe ver is het van Honselersdijk naar de studio?',
        answer: 'Ongeveer vijftien minuten rijden naar onze studio aan de Havenstraat in Monster, via de Naaldwijkseweg.',
      },
      {
        question: 'Welke behandeling past bij mijn auto?',
        answer: 'Dat hangt af van de staat van de lak en uw gebruik. Kom langs voor een gratis inspectie: met lakdiktemeting en een rondgang bepalen wij of een Refresh voldoet of dat een correctie met coating meer waarde geeft.',
      },
      {
        question: 'Doen jullie ook zakelijke opdrachten in Honselersdijk?',
        answer: 'Ja. Voor bedrijven in de regio verzorgen wij wagenparken en leaseauto\u2019s periodiek, op locatie of in de studio. Wij maken een onderhoudsplan dat bij uw bedrijfsvoering past.',
      },
      {
        question: 'Kan ik mijn auto laten ophalen in Honselersdijk?',
        answer: 'In overleg kunnen wij voor grotere behandelingen een ophaal- en terugbrengservice regelen binnen het werkgebied. Vraag ernaar bij het inplannen.',
      },
    ],
  },
  kwintsheul: {
    metaTitle: 'Auto Detailing Kwintsheul | Thijs Detailing Westland',
    metaDescription: 'Lakverzorging, lakcorrectie en coating voor Kwintsheul door Thijs Detailing in Monster. Binnen vijftien minuten in de geconditioneerde studio. Plan afspraak.',
    keywords: 'auto detailing Kwintsheul, lakcorrectie Kwintsheul, keramische coating Kwintsheul, autopoetsen Westland, Thijs Detailing',
    subheading: 'Kwintsheul, tussen Naaldwijk en Wateringen, ligt vijftien minuten van onze studio in Monster. Het volledige aanbod van Thijs Detailing is hier beschikbaar, van Refresh tot Signature Detail — op afspraak en met vaste prijzen vooraf.',
    benefits: [
      'Binnen ± 15 minuten rijden vanuit Kwintsheul',
      'Volledig aanbod in de studio in Monster',
      'Gratis inspectie en eerlijk advies',
      'Ook detailing op locatie in de regio',
      'Persoonlijk contact, geen callcenter',
    ],
    sections: [
      {
        id: 'plaatselijk',
        heading: 'Detailing in Kwintsheul',
        paragraphs: [
          'Kwintsheul is een klein dorp tussen de kassen en de doorgaande route van Den Haag naar het Westland. Uw auto vangt hier stof van de glastuinbouw, teer en in de winter pekel: vervuiling die decontaminatie nodig heeft om de lak weer glad en glanzend te maken.',
          'Klanten uit Kwintsheul en de Poelpolder brengen hun auto naar de studio in Monster, of laten het onderhoud op locatie verzorgen als er meerdere auto\u2019s op één adres staan.',
        ],
      },
      {
        id: 'praktisch',
        heading: 'Hoe het werkt',
        paragraphs: [
          'Via de Naaldwijkseweg rijdt u in een kwartier naar de Havenstraat in Monster. Wij plannen de afspraak in overleg in, zodat u de auto makkelijk kunt brengen en ophalen.',
        ],
      },
      {
        id: 'aanbod',
        heading: 'Ons aanbod voor Kwintsheul',
        paragraphs: [
          'Het complete aanbod is beschikbaar: de pakketten, losse diensten en wagenparkonderhoud. Voor verzamelaars in de regio is ook de oldtimer- en sportwagenbehandeling met lakdiktemeting beschikbaar.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Hoe ver is het van Kwintsheul naar de studio?',
        answer: 'Ongeveer vijftien minuten rijden naar onze studio aan de Havenstraat in Monster, via de Naaldwijkseweg.',
      },
      {
        question: 'Kunnen jullie langskomen voor meerdere auto\u2019s?',
        answer: 'Ja, voor meerdere voertuigen op één adres is detailing op locatie vaak het handigst. Wij komen met de juiste materialen en verzorgen de auto\u2019s achter elkaar — vraag naar de mogelijkheden voor uw adres.',
      },
      {
        question: 'Wat kost detailing in Kwintsheul?',
        answer: 'Onze tarieven zijn gelijk voor de hele regio. Pakketten starten vanaf € 300 voor de Refresh; correctie en coating krijgt u na inspectie als vaste prijs vooraf.',
      },
      {
        question: 'Hoe ver van tevoren moet ik een afspraak inplannen?',
        answer: 'Voor was en onderhoud is er vaak binnen enkele dagen ruimte. Voor correctie en coating is de planning voller omdat die meerdere dagen in beslag nemen — reken op een tot enkele weken vooruit.',
      },
    ],
  },
  'den-haag': {
    metaTitle: 'Auto Detailing Den Haag | Thijs Detailing Zuid-Holland',
    metaDescription: 'Lakcorrectie, keramische coating en interieur detailing voor Den Haag door Thijs Detailing vanuit Monster. Studio binnen 25 minuten. Vraag een offerte aan.',
    keywords: 'auto detailing Den Haag, lakcorrectie Den Haag, keramische coating Den Haag, autopoetsen Den Haag, Thijs Detailing',
    subheading: 'Vanuit Loosduinen, Escamp of Haagse Hout bent u in ruim twintig minuten bij onze studio in Monster. Voor wie in Den Haag geen garage of wasplek heeft, is de studio de plek waar uw auto de aandacht krijgt die de stad hem niet geeft.',
    benefits: [
      'Studio binnen ± 25 minuten vanuit Den Haag',
      'Geconditioneerd en stofarm voor coatingwerk',
      'Lakdiktemeting en inspectie vooraf',
      'Ook ophalen en terugbrengen in overleg',
      'Vaste prijzen vooraf na gratis inspectie',
    ],
    sections: [
      {
        id: 'plaatselijk',
        heading: 'Detailing in Den Haag',
        paragraphs: [
          'In Den Haag staat uw auto vaak op straat: onder bomen met hars en vogelpoep, langs kades met pekel in de winter, en tussen fietsen waar portier en bumper het moeten ontgelden. De lak vangt het allemaal — en het interieur krijgt stof, zand en sporen van dagelijks gebruik.',
          'Klanten uit Den Haag, Loosduinen, Escamp en Haagse Hout brengen hun auto naar de studio in Monster voor behandelingen van Refresh tot Signature Detail. De reistijd is beperkt, het verschil in afwerking groot.',
        ],
      },
      {
        id: 'praktisch',
        heading: 'Hoe het werkt',
        paragraphs: [
          'Via de Westlandseweg of de Kijkduinweg rijdt u in ongeveer 25 minuten naar de Havenstraat. Voor grotere behandelingen van meerdere dagen regelen wij in overleg ophalen en terugbrengen, zodat u zonder auto niet vastzit.',
        ],
      },
      {
        id: 'aanbod',
        heading: 'Ons aanbod voor Den Haag',
        paragraphs: [
          'Het volledige aanbod is beschikbaar: pakketten, losse diensten en wagenparkonderhoud. Voor auto\u2019s die dagelijks buiten staan adviseren wij minimaal Enhance met een zesmaanden bescherming, of coating voor jaren rust.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Hoe ver is het van Den Haag naar de studio?',
        answer: 'Ongeveer 25 minuten rijden van de meeste Haagse wijken naar onze studio aan de Havenstraat in Monster, via de Westlandseweg of de Kijkduinweg.',
      },
      {
        question: 'Ik heb geen garage — kan ik mijn auto laten behandelen?',
        answer: 'Juist daarom bent u bij ons op het juiste adres: in de studio heeft uw auto een geconditioneerd, stofarm en beveiligd verblijf, iets wat op straat in Den Haag onmogelijk is. Voor coating is die omgeving bovendien een vereiste.',
      },
      {
        question: 'Kunnen jullie mijn auto ophalen in Den Haag?',
        answer: 'In overleg regelen wij ophalen en terugbrengen voor grotere behandelingen binnen het werkgebied. Vraag ernaar bij het inplannen — wij kijken naar wat het meest praktisch voor u is.',
      },
      {
        question: 'Wat is de beste bescherming voor een auto die in Den Haag op straat staat?',
        answer: 'Voor een auto die buiten staat adviseren wij een keramische coating: die houdt hars, vogelpoep en pekel van de lak en maakt het verwijderen van aanslag een stuk eenvoudiger. Combineer met een jaarlijkse onderhoudsbeurt voor maximale standtijd.',
      },
    ],
  },
  'kijkduin-loosduinen': {
    metaTitle: 'Auto Detailing Kijkduin & Loosduinen | Thijs Detailing',
    metaDescription: 'Lakverzorging, lakcorrectie en coating voor Kijkduin en Loosduinen door Thijs Detailing in Monster. Studio binnen 15 minuten. Plan vandaag uw afspraak.',
    keywords: 'auto detailing Kijkduin, detailing Loosduinen, lakcorrectie Loosduinen, keramische coating Kijkduin, Thijs Detailing',
    subheading: 'Kijkduin en Loosduinen liggen dicht bij de kust: zoutsproei, zand en hars van de duinbomen bepalen de staat van uw lak. Onze studio in Monster ligt er om de hoek — binnen vijftien minuten staat uw auto bij ons.',
    benefits: [
      'Binnen ± 15 minuten rijden vanuit Kijkduin en Loosduinen',
      'Specialist in kustinvloeden: zout, zand en hars',
      'Gratis inspectie met lakdiktemeting',
      'Volledig aanbod van Refresh tot Signature Detail',
      'Beveiligde stallung voor meerdere dagen',
    ],
    sections: [
      {
        id: 'plaatselijk',
        heading: 'Detailing in Kijkduin en Loosduinen',
        paragraphs: [
          'Aan de kust bij Kijkduin krijgt uw lak het zwaarst te verduren: zoutsproei bij westenwind, zandafzetting en de hars van de bomen waar u onder parkeert. In Loosduinen en Ockenburgh komt daar het stof van de stad bij. Dit zijn precies de invloeden die een gewone wasbeurt niet aankan.',
          'Klanten uit Kijkduin, Loosduinen en Waldeck brengen hun auto naar de studio in Monster — de afstand is klein en de studio is ingericht voor de geconditioneerde behandeling die een coating of correctie vraagt.',
        ],
      },
      {
        id: 'praktisch',
        heading: 'Hoe het werkt',
        paragraphs: [
          'Via de Ockenburghstraat of de Kijkduinweg rijdt u in een kwartier naar de Havenstraat. Voor auto\u2019s die meerdere dagen blijven, bijvoorbeeld voor een correctie met coating, is er beveiligde stallung in de studio.',
        ],
      },
      {
        id: 'aanbod',
        heading: 'Ons aanbod voor Kijkduin en Loosduinen',
        paragraphs: [
          'Het volledige aanbod is beschikbaar. Voor kustauto\u2019s adviseren wij decontaminatie met extra aandacht voor teer en hars, en als bescherming een keramische coating die tegen zoutsproei kan.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Mijn auto staat vaak onder bomen — kan die hars eruit?',
        answer: 'Ja, hars en vogelpoep zijn precies de vervuiling die onze decontaminatie aanpakt. Hoe sneller u het laat verwijderen, hoe kleiner de kans dat het in de lak ets. Kom langs voor een inspectie; wij beoordelen wat de lak nodig heeft.',
      },
      {
        question: 'Hoe ver is het van Kijkduin naar de studio?',
        answer: 'Ongeveer vijftien minuten rijden via de Kijkduinweg naar onze studio aan de Havenstraat in Monster.',
      },
      {
        question: 'Is een coating zinvol voor een auto aan de kust?',
        answer: 'Zeker: juist aan de kust beschermt de coating tegen zoutsproei en maakt zij het verwijderen van zand en hars een stuk eenvoudiger. Klanten aan de kust halen doorgaans de meeste waarde uit een coating.',
      },
      {
        question: 'Kan mijn auto blijven staan tijdens de behandeling?',
        answer: 'Ja, de studio heeft beveiligde stallung voor auto\u2019s die meerdere dagen blijven, bijvoorbeeld voor een correctie met coating. U haalt de auto op wanneer de behandeling is afgerond.',
      },
    ],
  },
  rijswijk: {
    metaTitle: 'Auto Detailing Rijswijk | Thijs Detailing Zuid-Holland',
    metaDescription: 'Lakcorrectie, keramische coating en interieur detailing voor Rijswijk door Thijs Detailing vanuit Monster. Studio binnen 25 minuten. Vraag een offerte aan.',
    keywords: 'auto detailing Rijswijk, lakcorrectie Rijswijk, keramische coating Rijswijk, autopoetsen Rijswijk, Thijs Detailing',
    subheading: 'Vanuit Rijswijk, met Hoornwijck, Steenvoorde en het centrum, bent u in ruim twintig minuten bij onze studio in Monster. Alle behandelingen op afspraak: van periodieke verzorging tot de Signature Detail met coating.',
    benefits: [
      'Studio binnen ± 25 minuten vanuit Rijswijk',
      'Volledig aanbod van Refresh tot Signature Detail',
      'Lakdiktemeting en inspectie vooraf',
      'Ook ophalen en terugbrengen in overleg',
      'Vaste prijzen vooraf na gratis inspectie',
    ],
    sections: [
      {
        id: 'plaatselijk',
        heading: 'Detailing in Rijswijk',
        paragraphs: [
          'Rijswijk ligt tussen Den Haag, Delft en de A4: een drukke corridor waar uw auto teer, stof en in de winter pekel vangt. In de wijken rond het centrum, Hoornwijck en Steenvoorde staat veel op straat of in open parkeergarages — omstandigheden waar lak en interieur het zwaar van hebben.',
          'Klanten uit Rijswijk brengen hun auto naar de studio in Monster voor behandelingen van was tot coating. Voor auto\u2019s die meerdere dagen blijven is er beveiligde stallung.',
        ],
      },
      {
        id: 'praktisch',
        heading: 'Hoe het werkt',
        paragraphs: [
          'Via de A4 of de Haagseweg rijdt u in ongeveer 25 minuten naar de Havenstraat. Voor grotere behandelingen regelen wij in overleg ophalen en terugbrengen, zodat u mobiel blijft.',
        ],
      },
      {
        id: 'aanbod',
        heading: 'Ons aanbod voor Rijswijk',
        paragraphs: [
          'Het volledige aanbod is beschikbaar: pakketten, losse diensten en wagenparkonderhoud. Voor zakelijke klanten in Rijswijk verzorgen wij ook leaseauto\u2019s en bedrijfswagens periodiek.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Hoe ver is het van Rijswijk naar de studio?',
        answer: 'Ongeveer 25 minuten rijden naar onze studio aan de Havenstraat in Monster, via de A4 of de Haagseweg.',
      },
      {
        question: 'Kunnen jullie leaseauto\u2019s behandelen voor inname?',
        answer: 'Ja, dat is een vaste opdracht: een leaseauto schadevrij en representatief inleveren levert u een betere band met de leasemaatschappij op en voorkomt discussie over verwaarlozing. Wij maken de auto inlever-klaar.',
      },
      {
        question: 'Wat is de beste behandeling voor mijn auto in Rijswijk?',
        answer: 'Dat hangt af van de staat van de lak en waar hij staat. Kom langs voor een gratis inspectie: met lakdiktemeting en een rondgang bepalen wij wat uw auto nodig heeft, van een Refresh tot een coating.',
      },
      {
        question: 'Kan ik mijn auto laten ophalen in Rijswijk?',
        answer: 'In overleg regelen wij ophalen en terugbrengen voor grotere behandelingen binnen het werkgebied. Vraag ernaar bij het inplannen.',
      },
    ],
  },
  voorburg: {
    metaTitle: 'Auto Detailing Voorburg | Thijs Detailing Zuid-Holland',
    metaDescription: 'Lakcorrectie, coating en interieur detailing voor Voorburg door Thijs Detailing vanuit Monster. Studio binnen 25 minuten. Plan vandaag uw afspraak.',
    keywords: 'auto detailing Voorburg, lakcorrectie Voorburg, keramische coating Voorburg, autopoetsen Voorburg, Thijs Detailing',
    subheading: 'Vanuit Voorburg, met Het Loo, Leeuwensteyn en Essesteijn, rijdt u in ongeveer 25 minuten naar onze studio in Monster. Voor auto\u2019s die er verzorgd bij moeten staan — van dagelijkse auto tot sportwagen — is dat een kleine afstand met een groot verschil.',
    benefits: [
      'Studio binnen ± 25 minuten vanuit Voorburg',
      'Ook specialistische oldtimer- en sportwagenbehandeling',
      'Lakdiktemeting en inspectie vooraf',
      'Beveiligde stallung voor meerdere dagen',
      'Vaste prijzen vooraf na gratis inspectie',
    ],
    sections: [
      {
        id: 'plaatselijk',
        heading: 'Detailing in Voorburg',
        paragraphs: [
          'Voorburg kent een gevarieerde autopopulatie: van gezinsauto\u2019s in Het Loo en Essesteijn tot sport- en oldtimers die er verzorgd bij moeten staan. De lak vangt hier stof van de stad, teer van de routes naar Den Haag en in de winter pekel.',
          'Klanten uit Voorburg brengen hun auto naar de studio in Monster voor behandelingen van Refresh tot Signature Detail, of laten periodiek onderhoud op locatie verzorgen.',
        ],
      },
      {
        id: 'praktisch',
        heading: 'Hoe het werkt',
        paragraphs: [
          'Via de A12 of de Laan van Nieuw Oost-Indië rijdt u in ongeveer 25 minuten naar de Havenstraat. Afspraak, auto brengen, behandeling, ophalen: wij plannen het in overleg rond uw dag.',
        ],
      },
      {
        id: 'aanbod',
        heading: 'Ons aanbod voor Voorburg',
        paragraphs: [
          'Het volledige aanbod is beschikbaar, inclusief de gespecialiseerde oldtimer- en sportwagenbehandeling met lakdiktemeting als startpunt — voor de auto\u2019s waar geen standaardpakket bij past.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Hoe ver is het van Voorburg naar de studio?',
        answer: 'Ongeveer 25 minuten rijden naar onze studio aan de Havenstraat in Monster, via de A12 of de Laan van Nieuw Oost-Indië.',
      },
      {
        question: 'Hebben jullie ervaring met sport- en oldtimers?',
        answer: 'Ja. Die auto\u2019s krijgen bij ons geen standaardpakket maar een behandeling op maat, met lakdiktemeting als startpunt en aandacht voor herstelde lakken en historische materialen. Plan een inspectie zodat wij uw auto kunnen beoordelen.',
      },
      {
        question: 'Kan mijn sportwagen meerdere dagen blijven?',
        answer: 'Ja, de studio heeft beveiligde stallung voor auto\u2019s die meerdere dagen blijven, bijvoorbeeld voor een correctie met coating of een concoursvoorbereiding.',
      },
      {
        question: 'Wat kost detailing in Voorburg?',
        answer: 'Onze tarieven zijn gelijk voor de hele regio. Pakketten starten vanaf € 300 voor de Refresh; correctie en coating krijgt u na inspectie als vaste prijs vooraf.',
      },
    ],
  },
  delft: {
    metaTitle: 'Auto Detailing Delft | Thijs Detailing Zuid-Holland',
    metaDescription: 'Lakcorrectie, keramische coating en interieur detailing voor Delft door Thijs Detailing vanuit Monster. Studio binnen 25 minuten. Vraag een offerte aan.',
    keywords: 'auto detailing Delft, lakcorrectie Delft, keramische coating Delft, autopoetsen Delft, Thijs Detailing',
    subheading: 'Vanuit Delft, met het Buitenhof, Voorhof en Tanthof, bent u in ongeveer 25 minuten bij onze studio in Monster. Van de kanaalkades tot de nieuwbouwwijken: uw auto krijgt bij ons de behandeling die de stad hem niet geeft.',
    benefits: [
      'Studio binnen ± 25 minuten vanuit Delft',
      'Volledig aanbod van Refresh tot Signature Detail',
      'Gratis inspectie met lakdiktemeting',
      'Ook ophalen en terugbrengen in overleg',
      'Beveiligde stallung voor meerdere dagen',
    ],
    sections: [
      {
        id: 'plaatselijk',
        heading: 'Detailing in Delft',
        paragraphs: [
          'Delft is een stad van korte afstanden en krappe parkeerplekken: portieren, bumpers en spiegels vangen het dagelijks. De lak vangt daarbij stof van de stad, vogelpoep onder de bomen en in de winter pekel langs de kanalen. Het interieur krijgt stof van de grachten en sporen van dagelijks gebruik.',
          'Klanten uit Delft, Buitenhof, Voorhof en Tanthof brengen hun auto naar de studio in Monster voor behandelingen van Refresh tot Signature Detail.',
        ],
      },
      {
        id: 'praktisch',
        heading: 'Hoe het werkt',
        paragraphs: [
          'Via de A13 of de Delftweg rijdt u in ongeveer 25 minuten naar de Havenstraat. Voor grotere behandelingen van meerdere dagen regelen wij in overleg ophalen en terugbrengen.',
        ],
      },
      {
        id: 'aanbod',
        heading: 'Ons aanbod voor Delft',
        paragraphs: [
          'Het volledige aanbod is beschikbaar: pakketten, losse diensten en wagenparkonderhoud. Voor studentenauto\u2019s en gezinswagens adviseren wij vaak de Refresh of Enhance; voor auto\u2019s die er jaren goed bij moeten blijven staan is coating de investering die terugverdient.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Hoe ver is het van Delft naar de studio?',
        answer: 'Ongeveer 25 minuten rijden naar onze studio aan de Havenstraat in Monster, via de A13 of de Delftweg.',
      },
      {
        question: 'Mijn auto heeft parkeerschade — kunnen jullie dat verhelpen?',
        answer: 'Lichte krasjes en swirls van parkeerperikelen zijn met spot repair of correctie te verhelpen. Zit de kras tot in de kleurlaag, dan verwijzen wij u eerlijk door naar een spuitbedrijf. Kom langs voor een beoordeling.',
      },
      {
        question: 'Kan ik mijn auto laten ophalen in Delft?',
        answer: 'In overleg regelen wij ophalen en terugbrengen voor grotere behandelingen binnen het werkgebied. Vraag ernaar bij het inplannen.',
      },
      {
        question: 'Wat kost detailing in Delft?',
        answer: 'Onze tarieven zijn gelijk voor de hele regio. Pakketten starten vanaf € 300 voor de Refresh; correctie en coating krijgt u na inspectie als vaste prijs vooraf.',
      },
    ],
  },
  maassluis: {
    metaTitle: 'Auto Detailing Maassluis | Thijs Detailing Zuid-Holland',
    metaDescription: 'Lakverzorging, lakcorrectie en coating voor Maassluis door Thijs Detailing in Monster. Studio binnen 25 minuten. Plan vandaag uw afspraak.',
    keywords: 'auto detailing Maassluis, lakcorrectie Maassluis, keramische coating Maassluis, autopoetsen Maassluis, Thijs Detailing',
    subheading: 'Maassluis ligt aan de waterkant met de Aalkeetbuurt en Achterland als woonwijken — en met de haven en de industrie eromheen. Onze studio in Monster ligt binnen 25 minuten rijden: de plek waar uw auto de behandeling krijgt die het rivierklimaat hem niet geeft.',
    benefits: [
      'Studio binnen ± 25 minuten vanuit Maassluis',
      'Aandacht voor haven- en industrie-vervuiling',
      'Gratis inspectie met lakdiktemeting',
      'Volledig aanbod van Refresh tot Signature Detail',
      'Vaste prijzen vooraf na inspectie',
    ],
    sections: [
      {
        id: 'plaatselijk',
        heading: 'Detailing in Maassluis',
        paragraphs: [
          'Maassluis ligt aan de Nieuwe Waterweg, met haven- en industrieactiviteit in de buurt. Uw lak vangt hier niet alleen pekel in de winter maar ook fijn stof en roetafzetting die de glans dof maken. Een gewone wasbeurt haalt dat niet weg; decontaminatie wel.',
          'Klanten uit Maassluis, Aalkeetbuurt en Achterland brengen hun auto naar de studio in Monster voor behandelingen van was tot coating.',
        ],
      },
      {
        id: 'praktisch',
        heading: 'Hoe het werkt',
        paragraphs: [
          'Via de A20 of de Maasluiseweg rijdt u in ongeveer 25 minuten naar de Havenstraat. Voor auto\u2019s die meerdere dagen blijven is er beveiligde stallung in de studio.',
        ],
      },
      {
        id: 'aanbod',
        heading: 'Ons aanbod voor Maassluis',
        paragraphs: [
          'Het volledige aanbod is beschikbaar: pakketten, losse diensten en wagenparkonderhoud. Voor auto\u2019s in haven- of industrieomgeving adviseren wij minimaal een jaarlijkse decontaminatie en als bescherming coating.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Hoe ver is het van Maassluis naar de studio?',
        answer: 'Ongeveer 25 minuten rijden naar onze studio aan de Havenstraat in Monster, via de A20 of de Maasluiseweg.',
      },
      {
        question: 'Mijn auto oogt dofig — wat helpt daar tegen?',
        answer: 'Dofheid is vaak een combinatie van vervuiling en lichte swirls. Na decontaminatie en een polijstbeurt komt de glans meestal direct terug. Kom langs voor een inspectie; wij laten u tijdens de inspectie zien wat wij verwachten.',
      },
      {
        question: 'Is een coating zinvol bij industrieel stof?',
        answer: 'Ja. Een coating maakt het oppervlak glad zodat stof minder vasthecht en het wassen makkelijker wordt. Voor auto\u2019s in haven- of industrieomgeving adviseren wij coating met jaarlijkse onderhoudsbeurt.',
      },
      {
        question: 'Kan ik mijn auto laten ophalen in Maassluis?',
        answer: 'In overleg regelen wij ophalen en terugbrengen voor grotere behandelingen binnen het werkgebied. Vraag ernaar bij het inplannen.',
      },
    ],
  },
  'hoek-van-holland': {
    metaTitle: 'Auto Detailing Hoek van Holland | Thijs Detailing',
    metaDescription: 'Lakverzorging, lakcorrectie en coating voor Hoek van Holland door Thijs Detailing in Monster. Specialist in kust- en zoutinvloeden. Plan uw afspraak.',
    keywords: 'auto detailing Hoek van Holland, lakcorrectie Hoek van Holland, keramische coating Hoek van Holland, autopoetsen strand, Thijs Detailing',
    subheading: 'Hoek van Holland is de kust in het extreem: zoutsproei bij elke westenwind, zand op de lak en pekel in de winter. Onze studio in Monster ligt binnen 25 minuten — en wij weten precies wat deze omgeving met uw auto doet.',
    benefits: [
      'Specialist in zout-, zand- en kustinvloeden',
      'Studio binnen ± 25 minuten vanuit Hoek van Holland',
      'Decontaminatie afgestemd op kustvervuiling',
      'Coating met bescherming tegen zoutsproei',
      'Beveiligde stallung voor meerdere dagen',
    ],
    sections: [
      {
        id: 'plaatselijk',
        heading: 'Detailing in Hoek van Holland',
        paragraphs: [
          'In Hoek van Holland, Dorpskern en op Duinstrand krijgt uw lak het zwaarst van de regio: zoutsproei die lak en velgen aantast, zand dat bij het wassen krasjes maakt, en pekel in de winter die zich overal in vastzet. Een gewone wasstraat maakt het hier eerder erger dan beter.',
          'Klanten uit Hoek van Holland brengen hun auto naar de studio in Monster voor behandelingen die op de kustomstandigheden zijn afgestemd: grondige decontaminatie, correctie waar nodig en bescherming die tegen zout kan.',
        ],
      },
      {
        id: 'praktisch',
        heading: 'Hoe het werkt',
        paragraphs: [
          'Via de Monsterseweg of de Strandweg rijdt u in ongeveer 25 minuten naar de Havenstraat. Voor auto\u2019s die meerdere dagen blijven, bijvoorbeeld voor een correctie met coating, is er beveiligde stallung.',
        ],
      },
      {
        id: 'aanbod',
        heading: 'Ons aanbod voor Hoek van Holland',
        paragraphs: [
          'Het volledige aanbod is beschikbaar. Voor kustauto\u2019s adviseren wij minimaal een jaarlijkse decontaminatie en als bescherming een keramische coating op lak én velgen — zoutsproei maakt niet onderscheid.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Mijn auto heeft roestvlekken van de zee — is dat te verhelpen?',
        answer: 'Vliegroest en zoutaanslag zijn met een ijzerreactiemiddel en decontaminatie meestal goed te verwijderen. Is de lak zelf al aangetast, dan is de schade deels blijvend; hoe sneller u handelt, hoe kleiner de schade. Kom langs voor een inspectie.',
      },
      {
        question: 'Hoe ver is het van Hoek van Holland naar de studio?',
        answer: 'Ongeveer 25 minuten rijden via de Monsterseweg naar onze studio aan de Havenstraat in Monster.',
      },
      {
        question: 'Welke bescherming werkt aan de kust het best?',
        answer: 'Een keramische coating op lak en velgen is de beste verdediging tegen zoutsproei en maakt het verwijderen van zand en aanslag veel eenvoudiger. Combineer met een jaarlijkse onderhoudsbeurt voor maximale standtijd.',
      },
      {
        question: 'Helpt een wasstraat tegen zandschade?',
        answer: 'Nee — een wasstraat met borstels wrijft zand over de lak en maakt de swirls alleen maar erger. Voor een auto aan de kust is een handwas met voorwas de enige veilige methode, of laat het aan ons over in de studio.',
      },
    ],
  },
};
