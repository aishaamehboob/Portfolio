import { useEffect, useState } from "react";
import "./GooeyNav.css";

export default function GooeyNav({ items, theme = "dark", frame = true, hoverEffect = true }) {
  const [active, setActive] = useState(items[0]?.id ?? "home");

  useEffect(() => {
    const sections = items.map(({ id }) => document.getElementById(id)).filter(Boolean);
    if (!("IntersectionObserver" in window)) return undefined;
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      if (visible[0]) setActive(visible[0].target.id);
    }, { rootMargin: "-34% 0px -54% 0px", threshold: [0, 0.15, 0.35, 0.6] });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav className={`gooey-nav gooey-nav-${theme}${frame ? " has-frame" : ""}${hoverEffect ? " has-hover" : ""}`} aria-label="Main navigation">
      {items.map((item) => (
        <a
          href={`#${item.id}`}
          className={`gooey-nav-link${active === item.id ? " is-active" : ""}`}
          aria-current={active === item.id ? "location" : undefined}
          key={item.id}
          onClick={() => setActive(item.id)}
        >
          {item.label}
        </a>
      ))}
    </nav>
  );
}
