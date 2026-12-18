import { describe, expect, it } from "vitest";
import {
  developments,
  formatFacts,
  getDevelopment,
  hmoCoverage,
  legacyDevelopmentRedirects,
  portfolioIntro,
} from "./developments";

describe("developments", () => {
  it("publishes the seven draft titles on their new slugs", () => {
    expect(developments.map((project) => [project.slug, project.name])).toEqual([
      ["bridgwater-co-living", "17-bed co-living conversion, Bridgwater (TA6)"],
      ["bridgwater-new-builds", "30 new-build bedrooms in three HMOs, Bridgwater (TA6)"],
      ["banbury-hmo", "6-bed HMO, Banbury (OX16)"],
      ["cheltenham-hmo", "8-bed HMO conversion for social housing, Cheltenham (GL51)"],
      ["croydon-hmo", "6-bed HMO, Croydon (CR0)"],
      ["abingdon-listed-hmo", "34-bed Grade II* listed HMO, Abingdon (OX14)"],
      ["oxford-hmo", "8-bed HMO, Oxford (OX2)"],
    ]);
  });

  it("keeps the before and after comparison on the Bridgwater co-living page only", () => {
    expect(developments.filter((project) => project.comparison).map((project) => project.slug)).toEqual([
      "bridgwater-co-living",
    ]);
  });

  it("uses the draft facts lines and drops fields that were still open", () => {
    expect(formatFacts(getDevelopment("bridgwater-co-living")!.facts)).toBe(
      "Status: nearing completion, early January 2027 · Scope: design, construction and fit-out · Rooms: 17 en-suite bedrooms, 7 kitchenettes",
    );
    expect(formatFacts(getDevelopment("bridgwater-new-builds")!.facts)).toBe(
      "Status: planning permission granted · Rooms: 30 en-suite bedrooms across three HMOs",
    );
    expect(formatFacts(getDevelopment("banbury-hmo")!.facts)).toBe(
      "Scope: light refurbishment · Rooms: 6 bedrooms",
    );
    expect(formatFacts(getDevelopment("cheltenham-hmo")!.facts)).toBe(
      "Scope: HMO conversion · Rooms: 8 bedrooms",
    );
    expect(formatFacts(getDevelopment("croydon-hmo")!.facts)).toBe("Rooms: 6 bedrooms");
    expect(formatFacts(getDevelopment("abingdon-listed-hmo")!.facts)).toBe("Rooms: 34 bedrooms");
    expect(formatFacts(getDevelopment("oxford-hmo")!.facts)).toBe("Rooms: 8 bedrooms");
  });

  it("drops subsections whose only copy was still open", () => {
    expect(getDevelopment("croydon-hmo")?.sections.map((section) => section.title)).toEqual([
      "The building",
    ]);
    expect(getDevelopment("abingdon-listed-hmo")?.sections.map((section) => section.title)).toEqual([
      "The building",
      "The result",
    ]);
    expect(getDevelopment("oxford-hmo")?.sections.map((section) => section.title)).toEqual([
      "The building",
      "The result",
    ]);
    expect(getDevelopment("bridgwater-new-builds")?.sections.map((section) => section.title)).toEqual([
      "The scheme",
    ]);
    expect(getDevelopment("bridgwater-new-builds")?.gallerySections).toEqual(["plans"]);
    expect(getDevelopment("abingdon-listed-hmo")?.gallerySections).toBeUndefined();
  });

  it("says held long-term for the Abingdon HMO", () => {
    expect(getDevelopment("abingdon-listed-hmo")?.sections.find((section) => section.title === "The result")?.body).toBe(
      "A 34-bed HMO, held long-term.",
    );
  });

  it("redirects every previous project slug onto its new page", () => {
    expect(legacyDevelopmentRedirects).toEqual([
      ["ivy-house", "bridgwater-co-living"],
      ["banbury", "banbury-hmo"],
      ["cheltenham", "cheltenham-hmo"],
      ["croydon", "croydon-hmo"],
      ["knowl-house", "abingdon-listed-hmo"],
      ["aldrich-road", "oxford-hmo"],
    ]);
    for (const [from, to] of legacyDevelopmentRedirects) {
      expect(getDevelopment(from)).toBeUndefined();
      expect(getDevelopment(to)).toBeDefined();
    }
  });

  it("describes the portfolio and the HMO coverage in the draft wording", () => {
    expect(portfolioIntro).toBe(
      "Commercial-to-residential and HMO conversions in Bridgwater, Abingdon, Oxford, Banbury, Cheltenham and Croydon, with three new-build HMOs approved in Bridgwater.",
    );
    expect(hmoCoverage).toBe(
      "Current HMOs are across Oxfordshire, Gloucestershire, Shropshire, Somerset, Herefordshire, Northamptonshire and Croydon.",
    );
  });

  it("omits unknown fact fields from the facts line", () => {
    expect(formatFacts({})).toBe("");
    expect(formatFacts({ rooms: "8 bedrooms" })).toBe("Rooms: 8 bedrooms");
    expect(formatFacts({ status: "planning permission granted", rooms: "30 en-suite bedrooms across three HMOs" })).toBe(
      "Status: planning permission granted · Rooms: 30 en-suite bedrooms across three HMOs",
    );
  });
});
