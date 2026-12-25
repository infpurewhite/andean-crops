import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  MAP_SIZE, groupByLocation, mappedCrops, project, ringsToPath, strongestEvidence, validateLocations,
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

describe("crop locations logic", () => {
  it("groups one crop by location, most precise first", () => {
    const groups = groupByLocation(load(), "cacao");
    assert.deepEqual(groups.map((g) => g.location.id).sort(), ["alto-beni", "amazonia", "beni", "la-paz", "yungas"]);
    assert.equal(groups[0].location.kind, "place");
    assert.equal(groups.at(-1).location.kind, "department");
  });

  it("returns nothing for a crop without a location", () => {
    assert.deepEqual(groupByLocation(load(), "camu-camu"), []);
    assert.equal(mappedCrops(load()).has("camu-camu"), false);
  });

  it("prefers cultivation over use as the strongest evidence", () => {
    assert.equal(strongestEvidence([{ evidence: "use" }, { evidence: "grown" }]), "grown");
  });

  it("projects north up and east right, inside the map", () => {
    const [laPaz, santaCruz] = [project([-68.15, -16.5]), project([-63.18, -17.79])];
    assert.ok(laPaz[0] < santaCruz[0] && laPaz[1] < santaCruz[1]);
    assert.ok(santaCruz[0] < MAP_SIZE[0] && santaCruz[1] < MAP_SIZE[1]);
    assert.match(ringsToPath([[[-68, -16], [-67, -16], [-67, -17]]]), /^M[\d.,L]+Z$/);
  });
});
