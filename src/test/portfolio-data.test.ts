import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import {
  filterProjects,
  profile,
  projects,
  experience,
  education,
  training,
  achievements,
  languages,
  skills,
} from "@/lib/portfolio-data";

describe("Verified CV integrity", () => {
  it("uses the provided identity and contact details", () => {
    expect(profile.name).toBe("Hazzatun-E-Jahan");
    expect(profile.role).toBe("SQA Engineer | Manual & Automation Testing");
    expect(profile.experience).toBe("4+ years");
    expect(profile.location).toBe("Dhaka, Bangladesh");
    expect(profile.phone).toBe("+880 1314-271941");
    expect(profile.email).toBe("hazzatun.jahan@gmail.com");
  });
  it("links the real CV PDF using Vite's deployment base", () => {
    expect(profile.cvUrl).toBe(`${import.meta.env.BASE_URL}cv.pdf`);
    const pdf = readFileSync("public/cv.pdf");
    expect(pdf.subarray(0, 5).toString()).toBe("%PDF-");
    expect(createHash("sha256").update(pdf).digest("hex")).toBe(
      "5eeb210dd33b9814b590991b748c0c01e48e7ee9a78edeaa165c85539be1fd96",
    );
  });
  it("adds the provided secondary phone without replacing the primary number", () => {
    expect(profile.secondaryPhone).toBe("01703426191");
    expect(profile.phone).toBe("+880 1314-271941");
  });
  it("uses the actual LinkedIn profile URL", () => {
    expect(profile.linkedin).toBe("https://www.linkedin.com/in/hazzatun-jahan-18912541b");
  });
  it("uses the separate actual GitHub profile URL", () => {
    expect(profile.github).toBe("https://github.com/hazzatun-career");
  });
  it.each([
    [0, "SQA Engineer", "OnestTech (US-based company)", "October 2026 – Present", "Banani, Dhaka"],
    [
      1,
      "Junior SQA Engineer",
      "TechnoNext (US-Bangla concern)",
      "November 2024 – September 2026",
      "Sayeed Nagar, Notun Bazar, Dhaka",
    ],
    [
      2,
      "Junior SQA Engineer",
      "RootNext Solution",
      "January 2022 – October 2024",
      "Mirpur-12 DOHS, Dhaka",
    ],
    [
      3,
      "SQA Engineer (Part-Time)",
      "BJIT Group",
      "February 2014 – November 2015",
      "J-Block, Baridhara, Dhaka",
    ],
  ])("preserves exact employment record %s", (index, title, company, dates, location) => {
    expect(experience[Number(index)]).toMatchObject({ title, company, dates, location });
  });
  it.each([
    ["Carry Bee", "August 2025 – September 2026", "TechnoNext (US-Bangla concern)"],
    ["Air Safety", "June – July 2025", "TechnoNext (US-Bangla concern)"],
    ["ERP-Payroll", "November 2024 – May 2025", "TechnoNext (US-Bangla concern)"],
    ["Airlines Resource Management", "November 2024 – May 2025", "TechnoNext (US-Bangla concern)"],
    ["ThisHeart", "January – October 2024", "RootNext Solution"],
    ["BuyNoir", "January 2022 – December 2023", "RootNext Solution"],
    ["CircleSquared", "May – December 2022", "RootNext Solution"],
  ])("preserves the project dates and employer for %s", (title, dates, employer) => {
    expect(projects.find((project) => project.title === title)).toMatchObject({
      dates,
      employer,
      description: "",
    });
  });
  it("keeps all seven employer projects alongside manual and automation projects", () => {
    expect(filterProjects("All Projects")).toHaveLength(12);
    expect(filterProjects("TechnoNext").map((p) => p.title)).toEqual([
      "Carry Bee",
      "Air Safety",
      "ERP-Payroll",
      "Airlines Resource Management",
    ]);
    expect(filterProjects("RootNext Solution").map((p) => p.title)).toEqual([
      "ThisHeart",
      "BuyNoir",
      "CircleSquared",
    ]);
  });
  it("filters the four manual testing projects with their supplied names and types", () => {
    expect(
      filterProjects("Manual Testing").map(({ title, projectType }) => [title, projectType]),
    ).toEqual([
      ["Hostio", "Web Application"],
      ["HRM", "Human Resource Management"],
      ["Vismaa", "Web Application"],
      ["Smart Hotelier", "Hotel Management Web Application"],
    ]);
  });
  it("does not invent manual project details beyond the provided OnestTech association", () => {
    for (const project of filterProjects("Manual Testing")) {
      expect(project.description).toBe("");
      expect(project.employer).toBe("OnestTech");
      for (const field of [
        "technologies",
        "features",
        "responsibilities",
        "objective",
        "employmentIndex",
        "dates",
        "githubUrl",
        "liveDemoUrl",
      ]) {
        expect(project).not.toHaveProperty(field);
      }
    }
  });
  it("shows DemoCheckerAutomation only in the requested automation category and all projects", () => {
    expect(filterProjects("Automation Testing").map((project) => project.title)).toEqual([
      "DemoCheckerAutomation",
    ]);
    expect(
      filterProjects("All Projects").some((project) => project.title === "DemoCheckerAutomation"),
    ).toBe(true);
  });
  it("preserves the provided automation type, technologies, overview, and objective", () => {
    expect(projects.find((project) => project.title === "DemoCheckerAutomation")).toMatchObject({
      category: "Automation Testing",
      projectType: "Web Application Automation",
      technologies: ["Java", "Playwright", "TestNG", "Maven"],
      description:
        "DemoCheckerAutomation is a web application test automation project developed using Java and Playwright. It focuses on automating web application test scenarios, validating application functionality, and improving testing efficiency through structured and maintainable automation scripts.",
      objective:
        "Build a maintainable web automation solution that improves test coverage, reduces repetitive manual testing, and supports reliable application quality validation.",
    });
  });
  it("includes the supplied automation features and responsibilities without inventing employment or links", () => {
    const project = projects.find((item) => item.title === "DemoCheckerAutomation");
    expect(project?.features).toEqual([
      "Automated browser interactions and user workflows.",
      "Java-based Playwright automation scripts.",
      "Test execution management using TestNG.",
      "Maven dependency and build management.",
      "Reusable automation methods.",
      "Automated assertions and functional validation.",
      "Structured test execution and failure analysis.",
    ]);
    expect(project?.responsibilities).toEqual([
      "Designed and maintained automation scripts.",
      "Identified automation test scenarios.",
      "Implemented browser-based functional testing.",
      "Executed automated test suites and analyzed failures.",
      "Maintained reusable and organized automation code.",
    ]);
    expect(project?.employer).toBe("OnestTech");
    expect(project).not.toHaveProperty("employmentIndex");
    expect(project).not.toHaveProperty("githubUrl");
    expect(project).not.toHaveProperty("liveDemoUrl");
  });
  it("groups all five added projects under OnestTech while keeping testing categories", () => {
    expect(filterProjects("OnestTech").map((project) => project.title)).toEqual([
      "Hostio",
      "HRM",
      "Vismaa",
      "Smart Hotelier",
      "DemoCheckerAutomation",
    ]);
    expect(experience[0]?.projects).toEqual([
      "DemoCheckerAutomation",
      "Hostio",
      "HRM",
      "Vismaa",
      "Smart Hotelier",
    ]);
    expect(filterProjects("Automation Testing")).toHaveLength(1);
    expect(filterProjects("Manual Testing")).toHaveLength(4);
  });
  it("keeps employer-level responsibilities attached to the correct employment after adding OnestTech", () => {
    for (const project of projects.filter((item) => item.employmentIndex !== undefined)) {
      expect(experience[project.employmentIndex!]?.company).toBe(project.employer);
    }
  });
  it("represents the verified automation toolkit", () => {
    expect(skills.find((group) => group.title === "Automation Testing")?.items).toEqual([
      "Java",
      "Playwright",
      "Selenium WebDriver",
      "Appium",
      "Spring Boot",
      "Android Automation",
      "Reusable Framework Design",
      "End-to-End Testing",
    ]);
  });
  it("preserves the exact education years and CGPA without reinterpreting combined HSC and SSC dates", () => {
    expect(education.map((e) => [e.year, e.detail])).toEqual([
      ["2021", "CGPA: 3.70 / 4.00"],
      ["2013", "Group: Science"],
    ]);
  });
  it("records the supplied training providers without inventing certifications", () => {
    expect(training).toEqual([
      { title: "Web Automation with Playwright", provider: "TechnoNext" },
      { title: "Android Automation with Appium", provider: "Brainstation" },
      { title: "Web Automation with Spring Boot", provider: "Brainstation" },
    ]);
  });
  it("preserves only the supplied achievements", () => {
    expect(achievements).toEqual([
      "Primary Government Scholarship, Bangladesh (2005)",
      "British Council Membership Certificate (2014)",
    ]);
  });
  it("preserves supplied language levels", () => {
    expect(languages).toEqual(["Bengali – Native", "English – Professional"]);
  });
});
