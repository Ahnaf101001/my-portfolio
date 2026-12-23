import { useEffect, useRef, useState } from "react";
import {
  CERTIFICATIONS, EDUCATION, EXPERIENCE, LEADERSHIP, METRICS, NAV_LINKS, PROFILE, PROJECTS, PROJECT_FILTERS, SKILLS,
} from "./data";

const external = { target: "_blank", rel: "noreferrer" };

// ─── HOOKS ───────────────────────────────────────────────────────────────────

function useActiveSection() {
  const [active, setActive] = useState("");
  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); }),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    document.querySelectorAll("section[id]").forEach(s => obs.observe(s));
    return () => obs.disconnect();
  }, []);
  return active;
}

// ─── SMALL COMPONENTS ────────────────────────────────────────────────────────

function Reveal({ children }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    // The huge top margin counts anything already scrolled past as seen, so a fast jump never leaves a block hidden.
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setShown(true); }, { rootMargin: "100000px 0px 0px 0px", threshold: 0.05 });
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return <div ref={ref} className={shown ? "reveal shown" : "reveal"}>{children}</div>;
}

function Rich({ text }) {
  return text.split("**").map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part));
}

function Points({ items }) {
  return <ul className="points">{items.map(t => <li key={t}><Rich text={t} /></li>)}</ul>;
}

function Tags({ items }) {
  return <ul className="tags">{items.map(t => <li key={t}>{t}</li>)}</ul>;
}

function SectionHeader({ sub, title }) {
  return (
    <header className="section-header">
      <p>{sub}</p>
      <h2>{title}</h2>
    </header>
  );
}

function CopyEmail() {
  const [status, setStatus] = useState("");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setStatus("Email copied");
    } catch {
      setStatus(PROFILE.email); // clipboard blocked: show the address so it can be copied by hand
    }
    setTimeout(() => setStatus(""), 2500);
  };
  return (
    <button type="button" className="btn" onClick={copy}>
      <span aria-live="polite">{status || "Copy Email"}</span>
    </button>
  );
}

function TimelineItem({ item }) {
  return (
    <li className="timeline-item" style={{ "--accent": item.color }}>
      <Reveal>
        <div className="card">
          <div className="card-head">
            <h4>{item.role}</h4>
            <span className="date">{item.date}</span>
          </div>
          <p className="org"><strong>{item.org}</strong> · {item.place}</p>
          <Points items={item.points} />
          <Tags items={item.tech} />
        </div>
      </Reveal>
    </li>
  );
}

function ProjectLinks({ project }) {
  return (
    <>
      {project.liveLink && <a className="btn-small btn-fill" href={project.liveLink} {...external}>Live App ↗</a>}
      <a className="btn-small" href={project.ghLink} {...external}>Source Code ↗</a>
    </>
  );
}

function ProjectCard({ project, rank, onOpen }) {
  return (
    <article className="card project" style={{ "--accent": project.color }}>
      <a className="banner" href={project.liveLink ?? project.ghLink} {...external}>
        <img src={project.banner} alt={`${project.title}: ${project.sub}`} width="1200" height="627" loading="lazy" decoding="async" />
      </a>
      <div className="project-body">
        <p className="rank">#{rank} · {project.rank}</p>
        <div className="card-head">
          <h3>{project.title}</h3>
          <span className="date">{project.date}</span>
        </div>
        <p className="project-sub">{project.sub}</p>
        <p className="cats">{project.cats.join(" · ")}</p>
        <p className="project-desc">{project.desc}</p>
        <Tags items={project.tech} />
        <div className="project-actions">
          <button type="button" onClick={() => onOpen(project)} aria-label={`Engineering highlights: ${project.title}`}>
            Engineering Highlights
          </button>
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  );
}

// Native <dialog> gives focus trapping, Esc to close and a backdrop for free.
function ProjectDialog({ project, onClose }) {
  const ref = useRef(null);
  useEffect(() => { if (!ref.current.open) ref.current.showModal(); }, []);
  return (
    <dialog
      ref={ref}
      className="dialog"
      style={{ "--accent": project.color }}
      aria-labelledby="dialog-title"
      onClose={onClose}
      onClick={e => { if (e.target === ref.current) ref.current.close(); }}
    >
      <div className="dialog-body">
        <button type="button" className="dialog-close" aria-label="Close" onClick={() => ref.current.close()}>✕</button>
        <p className="project-sub">Engineering Highlights</p>
        <h3 id="dialog-title">{project.title}</h3>
        <Points items={project.highlights} />
        <Tags items={project.tech} />
        <div className="project-actions"><ProjectLinks project={project} /></div>
      </div>
    </dialog>
  );
}

function CredentialGrid({ title, items }) {
  return (
    <>
      <h3 className="group-title">{title}</h3>
      <div className="credentials">
        {items.map(c => (
          <div key={c.title} className="card credential" style={{ "--accent": c.color }}>
            <span className="icon" aria-hidden="true">{c.icon}</span>
            <div>
              <h4>{c.title}</h4>
              <p className="org"><strong>{c.org}</strong></p>
              {c.note && <p className="note">{c.note}</p>}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

// ─── NAV ─────────────────────────────────────────────────────────────────────

function Nav() {
  const active = useActiveSection();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = e => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const links = NAV_LINKS.map(l => {
    const id = l.toLowerCase();
    return (
      <a key={l} href={`#${id}`} aria-current={active === id ? "location" : undefined} onClick={() => setOpen(false)}>{l}</a>
    );
  });

  return (
    <>
      <nav className="nav" aria-label="Main">
        <a className="logo" href="#hero" onClick={() => setOpen(false)}><span aria-hidden="true">AK</span>Ahnaf Khan Sadaf</a>
        <div className="nav-links">{links}</div>
        <button
          type="button" className="menu-btn" aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open} onClick={() => setOpen(o => !o)}
        >{open ? "✕" : "☰"}</button>
      </nav>
      {open && (
        <div className="drawer-backdrop" onClick={() => setOpen(false)}>
          <div className="drawer">{links}</div>
        </div>
      )}
    </>
  );
}

// ─── PAGE ────────────────────────────────────────────────────────────────────

export default function Portfolio() {
  const [filter, setFilter] = useState("All");
  const [openProject, setOpenProject] = useState(null);
  const visible = PROJECTS.filter(p => filter === "All" || p.cats.includes(filter));

  return (
    <>
      <Nav />
      <main>
        <section id="hero" className="hero">
          <div className="wrap hero-inner">
            <div className="hero-text">
              <p className="badge"><i aria-hidden="true" />{PROFILE.badge}</p>
              <p className="hero-name">{PROFILE.name}</p>
              <h1>Full-stack developer building <em>production SaaS</em> and <em>local-first AI</em></h1>
              <p className="pitch">
                I ship full-stack <strong>TypeScript, Next.js, and Node.js</strong> features for multi-tenant SaaS in production at Desh-IT BD.
                On my own time I built <strong>S.A.M.M.I. (Sophisticated Adaptive Multimodal Machine Intelligence)</strong>, a local-first voice AI assistant with 49 tools that runs on a 4 GB GPU, and my CNN research
                reached <strong>99.14% accuracy</strong>.
              </p>
              <div className="actions">
                <a className="btn btn-solid" href="#projects">Explore Featured Projects</a>
                <a className="btn btn-accent" href={PROFILE.cv} download>Download Resume / CV</a>
                <CopyEmail />
              </div>
              <div className="hero-links">
                <a href={PROFILE.github} {...external}>GitHub ↗</a>
                <a href={PROFILE.linkedin} {...external}>LinkedIn ↗</a>
                <a href={PROFILE.resume} download>One-page résumé ↓</a>
              </div>
            </div>
            <img className="photo" src={PROFILE.photo} alt={PROFILE.name} width="958" height="960" fetchPriority="high" />
          </div>
          <div className="wrap metrics">
            {METRICS.map(m => (
              <div key={m.value} className="card metric" style={{ "--accent": m.color }}>
                <p className="metric-value">{m.value}</p>
                <p className="metric-label">{m.label}</p>
                <p className="metric-detail">{m.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="about" className="band">
          <div className="wrap">
            <SectionHeader sub="Who I am" title="About Me" />
            <Reveal>
              <div className="about">
                <div>
                  <p>
                    Full-stack developer and CSE graduate from <strong>Bangladesh Army University of Science and Technology (BAUST)</strong>,
                    currently a Software Developer Intern at <strong>Desh-IT BD</strong>, where I build features for production, multi-tenant SaaS products.
                  </p>
                  <p>
                    I work across the whole stack: third-party API integrations, event-driven workflow automation, secure role-based backends,
                    payment integration, containerised environments, and requirements engineering.
                  </p>
                  <p>
                    Outside work I build local-LLM tools on Ollama. I am also an ICPC Asia Dhaka Regional participant, a bdapps National Hackathon
                    regional finalist, and former Development Head of the BAUST Computer Club.
                  </p>
                </div>
                <dl className="facts">
                  <div><dt>Location</dt><dd>{PROFILE.location}</dd></div>
                  <div><dt>Open to</dt><dd>Remote, hybrid, freelance, and on-site roles</dd></div>
                  <div><dt>Degree</dt><dd>B.Sc. CSE, BAUST</dd></div>
                  <div><dt>Email</dt><dd><a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a></dd></div>
                  <div><dt>Phone</dt><dd><a href={PROFILE.phoneHref}>{PROFILE.phone}</a></dd></div>
                </dl>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="experience">
          <div className="wrap">
            <SectionHeader sub="Where I've worked and studied" title="Experience & Education" />
            <h3 className="group-title">Experience</h3>
            <ol className="timeline">{EXPERIENCE.map(e => <TimelineItem key={e.org} item={e} />)}</ol>
            <h3 className="group-title">Education</h3>
            <ol className="timeline"><TimelineItem item={EDUCATION} /></ol>
          </div>
        </section>

        <section id="projects" className="band">
          <div className="wrap">
            <SectionHeader sub="What I've built, ranked by engineering depth" title="Featured Projects" />
            <div className="filters" role="group" aria-label="Filter projects by category">
              {PROJECT_FILTERS.map(f => (
                <button type="button" key={f} aria-pressed={filter === f} onClick={() => setFilter(f)}>{f}</button>
              ))}
            </div>
            <div className="projects">
              {visible.map(p => <Reveal key={p.title}><ProjectCard project={p} rank={PROJECTS.indexOf(p) + 1} onOpen={setOpenProject} /></Reveal>)}
            </div>
          </div>
        </section>

        <section id="skills">
          <div className="wrap">
            <SectionHeader sub="What I work with" title="Technical Skills" />
            <div className="skills">
              {SKILLS.map(s => (
                <Reveal key={s.cat}>
                  <div className="card" style={{ "--accent": s.color }}>
                    <h3 className="skill-title">{s.cat}</h3>
                    <Tags items={s.items} />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="achievements" className="band">
          <div className="wrap">
            <SectionHeader sub="Beyond the code" title="Leadership & Certifications" />
            <Reveal>
              <CredentialGrid title="Leadership" items={LEADERSHIP} />
              <CredentialGrid title="Certifications & Competitions" items={CERTIFICATIONS} />
            </Reveal>
          </div>
        </section>

        <section id="contact" className="contact">
          <div className="wrap">
            <SectionHeader sub="Let's talk" title="Contact" />
            <p className="pitch">
              I'm open to full-stack, AI automation, and software engineering roles, whether remote, hybrid, freelance, or on-site.
              Email is the fastest way to reach me.
            </p>
            <div className="actions">
              <a className="btn btn-solid" href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
              <a className="btn" href={PROFILE.phoneHref}>{PROFILE.phone}</a>
              <a className="btn" href={PROFILE.linkedin} {...external}>LinkedIn ↗</a>
              <a className="btn" href={PROFILE.github} {...external}>GitHub ↗</a>
            </div>
          </div>
        </section>
      </main>
      <footer>Designed & built by <strong>{PROFILE.name}</strong> · {new Date().getFullYear()}</footer>
      {openProject && <ProjectDialog project={openProject} onClose={() => setOpenProject(null)} />}
    </>
  );
}
