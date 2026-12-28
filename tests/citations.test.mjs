import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  cropSourceIds,
  formatReference,
  inTextCitation,
  joinNames,
  recordIdentifier,
  sortReferences,
  yearLabels,
} from "../assets/js/citations.js";
import { readFileSync } from "node:fs";
import { loadDataset } from "./helpers.mjs";

const sources = new Map(loadDataset().sources.map((source) => [source.id, source]));

describe("joinNames", () => {
  it("joins with commas and a final 'and'", () => {
    assert.equal(joinNames([]), "");
    assert.equal(joinNames(["A"]), "A");
    assert.equal(joinNames(["A", "B"]), "A and B");
    assert.equal(joinNames(["A", "B", "C"]), "A, B and C");
  });
});

describe("inTextCitation", () => {
  it("follows Harvard author–date conventions", () => {
    assert.equal(inTextCitation(sources.get("gonzales-2012")), "Gonzales, 2012");
    assert.equal(inTextCitation(sources.get("albihn-savage-2001")), "Albihn and Savage, 2001");
    assert.equal(inTextCitation(sources.get("campos-2006")), "Campos et al., 2006");
    assert.equal(inTextCitation(sources.get("fao-2003-fnp77")), "FAO, 2003");
    const undated = { authors: [{ literal: "andean-crops repository" }], year: null };
    assert.equal(inTextCitation(undated), "andean-crops repository, n.d.");
  });
});

describe("formatReference", () => {
  it("formats a journal article with issue, pages and DOI", () => {
    assert.equal(
      formatReference(sources.get("lao-2017")),
      "Lao, F., Sigurdson, G.T. and Giusti, M.M. (2017) ‘Health benefits of purple corn (Zea mays L.) " +
        "phenolic compounds’, Comprehensive Reviews in Food Science and Food Safety, 16(2), pp. 234–246. " +
        "doi:10.1111/1541-4337.12249",
    );
  });

  it("formats article numbers and missing issues", () => {
    assert.match(formatReference(sources.get("gonzales-2012")), /, 2012, article 193496\. doi:10\.1155\/2012\/193496$/);
    assert.match(formatReference(sources.get("guzman-delgado-2024")), /Varianza, 24, pp\. 33–41\./);
    assert.match(formatReference(sources.get("repo-carrasco-2003")), /Food Reviews International, 19\(1–2\), pp\. 179–189\./);
  });

  it("formats books and reports with edition, imprint and URL", () => {
    assert.equal(
      formatReference(sources.get("greenfield-southgate-2003")),
      "Greenfield, H. and Southgate, D.A.T. (2003) Food composition data: production, management and use. " +
        "2nd edn. Rome: Food and Agriculture Organization of the United Nations. " +
        "Available at: https://www.fao.org/3/y4705e/y4705e.pdf",
    );
  });
});

describe("yearLabels", () => {
  it("adds a, b suffixes when author and year coincide", () => {
    const labels = yearLabels([
      sources.get("fao-infoods-2012-matching"),
      sources.get("fao-infoods-2012-checking"),
      sources.get("campos-2006"),
    ]);
    assert.equal(labels.get("fao-infoods-2012-checking"), "2012a");
    assert.equal(labels.get("fao-infoods-2012-matching"), "2012b");
    assert.equal(labels.get("campos-2006"), "2006");
    assert.equal(inTextCitation(sources.get("fao-infoods-2012-matching"), labels.get("fao-infoods-2012-matching")), "FAO/INFOODS, 2012b");
    assert.match(formatReference(sources.get("fao-infoods-2012-checking"), "2012a"), /^FAO\/INFOODS \(2012a\) /);
  });
});

describe("sortReferences", () => {
  it("orders by first author, then year", () => {
    const sorted = sortReferences([sources.get("zhang-2020"), sources.get("campos-2006"), sources.get("fao-2003-fnp77")]);
    assert.deepEqual(
      sorted.map((source) => source.id),
      ["campos-2006", "fao-2003-fnp77", "zhang-2020"],
    );
  });
});

describe("recordIdentifier", () => {
  it("drops the quoted record name and leaves other text unchanged", () => {
    assert.equal(recordIdentifier("FDC ID 168874 (SR Legacy NDB 20035), 'Quinoa, uncooked'"), "FDC ID 168874 (SR Legacy NDB 20035)");
    assert.equal(recordIdentifier("Table 3, row 12"), "Table 3, row 12");
  });
});

describe("Spanish citation terms", () => {
  const terms = { and: "y", availableAt: "Disponible en:", article: "artículo", noDate: "s. f." };
  const { sources } = loadDataset();
  const byId = new Map(sources.map((source) => [source.id, source]));
  const { strings } = JSON.parse(readFileSync(new URL("../data/translations/es.json", import.meta.url), "utf8"));
  const translate = (text) => strings[text] ?? text;

  it("joins two authors with “y” and keeps “et al.”", () => {
    assert.equal(inTextCitation(byId.get("albihn-savage-2001"), undefined, terms), "Albihn y Savage, 2001");
    assert.equal(inTextCitation(byId.get("campos-2006"), undefined, terms), "Campos et al., 2006");
    assert.equal(joinNames(["A", "B", "C"], "y"), "A, B y C");
  });

  it("localises article numbers, editions, places and missing years, not titles", () => {
    const cushuro = formatReference(byId.get("mendez-ancca-2023"), undefined, { terms, translate });
    assert.match(cushuro, /Foods, 12\(10\), artículo 1939\./);
    assert.match(cushuro, /‘Physicochemical evaluation of cushuro/);
    const book = formatReference(byId.get("greenfield-southgate-2003"), undefined, { terms, translate });
    assert.match(book, / 2\.ª ed\. Roma: /);
    assert.doesNotMatch(book, /ed\.\./);
    const undated = { ...byId.get("nowak-2016"), year: null };
    assert.match(formatReference(undated, undefined, { terms, translate }), /\(s\. f\.\)/);
  });
});

describe("cropSourceIds", () => {
  it("lists every source of a record once", () => {
    const crop = {
      composition: { source: "tables", values: { energy: { value: 1 }, zinc: { value: 2, source: "analysis" } } },
      notes: [{ refs: ["article", "tables"] }, { refs: ["article"] }, { refs: [] }],
    };
    assert.deepEqual(cropSourceIds(crop), ["tables", "analysis", "article"]);
  });

  it("accepts a record without composition data", () => {
    assert.deepEqual(cropSourceIds({ composition: { source: null }, notes: [] }), []);
  });

  it("finds a known source for every crop in the dataset", () => {
    for (const crop of loadDataset().crops) {
      const ids = cropSourceIds(crop);
      assert.ok(ids.length > 0, `${crop.id} cites no source`);
      for (const id of ids) assert.ok(sources.has(id), `${crop.id} cites unknown source ${id}`);
    }
  });
});
