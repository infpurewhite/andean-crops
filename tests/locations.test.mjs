import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  ECOLOGICAL_REGIONS, MAP_SIZE, cropRegionsByCrop, groupByLocation, mappedCrops, nationalOnlyCrops, project,
  ringsToPath, shareClass, strongestEvidence, validateLocations, withStatistics,
} from "../assets/js/locations.js";
import { loadDataset } from "./helpers.mjs";

const TEXT = readFileSync(new URL("../data/crop-locations.json", import.meta.url), "utf8");
const load = () => JSON.parse(TEXT);

describe("crop locations data", () => {
  it("is consistent with the dataset", () => {
    assert.deepEqual(validateLocations(load(), loadDataset()), []);
  });

  it("has the nine departments of Bolivia", () => {
    assert.equal(load().locations.filter((l) => l.kind === "department").length, 9);
  });

  for (const [field, value, message] of [
    ["crop", "missing", /unknown crop/],
    ["location", "missing", /unknown location/],
    ["source", "missing", /unknown source/],
    ["evidence", "missing", /unknown evidence/],
    ["page", 0, /invalid page/],
  ]) {
    it(`rejects an invalid ${field}`, () => {
      const data = load();
      data.occurrences[0][field] = value;
      assert.match(validateLocations(data, loadDataset()).join("\n"), message);
    });
  }

  it("rejects duplicates and positions outside the map", () => {
    const data = load();
    data.occurrences.push({ ...data.occurrences[0] });
    data.locations.find((l) => l.kind === "place").centre = [0, 0];
    const errors = validateLocations(data, loadDataset()).join("\n");
    assert.match(errors, /duplicate/);
    assert.match(errors, /outside the map/);
  });
});

describe("area statistics", () => {
  it("become occurrences whose shares add up to one per crop", () => {
    const data = withStatistics(load());
    for (const { crop } of data.statistics.crops) {
      const shares = data.occurrences.filter((o) => o.crop === crop && o.area).map((o) => o.share);
      assert.ok(Math.abs(shares.reduce((a, b) => a + b, 0) - 1) < 1e-9, crop);
    }
    assert.equal(mappedCrops(data).size, 131);
  });

  it("sorts departments by area for one crop", () => {
    const first = groupByLocation(withStatistics(load()), "soybean").find((g) => g.location.kind === "department");
    assert.equal(first.location.id, "santa-cruz");
  });

  it("assigns shading classes at their limits", () => {
    assert.deepEqual([0.01, 0.05, 0.2, 0.5, 1].map(shareClass), [1, 2, 3, 4, 4]);
  });

  it("rejects an unknown department or an area that is not positive", () => {
    const data = load();
    data.statistics.crops[0].area_ha = { missing: 0 };
    const errors = validateLocations(data, loadDataset()).join("\n");
    assert.match(errors, /unknown department/);
    assert.match(errors, /must be positive/);
  });
});

describe("crop locations logic", () => {
  it("groups one crop by location, most precise first", () => {
    const groups = groupByLocation(load(), "cacao");
    assert.deepEqual(groups.map((g) => g.location.id).sort(), ["alto-beni", "amazonia", "beni", "la-paz", "pando", "san-buenaventura", "yungas"]);
    assert.equal(groups[0].location.kind, "place");
    assert.equal(groups.at(-1).location.kind, "department");
  });

  it("returns nothing for a crop without a location", () => {
    assert.deepEqual(groupByLocation(load(), "naranjilla"), []);
    assert.equal(mappedCrops(load()).has("camu-camu"), false);
  });

  it("keeps crops recorded only nationally apart from the mapped ones", () => {
    const data = withStatistics(load());
    const national = nationalOnlyCrops(data);
    assert.deepEqual([...national].sort(), ["camu-camu", "leek", "lima-bean", "nuna"]);
    assert.ok([...national].every((crop) => !mappedCrops(data).has(crop)));
    assert.ok(mappedCrops(data).has("broccoli"), "a national record does not hide a place");
    assert.equal(groupByLocation(data, "broccoli").at(-1).location.kind, "country");
  });

  it("prefers cultivation over use as the strongest evidence", () => {
    assert.equal(strongestEvidence([{ evidence: "use" }, { evidence: "grown" }]), "grown");
  });

  it("lists every cited Bolivian ecological region per crop in canonical order", () => {
    const data = load();
    const regionIds = data.locations.filter((l) => l.kind === "region").map((l) => l.id).sort();
    assert.deepEqual([...ECOLOGICAL_REGIONS].sort(), regionIds);
    const byCrop = cropRegionsByCrop(data);
    assert.deepEqual(byCrop.get("cacao"), ["yungas", "amazonia"]);
    assert.ok(byCrop.get("quinoa")?.includes("altiplano"));
    assert.equal(byCrop.has("naranjilla"), false);
    assert.equal(cropRegionsByCrop(null).size, 0);
  });

  it("projects north up and east right, inside the map", () => {
    const [laPaz, santaCruz] = [project([-68.15, -16.5]), project([-63.18, -17.79])];
    assert.ok(laPaz[0] < santaCruz[0] && laPaz[1] < santaCruz[1]);
    assert.ok(santaCruz[0] < MAP_SIZE[0] && santaCruz[1] < MAP_SIZE[1]);
    assert.match(ringsToPath([[[-68, -16], [-67, -16], [-67, -17]]]), /^M[\d.,L]+Z$/);
  });
});
