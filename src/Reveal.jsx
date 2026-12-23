import { useEffect, useRef, useState } from "react";

// Scroll karte hi content smoothly aata hai
export function Reveal({ children, delay = 0 }) {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); o.disconnect(); } }, { threshold: 0.1 });
    o.observe(ref.current);
    return () => o.disconnect();
  }, []);
  return <div ref={ref} className={"reveal" + (on ? " on" : "")} style={{ transitionDelay: delay + "ms" }}>{children}</div>;
}

