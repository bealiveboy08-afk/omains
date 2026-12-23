import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Reveal } from "./Reveal.jsx";
import { CONTACT, WA_LINK, SERVICES, TECH, FUTURE, INDUSTRIES, DELIVERY, PROCESS, WHY, FAQ } from "./data.js";

const Title = ({ h, p }) => (<Reveal><h1 className="h1">{h}</h1><p className="sub">{p}</p></Reveal>);
const Grid = ({ children }) => <div className="grid">{children}</div>;

const ServiceCards = () => (
  <Grid>{SERVICES.map((s, i) => (
    <Reveal key={s.t} delay={(i % 4) * 90}><div className="card"><div className="ico">{s.i}</div><h3>{s.t}</h3><p>{s.d}</p></div></Reveal>))}</Grid>
);
const IndustryCards = ({ list = INDUSTRIES }) => (
  <Grid>{list.map(([i, t, d], k) => (
    <Reveal key={t} delay={(k % 4) * 80}><div className="card"><div className="ico">{i}</div><h3>{t}</h3><p>{d}</p></div></Reveal>))}</Grid>
);
const Steps = () => (
  <div className="steps">{PROCESS.map(([t, d], i) => (
    <Reveal key={t} delay={i * 90}><div className="step"><span>{i + 1}</span><div><h3>{t}</h3><p>{d}</p></div></div></Reveal>))}</div>
);
const Why = () => (
  <Grid>{WHY.map(([t, d], i) => (<Reveal key={t} delay={(i % 3) * 90}><div className="card"><h3>✔ {t}</h3><p>{d}</p></div></Reveal>))}</Grid>
);
const Faq = () => (
  <div>{FAQ.map(([q, a]) => (<Reveal key={q}><details className="faq"><summary>{q}</summary><p>{a}</p></details></Reveal>))}</div>
);
const Future = () => (
  <div className="list">{FUTURE.map((f, i) => (<Reveal key={i} delay={i * 80}><div className="li">➜ {f}</div></Reveal>))}</div>
);

const Delivery = () => (
  <Reveal><div className="card wide delivery">
    <h3>🛵 Zomato and Swiggy not in your city? We will build it.</h3>
    <p>Many cities still have no food delivery app. We build your own local platform so your city's restaurants, cafés and shops can get online orders, and you own the business.</p>
    <div className="list">{DELIVERY.map((d) => <div className="li" key={d}>✔ {d}</div>)}</div>
  </div></Reveal>
);

const CTA = () => (
  <Reveal><div className="cta"><h2>Start your digital business today</h2>
    <p>Send your requirement on WhatsApp and we will reply soon.</p>
    <div className="row"><a className="btn" href={WA_LINK()} target="_blank" rel="noreferrer">Chat on WhatsApp</a>
      <a className="btn ghost" href={`tel:${CONTACT.phone}`}>Call {CONTACT.phone}</a></div></div></Reveal>
);

// Laptop: moves down while scrolling and then stops
function Laptop() {
  const el = useRef(null);
  useEffect(() => {
    let raf = 0;
    const f = () => { // runs once per frame, smooth and light
      raf = 0;
      if (el.current) el.current.style.transform = `translate3d(0,${Math.min(window.scrollY * 0.6, 480)}px,0)`; // 480 = where it stops
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(f); };
    f(); window.addEventListener("scroll", on, { passive: true });
    return () => { window.removeEventListener("scroll", on); cancelAnimationFrame(raf); };
  }, []);
  return (
    <div className="laptop" ref={el}>
      <div className="screen"><span>Welcome to</span><b>OMAINS</b></div>
      <div className="base" />
    </div>
  );
}

export function Home() {
  return (
    <div className="homewrap">
      <Laptop />
      <section className="hero">
        <p className="pill">Software • SaaS • AI • Digital Solutions</p>
        <h1 className="big">We prepare your business for the <em>digital future</em>.</h1>
        <p className="sub">OMAINS is a software technology company. We build websites, mobile apps, SaaS platforms, AI chatbots and brands that help your business become faster, smarter and more secure.</p>
        <div className="row"><Link to="/services" className="btn">Explore services</Link>
          <a href={WA_LINK()} target="_blank" rel="noreferrer" className="btn ghost">Talk on WhatsApp</a></div>
      </section>
      <section className="sec"><Title h="See OMAINS in 3 minutes" p="Watch how we help businesses grow." />
        <Reveal><video className="vid" src="/omains.mp4" poster="/poster.jpg" controls playsInline preload="metadata" controlsList="nodownload" /></Reveal></section>
      <section className="sec"><Title h="What we do" p="From idea to launch, everything from one team." /><ServiceCards /></section>
      <section className="sec"><Title h="Built for your city" p="Big delivery apps do not serve every city. We build the platform that does." /><Delivery /></section>
      <section className="sec"><Title h="Who we build for" p="Gyms, fashion brands, cafés, hotels, SaaS startups and more." />
        <IndustryCards list={INDUSTRIES.slice(0, 6)} />
        <Reveal><Link to="/industries" className="btn">See all industries</Link></Reveal></section>
      <section className="sec"><Title h="The future of technology" p="The world is going digital fast. These changes will affect every business." /><Future />
        <Reveal><Link to="/technology" className="btn">Read more</Link></Reveal></section>
      <section className="sec"><Title h="How we work" p="A clear process with no confusion." /><Steps /></section>
      <section className="sec"><Title h="Why choose us" p="Because we think about your growth, not just code." /><Why /></section>
      <section className="sec"><CTA /></section>
    </div>
  );
}

export const About = () => (
  <div className="sec">
    <Title h="About OMAINS" p="OMAINS is a new software technology brand with one goal: to give every business digital power." />
    <Reveal><div className="card wide"><h3>Our story</h3>
      <p>Today every business needs to be online, but finding the right technology partner is hard. OMAINS was started to be that partner: a team that speaks in simple language, works fast and turns your idea into a real, working product.</p></div></Reveal>
    <Grid>
      <Reveal><div className="card"><h3>🎯 Mission</h3><p>To give every small and large business great software, a great website and a strong digital identity.</p></div></Reveal>
      <Reveal delay={120}><div className="card"><h3>👁️ Vision</h3><p>To become a technology company that businesses across India trust.</p></div></Reveal>
      <Reveal delay={240}><div className="card"><h3>💡 Values</h3><p>Honesty, quality, on-time delivery and customer success.</p></div></Reveal>
    </Grid>
    <Title h="Why choose us" p="" /><Why />
    <CTA />
  </div>
);

export const Services = () => (
  <div className="sec"><Title h="Our Services" p="Whatever digital product your business needs, we build it." /><ServiceCards />
    <Title h="Our process" p="Every project goes through these steps." /><Steps /><CTA /></div>
);

export const Technology = () => (
  <div className="sec"><Title h="Technology and the Future" p="Understand the digital world and stay ahead." />
    <Grid>{TECH.map((t, i) => (<Reveal key={t.t} delay={(i % 3) * 90}><div className="card"><h3>{t.t}</h3><p>{t.d}</p></div></Reveal>))}</Grid>
    <Title h="What is coming next" p="A look at the next few years of digital change." /><Future />
    <Title h="What is SaaS?" p="" />
    <Reveal><div className="card wide"><p>SaaS stands for Software as a Service. The software runs on the internet and people use it on a monthly or yearly subscription. There is nothing to install and no server to manage. Customers can log in from anywhere, and you can serve many customers with a single product. That is why many of the world's fastest-growing companies are built on the SaaS model.</p></div></Reveal>
    <CTA /></div>
);

export const Industries = () => (
  <div className="sec"><Title h="Industries we serve" p="We build software for many kinds of businesses." />
    <IndustryCards />
    <Delivery />
    <Title h="Frequently asked questions" p="" /><Faq /><CTA /></div>
);

export function Contact() {
  const [f, setF] = useState({ name: "", msg: "" });
  const text = `Name: ${f.name}\n${f.msg}`;
  return (
    <div className="sec"><Title h="Contact Us" p="Send us your message and we will reply soon." />
      <Grid>
        <Reveal><div className="card"><h3>WhatsApp / Call</h3><p>{CONTACT.phone}</p>
          <a className="btn sm" href={WA_LINK()} target="_blank" rel="noreferrer">WhatsApp</a>{" "}
          <a className="btn sm ghost" href={`tel:${CONTACT.phone}`}>Call</a></div></Reveal>
        <Reveal delay={150}><div className="card">
          <input placeholder="Your name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
          <textarea rows="4" placeholder="What do you need?" value={f.msg} onChange={(e) => setF({ ...f, msg: e.target.value })} />
          <a className="btn" href={WA_LINK(text)} target="_blank" rel="noreferrer">Send on WhatsApp</a></div></Reveal>
      </Grid></div>
  );
}
