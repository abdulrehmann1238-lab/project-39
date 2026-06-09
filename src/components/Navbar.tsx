"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Volume2, VolumeX } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Magnetic from "@/components/Magnetic";
import { toggleGlobalAudio, subscribeToAudioState } from "@/components/AudioSystem";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Summit", href: "/summit" },
  { name: "Community Series", href: "/community-series" },
  { name: "Impact", href: "/impact" },
  { name: "Resources", href: "/resources" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    
    // Subscribe to sound player state
    const unsubscribe = subscribeToAudioState((playing) => {
      setIsAudioPlaying(playing);
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      unsubscribe();
    };
  }, []);

  // Close mobile menu on page navigation
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  const handleAudioToggle = () => {
    toggleGlobalAudio();
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 ${
          isScrolled
            ? "py-4 bg-warm-cream/90 backdrop-blur-md shadow-sm border-b border-primary/5"
            : "py-6 bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-8 flex items-center justify-between">
          {/* Logo Section */}
          <Magnetic strength={0.25} range={40}>
            <Link href="/" className="flex items-center gap-3 group">
              <svg
                width="32"
                height="32"
                viewBox="0 0 100 100"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="group-hover:rotate-45 transition-transform duration-700"
              >
                <path
                  d="M50 15 C30 15, 15 30, 15 50 C15 70, 30 85, 50 85 C70 85, 85 70, 85 50 C85 30, 70 15, 50 15 Z"
                  stroke="#1D4A47"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeDasharray="6 6"
                />
                <circle cx="50" cy="50" r="10" fill="#C8A261" />
              </svg>
              <span className="text-xl font-serif text-primary tracking-widest uppercase font-medium">
                Kindred
              </span>
            </Link>
          </Magnetic>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Magnetic key={link.name} strength={0.15} range={30}>
                  <Link
                    href={link.href}
                    className={`relative text-xs uppercase tracking-widest font-sans font-medium py-2 transition-colors duration-300 ${
                      isActive ? "text-primary font-bold" : "text-primary/70 hover:text-primary"
                    }`}
                  >
                    {link.name}
                    {isActive && (
                      <motion.span
                        layoutId="activeNavIndicator"
                        className="absolute bottom-0 left-0 w-full h-[1.5px] bg-accent-gold"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </Link>
                </Magnetic>
              );
            })}
          </nav>

          {/* Action Menu (Sound Controls & CTA & Mobile Trigger) */}
          <div className="flex items-center gap-4">
            {/* Ambient Audio Equalizer Button */}
            <Magnetic strength={0.3} range={35}>
              <button
                onClick={handleAudioToggle}
                className="p-2.5 rounded-full border border-primary/15 hover:border-primary/50 text-primary transition-all duration-300 bg-warm-cream/40 flex items-center justify-center cursor-pointer group"
                aria-label={isAudioPlaying ? "Mute ambient audio" : "Unmute ambient audio"}
                data-cursor-text={isAudioPlaying ? "MUTE" : "PLAY SOUND"}
              >
                <div className="flex items-center gap-[3px] h-3 px-1 w-6 justify-center">
                  {isAudioPlaying ? (
                    <>
                      <div className="w-[2px] bg-primary rounded-full h-full animate-eq-bar-1 origin-bottom" />
                      <div className="w-[2px] bg-primary rounded-full h-2/3 animate-eq-bar-2 origin-bottom" style={{ animationDelay: "0.15s" }} />
                      <div className="w-[2px] bg-primary rounded-full h-4/5 animate-eq-bar-3 origin-bottom" style={{ animationDelay: "0.3s" }} />
                      <div className="w-[2px] bg-primary rounded-full h-1/2 animate-eq-bar-4 origin-bottom" style={{ animationDelay: "0.45s" }} />
                    </>
                  ) : (
                    <VolumeX className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 transition-opacity" />
                  )}
                </div>
              </button>
            </Magnetic>

            {/* Quick RSVP Button */}
            <Magnetic strength={0.2} range={30}>
              <Link
                href="/summit"
                className="hidden md:inline-flex btn-premium bg-primary text-warm-cream px-6 py-2.5 rounded-full text-xs uppercase tracking-widest font-sans font-semibold border border-primary hover:bg-transparent hover:text-primary"
              >
                Join Summit
              </Link>
            </Magnetic>

            {/* Hamburger Mobile Menu Trigger */}
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="lg:hidden p-2 text-primary hover:opacity-80 transition-opacity flex items-center justify-center cursor-pointer"
              aria-label="Open menu"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[101] bg-warm-cream flex flex-col justify-between py-12 px-6"
          >
            {/* Mobile Header Menu Bar */}
            <div className="flex items-center justify-between w-full max-w-7xl mx-auto">
              <Link
                href="/"
                className="flex items-center gap-3"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <svg width="28" height="28" viewBox="0 0 100 100" fill="none">
                  <path
                    d="M50 15 C30 15, 15 30, 15 50 C15 70, 30 85, 50 85 C70 85, 85 70, 85 50 C85 30, 70 15, 50 15 Z"
                    stroke="#1D4A47"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeDasharray="6 6"
                  />
                  <circle cx="50" cy="50" r="10" fill="#C8A261" />
                </svg>
                <span className="text-lg font-serif text-primary tracking-widest uppercase font-medium">
                  Kindred
                </span>
              </Link>

              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-2 text-primary hover:opacity-80 transition-opacity flex items-center justify-center cursor-pointer"
                aria-label="Close menu"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Navigation Menu Link List */}
            <nav className="flex flex-col gap-6 items-center text-center my-auto">
              {navLinks.map((link, i) => {
                const isActive = pathname === link.href;
                return (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.08, duration: 0.5, ease: "easeOut" }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`text-xl font-serif tracking-wide transition-colors ${
                        isActive ? "text-accent-gold font-medium" : "text-primary/80 hover:text-primary"
                      }`}
                    >
                      {link.name}
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            {/* Bottom Details Section */}
            <div className="flex flex-col items-center text-center gap-6">
              <Link
                href="/summit"
                onClick={() => setIsMobileMenuOpen(false)}
                className="btn-premium bg-primary text-warm-cream px-8 py-3 rounded-full text-xs uppercase tracking-widest font-sans font-bold w-full max-w-[280px] border border-primary hover:bg-transparent hover:text-primary"
              >
                Join Summit
              </Link>
              <div className="text-[10px] font-sans uppercase tracking-[0.15em] text-primary/40">
                Nurture. Educate. Elevate.
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Embedded EQ Animation Keyframes */}
      <style jsx global>{`
        @keyframes eq-scale {
          0%, 100% { transform: scaleY(0.25); }
          50% { transform: scaleY(1); }
        }
        .animate-eq-bar-1 { animation: eq-scale 1.1s ease-in-out infinite; }
        .animate-eq-bar-2 { animation: eq-scale 0.9s ease-in-out infinite; }
        .animate-eq-bar-3 { animation: eq-scale 1.3s ease-in-out infinite; }
        .animate-eq-bar-4 { animation: eq-scale 0.7s ease-in-out infinite; }
      `}</style>
    </>
  );
}
