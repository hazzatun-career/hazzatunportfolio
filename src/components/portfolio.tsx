import { useEffect, useState, type ReactNode } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  ArrowUp,
  Check,
  CheckCheck,
  ShieldCheck,
  Database,
  Braces,
  ClipboardCheck,
  FileText,
  Download,
  Sun,
  Moon,
  Menu,
  X,
  Mail,
  Github,
  Linkedin,
  Send,
  Info,
  Target,
  Search,
  ShoppingBag,
  Headphones,
  Watch,
  Shirt,
  Stethoscope,
  Code2,
  ListChecks,
  CheckCircle2,
  Layers,
  FlaskConical,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  categories,
  filterProjects,
  profile,
  workflow,
  documents,
  downloadText,
  type Category,
  type Project,
} from "@/lib/portfolio-data";
import qualityVisual from "@/assets/quality-visual.jpg";

const navigation = [
  ["Home", "home"],
  ["About", "about"],
  ["Skills", "skills"],
  ["Experience", "experience"],
  ["Projects", "projects"],
  ["Contact", "contact"],
] as const;
function Brand() {
  return (
    <a className="brand" href="#home" aria-label="QA Portfolio home">
      <ShieldCheck className="brand-icon" strokeWidth={1.8} />
      <span>
        QA<span className="brand-dot">.</span> Portfolio
      </span>
    </a>
  );
}
function SectionHeading({
  number,
  label,
  title,
  description,
}: {
  number: string;
  label: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="section-heading">
      <div>
        <div className="section-kicker">
          {number} / {label}
        </div>
        <h2>{title}</h2>
      </div>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
}
function ProjectVisual({ id }: { id: string }) {
  return (
    <div className="project-art" aria-hidden="true">
      <span className="demo-badge">Demonstration project</span>
      {id === "database" ? (
        <div className="database-visual">
          <Database strokeWidth={1.2} />
          <ArrowRight className="size-5 text-muted-foreground" />
          <div className="database-rows">
            <div className="database-row">
              <span>id</span>
              <span>customer</span>
              <span>status</span>
            </div>
            <div className="database-row">
              <span>001</span>
              <span>sample_01</span>
              <Check className="size-3 text-success" />
            </div>
            <div className="database-row">
              <span>002</span>
              <span>sample_02</span>
              <Check className="size-3 text-success" />
            </div>
            <div className="database-row">
              <span>003</span>
              <span>sample_03</span>
              <Check className="size-3 text-success" />
            </div>
          </div>
        </div>
      ) : (
        <div className="mini-browser">
          <div className="browser-bar">
            <i />
            <i />
            <i />
            <span>
              {id === "api"
                ? "api.sample / validation"
                : id === "prescription"
                  ? "prescription / sample patient"
                  : "storefront / sample checkout"}
            </span>
          </div>
          {id === "commerce" ? (
            <div className="shop-preview">
              <div className="shop-title">
                <span>THE EVERYDAY COLLECTION</span>
                <ShoppingBag />
              </div>
              <div className="shop-products">
                <div className="shop-product">
                  <Headphones />
                </div>
                <div className="shop-product">
                  <Watch />
                </div>
                <div className="shop-product">
                  <Shirt />
                </div>
              </div>
            </div>
          ) : id === "api" ? (
            <div className="code-preview">
              <div>
                <span className="code-success">GET</span> /api/v1/resources{" "}
                <span className="code-success">200 OK</span>
              </div>
              <div>{"{"}</div>
              <div>
                &nbsp; <span className="code-key">"status"</span>:{" "}
                <span className="code-success">"success"</span>,
              </div>
              <div>
                &nbsp; <span className="code-key">"schema_valid"</span>: true
              </div>
              <div>{"}"}</div>
            </div>
          ) : (
            <div className="rx-preview">
              <Stethoscope />
              <div className="rx-lines">
                <span>Sample prescription</span>
                <i />
                <i />
                <i />
                <div className="mt-3 flex items-center gap-1 text-success">
                  <CheckCircle2 className="size-3" /> Validation scenario
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
function CaseSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="case-section">
      <h3>{title}</h3>
      {children}
    </section>
  );
}

export function Portfolio() {
  const [theme, setTheme] = useState("dark");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [category, setCategory] = useState<Category>("All Projects");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedDoc, setSelectedDoc] = useState<(typeof documents)[number] | null>(null);
  const [cvOpen, setCvOpen] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [showTop, setShowTop] = useState(false);
  const [messageState, setMessageState] = useState(false);
  const step = workflow[activeStep];
  useEffect(() => {
    const stored = localStorage.getItem("qa-portfolio-theme");
    if (stored === "light" || stored === "dark") {
      setTheme(stored);
      document.documentElement.dataset["theme"] = stored;
    }
    const onScroll = () => {
      setShowTop(window.scrollY > 600);
      let current = "home";
      for (const [, id] of navigation) {
        const element = document.getElementById(id);
        if (element && element.getBoundingClientRect().top <= 160) current = id;
      }
      setActiveSection(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08 },
    );
    document
      .querySelectorAll(".portfolio-section > .site-container")
      .forEach((element) => observer.observe(element));
    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);
  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset["theme"] = next;
    localStorage.setItem("qa-portfolio-theme", next);
  }
  function handleCV() {
    if (profile.cvUrl) {
      window.open(profile.cvUrl, "_blank", "noopener,noreferrer");
    } else {
      setCvOpen(true);
    }
  }
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <header className="site-header">
        <div className="site-container header-inner">
          <Brand />
          <nav className="desktop-nav" aria-label="Main navigation">
            {navigation.map(([label, id]) => (
              <a
                key={id}
                href={`#${id}`}
                className="nav-link"
                data-active={activeSection === id}
                aria-current={activeSection === id ? "location" : undefined}
              >
                {label}
              </a>
            ))}
          </nav>
          <div className="header-actions">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
              title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            >
              {theme === "dark" ? <Sun /> : <Moon />}
            </Button>
            <div className="header-divider" />
            <Button variant="quiet" size="sm" asChild className="header-contact">
              <a href="#contact">
                Let's connect <ArrowUpRight />
              </a>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="mobile-toggle"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
            >
              {mobileOpen ? <X /> : <Menu />}
            </Button>
          </div>
        </div>
        {mobileOpen && (
          <nav className="mobile-nav" id="mobile-navigation" aria-label="Mobile navigation">
            {navigation.map(([label, id]) => (
              <a key={id} href={`#${id}`} className="nav-link" onClick={() => setMobileOpen(false)}>
                {label}
              </a>
            ))}
          </nav>
        )}
      </header>
      <main id="main">
        <section id="home" className="hero">
          <img
            className="hero-image"
            src={qualityVisual}
            alt="Blue glass quality assurance shield with a checkmark and connected testing systems"
            width={1536}
            height={1024}
            fetchPriority="high"
          />
          <div className="site-container hero-inner">
            <div className="hero-copy reveal">
              <div className="eyebrow">
                <span className="status-dot" /> Software Quality Assurance Engineer
              </div>
              <p className="hero-name">
                Hi, I'm <strong>{profile.name}.</strong>
              </p>
              <h1>
                Quality is not an act,
                <br />
                it is a <span>habit.</span>
              </h1>
              <p className="hero-description">
                An SQA Engineer with <strong>4+ years of experience</strong> turning complex
                requirements into reliable software. Focused on{" "}
                <strong>Manual, API & Database Testing.</strong>
              </p>
              <div className="hero-buttons">
                <Button variant="portfolio" size="lg" asChild>
                  <a href="#projects">
                    View My Projects <ArrowUpRight />
                  </a>
                </Button>
                <Button variant="quiet" size="lg" className="hero-secondary" onClick={handleCV}>
                  <Download /> Download CV
                </Button>
              </div>
              <a href="#contact" className="hero-contact">
                Have something in mind? Contact me <ArrowRight className="size-3" />
              </a>
            </div>
            <div className="hero-caption">
              <CheckCheck className="size-3 text-success" /> BUILT ON DETAIL. DRIVEN BY QUALITY.
            </div>
          </div>
        </section>
        <div className="expertise-strip">
          <div className="site-container expertise-inner">
            <div className="flex items-center gap-4">
              <span className="experience-number">4+</span>
              <span className="experience-label">
                Years of experience
                <br />
                in software quality
              </span>
            </div>
            <div className="strip-item">
              <ClipboardCheck /> Manual Testing
            </div>
            <div className="strip-item">
              <Braces /> API Testing
            </div>
            <div className="strip-item">
              <Database /> Database Testing
            </div>
          </div>
        </div>
        <section id="about" className="portfolio-section">
          <div className="site-container">
            <SectionHeading
              number="01"
              label="A little about me"
              title="A quality-first mindset."
            />
            <div className="about-grid">
              <div className="body-copy">
                <p>
                  I'm <strong>{profile.name}</strong>, a Software Quality Assurance Engineer with{" "}
                  <strong>4+ years of experience</strong> helping teams build software people can
                  trust.
                </p>
                <p>
                  My work focuses on understanding requirements, identifying defects, and validating
                  every detail across the interface, APIs, and database. I approach testing with
                  curiosity, a structured process, and a belief that quality is a shared
                  responsibility.
                </p>
                <p>
                  From writing clear test cases to communicating actionable bug reports, I care
                  about making products more reliable—and the path to release a little more
                  confident.
                </p>
              </div>
              <div className="about-values">
                {[
                  {
                    icon: Target,
                    title: "Thoughtful, not just thorough",
                    text: "Testing the right things, with a clear understanding of user needs.",
                  },
                  {
                    icon: Search,
                    title: "An eye for the details",
                    text: "Finding the edge cases that make a difference in real-world use.",
                  },
                  {
                    icon: ShieldCheck,
                    title: "Reliability at every layer",
                    text: "Connecting interface behavior, API responses, and data integrity.",
                  },
                ].map(({ icon: Icon, title, text }) => (
                  <div className="about-value" key={title}>
                    <div className="icon-tile">
                      <Icon />
                    </div>
                    <div>
                      <h3>{title}</h3>
                      <p>{text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
        <section id="skills" className="portfolio-section washed-section">
          <div className="site-container">
            <SectionHeading
              number="02"
              label="Skills & expertise"
              title="The tools behind the confidence."
              description="A practical testing toolkit, grounded in strong fundamentals and a hands-on approach."
            />
            <div className="skills-grid">
              {[
                {
                  icon: ClipboardCheck,
                  title: "Manual Testing",
                  subtitle: "Quality from the user's perspective",
                  skills: [
                    "Functional Testing",
                    "Regression Testing",
                    "Smoke Testing",
                    "Sanity Testing",
                    "Exploratory Testing",
                    "Test Case Design",
                    "Bug Reporting",
                  ],
                },
                {
                  icon: Braces,
                  title: "API Testing",
                  subtitle: "Confidence beyond the interface",
                  skills: [
                    "Postman",
                    "REST API Testing",
                    "HTTP Methods",
                    "Status Code Validation",
                    "JSON Validation",
                  ],
                },
                {
                  icon: Database,
                  title: "Database Testing",
                  subtitle: "Making sure the data tells the truth",
                  skills: ["SQL Queries", "CRUD Validation", "Data Integrity Testing"],
                },
              ].map(({ icon: Icon, title, subtitle, skills }) => (
                <article className="skill-card" key={title}>
                  <div className="icon-tile">
                    <Icon />
                  </div>
                  <h3>{title}</h3>
                  <p className="skill-subtitle">{subtitle}</p>
                  <div className="skill-list">
                    {skills.map((skill) => (
                      <span className="skill-tag" key={skill}>
                        {skill}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
            <div className="tools-row">
              <div>
                <span className="tools-label">My everyday tools</span>
                <span className="tool">
                  <Layers className="text-primary" /> Jira
                </span>
                <span className="tool">
                  <Braces className="text-warm" /> Postman
                </span>
                <span className="tool">
                  <Database className="text-success" /> SQL
                </span>
              </div>
              <p className="automation-note">
                <Code2 /> Automation: {profile.automation}, continuously learning
              </p>
            </div>
          </div>
        </section>
        <section id="experience" className="portfolio-section">
          <div className="site-container experience-layout">
            <div>
              <SectionHeading
                number="03"
                label="Professional experience"
                title="Experience that shapes my approach."
              />
              <p className="body-copy">
                4+ years of hands-on SQA experience, with a focus on validating requirements and
                improving product reliability.
              </p>
            </div>
            <div className="timeline">
              <p className="timeline-date">{profile.dates}</p>
              <h3>{profile.role}</h3>
              <p className="timeline-company">{profile.company}</p>
              <ul>
                {[
                  "Design and execute test cases for functional, regression, smoke, and exploratory testing.",
                  "Validate REST APIs using Postman and check data integrity using SQL.",
                  "Identify, document, and track defects in Jira with clear reproduction steps.",
                  "Collaborate with development and product teams to clarify requirements and retest fixes.",
                ].map((item) => (
                  <li key={item}>
                    <ArrowRight />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="sample-note">
                <Info className="size-3 shrink-0" /> Sample responsibilities · Employment details to
                be added
              </p>
            </div>
          </div>
        </section>
        <section id="projects" className="portfolio-section washed-section">
          <div className="site-container">
            <SectionHeading
              number="04"
              label="Selected work"
              title="Putting quality into practice."
              description="Demonstration case studies that show how I approach testing across different products and layers."
            />
            <div className="project-filters" role="group" aria-label="Filter projects by category">
              {categories.map((item) => (
                <Button
                  key={item}
                  variant="filter"
                  size="sm"
                  data-active={category === item}
                  aria-pressed={category === item}
                  onClick={() => setCategory(item)}
                >
                  {item === "All Projects" && <Layers className="size-3" />}
                  {item}
                </Button>
              ))}
            </div>
            <div className="projects-grid" aria-live="polite">
              {filterProjects(category).map((project) => (
                <article className="project-card" key={project.id}>
                  <ProjectVisual id={project.id} />
                  <div className="project-body">
                    <span className="project-category">{project.category}</span>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <div className="project-footer">
                      <div className="flex flex-wrap gap-1.5">
                        {project.tools.map((tool) => (
                          <span className="skill-tag" key={tool}>
                            {tool}
                          </span>
                        ))}
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="case-button"
                        onClick={() => setSelectedProject(project)}
                        aria-label={`View case study: ${project.title}`}
                      >
                        View case study <ArrowUpRight />
                      </Button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section id="documentation" className="portfolio-section">
          <div className="site-container">
            <SectionHeading
              number="05"
              label="Testing documentation"
              title="Clear thinking. Well documented."
              description="A look at the documents behind a structured testing process. All files are illustrative samples."
            />
            <div className="documentation-grid">
              {documents.map((doc) => (
                <article className="document-item" key={doc.title}>
                  <div className="document-top">
                    {doc.type === "SQL" ? (
                      <Database />
                    ) : doc.type === "CSV" ? (
                      <ListChecks />
                    ) : (
                      <FileText />
                    )}
                    <span className="document-type">{doc.type}</span>
                  </div>
                  <h3>{doc.title}</h3>
                  <div className="document-actions">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="view-document"
                      onClick={() => setSelectedDoc(doc)}
                      aria-label={`View ${doc.title}`}
                    >
                      View sample <ArrowUpRight className="size-3" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => downloadText(doc.filename, doc.content)}
                      aria-label={`Download ${doc.title}`}
                      title={`Download ${doc.title}`}
                    >
                      <Download className="size-3.5" />
                    </Button>
                  </div>
                </article>
              ))}
            </div>
            <p className="sample-note">
              <Info className="size-3" /> Demonstration documents, not records of production
              testing.
            </p>
          </div>
        </section>
        <section id="process" className="portfolio-section washed-section">
          <div className="site-container">
            <SectionHeading
              number="06"
              label="My testing process"
              title="A deliberate path to better software."
              description="From the first requirement to the final review, every step has a purpose."
            />
            <div className="workflow-tabs" role="tablist" aria-label="Testing process">
              {workflow.map((item, index) => (
                <Button
                  key={item.title}
                  variant="ghost"
                  className="workflow-step"
                  data-active={activeStep === index}
                  role="tab"
                  aria-selected={activeStep === index}
                  aria-controls="workflow-panel"
                  id={`workflow-tab-${index}`}
                  tabIndex={activeStep === index ? 0 : -1}
                  onClick={() => setActiveStep(index)}
                  onKeyDown={(event) => {
                    if (
                      event.key === "ArrowRight" ||
                      event.key === "ArrowLeft" ||
                      event.key === "Home" ||
                      event.key === "End"
                    ) {
                      event.preventDefault();
                      const next =
                        event.key === "Home"
                          ? 0
                          : event.key === "End"
                            ? workflow.length - 1
                            : (index + (event.key === "ArrowRight" ? 1 : -1) + workflow.length) %
                              workflow.length;
                      setActiveStep(next);
                      document.getElementById(`workflow-tab-${next}`)?.focus();
                    }
                  }}
                >
                  <span className="workflow-number">{String(index + 1).padStart(2, "0")}</span>
                  <span className="workflow-label">{item.title}</span>
                </Button>
              ))}
            </div>
            {step && (
              <div
                className="workflow-detail"
                role="tabpanel"
                id="workflow-panel"
                aria-labelledby={`workflow-tab-${activeStep}`}
              >
                <div className="icon-tile">
                  <FlaskConical />
                </div>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                  <div className="deliverable">
                    <CheckCheck className="size-3" /> {step.deliverable}
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>
        <section id="contact" className="portfolio-section">
          <div className="site-container contact-grid">
            <div>
              <div className="section-kicker">07 / Let's connect</div>
              <h2 className="contact-title">
                Great software starts
                <br />
                with a <span>conversation.</span>
              </h2>
              <p className="body-copy">
                Have a project, a quality challenge, or an opportunity?
                <br />
                I'd love to hear about it.
              </p>
              <div className="contact-links">
                {[
                  { icon: Mail, label: "Email", value: profile.email },
                  { icon: Linkedin, label: "LinkedIn", value: profile.linkedin },
                  { icon: Github, label: "GitHub", value: profile.github },
                ].map(({ icon: Icon, label, value }) => (
                  <div className="contact-link" key={label}>
                    <Icon />
                    <div>
                      <p>{label}</p>
                      <span>{value}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <form
              className="contact-form"
              onSubmit={(event) => {
                event.preventDefault();
                setMessageState(true);
              }}
            >
              <div className="form-row">
                <div>
                  <label className="form-label" htmlFor="contact-name">
                    Your name
                  </label>
                  <Input
                    id="contact-name"
                    name="name"
                    placeholder="Alex Morgan"
                    required
                    autoComplete="name"
                  />
                </div>
                <div>
                  <label className="form-label" htmlFor="contact-email">
                    Email address
                  </label>
                  <Input
                    id="contact-email"
                    type="email"
                    name="email"
                    placeholder="alex@example.com"
                    required
                    autoComplete="email"
                  />
                </div>
              </div>
              <div>
                <label className="form-label" htmlFor="contact-message">
                  Your message
                </label>
                <Textarea
                  id="contact-message"
                  name="message"
                  placeholder="Tell me a little about what you have in mind…"
                  required
                />
              </div>
              <div className="flex items-center justify-between gap-4">
                <Button type="submit" variant="portfolio" size="lg">
                  Send message <Send />
                </Button>
                <span className="text-[10px] text-muted-foreground">
                  Let’s make quality a habit.
                </span>
              </div>
              <p className="form-note">
                Message delivery is not connected yet. No messages will be sent until contact
                details and a delivery service are configured.
              </p>
              {messageState && (
                <div role="status" className="form-status">
                  Your message was not sent. Message delivery is not configured. Your text remains
                  here so you can copy it or save a draft.
                  <Button
                    type="button"
                    variant="link"
                    size="sm"
                    className="mt-1 px-0"
                    onClick={(event) => {
                      const form = event.currentTarget.closest("form");
                      if (!form) return;
                      const data = new FormData(form);
                      downloadText(
                        "contact-message-draft.txt",
                        `Name: ${String(data.get("name") ?? "")}\nEmail: ${String(data.get("email") ?? "")}\n\n${String(data.get("message") ?? "")}\n\nDraft only — this message has not been sent.`,
                      );
                    }}
                  >
                    Download draft <Download />
                  </Button>
                </div>
              )}
            </form>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="site-container footer-inner">
          <Brand />
          <p>
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
          <span className="flex items-center gap-2">
            <ShieldCheck className="size-3 text-primary" /> Crafted with a quality-first mindset.
          </span>
        </div>
      </footer>
      {showTop && (
        <Button
          variant="quiet"
          size="icon"
          className="back-top"
          aria-label="Back to top"
          title="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <ArrowUp />
        </Button>
      )}
      <Dialog
        open={selectedProject !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedProject(null);
        }}
      >
        <DialogContent className="case-study-modal">
          {selectedProject && (
            <>
              <DialogHeader>
                <div className="project-category mb-2">
                  Demonstration project · {selectedProject.category}
                </div>
                <DialogTitle>{selectedProject.title}</DialogTitle>
                <DialogDescription>{selectedProject.description}</DialogDescription>
              </DialogHeader>
              <CaseSection title="Project overview">
                <p>
                  This editable case study illustrates a testing approach. It is not a claim of real
                  client work, employment, or verified production results.
                </p>
              </CaseSection>
              <CaseSection title="Testing scope">
                <p>{selectedProject.scope}</p>
              </CaseSection>
              <CaseSection title="Test scenarios">
                <ul>
                  {selectedProject.scenarios.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </CaseSection>
              <CaseSection title="Test cases">
                <ul>
                  {selectedProject.cases.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </CaseSection>
              <CaseSection title="Tools used">
                <div className="skill-list">
                  {selectedProject.tools.map((tool) => (
                    <span key={tool} className="skill-tag">
                      {tool}
                    </span>
                  ))}
                </div>
              </CaseSection>
              <CaseSection title="Sample bugs identified">
                <ul>
                  {selectedProject.bugs.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </CaseSection>
              <CaseSection title="Testing outcome">
                <p>{selectedProject.outcome}</p>
              </CaseSection>
            </>
          )}
        </DialogContent>
      </Dialog>
      <Dialog
        open={selectedDoc !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedDoc(null);
        }}
      >
        <DialogContent className="case-study-modal">
          {selectedDoc && (
            <>
              <DialogHeader>
                <DialogTitle>{selectedDoc.title}</DialogTitle>
                <DialogDescription>
                  Illustrative testing document · {selectedDoc.type} format
                </DialogDescription>
              </DialogHeader>
              <pre className="document-preview">{selectedDoc.content}</pre>
              <Button
                variant="portfolio"
                onClick={() => downloadText(selectedDoc.filename, selectedDoc.content)}
              >
                <Download /> Download sample
              </Button>
            </>
          )}
        </DialogContent>
      </Dialog>
      <Dialog open={cvOpen} onOpenChange={setCvOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>CV coming soon</DialogTitle>
            <DialogDescription>
              A personal CV has not been added yet. This button will download the real CV once it is
              provided.
            </DialogDescription>
          </DialogHeader>
          <div className="flex items-center gap-3 rounded-md border border-border p-4 text-sm text-muted-foreground">
            <FileText className="size-5 text-primary" /> [Your CV file]
          </div>
          <Button variant="portfolio" asChild onClick={() => setCvOpen(false)}>
            <a href="#contact">
              Contact me instead <ArrowUpRight />
            </a>
          </Button>
        </DialogContent>
      </Dialog>
    </>
  );
}
