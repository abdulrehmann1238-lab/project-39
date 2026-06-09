"use client";

import Link from "next/link";
import { ArrowLeft, Home, BookOpen, Calendar } from "lucide-react";
import Magnetic from "@/components/Magnetic";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-warm-cream flex flex-col justify-center items-center px-6 text-center select-none">
      
      {/* Abstract loop logo */}
      <svg width="48" height="48" viewBox="0 0 100 100" fill="none" className="mb-8 opacity-45">
        <path
          d="M50 15 C30 15, 15 30, 15 50 C15 70, 30 85, 50 85 C70 85, 85 70, 85 50 C85 30, 70 15, 50 15 Z"
          stroke="#1D4A47"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="4 4"
        />
        <circle cx="50" cy="50" r="8" fill="#D17A60" />
      </svg>

      <span className="editorial-subtitle text-xs text-accent-gold font-bold">Error 404</span>
      
      <h1 className="editorial-title text-4xl sm:text-5xl text-primary mt-3 mb-4">
        Lost at home.
      </h1>
      
      <p className="text-xs sm:text-sm font-sans text-primary/70 max-w-md leading-relaxed mb-8">
        It seems the door you opened leads to an empty room. Let's guide you back to the main family hall or help you find your way around.
      </p>

      {/* Navigation paths */}
      <div className="flex flex-wrap gap-4 justify-center max-w-lg">
        <Magnetic strength={0.15} range={25}>
          <Link
            href="/"
            className="btn-premium bg-primary text-warm-cream px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest font-sans border border-primary hover:bg-transparent hover:text-primary"
          >
            <Home className="w-4 h-4 mr-2" /> Go Home
          </Link>
        </Magnetic>

        <Magnetic strength={0.15} range={25}>
          <Link
            href="/about"
            className="btn-premium border border-primary/20 text-primary px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest font-sans hover:border-primary"
          >
            <BookOpen className="w-4 h-4 mr-2" /> About Movement
          </Link>
        </Magnetic>

        <Magnetic strength={0.15} range={25}>
          <Link
            href="/summit"
            className="btn-premium border border-primary/20 text-primary px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest font-sans hover:border-primary"
          >
            <Calendar className="w-4 h-4 mr-2" /> Summit Pass
          </Link>
        </Magnetic>
      </div>

    </div>
  );
}
