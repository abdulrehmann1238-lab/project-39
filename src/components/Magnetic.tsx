"use client";

import { useEffect, useRef, ReactNode } from "react";
import { gsap } from "gsap";

interface MagneticProps {
  children: ReactNode;
  range?: number;
  strength?: number;
}

export default function Magnetic({ children, range = 50, strength = 0.35 }: MagneticProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const onMouseMove = (e: MouseEvent) => {
      const bounds = el.getBoundingClientRect();
      const elX = bounds.left + bounds.width / 2;
      const elY = bounds.top + bounds.height / 2;

      // Distance between mouse and center of element
      const deltaX = e.clientX - elX;
      const deltaY = e.clientY - elY;
      const distance = Math.hypot(deltaX, deltaY);

      if (distance < range) {
        // Pull towards mouse
        gsap.to(el, {
          x: deltaX * strength,
          y: deltaY * strength,
          duration: 0.3,
          ease: "power2.out",
        });
      } else {
        // Return to center
        gsap.to(el, {
          x: 0,
          y: 0,
          duration: 0.5,
          ease: "elastic.out(1, 0.3)",
        });
      }
    };

    const onMouseLeave = () => {
      gsap.to(el, {
        x: 0,
        y: 0,
        duration: 0.5,
        ease: "elastic.out(1, 0.3)",
      });
    };

    window.addEventListener("mousemove", onMouseMove);
    el.addEventListener("mouseleave", onMouseLeave);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      if (el) {
        el.removeEventListener("mouseleave", onMouseLeave);
      }
    };
  }, [range, strength]);

  return (
    <div ref={containerRef} className="inline-block" style={{ position: "relative" }}>
      {children}
    </div>
  );
}
