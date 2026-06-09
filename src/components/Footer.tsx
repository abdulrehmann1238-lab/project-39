"use client";

import { useState } from "react";
import Link from "next/link";
import { Send, ArrowRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import Magnetic from "@/components/Magnetic";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="bg-warm-charcoal text-warm-cream border-t border-primary/10 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 pb-16 border-b border-warm-cream/10">
          
          {/* Brand & Manifesto Column */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <Link href="/" className="flex items-center gap-3">
              <svg width="28" height="28" viewBox="0 0 100 100" fill="none">
                <path
                  d="M50 15 C30 15, 15 30, 15 50 C15 70, 30 85, 50 85 C70 85, 85 70, 85 50 C85 30, 70 15, 50 15 Z"
                  stroke="#FAF8F5"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeDasharray="6 6"
                />
                <circle cx="50" cy="50" r="10" fill="#C8A261" />
              </svg>
              <span className="text-lg font-serif tracking-widest uppercase font-medium text-warm-cream">
                Kindred
              </span>
            </Link>
            
            <p className="text-warm-cream/75 text-sm font-sans leading-relaxed max-w-sm">
              Kindred is a human-centered movement bringing together families, educators, and social leaders to nurture children, unlock educational excellence, and build resilient, connected local communities.
            </p>
            
            <div className="text-[10px] font-sans uppercase tracking-[0.2em] text-accent-gold">
              Nurture. Educate. Elevate.
            </div>
          </div>

          {/* Links Column 1: Ecosystem */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <h4 className="text-xs uppercase tracking-[0.15em] font-sans font-bold text-accent-gold">
              Ecosystem
            </h4>
            <ul className="flex flex-col gap-2.5 text-sm font-sans text-warm-cream/70">
              <li><Link href="/" className="hover:text-warm-cream transition-colors">Home</Link></li>
              <li><Link href="/about" className="hover:text-warm-cream transition-colors">About Movement</Link></li>
              <li><Link href="/summit" className="hover:text-warm-cream transition-colors">Global Summit</Link></li>
              <li><Link href="/community-series" className="hover:text-warm-cream transition-colors">Community Series</Link></li>
              <li><Link href="/impact" className="hover:text-warm-cream transition-colors">Impact & Map</Link></li>
            </ul>
          </div>

          {/* Links Column 2: Portals */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <h4 className="text-xs uppercase tracking-[0.15em] font-sans font-bold text-accent-gold">
              Engagement
            </h4>
            <ul className="flex flex-col gap-2.5 text-sm font-sans text-warm-cream/70">
              <li><Link href="/contact?tab=volunteer" className="hover:text-warm-cream transition-colors">Volunteer</Link></li>
              <li><Link href="/contact?tab=partner" className="hover:text-warm-cream transition-colors">Partnership</Link></li>
              <li><Link href="/careers" className="hover:text-warm-cream transition-colors">Careers</Link></li>
              <li><Link href="/faq" className="hover:text-warm-cream transition-colors">FAQ</Link></li>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <h4 className="text-xs uppercase tracking-[0.15em] font-sans font-bold text-accent-gold">
              Newsletter
            </h4>
            
            <p className="text-warm-cream/70 text-sm font-sans leading-relaxed">
              Subscribe to stay updated with monthly resources, upcoming event announcements, and community stories.
            </p>
            
            <form onSubmit={handleSubscribe} className="relative mt-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="w-full bg-warm-cream/5 border border-warm-cream/15 text-warm-cream placeholder-warm-cream/40 px-5 py-3 rounded-full text-xs font-sans focus:outline-none focus:border-accent-gold focus:ring-1 focus:ring-accent-gold transition-smooth pr-14"
              />
              
              <button
                type="submit"
                className="absolute right-1.5 top-1.5 bg-accent-gold hover:bg-warm-cream hover:text-warm-charcoal text-warm-cream w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 cursor-pointer"
                aria-label="Subscribe"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            <AnimatePresence>
              {subscribed && (
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="text-xs text-accent-gold font-sans italic"
                >
                  Thank you! You are now subscribed to the Kindred newsletter.
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

        {/* Bottom Section */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-10 text-[11px] font-sans text-warm-cream/40 uppercase tracking-widest">
          <div>
            © {new Date().getFullYear()} Kindred. All Rights Reserved.
          </div>
          
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-warm-cream transition-colors">Privacy Policy</Link>
            <span>•</span>
            <Link href="/privacy" className="hover:text-warm-cream transition-colors">Terms of Service</Link>
          </div>
          
          <div className="italic text-accent-gold/60">
            Handcrafted with purpose
          </div>
        </div>

      </div>
    </footer>
  );
}
