import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { calculateEnergyKcal } from "../assets/js/nutrition.js";
import { validateDataset, validateIntegrity, validateSchema } from "../scripts/lib/dataset-validation.mjs";
import { tidyRows, toCsv } from "../scripts/lib/tidy-export.mjs";
import { loadDataset, loadSchema } from "./helpers.mjs";

const schema = loadSchema();
const crop = (dataset, id) => dataset.crops.find((c) => c.id === id);
const errorsOf = (dataset) => validateDataset(dataset, schema).errors;

describe("shipped dataset", () => {
  it("passes schema, integrity and quality checks without errors", () => {
    assert.deepEqual(errorsOf(loadDataset()), []);
  });

  it("reports energy, protein and total carbohydrate for every crop with composition data", () => {
    for (const record of loadDataset().crops.filter((c) => c.composition.status !== "pending")) {
      for (const id of ["energy", "protein", "carbohydrate_total"]) {
        assert.ok(record.composition.values[id], `${record.id} lacks ${id}`);
      }
    }
  });

  it("gives every pending crop, if any, a note and no values", () => {
    const pending = loadDataset().crops.filter((c) => c.composition.status === "pending");
    for (const record of pending) {
      assert.deepEqual(record.composition.values, {});
      assert.ok(record.composition.note.length > 20);
    }
  });

  it("credits every photo with an author, licence and Commons source page", () => {
    for (const record of loadDataset().crops.filter((c) => c.image)) {
      const { credit } = record.image;
      assert.ok(credit.author && credit.licence, `${record.id} photo lacks attribution`);
      assert.match(credit.source_url, /^https:\/\/commons\.wikimedia\.org\/wiki\/File:/);
    }
  });

  it("keeps vitamin A in the expression its source reports (RE from INS, RAE from USDA)", () => {
    const expected = { "ins-2023-tpca": "vitamin_a_re", "usda-sr-legacy-2018": "vitamin_a_rae" };
    for (const record of loadDataset().crops.filter((c) => c.composition.status !== "pending")) {
      const { source, values } = record.composition;
      const present = ["vitamin_a_re", "vitamin_a_rae"].filter((id) => values[id]);
      assert.ok(present.length <= 1, `${record.id} mixes RE and RAE`);
      if (present.length === 1) assert.equal(present[0], expected[source], `${record.id} (${source})`);
    }
  });

  it("does not call a crop native when its taxonomy note records it as outside the native rule", () => {
    for (const record of loadDataset().crops) {
      if (record.taxon.note?.includes("scope decision of version 0.14.0")) {
        assert.notEqual(record.origin, "native", record.id);
      }
    }
  });

  it("notes every reported zero", () => {
    for (const record of loadDataset().crops) {
      for (const [id, entry] of Object.entries(record.composition.values)) {
        if (entry.value === 0) assert.ok(entry.note, `${record.id} ${id} is zero without a note`);
      }
    }
  });

  it("lacks energy recalculation only where the main source gives no fibre, as the page says", () => {
    for (const record of loadDataset().crops.filter((c) => c.composition.status !== "pending")) {
      const { fibre } = record.composition.values;
      assert.equal(calculateEnergyKcal(record) === null, !fibre || Boolean(fibre.source), record.id);
    }
  });

  it("takes kiwicha and aguaymanto from the Peruvian rows that name them, not from a proxy", () => {
    const dataset = loadDataset();
    for (const [id, row] of [["kiwicha", "A 1, 'Kiwicha, achita o achis o amaranto'"], ["cape-gooseberry", "C 100, 'Aguaymanto'"]]) {
      const { composition, flags } = crop(dataset, id);
      assert.deepEqual([composition.source, composition.source_record, composition.match], ["ins-2023-tpca", row, "direct"]);
      assert.deepEqual(flags, []);
      assert.ok(Object.values(composition.values).every((entry) => !entry.source), `${id} mixes sources`);
    }
  });

  it("keeps the derived CSV in sync with the JSON (run `npm run export`)", () => {
    const csv = readFileSync(new URL("../data/derived/andean-crops-long.csv", import.meta.url), "utf8");
    assert.equal(csv, toCsv(tidyRows(loadDataset())));
  });
});

describe("validator catches defects", () => {
  it("rejects values that break the schema", () => {
    const dataset = loadDataset();
    crop(dataset, "oca").composition.values.iron.value = -1;
    assert.ok(validateSchema(dataset, schema).some((error) => error.includes("/values/iron/value")));
  });

  it("requires a record, a note and a check for a value from a second source", () => {
    const dataset = loadDataset();
    const { values } = crop(dataset, "oca").composition;
    values.iron = { value: 1, verification: "verified", source: "usda-sr-legacy-2018" };
    assert.ok(validateSchema(dataset, schema).some((error) => error.includes("source_record")));
    Object.assign(values.iron, { source_record: "FDC ID 1", note: "Another sample.", verification: "corroborated" });
    assert.deepEqual(validateSchema(dataset, schema), []);
    assert.ok(errorsOf(dataset).some((error) => error.includes("second source must be verified")));
    values.iron.source = crop(dataset, "oca").composition.source;
    assert.ok(errorsOf(dataset).some((error) => error.includes("repeats the source of the record")));
  });

  it("exports the record of a second source with its value", () => {
    const dataset = loadDataset();
    Object.assign(crop(dataset, "oca").composition.values.iron, { source: "usda-sr-legacy-2018", source_record: "FDC ID 1", note: "Another sample." });
    const row = tidyRows(dataset).find((r) => r.crop_id === "oca" && r.component_id === "iron");
    assert.deepEqual([row.source_id, row.source_record], ["usda-sr-legacy-2018", "FDC ID 1"]);
  });

  it("rejects unknown component identifiers and source references", () => {
    const dataset = loadDataset();
    crop(dataset, "oca").composition.values.not_a_component = { value: 1, verification: "unverified" };
    crop(dataset, "maca").notes[0].refs = ["missing-source"];
    const { errors } = validateIntegrity(dataset);
    assert.ok(errors.some((error) => error.includes('"not_a_component": unknown component')));
    assert.ok(errors.some((error) => error.includes('unknown source "missing-source"')));
  });

  it("rejects duplicate identifiers", () => {
    const dataset = loadDataset();
    dataset.crops.push(structuredClone(crop(dataset, "oca")));
    assert.ok(errorsOf(dataset).some((error) => error.includes('duplicate crop id "oca"')));
  });

  it("rejects corroborated values without an identified source", () => {
    const dataset = loadDataset();
    dataset.sources.push({
      id: "internal-test",
      type: "internal",
      authors: [{ literal: "test" }],
      year: null,
      title: "Values without a documented source",
      record_check: "not-applicable",
    });
    Object.assign(crop(dataset, "oca").composition, { source: "internal-test", match: "unknown" });
    crop(dataset, "oca").composition.values.iron.verification = "corroborated";
    assert.ok(errorsOf(dataset).some((error) => error.includes('"corroborated" requires an identified source')));
  });

  it("rejects proxy matches that are not flagged", () => {
    const dataset = loadDataset();
    crop(dataset, "coffee").flags = [];
    assert.ok(errorsOf(dataset).some((error) => error.includes("proxy-match")));
  });

  it("rejects notes marked as checked without a citation", () => {
    const dataset = loadDataset();
    Object.assign(crop(dataset, "oca").notes[0], { refs: [], checked: true });
    assert.ok(errorsOf(dataset).some((error) => error.includes("marked as checked but cites no source")));
  });

  it("rejects records that fail a quality check", () => {
    const dataset = loadDataset();
    crop(dataset, "quinoa").composition.values.fibre.value = 70;
    assert.ok(errorsOf(dataset).some((error) => error.includes('"fibre-within-carbohydrate" failed')));
  });

  it("rejects pending records that carry values, and missing photo files", () => {
    const dataset = loadDataset();
    crop(dataset, "oca").composition = {
      status: "pending",
      note: "No values yet.",
      values: { energy: { value: 1, verification: "unverified" } },
    };
    assert.ok(validateSchema(dataset, schema).length > 0);

    const withPhoto = loadDataset();
    const record = withPhoto.crops.find((c) => c.image);
    record.image.file = "assets/img/crops/does-not-exist.webp";
    assert.ok(errorsOf(withPhoto).some((error) => error.includes("image file")));
  });

  it("rejects implausible magnitudes", () => {
    const dataset = loadDataset();
    crop(dataset, "quinoa").composition.values.energy.value = 1200;
    assert.ok(errorsOf(dataset).some((error) => error.includes("exceeds the plausible maximum")));
  });
});
