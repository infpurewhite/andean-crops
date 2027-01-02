import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  DEFAULT_LANGUAGE,
  LANGUAGES,
  MESSAGES,
  createTranslator,
  hasMessage,
  interpolate,
  localeFor,
  resolveLanguage,
} from "../assets/js/i18n.js";
import { CROP_GROUPS, CONDITIONS, ECOLOGICAL_REGIONS, ORIGINS, REGIONS, SORT_OPTIONS } from "../assets/js/catalogue.js";
import { BASES } from "../assets/js/nutrition.js";
import { loadDataset, loadSchema } from "./helpers.mjs";

/** Spanish-only keys: English component labels come from the dataset itself. */
const SPANISH_ONLY = /^component\./;
const placeholders = (text) => [...text.matchAll(/\{(\w+)\}/g)].map((match) => match[1]).sort();

describe("message catalogue", () => {
  it("has the same keys in English and Spanish", () => {
    const en = Object.keys(MESSAGES.en);
    const es = Object.keys(MESSAGES.es);
    assert.deepEqual(en.filter((key) => !hasMessage("es", key)), []);
    assert.deepEqual(es.filter((key) => !hasMessage("en", key) && !SPANISH_ONLY.test(key)), []);
  });

  it("uses the same placeholders in both languages", () => {
    for (const [key, text] of Object.entries(MESSAGES.en)) {
      assert.deepEqual(placeholders(MESSAGES.es[key]), placeholders(text), key);
    }
  });

  it("has no empty messages", () => {
    for (const language of LANGUAGES) {
      assert.deepEqual(Object.keys(MESSAGES[language]).filter((key) => MESSAGES[language][key].trim() === ""), []);
    }
  });

  it("labels every code the interface can show", () => {
    const { crops, components, metadata } = loadDataset();
    const keys = [
      ...CROP_GROUPS.map((code) => `group.${code}`),
      ...CONDITIONS.map((code) => `condition.${code}`),
      ...REGIONS.map((code) => `region.${code}`),
      ...ECOLOGICAL_REGIONS.map((code) => `ecoRegion.${code}`),
      ...ORIGINS.map((code) => `origin.${code}`),
      ...Object.keys(SORT_OPTIONS).map((key) => `sort.${key}`),
      ...Object.values(BASES).map((basis) => `basis.${basis}`),
      ...Object.keys(metadata.verification_levels).map((level) => `level.${level}`),
      ...["verified", "corroborated", "partial", "unverified", "pending"].map((level) => `badge.${level}`),
      ...["direct", "proxy", "unknown"].map((match) => `match.${match}`),
      ...[...new Set(crops.flatMap((crop) => crop.notes.map((note) => note.kind)))].map((kind) => `noteKind.${kind}`),
    ];
    for (const language of LANGUAGES) {
      assert.deepEqual(keys.filter((key) => !hasMessage(language, key)), [], language);
    }
    assert.deepEqual(
      components.map((c) => c.id).filter((id) => !hasMessage("es", `component.${id}`)),
      [],
      "every component has a Spanish label",
    );
  });

  it("keeps the crop groups and conditions in step with the schema", () => {
    const crop = loadSchema().$defs.crop.properties;
    assert.deepEqual([...CROP_GROUPS].sort(), [...crop.crop_group.enum].sort());
    assert.deepEqual([...CONDITIONS].sort(), [...crop.food.properties.condition.enum].sort());
    assert.deepEqual([...REGIONS].sort(), [...crop.region.enum].sort());
    assert.deepEqual([...ORIGINS].sort(), [...crop.origin.enum].sort());
  });
});

describe("resolveLanguage", () => {
  it("prefers an explicit request, then a stored choice, then the browser", () => {
    assert.equal(resolveLanguage({ requested: "es", stored: "en", preferred: ["en-GB"] }), "es");
    assert.equal(resolveLanguage({ requested: null, stored: "es", preferred: ["en-GB"] }), "es");
    assert.equal(resolveLanguage({ preferred: ["fr-FR", "es-PE", "en"] }), "es");
  });

  it("ignores unsupported values and falls back to English", () => {
    assert.equal(resolveLanguage({ requested: "fr", stored: "xx", preferred: ["de"] }), DEFAULT_LANGUAGE);
    assert.equal(resolveLanguage(), DEFAULT_LANGUAGE);
    assert.equal(resolveLanguage({ requested: "ES" }), DEFAULT_LANGUAGE, "codes are case-sensitive in the URL");
  });
});

describe("createTranslator", () => {
  it("interpolates placeholders", () => {
    const t = createTranslator("es");
    assert.equal(t("status.showing", { count: 3, total: 35 }), "Se muestran 3 de 35 cultivos.");
    assert.equal(interpolate("{a} and {missing}", { a: 1 }), "1 and ");
  });

  it("falls back to English for an unknown language and to the key for an unknown message", () => {
    assert.equal(createTranslator("fr")("controls.search"), "Search");
    assert.equal(createTranslator("es")("no.such.key"), "no.such.key");
  });
});

describe("localeFor", () => {
  it("maps languages to BCP 47 locales", () => {
    assert.equal(localeFor("en"), "en-GB");
    assert.equal(localeFor("es"), "es");
    assert.equal(localeFor("fr"), "en-GB");
  });
});
