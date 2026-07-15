export const site = {
  name: "I Love Ogliastra Apartments",
  address: {
    street: "Via Giardini 37",
    town: "Bari Sardo",
    province: "OG",
    region: "Sardegna",
    full: "Via Giardini 37, Bari Sardo (OG), Sardegna",
  },
  cin: "IT091005C2000Q4332",
  distanceToSea: {
    km: 4,
    beach: "Torre di Bari",
  },
  contacts: {
    email: "iloveogliastraapartments@gmail.com",
    facebook: "https://www.facebook.com/profile.php?id=100083103112504",
    googleForm:
      "https://docs.google.com/forms/d/e/1FAIpQLSfSjsGkD__h3YabB_Xr3zHDdBPmj9gqsLexFfFIZRC4Wt7AVw/viewform",
  },
  hosts: {
    valentina: {
      name: "Valentina",
      whatsapp: "https://wa.me/393284848863",
      whatsappNumber: "+39 328 484 8863",
    },
    luca: {
      name: "Luca",
      whatsapp: "https://wa.me/393206476573",
      whatsappNumber: "+39 320 647 6573",
    },
  },
  whatsappMessage:
    "Ciao, vorrei informazioni sulla disponibilità degli appartamenti.",
} as const;

export function whatsappHref(base: string, message: string = site.whatsappMessage) {
  return `${base}?text=${encodeURIComponent(message)}`;
}

export type Amenity = {
  label: string;
  icon:
    | "kitchen"
    | "bath"
    | "bed"
    | "wifi"
    | "tv"
    | "coffee"
    | "fridge"
    | "laundry"
    | "hairdryer"
    | "ac"
    | "crib";
};

export const sharedAmenities: Amenity[] = [
  { label: "Cucina attrezzata ad uso esclusivo", icon: "kitchen" },
  { label: "Bagno privato", icon: "bath" },
  { label: "Camera matrimoniale", icon: "bed" },
  { label: "WiFi gratuito", icon: "wifi" },
  { label: "Smart TV", icon: "tv" },
  { label: "Macchina del caffè", icon: "coffee" },
  { label: "Frigorifero, freezer e microonde", icon: "fridge" },
  { label: "Lavatrice e stendino", icon: "laundry" },
  { label: "Asciugacapelli", icon: "hairdryer" },
  { label: "Aria condizionata", icon: "ac" },
  { label: "Culla e letto aggiuntivo su richiesta", icon: "crib" },
];

export type Apartment = {
  slug: string;
  name: string;
  floor: string;
  tagline: string;
  description: string[];
  distinctFeatures: string[];
  artVariant: "balcony" | "lemon";
};

export const apartments: Apartment[] = [
  {
    slug: "primo-piano-balcone",
    name: "Primo piano con balcone",
    floor: "Primo piano",
    tagline: "Il balcone dove si beve il caffè la mattina",
    description: [
      "L'appartamento occupa il primo piano della casa di Via Giardini e si affaccia su un balcone che guarda i tetti di Bari Sardo. È lo spazio giusto per chi vuole restare un po' sospeso: il caffè al mattino, l'aria della sera prima di uscire a cena.",
      "Dentro, una camera matrimoniale, un bagno privato e una cucina attrezzata ad uso esclusivo — tutto pensato per chi vuole essere autonomo senza rinunciare a nulla.",
    ],
    distinctFeatures: [
      "Balcone privato affacciato sul paese",
      "Ingresso indipendente al primo piano",
      "Ideale per chi cerca luce e vista aperta",
    ],
    artVariant: "balcony",
  },
  {
    slug: "piano-terra-cortile-barbecue",
    name: "Piano terra con cortile e barbecue",
    floor: "Piano terra",
    tagline: "Il cortile con il limone, la cena all'aperto, il barbecue acceso",
    description: [
      "Al piano terra, l'appartamento si apre su un cortile privato con un albero di limoni che gli ospiti notano e ricordano — è il dettaglio che torna più spesso nei loro racconti. C'è un barbecue a disposizione per le cene all'aperto, quelle che si allungano fino a tardi.",
      "Anche qui: camera matrimoniale, bagno privato e cucina attrezzata ad uso esclusivo, con l'aggiunta di uno spazio esterno tutto per sé.",
    ],
    distinctFeatures: [
      "Cortile privato con albero di limoni",
      "Barbecue a disposizione degli ospiti",
      "Accesso diretto dall'esterno, ideale con bambini",
    ],
    artVariant: "lemon",
  },
];

export type WalkAmenity = {
  label: string;
  category: string;
};

export const walkingAmenities: WalkAmenity[] = [
  { label: "Market", category: "spesa" },
  { label: "Bancomat / ATM", category: "servizi" },
  { label: "Panificio", category: "spesa" },
  { label: "Farmacia", category: "servizi" },
  { label: "Pescheria", category: "spesa" },
  { label: "Gastronomia", category: "spesa" },
  { label: "Macelleria", category: "spesa" },
  { label: "Pasticceria", category: "spesa" },
  { label: "Pizzeria", category: "ristorazione" },
  { label: "Bar", category: "ristorazione" },
  { label: "Tabacchi", category: "servizi" },
];

export type Review = {
  quote: string;
  attribution: string;
};

export const reviews: Review[] = [
  {
    quote:
      "Abbiamo lasciato l'auto in garage per tre giorni: farmacia, panificio e pizzeria sono tutti a portata di mano, eppure la sera non si sentiva un rumore.",
    attribution: "Ospite, luglio 2025",
  },
  {
    quote:
      "L'appartamento era pulito in ogni angolo, rinnovato di recente, e non mancava davvero nulla — fino al dettaglio più piccolo in cucina.",
    attribution: "Ospite, agosto 2025",
  },
  {
    quote:
      "Abbiamo fatto colazione nel cortile sotto il limone quasi ogni mattina. La sera il barbecue, con i vicini che passavano a salutare.",
    attribution: "Ospite, giugno 2025",
  },
  {
    quote:
      "Valentina e Luca rispondono su WhatsApp in pochi minuti, anche per le domande più piccole. Non un'agenzia, due persone vere.",
    attribution: "Ospite, luglio 2025",
  },
  {
    quote:
      "Da Bari Sardo abbiamo raggiunto una spiaggia diversa ogni giorno lungo la costa dell'Ogliastra. Un'ottima base di partenza.",
    attribution: "Ospite, agosto 2024",
  },
  {
    quote:
      "I vicini di casa ci hanno consigliato la loro pescheria di fiducia il primo giorno. Ci si sente ospiti di un paese, non di un residence.",
    attribution: "Ospite, settembre 2024",
  },
];

export type NearbyPlace = {
  name: string;
  description: string;
};

export const nearbyPlaces: NearbyPlace[] = [
  {
    name: "Torre di Bari",
    description:
      "La spiaggia più vicina, a 4 km da Via Giardini: sabbia chiara e la torre costiera cinquecentesca che dà il nome al litorale di Bari Sardo.",
  },
  {
    name: "Cala Luna e Cala Goloritzé",
    description:
      "Le calette più fotografate dell'Ogliastra, raggiungibili in barca o con un trekking: una meta da mettere in agenda per una giornata intera.",
  },
  {
    name: "Tortolì e Arbatax",
    description:
      "La costa delle Rocce Rosse e il porto da cui partono le escursioni in barca verso il Golfo di Orosei.",
  },
  {
    name: "Ulassai e le montagne dell'entroterra",
    description:
      "Per chi vuole alternare mare e altura: canyon, sentieri e il museo diffuso di Maria Lai tra i paesi dell'interno.",
  },
];
