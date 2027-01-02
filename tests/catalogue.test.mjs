import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { BASES, expressValue } from "../assets/js/nutrition.js";
import {
  DEFAULT_STATE,
  ECOLOGICAL_REGIONS,
  distinctConditions,
  filterCrops,
  hasComparableEnergy,
  hasIdentifiedSource,
  normaliseText,
  parseState,
  scientificName,
  serialiseState,
  sortCrops,
} from "../assets/js/catalogue.js";
import { loadDataset, makeCrop } from "./helpers.mjs";

const { crops } = loadDataset();
const ids = (list) => list.map((crop) => crop.id);
const GROUPS = ["pseudocereal", "cereal", "grain_legume", "root_tuber"];

describe("normaliseText", () => {
  it("lower-cases and strips diacritics", () => {
    assert.equal(normaliseText("  Cañihua MAÍZ  "), "canihua maiz");
    assert.equal(normaliseText(null), "");
  });
});

describe("filterCrops", () => {
  it("matches names without diacritics", () => {
    assert.deepEqual(ids(filterCrops(crops, { query: "canihua" })), ["canihua"]);
    assert.deepEqual(ids(filterCrops(crops, { query: "maiz morado" })), ["purple-corn"]);
  });

  it("searches scientific names, families and note text", () => {
    assert.deepEqual(ids(filterCrops(crops, { query: "lupinus" })), ["tarwi"]);
    const brassicas = ids(crops.filter((crop) => crop.taxon.family === "Brassicaceae")).sort();
    assert.ok(brassicas.includes("maca"));
    assert.deepEqual(ids(filterCrops(crops, { query: "brassicaceae" })).sort(), brassicas, "the family name finds the whole family and nothing else");
    assert.deepEqual(ids(filterCrops(crops, { query: "glucosinolate" })).sort(), ["mashua", "maca"].sort());
  });

  it("requires every query term to match", () => {
    assert.deepEqual(ids(filterCrops(crops, { query: "quinoa saponins" })), ["quinoa"]);
    assert.deepEqual(filterCrops(crops, { query: "quinoa glucosinolate" }), []);
  });

  it("lists the native fruits without the introduced ones", () => {
    const fruits = ids(filterCrops(crops, { group: "fruit", origin: "native" }));
    for (const id of ["camu-camu", "lucuma", "aguaje", "tumbo"]) assert.ok(fruits.includes(id), id);
    for (const id of ["apple", "banana", "mango", "avocado", "tuna", "giant-granadilla"]) assert.ok(!fruits.includes(id), id);
  });

  it("filters by crop group and by source status", () => {
    const vegetables = filterCrops(crops, { group: "vegetable" });
    assert.ok(vegetables.every((crop) => crop.crop_group === "vegetable"));
    assert.ok(ids(vegetables).includes("aji-amarillo") && ids(vegetables).includes("rocoto"));
    assert.equal(vegetables.length, crops.filter((crop) => crop.crop_group === "vegetable").length);
    assert.ok(filterCrops(crops, { group: "fruit" }).every((crop) => crop.crop_group === "fruit"));
    const unverified = makeCrop({ energy: 100 }, { id: "unverified" }, "unverified");
    const pending = makeCrop({}, { id: "pending", composition: { status: "pending", note: "Not yet.", values: {} } });
    const all = [...crops, unverified, pending];
    const sourced = ids(filterCrops(all, { sourcedOnly: true }));
    assert.deepEqual(sourced, ids(all.filter(hasIdentifiedSource)));
    assert.ok(sourced.includes("quinoa") && sourced.includes("oca"));
    assert.ok(!sourced.includes("unverified"), "unverified records are excluded");
    assert.ok(!sourced.includes("pending"), "pending records are excluded");
  });

  it("filters by region and combines it with the other criteria", () => {
    const amazonian = filterCrops(crops, { region: "amazonia" });
    assert.ok(amazonian.length > 0 && amazonian.every((crop) => crop.region === "amazonia"));
    assert.ok(ids(amazonian).includes("camu-camu"));
    assert.ok(filterCrops(crops, { region: "andes" }).every((crop) => crop.region === "andes"));
    assert.equal(
      filterCrops(crops, { region: "andes" }).length + amazonian.length,
      crops.length,
      "every crop belongs to exactly one region",
    );
    assert.deepEqual(ids(filterCrops(crops, { region: "amazonia", query: "camu" })), ["camu-camu"]);
    assert.deepEqual(filterCrops(crops, { region: "andes", query: "camu" }), []);
  });

  it("searches region labels in both languages", () => {
    assert.ok(ids(filterCrops(crops, { query: "amazonia" })).includes("sacha-inchi"));
    assert.ok(ids(filterCrops(crops, { query: "amazonía" })).includes("sacha-inchi"));
    assert.ok(!ids(filterCrops(crops, { query: "amazonia" })).includes("quinoa"));
  });

  it("searches Spanish names and Spanish crop-group labels", () => {
    const spanishOnly = makeCrop({}, { id: "x", names: { common: "Test", es: "Nombre especial", alternative: [] } });
    assert.deepEqual(ids(filterCrops([spanishOnly], { query: "nombre especial" })), ["x"]);
    const oilseeds = ids(crops.filter((crop) => crop.crop_group === "oilseed")).sort();
    assert.ok(oilseeds.includes("sacha-inchi"));
    assert.deepEqual(ids(filterCrops(crops, { query: "oleaginosa" })).sort(), oilseeds, "the label finds the whole group and nothing else");
    assert.deepEqual(ids(filterCrops(crops, { query: "cianobacteria" })), ["cushuro"]);
  });

  it("searches English synonyms and translated note text", () => {
    assert.deepEqual(ids(filterCrops(crops, { query: "goldenberry" })), ["cape-gooseberry"]);
    const translate = (text) => (text.startsWith("Bitter saponins") ? "Las saponinas amargas se concentran" : text);
    assert.deepEqual(ids(filterCrops(crops, { query: "saponinas amargas" }, { translate })), ["quinoa"]);
    assert.deepEqual(filterCrops(crops, { query: "saponinas amargas" }), [], "without a translator");
  });

  it("searches infraspecific names and alternative names", () => {
    assert.deepEqual(ids(filterCrops(crops, { query: "mollissima" })), ["tumbo"]);
    assert.deepEqual(ids(filterCrops(crops, { query: "aguaymanto" })), ["cape-gooseberry"]);
  });

  it("filters and searches by cited Bolivian ecological regions", () => {
    const cropRegions = new Map([
      ["quinoa", ["altiplano"]],
      ["cacao", ["yungas", "amazonia"]],
      ["peanut", ["chaco", "chiquitania"]],
    ]);
    assert.deepEqual(ids(filterCrops(crops, { ecoRegion: "chaco" }, { cropRegions })), ["peanut"]);
    assert.deepEqual(ids(filterCrops(crops, { ecoRegion: "yungas" }, { cropRegions })), ["cacao"]);
    assert.ok(ids(filterCrops(crops, { query: "chiquitania" }, { cropRegions })).includes("peanut"));
    assert.deepEqual(filterCrops(crops, { ecoRegion: "chaco" }), [], "without location data");
  });

  it("filters crops comparable per 100 kcal (main-source fibre)", () => {
    const comparable = filterCrops(crops, { comparableEnergy: true });
    assert.ok(comparable.length > 0 && comparable.length < crops.length);
    assert.ok(comparable.every(hasComparableEnergy));
    assert.ok(ids(comparable).includes("quinoa"));
    assert.ok(!ids(comparable).includes("maca"), "maca omits fibre");
    assert.ok(!ids(comparable).includes("tree-tomato"), "second-source fibre does not enable per-100 kcal");
  });
});

describe("sortCrops", () => {
  it("sorts by name by default", () => {
    const names = sortCrops(crops, "name", BASES.AS_DESCRIBED).map((crop) => crop.names.common);
    names.slice(1).forEach((name, i) => {
      assert.ok(names[i].localeCompare(name, "en-GB", { sensitivity: "base" }) <= 0, `${names[i]} before ${name}`);
    });
  });

  it("sorts by the displayed name and collation locale when given", () => {
    const a = makeCrop({}, { id: "a", names: { common: "Zeta", es: "Alfa", alternative: [] } });
    const b = makeCrop({}, { id: "b", names: { common: "Beta", es: "Omega", alternative: [] } });
    assert.deepEqual(ids(sortCrops([a, b], "name", BASES.AS_DESCRIBED)), ["b", "a"]);
    const spanish = { name: (crop) => crop.names.es, locale: "es" };
    assert.deepEqual(ids(sortCrops([a, b], "name", BASES.AS_DESCRIBED, spanish)), ["a", "b"]);
  });

  it("sorts components in the requested direction on the active basis", () => {
    const values = (component) =>
      crops.map((crop) => expressValue(crop, component, BASES.AS_DESCRIBED)).filter((value) => value !== null);
    const first = (key, component) => expressValue(sortCrops(crops, key, BASES.AS_DESCRIBED)[0], component, BASES.AS_DESCRIBED);
    assert.equal(first("protein-desc", "protein"), Math.max(...values("protein")));
    assert.equal(first("energy-asc", "energy"), Math.min(...values("energy")));
  });

  it("changes ranking when values are expressed per 100 kcal", () => {
    const asDescribed = ids(sortCrops(crops, "iron-desc", BASES.AS_DESCRIBED));
    const perEnergy = ids(sortCrops(crops, "iron-desc", BASES.PER_ENERGY));
    const iron = crops.map((crop) => expressValue(crop, "iron", BASES.AS_DESCRIBED)).filter((value) => value !== null);
    assert.equal(expressValue(crops.find((crop) => crop.id === asDescribed[0]), "iron", BASES.AS_DESCRIBED), Math.max(...iron));
    assert.notDeepEqual(asDescribed, perEnergy);
    assert.ok(perEnergy.indexOf("spinach") < asDescribed.indexOf("spinach"), "low-energy foods rise");
  });

  it("places records without a value on the basis last, in name order", () => {
    const noWater = makeCrop({ energy: 100, protein: 5 }, { id: "no-water", names: { common: "Aaa", alternative: [] } });
    const sorted = sortCrops([...crops, noWater], "protein-desc", BASES.DRY_MATTER);
    const values = sorted.map((crop) => expressValue(crop, "protein", BASES.DRY_MATTER));
    const firstMissing = values.indexOf(null);
    assert.ok(firstMissing > 0, "some crops report water");
    assert.ok(values.slice(firstMissing).every((value) => value === null));
    const withValues = values.slice(0, firstMissing);
    assert.deepEqual(withValues, [...withValues].sort((a, b) => b - a));
    const missingNames = sorted.slice(firstMissing).map((crop) => crop.names.common);
    assert.deepEqual(missingNames, [...missingNames].sort((a, b) => a.localeCompare(b, "en-GB", { sensitivity: "base" })));
  });

  it("sorts energy per 100 g when the basis is per 100 kcal", () => {
    assert.deepEqual(
      ids(sortCrops(crops, "energy-asc", BASES.PER_ENERGY)),
      ids(sortCrops(crops, "energy-asc", BASES.AS_DESCRIBED)),
    );
  });

  it("does not mutate its input and rejects unknown keys", () => {
    const before = ids(crops);
    sortCrops(crops, "protein-desc", BASES.AS_DESCRIBED);
    assert.deepEqual(ids(crops), before);
    assert.throws(() => sortCrops(crops, "colour", BASES.AS_DESCRIBED), RangeError);
  });
});

describe("scientificName", () => {
  it("includes infraspecific ranks when present", () => {
    const byId = Object.fromEntries(crops.map((crop) => [crop.id, crop]));
    assert.equal(scientificName(byId.quinoa), "Chenopodium quinoa");
    assert.equal(scientificName(byId.tumbo), "Passiflora tripartita var. mollissima");
  });
});

describe("distinctConditions", () => {
  it("lists the food states present", () => {
    assert.deepEqual(distinctConditions(crops), ["cooked", "dried", "dry", "fresh"]);
  });
});

describe("parseState and serialiseState", () => {
  it("falls back to defaults for invalid parameters", () => {
    const state = parseState(new URLSearchParams("group=fruit&region=pampa&eco=patagonia&origin=moon&basis=per-cup&sort=x&view=grid"), GROUPS);
    assert.deepEqual(state, { ...DEFAULT_STATE });
  });

  it("round-trips non-default state and omits defaults", () => {
    const state = {
      query: "oca",
      group: "root_tuber",
      region: "amazonia",
      ecoRegion: "chaco",
      origin: "native",
      basis: BASES.PER_ENERGY,
      sort: "iron-desc",
      view: "table",
      sourcedOnly: true,
      comparableEnergy: true,
    };
    const params = serialiseState(state);
    assert.deepEqual(parseState(params, GROUPS), state);
    assert.equal(serialiseState({ ...DEFAULT_STATE }).toString(), "");
  });

  it("accepts only the regions it is given", () => {
    const params = new URLSearchParams("region=amazonia&eco=chaco");
    assert.equal(parseState(params, GROUPS).region, "amazonia");
    assert.equal(parseState(params, GROUPS).ecoRegion, "chaco");
    assert.equal(parseState(params, GROUPS, ["andes"], ECOLOGICAL_REGIONS).region, DEFAULT_STATE.region);
    assert.equal(parseState(params, GROUPS, undefined, ["altiplano"]).ecoRegion, DEFAULT_STATE.ecoRegion);
  });

  it("truncates overlong queries", () => {
    const state = parseState(new URLSearchParams({ q: "x".repeat(500) }), GROUPS);
    assert.equal(state.query.length, 100);
  });
});
