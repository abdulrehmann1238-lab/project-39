"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

interface LoaderProps {
  onComplete: () => void;
}

export default function Loader({ onComplete }: LoaderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const logoRef = useRef<SVGSVGElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const pillarsRef = useRef<HTMLDivElement>(null);
  const manifestoRef = useRef<HTMLDivElement>(null);
  const [showSkip, setShowSkip] = useState(false);

  useEffect(() => {
    // 1. Particle Background Animation (Canvas)
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    // Particle class
    class Particle {
      x: number;
      y: number;
      radius: number;
      vx: number;
      vy: number;
      alpha: number;
      dAlpha: number;

      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.radius = Math.random() * 2 + 1;
        this.vx = (Math.random() - 0.5) * 0.2;
        this.vy = -(Math.random() * 0.1 + 0.1); // Float upwards slowly
        this.alpha = Math.random() * 0.5 + 0.1;
        this.dAlpha = (Math.random() - 0.5) * 0.005;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;
        this.alpha += this.dAlpha;

        // Fade in and out boundaries
        if (this.alpha <= 0.1 || this.alpha >= 0.7) {
          this.dAlpha = -this.dAlpha;
        }

        // Loop boundaries
        if (this.y < -10) this.y = height + 10;
        if (this.x < -10 || this.x > width + 10) this.x = Math.random() * width;
      }

      draw(c: CanvasRenderingContext2D) {
        c.beginPath();
        c.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        c.fillStyle = `rgba(200, 162, 97, ${this.alpha})`; // Accent gold tint
        c.fill();
      }
    }

    const particles: Particle[] = Array.from({ length: 45 }, () => new Particle());

    const tick = () => {
      ctx.clearRect(0, 0, width, height);
      particles.forEach((p) => {
        p.update();
        p.draw(ctx);
      });
      animationId = requestAnimationFrame(tick);
    };
    tick();

    // Show Skip button after 2 seconds
    const skipTimer = setTimeout(() => setShowSkip(true), 2000);

    // 2. GSAP Cinematic Sequence Timeline
    const tl = gsap.timeline({
      onComplete: () => {
        // Slide up the container
        gsap.to(containerRef.current, {
          yPercent: -100,
          duration: 1.2,
          ease: "power4.inOut",
          onComplete: () => {
            onComplete();
          },
        });
      },
    });

    // Reset styles initial
    gsap.set(logoRef.current, { opacity: 0, scale: 0.85 });
    gsap.set(textRef.current, { opacity: 0, letterSpacing: "0.5em" });
    
    const pillarItems = pillarsRef.current?.children;
    if (pillarItems) {
      gsap.set(pillarItems, { opacity: 0, y: 15 });
    }
    gsap.set(manifestoRef.current, { opacity: 0, y: 10 });

    // Timeline steps
    tl.to(logoRef.current, {
      opacity: 1,
      scale: 1,
      duration: 1.5,
      ease: "power2.out",
    })
    .to(textRef.current, {
      opacity: 1,
      letterSpacing: "0.2em",
      duration: 1.8,
      ease: "power3.out",
    }, "-=0.8");

    if (pillarItems) {
      tl.to(Array.from(pillarItems), {
        opacity: 1,
        y: 0,
        stagger: 0.3,
        duration: 1.0,
        ease: "power2.out",
      }, "-=0.6");
    }

    tl.to(manifestoRef.current, {
      opacity: 0.9,
      y: 0,
      duration: 1.2,
      ease: "power2.out",
    }, "-=0.2")
    .to(containerRef.current, {
      // pause slightly at the final frame
      duration: 0.8,
    });

    // Cleanups
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", handleResize);
      clearTimeout(skipTimer);
      tl.kill();
    };
  }, [onComplete]);

  const handleSkip = () => {
    gsap.killTweensOf(containerRef.current);
    gsap.to(containerRef.current, {
      yPercent: -100,
      duration: 0.8,
      ease: "power3.inOut",
      onComplete: onComplete,
    });
  };

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 w-full h-full bg-warm-cream z-[999] flex flex-col items-center justify-between py-16 px-6 overflow-hidden select-none"
    >
      {/* Background Particles Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />

      {/* Skip Button */}
      {showSkip && (
        <button
          onClick={handleSkip}
          className="absolute top-8 right-8 z-[1000] text-primary/60 hover:text-primary font-sans text-xs uppercase tracking-widest transition-colors duration-300 border border-primary/20 hover:border-primary/60 px-4 py-2 rounded-full cursor-pointer bg-warm-cream/50 backdrop-blur-sm"
        >
          Skip Intro
        </button>
      )}

      {/* Top Margin Spacer */}
      <div />

      {/* Center Logo & Brand Name */}
      <div className="flex flex-col items-center text-center">
        {/* Abstract organic community loop logo */}
        <svg
          ref={logoRef}
          width="80"
          height="80"
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="mb-8"
        >
          <path
            d="M50 15 C30 15, 15 30, 15 50 C15 70, 30 85, 50 85 C70 85, 85 70, 85 50 C85 30, 70 15, 50 15 Z"
            stroke="#1D4A47"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray="4 4"
          />
          <path
            d="M50 30 C39 30, 30 39, 30 50 C30 61, 39 70, 50 70 C61 70, 70 61, 70 50 C70 39, 61 30, 50 30 Z"
            stroke="#C8A261"
            strokeWidth="1.5"
          />
          <circle cx="50" cy="50" r="6" fill="#D17A60" />
        </svg>

        {/* Brand Name */}
        <h1
          ref={textRef}
          className="text-4xl md:text-5xl font-serif text-primary tracking-[0.5em] pl-[0.5em] uppercase font-normal select-none"
        >
          Kindred
        </h1>
      </div>

      {/* Manifesto / Subtext */}
      <div className="flex flex-col items-center max-w-lg text-center gap-8">
        <div
          ref={pillarsRef}
          className="flex items-center gap-4 text-xs font-sans uppercase tracking-[0.2em] text-accent-gold"
        >
          <span>Nurture</span>
          <span className="w-1.5 h-1.5 rounded-full bg-accent-terracotta/40" />
          <span>Educate</span>
          <span className="w-1.5 h-1.5 rounded-full bg-accent-terracotta/40" />
          <span>Elevate</span>
        </div>

        <div
          ref={manifestoRef}
          className="text-warm-charcoal/80 font-serif italic text-base md:text-lg leading-relaxed border-t border-primary/10 pt-6 px-4"
        >
          "The future of our community begins in the hearts and minds of our children."
        </div>
      </div>
    </div>
  );
}
