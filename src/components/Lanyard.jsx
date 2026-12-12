import { useRef, useState } from "react";
import "./Lanyard.css";

export default function Lanyard({ frontImage, backImage, interactive = true }) {
  const cardRef = useRef(null);
  const drag = useRef(null);
  const [flipped, setFlipped] = useState(false);
  const [dragging, setDragging] = useState(false);

  function startDrag(event) {
    if (!interactive) return;
    drag.current = { x: event.clientX, y: event.clientY, moved: false };
    setDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function moveDrag(event) {
    if (!drag.current || !cardRef.current) return;
    const dx = event.clientX - drag.current.x;
    const dy = event.clientY - drag.current.y;
    if (Math.abs(dx) + Math.abs(dy) > 4) drag.current.moved = true;
    cardRef.current.style.setProperty("--card-rotate-y", `${Math.max(-24, Math.min(24, dx * 0.32))}deg`);
    cardRef.current.style.setProperty("--card-rotate-x", `${Math.max(-14, Math.min(14, -dy * 0.24))}deg`);
  }

  function endDrag() {
    if (!drag.current || !cardRef.current) return;
    if (!drag.current.moved) setFlipped((current) => !current);
    drag.current = null;
    setDragging(false);
    cardRef.current.style.setProperty("--card-rotate-x", "0deg");
    cardRef.current.style.setProperty("--card-rotate-y", flipped ? "180deg" : "0deg");
  }

  return (
    <div className="lanyard-scene">
      <div className="lanyard-cord" aria-hidden="true"><span /></div>
      <button
        ref={cardRef}
        type="button"
        className={`lanyard-card${flipped ? " is-flipped" : ""}${dragging ? " is-dragging" : ""}`}
        aria-label={flipped ? "Flip portrait card to front" : "Flip portrait card to back"}
        onPointerDown={startDrag}
        onPointerMove={moveDrag}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") setFlipped((current) => !current);
        }}
        style={{
          "--card-rotate-y": flipped ? "180deg" : "0deg",
          "--front-image": `url("${frontImage}")`,
          "--back-image": `url("${backImage}")`,
        }}
      >
        <span className="lanyard-face lanyard-front" aria-hidden="true">
          <span className="lanyard-card-photo" />
          <span className="lanyard-card-name">AISHA MEHBOOB</span>
          <span className="lanyard-card-role">CSE (AI) · IEEE DESIGNER</span>
          <span className="lanyard-card-code">AM / 2025—29</span>
        </span>
        <span className="lanyard-face lanyard-back" aria-hidden="true">
          <span className="lanyard-back-mark">A</span>
          <span className="lanyard-card-name">CURIOUS<br />BY NATURE.</span>
          <span className="lanyard-card-role">PATHANAMTHITTA · KERALA</span>
          <span className="lanyard-card-code">TURN TO RETURN ↗</span>
        </span>
      </button>
    </div>
  );
}
