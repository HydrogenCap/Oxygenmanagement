import { describe, expect, it } from "vitest";
import { developments, getDevelopment, hmoCoverage, somersetCareHome } from "./developments";

describe("developments", () => {
  it("publishes one page each for the named projects", () => {
    expect(developments.map((project) => project.slug)).toEqual([
      "ivy-house",
      "banbury",
      "cheltenham",
      "croydon",
      "knowl-house",
      "aldrich-road",
    ]);
  });

  it("keeps Ivy House to the known brief", () => {
    const ivy = getDevelopment("ivy-house");
    expect(ivy?.location).toBe("Bridgwater, Somerset");
    expect(ivy?.summary).toContain("17 en-suite bedrooms");
    expect(ivy?.summary).toContain("7 kitchenettes");
    expect(ivy?.summary).toContain("design, construction and fit-out");
    expect(ivy?.gaps).toContain("[to confirm: project status]");
    expect(ivy?.compare).toBe(true);
  });

  it("does not add HMO details that were not given", () => {
    for (const slug of ["banbury", "cheltenham", "croydon"]) {
      const project = getDevelopment(slug);
      expect(project?.kind).toBe("HMO conversion");
      expect(project?.gaps).toContain("[to confirm: project status]");
      expect(project?.gaps).toContain("[to confirm: address and scope]");
      expect(project?.summary).not.toMatch(/\d/);
      expect(project?.compare).toBe(false);
    }
  });

  it("keeps the Somerset care home qualitative and omits counts", () => {
    expect(somersetCareHome.summary).toBe("A care home converted to residential use.");
    expect(somersetCareHome.summary).not.toMatch(/\d/);
    expect("facts" in somersetCareHome).toBe(false);
    expect("slug" in somersetCareHome).toBe(false);
  });

  it("keeps Knowl House and Aldrich Road to the given facts", () => {
    const knowl = getDevelopment("knowl-house");
    expect(knowl?.location).toBe("Abingdon, Oxfordshire");
    expect(knowl?.summary).toContain("Grade II* listed detached building");
    expect(knowl?.summary).toContain("HMO");
    expect(knowl?.confirmFields).toEqual(["Status", "Scope", "Room count"]);
    expect(knowl?.summary).not.toMatch(/\d/);

    const aldrich = getDevelopment("aldrich-road");
    expect(aldrich?.location).toBe("Oxford");
    expect(aldrich?.summary).toContain("semi-detached house");
    expect(aldrich?.summary).toContain("HMO");
    expect(aldrich?.confirmFields).toEqual(["Status", "Scope", "Room count"]);
    expect(aldrich?.summary).not.toMatch(/\d/);
  });

  it("uses the regional HMO coverage line", () => {
    expect(hmoCoverage).toBe(
      "Current HMOs across Oxfordshire, Gloucestershire, Shropshire, Somerset, Herefordshire, Northamptonshire and Croydon.",
    );
  });
});
