import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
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
    expect(pdf.length).toBe(80882);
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
    [
      0,
      "Junior SQA Engineer",
      "TechnoNext (US-Bangla concern)",
      "November 2024 – Present",
      "Sayeed Nagar, Notun Bazar, Dhaka",
    ],
    [
      1,
      "Junior SQA Engineer",
      "RootNext Solution",
      "January 2022 – October 2024",
      "Mirpur-12 DOHS, Dhaka",
    ],
    [
      2,
      "SQA Engineer (Part-Time)",
      "BJIT Group",
      "February 2014 – November 2015",
      "J-Block, Baridhara, Dhaka",
    ],
  ])("preserves exact employment record %s", (index, title, company, dates, location) => {
    expect(experience[Number(index)]).toMatchObject({ title, company, dates, location });
  });
  it.each([
    ["Carry Bee", "August 2025 – Present", "TechnoNext (US-Bangla concern)"],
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
  it("filters all seven projects by their actual employer", () => {
    expect(filterProjects("All Projects")).toHaveLength(7);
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
