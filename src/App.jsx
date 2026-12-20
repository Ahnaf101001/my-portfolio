import { useState, useEffect, useRef } from "react";
import {
  ACHIEVEMENTS, EDUCATION, EXPERIENCE, NAV_LINKS, PROFILE, PROJECTS, SKILLS, STATS, TYPED_TITLES,
} from "./data";

// ─── HOOKS ───────────────────────────────────────────────────────────────────

function useInView(threshold = 0.12) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setInView(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}

// ─── COMPONENTS ──────────────────────────────────────────────────────────────

function Reveal({ children, delay = 0, from = "bottom" }) {
  const [ref, inView] = useInView();
  const transforms = {
    bottom: "translateY(50px)",
    left:   "translateX(-40px)",
    right:  "translateX(40px)",
  };
  return (
    <div
      ref={ref}
      style={{
        height: "100%",
        opacity: inView ? 1 : 0,
        transform: inView ? "none" : transforms[from],
        transition: `opacity .75s ease ${delay}s, transform .75s ease ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

function Tags({ items, color }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
      {items.map(t => (
        <span key={t} style={{
          padding: "4px 11px", background: color + "14", border: "1px solid " + color + "40",
          color, fontSize: 11.5, lineHeight: 1.5, borderRadius: 14, fontWeight: 600,
        }}>{t}</span>
      ))}
    </div>
  );
}

function Points({ items }) {
  return (
    <ul style={{ paddingLeft: 18, color: "#94a3b8", fontSize: 14.5, lineHeight: 1.75 }}>
      {items.map(t => <li key={t} style={{ marginBottom: 6 }}>{t}</li>)}
    </ul>
  );
}

function SectionHeader({ num, sub, title }) {
  return (
    <Reveal>
      <p style={{ color: "#64ffda", fontSize: 12, fontFamily: "monospace", letterSpacing: "0.15em", marginBottom: 6 }}>
        {num}. {sub}
      </p>
      <h2 style={{ fontSize: "clamp(28px,4vw,46px)", fontWeight: 900, color: "#e2e8f0", marginBottom: 14, letterSpacing: "-0.5px" }}>
        {title}
      </h2>
      <div style={{ width: 52, height: 3, background: "linear-gradient(90deg,#64ffda,#3b82f6)", borderRadius: 2, marginBottom: 56 }} />
    </Reveal>
  );
}

// ─── MAIN ────────────────────────────────────────────────────────────────────

export default function Portfolio() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [typed, setTyped] = useState("");
  const [tIdx, setTIdx] = useState(0);
  const [cIdx, setCIdx] = useState(0);
  const [del, setDel] = useState(false);
  
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  useEffect(() => {
    const cur = TYPED_TITLES[tIdx];
    const t = setTimeout(() => {
      if (!del) {
        if (cIdx < cur.length) { setTyped(cur.slice(0, cIdx + 1)); setCIdx(c => c + 1); }
        else setTimeout(() => setDel(true), 1900);
      } else {
        if (cIdx > 0) { setTyped(cur.slice(0, cIdx - 1)); setCIdx(c => c - 1); }
        else { setDel(false); setTIdx(i => (i + 1) % TYPED_TITLES.length); }
      }
    }, del ? 55 : 85);
    return () => clearTimeout(t);
  }, [cIdx, del, tIdx]);

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <div style={{ fontFamily: "'Sora','Outfit',sans-serif", background: "#020b18", color: "#ccd6f6", minHeight: "100vh", overflowX: "hidden" }}>

      {/* ── GLOBAL CSS ── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700;800;900&family=Outfit:wght@400;500;600;700&display=swap');
        *{margin:0;padding:0;box-sizing:border-box}
        html{scroll-behavior:smooth}
        body{background:#020b18}
        @keyframes blink{0%,100%{opacity:1}50%{opacity:0}}
        @keyframes float{0%,100%{transform:translateY(0) rotate(-1deg)}50%{transform:translateY(-14px) rotate(1deg)}}
        @keyframes fadeUp{from{opacity:0;transform:translateY(32px)}to{opacity:1;transform:none}}
        @keyframes pulse{0%,100%{opacity:.6;transform:scale(1)}50%{opacity:1;transform:scale(1.05)}}
        .hero-anim{animation:fadeUp .9s ease both}
        .hero-anim-2{animation:fadeUp .9s ease .25s both}
        .hero-photo-wrap{animation:fadeUp .9s ease .4s both}
        .photo-inner{animation:float 7s ease-in-out 1.3s infinite}
        .nav-link:hover{color:#64ffda !important}
        .btn-outline:hover{background:rgba(100,255,218,.1) !important; transform:translateY(-2px)}
        .btn-solid:hover{background:#4dffd6 !important; transform:translateY(-2px)}
        .proj-card{transition:transform .3s,box-shadow .35s,border-color .3s}
        .proj-card:hover{transform:translateY(-8px) !important;border-color:rgba(100,255,218,.18) !important;box-shadow:0 24px 64px rgba(0,0,0,.55) !important}
        .cert-card{transition:transform .25s,box-shadow .25s}
        .cert-card:hover{transform:translateY(-4px) !important;box-shadow:0 12px 32px rgba(0,0,0,.35) !important}
        .contact-link{transition:transform .2s,box-shadow .2s,background .2s}
        .contact-link:hover{transform:translateY(-3px);box-shadow:0 8px 28px rgba(0,0,0,.4)}
        ::-webkit-scrollbar{width:5px}
        ::-webkit-scrollbar-track{background:#020b18}
        ::-webkit-scrollbar-thumb{background:#193a5e;border-radius:4px}

        /* ── GRADIENT TEXT FIX ── */
        .gradient-name {
          background: linear-gradient(135deg, #ccd6f6 20%, #64ffda 100%);
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          display: inline-block;
        }

        /* ── NAV ── */
        .menu-btn { display: none; }
        .desktop-links { display: flex; }

        /* ── HERO LAYOUT ── */
        .hero-inner {
          display: flex;
          flex-direction: row;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          padding: 100px 80px 60px;
          max-width: 1200px;
          margin: 0 auto;
          gap: 48px;
        }
        .hero-text { flex: 1; max-width: 560px; }
        .hero-photo-wrap { flex-shrink: 0; margin-left: 0; }

        /* ── SECTION PADDING ── */
        .section-pad { padding: 110px 80px; }

        /* ── GRIDS ── */
        .skills-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
        .about-grid { display: grid; grid-template-columns: 1.15fr 1fr; gap: 64px; align-items: start; }
        .proj-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 28px; }
        .proj-banner { display: block; aspect-ratio: 1200 / 627; overflow: hidden; background: #0a1628; }
        .proj-banner img { display: block; width: 100%; height: 100%; object-fit: cover; }
        .info-card { background: rgba(10,22,42,.85); border: 1px solid rgba(255,255,255,.06); border-radius: 14px; padding: 30px; }
        .card-head { display: flex; justify-content: space-between; gap: 6px 20px; flex-wrap: wrap; }

        /* ── TABLET (≤ 1024px) ── */
        @media (max-width: 1024px) {
          .hero-inner { padding: 100px 48px 60px; gap: 32px; }
          .section-pad { padding: 80px 48px; }
          .desktop-links { display: none !important; }
          .menu-btn { display: block !important; }
        }

        /* ── MOBILE (≤ 768px) ── */
        @media (max-width: 768px) {
          .hero-inner {
            flex-direction: column !important;
            padding: 88px 24px 56px !important;
            text-align: center;
            gap: 40px;
          }
          .hero-text { max-width: 100%; }
          .hero-btns { justify-content: center !important; }
          .hero-photo-wrap {
            order: -1;        /* photo ABOVE text on mobile */
            margin: 0 auto;
            width: 100%;
            display: flex;
            justify-content: center;
          }
          .hero-photo-wrap .photo-inner img,
          .hero-photo-wrap .photo-inner > div[style] {
            width: 220px !important;
            height: 260px !important;
          }

          .section-pad { padding: 64px 20px !important; }
          .skills-grid { grid-template-columns: 1fr !important; }
          .about-grid { grid-template-columns: 1fr !important; gap: 36px !important; }
          .proj-grid { grid-template-columns: 1fr !important; }
        }

        /* ── SMALL MOBILE (≤ 480px) ── */
        @media (max-width: 480px) {
          .hero-inner { padding: 80px 16px 48px !important; }
          .section-pad { padding: 56px 16px !important; }
          .info-card { padding: 22px 18px; }
          .contact-links-wrap { flex-direction: column !important; align-items: stretch !important; }
          .contact-links-wrap a { justify-content: center; }
        }
      `}</style>

      {/* ── NAV ── */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 200,
        height: 64,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "0 48px",
        background: scrolled ? "rgba(2,11,24,.94)" : "transparent",
        backdropFilter: scrolled ? "blur(18px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(100,255,218,.08)" : "none",
        transition: "all .35s",
      }}>
        <div
          onClick={() => scrollTo("about")}
          style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: 10 }}
        >
          <div style={{
            width: 34, height: 34, borderRadius: 8,
            background: "linear-gradient(135deg,#64ffda,#3b82f6)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontWeight: 900, fontSize: 14, color: "#020b18",
          }}>AK</div>
          <span style={{ color: "#e2e8f0", fontWeight: 800, fontSize: 16, letterSpacing: "-0.5px" }}>
            Ahnaf<span style={{ color: "#64ffda" }}>.</span>
          </span>
        </div>

        <ul className="desktop-links" style={{ gap: 26, listStyle: "none" }}>
          {NAV_LINKS.map((l, i) => (
            <li key={l}>
              <span
                className="nav-link"
                onClick={() => scrollTo(l)}
                style={{
                  color: "#8892b0", fontSize: 12.5, fontWeight: 600, cursor: "pointer",
                  letterSpacing: "0.08em", textTransform: "uppercase",
                  transition: "color .2s",
                }}
              >
                <span style={{ color: "#64ffda", fontFamily: "monospace", marginRight: 4 }}>0{i + 1}.</span>{l}
              </span>
            </li>
          ))}
        </ul>

        <button
          className="menu-btn"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(o => !o)}
          style={{ background: "none", border: "none", color: "#64ffda", fontSize: 22, cursor: "pointer" }}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{
          position: "fixed", top: 64, right: 0, width: 240,
          background: "#0a1929", border: "1px solid rgba(100,255,218,.12)",
          zIndex: 199, padding: "24px 0", borderRadius: "0 0 0 12px",
          boxShadow: "0 16px 40px rgba(0,0,0,.6)",
        }}>
          {NAV_LINKS.map(l => (
            <div
              key={l}
              onClick={() => scrollTo(l)}
              style={{ padding: "14px 28px", color: "#ccd6f6", fontSize: 14, fontWeight: 600, cursor: "pointer" }}
            >
              {l}
            </div>
          ))}
        </div>
      )}

      {/* ── HERO ── */}
      <section
        id="hero"
        style={{ minHeight: "100vh", display: "flex", alignItems: "center", position: "relative", overflow: "hidden" }}
      >
        {/* grid bg */}
        <div style={{
          position: "absolute", inset: 0, zIndex: 0,
          backgroundImage: "linear-gradient(rgba(100,255,218,.025) 1px,transparent 1px),linear-gradient(90deg,rgba(100,255,218,.025) 1px,transparent 1px)",
          backgroundSize: "64px 64px",
        }} />
        {/* ambient glow */}
        <div style={{
          position: "absolute", width: 600, height: 600, borderRadius: "50%",
          background: "radial-gradient(circle,rgba(59,130,246,.12) 0%,transparent 70%)",
          top: "5%", right: "-5%", filter: "blur(60px)", zIndex: 0, animation: "pulse 6s ease-in-out infinite",
        }} />
        <div style={{
          position: "absolute", width: 400, height: 400, borderRadius: "50%",
          background: "radial-gradient(circle,rgba(100,255,218,.07) 0%,transparent 70%)",
          bottom: "10%", left: "-5%", filter: "blur(60px)", zIndex: 0,
        }} />

        <div className="hero-inner" style={{ zIndex: 2 }}>
          {/* Text */}
          <div className="hero-text">
            <div className="hero-anim">
              <p style={{ color: "#64ffda", fontFamily: "monospace", fontSize: 14, letterSpacing: "0.1em", marginBottom: 18 }}>
                &gt; Hello, World!
              </p>
            </div>
            <div className="hero-anim">
              <h1 style={{ fontSize: "clamp(38px,6vw,72px)", fontWeight: 900, color: "#e2e8f0", lineHeight: 1.05, marginBottom: 6, letterSpacing: "-1.5px" }}>
                Ahnaf Khan<br />
                {/* FIX: use a class + display:inline-block so gradient renders correctly */}
                <span className="gradient-name">Sadaf</span>
              </h1>
            </div>
            <div className="hero-anim-2">
              <p style={{ fontSize: "clamp(16px,2.5vw,28px)", color: "#64748b", fontWeight: 600, marginBottom: 28, minHeight: 36 }}>
                <span style={{ color: "#64ffda", fontFamily: "monospace" }}>&gt; </span>
                {typed}
                <span style={{ color: "#64ffda", animation: "blink 1s infinite", display: "inline-block" }}>▋</span>
              </p>
              <p style={{ color: "#8892b0", fontSize: 15.5, lineHeight: 1.85, marginBottom: 44, maxWidth: 470 }}>
                Software Developer Intern at <strong style={{ color: "#ccd6f6" }}>Desh-IT BD</strong> and CSE graduate from{" "}
                <strong style={{ color: "#ccd6f6" }}>BAUST</strong>, building production SaaS platforms, AI automation, and local-LLM tools. 30+ projects shipped.
              </p>
              <div className="hero-btns" style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
                <button
                  className="btn-outline"
                  onClick={() => scrollTo("Contact")}
                  style={{ padding: "13px 30px", background: "transparent", border: "1px solid #64ffda", color: "#64ffda", fontSize: 12.5, fontWeight: 700, cursor: "pointer", letterSpacing: "0.1em", textTransform: "uppercase", borderRadius: 4, transition: "all .2s" }}
                >
                  Get In Touch
                </button>
                <button
                  className="btn-solid"
                  onClick={() => scrollTo("Projects")}
                  style={{ padding: "13px 30px", background: "#64ffda", border: "none", color: "#020b18", fontSize: 12.5, fontWeight: 800, cursor: "pointer", letterSpacing: "0.1em", textTransform: "uppercase", borderRadius: 4, transition: "all .2s" }}
                >
                  View Projects
                </button>
              </div>
            </div>
          </div>

          {/* Photo */}
          <div className="hero-photo-wrap">
            <div className="photo-inner" style={{ position: "relative", display: "inline-block" }}>
              {/* decorative rings */}
              <div style={{
                position: "absolute", inset: -12,
                borderRadius: 18,
                border: "1px solid rgba(100,255,218,.18)",
                zIndex: 0,
                pointerEvents: "none",
              }} />
              <div style={{
                position: "absolute", inset: -24,
                borderRadius: 22,
                border: "1px solid rgba(100,255,218,.07)",
                zIndex: 0,
                pointerEvents: "none",
              }} />
              <img
                src={PROFILE.photo}
                alt="Ahnaf Khan Sadaf"
                style={{
                  width: 300, height: 350,
                  objectFit: "cover", objectPosition: "top center",
                  borderRadius: 14,
                  border: "2px solid rgba(100,255,218,.22)",
                  boxShadow: "0 30px 80px rgba(0,0,0,.6), 0 0 0 1px rgba(100,255,218,.04)",
                  position: "relative", zIndex: 1,
                  display: "block",
                }}
                onError={(e) => {
                  e.target.style.display = "none";
                  e.target.nextSibling.style.display = "flex";
                }}
              />
              {/* Fallback avatar */}
              <div style={{
                display: "none",
                width: 300, height: 350, borderRadius: 14,
                background: "linear-gradient(135deg,#0f2139,#1e3a5f)",
                border: "2px solid rgba(100,255,218,.22)",
                alignItems: "center", justifyContent: "center",
                fontSize: 72, fontWeight: 900, color: "#64ffda",
                position: "relative", zIndex: 1,
                boxShadow: "0 30px 80px rgba(0,0,0,.6)",
              }}>AKS</div>
            </div>
          </div>
        </div>

        {/* Scroll hint */}
        <div style={{
          position: "absolute", bottom: 32, left: "50%", transform: "translateX(-50%)",
          display: "flex", flexDirection: "column", alignItems: "center", gap: 6, color: "#64748b",
        }}>
          <span style={{ fontSize: 10, fontFamily: "monospace", letterSpacing: "0.15em" }}>SCROLL</span>
          <div style={{ width: 1, height: 40, background: "linear-gradient(#64ffda,transparent)" }} />
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section id="about" className="section-pad" style={{ background: "rgba(8,20,40,.5)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <SectionHeader num="01" sub="who am i" title="About Me" />

          <div className="about-grid">
            {/* Left */}
            <Reveal delay={0.05}>
              <p style={{ color: "#94a3b8", fontSize: 15.5, lineHeight: 1.9, marginBottom: 18 }}>
                Full-stack developer and CSE graduate from{" "}
                <strong style={{ color: "#e2e8f0" }}>Bangladesh Army University of Science and Technology (BAUST)</strong>,
                currently a Software Developer Intern at <strong style={{ color: "#e2e8f0" }}>Desh-IT BD</strong> working on production SaaS platforms:{" "}
                <strong style={{ color: "#64ffda" }}>MarketingFlow AI</strong> (multi-tenant Facebook/Instagram marketing and commerce automation) and{" "}
                <strong style={{ color: "#64ffda" }}>EduManage / AeroSchool</strong> (school management system and guardian mobile app).
              </p>
              <p style={{ color: "#94a3b8", fontSize: 15.5, lineHeight: 1.9, marginBottom: 18 }}>
                Outside work, I build local-LLM desktop tools such as <strong style={{ color: "#64ffda" }}>S.A.M.M.I.</strong> (running on Ollama)
                and authored an undergraduate CNN thesis that achieved <strong style={{ color: "#64ffda" }}>99.14% test accuracy</strong>.
              </p>
              <p style={{ color: "#94a3b8", fontSize: 15.5, lineHeight: 1.9, marginBottom: 32 }}>
                30+ projects shipped, ICPC Asia Dhaka Regional participant, bdapps National Hackathon Regional Finalist, and former{" "}
                <strong style={{ color: "#e2e8f0" }}>Development Head</strong> of the BAUST Computer Club.
                Open to remote, freelance, and on-site roles.
              </p>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 12 }}>
                {[
                  ["Name",     PROFILE.name],
                  ["Email",    PROFILE.email],
                  ["Phone",    PROFILE.phone],
                  ["Location", PROFILE.location],
                  ["Degree",   "B.Sc. CSE · BAUST"],
                  ["Open to",  "Remote · Freelance · On-site"],
                ].map(([k, v]) => (
                  <div key={k} style={{
                    background: "rgba(100,255,218,.03)", border: "1px solid rgba(100,255,218,.1)",
                    borderRadius: 8, padding: "14px 18px",
                  }}>
                    <div style={{ color: "#64ffda", fontSize: 10, fontFamily: "monospace", letterSpacing: "0.12em", marginBottom: 4 }}>{k}</div>
                    <div style={{ color: "#ccd6f6", fontSize: 13, fontWeight: 600 }}>{v}</div>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* Right — stats */}
            <Reveal delay={0.15}>
              <div style={{
                background: "rgba(10,25,47,.7)", border: "1px solid rgba(100,255,218,.1)",
                borderRadius: 14, overflow: "hidden",
              }}>
                {STATS.map(([n, l, c], i, arr) => (
                  <div key={l} style={{
                    display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16,
                    padding: "20px 28px",
                    borderBottom: i < arr.length - 1 ? "1px solid rgba(255,255,255,.05)" : "none",
                  }}>
                    <span style={{ color: "#8892b0", fontSize: 14 }}>{l}</span>
                    <span style={{ color: c, fontSize: 24, fontWeight: 900, fontFamily: "monospace" }}>{n}</span>
                  </div>
                ))}
                <div style={{ padding: "20px 28px", background: "rgba(100,255,218,.03)", display: "flex", gap: 12 }}>
                  <a href={PROFILE.github} target="_blank" rel="noreferrer"
                    style={{ flex: 1, padding: "10px 0", textAlign: "center", background: "rgba(139,92,246,.15)", border: "1px solid rgba(139,92,246,.3)", borderRadius: 6, color: "#8b5cf6", fontSize: 12, fontWeight: 700, textDecoration: "none" }}>
                    GitHub
                  </a>
                  <a href={PROFILE.linkedin} target="_blank" rel="noreferrer"
                    style={{ flex: 1, padding: "10px 0", textAlign: "center", background: "rgba(14,165,233,.15)", border: "1px solid rgba(14,165,233,.3)", borderRadius: 6, color: "#0ea5e9", fontSize: 12, fontWeight: 700, textDecoration: "none" }}>
                    LinkedIn
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── EXPERIENCE ── */}
      <section id="experience" className="section-pad">
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <SectionHeader num="02" sub="where i've worked" title="Experience" />
          <div style={{ display: "grid", gap: 24 }}>
            {EXPERIENCE.map(e => (
              <Reveal key={e.org}>
                <div className="info-card" style={{ borderLeft: "3px solid " + e.color }}>
                  <div className="card-head">
                    <h3 style={{ fontSize: 20, fontWeight: 800, color: "#e2e8f0" }}>{e.role}</h3>
                    <span style={{ color: e.color, fontSize: 13, fontFamily: "monospace", lineHeight: 2 }}>{e.date}</span>
                  </div>
                  <p style={{ color: "#8892b0", fontSize: 14, marginBottom: 16 }}>
                    <strong style={{ color: e.color }}>{e.org}</strong> · {e.place}
                  </p>
                  {e.points && <Points items={e.points} />}
                  {e.products?.map(p => (
                    <div key={p.name} style={{ marginTop: 22, paddingTop: 20, borderTop: "1px solid rgba(255,255,255,.06)" }}>
                      <h4 style={{ color: "#e2e8f0", fontSize: 16.5, fontWeight: 700 }}>{p.name}</h4>
                      <p style={{ color: "#8892b0", fontSize: 13.5, margin: "4px 0 12px" }}>{p.about}</p>
                      <Points items={p.points} />
                      <div style={{ marginTop: 14 }}><Tags items={p.tech} color={e.color} /></div>
                    </div>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── EDUCATION ── */}
      <section id="education" className="section-pad" style={{ background: "rgba(8,20,40,.5)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <SectionHeader num="03" sub="where i studied" title="Education" />
          <Reveal>
            <div className="info-card" style={{ borderLeft: "3px solid #3b82f6" }}>
              <div className="card-head">
                <h3 style={{ fontSize: 20, fontWeight: 800, color: "#e2e8f0" }}>{EDUCATION.degree}</h3>
                <span style={{ color: "#64ffda", fontSize: 13, fontFamily: "monospace", lineHeight: 2 }}>{EDUCATION.date}</span>
              </div>
              <p style={{ color: "#8892b0", fontSize: 14.5, lineHeight: 1.7, margin: "4px 0 20px" }}>
                <strong style={{ color: "#ccd6f6" }}>{EDUCATION.school}</strong>, {EDUCATION.place}
              </p>
              <div style={{ borderTop: "1px solid rgba(255,255,255,.06)", paddingTop: 20, color: "#94a3b8", fontSize: 14.5, lineHeight: 1.8 }}>
                <p style={{ color: "#64ffda", fontFamily: "monospace", fontSize: 12, letterSpacing: "0.1em" }}>UNDERGRADUATE THESIS</p>
                <p style={{ color: "#e2e8f0", fontSize: 16.5, fontWeight: 700 }}>{EDUCATION.thesis}</p>
                <p><strong style={{ color: "#64ffda" }}>{EDUCATION.result}</strong> {EDUCATION.method}</p>
                <p>Supervised by {EDUCATION.supervisor}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── SKILLS ── */}
      <section id="skills" className="section-pad">
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <SectionHeader num="04" sub="what i know" title="Technical Skills" />
          <div className="skills-grid">
            {SKILLS.map((s, i) => (
              <Reveal key={s.cat} delay={i * 0.05}>
                <div className="info-card" style={{ height: "100%" }}>
                  <h3 style={{ color: s.color, fontSize: 15, fontWeight: 700, marginBottom: 16 }}>{s.cat}</h3>
                  <Tags items={s.items} color={s.color} />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROJECTS ── */}
      <section id="projects" className="section-pad" style={{ background: "rgba(8,20,40,.5)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <SectionHeader num="05" sub="what i've built" title="Projects" />
          <div className="proj-grid">
            {PROJECTS.map((p, i) => (
              <Reveal key={p.title} delay={(i % 2) * 0.1}>
                <article className="proj-card" style={{
                  background: "rgba(10,22,42,.85)", border: "1px solid rgba(255,255,255,.06)",
                  borderRadius: 14, overflow: "hidden", height: "100%", display: "flex", flexDirection: "column",
                }}>
                  <a className="proj-banner" href={p.liveLink ?? p.ghLink} target="_blank" rel="noreferrer">
                    <img src={p.banner} alt={`${p.title} — ${p.sub}`} width="1200" height="627" loading="lazy" decoding="async" />
                  </a>
                  <div style={{ padding: 26, display: "flex", flexDirection: "column", flex: 1 }}>
                    <div className="card-head">
                      <h3 style={{ fontSize: 20, fontWeight: 800, color: "#e2e8f0" }}>{p.title}</h3>
                      <span style={{ color: "#8892b0", fontSize: 12.5, fontFamily: "monospace", lineHeight: 2 }}>{p.date}</span>
                    </div>
                    <p style={{ color: p.color, fontSize: 13.5, fontWeight: 600, margin: "2px 0 12px" }}>{p.sub}</p>
                    <p style={{ color: "#94a3b8", fontSize: 14, lineHeight: 1.75, marginBottom: 18 }}>{p.desc}</p>
                    <Tags items={p.tech} color={p.color} />
                    <div style={{ display: "flex", gap: 20, marginTop: "auto", paddingTop: 20 }}>
                      {p.liveLink && (
                        <a href={p.liveLink} target="_blank" rel="noreferrer"
                          style={{ color: p.color, fontSize: 13, fontWeight: 700, textDecoration: "none" }}>↗ Live</a>
                      )}
                      <a href={p.ghLink} target="_blank" rel="noreferrer"
                        style={{ color: "#ccd6f6", fontSize: 13, fontWeight: 700, textDecoration: "none" }}>⎙ GitHub</a>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── ACHIEVEMENTS ── */}
      <section id="achievements" className="section-pad">
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <SectionHeader num="06" sub="milestones" title="Leadership, Certifications & Achievements" />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(260px,1fr))", gap: 20 }}>
            {ACHIEVEMENTS.map((c, i) => (
              <Reveal key={c.title} delay={(i % 4) * 0.08}>
                <div className="cert-card" style={{
                  background: "rgba(10,22,42,.85)",
                  border: "1px solid " + c.color + "28",
                  borderLeft: "3px solid " + c.color,
                  borderRadius: 12, padding: 24, height: "100%",
                }}>
                  <div style={{ fontSize: 28, marginBottom: 12 }}>{c.icon}</div>
                  <div style={{ color: "#e2e8f0", fontSize: 14, fontWeight: 700, marginBottom: 8, lineHeight: 1.4 }}>{c.title}</div>
                  <div style={{ color: c.color, fontSize: 12.5, fontWeight: 600, marginBottom: 6 }}>{c.org}</div>
                  <div style={{ color: "#8892b0", fontSize: 11.5, overflowWrap: "anywhere" }}>{[c.date, c.id].filter(Boolean).join(" · ")}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" className="section-pad" style={{ background: "rgba(8,20,40,.5)", textAlign: "center" }}>
        <div style={{ maxWidth: 640, margin: "0 auto" }}>
          <Reveal>
            <p style={{ color: "#64ffda", fontFamily: "monospace", fontSize: 12, letterSpacing: "0.15em", marginBottom: 12 }}>07. get in touch</p>
            <h2 style={{ fontSize: "clamp(28px,4vw,46px)", fontWeight: 900, color: "#e2e8f0", marginBottom: 14 }}>Contact</h2>
            <div style={{ width: 52, height: 3, background: "linear-gradient(90deg,#64ffda,#3b82f6)", borderRadius: 2, margin: "0 auto 24px" }} />
            <p style={{ color: "#8892b0", fontSize: 16, lineHeight: 1.85, marginBottom: 48 }}>
              I'm open to remote, freelance, and on-site roles. Whether you have a project idea, a collaboration, or just want to say hi — my inbox is always open!
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="contact-links-wrap" style={{ display: "flex", justifyContent: "center", gap: 14, flexWrap: "wrap" }}>
              {[
                { label: PROFILE.email, href: `mailto:${PROFILE.email}`, color: "#64ffda",   icon: "✉" },
                { label: "LinkedIn",             href: PROFILE.linkedin, color: "#0ea5e9", icon: "💼", ext: true },
                { label: "GitHub",               href: PROFILE.github, color: "#8b5cf6", icon: "🐙", ext: true },
                { label: PROFILE.phone, href: PROFILE.phoneHref, color: "#f59e0b", icon: "📞" },
              ].map(({ label, href, color, icon, ext }) => (
                <a
                  key={label}
                  href={href}
                  target={ext ? "_blank" : undefined}
                  rel={ext ? "noreferrer" : undefined}
                  className="contact-link"
                  style={{
                    display: "flex", alignItems: "center", gap: 9,
                    padding: "13px 22px",
                    background: color + "0d",
                    border: "1px solid " + color + "38",
                    borderRadius: 8, color, fontSize: 13.5, fontWeight: 600,
                    textDecoration: "none",
                  }}
                >
                  {icon} {label}
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{
        padding: "28px 48px", textAlign: "center",
        color: "#334155", fontSize: 13,
        borderTop: "1px solid rgba(255,255,255,.04)",
      }}>
        Designed & Built by{" "}
        <strong style={{ color: "#64ffda" }}>Ahnaf Khan Sadaf</strong> · {new Date().getFullYear()}
      </footer>
    </div>
  );
}