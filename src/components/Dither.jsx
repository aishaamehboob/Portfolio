import { useEffect, useRef } from "react";
import "./Dither.css";

const bayer = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

export default function Dither({
  ditherMode = "bayer",
  waveColor = "#bcbcbc",
  backgroundColor = "#18121c",
  enableMouseInteraction = true,
  mouseEffect = "erase",
  clickRipple = true,
  intro = true,
}) {
  const canvasRef = useRef(null);
  const pointer = useRef({ x: -1000, y: -1000, ripple: 0, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return undefined;
    let frame = 0;
    let lastDraw = 0;
    let width = 0;
    let height = 0;
    const motionReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const color = /^#[\da-f]{6}$/i.test(waveColor) ? waveColor.slice(1) : "d9a89f";
    const waveRgb = [0, 2, 4].map((offset) => Number.parseInt(color.slice(offset, offset + 2), 16));

    function resize() {
      const bounds = canvas.getBoundingClientRect();
      width = Math.max(1, Math.floor(bounds.width / 7));
      height = Math.max(1, Math.floor(bounds.height / 7));
      canvas.width = width;
      canvas.height = height;
      context.imageSmoothingEnabled = false;
    }

    function draw(time) {
      frame = requestAnimationFrame(draw);
      if (time - lastDraw < 45 && !motionReduced) return;
      lastDraw = time;
      const image = context.createImageData(width, height);
      const pixels = image.data;
      const t = motionReduced ? 0 : time * 0.00026;
      const point = pointer.current;
      for (let y = 0; y < height; y += 1) {
        for (let x = 0; x < width; x += 1) {
          const i = (y * width + x) * 4;
          const wave = Math.sin(x * 0.065 + t) + Math.cos(y * 0.09 - t * 1.3);
          const threshold = ditherMode === "bayer" ? bayer[y % 4][x % 4] / 16 : 0.5;
          const distance = Math.hypot(x - point.x, y - point.y);
          const erased = enableMouseInteraction && mouseEffect === "erase" && point.active && distance < 18;
          const ripple = point.ripple > 0 && Math.abs(distance - point.ripple) < 2;
          const visible = wave > threshold * 1.2 && !erased;
          if (visible || ripple) {
            pixels[i] = waveRgb[0];
            pixels[i + 1] = waveRgb[1];
            pixels[i + 2] = waveRgb[2];
            pixels[i + 3] = ripple ? 210 : 95;
          } else {
            pixels[i + 3] = 0;
          }
        }
      }
      context.putImageData(image, 0, 0);
    }

    function setPointer(event) {
      const bounds = canvas.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) {
        pointer.current.active = false;
        return;
      }
      pointer.current.x = (event.clientX - bounds.left) / bounds.width * width;
      pointer.current.y = (event.clientY - bounds.top) / bounds.height * height;
      pointer.current.active = true;
    }

    function onClick(event) {
      if (!clickRipple) return;
      const bounds = canvas.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) return;
      setPointer(event);
      pointer.current.ripple = 0;
      const start = performance.now();
      const rippleFrame = (now) => {
        const progress = (now - start) / 5;
        pointer.current.ripple = progress < 28 ? progress : 0;
        if (progress < 28) requestAnimationFrame(rippleFrame);
      };
      requestAnimationFrame(rippleFrame);
    }

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    const deactivatePointer = () => { pointer.current.active = false; };
    window.addEventListener("pointermove", setPointer);
    window.addEventListener("blur", deactivatePointer);
    window.addEventListener("click", onClick);
    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("pointermove", setPointer);
      window.removeEventListener("blur", deactivatePointer);
      window.removeEventListener("click", onClick);
    };
  }, [ditherMode, waveColor, enableMouseInteraction, mouseEffect, clickRipple]);

  return (
    <div className={`dither-layer${intro ? " dither-layer-intro" : ""}`} style={{ backgroundColor }} aria-hidden="true">
      <canvas ref={canvasRef} className="dither-canvas" style={{ "--dither-ink": waveColor }} />
      <div className="dither-vignette" />
    </div>
  );
}
