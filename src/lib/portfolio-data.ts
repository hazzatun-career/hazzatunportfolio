export const profile = {
  name: "Your Name",
  role: "Software Quality Assurance Engineer",
  experience: "4+ years",
  automation: "Basic Automation Knowledge",
  email: "[Your email address]",
  linkedin: "[Your LinkedIn profile]",
  github: "[Your GitHub profile]",
  cvUrl: null as string | null,
  company: "[Company name]",
  dates: "[Employment dates]",
};

export const categories = [
  "All Projects",
  "Manual Testing",
  "API Testing",
  "Database Testing",
] as const;
export type Category = (typeof categories)[number];
export type Project = {
  id: string;
  title: string;
  category: Exclude<Category, "All Projects">;
  description: string;
  tools: string[];
  demonstration: true;
  scope: string;
  scenarios: string[];
  cases: string[];
  bugs: string[];
  outcome: string;
};
export const projects: Project[] = [
  {
    id: "commerce",
    title: "E-commerce Website Testing",
    category: "Manual Testing",
    demonstration: true,
    description:
      "From the first product search to the final checkout. Testing the complete shopping journey.",
    tools: ["Jira", "Manual Testing"],
    scope:
      "Functional, regression, smoke, and exploratory testing of product discovery, cart management, and checkout in a demonstration storefront.",
    scenarios: [
      "Search and filter products with valid and invalid terms.",
      "Add, update, and remove cart items.",
      "Validate checkout with incomplete shipping information.",
    ],
    cases: [
      "TC-EC-01: Add an in-stock item → cart shows the correct item, quantity, and price.",
      "TC-EC-02: Set quantity to zero → item is removed and total recalculates.",
      "TC-EC-03: Submit an empty checkout → required-field errors appear; no order is created.",
    ],
    bugs: [
      "Illustrative defect: cart subtotal does not update after changing quantity.",
      "Illustrative defect: checkout accepts a missing postal code.",
    ],
    outcome:
      "Demonstrates risk-based coverage of the shopping journey and reproducible defect reporting. No production results or performance claims are implied.",
  },
  {
    id: "api",
    title: "REST API Testing with Postman",
    category: "API Testing",
    demonstration: true,
    description:
      "Validating what happens behind the interface. Reliable endpoints, responses, and data.",
    tools: ["Postman", "REST API", "JSON"],
    scope:
      "Positive and negative validation of sample CRUD endpoints, authentication, HTTP status codes, response bodies, and JSON structure.",
    scenarios: [
      "Create and retrieve a resource with valid input.",
      "Reject missing authorization and malformed payloads.",
      "Check pagination and nonexistent resource responses.",
    ],
    cases: [
      "TC-API-01: POST valid payload → 201 Created with a new resource identifier.",
      "TC-API-02: GET missing resource → 404 Not Found with a consistent error body.",
      "TC-API-03: GET protected endpoint without a token → 401 Unauthorized.",
    ],
    bugs: [
      "Illustrative defect: malformed JSON returns 500 instead of a validation error.",
      "Illustrative defect: response contains a field with an unexpected data type.",
    ],
    outcome:
      "Demonstrates a structured Postman testing approach with status-code and response validation. These are sample expectations, not live execution results.",
  },
  {
    id: "database",
    title: "Database Validation Using SQL",
    category: "Database Testing",
    demonstration: true,
    description:
      "Checking the source of truth. Data integrity and consistency across CRUD operations.",
    tools: ["SQL", "CRUD Validation"],
    scope:
      "Sample SQL checks for record creation, updates, deletion, uniqueness, required fields, and relationships across an illustrative orders schema.",
    scenarios: [
      "Verify saved records match submitted values.",
      "Identify orphaned orders and duplicate identifiers.",
      "Confirm updates change only the intended record.",
    ],
    cases: [
      "TC-DB-01: Create an order → one matching row exists with correct values.",
      "TC-DB-02: Query duplicate IDs → no duplicates are returned.",
      "TC-DB-03: Join orders to customers → every order references an existing customer.",
    ],
    bugs: [
      "Illustrative defect: an order references a nonexistent customer.",
      "Illustrative defect: an update affects more than the intended record.",
    ],
    outcome:
      "Demonstrates repeatable read-only validation queries and data-integrity checks. Queries are examples and have not been run against a production database.",
  },
  {
    id: "prescription",
    title: "Doctor Prescription Management System",
    category: "Manual Testing",
    demonstration: true,
    description:
      "A careful look at clinical workflows, prescription accuracy, and role-based access.",
    tools: ["Jira", "Manual Testing", "SQL"],
    scope:
      "Demonstration testing of patient records, prescription creation, dosage validation, and doctor-versus-staff access. No real patient information is used.",
    scenarios: [
      "Create a prescription with all mandatory fields.",
      "Reject invalid dosage values and missing patient selection.",
      "Check restricted actions using a sample staff role.",
    ],
    cases: [
      "TC-RX-01: Save a valid prescription → linked to the selected sample patient.",
      "TC-RX-02: Enter a negative dosage → validation prevents saving.",
      "TC-RX-03: Staff role attempts a doctor-only edit → access is denied.",
    ],
    bugs: [
      "Illustrative defect: the prescription preview omits the frequency field.",
      "Illustrative defect: a staff role can access a doctor-only edit action.",
    ],
    outcome:
      "Demonstrates attention to workflow accuracy, validation, and access boundaries using fictional records. It is not evidence of clinical compliance or actual project employment.",
  },
];

export function filterProjects(category: Category) {
  return category === "All Projects"
    ? projects
    : projects.filter((project) => project.category === category);
}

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
