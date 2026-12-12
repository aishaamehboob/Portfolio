import "./LogoLoop.css";

export default function LogoLoop({ navigation = [], socialLinks = [], compact = false }) {
  const entries = [
    ...navigation.map((item) => ({ label: item.label, href: `#${item.id}`, mark: "↗" })),
    ...socialLinks.map((item) => ({ label: item.label, href: item.href, mark: item.mark, external: item.href.startsWith("http") })),
  ];
  if (!entries.length) return null;
  const repeated = [...entries, ...entries];

  return (
    <div className={`logo-loop${compact ? " logo-loop-compact" : ""}`} aria-label="Navigation and social links">
      <div className="logo-loop-track">
        {repeated.map((entry, index) => (
          <a
            className="logo-loop-item"
            href={entry.href}
            target={entry.external ? "_blank" : undefined}
            rel={entry.external ? "noreferrer" : undefined}
            key={`${entry.label}-${index}`}
            aria-hidden={index >= entries.length ? "true" : undefined}
            tabIndex={index >= entries.length ? -1 : undefined}
          >
            <span className="logo-loop-mark">{entry.mark}</span>
            <span>{entry.label}</span>
            <span className="logo-loop-separator" aria-hidden="true">✳</span>
          </a>
        ))}
      </div>
    </div>
  );
}
