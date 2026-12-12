import { useEffect, useRef } from "react";
import "./LaserFlow.css";

export default function LaserFlow({
  surfaceRef,
  beamPosition = 0.6,
  color = "#10b981",
  intensity = 1.8,
  flare = 1.5,
  spread = 1.5,
  spill = 1,
  fog = 0.2,
  dust = 1.6,
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return undefined;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let frame = 0;
    let lastDraw = 0;
    const particles = Array.from({ length: 42 }, (_, index) => ({
      x: (Math.sin(index * 127.1) * 43758.5453) % 1,
      y: (Math.sin(index * 311.7) * 43758.5453) % 1,
      radius: 0.5 + (index % 4) * 0.35,
      phase: index * 1.9,
    })).map((particle) => ({ ...particle, x: Math.abs(particle.x), y: Math.abs(particle.y) }));

    function resize() {
      const bounds = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      canvas.width = Math.max(1, Math.floor(bounds.width * dpr));
      canvas.height = Math.max(1, Math.floor(bounds.height * dpr));
      width = bounds.width;
      height = bounds.height;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function draw(time) {
      if (!reducedMotion) frame = requestAnimationFrame(draw);
      if (!reducedMotion && time - lastDraw < 40) return;
      lastDraw = time;
      context.clearRect(0, 0, width, height);
      const motion = reducedMotion ? 0 : Math.sin(time * 0.00035) * 0.045;
      const sourceX = width * Math.max(0, Math.min(1, beamPosition + motion));
      const sourceY = height * 0.12;
      const targetX = width * (0.44 + motion * 1.8);
      const targetY = height * 0.9;
      const beamGradient = context.createLinearGradient(sourceX, sourceY, targetX, targetY);
      beamGradient.addColorStop(0, "rgba(255,255,255,0)");
      beamGradient.addColorStop(0.38, color);
      beamGradient.addColorStop(1, "rgba(255,255,255,0)");
      context.save();
      context.globalCompositeOperation = "screen";
      context.globalAlpha = Math.min(0.65, intensity * 0.19);
      context.strokeStyle = beamGradient;
      context.lineWidth = Math.max(1, spread * 4);
      context.shadowColor = color;
      context.shadowBlur = 20 * flare;
      context.beginPath();
      context.moveTo(sourceX, sourceY);
      context.quadraticCurveTo(width * (0.85 - motion), height * 0.5, targetX, targetY);
      context.stroke();

      context.globalAlpha = Math.min(0.88, intensity * 0.2);
      context.lineWidth = 1.2;
      context.shadowBlur = 12 * flare;
      context.beginPath();
      context.moveTo(sourceX, sourceY);
      context.quadraticCurveTo(width * (0.85 - motion), height * 0.5, targetX, targetY);
      context.stroke();

      const canvasBounds = canvas.getBoundingClientRect();
      const surfaceBounds = surfaceRef?.current?.getBoundingClientRect();
      if (surfaceBounds) {
        const surfaceLeft = surfaceBounds.left - canvasBounds.left;
        const surfaceTop = surfaceBounds.top - canvasBounds.top;
        const centerX = surfaceLeft + surfaceBounds.width * 0.48;
        const centerY = surfaceTop + surfaceBounds.height * 0.57;
        const radius = Math.max(surfaceBounds.width, surfaceBounds.height) * 0.74;
        const reveal = context.createRadialGradient(centerX, centerY, 0, centerX, centerY, radius);
        reveal.addColorStop(0, color);
        reveal.addColorStop(1, "transparent");
        context.globalAlpha = Math.min(0.16, spill * 0.11);
        context.fillStyle = reveal;
        context.fillRect(surfaceLeft, surfaceTop, surfaceBounds.width, surfaceBounds.height);
      }

      context.globalAlpha = Math.min(0.12, fog * 0.22);
      const fogGlow = context.createRadialGradient(sourceX, height * 0.54, 0, sourceX, height * 0.54, width * 0.52);
      fogGlow.addColorStop(0, color);
      fogGlow.addColorStop(1, "transparent");
      context.fillStyle = fogGlow;
      context.fillRect(0, 0, width, height);

      context.fillStyle = color;
      particles.forEach((particle) => {
        const drift = reducedMotion ? 0 : Math.sin(time * 0.0005 + particle.phase) * 8;
        context.globalAlpha = Math.min(0.65, dust * (0.12 + (Math.sin(time * 0.001 + particle.phase) + 1) * 0.13));
        context.beginPath();
        context.arc(particle.x * width + drift, particle.y * height, particle.radius, 0, Math.PI * 2);
        context.fill();
      });
      context.restore();
    }

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    window.addEventListener("resize", resize);
    draw(0);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, [beamPosition, color, dust, flare, fog, intensity, spill, spread, surfaceRef]);

  return <canvas ref={canvasRef} className="laser-flow" aria-hidden="true" />;
}
