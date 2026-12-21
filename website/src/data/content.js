// Inhalte für Do Step Inn Living, zweisprachig.
//
// Quellen, alle vom Betreiber:
//   • DoStepInn-Living_Web_English.docx — Standorte, Zimmertypen, Preisliste,
//     Zielgruppen, Ausstattung. Englische Texte daraus wörtlich übernommen.
//   • Firmenflyer „Ihr Langzeit-Hotel in Wien" — Firmenangebot Meidling.
//   • Website-Texte, Logo, Farbblatt.
//
// Die deutschen Fassungen der Standort- und Zimmertexte sind Übersetzungen des
// englischen Dokuments und noch nicht freigegeben — siehe copy/brand-kit.md.

export const SPRACHEN = ["de", "en"];

/**
 * Buchungsmaschine. Nur die Hotelzimmer sind online buchbar -- Apartment- und
 * Langzeitzimmer laufen laut Betreiber ueber Anfrage. Das Skript und das
 * Stylesheet liegen in index.html, wie vom Anbieter vorgegeben.
 */
export const IBE = {
  schluessel: "f291a9eb-f08c-4cfc-b119-ce5c644b691e",
  anbieter: "uphotel.agency",
  hinweis: {
    de: "Online buchbar sind die Hotelzimmer. Apartmentwohnungen und Langzeitzimmer vergeben wir auf Anfrage — schreib uns einfach.",
    en: "The hotel rooms can be booked online. Apartment flats and long-stay rooms are arranged on request — just write to us.",
  },
};

export const KONTAKT = {
  email: "reservierung@dostepinn.at",
  // Zwei Nummern, zwei Zustaendigkeiten: die Reservierung ist werktags
  // besetzt, die Rezeption rund um die Uhr.
  telefon: "+43 676 3682844",
  telefonHref: "tel:+436763682844",
  telefonZeiten: { de: "Mo–Fr 08:00–17:00 Uhr", en: "Mon–Fri 8 am – 5 pm" },
  rezeption: "+43 699 19232769",
  rezeptionHref: "tel:+4369919232769",
  rezeptionZeiten: { de: "24 Stunden an 365 Tagen", en: "24 hours, 365 days a year" },
  betreiber: "Kern Beherbergungsbetriebs GmbH",
  home: "https://dostepinn-living.at/",
  agb: "https://dostepinn-living.at/contact-copy/",
};

export const anfrageHref = (betreff, text) =>
  `mailto:${KONTAKT.email}?subject=${encodeURIComponent(betreff)}&body=${encodeURIComponent(text)}`;

// --- Zimmertypen ------------------------------------------------------------
/**
 * Aufnahmen aus den Zimmern. Bewusst nicht einzelnen Zimmertypen zugeordnet:
 * aus den Bildern geht nicht hervor, ob ein Standard- oder ein Premiumzimmer
 * zu sehen ist, und das zu behaupten waere geraten. Die Zeilen beschreiben
 * deshalb nur, was tatsaechlich im Bild ist.
 */
/**
 * Diese Aufnahmen zeigen Hotelzimmer, nicht Apartmentzimmer -- die beiden
 * Produkte sehen deutlich verschieden aus. Weil das Bildband in der Sektion
 * ueber die Zimmertypen steht, muss der Unterschied dabeistehen, sonst liest
 * man die Bilder als Abbildung der vier Typen.
 */
export const ZIMMER_BILDER_HINWEIS = {
  de: "Aufnahmen aus den Hotelzimmern.",
  en: "Photographs of the hotel rooms.",
};

export const ZIMMER_BILDER = [
  {
    src: "/img/zimmer/zimmer-raum.jpg",
    titel: { de: "Tageslicht", en: "Daylight" },
    alt: { de: "Zimmer mit Bett, Dachschräge und Fenster zur Stadt", en: "Room with bed, sloped ceiling and a window onto the city" },
  },
  {
    src: "/img/zimmer/zimmer-arbeiten.jpg",
    titel: { de: "Arbeiten", en: "Working" },
    alt: { de: "Gast arbeitet mit Laptop am Bett, Telefonat am Fenster", en: "A guest working on a laptop on the bed, on the phone by the window" },
  },
  {
    src: "/img/zimmer/zimmer-ankommen.jpg",
    titel: { de: "Ankommen", en: "Settling in" },
    alt: { de: "Gast räumt den Schrank ein, Koffer daneben, Fernseher an der Wand", en: "A guest unpacking into the wardrobe, suitcase beside it, TV on the wall" },
  },
  {
    src: "/img/zimmer/zimmer-tuer.jpg",
    titel: { de: "An der Tür", en: "At the door" },
    alt: { de: "Gast mit Telefon an der Zimmertür, Garderobenhaken und Türschild", en: "A guest with a phone at the room door, coat hooks and door hanger" },
  },
];

/**
 * Bildband direkt unter dem Header. Die Reihenfolge erzaehlt den Aufenthalt:
 * ankommen, fruehstuecken, oben stehen, anstossen. Hoch- und Querformate
 * liegen in verschiedenen Rastern, damit keines beschnitten werden muss.
 */
export const HEADER_BILDER = [
  {
    src: "/img/header/ankunft.jpg",
    hoch: true,
    titel: { de: "Ankommen", en: "Arriving" },
    alt: { de: "Gast mit Koffer öffnet die Zimmertür mit dem Telefon", en: "A guest with a suitcase opening the room door with their phone" },
  },
  {
    src: "/img/header/fruehstueck.jpg",
    hoch: false,
    titel: { de: "Frühstück", en: "Breakfast" },
    alt: { de: "Teller wird beim Frühstück gefüllt", en: "A plate being filled at breakfast" },
  },
  {
    src: "/img/header/dachterrasse.jpg",
    hoch: false,
    titel: { de: "Dachterrasse", en: "Roof terrace" },
    alt: { de: "Drei Gäste mit Getränken auf der Dachterrasse über den Dächern Wiens", en: "Three guests with drinks on the roof terrace above the rooftops of Vienna" },
  },
  {
    src: "/img/header/anstossen.jpg",
    hoch: true,
    titel: { de: "Feierabend", en: "End of the day" },
    alt: { de: "Zwei Gäste stoßen auf der Dachterrasse an", en: "Two guests raising a toast on the roof terrace" },
  },
];

export const ZIMMERTYPEN = [
  {
    id: "apartmentzimmer",
    tarif: "standard",
    name: { de: "Apartmentzimmer", en: "Apartment room" },
    kern: { de: "Geteiltes Bad", en: "Shared bathroom" },
    text: {
      de: "Als Einzel-, Doppel- oder Zweibettzimmer verfügbar. Mit Mini-Kühlschrank, TV und WLAN. Dusche und WC liegen außerhalb des Zimmers und werden geteilt.",
      en: "Available as a single, double or twin room; equipped with mini fridge, TV and WiFi; shared shower and toilet facilities outside",
    },
    bilder: [
      {
        src: "/img/zimmertypen/ap-vierbett.jpg",
        titel: { de: "Vier Betten", en: "Four beds" },
        alt: {
          de: "Zimmer mit Stockbett und zwei Einzelbetten, gelbe Wände, Holzboden",
          en: "Room with a bunk bed and two single beds, yellow walls, wooden floor",
        },
      },
      {
        src: "/img/zimmertypen/ap-vierbett-fenster.jpg",
        titel: { de: "Am Fenster", en: "By the window" },
        alt: {
          de: "Dieselben vier Betten vom Fenster aus, mit Nachtkästchen und Jalousie",
          en: "The same four beds seen from the window, with bedside tables and a blind",
        },
      },
      {
        src: "/img/zimmertypen/ap-fuenfbett.jpg",
        titel: { de: "Mehr Betten", en: "More beds" },
        alt: {
          de: "Zimmer mit zwei Stockbetten, Fenster und Kühlschrank",
          en: "Room with two bunk beds, a window and a fridge",
        },
      },
      {
        src: "/img/zimmertypen/ap-vorraum.jpg",
        titel: { de: "Vorraum", en: "Entrance" },
        alt: {
          de: "Vorraum mit offenen Schränken, Kleiderhaken, Kühlschrank und Gläsern auf dem Tablett",
          en: "Entrance area with open wardrobes, coat hooks, a fridge and glasses on a tray",
        },
      },
      {
        src: "/img/zimmertypen/ap-dusche.jpg",
        titel: { de: "Dusche", en: "Shower" },
        alt: {
          de: "Duschkabine mit Waschbecken, Wände in Steinoptik",
          en: "Shower cubicle with washbasin, stone-look walls",
        },
      },
      {
        src: "/img/zimmertypen/ap-wc.jpg",
        titel: { de: "WC", en: "Toilet" },
        alt: {
          de: "WC mit Waschbecken, Wände in Steinoptik",
          en: "Toilet with washbasin, stone-look walls",
        },
      },
    ],
  },
  {
    id: "apartmentzimmer-hochbett",
    tarif: "standard",
    name: { de: "Apartmentzimmer mit Hochbett", en: "Apartment room with loft bed" },
    kern: { de: "Platz für eine Person mehr", en: "Room for one more" },
    text: {
      de: "Als Einzel- oder Zweibettzimmer mit zusätzlichem Hochbett. Mit Mini-Kühlschrank, TV und WLAN. Dusche und WC liegen außerhalb und werden geteilt.",
      en: "Available as a single or twin room with an additional loft bed; equipped with mini fridge, TV and WiFi; shared shower and toilet facilities outside",
    },
    bilder: [
      {
        src: "/img/zimmertypen/hb-zimmer.jpg",
        titel: { de: "Hochbett", en: "Loft bed" },
        alt: {
          de: "Zimmer mit Hochbett über dem Einzelbett, Leiter, Schrank und Kühlschrank",
          en: "Room with a loft bed above the single bed, ladder, wardrobe and fridge",
        },
      },
      {
        src: "/img/zimmertypen/hb-hochbett.jpg",
        titel: { de: "Drei Schlafplätze", en: "Three beds" },
        alt: {
          de: "Hochbett über zwei Einzelbetten, Leiter an der Wand",
          en: "Loft bed above two single beds, ladder against the wall",
        },
      },
      {
        src: "/img/zimmertypen/hb-raum.jpg",
        titel: { de: "Mit Schreibtisch", en: "With a desk" },
        alt: {
          de: "Hochbett, Einzelbett, Schreibtisch mit Hocker und TV",
          en: "Loft bed, single bed, desk with a stool and a TV",
        },
      },
      {
        src: "/img/zimmertypen/hb-schrank.jpg",
        titel: { de: "Schrank und TV", en: "Wardrobe and TV" },
        alt: {
          de: "Offener Schrank mit Kleiderbügeln und Kühlschrank, TV an der Wand",
          en: "Open wardrobe with hangers and a fridge, TV on the wall",
        },
      },
      {
        src: "/img/zimmertypen/hb-dusche.jpg",
        titel: { de: "Dusche", en: "Shower" },
        alt: {
          de: "Duschkabine mit Waschbecken, Wände in Steinoptik",
          en: "Shower cubicle with washbasin, stone-look walls",
        },
      },
      {
        src: "/img/zimmertypen/hb-wc.jpg",
        titel: { de: "WC", en: "Toilet" },
        alt: {
          de: "WC mit Waschbecken und Spiegel, Wände in Steinoptik",
          en: "Toilet with washbasin and mirror, stone-look walls",
        },
      },
    ],
  },
  {
    id: "hotelzimmer",
    tarif: "premium",
    name: { de: "Hotelzimmer", en: "Hotel room" },
    kern: { de: "Eigenes Bad", en: "Private bathroom" },
    text: {
      de: "Als Einzel-, Doppel- oder Zweibettzimmer mit eigener Dusche und eigenem WC. Mit Mini-Kühlschrank, TV und WLAN.",
      en: "Available as a single, double or twin room with private shower and toilet; equipped with mini fridge, TV and WiFi",
    },
    bilder: [
      {
        src: "/img/zimmertypen/hotel-zimmer.jpg",
        titel: { de: "Doppelzimmer", en: "Double room" },
        alt: {
          de: "Helles Dachzimmer mit Doppelbett, Nachtkästchen und Fenster über die Dächer",
          en: "Bright attic room with a double bed, bedside tables and a window over the rooftops",
        },
      },
      {
        src: "/img/zimmertypen/hotel-doppel.jpg",
        titel: { de: "Mit eigenem Bad", en: "With a private bathroom" },
        alt: {
          de: "Zimmer mit Doppelbett, Schreibtisch, TV, Kühlschrank im Regal und offener Badtür",
          en: "Room with a double bed, desk, TV, fridge on the shelf and the bathroom door open",
        },
      },
      {
        src: "/img/zimmertypen/hotel-bad.jpg",
        titel: { de: "Eigenes Bad", en: "Private bathroom" },
        alt: {
          de: "Eigenes Bad mit Duschkabine, Waschbecken und WC",
          en: "Private bathroom with a shower cubicle, washbasin and toilet",
        },
      },
      {
        src: "/img/zimmertypen/hotel-paar.jpg",
        titel: { de: "Ankommen", en: "Settling in" },
        alt: {
          de: "Zwei Gäste sitzen auf dem Bett und sehen gemeinsam auf ein Tablet",
          en: "Two guests sitting on the bed, looking at a tablet together",
        },
      },
      {
        src: "/img/zimmertypen/hotel-arbeiten.jpg",
        titel: { de: "Arbeiten", en: "Working" },
        alt: {
          de: "Gast arbeitet mit Laptop und Telefon auf dem Bett, Tageslicht vom Fenster",
          en: "A guest working on the bed with a laptop and phone, daylight from the window",
        },
      },
      {
        src: "/img/zimmertypen/hotel-schrank.jpg",
        titel: { de: "Schrank und TV", en: "Wardrobe and TV" },
        alt: {
          de: "Offener Schrank mit Kleiderbügeln, Flachbildschirm daneben, Koffer am Boden",
          en: "Open wardrobe with hangers, a flat screen beside it and a suitcase on the floor",
        },
      },
    ],
  },
  {
    id: "mini-apartment",
    tarif: "mini",
    name: { de: "Mini-Apartment", en: "Mini-Apartment" },
    kern: { de: "Eigene Küche", en: "Own kitchen" },
    text: {
      de: "Smarte Wohnung mit Dusche, WC und Kitchenette.",
      en: "A smart flat with shower, toilet and kitchenette.",
    },
  },
  {
    id: "mehrbettzimmer",
    tarif: "standard",
    name: { de: "Zimmer für 3 oder 4 Personen", en: "Room for 3 or 4 people" },
    kern: { de: "Für Gruppen und Teams", en: "For groups and teams" },
    text: {
      de: "Zimmer für drei oder vier Personen. Mit Mini-Kühlschrank, TV und WLAN.",
      en: "Rooms for three or four people; equipped with mini fridge, TV and WiFi",
    },
  },
];

// --- Preise: Firmenflyer „Ihr Langzeit-Hotel in Wien" ----------------------
// Inklusive USt. und Ortstaxe. Vom Betreiber als verbindlich bestätigt — die
// Netto-Liste der Website und die Staffel aus dem Living-Webdokument werden
// bewusst nicht verwendet, damit nie zwei Grundlagen vermischt werden.
export const KATEGORIEN = [
  { id: "ez",  name: { de: "Einzelzimmer", en: "Single room" },              nacht: 48.0, woche: 287.0, monat: 798.0 },
  { id: "dz1", name: { de: "Doppelzimmer 1 PAX", en: "Double room, 1 pax" }, nacht: 51.2, woche: 308.0, monat: 858.0 },
  { id: "dz2", name: { de: "Doppelzimmer 2 PAX", en: "Double room, 2 pax" }, nacht: 55.0, woche: 329.0, monat: 930.0 },
  { id: "zbz", name: { de: "Zweibettzimmer", en: "Twin room" },              nacht: 55.0, woche: 329.0, monat: 930.0 },
  { id: "dbz", name: { de: "Dreibettzimmer", en: "Triple room" },            nacht: 60.0, woche: 364.0, monat: 1020.0 },
  { id: "vbz", name: { de: "Vierbettzimmer", en: "Quadruple room" },         nacht: 68.0, woche: 413.0, monat: 1170.0 },
];

// Zusatzleistungen, ebenfalls Firmenflyer, inkl. USt.
// "proNacht" entscheidet, ob der Rechner mit der Nächtezahl multipliziert oder
// eine frei wählbare Stückzahl anbietet.
export const EXTRAS = [
  { id: "fruehstueck", preis: 10.8, proNacht: true,
    name: { de: "Frühstück", en: "Breakfast" },
    detail: {
      de: "Im InnSider, Mo–Fr 07:30–10:00 · Samstag, Sonntag und Feiertag 07:30–11:00",
      en: "At the InnSider, Mon–Fri 7:30–10 am · Saturdays, Sundays and public holidays 7:30–11 am",
    } },
  { id: "abendessen", preis: 15.8, proNacht: true,
    name: { de: "Abendessen", en: "Dinner" },
    detail: { de: "Im InnSider, Mo–Fr 14:00–19:00", en: "At the InnSider, Mon–Fri 2–7 pm" } },
  { id: "reinigung", preis: 16.0, proNacht: false,
    name: { de: "Zusatzreinigung", en: "Extra cleaning" },
    detail: { de: "Gesamtreinigung inkl. Bettwäschewechsel", en: "Full clean including a change of linen" } },
  { id: "wechsel", preis: 21.6, proNacht: false,
    name: { de: "Reinigung bei MitarbeiterInnenwechsel", en: "Cleaning between staff changes" },
    detail: { de: "Für einen reibungslosen Wechsel", en: "For a smooth handover" } },
  { id: "wipark", preis: 16.5, proNacht: true,
    name: { de: "Parken WIPARK Garage", en: "Parking, WIPARK garage" },
    detail: { de: "Tagespauschale, extern", en: "Daily rate, external" } },
  { id: "parkride", preis: 4.99, proNacht: true,
    name: { de: "Parken Park&Ride Hetzendorf", en: "Parking, Park&Ride Hetzendorf" },
    detail: { de: "Tagespauschale, extern", en: "Daily rate, external" } },
];

export const EXTRAS_FUSSNOTE = {
  de: "Parken extern, diverse Tarife (Abendpauschale, Tagespauschale, Wochenkarte, Dauerparker).",
  en: "Parking is external, various rates available (evening, daily, weekly, season ticket).",
};

export const MINDEST_NAECHTE = 3;   // Nachtpreis gilt laut Flyer ab 3 Nächten
export const MONAT_NAECHTE = 30;
export const SCHLUESSELKAUTION = 30;

export const PREIS_REGELN = {
  de: [
    "Alle Preise inkl. USt. und Ortstaxe, pro Zimmer. Angebot nach Verfügbarkeit, Preisänderungen vorbehalten.",
    "Der Nachtpreis gilt ab 3 Nächten (So–Fr), der Wochenpreis ab 7 Nächten, der Monatspreis ab 30 Nächten.",
    "Bei Monats- und Wochenzimmern ist wöchentlich eine Reinigung inkl. Bettwäschewechsel inkludiert. Bei kürzeren Aufenthalten wird täglich Klopapier aufgefüllt, Mist entleert und auf Wunsch werden Handtücher gewechselt.",
    "Ab einer Vertragsdauer von 3 Monaten entfällt die Ortstaxe — der finale Preis wird dann individuell gerechnet.",
    "Keine Kaution und keine Provision — lediglich eine Schlüsselkaution von 30 €, bis der Schlüssel retourniert wird.",
  ],
  en: [
    "All prices include VAT and city tax, per room. Subject to availability; prices may change.",
    "The nightly rate applies from 3 nights (Sun–Fri), the weekly rate from 7 nights, the monthly rate from 30 nights.",
    "Weekly and monthly rooms include one clean per week with a change of linen. On shorter stays, toilet paper is restocked daily, bins are emptied and towels changed on request.",
    "From a contract term of 3 months the city tax no longer applies — the final price is then calculated individually.",
    "No deposit and no commission — only a € 30 key deposit, held until the key is returned.",
  ],
};

// --- Standorte --------------------------------------------------------------
/**
 * Zwei verschiedene Dinge stehen in dieser Liste, und das muss sichtbar sein:
 * die Do-Step-Inn-Hotels einerseits, die Apartmentwohnungen andererseits.
 * Suedtiroler Platz und Kollergasse hiessen hier faelschlich "Do Step Inn" --
 * sie sind keine Hotels, sondern Wohnungen. In der Felberstrasse gibt es
 * beides. Deshalb traegt jeder Eintrag ein `art`-Feld, das auf der Karte steht.
 */
export const STANDORTE = [
  {
    id: "felberstrasse",
    name: "Do Step Inn Hotel",
    art: { de: "Hotel & Apartmentwohnungen", en: "Hotel & apartment flats" },
    strasse: "Felberstraße 20",
    ort: "1150 Wien",
    bahnhof: { de: "Wien Westbahnhof · 3 Minuten zu Fuß", en: "Wien Westbahnhof · 3 minutes on foot" },
    text: {
      de: "Unser Hauptstandort, drei Gehminuten vom Westbahnhof: direkte Busverbindung zum Flughafen, Bahn, die U3 und U6 sowie fünf Straßenbahnhaltestellen. Die Rezeption ist täglich von 7 bis 24 Uhr besetzt und hilft bei allen Fragen weiter.",
      en: "Do Step Inn Hotel is our headquarter, located only a 3 minute's walking distance from Wien-Westbahnhof train station where you find a direct connection to the airport (via bus); the railway; 2 underground lines U3 and U6 as well as 5 tram stops. Our front desk is happy to answer all your questions and assist you with problems daily between 7 am and midnight.",
    },
    zusatz: {
      de: "Neben den Hotelzimmern gibt es im Nachbargebäude zahlreiche Langzeitzimmer. Alle Gäste nutzen die großzügigen Gemeinschaftsflächen: Lounge, Hotelbar, Gemeinschaftsraum, Gästeküche, eine Fun Lounge mit Billard und Darts sowie den Garten.",
      en: "At Do Step Inn Hotel we offer a great variety of private hotel rooms as well as numerous long term rooms in the next door building. All rooms enjoy access to our spacious common areas such as the lounge, the hotel bar, the common room and guest kitchen as well as a fun lounge equipped with billard & dart and our back garden.",
    },
    merkmale: {
      de: ["Rezeption täglich 07:00–24:00", "Lounge, Hotelbar & Gemeinschaftsraum", "Gästeküche", "Billard & Darts", "Garten"],
      en: ["Front desk daily 7 am – midnight", "Lounge, hotel bar & common room", "Guest kitchen", "Billiards & darts", "Back garden"],
    },
  },
  {
    id: "meidling",
    name: "Do Step Inn Meidling",
    art: { de: "Hotel", en: "Hotel" },
    strasse: "Wurmbstraße 36",
    ort: "1120 Wien",
    bahnhof: { de: "Wien Meidling · 3 Minuten zu Fuß", en: "Wien Meidling · 3 minutes on foot" },
    text: {
      de: "Drei Gehminuten vom Bahnhof Wien Meidling: direkte Zugverbindung zum Flughafen, Bahnhof mit Anbindung zu sämtlichen internationalen Zügen, die U6 sowie mehrere Bus- und Straßenbahnhaltestellen. Direkt gegenüber der Europlaza und in unmittelbarer Nähe vieler Einkaufsmöglichkeiten.",
      en: "Do Step Inn Hotel Meidling is a 3 min walking distance from Wien-Meidling train station where you find a direct connection to the airport (via train); a station served by all international trains; the underground line U6 and several bus and tram stops. This location is situated in close proximity to a variety of shopping options and located just opposite of the Europlaza.",
    },
    zusatz: {
      de: "Meidling bietet zahlreiche Hotelzimmer, ein Mini-Apartment sowie Apartmentzimmer mit Hochbett. Alle Zimmer haben Zugang zur Gemeinschaftsküche und sind mit eigenem Kühlschrank ausgestattet. Für Gruppen und Firmen gibt es Speziallösungen.",
      en: "Do Step Inn Meidling offers a great number of hotel rooms, one mini apartment and apartment rooms with a loft bed. All our rooms get access to public kitchen facilities and are equipped with a personal small fridge in each room. For groups and companies we arrange tailored solutions.",
    },
    merkmale: {
      de: ["Gegenüber der Europlaza", "Gemeinschaftsküche", "Hotelzimmer & Apartmentzimmer", "Speziallösungen für Gruppen und Firmen"],
      en: ["Opposite Europlaza", "Shared kitchen", "Hotel rooms & apartment rooms", "Tailored solutions for groups and companies"],
    },
  },
  {
    id: "central",
    name: "Apartmentwohnung Südtiroler Platz",
    art: { de: "Apartmentwohnung", en: "Apartment flat" },
    strasse: "Südtiroler Platz 3",
    ort: "1040 Wien",
    bahnhof: { de: "Wien Hauptbahnhof · gegenüber", en: "Wien Hauptbahnhof · opposite" },
    text: {
      de: "Direkt gegenüber dem Hauptbahnhof: Direktverbindung zum Flughafen, Hauptbahnhof Wien, die U1 und mehrere Straßenbahnlinien. Das Schloss Belvedere ist in zehn Gehminuten erreichbar.",
      en: "Do Step Inn Central is located opposite of Wien Hauptbahnhof, the central train station, where you find a direct connection to the airport, the railway, underground line U1 and multiple tram stops. It is also located within a 10 minutes walking distance to Belvedere castle, one Vienna's most popular attractions.",
    },
    zusatz: {
      de: "Am Südtiroler Platz befinden sich drei Mini-Apartments, die jeweils mit Doppelbett, eigenem Badezimmer, TV und Kitchenette ausgestattet sind.",
      en: "At Südtiroler Platz there are three mini apartments, each with a double bed, a private bathroom, a TV and a kitchenette.",
    },
    merkmale: {
      de: ["Frisch renoviert", "3 Mini-Apartment-Doppelzimmer", "Eigenes Bad je Zimmer", "10 Minuten zum Belvedere"],
      en: ["Newly renovated", "3 mini apartment double rooms", "Private bathroom per room", "10 minutes to Belvedere"],
    },
  },
  {
    id: "kollergasse",
    name: "Apartmentwohnung Kollergasse",
    art: { de: "Apartmentwohnung", en: "Apartment flat" },
    strasse: "Kollergasse 9",
    ort: "1030 Wien",
    bahnhof: { de: "Wien Mitte · 7 Minuten zu Fuß", en: "Wien Mitte · 7 minutes on foot" },
    text: {
      de: "Sieben Gehminuten von der Station Wien Mitte entfernt: Direktverbindung zum Flughafen, Bahn, die U3 und U4, Straßenbahn sowie ein großes Einkaufszentrum.",
      en: "Our apartments in Kollergasse are a 7 minute walk from Wien Mitte station, where you find a direct connection to the airport, the railway, underground line U3 and U4 and tram as well as a large shopping mall.",
    },
    zusatz: {
      de: "In der Kollergasse befinden sich vier Apartmentzimmer mit Hochbett. Alle Zimmer haben TV und Kühlschrank; Küche, Bad und WC werden geteilt.",
      en: "In Kollergasse there are four apartment rooms with a loft bed. All rooms are equipped with a TV and a small fridge and are able to access a mutual kitchen as well as shared bathroom and toilet facilities.",
    },
    merkmale: {
      de: ["Moderne Wohnung", "Vier Apartmentzimmer mit Hochbett", "Geteilte Küche & Bad", "U3 und U4"],
      en: ["Modern flat", "Four apartment rooms with loft bed", "Shared kitchen & bathroom", "U3 and U4"],
    },
  },
];

// --- „Easy living" ----------------------------------------------------------
export const VORTEILE = {
  de: [
    "Fixe Monatsmiete, ohne Zusatzkosten für Strom oder Instandhaltung",
    "Einzug ohne Kaution",
    "Zimmer in allen Größen und für jedes Budget, mit oder ohne eigenes Bad",
    "Jedes Zimmer mit TV und Kühlschrank, dazu die Möglichkeit zur Mitbenutzung der Gemeinschaftsküche und kostenloses WLAN",
    "Als Hotel sind wir bei technischen Problemen und Instandhaltung immer ansprechbar",
    "Zentrale Standorte in ganz Wien, alle bestens an die Öffis und die Bahnhöfe angebunden",
  ],
  en: [
    "We offer a fixed monthly rent without any additional costs for electricity or maintenance",
    "You are able to move in without having to pay a deposit",
    "Rooms in all shapes and sizes, for all budgets, both with and without private bathroom facilities",
    "All rooms are equipped with their own TV, plates, cutlery and fridge and have access to common kitchen facilities. All rooms offer free WiFi",
    "As a hotel, we are always available to assist with technical difficulties and maintenance issues",
    "Our long term rooms are situated in different central locations throughout Vienna; all locations offer perfect access to public transport as well as Vienna's main train stations",
  ],
};

export const ZIELGRUPPEN = {
  de: [
    "Alle, die komfortabel und preiswert in Wien wohnen wollen",
    "Alle, die längerfristig eine Unterkunft suchen",
    "Studierende jeden Alters",
    "Pendelnde und Arbeitssuchende ohne festen Wohnsitz in Wien",
    "Wer eine Stadtwohnung sucht und eine Übergangslösung braucht",
    "Unternehmen, die Mitarbeitende längerfristig unterbringen",
  ],
  en: [
    "Everyone who wants to live in Vienna comfortably and affordably",
    "All individuals looking for long term accommodation",
    "Students of all ages",
    "Migrant workers and job hunters without permanent residency",
    "Individuals who search for a city apartment and need a transitional, interim solution",
    "Companies looking for long-term accommodation for employees",
  ],
};

/**
 * Die Gemeinschaftsküche. Der Ausstattungstext nennt sie, bisher ohne Bild --
 * und sie ist der Unterschied zwischen "Zimmer" und "auf Zeit wohnen".
 */
export const GEMEINSCHAFT_BILDER = [
  {
    src: "/img/haus/kueche-ziegelwand.jpg",
    titel: { de: "Gemeinschaftsküche", en: "Shared kitchen" },
    alt: {
      de: "Küche mit Ziegelwand: Induktionsfeld, Töpfe, Dunstabzug, Mikrowelle, Kaffeemaschine und Spüle",
      en: "Kitchen with brick wall: induction hob, pots, extractor hood, microwave, coffee machine and sink",
    },
  },
  {
    src: "/img/haus/kueche-hell.jpg",
    titel: { de: "Gemeinschaftsküche", en: "Shared kitchen" },
    alt: {
      de: "Helle Küche mit Induktionsfeld, Dunstabzug, Mikrowelle, Wasserkocher, Spüle und offenen Regalen",
      en: "Bright kitchen with induction hob, extractor hood, microwave, kettle, sink and open shelves",
    },
  },
  {
    src: "/img/haus/kueche-ziegel-weit.jpg",
    titel: { de: "Kochen und spülen", en: "Cooking and washing up" },
    alt: {
      de: "Küche an der Ziegelwand: Induktionsfeld, Dunstabzug, Mikrowelle, Spüle mit Abtropfgitter und Wasserkocher",
      en: "Kitchen along a brick wall: induction hob, extractor hood, microwave, sink with a drying rack and a kettle",
    },
  },
  {
    src: "/img/haus/kueche-ziegel-ecke.jpg",
    titel: { de: "Kochstelle", en: "The hob" },
    alt: {
      de: "Kochstelle an der Ziegelwand mit Induktionsfeld, Dunstabzug, Mikrowelle an der Wand und Küchenwerkzeug an der Leiste",
      en: "Hob against the brick wall with an extractor hood, a wall-mounted microwave and utensils on a rail",
    },
  },
];

export const AUSSTATTUNG_TEXT = {
  de: "Alle Unterkünfte sind sauber, modern und voll möbliert. Ob mit oder ohne eigenes Bad — jedes Zimmer hat TV und Kühlschrank, dazu die Möglichkeit zur Mitbenutzung der Gemeinschaftsküche und kostenloses WLAN. Handtücher und Bettwäsche sind im Preis enthalten, ebenso die wöchentliche Reinigung der Gemeinschaftsflächen. Die Reinigung des eigenen Zimmers durch unser Personal lässt sich gegen Aufpreis dazubuchen.",
  en: "All our accommodations are clean, modern and fully furnished. No matter if you choose a room with or without private bathroom, all rooms will be equipped with their own TV and fridge. You will also have access to common kitchen facilities and be able to use our free WiFi. Towels and linen are included in the price, so is a weekly cleaning of the common areas. Cleaning of your long-term room by our staff can be arranged for an additional fee.",
};

// --- Firmenkunden: aus dem Firmenflyer -------------------------------------
export const FIRMEN = {
  vorteile: {
    de: ["Klare Planbarkeit", "Entlastung Ihrer Administration", "Flexible Anpassung bei Projektänderungen", "Transparente Leistungsstruktur"],
    en: ["Clear planning", "Less work for your administration", "Flexible adjustment when projects change", "Transparent structure of services"],
  },
};

// --- InnSider ---------------------------------------------------------------
export const INNSIDER = {
  text: {
    de: "Das InnSider ist ein eigenständiges Restaurant im Haus — und der Ort, an dem Frühstück und Halbpension stattfinden.",
    en: "The InnSider is a restaurant in its own right, here in the building — and where breakfast and half board take place.",
  },
  punkte: {
    de: ["Frühstück Mo–Fr 07:30–10:00", "Samstag, Sonntag und Feiertag 07:30–11:00", "Geänderte Frühstückszeiten für Gruppen ab 15 Personen nach Absprache möglich", "InnSider Frühstücksteller mit Vorauswahl, Nachschlag jederzeit möglich — für Gruppen Frühstücksbuffet", "Warme Küche im Restaurant InnSider Mo–Fr 11:30–19:00", "Konsumation auf Firmenrechnung möglich"],
    en: ["Breakfast Mon–Fri 7:30–10 am", "Saturdays, Sundays and public holidays 7:30–11 am", "Different breakfast times for groups of 15 or more by arrangement", "InnSider breakfast plate, pre-selected, refills any time — breakfast buffet for groups", "Hot food at the InnSider restaurant, Mon–Fri 11:30 am – 7 pm", "Can be put on the company invoice"],
  },
  bilder: [
    { src: "/img/innsider/innsider-vorspeise.jpg",     titel: { de: "Vorspeise",        en: "Starter" },        alt: { de: "Angerichtete Vorspeise im InnSider", en: "Plated starter at the InnSider" } },
    { src: "/img/innsider/innsider-teller-fisch.jpg",  titel: { de: "Aus der Küche",    en: "From the kitchen" }, alt: { de: "Hauptgang mit Fisch, am Teller angerichtet", en: "Fish main course, plated" } },
    { src: "/img/innsider/innsider-hauptspeise.jpg",   titel: { de: "Hauptgang",        en: "Main course" },     alt: { de: "Hauptgang mit Knödeln im InnSider", en: "Main course with dumplings at the InnSider" } },
    { src: "/img/innsider/innsider-teller-tatar.jpg",  titel: { de: "Tagesempfehlung",  en: "Today's pick" },    alt: { de: "Angerichteter Gang im InnSider", en: "Plated course at the InnSider" } },
    { src: "/img/innsider/innsider-mehlspeise.jpg",    titel: { de: "Mehlspeise",       en: "Dessert" },         alt: { de: "Süße Mehlspeise im InnSider", en: "Sweet dessert at the InnSider" } },
    { src: "/img/innsider/innsider-karte.jpg",         titel: { de: "Karte",            en: "The menu" },        alt: { de: "Getränkekarte mit Aperitif im InnSider", en: "Drinks menu with an aperitif at the InnSider" } },
    { src: "/img/innsider/innsider-ausschank.jpg",     titel: { de: "Ausschank",        en: "At the tap" },      alt: { de: "Bier wird im InnSider frisch gezapft", en: "Beer being poured at the InnSider" } },
    { src: "/img/innsider/innsider-bar.jpg",           titel: { de: "Die Bar",          en: "The bar" },         alt: { de: "Gast an der Bar im InnSider", en: "A guest at the InnSider bar" } },
    { src: "/img/innsider/innsider-gastraum.jpg",      titel: { de: "Gastraum",         en: "The dining room" }, alt: { de: "Zwei Gäste beim Essen im Gastraum des InnSider", en: "Two guests dining in the InnSider dining room" } },
    { src: "/img/innsider/innsider-service.jpg",       titel: { de: "Service",          en: "Service" },         alt: { de: "Mitarbeiterin hinter der Bar mit einer Rose", en: "A member of staff behind the bar, holding a rose" } },
    { src: "/img/innsider/innsider-service-rose.jpg",  titel: { de: "Hinter der Bar",   en: "Behind the bar" },  alt: { de: "Mitarbeiterin bei der Arbeit hinter der Bar", en: "A member of staff at work behind the bar" } },
    { src: "/img/innsider/innsider-anstossen.jpg",     titel: { de: "Anstoßen",         en: "A toast" },         alt: { de: "Gäste stoßen mit Aperol Spritz an", en: "Guests raising Aperol spritz glasses" } },
    { src: "/img/innsider/innsider-abend.jpg",         titel: { de: "Abend",            en: "Evening" },         alt: { de: "Zwei Gäste am Abend im InnSider", en: "Two guests at the InnSider in the evening" } },
    { src: "/img/innsider/innsider-tanz.jpg",          titel: { de: "Später Abend",     en: "Late evening" },    alt: { de: "Gäste tanzen an der Bar im InnSider", en: "Guests dancing at the InnSider bar" } },
  ],
};

export const KONDITIONEN = [
  { frage: { de: "Mindestaufenthalt", en: "Minimum stay" }, antwort: { de: "Kein fixer Mindestaufenthalt. Die Nachtpreise laut Firmenflyer gelten ab 3 Nächten. Bei Langzeitaufenthalten gibt es flexible Kündigungsmöglichkeiten — in der Regel nur 15 Tage Kündigungsfrist.", en: "No fixed minimum stay. The nightly rates in the company flyer apply from 3 nights. Long stays can be ended flexibly — as a rule with only 15 days' notice." } },
  { frage: { de: "Keine Kaution, keine Provision", en: "No deposit, no commission" }, antwort: { de: "An den Standorten Felberstraße, Kollergasse und Südtiroler Platz wird lediglich eine Schlüsselkaution von 30 € verlangt, bis der Schlüssel retourniert wird.", en: "At Felberstraße, Kollergasse and Südtiroler Platz we only ask for a € 30 key deposit, held until the key is returned." } },
  { frage: { de: "Nebenkosten", en: "Running costs" }, antwort: { de: "Sämtliche Energiekosten, auf normaler Abnutzung basierende Instandhaltungsarbeiten sowie die wöchentliche Reinigung der Allgemeinflächen sind in der Miete enthalten.", en: "All energy costs, maintenance arising from normal wear and tear, and the weekly cleaning of the common areas are included in the rent." } },
  { frage: { de: "Rauchen", en: "Smoking" }, antwort: { de: "In geschlossenen Räumen ausnahmslos verboten. Bitte nur in den dafür vorgesehenen Bereichen mit aufgestellten Aschenbechern.", en: "Strictly forbidden indoors. Please smoke only in the designated areas, where ashtrays are provided." } },
  { frage: { de: "Haustiere", en: "Pets" }, antwort: { de: "Auf Anfrage.", en: "On request." } },
  { frage: { de: "Barrierefreiheit", en: "Accessibility" }, antwort: { de: "Auf Anfrage.", en: "On request." } },
];
