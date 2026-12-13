import { Children, cloneElement, isValidElement, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./SplitText.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

function splitNode(node, key) {
  if (typeof node === "string") {
    return node.split(/(\s+)/).map((part, index) => (
      /^\s+$/.test(part)
        ? part
        : <span className="split-word" key={`${key}-${index}`}>{part}</span>
    ));
  }
  if (!isValidElement(node)) return node;
  if (node.type === "br" || node.props.children == null) return node;

  return cloneElement(node, {
    children: Children.map(node.props.children, (child, index) => splitNode(child, `${key}-${index}`)),
  });
}

export default function SplitText({ children, trigger = "view", effect = "rise", className = "" }) {
  const textRef = useRef(null);

  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const words = textRef.current.querySelectorAll(".split-word");
    const from = effect === "wave"
      ? { autoAlpha: 0, yPercent: 70, rotateX: -22 }
      : { autoAlpha: 0, yPercent: 55 };
    gsap.fromTo(words, from, {
      autoAlpha: 1,
      yPercent: 0,
      rotateX: 0,
      duration: 0.72,
      ease: "power3.out",
      stagger: effect === "wave" ? { each: 0.07, from: "center" } : 0.045,
      scrollTrigger: trigger === "view" ? {
        trigger: textRef.current,
        start: "top 88%",
        toggleActions: "play reverse play reverse",
      } : undefined,
    });
  }, { scope: textRef });

  return <span className={`split-text split-text-${effect} ${className}`} ref={textRef}>
    {Children.map(children, (child, index) => splitNode(child, `split-${index}`))}
  </span>;
}
