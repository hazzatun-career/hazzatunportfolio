export const profile = {
  name: "Hazzatun-E-Jahan",
  role: "SQA Engineer | Manual & Automation Testing",
  experience: "4+ years",
  introduction:
    "Quality-focused SQA Engineer with 4+ years of experience in manual and automation testing across web, mobile, ERP, and aviation products.",
  about:
    "I am an SQA Engineer with 4+ years of professional experience in manual and automation testing for US-based software products across web, mobile, ERP, and aviation domains. I specialize in designing comprehensive test suites, building reusable automation frameworks, API validation, and improving software release quality. I work with Java, Playwright, Selenium WebDriver, Appium, Postman, and Jira in Agile/Scrum environments, with a strong focus on reliable software delivery and continuous improvement.",
  location: "Dhaka, Bangladesh",
  phone: "+880 1314-271941",
  secondaryPhone: "01703426191",
  email: "hazzatun.jahan@gmail.com",
  linkedin: "https://www.linkedin.com/in/hazzatun-jahan-18912541b",
  github: "https://github.com/hazzatun-career",
  cvUrl: `${import.meta.env.BASE_URL}cv.pdf`,
};

export const skills = [
  {
    title: "Manual Testing",
    subtitle: "Comprehensive coverage across the test lifecycle",
    items: [
      "Functional Testing",
      "Regression Testing",
      "Smoke Testing",
      "Sanity Testing",
      "Retesting",
      "System Testing",
      "UI/UX Testing",
      "Requirement Analysis",
      "Test Case Design",
      "Test Case Execution",
    ],
  },
  {
    title: "Automation Testing",
    subtitle: "Reusable frameworks for web and mobile",
    items: [
      "Java",
      "Playwright",
      "Selenium WebDriver",
      "Appium",
      "Spring Boot",
      "Android Automation",
      "Reusable Framework Design",
      "End-to-End Testing",
    ],
  },
  {
    title: "API Testing",
    subtitle: "Validation beyond the interface",
    items: ["Postman", "REST API Validation", "Request/Response Verification"],
  },
  {
    title: "Methodologies",
    subtitle: "Quality throughout the delivery lifecycle",
    items: [
      "Agile",
      "Scrum",
      "SDLC",
      "STLC",
      "Defect Lifecycle Management",
      "Bug Tracking and Reporting",
    ],
  },
  {
    title: "Tools and IDE",
    subtitle: "Testing, development, and collaboration",
    items: [
      "Jira",
      "IntelliJ IDEA",
      "Postman",
      "Appium",
      "Git",
      "Slack",
      "Discord",
      "Google Sheets",
    ],
  },
];

export const experience = [
  {
    title: "SQA Engineer",
    company: "OnestTech (US-based company)",
    dates: "October 2026 – Present",
    location: "Banani, Dhaka",
    responsibilities: [
      "Design and maintain automated test suites and reusable frameworks in Java with Playwright, Selenium, and Appium, covering functional, regression, smoke, and end-to-end flows across web and mobile.",
      "Validate APIs in Postman, track defects through their full lifecycle in Jira, and work with engineering and product teams in Agile/Scrum sprints to ship release-ready features.",
    ],
    projects: ["DemoCheckerAutomation", "Hostio", "HRM", "Vismaa", "Smart Hotelier"],
  },
  {
    title: "Junior SQA Engineer",
    company: "TechnoNext (US-Bangla concern)",
    dates: "November 2024 – September 2026",
    location: "Sayeed Nagar, Notun Bazar, Dhaka",
    responsibilities: [
      "Led automation testing for production software products, building and maintaining reusable test frameworks in Java with Playwright, Selenium, and Appium; designed and ran functional, regression, smoke, and end-to-end suites across web and mobile.",
      "Validated backend behavior and integrations through Postman API testing, tracked defects in Jira from report to verified fix, and collaborated with engineering, product, and design in Agile/Scrum sprints.",
    ],
    projects: [
      "Carry Bee (August 2025 – September 2026)",
      "Air Safety (June – July 2025)",
      "ERP-Payroll & Airlines Resource Management (November 2024 – May 2025)",
    ],
  },
  {
    title: "Junior SQA Engineer",
    company: "RootNext Solution",
    dates: "January 2022 – October 2024",
    location: "Mirpur-12 DOHS, Dhaka",
    responsibilities: [
      "Delivered manual and automation testing for multiple web-based products serving a US-based software company.",
      "Conducted requirement analysis and authored detailed test cases.",
      "Performed functional, regression, UI/UX, smoke, sanity, retesting, and system testing.",
      "Executed test cycles across multiple browsers and environments.",
      "Logged, tracked, and verified defects using Jira.",
      "Performed API testing with Postman to validate REST endpoints, data flows, and authentication behavior.",
      "Contributed to automation using Selenium WebDriver and Java to reduce manual regression effort and improve test reliability.",
    ],
    projects: [
      "ThisHeart (January – October 2024)",
      "BuyNoir (January 2022 – December 2023)",
      "CircleSquared (May – December 2022)",
    ],
  },
  {
    title: "SQA Engineer (Part-Time)",
    company: "BJIT Group",
    dates: "February 2014 – November 2015",
    location: "J-Block, Baridhara, Dhaka",
    responsibilities: [
      "Executed test cases and Monkey/Ad-Hoc testing.",
      "Collaborated with SQA and development teams during Agile sprints.",
      "Gained early exposure to web development concepts and the Software Development Life Cycle.",
    ],
    projects: [],
  },
];

export const categories = [
  "All Projects",
  "OnestTech",
  "TechnoNext",
  "RootNext Solution",
  "Automation Testing",
  "Manual Testing",
] as const;
export type Category = (typeof categories)[number];
export type Project = {
  id: string;
  title: string;
  category: Exclude<Category, "All Projects">;
  employer?: string;
  dates?: string;
  description: string;
  employmentIndex?: number;
  projectType?: string;
  technologies?: string[];
  features?: string[];
  responsibilities?: string[];
  objective?: string;
};
export const projects: Project[] = [
  {
    id: "hostio",
    title: "Hostio",
    category: "Manual Testing",
    employer: "OnestTech",
    projectType: "Web Application",
    description: "",
  },
  {
    id: "hrm",
    title: "HRM",
    category: "Manual Testing",
    employer: "OnestTech",
    projectType: "Human Resource Management",
    description: "",
  },
  {
    id: "vismaa",
    title: "Vismaa",
    category: "Manual Testing",
    employer: "OnestTech",
    projectType: "Web Application",
    description: "",
  },
  {
    id: "smart-hotelier",
    title: "Smart Hotelier",
    category: "Manual Testing",
    employer: "OnestTech",
    projectType: "Hotel Management Web Application",
    description: "",
  },
  {
    id: "demo-checker-automation",
    title: "DemoCheckerAutomation",
    category: "Automation Testing",
    employer: "OnestTech",
    projectType: "Web Application Automation",
    technologies: ["Java", "Playwright", "TestNG", "Maven"],
    description:
      "DemoCheckerAutomation is a web application test automation project developed using Java and Playwright. It focuses on automating web application test scenarios, validating application functionality, and improving testing efficiency through structured and maintainable automation scripts.",
    features: [
      "Automated browser interactions and user workflows.",
      "Java-based Playwright automation scripts.",
      "Test execution management using TestNG.",
      "Maven dependency and build management.",
      "Reusable automation methods.",
      "Automated assertions and functional validation.",
      "Structured test execution and failure analysis.",
    ],
    responsibilities: [
      "Designed and maintained automation scripts.",
      "Identified automation test scenarios.",
      "Implemented browser-based functional testing.",
      "Executed automated test suites and analyzed failures.",
      "Maintained reusable and organized automation code.",
    ],
    objective:
      "Build a maintainable web automation solution that improves test coverage, reduces repetitive manual testing, and supports reliable application quality validation.",
  },
  {
    id: "carry-bee",
    title: "Carry Bee",
    category: "TechnoNext",
    employer: "TechnoNext (US-Bangla concern)",
    dates: "August 2025 – September 2026",
    description: "",
    employmentIndex: 1,
  },
  {
    id: "air-safety",
    title: "Air Safety",
    category: "TechnoNext",
    employer: "TechnoNext (US-Bangla concern)",
    dates: "June – July 2025",
    description: "",
    employmentIndex: 1,
  },
  {
    id: "erp-payroll",
    title: "ERP-Payroll",
    category: "TechnoNext",
    employer: "TechnoNext (US-Bangla concern)",
    dates: "November 2024 – May 2025",
    description: "",
    employmentIndex: 1,
  },
  {
    id: "airlines-resource",
    title: "Airlines Resource Management",
    category: "TechnoNext",
    employer: "TechnoNext (US-Bangla concern)",
    dates: "November 2024 – May 2025",
    description: "",
    employmentIndex: 1,
  },
  {
    id: "thisheart",
    title: "ThisHeart",
    category: "RootNext Solution",
    employer: "RootNext Solution",
    dates: "January – October 2024",
    description: "",
    employmentIndex: 2,
  },
  {
    id: "buynoir",
    title: "BuyNoir",
    category: "RootNext Solution",
    employer: "RootNext Solution",
    dates: "January 2022 – December 2023",
    description: "",
    employmentIndex: 2,
  },
  {
    id: "circlesquared",
    title: "CircleSquared",
    category: "RootNext Solution",
    employer: "RootNext Solution",
    dates: "May – December 2022",
    description: "",
    employmentIndex: 2,
  },
];
export function filterProjects(category: Category) {
  return category === "All Projects"
    ? projects
    : projects.filter((project) => project.category === category || project.employer === category);
}

export const education = [
  {
    title: "B.Sc. in Computer Science & Engineering",
    institution: "University of Liberal Arts Bangladesh (ULAB), Dhaka",
    year: "2021",
    detail: "CGPA: 3.70 / 4.00",
  },
  {
    title: "Higher Secondary Certificate (HSC) & Secondary School Certificate (SSC)",
    institution: "Bir Shrestha Noor Mohammad Public College, Dhaka",
    year: "2013",
    detail: "Group: Science",
  },
];
export const training = [
  { title: "Web Automation with Playwright", provider: "TechnoNext" },
  { title: "Android Automation with Appium", provider: "Brainstation" },
  { title: "Web Automation with Spring Boot", provider: "Brainstation" },
];
export const achievements = [
  "Primary Government Scholarship, Bangladesh (2005)",
  "British Council Membership Certificate (2014)",
];
export const languages = ["Bengali – Native", "English – Professional"];

export const workflow = [
  {
    title: "Requirement Analysis",
    description:
      "Understand the product, clarify acceptance criteria, and identify risks before testing begins.",
    deliverable: "Reviewed requirements & risk notes",
  },
  {
    title: "Test Planning",
    description:
      "Define the testing scope, approach, environment, priorities, and entry and exit criteria.",
    deliverable: "Test plan & coverage strategy",
  },
  {
    title: "Test Case Design",
    description:
      "Translate requirements into clear positive, negative, and boundary-value test cases.",
    deliverable: "Traceable test cases & test data",
  },
  {
    title: "Test Execution",
    description:
      "Run prioritized test cases, compare actual and expected behavior, and capture evidence.",
    deliverable: "Execution results & evidence",
  },
  {
    title: "Defect Reporting",
    description:
      "Document reproducible issues with steps, expected behavior, severity, and supporting evidence.",
    deliverable: "Actionable bug reports",
  },
  {
    title: "Retesting",
    description:
      "Reproduce the original scenario after a fix and confirm that the reported defect is resolved.",
    deliverable: "Verified defect fixes",
  },
  {
    title: "Regression Testing",
    description:
      "Check related and critical existing functionality for unintended effects from changes.",
    deliverable: "Regression execution results",
  },
  {
    title: "Test Closure",
    description:
      "Review coverage, summarize known risks, and document testing outcomes and lessons learned.",
    deliverable: "Test summary & remaining risks",
  },
];

export const documents = [
  {
    title: "Test Plan",
    type: "MD",
    filename: "sample-test-plan.md",
    content:
      "# Demonstration Test Plan\n\nProject: Sample e-commerce website\nStatus: Illustrative sample — not a production test record\n\n## Scope\nProduct search, cart, and checkout.\n\n## Approach\nRisk-based functional, smoke, exploratory, and regression testing.\n\n## Environment\n[Browser versions, test URL, and test data]\n\n## Entry criteria\nTest environment available; requirements reviewed; sample test data prepared.\n\n## Exit criteria\nCritical scenarios executed; unresolved risks documented; defects reviewed.\n\n## Risks\nPayment integration unavailable; production data excluded.\n\n## Deliverables\nTest cases, execution notes, bug reports, and test summary.\n",
  },
  {
    title: "Test Cases",
    type: "CSV",
    filename: "sample-test-cases.csv",
    content:
      "ID,Scenario,Precondition,Steps,Expected result,Actual result,Status\nTC-EC-01,Add item to cart,In-stock sample item,Add one item,Correct item quantity and price,Not executed,Not run\nTC-EC-02,Empty checkout,Empty required fields,Submit checkout,Required-field errors and no order,Not executed,Not run\nTC-EC-03,Remove cart item,Item in cart,Remove item,Empty cart and recalculated total,Not executed,Not run\n",
  },
  {
    title: "Bug Report",
    type: "MD",
    filename: "sample-bug-report.md",
    content:
      "# Demonstration Bug Report\n\nID: SAMPLE-BUG-01\nTitle: Cart subtotal does not update after quantity change\nSeverity: Medium (illustrative)\nEnvironment: [Test URL and browser]\n\n## Steps\n1. Add a sample item to the cart.\n2. Change its quantity from 1 to 2.\n3. Observe the subtotal.\n\n## Expected\nSubtotal equals unit price multiplied by quantity.\n\n## Actual (illustrative)\nSubtotal retains the previous value.\n\n## Evidence\n[Attach screenshot or recording]\n\nThis is a fictional example, not a verified defect in a real product.\n",
  },
  {
    title: "API Test Scenarios",
    type: "MD",
    filename: "sample-api-scenarios.md",
    content:
      "# Demonstration API Test Scenarios\n\nUse only an authorized sample environment. These scenarios have not been executed.\n\n| Method | Scenario | Expected |\n| --- | --- | --- |\n| POST | Valid resource payload | 201 and resource ID |\n| GET | Existing resource | 200 and valid JSON schema |\n| GET | Missing resource | 404 |\n| GET | Protected resource without token | 401 |\n| PUT | Valid update | 200 and updated values |\n| DELETE | Existing resource | 204 |\n| POST | Invalid input | 400 or documented validation code |\n\nVerify headers, field types, error format, and documented response contracts.\n",
  },
  {
    title: "SQL Validation Queries",
    type: "SQL",
    filename: "sample-sql-validation.sql",
    content:
      "-- Demonstration read-only validation queries.\n-- Adapt table and column names to an authorized test schema.\n-- These queries have not been executed.\n\n-- Duplicate order IDs (expected: no rows)\nSELECT id, COUNT(*) FROM orders GROUP BY id HAVING COUNT(*) > 1;\n\n-- Orphaned orders (expected: no rows)\nSELECT o.id FROM orders o LEFT JOIN customers c ON o.customer_id = c.id WHERE c.id IS NULL;\n\n-- Missing required values (expected: no rows)\nSELECT id FROM orders WHERE customer_id IS NULL OR total IS NULL;\n\n-- Invalid totals (expected: no rows)\nSELECT id, total FROM orders WHERE total < 0;\n",
  },
];

export function downloadText(filename: string, content: string) {
  const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}
