// Prices are indicative French list prices in euros, before options and taxes on registration.
export type Car = {
  id: string;
  brand: string;
  badge: string;
  model: string;
  version: string;
  year: number;
  price: number;
  body: "coupe" | "wagon" | "hatchback" | "suv";
  fuel: "petrol" | "electric" | "hybrid";
  drive: "rear" | "front" | "all";
  power: number;
  sprint: number;
  speed: number;
  torque: number;
  gearbox: string;
  seats: number;
  trunk: number;
  consumption: string;
  source: string;
  priceSource?: string;
};

export const cars: Car[] = [
  {
    id: "gt3",
    brand: "Porsche",
    badge: "porsche",
    model: "911 GT3",
    version: "992 II · 4.0 PDK",
    year: 2025,
    price: 215900,
    body: "coupe",
    fuel: "petrol",
    drive: "rear",
    power: 510,
    sprint: 3.4,
    speed: 311,
    torque: 450,
    gearbox: "PDK 7",
    seats: 2,
    trunk: 135,
    consumption: "13.8",
    source: "https://www.porsche.com/france/models/911/911-gt3-models/911-gt3/",
  },
  {
    id: "m4",
    brand: "BMW",
    badge: "bmw",
    model: "M4 Competition",
    version: "G82 · M xDrive",
    year: 2025,
    price: 124100,
    body: "coupe",
    fuel: "petrol",
    drive: "all",
    power: 530,
    sprint: 3.5,
    speed: 250,
    torque: 650,
    gearbox: "M Steptronic 8",
    seats: 4,
    trunk: 440,
    consumption: "10.1–10.3",
    source:
      "https://www.bmw.fr/fr/tous-les-modeles/m-series/bmw-4-series-m-models/bmw-m4-coupe.html",
  },
  {
    id: "rs6",
    brand: "Audi",
    badge: "audi",
    model: "RS 6 Avant",
    version: "Performance · quattro",
    year: 2025,
    price: 151050,
    body: "wagon",
    fuel: "petrol",
    drive: "all",
    power: 630,
    sprint: 3.4,
    speed: 280,
    torque: 850,
    gearbox: "Tiptronic 8",
    seats: 5,
    trunk: 565,
    consumption: "12.1–12.7",
    source: "https://www.audi.fr/fr/gamme/a6/rs-6-avant-performance/",
    priceSource: "https://www.caradisiac.com/modele--audi-rs6-4e-generation-avant/prix/",
  },
  {
    id: "a110",
    brand: "Alpine",
    badge: "alpine",
    model: "A110 GTS",
    version: "1.8 Turbo · EDC",
    year: 2025,
    price: 79900,
    body: "coupe",
    fuel: "petrol",
    drive: "rear",
    power: 300,
    sprint: 4.2,
    speed: 260,
    torque: 340,
    gearbox: "EDC 7",
    seats: 2,
    trunk: 196,
    consumption: "6.8–7.1",
    source: "https://www.alpinecars.fr/gamme/a110-gts.html",
  },
  {
    id: "gt63",
    brand: "Mercedes-AMG",
    badge: "mercedes-benz",
    model: "GT 63",
    version: "C192 · 4MATIC+",
    year: 2025,
    price: 199750,
    body: "coupe",
    fuel: "petrol",
    drive: "all",
    power: 585,
    sprint: 3.2,
    speed: 315,
    torque: 800,
    gearbox: "Speedshift MCT 9",
    seats: 4,
    trunk: 321,
    consumption: "14.1",
    source:
      "https://www.largus.fr/actualite-automobile/essai-extreme-mercedes-amg-gt-coupe-63-objectif-300-km-h-au-nurburgring-30035953.html",
  },
  {
    id: "mustang",
    brand: "Ford",
    badge: "ford",
    model: "Mustang GT",
    version: "Fastback · V8 5.0",
    year: 2025,
    price: 61800,
    body: "coupe",
    fuel: "petrol",
    drive: "rear",
    power: 446,
    sprint: 5.3,
    speed: 250,
    torque: 540,
    gearbox: "manual",
    seats: 4,
    trunk: 381,
    consumption: "12.0",
    source:
      "https://www.ford.fr/content/dam/guxeu/fr/documents/brochures/cars/mustang/BRO-ford_mustang.pdf",
  },
  {
    id: "r5",
    brand: "Renault",
    badge: "renault",
    model: "5 E-Tech",
    version: "Techno · 52 kWh",
    year: 2025,
    price: 33490,
    body: "hatchback",
    fuel: "electric",
    drive: "front",
    power: 150,
    sprint: 8,
    speed: 150,
    torque: 245,
    gearbox: "single",
    seats: 5,
    trunk: 277,
    consumption: "14.9",
    source:
      "https://www.largus.fr/actualite-automobile/essai-nouvelle-renault-5-electrique-comment-lui-resister-30036384.html",
    priceSource:
      "https://www.largus.fr/actualite-automobile/prix-nouvelle-renault-5-2024-la-citadine-electrique-a-partir-de-30033893.html",
  },
  {
    id: "3008",
    brand: "Peugeot",
    badge: "peugeot",
    model: "3008 GT",
    version: "Hybrid 145 · e-DCS6",
    year: 2025,
    price: 45750,
    body: "suv",
    fuel: "hybrid",
    drive: "front",
    power: 145,
    sprint: 10.2,
    speed: 201,
    torque: 230,
    gearbox: "e-DCS6",
    seats: 5,
    trunk: 520,
    consumption: "5.3",
    source:
      "https://www.largus.fr/fiche-technique/Peugeot/3008/III/2025/SUV%2B5%2BPortes/12%2BHybrid%2B145ch%2BGT%2Be-DCS6-2932679.html",
  },
];
