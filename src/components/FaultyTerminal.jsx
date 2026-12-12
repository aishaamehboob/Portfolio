import { useEffect, useRef } from "react";
import "./FaultyTerminal.css";

export default function FaultyTerminal({
  tint = "#A7EF9E",
  glyphs = "blocks",
  scale = 1.5,
  digitSize = 1.2,
  timeScale = 0.5,
  brightness = 0.75,
  glow = 0.5,
  persistence = 0.5,
  mouseStrength = 0.5,
  mouseGlow = 0.6,
  curvature = 0.1,
  vignette = 0.25,
  clickEffect = "glitch",
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return undefined;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const color = /^#[\da-f]{6}$/i.test(tint) ? tint : "#A7EF9E";
    const pointer = { x: -1, y: -1, active: false, clickTime: -10000, clickX: -1, clickY: -1 };
    const patterns = [
      [1, 0, 1, 1, 1, 1, 1, 0, 1],
      [1, 1, 1, 0, 1, 0, 1, 1, 1],
      [1, 1, 1, 0, 1, 1, 1, 0, 1],
      [1, 0, 1, 0, 1, 0, 1, 0, 1],
      [1, 1, 1, 1, 0, 1, 1, 1, 1],
      [1, 0, 1, 1, 0, 1, 1, 0, 1],
    ];
    let frame = 0;
    let lastDraw = 0;

    function resize() {
      const bounds = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      canvas.width = Math.max(1, Math.floor(bounds.width * dpr));
      canvas.height = Math.max(1, Math.floor(bounds.height * dpr));
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function draw(time) {
      if (!reducedMotion) frame = requestAnimationFrame(draw);
      if (!reducedMotion && time - lastDraw < 45) return;
      lastDraw = time;
      const bounds = canvas.getBoundingClientRect();
      const cell = Math.max(7, 9 * scale * digitSize);
      const columns = Math.ceil(bounds.width / cell);
      const rows = Math.ceil(bounds.height / cell);
      const t = reducedMotion ? 0 : time * 0.00016 * timeScale;
      context.clearRect(0, 0, bounds.width, bounds.height);
      context.fillStyle = color;

      for (let row = 0; row < rows; row += 1) {
        for (let column = 0; column < columns; column += 1) {
          const wave = Math.sin(column * 0.21 + t) + Math.cos(row * 0.17 - t * 1.6);
          const noise = Math.sin(column * 12.9898 + row * 78.233) * 43758.5453;
          const random = noise - Math.floor(noise);
          const dx = (column * cell - pointer.x) / Math.max(1, columns);
          const dy = (row * cell - pointer.y) / Math.max(1, rows);
          const distance = Math.hypot(dx, dy);
          const pointerBoost = pointer.active ? Math.max(0, 1 - distance * 3) * mouseStrength : 0;
          const signal = wave * 0.2 + random * persistence + pointerBoost;
          if (signal < 0.37) continue;

          const alpha = Math.min(0.7, (signal - 0.28) * brightness * 0.28);
          context.globalAlpha = alpha;
          if (glyphs === "blocks") {
            const pattern = patterns[Math.floor(random * patterns.length)];
            const blockSize = cell * 0.22;
            pattern.forEach((on, index) => {
              if (!on || random < (index + 2) / 18) return;
              const bx = column * cell + (index % 3) * blockSize;
              const by = row * cell + Math.floor(index / 3) * blockSize;
              context.fillRect(bx, by, blockSize * 0.78, blockSize * 0.78);
            });
          } else {
            context.fillRect(column * cell, row * cell, cell * 0.45, cell * 0.45);
          }
        }
      }

      context.globalAlpha = glow * 0.13;
      const bloom = context.createRadialGradient(bounds.width * 0.54, bounds.height * 0.48, 0, bounds.width * 0.54, bounds.height * 0.48, bounds.width * 0.65);
      bloom.addColorStop(0, color);
      bloom.addColorStop(1, "transparent");
      context.fillStyle = bloom;
      context.fillRect(0, 0, bounds.width, bounds.height);

      if (pointer.active && mouseGlow > 0) {
        context.globalAlpha = mouseGlow * 0.18;
        const pointerBloom = context.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 180);
        pointerBloom.addColorStop(0, color);
        pointerBloom.addColorStop(1, "transparent");
        context.fillStyle = pointerBloom;
        context.fillRect(pointer.x - 180, pointer.y - 180, 360, 360);
      }

      if (clickEffect === "glitch" && time - pointer.clickTime < 460) {
        const progress = (time - pointer.clickTime) / 460;
        context.globalAlpha = (1 - progress) * 0.32;
        context.fillStyle = color;
        for (let line = 0; line < 6; line += 1) {
          const y = pointer.clickY + Math.sin(line * 12 + progress * 35) * (18 + line * 5);
          context.fillRect(0, y, bounds.width, 1 + (line % 2));
        }
      }

      const shade = context.createRadialGradient(bounds.width / 2, bounds.height / 2, bounds.width * (0.25 + curvature * 0.25), bounds.width / 2, bounds.height / 2, Math.max(bounds.width, bounds.height) * (0.72 + curvature));
      shade.addColorStop(0, "transparent");
      shade.addColorStop(1, `rgba(15, 10, 18, ${Math.min(0.9, vignette)})`);
      context.globalAlpha = 1;
      context.fillStyle = shade;
      context.fillRect(0, 0, bounds.width, bounds.height);
    }

    function onPointerMove(event) {
      const bounds = canvas.getBoundingClientRect();
      pointer.x = event.clientX - bounds.left;
      pointer.y = event.clientY - bounds.top;
      pointer.active = pointer.x >= 0 && pointer.x <= bounds.width && pointer.y >= 0 && pointer.y <= bounds.height;
    }

    function onClick(event) {
      const bounds = canvas.getBoundingClientRect();
      pointer.clickX = event.clientX - bounds.left;
      pointer.clickY = event.clientY - bounds.top;
      pointer.clickTime = performance.now();
    }

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("click", onClick);
    draw(0);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("click", onClick);
    };
  }, [brightness, clickEffect, curvature, digitSize, glyphs, glow, mouseGlow, mouseStrength, persistence, scale, timeScale, tint, vignette]);

  return <canvas ref={canvasRef} className="faulty-terminal" aria-hidden="true" />;
}
