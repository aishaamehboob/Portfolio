import "./SpecularButton.css";

export default function SpecularButton({
  children,
  href,
  onClick,
  size = "lg",
  radius = 18,
  tint = "#ffffff",
  tintOpacity = 0.04,
  textColor = "#f5f5f5",
  lineColor = "#ffffff",
  baseColor = "#525252",
  intensity = 1,
  idleIntensity = 0.35,
  shineSize = 10,
  shineFade = 34,
  thickness = 1.2,
  glow = 1,
  followMouse = true,
  proximity = 250,
}) {
  const style = {
    "--specular-radius": `${radius}px`,
    "--specular-tint": tint,
    "--specular-tint-opacity": `${tintOpacity * 100}%`,
    "--specular-text": textColor,
    "--specular-line": lineColor,
    "--specular-base": baseColor,
    "--specular-intensity": intensity,
    "--specular-idle": idleIntensity,
    "--specular-shine": `${shineSize}px`,
    "--specular-fade": `${shineFade}px`,
    "--specular-border": `${thickness}px`,
    "--specular-glow": glow,
    "--specular-proximity": `${proximity}px`,
  };
  const Tag = href ? "a" : "button";

  function followPointer(event) {
    if (!followMouse) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--pointer-x", `${event.clientX - bounds.left}px`);
    event.currentTarget.style.setProperty("--pointer-y", `${event.clientY - bounds.top}px`);
  }

  return (
    <Tag
      className={`specular-button specular-button-${size}`}
      style={style}
      href={href}
      type={href ? undefined : "button"}
      onClick={onClick}
      onPointerMove={followPointer}
    >
      <span className="specular-button-sheen" aria-hidden="true" />
      <span className="specular-button-content">{children}</span>
      <span className="specular-button-arrow" aria-hidden="true">↗</span>
    </Tag>
  );
}
