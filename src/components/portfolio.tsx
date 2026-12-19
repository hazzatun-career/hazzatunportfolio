import { useEffect, useState, type ReactNode, type MouseEvent } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  ArrowUp,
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
  MapPin,
  Phone,
  Code2,
  ListChecks,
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
  skills,
  experience,
  education,
  training,
  achievements,
  languages,
  workflow,
  documents,
  downloadText,
  type Category,
  type Project,
} from "@/lib/portfolio-data";
import qualityVisual from "@/assets/quality-visual.jpg";
import { useServerFn } from "@tanstack/react-start";
import { submitContact } from "@/lib/contact.functions";
import { contactSchema } from "@/lib/contact-schema";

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
  const [messageState, setMessageState] = useState("");
  const [sendingMessage, setSendingMessage] = useState(false);
  const sendContact = useServerFn(submitContact);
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
  async function handleCV(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    try {
      const response = await fetch(profile.cvUrl, { method: "HEAD" });
      if (response.ok && response.headers.get("content-type")?.includes("application/pdf")) {
        const link = document.createElement("a");
        link.href = profile.cvUrl;
        link.download = "Hazzatun-E-Jahan-CV.pdf";
        link.click();
        return;
      }
    } catch {
      /* Keep the unavailable-CV dialog usable when offline. */
    }
    setCvOpen(true);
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
                <span className="status-dot" /> {profile.role}
              </div>
              <p className="hero-name">Hi, I'm</p>
              <h1>{profile.name}</h1>
              <p className="hero-description">{profile.introduction}</p>
              <div className="hero-buttons">
                <Button variant="portfolio" size="lg" asChild>
                  <a href="#projects">
                    View My Projects <ArrowUpRight />
                  </a>
                </Button>
                <Button variant="quiet" size="lg" className="hero-secondary" asChild>
                  <a href={profile.cvUrl} onClick={handleCV}>
                    <Download /> Download CV
                  </a>
                </Button>
              </div>
              <a href="#contact" className="hero-contact">
                Contact Me <ArrowRight className="size-3" />
              </a>
              <div className="hero-buttons" aria-label="Social profiles">
                {[
                  { icon: Linkedin, label: "LinkedIn", url: profile.linkedin },
                  { icon: Github, label: "GitHub", url: profile.github },
                ].map(({ icon: Icon, label, url }) => (
                  <Button key={label} variant="quiet" size="sm" className="hero-secondary" asChild>
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${label} profile (opens in a new tab)`}
                    >
                      <Icon /> {label} <ArrowUpRight />
                    </a>
                  </Button>
                ))}
              </div>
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
              <Code2 /> Automation Testing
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
                <p>{profile.about}</p>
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
              {skills.map(({ title, subtitle, items }, index) => {
                const Icon =
                  [ClipboardCheck, Code2, Braces, Layers, FileText][index] ?? ClipboardCheck;
                return (
                  <article className="skill-card" key={title}>
                    <div className="icon-tile">
                      <Icon />
                    </div>
                    <h3>{title}</h3>
                    <p className="skill-subtitle">{subtitle}</p>
                    <div className="skill-list">
                      {items.map((skill) => (
                        <span className="skill-tag" key={skill}>
                          {skill}
                        </span>
                      ))}
                    </div>
                  </article>
                );
              })}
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
            <div className="experience-timeline">
              {experience.map((job) => (
                <article className="timeline" key={job.company}>
                  <p className="timeline-date">{job.dates}</p>
                  <h3>{job.title}</h3>
                  <p className="timeline-company">{job.company}</p>
                  <p className="timeline-company">{job.location}</p>
                  <ul>
                    {job.responsibilities.map((item) => (
                      <li key={item}>
                        <ArrowRight />
                        {item}
                      </li>
                    ))}
                  </ul>
                  {job.projects.length > 0 && (
                    <>
                      <h4 className="mt-5 text-sm font-semibold">Key Projects</h4>
                      <ul>
                        {job.projects.map((item) => (
                          <li key={item}>
                            <ArrowRight />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>
        <section id="projects" className="portfolio-section washed-section">
          <div className="site-container">
            <SectionHeading
              number="04"
              label="Selected work"
              title="Putting quality into practice."
              description="Manual and automation testing projects at OnestTech, a US-based company, alongside professional work at TechnoNext and RootNext Solution."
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
                  <div className="project-body">
                    <span className="project-category">{project.category}</span>
                    <h3>{project.title}</h3>
                    {project.dates && <p>{project.dates}</p>}
                    {project.employer && <p>{project.employer}</p>}
                    {project.projectType && <p>{project.projectType}</p>}
                    {project.technologies && (
                      <div className="mt-3 flex flex-wrap gap-2" aria-label="Technologies">
                        {project.technologies.map((technology) => (
                          <span
                            key={technology}
                            className="rounded border border-border bg-secondary px-2 py-1 text-xs text-muted-foreground"
                          >
                            {technology}
                          </span>
                        ))}
                      </div>
                    )}
                    <p className="mt-3">{project.description || "Details coming soon"}</p>
                    <div className="project-footer">
                      <span className="text-xs text-muted-foreground">
                        {project.category === "Manual Testing"
                          ? "Manual testing project"
                          : project.category === "Automation Testing"
                            ? "Automation project"
                            : "Professional project"}
                      </span>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="case-button"
                        onClick={() => setSelectedProject(project)}
                        aria-label={`View project: ${project.title}`}
                      >
                        View project <ArrowUpRight />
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
        <section id="education" className="portfolio-section">
          <div className="site-container">
            <SectionHeading number="07" label="Education" title="Academic foundation." />
            <div className="experience-timeline">
              {education.map((item) => (
                <article className="timeline" key={item.title}>
                  <p className="timeline-date">{item.year}</p>
                  <h3>{item.title}</h3>
                  <p className="timeline-company">{item.institution}</p>
                  <p className="timeline-company">{item.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section id="training" className="portfolio-section washed-section">
          <div className="site-container">
            <SectionHeading
              number="08"
              label="Professional development"
              title="Training & Certifications"
            />
            <div className="skills-grid">
              {training.map((item) => (
                <article className="skill-card" key={item.title}>
                  <div className="icon-tile">
                    <Code2 />
                  </div>
                  <h3>{item.title}</h3>
                  <p className="skill-subtitle">{item.provider} · Training</p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section id="achievements" className="portfolio-section">
          <div className="site-container">
            <SectionHeading
              number="09"
              label="Achievements & languages"
              title="Recognition and communication."
            />
            <div className="about-grid">
              <div className="body-copy">
                <h3 className="mb-4 text-foreground">Achievements</h3>
                {achievements.map((item) => (
                  <p key={item}>{item}</p>
                ))}
              </div>
              <div className="body-copy">
                <h3 className="mb-4 text-foreground">Languages</h3>
                {languages.map((item) => (
                  <p key={item}>{item}</p>
                ))}
              </div>
            </div>
          </div>
        </section>
        <section id="contact" className="portfolio-section">
          <div className="site-container contact-grid">
            <div>
              <div className="section-kicker">10 / Let's connect</div>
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
                  { icon: MapPin, label: "Location", value: profile.location, href: null },
                  { icon: Phone, label: "Phone", value: profile.phone, href: "tel:+8801314271941" },
                  {
                    icon: Phone,
                    label: "Secondary phone",
                    value: profile.secondaryPhone,
                    href: `tel:${profile.secondaryPhone}`,
                  },
                  {
                    icon: Mail,
                    label: "Email",
                    value: profile.email,
                    href: `mailto:${profile.email}`,
                  },
                ].map(({ icon: Icon, label, value, href }) => (
                  <div className="contact-link" key={label}>
                    <Icon />
                    <div>
                      <p>{label}</p>
                      {href ? <a href={href}>{value}</a> : <span>{value}</span>}
                    </div>
                  </div>
                ))}
                {[
                  { icon: Linkedin, label: "LinkedIn", url: profile.linkedin },
                  { icon: Github, label: "GitHub", url: profile.github },
                ].map(({ icon: Icon, label, url }) => (
                  <div className="contact-link" key={label}>
                    <Button
                      variant="link"
                      className="h-auto gap-3 whitespace-normal p-0 text-sm"
                      asChild
                    >
                      <a
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${label} profile (opens in a new tab)`}
                      >
                        <Icon /> {label} <ArrowUpRight />
                      </a>
                    </Button>
                  </div>
                ))}
              </div>
            </div>
            <form
              className="contact-form"
              onSubmit={async (event) => {
                event.preventDefault();
                if (sendingMessage) return;
                const form = event.currentTarget;
                const fields = new FormData(form);
                const parsed = contactSchema.safeParse(Object.fromEntries(fields));
                if (!parsed.success) {
                  setMessageState(parsed.error.issues[0]?.message ?? "Please check your message.");
                  return;
                }
                setSendingMessage(true);
                setMessageState("");
                try {
                  await sendContact({ data: parsed.data });
                  form.reset();
                  setMessageState("Your message has been saved. Thank you for getting in touch.");
                } catch (error) {
                  setMessageState(
                    error instanceof Error
                      ? error.message
                      : "Your message could not be saved. Please try again.",
                  );
                } finally {
                  setSendingMessage(false);
                }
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
                    maxLength={100}
                    placeholder="Your name"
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
                    maxLength={255}
                    placeholder="Your email address"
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
                  maxLength={5000}
                  placeholder="Tell me a little about what you have in mind…"
                  required
                />
              </div>
              <div className="flex items-center justify-between gap-4">
                <Button type="submit" variant="portfolio" size="lg" disabled={sendingMessage}>
                  {sendingMessage ? "Saving message…" : "Send message"} <Send />
                </Button>
                <span className="text-[10px] text-muted-foreground">
                  Let’s make quality a habit.
                </span>
              </div>
              <p className="form-note">
                Messages are saved securely. For direct email, contact hazzatun.jahan@gmail.com.
              </p>
              {messageState && (
                <div role="status" className="form-status">
                  {messageState}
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
                  {selectedProject.category} ·{" "}
                  {selectedProject.projectType || "Professional project"}
                </div>
                <DialogTitle>{selectedProject.title}</DialogTitle>
                <DialogDescription>
                  {selectedProject.projectType ||
                    selectedProject.description ||
                    "Details coming soon"}
                </DialogDescription>
              </DialogHeader>
              {selectedProject.projectType && (
                <>
                  {selectedProject.employer && (
                    <CaseSection title="Company">
                      <p>
                        {selectedProject.employer === "OnestTech"
                          ? "OnestTech (US-based company)"
                          : selectedProject.employer}
                      </p>
                    </CaseSection>
                  )}
                  <CaseSection title="Overview">
                    <p>{selectedProject.description || "Details coming soon"}</p>
                    {selectedProject.technologies && (
                      <div className="mt-3 flex flex-wrap gap-2" aria-label="Technologies">
                        {selectedProject.technologies?.map((technology) => (
                          <span
                            key={technology}
                            className="rounded border border-border bg-secondary px-2 py-1 text-xs text-muted-foreground"
                          >
                            {technology}
                          </span>
                        ))}
                      </div>
                    )}
                  </CaseSection>
                  {selectedProject.features && (
                    <CaseSection title="Key Features">
                      <ul>
                        {selectedProject.features?.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </CaseSection>
                  )}
                  {selectedProject.responsibilities && (
                    <CaseSection title="My Responsibilities">
                      <ul>
                        {selectedProject.responsibilities?.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </CaseSection>
                  )}
                  {selectedProject.objective && (
                    <CaseSection title="Project Objective">
                      <p>{selectedProject.objective}</p>
                    </CaseSection>
                  )}
                </>
              )}
              {selectedProject.employmentIndex !== undefined && (
                <>
                  <CaseSection title="Project period">
                    <p>{selectedProject.dates}</p>
                    <p>{selectedProject.employer}</p>
                  </CaseSection>
                  <CaseSection title="Responsibilities at this employer">
                    <p>
                      CV-supported responsibilities for this employment period; project-specific
                      scope and technology details are not yet provided.
                    </p>
                    <ul>
                      {experience[selectedProject.employmentIndex]?.responsibilities.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </CaseSection>
                </>
              )}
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
            <DialogTitle>CV unavailable right now</DialogTitle>
            <DialogDescription>
              Your CV PDF could not be reached at the moment. Please try the download again in a
              moment.
            </DialogDescription>
          </DialogHeader>
          <div className="flex items-center gap-3 rounded-md border border-border p-4 text-sm text-muted-foreground">
            <FileText className="size-5 text-primary" /> CV PDF could not be reached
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
