import { useRef } from "react";
import "./CurvedLoop.css";

export default function CurvedLoop({ text = "LEARN · CREATE · DESIGN · ", interactive = true, direction = "left" }) {
  const loopRef = useRef(null);

  function move(event) {
    if (!interactive || !loopRef.current) return;
    const bounds = loopRef.current.getBoundingClientRect();
    const offset = (event.clientX - bounds.left) / bounds.width - 0.5;
    loopRef.current.style.setProperty("--loop-tilt", `${offset * 6}deg`);
  }

  function reset() {
    loopRef.current?.style.setProperty("--loop-tilt", "0deg");
  }

  const phrase = `${text}${text}`;
  return (
    <div
      className={`curved-loop curved-loop-${direction}`}
      ref={loopRef}
      onPointerMove={move}
      onPointerLeave={reset}
      aria-hidden="true"
    >
      <svg viewBox="0 0 1200 140" preserveAspectRatio="xMidYMid meet">
        <defs><path id="curved-loop-path" d="M-20 75 C 240 45, 430 45, 620 75 S 1000 105, 1220 75" /></defs>
        <text><textPath href="#curved-loop-path">{phrase}</textPath></text>
      </svg>
    </div>
  );
}
