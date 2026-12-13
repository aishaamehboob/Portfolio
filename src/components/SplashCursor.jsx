import { useEffect, useRef } from "react";
import "./SplashCursor.css";

export default function SplashCursor({ rainbow = true, tint = "#A9CDB7", size = 1, force = 1, swirl = 3, trail = 1, clickSplash = true }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const points = [];
    const splashes = [];
    const color = /^#[\da-f]{6}$/i.test(tint) ? tint.slice(1) : "a9cdb7";
    const rgb = [0, 2, 4].map((offset) => Number.parseInt(color.slice(offset, offset + 2), 16)).join(", ");
    let frame = 0;
    let width = 0;
    let height = 0;
    let hue = 0;

    function scheduleDraw() {
      if (!frame) frame = requestAnimationFrame(draw);
    }

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function addPoint(x, y, power = 1) {
      const count = Math.max(2, Math.round(5 * trail));
      for (let index = 0; index < count; index += 1) {
        const angle = (index / count) * Math.PI * 2 + hue * 0.02;
        const speed = (0.3 + Math.random() * 1.2) * force * power;
        points.push({
          x, y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          radius: (8 + Math.random() * 17) * size,
          life: 1,
          rotation: Math.random() * Math.PI * 2,
          hue: (hue + index * 24) % 360,
        });
      }
      scheduleDraw();
    }

    function onPointerMove(event) {
      addPoint(event.clientX, event.clientY);
      hue = (hue + 9) % 360;
    }

    function onClick(event) {
      if (!clickSplash) return;
      splashes.push({ x: event.clientX, y: event.clientY, radius: 3, life: 1, hue });
      addPoint(event.clientX, event.clientY, 2.2);
      scheduleDraw();
    }

    function draw() {
      context.clearRect(0, 0, width, height);
      context.globalCompositeOperation = "lighter";
      for (let index = points.length - 1; index >= 0; index -= 1) {
        const point = points[index];
        point.life -= 0.014;
        point.rotation += 0.012 * swirl;
        point.vx += Math.cos(point.rotation) * 0.008 * swirl;
        point.vy += Math.sin(point.rotation) * 0.008 * swirl;
        point.x += point.vx;
        point.y += point.vy;
        point.vx *= 0.985;
        point.vy *= 0.985;

        if (point.life <= 0) {
          points.splice(index, 1);
          continue;
        }

        const pointColor = rainbow ? `hsla(${point.hue}, 77%, 69%, ${point.life * 0.18})` : `rgba(${rgb}, ${point.life * 0.2})`;
        const gradient = context.createRadialGradient(point.x, point.y, 0, point.x, point.y, point.radius);
        gradient.addColorStop(0, pointColor);
        gradient.addColorStop(1, "transparent");
        context.fillStyle = gradient;
        context.beginPath();
        context.arc(point.x, point.y, point.radius, 0, Math.PI * 2);
        context.fill();
      }

      for (let index = splashes.length - 1; index >= 0; index -= 1) {
        const splash = splashes[index];
        splash.radius += 3.8 * size;
        splash.life -= 0.025;
        if (splash.life <= 0) {
          splashes.splice(index, 1);
          continue;
        }
        context.beginPath();
        context.strokeStyle = rainbow
          ? `hsla(${splash.hue}, 82%, 73%, ${splash.life * 0.6})`
          : `rgba(${rgb}, ${splash.life * 0.6})`;
        context.lineWidth = Math.max(0.5, 2 * splash.life);
        context.arc(splash.x, splash.y, splash.radius, 0, Math.PI * 2);
        context.stroke();
      }
      context.globalCompositeOperation = "source-over";
      if (points.length || splashes.length) frame = requestAnimationFrame(draw);
      else frame = 0;
    }

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("click", onClick);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("click", onClick);
    };
  }, [clickSplash, force, rainbow, size, swirl, tint, trail]);

  return <canvas ref={canvasRef} className="splash-cursor" aria-hidden="true" />;
}
