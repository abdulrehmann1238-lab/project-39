"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const outlineRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [cursorText, setCursorText] = useState("");

  useEffect(() => {
    // Detect mobile/touch devices
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    if (isTouch) return;

    setIsVisible(true);

    const onMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      
      // Instantly position the center dot
      if (dotRef.current) {
        gsap.to(dotRef.current, {
          x: clientX,
          y: clientY,
          duration: 0.1,
          ease: "power2.out",
        });
      }

      // Smoothly lag the outer outline
      if (outlineRef.current) {
        gsap.to(outlineRef.current, {
          x: clientX,
          y: clientY,
          duration: 0.4,
          ease: "power3.out",
        });
      }
    };

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      
      // Check if target or its parent is interactive
      const isInteractive = 
        target.tagName === "A" || 
        target.tagName === "BUTTON" || 
        target.closest("a") || 
        target.closest("button") || 
        target.classList.contains("clickable") ||
        target.closest(".clickable") ||
        target.hasAttribute("data-cursor");

      if (isInteractive) {
        setIsHovered(true);
        const text = target.getAttribute("data-cursor-text") || target.closest("[data-cursor-text]")?.getAttribute("data-cursor-text");
        if (text) {
          setCursorText(text);
        }
      }
    };

    const onMouseOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const relatedTarget = e.relatedTarget as HTMLElement;
      
      // If we are leaving an interactive element, reset
      const wasInteractive = 
        target.tagName === "A" || 
        target.tagName === "BUTTON" || 
        target.closest("a") || 
        target.closest("button") ||
        target.classList.contains("clickable") ||
        target.closest(".clickable") ||
        target.hasAttribute("data-cursor");

      const isStillInteractive = 
        relatedTarget && 
        (relatedTarget.tagName === "A" || 
         relatedTarget.tagName === "BUTTON" || 
         relatedTarget.closest("a") || 
         relatedTarget.closest("button") ||
         relatedTarget.classList.contains("clickable") ||
         relatedTarget.closest(".clickable") ||
         relatedTarget.hasAttribute("data-cursor"));

      if (wasInteractive && !isStillInteractive) {
        setIsHovered(false);
        setCursorText("");
      }
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseover", onMouseOver);
    window.addEventListener("mouseout", onMouseOut);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseover", onMouseOver);
      window.removeEventListener("mouseout", onMouseOut);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <>
      <div 
        ref={dotRef} 
        className="cursor-dot fixed top-0 left-0 w-2 h-2 bg-primary rounded-full pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2"
      />
      <div 
        ref={outlineRef} 
        className={`cursor-outline fixed top-0 left-0 w-10 h-10 border rounded-full pointer-events-none z-[9998] -translate-x-1/2 -translate-y-1/2 flex items-center justify-center text-[9px] font-sans tracking-widest uppercase text-warm-cream transition-all duration-300 ${
          isHovered 
            ? "border-primary bg-primary/10 w-16 h-16 mix-blend-difference" 
            : "border-primary/30 bg-transparent"
        }`}
      >
        {isHovered && cursorText && (
          <span className="animate-fade-in opacity-80">{cursorText}</span>
        )}
      </div>
    </>
  );
}
