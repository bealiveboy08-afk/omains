import { useEffect, useState } from "react";
import { Routes, Route, NavLink, useLocation } from "react-router-dom";
import { Home, About, Services, Technology, Industries, Contact } from "./pages.jsx";
import { WA_LINK } from "./data.js";

const LINKS = [["/", "Home"], ["/about", "About"], ["/services", "Services"], ["/technology", "Technology"],
  ["/industries", "Industries"], ["/contact", "Contact"]];

export default function App() {
  const { pathname } = useLocation();
  const [menu, setMenu] = useState(false);
  useEffect(() => { window.scrollTo(0, 0); setMenu(false); }, [pathname]);
  return (
    <>
      <header className="nav">
        <NavLink to="/" className="logo">OMAINS</NavLink>
        <button className="burger" onClick={() => setMenu(!menu)}>☰</button>
        <nav className={menu ? "open" : ""}>
          {LINKS.map(([to, n]) => <NavLink key={to} to={to} end={to === "/"}>{n}</NavLink>)}
        </nav>
      </header>
      <main key={pathname} className="page">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/technology" element={<Technology />} />
          <Route path="/industries" element={<Industries />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <footer className="foot">© {new Date().getFullYear()} OMAINS. Sab adhikar surakshit.</footer>
      <a className="wa-fab" href={WA_LINK()} target="_blank" rel="noreferrer">WhatsApp</a>
    </>
  );
}
