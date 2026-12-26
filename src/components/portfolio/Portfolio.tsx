import { useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  ChevronDown,
  Download,
  Github,
  Linkedin,
  Mail,
  Menu,
  Radio,
  ShieldCheck,
  Terminal,
  X,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { portfolio, type Project } from "@/data/portfolio";
import { ObservabilityGraph } from "./ObservabilityGraph";

const navigation = [
  { label: "About", id: "work" },
  { label: "Projects", id: "projects" },
  { label: "Experience", id: "experience" },
  { label: "Learning", id: "systems" },
  { label: "Skills", id: "stack" },
  { label: "Contact", id: "contact" },
];
function SectionHeading({
  kicker,
  title,
  description,
}: {
  kicker: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="section-heading">
      <div>
        <span className="section-kicker">{kicker}</span>
        <h2>{title}</h2>
      </div>
      {description && <p>{description}</p>}
    </div>
  );
}
function ResumeButton({ outline = true }: { outline?: boolean }) {
  return portfolio.resume ? (
    <Button asChild variant={outline ? "outline" : "default"}>
      <a href={portfolio.resume} download>
        <Download /> Download Resume
      </a>
    </Button>
  ) : (
    <Button variant={outline ? "outline" : "default"} disabled title="Resume awaiting upload">
      <Download /> Download Resume
    </Button>
  );
}
function SocialLinks() {
  return (
    <>
      <Button asChild variant="ghost" size="icon">
        <a
          href={portfolio.linkedin}
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn profile"
          title="LinkedIn"
        >
          <Linkedin />
        </a>
      </Button>
      {portfolio.github ? (
        <Button asChild variant="ghost" size="icon">
          <a
            href={portfolio.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile"
            title="GitHub"
          >
            <Github />
          </a>
        </Button>
      ) : (
        <Button
          variant="ghost"
          size="icon"
          disabled
          aria-label="GitHub profile awaiting URL"
          title="GitHub URL awaiting confirmation"
        >
          <Github />
        </Button>
      )}
    </>
  );
}
function PipelineDiagram() {
  return (
    <svg
      className="pipeline-diagram"
      viewBox="0 0 540 90"
      role="img"
      aria-label="Flask to Docker to Promtail to Loki to Grafana; planned logging pipeline"
    >
      <title>Logging pipeline architecture</title>
      {["Flask", "Docker", "Promtail", "Loki", "Grafana"].map((label, i) => (
        <g key={label}>
          <rect x={i * 110 + 1} y={24} width={96} height={42} rx={4} />
          <text x={i * 110 + 49} y={49} textAnchor="middle">
            {label}
          </text>
          {i < 4 && <path d={`M ${i * 110 + 99} 45 h 10 m -4 -4 l 4 4 l -4 4`} />}
        </g>
      ))}
    </svg>
  );
}
function ProjectArtwork({ project }: { project: Project }) {
  if (project.diagram === "tracechain")
    return (
      <div className="project-art tracechain-art">
        <div className="art-label">IOT / BLOCKCHAIN / LOGISTICS</div>
        <div className="tracechain-flow">
          <span>ESP32</span>
          <i>→</i>
          <span>VALIDATE</span>
          <i>→</i>
          <span>LEDGER</span>
        </div>
        <div className="tracechain-signals">
          <span><b>2–8°C</b><small>TEMP</small></span>
          <span><b>±30°</b><small>MOTION</small></span>
          <span><b>GPS</b><small>ROUTE</small></span>
        </div>
        <div className="art-caption">monitor · verify · certify</div>
      </div>
    );
  if (project.diagram === "recipes")
    return (
      <div className="project-art">
        <div className="art-label">REACT / PUBLIC API</div>
        <div className="terminal-lines">
          <span className="terminal-prompt">↗</span> ingredients<div>search → fetch → recipes</div>
        </div>
        <div className="art-caption">A frontend exploration</div>
      </div>
    );
  if (project.diagram === "pipeline")
    return (
      <div className="project-art pipeline-art">
        <div className="art-label">LOG COLLECTION / PIPELINE</div>
        <PipelineDiagram />
        <div className="art-caption">application → observability</div>
      </div>
    );
  if (project.diagram === "health")
    return (
      <div className="project-art health-art">
        <div className="art-label">ML / FLASK / REACT / MONGODB</div>
        <div className="health-assessment">
          <div className="health-question">
            <span>01</span>
            <i />
            <i />
          </div>
          <div className="health-result">
            <span className="health-ring">RISK</span>
            <div>
              <b>Assessment</b>
              <small>Resources & support</small>
            </div>
          </div>
        </div>
        <div className="art-caption">assess · understand · support</div>
      </div>
    );
  if (project.diagram === "terminal")
    return (
      <div className="project-art terminal-art">
        <div className="art-label">
          <Terminal size={13} /> LINUX / AUTOMATION
        </div>
        <div className="terminal-lines">
          <span className="terminal-prompt">$</span> monitor
          <span className="terminal-cursor">_</span>
          <div>
            <Radio size={12} /> listening for errors
          </div>
        </div>
        <div className="art-caption">detect · notify · respond</div>
      </div>
    );
  return (
    <div className="project-art issue-art">
      <div className="art-label">GITHUB / ISSUE TRACKING</div>
      <div className="issue-visual">
        <span className="issue-dot" />
        <div>
          <span className="visual-line long" />
          <span className="visual-line short" />
        </div>
        <span className="issue-label">classify</span>
      </div>
      <div className="issue-visual secondary-issue">
        <span className="issue-dot" />
        <div>
          <span className="visual-line long" />
          <span className="visual-line short" />
        </div>
        <Check size={14} />
      </div>
      <div className="art-caption">organize · classify · track</div>
    </div>
  );
}
function ProjectDialog({ project, close }: { project: Project | null; close: () => void }) {
  return (
    <Dialog
      open={project !== null}
      onOpenChange={(open) => {
        if (!open) close();
      }}
    >
      <DialogContent className="project-dialog">
        {project && (
          <>
            <span className={`status ${project.status === "In progress" ? "in-progress" : ""}`}>
              <i />
              {project.status}
            </span>
            <DialogTitle>{project.title}</DialogTitle>
            <DialogDescription>{project.context}</DialogDescription>
            <div className="detail-block">
              <h3>Problem</h3>
              <p>{project.problem}</p>
            </div>
            <div className="detail-block">
              <h3>Architecture overview</h3>
              <p>{project.architecture}</p>
              {project.diagram === "pipeline" && <PipelineDiagram />}
              {"images" in project && project.images && (
                <div className="tracechain-gallery">
                  <h3>{"galleryTitle" in project ? project.galleryTitle : "Project workflow"}</h3>
                  {project.images.map((image) => (
                    <figure key={image.src}>
                      <img src={image.src} alt={image.alt} loading="lazy" />
                      <figcaption>{image.caption}</figcaption>
                    </figure>
                  ))}
                </div>
              )}
            </div>
            <div className="detail-block">
              <h3>Key technical challenges</h3>
              <p>{project.challenges}</p>
            </div>
            <div className="detail-block">
              <h3>Trade-offs</h3>
              <p>{project.tradeoffs}</p>
            </div>
            <div className="tags">
              {project.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
            {project.github ? (
              <Button asChild variant="outline">
                <a href={project.github} target="_blank" rel="noreferrer">
                  <Github /> View repository <ArrowUpRight />
                </a>
              </Button>
            ) : (
              <p className="repo-pending">
                <Github size={15} /> TODO: Add the project’s GitHub repository URL.
              </p>
            )}
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [project, setProject] = useState<Project | null>(null);
  const [note, setNote] = useState<string | null>(null);
  const reducedMotion = useReducedMotion();
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <div className="container header-inner">
          <a href="#main" className="wordmark" aria-label="Vaishnavi Lande home">
            <span className="brand-symbol">
              VL
            </span>
            <span>Vaishnavi Lande</span>
          </a>
          <nav className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="Main navigation">
            {navigation.map((item) => (
              <a key={item.id} href={`#${item.id}`} onClick={() => setMenuOpen(false)}>
                {item.label}
              </a>
            ))}
          </nav>
          <div className="header-right">
            <a className="header-connect" href="#contact">
              Let’s connect <ArrowUpRight size={14} />
            </a>
            <Button
              className="mobile-menu"
              variant="ghost"
              size="icon"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X /> : <Menu />}
            </Button>
          </div>
        </div>
      </header>
      <main id="main">
        <section className="hero">
          <div className="container hero-inner">
            <ObservabilityGraph />
            <motion.div
              className="hero-content"
              initial={reducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <div className="eyebrow">
                <span className="live-dot" /> SITE RELIABILITY ENGINEER · MUMBAI, INDIA
              </div>
              <h1 className="hero-heading">
                {portfolio.name}
              </h1>
              <p className="hero-title">{portfolio.title}</p>
              <p className="hero-subtitle">{portfolio.subtitle}</p>
              <div className="hero-tools">
                {portfolio.tools.map((tool, i) => (
                  <span key={tool}>
                    {i > 0 && <i> / </i>}
                    {tool}
                  </span>
                ))}
              </div>
              <p className="current-role">
                <span className="live-dot" />
                {portfolio.current}
              </p>
              <div className="hero-actions">
                <Button asChild>
                  <a href="#projects">
                    View Projects <ArrowUpRight />
                  </a>
                </Button>
                <ResumeButton />
                <div className="social-links">
                  <SocialLinks />
                </div>
              </div>
            </motion.div>
            <a href="#work" className="scroll-link">
              <ArrowDown size={14} /> A little further down
            </a>
            <span className="hero-location">
              BASED IN MUMBAI, INDIA <span className="location-dot">↗</span>
            </span>
          </div>
        </section>
        <section id="work" className="section work-section profile-section">
          <div className="container">
            <SectionHeading kicker="PROFILE" title="About Me" description={portfolio.subtitle} />
            <div className="profile-overview">
              <p className="profile-summary">{portfolio.summary}</p>
              <div className="profile-facts">
                <div>
                  <span>CURRENT ROLE</span>
                  <strong>{portfolio.title}</strong>
                  <small>{portfolio.current}</small>
                </div>
                <div>
                  <span>EDUCATION</span>
                  <strong>{portfolio.education.degree}</strong>
                  <small>{portfolio.education.school}</small>
                </div>
              </div>
            </div>
            <div className="focus-heading">
              <span className="section-kicker">AREAS OF FOCUS</span>
              <h3>What I Work On</h3>
            </div>
            <div className="work-grid">
              {portfolio.work.map((item, i) => {
                const Icon = [ShieldCheck, Radio, Terminal][i] ?? Terminal;
                return (
                  <article className="work-card" key={item.title}>
                    <Icon size={23} strokeWidth={1.5} />
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
        <section id="projects" className="section">
          <div className="container">
            <SectionHeading
              kicker="SELECTED WORK"
              title="Selected Projects"
              description="Practical problems. Thoughtful implementations."
            />
            <div className="project-grid">
              {portfolio.projects.map((item) => (
                <article className="project-card" key={item.id}>
                  <ProjectArtwork project={item} />
                  <div className="project-card-content">
                    <div className="project-meta">
                      <span
                        className={`status ${item.status === "In progress" ? "in-progress" : ""}`}
                      >
                        <i />
                        {item.status}
                      </span>
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.problem}</p>
                    <div className="tags">
                      {item.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                    <Button
                      variant="link"
                      className="project-link"
                      onClick={() => setProject(item)}
                    >
                      Explore project <ArrowUpRight />
                    </Button>
                  </div>
                </article>
              ))}
            </div>
            <div className="section-footnote">
              <span className="live-dot" /> Built to learn. Documented honestly. Always improving.
            </div>
          </div>
        </section>
        <section id="experience" className="section section-alternate">
          <div className="container">
            <SectionHeading kicker="CAREER" title="Experience & Credentials" />
            <div className="experience-layout">
              <div className="timeline">
                {portfolio.experience.map((item) => (
                  <article
                    className={`timeline-item ${item.current ? "is-current" : ""}`}
                    key={item.company}
                  >
                    <span className="timeline-dot" />
                    <div className="experience-top">
                      <h3>{item.company}</h3>
                      <span className="mono">{item.date}</span>
                    </div>
                    <p className="experience-role">
                      {item.role}
                      {item.location && <span> · {item.location}</span>}
                    </p>
                    <p className="experience-description">{item.description}</p>
                  </article>
                ))}
              </div>
              <aside className="credentials">
                <div className="credential-group education-group">
                  <h3 className="eyebrow">EDUCATION</h3>
                  <article className="education-entry">
                    <span className="education-level">UNDERGRADUATE</span>
                    <h4>{portfolio.education.degree}</h4>
                    <p>{portfolio.education.school}</p>
                    <span className="mono">
                      {portfolio.education.date} · {portfolio.education.detail}
                    </span>
                    <p className="coursework">{portfolio.education.coursework}</p>
                  </article>
                  <article className="education-entry">
                    <span className="education-level">HIGHER SECONDARY</span>
                    <h4>{portfolio.higherSecondary.degree}</h4>
                    <p>{portfolio.higherSecondary.school}</p>
                    <span className="education-score">{portfolio.higherSecondary.score}</span>
                    <p className="coursework">{portfolio.higherSecondary.coursework}</p>
                  </article>
                </div>
                <div className="credential-group">
                  <h3 className="eyebrow">LEADERSHIP & ADDITIONAL</h3>
                  <p>{portfolio.leadership}</p>
                  <p>English · Hindi · Marathi</p>
                </div>
              </aside>
            </div>
            <div className="certification-heading">
              <h3>Licenses & Certifications</h3>
              <span className="mono">{portfolio.certifications.length} CREDENTIALS</span>
            </div>
            <div className="certification-columns">
              {portfolio.certifications.map((certification) => (
                <article className="certification-row" key={certification.title}>
                  <div className="certification-row-main">
                    <div className="certification-row-meta">
                      <span className="certification-issuer">{certification.issuer}</span>
                      <span className="mono">{certification.date}</span>
                    </div>
                    <h4>{certification.title}</h4>
                    {"credentialId" in certification && certification.credentialId && (
                      <p className="credential-id">
                        Credential ID {certification.credentialId}
                      </p>
                    )}
                  </div>
                  {certification.credentialUrl && (
                    <a
                      className="credential-link"
                      href={certification.credentialUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`View ${certification.title} credential`}
                    >
                      <ArrowUpRight size={16} />
                    </a>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>
        <section id="stack" className="section section-alternate">
          <div className="container">
            <SectionHeading
              kicker="TOOLS AND METHODS"
              title="My Tech Stack"
              description="Tools I work with. Areas I’m growing into."
            />
            <div className="stack-legend">
              <span>
                <i className="working-marker" /> Working
              </span>
              <span>
                <i className="exploring-marker" /> Exploring
              </span>
            </div>
            <div className="stack-list">
              {portfolio.stack.map((layer) => (
                <article className="stack-row" key={layer.layer}>
                  <h3 className="stack-row-title">{layer.layer}</h3>
                  <div className="stack-row-skills">
                    {layer.working.length > 0 && (
                      <div className="stack-level">
                        <span className="stack-level-label mono">WORKING</span>
                        <div className="stack-tools">
                          {layer.working.map((tool) => (
                            <span className="stack-tool" key={tool}>{tool}</span>
                          ))}
                        </div>
                      </div>
                    )}
                    {layer.exploring.length > 0 && (
                      <div className="stack-level stack-level-exploring">
                        <span className="stack-level-label mono">EXPLORING</span>
                        <div className="stack-tools">
                          {layer.exploring.map((tool) => (
                            <span className="stack-tool exploring-tool" key={tool}>{tool}</span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section id="systems" className="section">
          <div className="container">
            <SectionHeading
              kicker="LEARNING JOURNAL"
              title="Learning Through Systems"
              description="Notes from practice, curiosity and continuous learning."
            />
            <div className="notes-list">
              {portfolio.notes.map((item) => (
                <article
                  className={`system-note ${note === item.id ? "note-open" : ""}`}
                  key={item.id}
                >
                  <Button
                    variant="ghost"
                    className="note-toggle"
                    onClick={() => setNote(note === item.id ? null : item.id)}
                    aria-expanded={note === item.id}
                    aria-controls={`note-${item.id}`}
                  >
                    <span className="note-heading">
                      <span>{item.title}</span>
                      <small>{item.summary}</small>
                    </span>
                    <ChevronDown />
                  </Button>
                  <div id={`note-${item.id}`} hidden={note !== item.id} className="note-body">
                    {item.text.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                    <pre>
                      <code>{item.snippet}</code>
                    </pre>
                    <p className="exploring-line">
                      <span className="live-dot" /> Still exploring: {item.exploring}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section id="contact" className="section contact-section">
          <div className="container">
            <span className="eyebrow contact-kicker">GET IN TOUCH</span>
            <div className="contact-layout">
              <div>
                <h2>
                  Good systems start with
                  <br />
                  good conversations<span className="text-primary">.</span>
                </h2>
                <p>Let’s talk reliability, observability or what comes next.</p>
                {portfolio.email ? (
                  <a className="email-link" href={`mailto:${portfolio.email}`}>
                    {portfolio.email}
                    <ArrowUpRight size={20} />
                  </a>
                ) : (
                  <Button asChild variant="link" className="contact-link">
                    <a href={portfolio.linkedin} target="_blank" rel="noreferrer">
                      Connect on LinkedIn <ArrowUpRight />
                    </a>
                  </Button>
                )}
              </div>
              <div className="contact-actions">
                {portfolio.phone && (
                  <a className="phone-link" href={`tel:${portfolio.phone.replace(/[^+0-9]/g, "")}`}>
                    {portfolio.phone}
                  </a>
                )}
                <ResumeButton />
                <div className="contact-social">
                  <SocialLinks />
                  {portfolio.email && (
                    <Button asChild variant="ghost" size="icon">
                      <a href={`mailto:${portfolio.email}`} aria-label="Send email" title="Email">
                        <Mail />
                      </a>
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="container footer-inner">
          <span>© 2026 Vaishnavi Lande</span>
          <a href="#main">
            Back to top <ArrowUpRight size={13} />
          </a>
        </div>
      </footer>
      <ProjectDialog project={project} close={() => setProject(null)} />
    </>
  );
}
