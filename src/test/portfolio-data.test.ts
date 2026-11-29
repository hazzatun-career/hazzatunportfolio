import { describe, expect, it } from "vitest";
import { filterProjects, profile, projects } from "@/lib/portfolio-data";

describe("Portfolio integrity", () => {
  it("represents automation knowledge as basic rather than advanced", () => {
    expect(profile.automation).toBe("Basic Automation Knowledge");
  });
  it("states the requested experience without an invented employer or CV", () => {
    expect(profile.experience).toBe("4+ years");
    expect(profile.company).toBe("[Company name]");
    expect(profile.dates).toBe("[Employment dates]");
    expect(profile.cvUrl).toBeNull();
  });
  it("labels every sample project as a demonstration", () => {
    expect(projects).toHaveLength(4);
    expect(projects.every((project) => project.demonstration === true)).toBe(true);
  });
  it("filters manual testing to the two requested demonstrations", () => {
    expect(filterProjects("Manual Testing").map((project) => project.id)).toEqual([
      "commerce",
      "prescription",
    ]);
  });
  it("filters API testing to the Postman demonstration", () => {
    expect(filterProjects("API Testing").map((project) => project.id)).toEqual(["api"]);
  });
  it("filters database testing to the SQL demonstration", () => {
    expect(filterProjects("Database Testing").map((project) => project.id)).toEqual(["database"]);
  });
});
