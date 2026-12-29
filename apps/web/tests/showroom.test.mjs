import { test, expect } from "bun:test";
import { cars } from "@my-better-t-app/backend/convex/lib/cars";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import {
  buyingNotes,
  filterCars,
  interactiveModel,
  profileImage,
  sceneImage,
  searchCars,
  specifications,
} from "../src/lib/showroom/catalog.ts";

test("each model has a unique ID, three local views, a badge and an information source", async () => {
  expect(new Set(cars.map((car) => car.id)).size).toBe(cars.length);
  for (const car of cars) {
    for (const path of [
      sceneImage(car, false),
      sceneImage(car, true),
      profileImage(car),
      `/showroom/brands/${car.badge}.webp`,
    ]) {
      expect(await Bun.file(new URL("../public" + path, import.meta.url)).exists()).toBe(true);
    }
    expect(new URL(car.source).protocol).toBe("https:");
    expect(buyingNotes[car.id]().length).toBeGreaterThan(0);
  }
});

test("the M4 has a self-contained, credited 3D model with a paintable body", async () => {
  const interactive = cars.filter(interactiveModel);
  expect(interactive.map((car) => car.id)).toEqual(["m4"]);
  const model = interactiveModel(interactive[0]);
  const glb = Buffer.from(
    await Bun.file(new URL("../public" + model.src, import.meta.url)).arrayBuffer(),
  );
  expect(glb.toString("ascii", 0, 4)).toBe("glTF");
  expect(glb.readUInt32LE(4)).toBe(2);
  expect(glb.readUInt32LE(8)).toBe(glb.length);
  const jsonEnd = 20 + glb.readUInt32LE(12);
  const data = JSON.parse(glb.toString("utf8", 20, jsonEnd));
  expect(data.asset.extras.title).toBe(model.title);
  expect(data.asset.extras.author.normalize("NFKC")).toContain(model.author.normalize("NFKC"));
  expect(data.asset.extras.license).toContain("CC-BY-4.0");
  expect([...data.images, ...data.buffers].every((item) => !item.uri)).toBe(true);
  const paint = data.materials.findIndex((material) => material.name === "Paint");
  expect(data.meshes.some((mesh) => mesh.primitives.some((p) => p.material === paint))).toBe(true);

  await MeshoptDecoder.ready;
  const binary = glb.subarray(jsonEnd + 8);
  for (const view of data.bufferViews) {
    const compressed = view.extensions?.EXT_meshopt_compression;
    if (!compressed) continue;
    const { byteOffset = 0, byteLength, count, byteStride, mode, filter } = compressed;
    const source = binary.subarray(byteOffset, byteOffset + byteLength);
    MeshoptDecoder.decodeGltfBuffer(
      new Uint8Array(view.byteLength),
      count,
      byteStride,
      source,
      mode,
      filter,
    );
  }
});

test("search ignores accents, case, punctuation and spacing", () => {
  for (const [query, id] of [
    ["MÉRCEDES AMG", "gt63"],
    ["rs6", "rs6"],
    ["E tech", "r5"],
  ]) {
    expect(searchCars(cars, query).map((car) => car.id)).toEqual([id]);
  }
  expect(searchCars(cars, "xyz")).toEqual([]);
});

test("filters combine and the exact budget is included", () => {
  const electric = cars.find((car) => car.id === "r5");
  expect(filterCars(cars, { fuel: "electric", budget: electric.price })).toEqual([electric]);
  expect(filterCars(cars, { budget: 0 })).toEqual([]);
  expect(filterCars(cars, { fuel: "electric", body: "coupe" })).toEqual([]);
  expect(filterCars(cars, { budget: 50000, sort: "ascending" }).map((car) => car.id)).toEqual([
    "r5",
    "3008",
  ]);
});

test("sorting leaves the default order intact and comparison rows line up", () => {
  const ids = cars.map((car) => car.id);
  for (const sort of ["ascending", "descending", "power"]) {
    const ordered = filterCars(cars, { sort });
    const field = sort === "power" ? "power" : "price";
    for (let i = 1; i < ordered.length; i++) {
      const delta = ordered[i][field] - ordered[i - 1][field];
      expect(sort === "ascending" ? delta : -delta).toBeGreaterThanOrEqual(0);
    }
  }
  expect(cars.map((car) => car.id)).toEqual(ids);
  const fields = (car) => specifications(car).map(([field]) => field);
  for (const car of cars) expect(fields(car)).toEqual(fields(cars[0]));
});
