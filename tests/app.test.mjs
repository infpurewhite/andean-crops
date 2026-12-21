import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { detailComponents } from "../assets/js/app.js";

const IDS = ["zinc", "vitamin_a_re", "vitamin_a_rae", "thiamine", "vitamin_c"];
const cropWith = (values) => ({ composition: { values } });

describe("detailComponents", () => {
  it("shows retinol equivalents for a record that reports them", () => {
    const crop = cropWith({ vitamin_a_re: { value: 517 } });
    assert.deepEqual(detailComponents(IDS, crop), ["zinc", "vitamin_a_re", "thiamine", "vitamin_c"]);
  });

  it("shows retinol activity equivalents for a record that reports them", () => {
    const crop = cropWith({ vitamin_a_rae: { value: 64 } });
    assert.deepEqual(detailComponents(IDS, crop), ["zinc", "vitamin_a_rae", "thiamine", "vitamin_c"]);
  });

  it("keeps one empty vitamin A row when neither expression is reported", () => {
    assert.deepEqual(detailComponents(IDS, cropWith({})), ["zinc", "vitamin_a_re", "thiamine", "vitamin_c"]);
  });

  it("keeps a reported zero", () => {
    const crop = cropWith({ vitamin_a_rae: { value: 0 } });
    assert.ok(detailComponents(IDS, crop).includes("vitamin_a_rae"));
  });
});
