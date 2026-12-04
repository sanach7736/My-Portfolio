
import { useEffect, useState } from "react";
import "./App.css";

const navigation = [
  "Home",
  "About",
  "Experience",
  "Expertise",
  "Focus Areas",
  "Contact",
];

const expertise = [
  {
    icon: "◉",
    title: "NOC Supervision",
    description:
      "Supervising network operations, monitoring operational activities and supporting efficient NOC workflows.",
    tags: ["NOC Operations", "Monitoring", "Supervision"],
  },
  {
    icon: "⌁",
    title: "Incident Management",
    description:
      "Coordinating incident handling, escalation, troubleshooting follow-ups and timely operational communication.",
    tags: ["Incident Handling", "Escalation", "Coordination"],
  },
  {
    icon: "⌘",
    title: "Network Operations",
    description:
      "Supporting network operational continuity through monitoring, issue tracking and cross-functional coordination.",
    tags: ["Network Operations", "Service Assurance"],
  },
  {
    icon: "▤",
    title: "Performance & Reporting",
    description:
      "Focusing on operational visibility, reporting, performance tracking and actionable insights.",
    tags: ["Reporting", "KPI Monitoring", "Analysis"],
  },
  {
    icon: "⇄",
    title: "Team Coordination",
    description:
      "Working with technical teams and stakeholders to maintain effective communication and operational alignment.",
    tags: ["Collaboration", "Communication", "Escalation"],
  },
  {
    icon: "◈",
    title: "Service Assurance",
    description:
      "Contributing to service reliability through operational oversight and structured issue management.",
    tags: ["Service Reliability", "Availability"],
  },
];

const technologies = [
  {
    category: "Network Operations",
    items: ["NOC Operations", "Network Monitoring", "Incident Management", "Fault Management", "Service Assurance"],
  },
  {
    category: "Operational Management",
    items: ["NOC Supervision", "Escalation Management", "Team Coordination", "SLA Awareness", "Operational Reporting"],
  },
  {
    category: "Technical Interests",
    items: ["Telecommunications", "IP Networking", "Network Architecture", "Service Availability", "Network Performance"],
  },
];

const focusAreas = [
  {
    number: "01",
    title: "Network Monitoring",
    description:
      "Maintaining operational visibility and monitoring network health to support reliable services.",
    icon: "◉",
  },
  {
    number: "02",
    title: "Incident Coordination",
    description:
      "Supporting structured incident communication, escalation and coordination between technical teams.",
    icon: "⇄",
  },
  {
    number: "03",
    title: "Operational Excellence",
    description:
      "Promoting efficient workflows, accountability and continuous improvement across NOC operations.",
    icon: "↗",
  },
  {
    number: "04",
    title: "Service Reliability",
    description:
      "Keeping service continuity and network availability at the center of operational priorities.",
    icon: "◇",
  },
];

const experienceHighlights = [
  "NOC operational supervision",
  "Network monitoring and operational visibility",
  "Incident coordination and escalation",
  "Technical team communication",
  "Operational reporting and follow-up",
  "Service assurance and reliability",
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [form, setForm] = useState({
    name: "",
    email: " ",
    subject: "",
    message: "",
  });

  useEffect(() => {
    const handleScroll = () => {
      let current = "home";

      navigation.forEach((item) => {
        const section = document.getElementById(
          item.toLowerCase().replace(" ", "-")
        );

        if (section && section.getBoundingClientRect().top <= 180) {
          current = item.toLowerCase().replace(" ", "-");
        }
      });

      setActiveSection(current);

      document.querySelectorAll(".reveal").forEach((element) => {
        if (element.getBoundingClientRect().top < window.innerHeight - 70) {
          element.classList.add("visible");
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  const handleChange = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const subject = encodeURIComponent(form.subject);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );

    window.location.href =
      `mailto:your.email@example.com?subject=${subject}&body=${body}`;
  };

  return (
    <div className="portfolio">

      {/* NAVIGATION */}

      <header className="navbar">
        <a href="#home" className="brand" onClick={closeMenu}>
          <span className="brand-icon">N</span>
          <span>
            <strong>SANA<span>RAMZAN</span></strong>
            <small>TECHNOLOGY PROFESSIONAL</small>
          </span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <nav className={`nav-links ${menuOpen ? "nav-active" : ""}`}>
          {navigation.map((item) => {
            const id = item.toLowerCase().replace(" ", "-");

            return (
              <a
                key={item}
                href={`#${id}`}
                className={activeSection === id ? "active" : ""}
                onClick={closeMenu}
              >
                {item}
              </a>
            );
          })}

          <a href="src/assets/sana.pdf" download className="nav-resume" onClick={closeMenu}>
            My Resume<span>↗</span>
          </a>
        </nav>
      </header>

      <main>

        {/* HERO */}

        <section className="hero section" id="home">
          <div className="hero-grid"></div>
          <div className="hero-glow"></div>

          <div className="hero-content reveal">
            <div className="availability">
              <span className="pulse-dot"></span>
              TECHNOLOGY & TELECOMMUNICATIONS
            </div>

            <p className="hero-intro">HELLO, WELCOME TO MY PROFESSIONAL PORTFOLIO</p>

            <h1>
              <span className="gradient-text">Keeping Networks</span>
              <br />
              <span className="gradient-text">Connected.</span>
              <br />
             <span className="gradient-text">Keeping Services</span>
              <br />
              <span className="outline-text">Reliable.</span>
            </h1>

            <div className="hero-designation">
              <span className="designation-line"></span>
              <div>
                <strong>Specialist NOC Supervision</strong>
                <small>Technology · Jazz</small>
              </div>
            </div>

            <p className="hero-description">
              I am a technology professional working in the
              telecommunications industry at Jazz, focused on NOC
              supervision, network operations, incident coordination
              and service reliability.
            </p>

            <div className="hero-buttons">
              <a href="#experience" className="primary-btn">
                Explore My Experience <span>↗</span>
              </a>

              <a href="#contact" className="secondary-btn">
                Get In Touch <span>→</span>
              </a>
            </div>

            <div className="hero-socials">
              <span>CONNECT WITH ME</span>
              <a href="https://www.linkedin.com/in/sana-ramzan-94b790330" target="_blank" rel="noreferrer">
                LinkedIn ↗
              </a>
              <a href="https://github.com/sanach7736" target="_blank" rel="noreferrer">
                GitHub ↗
              </a>
            </div>
          </div>

          {/* NETWORK VISUALIZATION */}

          <div className="network-visual reveal">
            <div className="network-ring ring-one"></div>
            <div className="network-ring ring-two"></div>
            <div className="network-ring ring-three"></div>

            <div className="network-center">
              <div className="center-icon">NOC</div>
              <strong>NETWORK</strong>
              <span>OPERATIONS CENTER</span>
            </div>

            <div className="network-node node-one">
              <span>◉</span>
              <small>MONITORING</small>
            </div>

            <div className="network-node node-two">
              <span>⇄</span>
              <small>CONNECTIVITY</small>
            </div>

            <div className="network-node node-three">
              <span>◇</span>
              <small>RELIABILITY</small>
            </div>

            <div className="network-node node-four">
              <span>⌁</span>
              <small>OPERATIONS</small>
            </div>

            <div className="floating-status status-top">
              <span className="pulse-dot"></span>
              <div>
                <strong>NOC SUPERVISION</strong>
                <small>Technology Operations</small>
              </div>
            </div>

            <div className="floating-status status-bottom">
              <span className="status-symbol">↗</span>
              <div>
                <strong>OPERATIONAL FOCUS</strong>
                <small>Monitoring · Coordination · Reliability</small>
              </div>
            </div>

            <div className="visual-caption">CONNECTED BY TECHNOLOGY</div>
          </div>

          <a href="#about" className="scroll-cue">
            <span></span> SCROLL TO DISCOVER
          </a>
        </section>

        {/* PROFESSIONAL INTRODUCTION */}

        <section className="section about-section" id="about">
          <div className="section-heading reveal">
            <span className="section-label">01 / PROFESSIONAL PROFILE</span>
            <h2>
              <span className="gradient-text">Technology meets</span>
              <span className="gradient-text"> operational excellence.</span>
            </h2>
            <p>
              A professional perspective on network operations,
              supervision and telecommunications.
            </p>
          </div>

          <div className="about-layout">
            <div className="about-visual reveal">
              <div className="about-frame">
                <div className="about-visual-content">
                  <div className="about-symbol">NOC</div>
                  <span>NETWORK OPERATIONS</span>
                  <div className="visual-divider"></div>
                  <strong>CONNECTIVITY IS EVERYTHING.</strong>
                  <small>TECHNOLOGY · PEOPLE · PERFORMANCE</small>
                </div>
              </div>
              <div className="frame-decoration"></div>
              <div className="about-badge">
                <span>✦</span> TELECOM PROFESSIONAL
              </div>
            </div>

            <div className="about-content reveal">
              <span className="small-label">WHO I AM</span>

              <h3>
                Specialist NOC Supervision
                <span className="gradient-text"> – Technology</span>
              </h3>

              <p>
                I am a telecommunications professional currently working
                at <strong>Jazz</strong> as a Specialist NOC Supervision –
                Technology.
              </p>

              <p>
                My professional focus revolves around Network Operations
                Center activities, operational supervision, network
                monitoring, incident coordination and supporting reliable
                telecommunications services.
              </p>

              <p>
                I believe effective NOC operations require more than
                technical knowledge. They demand ownership, teamwork,
                communication, structured escalation and a strong
                commitment to operational excellence.
              </p>

              <div className="professional-points">
                {experienceHighlights.map((item) => (
                  <div key={item}>
                    <span>✓</span>
                    {item}
                  </div>
                ))}
              </div>

              <a href="#contact" className="text-link">
                Let's connect professionally <span>↗</span>
              </a>
            </div>
          </div>

          {/* PROFESSIONAL IDENTITY */}

          <div className="identity-strip reveal">
            <div>
              <span className="identity-icon">▤</span>
              <small>CURRENT ORGANIZATION</small>
              <strong>Jazz</strong>
            </div>

            <div>
              <span className="identity-icon">◉</span>
              <small>DESIGNATION</small>
              <strong>Specialist NOC Supervision</strong>
            </div>

            <div>
              <span className="identity-icon">⌁</span>
              <small>FUNCTION</small>
              <strong>Technology</strong>
            </div>

            <div>
              <span className="identity-icon">◇</span>
              <small>INDUSTRY</small>
              <strong>Telecommunications</strong>
            </div>
          </div>
        </section>

        {/* EXPERIENCE */}

        <section className="section experience-section" id="experience">
          <div className="section-heading reveal">
            <span className="section-label">02 / PROFESSIONAL JOURNEY</span>
            <h2>
              <span className="gradient-text">My professional</span>
              <span className="gradient-text"> experience.</span>
            </h2>
            <p>
              Working at the intersection of technology and network operations.
            </p>
          </div>

          <div className="experience-layout">
            <div className="experience-line">
              <div className="timeline-dot"></div>
              <div className="experience-card reveal">
                <div className="experience-top">
                  <span className="experience-status">
                    <span className="pulse-dot"></span>
                    CURRENT ROLE
                  </span>
                  <span className="experience-date">
                    Present
                  </span>
                </div>

                <div className="company-heading">
                  <div className="company-logo">J</div>
                  <div>
                    <h3>Jazz</h3>
                    <span>Telecommunications · Technology</span>
                  </div>
                </div>

                <h4>Specialist NOC Supervision – Technology</h4>

                <h4>
                  Contributing to technology operations through NOC
                  supervision, operational monitoring, incident
                  coordination and service assurance.
                </h4>

                <div className="responsibility-list">
                  {[
                    "Supervise IT infrastructure and service operations to support service availability, operational stability, and business continuity.",
                    "Utilize UFM, EVC, VMware Smarts, Grafana, and MRTG for infrastructure surveillance, event analysis, performance monitoring, and fault identification.",
                    "Monitor IT services and infrastructure events across Jazz World, IT Machines, and Customer Connect to ensure operational visibility and service reliability.",
                    "Conduct infrastructure health checks, investigate system alarms, and coordinate incident resolution with relevant technical teams.",
                    "Analyze monitoring data, system events, and performance trends to identify anomalies and facilitate timely troubleshooting and escalation."
                  ].map((item) => (
                    <div key={item}>
                      <span>→</span>
                      {item}
                    </div>
                  ))}
                </div>

                <div className="experience-tags">
                  <span>NOC Supervision</span>
                  <span>Technology</span>
                  <span>Telecom Operations</span>
                  <span>Incident Coordination</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* EXPERTISE */}

        <section className="section expertise-section" id="expertise">
          <div className="section-heading reveal">
            <span className="section-label">03 / PROFESSIONAL EXPERTISE</span>
            <h2>
              <span className="gradient-text">Areas of</span>
              <span className="gradient-text"> expertise.</span>
            </h2>
            <p>
              The operational and technical disciplines that define my work.
            </p>
          </div>

          <div className="expertise-grid">
            {expertise.map((item, index) => (
              <article className="expertise-card reveal" key={item.title}>
                <div className="expertise-top">
                  <span className="expertise-icon">{item.icon}</span>
                  <span className="card-number">0{index + 1}</span>
                </div>

                <h3>{item.title}</h3>
                <p>{item.description}</p>

                <div className="expertise-tags">
                  {item.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

                <div className="card-line"></div>
              </article>
            ))}
          </div>
        </section>

        {/* TECHNICAL KNOWLEDGE */}

        <section className="section knowledge-section">
          <div className="section-heading reveal">
            <span className="section-label">04 / TECHNICAL KNOWLEDGE</span>
            <h2>
              <span className="gradient-text">Technology & </span>
              <span className="gradient-text"> operational knowledge.</span>
            </h2>
            <p>
              Core areas relevant to my professional domain.
            </p>
          </div>

          <div className="knowledge-layout">
            <div className="knowledge-intro reveal">
              <div className="knowledge-symbol">⌘</div>
              <h3>
                Understanding the
                <span className="gradient-text"> bigger picture.</span>
              </h3>
              <p>
                Telecommunications is a constantly evolving environment.
                I value continuous learning and building knowledge across
                network operations, service assurance and technology.
              </p>
              <div className="knowledge-decoration">
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>

            <div className="knowledge-categories">
              {technologies.map((group, index) => (
                <div className="knowledge-card reveal" key={group.category}>
                  <div className="knowledge-card-heading">
                    <span>0{index + 1}</span>
                    <h3>{group.category}</h3>
                  </div>

                  <div className="knowledge-tags">
                    {group.items.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FOCUS AREAS */}

        <section className="section focus-section" id="focus-areas">
          <div className="section-heading reveal">
            <span className="section-label">05 / OPERATIONAL PRIORITIES</span>
            <h2>
              <span className="gradient-text">Focused on</span>
              <span className="gradient-text"> what matters.</span>
            </h2>
            <p>
              The principles behind dependable network operations.
            </p>
          </div>
          <div className="focus-grid">
            {focusAreas.map((item) => (
              <div className="focus-card reveal" key={item.number}>
                <div className="focus-top">
                  <span>{item.number}</span>
                  <strong>{item.icon}</strong>
                </div>

                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <div className="focus-line"></div>
              </div>
            ))}
          </div>

          <div className="focus-banner reveal">
            <div>
              <span>THE BIGGER PICTURE</span>
              <h3>
                Reliable networks.
                <br />
                <span className="gradient-text">Stronger connections.</span>
              </h3>
            </div>

            <div className="banner-graphic">
              <div className="banner-ring"></div>
              <div className="banner-center">N</div>
              <span className="banner-point point-a"></span>
              <span className="banner-point point-b"></span>
              <span className="banner-point point-c"></span>
              <span className="banner-point point-d"></span>
            </div>
          </div>
        </section>

        {/* CONTACT */}

        <section className="section contact-section" id="contact">
          <div className="section-heading reveal">
            <span className="section-label">06 / LET'S CONNECT</span>
            <h2>
              Let's start a
              <span className="gradient-text"> conversation.</span>
            </h2>
            <p>
              Open to professional networking, knowledge sharing and
              meaningful technology conversations.
            </p>
          </div>

          <div className="contact-layout">
            <div className="contact-info reveal">
              <span className="small-label">GET IN TOUCH</span>
              <h3>
                Technology connects us.
                <span className="gradient-text"> Let's connect too.</span>
              </h3>

              <p>
                Feel free to reach out for professional discussions,
                collaboration, networking or opportunities in the
                telecommunications and technology industry.
              </p>

              <a
                href="mailto:sanach7736@gmail.com"
                className="contact-method"
              >
                <span className="contact-icon">✉</span>
                <span>
                  <small>EMAIL ADDRESS</small>
                  <strong>sanach7736@gmail.com</strong>
                </span>
                <b>↗</b>
              </a>

              <a
                href="https://www.linkedin.com/in/sana-ramzan-94b790330"
                target="_blank"
                rel="noreferrer"
                className="contact-method"
              >
                <span className="contact-icon">in</span>
                <span>
                  <small>PROFESSIONAL NETWORK</small>
                  <strong>LinkedIn Profile</strong>
                </span>
                <b>↗</b>
              </a>

              <div className="contact-note">
                <span className="pulse-dot"></span>
                Always interested in learning and connecting.
              </div>
            </div>

            <form className="contact-form reveal" onSubmit={handleSubmit}>
              <div className="form-heading">
                <h3>Send me a message</h3>
                <span>I'd love to hear from you.</span>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">YOUR NAME</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Your full name"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">YOUR EMAIL</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="name@example.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="subject">SUBJECT</label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  placeholder="What would you like to discuss?"
                  value={form.subject}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">MESSAGE</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  placeholder="Write your message here..."
                  value={form.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>

              <button className="primary-btn submit-btn" type="submit">
                Send Message <span>↗</span>
              </button>
            </form>
          </div>
        </section>
      </main>

      {/* FOOTER */}

      <footer className="footer">
        <div className="footer-main">
          <a href="#home" className="brand">
            <span className="brand-icon">N</span>
            <span>
              <strong>SANA<span>RAMZAN</span></strong>
              <small>TECHNOLOGY PROFESSIONAL</small>
            </span>
          </a>

          <p>
            Specialist NOC Supervision – Technology
            <br />
            <span>Jazz · Telecommunications</span>
          </p>

          <a href="#home" className="back-top">
            BACK TO TOP ↑
          </a>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} All rights reserved.</span>
          <span>Built with purpose. Connected through technology.</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
