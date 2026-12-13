import { useEffect, useRef, useState } from "react";
import FaultyTerminal from "./components/FaultyTerminal.jsx";
import SplashCursor from "./components/SplashCursor.jsx";
import LaserFlow from "./components/LaserFlow.jsx";
import SpecularButton from "./components/SpecularButton.jsx";
import GooeyNav from "./components/GooeyNav.jsx";
import LogoLoop from "./components/LogoLoop.jsx";
import CurvedLoop from "./components/CurvedLoop.jsx";
import RotatingText from "./components/RotatingText.jsx";
import SplitText from "./components/SplitText.jsx";
import Lanyard from "./components/Lanyard.jsx";

const navigation = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Education", id: "education" },
  { label: "Journey", id: "journey" },
  { label: "Skills", id: "skills" },
  { label: "Contact", id: "contact" },
];

const emailAddress = "aishamehboob2007@gmail.com";
const emailHref = `mailto:${emailAddress}`;

const socialLinks = [
  { label: "GitHub", href: "https://github.com/aishaamehboob", mark: "GH" },
  { label: "Instagram", href: "https://www.instagram.com/iyshaah/", mark: "IG" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/aishaamehboob/", mark: "in" },
  { label: "Email", href: emailHref, mark: "@" },
];

const skillGroups = [
  {
    title: "Languages & core CS",
    items: ["Python", "Java", "C"],
  },
  {
    title: "Design",
    items: ["Figma", "Affinity", "Typography & Poster Design", "Branding & Visual Identity"],
  },
  {
    title: "AI, data & tools",
    items: ["Machine Learning", "Generative AI / AI Agents", "MySQL", "JDBC", "Linux / CLI", "Git & Google Drive workflows"],
  },
];

function SectionLabel({ children, number }) {
  return (
    <div className="section-label" data-reveal>
      <span>{number}</span>
      <span>{children}</span>
    </div>
  );
}

function App() {
  const [copyStatus, setCopyStatus] = useState("idle");
  const laserSurfaceRef = useRef(null);

  useEffect(() => {
    const textTargets = document.querySelectorAll([
      ".wordmark",
      ".header-contact",
      ".hero .eyebrow",
      ".hero-role-row",
      ".hero-link",
      ".hero-bottomline > span",
      ".portrait-caption",
      ".section-label",
      ".section-side-note",
      ".about-copy p",
      ".text-link",
      ".education-card-top",
      ".education-icon",
      ".education-card h3",
      ".education-card p",
      ".education-location",
      ".section-intro",
      ".timeline-kicker",
      ".timeline-item h3",
      ".timeline-item div > p:last-child",
      ".lanyard-note",
      ".lanyard-instruction",
      ".skill-group-title h3",
      ".skill-tag",
      ".contact-kicker",
      ".contact-details > p",
      ".email-row",
      ".contact-details > .specular-button",
      ".social-grid a",
      ".site-footer > *",
    ].join(", "));
    const siblingIndices = new Map();
    textTargets.forEach((target) => {
      target.dataset.reveal = "";
      const parent = target.parentElement;
      const index = siblingIndices.get(parent) ?? 0;
      target.style.setProperty("--reveal-delay", `${Math.min(index, 4) * 80}ms`);
      siblingIndices.set(parent, index + 1);
    });

    const targets = Array.from(document.querySelectorAll("[data-reveal]"));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      targets.forEach((target) => target.classList.add("is-visible"));
      return undefined;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle("is-visible", entry.isIntersecting);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(emailAddress);
      setCopyStatus("copied");
      window.setTimeout(() => setCopyStatus("idle"), 1800);
    } catch (error) {
      console.error("Could not copy the email address.", error);
      setCopyStatus("failed");
      window.setTimeout(() => setCopyStatus("idle"), 3000);
    }
  }

  return (
    <>
      <FaultyTerminal
        tint="#A9CDB7"
        glyphs="blocks"
        scale={1.5}
        digitSize={1.2}
        timeScale={0.5}
        brightness={0.75}
        glow={0.5}
        persistence={0.5}
        mouseStrength={0.5}
        mouseGlow={0.6}
        curvature={0.1}
        vignette={0.25}
        clickEffect="glitch"
      />
      <SplashCursor rainbow={false} tint="#A9CDB7" size={1} force={1} swirl={3} trail={1} clickSplash />
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Aisha Mehboob, home">
          <span className="wordmark-icon">A</span>
          <span>AISHA MEHBOOB</span>
        </a>
        <GooeyNav items={navigation} theme="dark" frame hoverEffect />
        <a className="header-contact" href="#contact">Let’s connect <span aria-hidden="true">↗</span></a>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <LaserFlow
            surfaceRef={laserSurfaceRef}
            beamPosition={0.6}
            color="#A9CDB7"
            intensity={1.35}
            flare={1.2}
            spread={1.2}
            spill={0.75}
            fog={0.14}
            dust={1.1}
          />
          <div className="hero-grid">
            <div className="hero-copy">
              <p className="eyebrow"><span className="status-dot" /> CSE (AI) STUDENT <span className="eyebrow-slash">/</span> IEEE DESIGNER</p>
              <h1>
                <span className="hero-hi">Hi, I'm</span>
                <span className="hero-name">Aisha</span>
              </h1>
              <div className="hero-role-row">
                <span className="hero-role-label">CURRENTLY INTO</span>
                <RotatingText
                  words={["B.Tech CSE (AI) Student", "IEEE Designer", "Visual & UI Designer"]}
                />
              </div>
              <a className="hero-link" href="#about">SCROLL TO EXPLORE <span aria-hidden="true">↓</span></a>
            </div>
            <div className="hero-portrait" ref={laserSurfaceRef}>
              <div className="portrait-orbit portrait-orbit-one" />
              <div className="portrait-orbit portrait-orbit-two" />
              <img
                className="hero-portrait-image"
                src="/assets/aisha-portrait-hero.png"
                alt="Portrait of Aisha Mehboob"
              />
              <span className="portrait-caption">PATHANAMTHITTA, KERALA <span>CSE (AI) · VISUAL DESIGN</span></span>
            </div>
          </div>
          <div className="hero-bottomline">
            <span>COMPUTER SCIENCE · ARTIFICIAL INTELLIGENCE</span>
            <span>2025 — 2029 <span className="hero-bottom-dot">✳</span> CHENGANNUR · ALAPPUZHA</span>
          </div>
        </section>

        <LogoLoop navigation={navigation} socialLinks={socialLinks} />

        <section className="content-section about-section section-wrap" id="about">
          <SectionLabel number="01">A LITTLE ABOUT ME</SectionLabel>
          <div className="about-layout">
            <h2 className="section-heading"><SplitText effect="wave">Curious by nature.<br /><span>Creative by choice.</span></SplitText></h2>
            <div className="about-copy">
              <p>I’m Aisha Mehboob, from Pathanamthitta, Kerala. I’m studying B.Tech in Computer Science and Engineering (Artificial Intelligence) at Providence College of Engineering, Chengannur, Alappuzha (2025–2029).</p>
              <p>As an IEEE designer, I bring together AI/ML, design, and visual storytelling.</p>
              <a href="#education" className="text-link">A LITTLE MORE <span aria-hidden="true">↓</span></a>
            </div>
          </div>
          <CurvedLoop text="LEARN · CREATE · DESIGN · " interactive direction="left" />
        </section>

        <section className="content-section education-section section-wrap" id="education">
          <SectionLabel number="02">EDUCATION</SectionLabel>
          <div className="section-heading-row">
            <h2 className="section-heading"><SplitText>Where I’m learning.</SplitText></h2>
            <span className="section-side-note">A FOUNDATION IN COMPUTING &amp; AI</span>
          </div>
          <div className="education-grid">
            <article className="education-card education-card-current">
              <div className="education-card-top"><span>01 / CURRENT</span><span>2025 — 2029</span></div>
              <div className="education-icon" aria-hidden="true">✳</div>
              <h3>B.Tech in Computer Science<br />&amp; Engineering <span>(AI)</span></h3>
              <p>Providence College of Engineering</p>
              <span className="education-location">CHENGANNUR, ALAPPUZHA</span>
            </article>
            <article className="education-card education-card-prior">
              <div className="education-card-top"><span>02 / SCHOOL</span><span>2023 — 2025</span></div>
              <div className="education-icon education-icon-muted" aria-hidden="true">↗</div>
              <h3>High School &amp;<br />Higher Secondary</h3>
              <p>Marthoma Higher Secondary School</p>
              <span className="education-location">PATHANAMTHITTA, KERALA</span>
            </article>
          </div>
        </section>

        <section className="content-section journey-section section-wrap" id="journey">
          <SectionLabel number="03">JOURNEY</SectionLabel>
          <div className="section-heading-row journey-title-row">
            <div>
              <h2 className="section-heading"><SplitText>Learning in motion.</SplitText></h2>
              <p className="section-intro">Designing, exploring AI, and building a foundation in computer science.</p>
            </div>
            <span className="section-side-note">NOW &amp; NEXT</span>
          </div>
          <div className="journey-layout">
            <ol className="timeline">
              <li className="timeline-item">
                <span className="timeline-marker">01</span>
                <div><p className="timeline-kicker">CURRENT ROLE · IEEE</p><h3>IEEE Designer</h3><p>Creating visual and design assets alongside B.Tech CSE (AI) studies at Providence College of Engineering.</p></div>
              </li>
              <li className="timeline-item">
                <span className="timeline-marker">02</span>
                <div><p className="timeline-kicker">EXPERIENCE &amp; LEARNING</p><h3>Exploring machine learning &amp; Gen AI</h3><p>Machine Learning Intern at Srishti Innovative, Gen AI workshop, AI Agents Intensive Capstone Project, and AI Prompt Collection experience.</p></div>
              </li>
            </ol>
            <div className="lanyard-showcase">
              <p className="lanyard-note">A LITTLE INTRODUCTION, ON A CARD</p>
              <Lanyard frontImage="/assets/aisha-portrait-mono.jpeg" backImage="/assets/aisha-portrait-mono.jpeg" interactive />
              <span className="lanyard-instruction">DRAG TO MOVE <span>·</span> CLICK TO FLIP</span>
            </div>
          </div>
        </section>

        <section className="content-section skills-section section-wrap" id="skills">
          <SectionLabel number="04">SKILLS</SectionLabel>
          <div className="section-heading-row">
            <h2 className="section-heading"><SplitText>Things I work with.</SplitText></h2>
            <span className="section-side-note">ALWAYS LEARNING</span>
          </div>
          <div className="skills-list">
            {skillGroups.map((group, index) => (
              <div className="skill-group" key={group.title}>
                <div className="skill-group-title"><span>0{index + 1}</span><h3>{group.title}</h3></div>
                <div className="skill-tags">{group.items.map((skill, skillIndex) => <span className="skill-tag" key={skill} style={{ "--reveal-delay": `${skillIndex * 65}ms` }}>{skill}</span>)}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="contact-section section-wrap" id="contact">
          <SectionLabel number="05">CONTACT</SectionLabel>
          <div className="contact-layout">
            <div>
              <p className="contact-kicker">HAVE SOMETHING IN MIND?</p>
              <h2 className="contact-heading"><SplitText effect="wave">Let’s make<br />something matter.</SplitText></h2>
            </div>
            <div className="contact-details">
              <p>For design, AI, or a good conversation — my inbox is open.</p>
              <div className="email-row">
                <a className="email-link" href={emailHref}>aishamehboob2007@gmail.com <span aria-hidden="true">↗</span></a>
                <button className="copy-button" type="button" onClick={copyEmail} aria-label="Copy email address" aria-live="polite">
                  {copyStatus === "copied" ? "COPIED" : copyStatus === "failed" ? "COPY FAILED" : "COPY"}
                </button>
              </div>
              <SpecularButton
                href={emailHref}
                size="lg"
                radius={18}
                tint="#ffffff"
                tintOpacity={0.04}
                textColor="#f5f5f5"
                lineColor="#ffffff"
                baseColor="#525252"
                intensity={1}
                idleIntensity={0.35}
                shineSize={10}
                shineFade={34}
                thickness={1.2}
                glow={1}
                followMouse
                proximity={250}
              >
                Send an email
              </SpecularButton>
              <div className="social-grid" aria-label="Social profiles">
                {socialLinks.slice(0, 3).map((social) => (
                  <a key={social.label} href={social.href} target="_blank" rel="noreferrer">
                    <span className="social-mark">{social.mark}</span>{social.label}<span className="social-arrow" aria-hidden="true">↗</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
          <LogoLoop navigation={[]} socialLinks={socialLinks} compact />
          <footer className="site-footer"><span>© 2026 AISHA MEHBOOB</span><a href="#home">BACK TO TOP ↑</a><span>MADE WITH INTENTION</span></footer>
        </section>
      </main>
    </>
  );
}

export default App;
