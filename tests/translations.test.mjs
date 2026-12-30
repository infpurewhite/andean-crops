import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { LANGUAGES, DATA_LANGUAGE } from "../assets/js/i18n.js";
import { loadDataset } from "./helpers.mjs";

/** Catalogue entries allowed to equal the English text (proper names). */
const UNCHANGED = new Set(["Beltsville, MD", "Lima", "La Paz", "Bogotá", "Christchurch"]);

/**
 * Dataset text that the page displays and that must therefore be translated:
 * methods, verification definitions, food descriptions and notes, taxonomy and
 * composition notes, value notes, crop notes, flags, photo alt text and
 * licence labels, and the descriptive fields of references (edition, place).
 * Titles, record names and file names are cited as published, so they are not
 * listed.
 *
 * @param {object} dataset Parsed dataset.
 * @returns {Set<string>}
 */
function displayedText(dataset) {
  const texts = new Set();
  const add = (text) => text && texts.add(text);
  const { metadata, crops, sources } = dataset;
  add(metadata.basis);
  Object.values(metadata.verification_levels).forEach(add);
  metadata.methods.forEach((method) => add(method.text));
  for (const crop of crops) {
    add(crop.food.description);
    add(crop.food.note);
    add(crop.taxon.note);
    add(crop.composition.note);
    Object.values(crop.composition.values).forEach((entry) => add(entry.note));
    crop.notes.forEach((note) => add(note.text));
    crop.flags.forEach((flag) => add(flag.text));
    if (crop.image) {
      add(crop.image.alt);
      if (!/^CC/.test(crop.image.credit.licence)) add(crop.image.credit.licence);
    }
  }
  for (const source of sources) {
    add(source.edition);
    add(source.place);
  }
  return texts;
}

const languages = LANGUAGES.filter((language) => language !== DATA_LANGUAGE);
const catalogues = Object.fromEntries(
  languages.map((language) => [
    language,
    JSON.parse(readFileSync(new URL(`../data/translations/${language}.json`, import.meta.url), "utf8")),
  ]),
);

for (const language of languages) {
  describe(`dataset text catalogue (${language})`, () => {
    const { strings } = catalogues[language];
    const shown = displayedText(loadDataset());

    it("declares its language", () => {
      assert.equal(catalogues[language].language, language);
      assert.equal(catalogues[language].source_language, DATA_LANGUAGE);
    });

    it("translates every dataset string the page displays", () => {
      const missing = [...shown].filter((text) => !strings[text]?.trim());
      assert.deepEqual(missing, [], "add these strings to the catalogue");
    });

    it("has no entries for text the dataset no longer contains", () => {
      assert.deepEqual(Object.keys(strings).filter((text) => !shown.has(text)), [], "remove or update these entries");
    });

    it("does not leave English text untranslated", () => {
      const unchanged = Object.entries(strings).filter(([en, translated]) => en === translated && !UNCHANGED.has(en));
      assert.deepEqual(unchanged, []);
    });
  });
}
