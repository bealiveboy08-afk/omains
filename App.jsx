import React, { useState, useEffect, useRef } from "react";
import {
  siteConfig,
  founders,
  portfolioProjects,
  servicesData,
  startupIdeas,
} from "./data/omainsData";

// Lightweight 60fps Scroll Reveal Wrapper (Zero Lag)
function Reveal({ children, delay = 0 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? "visible" : ""}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

// ===================================================
// SCROLL-REACTIVE "WELCOME TO OMAINS" LAPTOP
// Top par rehta hai -> scroll karne par neeche aake ek side rukta hai
// ===================================================
function ScrollLaptop({ onNavigate }) {
  const [tilt, setTilt] = useState(0);
  const [isParked, setIsParked] = useState(false);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const y = window.scrollY;
          // Smooth subtle 3D tilt angle as user scrolls down
          const progress = Math.min(y / 520, 1);
          setTilt(progress);
          setIsParked(progress > 0.72);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className="laptop-wrapper"
      style={{
        transform: `rotateY(${-8 + tilt * 8}deg) rotateX(${4 - tilt * 4}deg) scale(${
          1 - tilt * 0.03
        })`,
      }}
    >
      <div className="laptop-screen-frame">
        <div className="laptop-webcam" />
        <div className="laptop-display">
          <div className="laptop-topbar">
            <div className="mac-dots">
              <span />
              <span />
              <span />
            </div>
            <span>omains.dev // v2.0</span>
          </div>

          <div className="laptop-welcome-center">
            <span className="laptop-tag">
              {isParked ? "SYSTEM READY • LET'S BUILD" : "DIGITAL AGENCY & AI STUDIO"}
            </span>
            <h3>
              WELCOME TO <br />
              <span className="text-gradient">OMAINS</span>
            </h3>
            <p>
              {isParked
                ? "Websites • Mobile Apps • School Portals • AI Chatbots • Branding"
                : "We build high-performance websites, apps & smart AI chatbots."}
            </p>
          </div>

          <div className="laptop-code-strip">
            <span>&gt; build.launch("your_idea")</span>
            <button
              onClick={() => onNavigate("contact")}
              style={{
                background: "#ff6b00",
                color: "#000",
                border: "none",
                padding: "4px 10px",
                borderRadius: "6px",
                fontWeight: 800,
                cursor: "pointer",
                fontSize: "0.75rem",
              }}
            >
              Start Now →
            </button>
          </div>
        </div>
      </div>
      <div className="laptop-base">
        <div className="laptop-notch" />
      </div>
      <div className="laptop-caption">
        <span className="pulse-dot" />
        {isParked
          ? "OMAINS Studio Active — Scroll further to explore our work"
          : "Scroll down — Laptop follows & locks in beside our story"}
      </div>
    </div>
  );
}

// ===================================================
// MAIN APP
// ===================================================
export default function App() {
  const [activePage, setActivePage] = useState("home");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [filterCat, setFilterCat] = useState("All");

  // AI Chatbot State
  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState("");
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Namaste! Main OMAINS AI Assistant hoon. Website, App, School Portal, Branding ya AI Chatbot banwana hai? Puchiye!",
    },
  ]);

  // Contact Form State
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: "Custom Website",
    details: "",
  });
  const [formSent, setFormSent] = useState(false);

  const navigate = (page) => {
    setActivePage(page);
    setMobileMenu(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleChatSend = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    const userMsg = chatInput.trim();
    setMessages((prev) => [...prev, { sender: "user", text: userMsg }]);
    setChatInput("");

    // Smart instant reply
    setTimeout(() => {
      const lower = userMsg.toLowerCase();
      let reply =
        "Awesome! Hum Website, Apps, School Portals, Branding aur AI Chatbots sab banate hain. Direct call/WhatsApp karein: 7340292864 ya Email: ganeshbhardwaj198@gmail.com";
      if (lower.includes("price") || lower.includes("cost") || lower.includes("rate")) {
        reply =
          "Pricing aapke features ke hisaab se customized hoti hai — budget-friendly startup packages available hain! Quote ke liye 7340292864 par WhatsApp karein.";
      } else if (lower.includes("school")) {
        reply =
          "Hum complete School Websites banate hain — online admission, results, fee portal, attendance & gallery ke saath! 'Ideas & Schools' page check karein.";
      } else if (lower.includes("app")) {
        reply =
          "Hum Android & iOS dono ke liye fast apps banate hain (E-commerce, Coaching, Booking, Delivery). Hamare 'Apps & Work' page me demo dekhein!";
      } else if (lower.includes("founder") || lower.includes("ceo") || lower.includes("owner")) {
        reply =
          "OMAINS ko Ganesh Bhardwaj (Founder & CEO) aur Rudrax Bhatt (COO & Co-Founder) lead karte hain.";
      }
      setMessages((prev) => [...prev, { sender: "bot", text: reply }]);
    }, 350);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setFormSent(true);
    const whatsappText = `Hello OMAINS! My name is ${formData.name}. Phone: ${formData.phone}. Service: ${formData.service}. Details: ${formData.details}`;
    window.open(
      `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(whatsappText)}`,
      "_blank"
    );
  };

  const categories = ["All", "Website", "Mobile App", "School Website", "AI & Chatbot", "Branding"];
  const filteredProjects =
    filterCat === "All"
      ? portfolioProjects
      : portfolioProjects.filter((p) => p.category === filterCat);

  const navItems = [
    { id: "home", label: "Home" },
    { id: "services", label: "Services" },
    { id: "portfolio", label: "Apps & Work" },
    { id: "ideas", label: "School & Ideas" },
    { id: "team", label: "Founders" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <div>
      {/* Ambient Animated Background */}
      <div className="bg-grid" />
      <div className="glow-orb orb-1" />
      <div className="glow-orb orb-2" />

      {/* NAVBAR */}
      <nav className="navbar">
        <div className="container nav-inner">
          <div className="brand-logo" onClick={() => navigate("home")}>
            <div className="brand-mark">O</div>
            <div className="brand-text">
              OM<span>AINS</span>
            </div>
          </div>

          <div className={`nav-links ${mobileMenu ? "open" : ""}`}>
            {navItems.map((item) => (
              <button
                key={item.id}
                className={`nav-btn ${activePage === item.id ? "active" : ""}`}
                onClick={() => navigate(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>

          <button className="mobile-menu-btn" onClick={() => setMobileMenu(!mobileMenu)}>
            {mobileMenu ? "✕" : "☰"}
          </button>
        </div>
      </nav>

      {/* =================================================
          PAGE 1: HOME
         ================================================= */}
      {activePage === "home" && (
        <div className="page-enter">
          <div className="container">
            {/* SCROLLING LAPTOP CORRIDOR */}
            <section className="laptop-corridor">
              <div className="corridor-left">
                {/* Block 1: Hero */}
                <div>
                  <div className="hero-badge">
                    <span className="pulse-dot" /> Next-Gen Web, App, Branding & AI Agency
                  </div>
                  <h1 className="hero-title">
                    We Build Digital Empires With{" "}
                    <span className="text-gradient">Code, Design & AI.</span>
                  </h1>
                  <p className="hero-desc">
                    Welcome to <strong>OMAINS</strong>. Hum businesses, startups, creators aur
                    schools ke liye ultra-fast Websites, Mobile Apps, Viral Branding Campaigns,
                    aur intelligent AI Chatbots banate hain jo 24/7 aapke liye kaam karte hain.
                  </p>
                  <div className="hero-cta">
                    <button className="btn-primary" onClick={() => navigate("portfolio")}>
                      Explore Our Apps & Work →
                    </button>
                    <button className="btn-outline" onClick={() => navigate("contact")}>
                      Start Your Project
                    </button>
                  </div>

                  <div className="hero-stats">
                    <div className="stat-item">
                      <h3>50+</h3>
                      <p>Websites & Apps Built</p>
                    </div>
                    <div className="stat-item">
                      <h3>24/7</h3>
                      <p>AI Automation Bots</p>
                    </div>
                    <div className="stat-item">
                      <h3>100%</h3>
                      <p>Speed & Zero-Lag UI</p>
                    </div>
                  </div>
                </div>

                {/* Block 2: Welcome Park Box (Laptop scrolls down & parks right beside this!) */}
                <Reveal>
                  <div className="welcome-park-box">
                    <span className="section-pill">Why Choose OMAINS?</span>
                    <h2>
                      Ek Hi Jagah Sab Kuch —{" "}
                      <span className="text-gradient">Idea Se Launch Tak</span>
                    </h2>
                    <p style={{ color: "#a1a1aa" }}>
                      Aaj ke digital market me sirf ek basic website kaafi nahi hai. Aapko chahiye
                      ek complete digital ecosystem — fast loading speed, strong brand identity,
                      mobile accessibility, aur smart AI automation. OMAINS me hum har project ko
                      zero-hang performance aur HD aesthetics ke saath engineer karte hain.
                    </p>
                    <div className="mini-feature-list">
                      <div className="mini-feature">
                        <strong>⚡ Zero-Lag Speed</strong>
                        React & modern architecture se har click turant open hota hai.
                      </div>
                      <div className="mini-feature">
                        <strong>🤖 Built-in AI Power</strong>
                        Smart chatbots jo leads capture karein aur queries solve karein.
                      </div>
                      <div className="mini-feature">
                        <strong>🎨 Branding & Promo</strong>
                        Logo, reels, ad creatives & complete market launch strategy.
                      </div>
                      <div className="mini-feature">
                        <strong>🏫 School & Startup Ready</strong>
                        Custom ERP portals, admission apps & new startup MVPs.
                      </div>
                    </div>
                  </div>
                </Reveal>
              </div>

              {/* Sticky Scroll-Reactive Laptop */}
              <div className="corridor-right">
                <ScrollLaptop onNavigate={navigate} />
              </div>
            </section>

            {/* 3-MINUTE VIDEO SHOWCASE ("HUM KYA KARTE HAIN") */}
            <section className="section">
              <Reveal>
                <div className="section-header">
                  <span className="section-pill">3-Minute Agency Walkthrough</span>
                  <h2>
                    Dekhiye <span className="text-gradient">OMAINS</span> Kaise Kaam Karta Hai
                  </h2>
                  <p>
                    Hamare 3-minute intro video me jaaniye hum websites, apps, school systems aur
                    AI chatbots ko scratch se launch tak kaise build aur promote karte hain.
                  </p>
                </div>

                <div className="video-box">
                  <div className="video-frame">
                    {siteConfig.videoType === "youtube" ? (
                      <iframe
                        src={siteConfig.videoUrl}
                        title={siteConfig.videoTitle}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    ) : (
                      <video controls poster="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80">
                        <source src={siteConfig.videoUrl} type="video/mp4" />
                        Your browser does not support HTML5 video.
                      </video>
                    )}
                  </div>
                  <div className="video-fallback-banner">
                    <span>🎬 <strong>{siteConfig.videoTitle}</strong></span>
                    <span style={{ color: "#ff8c24" }}>
                      Tip: Apna 3-min video <code>public/videos/omains-intro.mp4</code> me save karein!
                    </span>
                  </div>
                </div>
              </Reveal>
            </section>

            {/* CORE SERVICES OVERVIEW */}
            <section className="section">
              <Reveal>
                <div className="section-header">
                  <span className="section-pill">What We Build</span>
                  <h2>
                    Complete <span className="text-gradient">Digital Solutions</span>
                  </h2>
                  <p>
                    Har business ki requirement alag hoti hai — isliye hum ready-made templates
                    nahi, balki custom-engineered digital products banate hain.
                  </p>
                </div>
              </Reveal>

              <div className="grid-3">
                {servicesData.map((srv, idx) => (
                  <Reveal key={idx} delay={idx * 70}>
                    <div className="card">
                      <div className="service-icon">{srv.icon}</div>
                      <h3>{srv.title}</h3>
                      <p>{srv.short}</p>
                      <ul className="check-list">
                        {srv.details.slice(0, 3).map((d, i) => (
                          <li key={i}>{d}</li>
                        ))}
                      </ul>
                    </div>
                  </Reveal>
                ))}
              </div>

              <div style={{ textAlign: "center", marginTop: "36px" }}>
                <button className="btn-primary" onClick={() => navigate("services")}>
                  View Full Services & Process →
                </button>
              </div>
            </section>

            {/* FEATURED APPS & DEMOS PREVIEW */}
            <section className="section">
              <Reveal>
                <div className="section-header">
                  <span className="section-pill">Our Showcase</span>
                  <h2>
                    Websites, Apps & <span className="text-gradient">AI Projects</span>
                  </h2>
                  <p>
                    Dekhiye hamne kya-kya banaya hai. Har card par click karke aap live app ya
                    website link open kar sakte hain.
                  </p>
                </div>
              </Reveal>

              <div className="grid-3">
                {portfolioProjects.slice(0, 3).map((proj, idx) => (
                  <Reveal key={proj.id} delay={idx * 80}>
                    <div className="project-card">
                      <div className="project-img-wrap">
                        <img src={proj.image} alt={proj.title} loading="lazy" />
                        <span className="project-cat-badge">{proj.category}</span>
                      </div>
                      <div className="project-body">
                        <h3>{proj.title}</h3>
                        <p>{proj.description}</p>
                        <a
                          href={proj.liveLink}
                          target="_blank"
                          rel="noreferrer"
                          className="btn-outline"
                          style={{ justifyContent: "center" }}
                        >
                          Open Live Project ↗
                        </a>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>

              <div style={{ textAlign: "center", marginTop: "36px" }}>
                <button className="btn-outline" onClick={() => navigate("portfolio")}>
                  See All Projects & Add Your Links →
                </button>
              </div>
            </section>

            {/* FOUNDERS PREVIEW */}
            <section className="section">
              <Reveal>
                <div className="section-header">
                  <span className="section-pill">Leadership</span>
                  <h2>
                    Meet The <span className="text-gradient">Minds Behind OMAINS</span>
                  </h2>
                </div>
              </Reveal>
              <div className="grid-2">
                {founders.map((f, idx) => (
                  <Reveal key={f.id} delay={idx * 100}>
                    <div className="founder-card">
                      <div className="founder-photo-box">
                        <img src={f.image} alt={f.name} />
                      </div>
                      <div className="founder-info">
                        <span className="founder-role">{f.role}</span>
                        <h3>{f.name}</h3>
                        <p>{f.bio}</p>
                        <div className="tech-tags">
                          {f.skills.map((s, i) => (
                            <span key={i}>{s}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </section>
          </div>
        </div>
      )}

      {/* =================================================
          PAGE 2: SERVICES (Detailed)
         ================================================= */}
      {activePage === "services" && (
        <div className="page-enter container section">
          <div className="section-header">
            <span className="section-pill">OMAINS Capabilities</span>
            <h1>
              Everything We Build & <span className="text-gradient">Scale</span>
            </h1>
            <p>
              Chahe aapko apna pehla business website chahiye, ek custom mobile app, school
              portal, AI chatbot, ya brand promotion — OMAINS delivers end-to-end excellence.
            </p>
          </div>

          <div className="grid-2">
            {servicesData.map((srv, idx) => (
              <Reveal key={idx} delay={idx * 60}>
                <div className="card" style={{ height: "100%" }}>
                  <div className="service-icon">{srv.icon}</div>
                  <h3>{srv.title}</h3>
                  <p style={{ marginBottom: "14px" }}>{srv.short}</p>
                  <ul className="check-list">
                    {srv.details.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                  <div style={{ marginTop: "22px" }}>
                    <button className="btn-outline" onClick={() => navigate("contact")}>
                      Book This Service →
                    </button>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      )}

      {/* =================================================
          PAGE 3: APPS & PORTFOLIO (All Projects + Filters)
         ================================================= */}
      {activePage === "portfolio" && (
        <div className="page-enter container section">
          <div className="section-header">
            <span className="section-pill">Our Portfolio</span>
            <h1>
              Apps, Websites & <span className="text-gradient">Live Demos</span>
            </h1>
            <p>
              Yahan hamare banaye hue projects aur demo showcases hain. Naya app ya website link
              add karne ke liye bas <code>src/data/omainsData.js</code> me link paste karein!
            </p>
          </div>

          <div className="filter-bar">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`filter-btn ${filterCat === cat ? "active" : ""}`}
                onClick={() => setFilterCat(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid-3">
            {filteredProjects.map((proj) => (
              <div key={proj.id} className="project-card">
                <div className="project-img-wrap">
                  <img src={proj.image} alt={proj.title} />
                  <span className="project-cat-badge">{proj.category}</span>
                </div>
                <div className="project-body">
                  <h3>{proj.title}</h3>
                  <p>{proj.description}</p>
                  <div className="tech-tags">
                    {proj.tech.map((t, i) => (
                      <span key={i}>{t}</span>
                    ))}
                  </div>
                  <a
                    href={proj.liveLink}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-primary"
                    style={{ justifyContent: "center" }}
                  >
                    Visit / Launch App ↗
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* =================================================
          PAGE 4: SCHOOL WEBSITES & NEW IDEAS
         ================================================= */}
      {activePage === "ideas" && (
        <div className="page-enter container section">
          <div className="section-header">
            <span className="section-pill">Innovation Lab & Education</span>
            <h1>
              School Websites & <span className="text-gradient">Fresh Startup Ideas</span>
            </h1>
            <p>
              Hum sirf client ke kehne par nahi chalte — hum aapke business aur school ke liye
              naye digital ideas laate hain jo aapko competitors se 5 saal aage rakhein.
            </p>
          </div>

          <div className="welcome-park-box" style={{ marginBottom: "48px" }}>
            <span className="section-pill">Special Package for Schools & Colleges</span>
            <h2>🏫 OMAINS Smart School Web + App Suite</h2>
            <p style={{ color: "#a1a1aa", marginTop: "10px" }}>
              Aaj har parent school choose karne se pehle uski website aur digital system dekhta
              hai. Hum schools aur coaching institutes ke liye modern websites banate hain jisme
              Admission Inquiry, Online Fee Receipt, Exam Results, Timetable, Photo Gallery, aur
              Principal Desk sab ek jagah smooth chalta hai.
            </p>
            <div className="mini-feature-list">
              <div className="mini-feature">
                <strong>📝 Online Admission Portal</strong>
                Parents ghar baithe admission form & documents submit kar sakte hain.
              </div>
              <div className="mini-feature">
                <strong>📊 Instant Result & Notice Board</strong>
                Roll number daalte hi result PDF aur school circulars dikhein.
              </div>
              <div className="mini-feature">
                <strong>🤖 School AI Helpdesk</strong>
                Fee structure, timing aur bus route ke sawal AI Chatbot khud answer kare.
              </div>
              <div className="mini-feature">
                <strong>📲 Parent Companion App</strong>
                Daily homework, attendance alerts aur holiday notifications seedha phone par.
              </div>
            </div>
            <div style={{ marginTop: "24px" }}>
              <button className="btn-primary" onClick={() => navigate("contact")}>
                Build Your School Website Now →
              </button>
            </div>
          </div>

          <div className="section-header" style={{ marginBottom: "30px" }}>
            <h2>
              Naye Ideas Jo Hum Aapke Liye{" "}
              <span className="text-gradient">Build Kar Sakte Hain</span>
            </h2>
          </div>

          <div className="grid-2">
            {startupIdeas.map((idea, idx) => (
              <Reveal key={idx} delay={idx * 80}>
                <div className="card">
                  <span className="laptop-tag">{idea.tag}</span>
                  <h3>{idea.title}</h3>
                  <p>{idea.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      )}

      {/* =================================================
          PAGE 5: FOUNDERS & ABOUT OMAINS
         ================================================= */}
      {activePage === "team" && (
        <div className="page-enter container section">
          <div className="section-header">
            <span className="section-pill">About OMAINS</span>
            <h1>
              Built By <span className="text-gradient">Passionate Builders</span>
            </h1>
            <p>
              OMAINS ka mission simple hai: India aur world ke har ambitious founder, school, aur
              brand ko world-class Websites, Mobile Apps, Branding aur AI Tools dena — bina
              technical headache ke.
            </p>
          </div>

          <div className="grid-2" style={{ marginBottom: "48px" }}>
            {founders.map((f) => (
              <div key={f.id} className="founder-card">
                <div className="founder-photo-box">
                  <img src={f.image} alt={f.name} />
                </div>
                <div className="founder-info">
                  <span className="founder-role">{f.role}</span>
                  <h3>{f.name}</h3>
                  <p>{f.bio}</p>
                  <div className="tech-tags">
                    {f.skills.map((s, i) => (
                      <span key={i}>{s}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="card" style={{ textAlign: "center", padding: "40px" }}>
            <h2>Ready to work directly with our Founders?</h2>
            <p style={{ maxWidth: "600px", margin: "12px auto 24px" }}>
              Seedha baat karein Ganesh Bhardwaj & Rudrax Bhatt se apne website, app, ya AI
              project ke baare me.
            </p>
            <button className="btn-primary" onClick={() => navigate("contact")}>
              Connect With OMAINS Team →
            </button>
          </div>
        </div>
      )}

      {/* =================================================
          PAGE 6: CONTACT US
         ================================================= */}
      {activePage === "contact" && (
        <div className="page-enter container section">
          <div className="section-header">
            <span className="section-pill">Let's Talk</span>
            <h1>
              Launch Your Project With <span className="text-gradient">OMAINS</span>
            </h1>
            <p>
              Apna idea share karein! Call karein, Email karein, ya neeche form bharkar direct
              WhatsApp par connect karein.
            </p>
          </div>

          <div className="contact-grid">
            <div className="contact-info-box">
              <h3>Direct Contact Details</h3>
              <p style={{ color: "#a1a1aa", marginTop: "6px" }}>
                Fastest response ke liye Call ya WhatsApp karein.
              </p>

              <a href={`tel:${siteConfig.phone}`} className="contact-row">
                <span style={{ fontSize: "1.6rem" }}>📞</span>
                <div>
                  <div style={{ fontSize: "0.82rem", color: "#a1a1aa" }}>Phone / WhatsApp</div>
                  <strong>+91 {siteConfig.phone}</strong>
                </div>
              </a>

              <a href={`mailto:${siteConfig.email}`} className="contact-row">
                <span style={{ fontSize: "1.6rem" }}>✉️</span>
                <div>
                  <div style={{ fontSize: "0.82rem", color: "#a1a1aa" }}>Official Email</div>
                  <strong>{siteConfig.email}</strong>
                </div>
              </a>

              <div className="contact-row">
                <span style={{ fontSize: "1.6rem" }}>👑</span>
                <div>
                  <div style={{ fontSize: "0.82rem", color: "#a1a1aa" }}>Leadership</div>
                  <strong>Ganesh Bhardwaj (CEO) & Rudrax Bhatt (COO)</strong>
                </div>
              </div>
            </div>

            <form className="contact-form" onSubmit={handleFormSubmit}>
              <h3>Send Project Inquiry</h3>
              <input
                type="text"
                required
                placeholder="Your Full Name"
                className="form-input"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
              <input
                type="tel"
                required
                placeholder="Your Phone / WhatsApp Number"
                className="form-input"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              />
              <select
                className="form-input"
                value={formData.service}
                onChange={(e) => setFormData({ ...formData, service: e.target.value })}
              >
                <option>Custom Website</option>
                <option>Mobile App (Android / iOS)</option>
                <option>School / Coaching Website</option>
                <option>AI Chatbot / AI Website</option>
                <option>Branding & Digital Promotion</option>
                <option>New Startup Idea / MVP</option>
              </select>
              <textarea
                rows="4"
                required
                placeholder="Tell us about your project or idea..."
                className="form-input"
                value={formData.details}
                onChange={(e) => setFormData({ ...formData, details: e.target.value })}
              />
              <button type="submit" className="btn-primary" style={{ justifyContent: "center" }}>
                Send Inquiry via WhatsApp →
              </button>
              {formSent && (
                <p style={{ color: "#ff8c24", fontSize: "0.9rem", textAlign: "center" }}>
                  ✅ Inquiry ready! WhatsApp chat open ho gaya hai.
                </p>
              )}
            </form>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer className="footer">
        <div
          className="container"
          style={{
            display: "flex",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "20px",
            alignItems: "center",
          }}
        >
          <div>
            <div className="brand-logo" onClick={() => navigate("home")}>
              <div className="brand-mark">O</div>
              <div className="brand-text">
                OM<span>AINS</span>
              </div>
            </div>
            <p style={{ color: "#a1a1aa", fontSize: "0.88rem", marginTop: "8px" }}>
              Websites • Apps • School Portals • Branding • AI Chatbots
            </p>
          </div>

          <div style={{ color: "#a1a1aa", fontSize: "0.9rem" }}>
            📧 {siteConfig.email} &nbsp;|&nbsp; 📞 +91 {siteConfig.phone}
          </div>

          <div style={{ color: "#71717a", fontSize: "0.85rem" }}>
            © {new Date().getFullYear()} OMAINS. Built by Ganesh Bhardwaj & Rudrax Bhatt.
          </div>
        </div>
      </footer>

      {/* FLOATING AI CHATBOT WIDGET */}
      <button className="chatbot-fab" onClick={() => setChatOpen(!chatOpen)}>
        {chatOpen ? "✕ Close AI" : "🤖 OMAINS AI Chat"}
      </button>

      {chatOpen && (
        <div className="chatbot-window">
          <div className="chat-header">
            <span>🤖 OMAINS AI Assistant</span>
            <span style={{ fontSize: "0.75rem" }}>● Online</span>
          </div>
          <div className="chat-messages">
            {messages.map((m, i) => (
              <div key={i} className={`chat-bubble ${m.sender}`}>
                {m.text}
              </div>
            ))}
          </div>
          <form className="chat-input-bar" onSubmit={handleChatSend}>
            <input
              type="text"
              placeholder="Ask about website, app, price..."
              className="form-input"
              style={{ padding: "9px 12px", fontSize: "0.85rem" }}
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
            />
            <button
              type="submit"
              className="btn-primary"
              style={{ padding: "8px 14px", fontSize: "0.85rem" }}
            >
              Send
            </button>
          </form>
        </div>
      )}
    </div>
  );
}