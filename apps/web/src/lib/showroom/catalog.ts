import type { Car } from "@my-better-t-app/backend/convex/lib/cars";
import { m } from "@/paraglide/messages.js";
import { getLocale } from "@/paraglide/runtime.js";

export type { Car };
export const fuels = {
  petrol: m.engine_petrol,
  hybrid: m.engine_hybrid,
  electric: m.engine_electric,
};
export const bodies = {
  coupe: m.body_coupe,
  wagon: m.body_wagon,
  hatchback: m.body_hatchback,
  suv: () => "SUV",
};
export const drives = { front: m.drive_front, rear: m.drive_rear, all: m.drive_all };
export const sortLabels = {
  featured: m.sort_default,
  ascending: m.sort_price_up,
  descending: m.sort_price_down,
  power: m.sort_power,
};

export type Filters = {
  budget?: number;
  fuel?: Car["fuel"];
  body?: Car["body"];
  sort?: keyof typeof sortLabels;
};

export function filterCars(cars: Car[], filters: Filters) {
  const matching = cars.filter(
    (car) =>
      (filters.budget === undefined || car.price <= filters.budget) &&
      (!filters.fuel || car.fuel === filters.fuel) &&
      (!filters.body || car.body === filters.body),
  );
  switch (filters.sort) {
    case "ascending":
      return matching.sort((a, b) => a.price - b.price);
    case "descending":
      return matching.sort((a, b) => b.price - a.price);
    case "power":
      return matching.sort((a, b) => b.power - a.power);
    default:
      return matching;
  }
}

function normalized(input: string) {
  return input
    .normalize("NFD")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
}

export function searchCars(cars: Car[], query: string) {
  const term = normalized(query);
  return cars.filter((car) =>
    normalized(
      [car.brand, car.model, car.version, fuels[car.fuel](), bodies[car.body]()].join(" "),
    ).includes(term),
  );
}

export function price(value: number) {
  return value.toLocaleString(getLocale() === "fr" ? "fr-FR" : "en-IE", {
    currency: "EUR",
    style: "currency",
    maximumFractionDigits: 0,
  });
}

export function decimal(value: string | number) {
  const text = typeof value === "number" ? value.toFixed(1) : value;
  return getLocale() === "fr" ? text.replaceAll(".", ",") : text;
}

export function specifications(car: Car) {
  return [
    [m.list_price(), price(car.price)],
    [m.spec_body(), bodies[car.body]()],
    [m.spec_fuel(), fuels[car.fuel]()],
    [m.power(), car.power + " " + m.power_unit()],
    [m.spec_torque(), car.torque + " Nm"],
    ["0 – 100 km/h", decimal(car.sprint) + " s"],
    [m.top_speed(), car.speed + " km/h"],
    [m.spec_drive(), drives[car.drive]()],
    [
      m.spec_gearbox(),
      car.gearbox === "manual"
        ? m.gearbox_manual()
        : car.gearbox === "single"
          ? m.gearbox_single()
          : car.gearbox,
    ],
    [
      m.spec_consumption(),
      decimal(car.consumption) + (car.fuel === "electric" ? " kWh" : " L") + "/100 km",
    ],
    [m.spec_seats(), String(car.seats)],
    [m.spec_trunk(), car.trunk + " L"],
  ] as const;
}

export const profileImage = (car: Car) => "/showroom/profiles/" + car.id + ".webp";
export const sceneImage = (car: Car, rear: boolean) =>
  "/showroom/cars/" + car.id + (rear ? "-rear" : "") + ".webp";

const m4Model = {
  src: "/showroom/models/m4.glb",
  title: "BMW M4 Competition M Package",
  author: "SRT Perfomance™",
  source: "https://github.com/coopercodes/bmwGLB",
  license: "https://creativecommons.org/licenses/by/4.0/",
};

export const interactiveModel = (car: Car) => (car.id === "m4" ? m4Model : undefined);

export const buyingNotes: Record<string, () => string> = {
  gt3: m.note_gt3,
  m4: m.note_m4,
  rs6: m.note_rs6,
  a110: m.note_a110,
  gt63: m.note_gt63,
  mustang: m.note_mustang,
  r5: m.note_r5,
  "3008": m.note_3008,
};
