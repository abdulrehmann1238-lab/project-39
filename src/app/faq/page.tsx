"use client";

import { useState } from "react";
import { Search, HelpCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface FaqItem {
  q: string;
  a: string;
  category: "general" | "summit" | "workshops" | "grants";
}

const faqs: FaqItem[] = [
  {
    category: "general",
    q: "What is Kindred and what is its main goal?",
    a: "Kindred is a human-centered movement bringing together families, educators, and social leaders to nurture children, unlock educational excellence, and build resilient, connected local communities. We design physical early-learning resources, host workshops, and issue community development grants.",
  },
  {
    category: "general",
    q: "How can I start a local hub in my town?",
    a: "Starting a hub begins by forming a seedling board composed of parents and early educators. You can download our 'Hub Blueprint Guide' in the Resource Center and submit a partnership inquiry form. Once reviewed, our committee provides brand assets, curriculum toolkits, and mentor guidelines.",
  },
  {
    category: "summit",
    q: "Where is the 2026 Summit hosted and what are the dates?",
    a: "The Kindred Global Summit 2026 takes place from August 12 to 14 at The Forum Hall in Austin, Texas. Attendance is limited to 400 spots to foster intimate, high-impact sessions.",
  },
  {
    category: "summit",
    q: "Who should apply for the Educator Grant Pass?",
    a: "Public school educators, grassroots community organizers, and non-profit leaders working directly in childhood support systems are encouraged to apply for the free Grant Pass. It includes full access to all panels and curriculum kits.",
  },
  {
    category: "workshops",
    q: "Are the Community Series events free to attend?",
    a: "Yes. All local workshops under our Community Series are entirely free for families and teachers. Booking a ticket in advance secures parent-guided kits and childcare spots during the panels.",
  },
  {
    category: "grants",
    q: "What types of initiatives do the Kindred Grants support?",
    a: "We distribute grants to early childhood libraries, sensory play initiatives, localized tutoring networks, and parental coaching associations. Applications are evaluated based on community integration and alignment with our charter.",
  },
];

export default function FaqPage() {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCat, setSelectedCat] = useState("all");

  const filteredFaqs = faqs.filter((faq) => {
    const matchesCat = selectedCat === "all" || faq.category === selectedCat;
    const matchesSearch = 
      faq.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.a.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="pt-24 md:pt-28 flex flex-col gap-16 md:gap-24 pb-20 max-w-4xl mx-auto px-6 w-full">
      
      {/* 1. EDITORIAL HEADER */}
      <section className="text-center flex flex-col gap-6 items-center">
        <span className="editorial-subtitle text-xs text-accent-gold font-bold">Frequently Asked Questions</span>
        <h1 className="editorial-title text-4xl sm:text-5xl text-primary leading-tight">
          How can we help?
        </h1>
        <p className="text-xs md:text-sm font-sans text-primary/75 leading-relaxed max-w-lg">
          Search our knowledge base or browse by category. If you can't find an answer, feel free to send a direct message on our contact page.
        </p>
      </section>

      {/* 2. SEARCH BAR & CATEGORIES */}
      <section className="flex flex-col gap-6 items-center w-full">
        {/* Search */}
        <div className="relative w-full max-w-md">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search questions or keywords..."
            className="w-full bg-warm-cream border border-primary/10 rounded-full py-3.5 pl-12 pr-4 text-xs font-sans text-primary focus:outline-none focus:border-accent-gold focus:ring-1 focus:ring-accent-gold"
          />
          <Search className="absolute left-4.5 top-3.5 w-4.5 h-4.5 text-primary/45" />
        </div>

        {/* Category switcher */}
        <div className="flex flex-wrap justify-center gap-1.5 bg-warm-stone/40 border border-primary/5 rounded-full p-1">
          {["all", "general", "summit", "workshops", "grants"].map((cat) => (
            <button
              key={cat}
              onClick={() => { setSelectedCat(cat); setActiveIdx(null); }}
              className={`px-4 py-2 rounded-full text-[10px] font-sans font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                selectedCat === cat
                  ? "bg-primary text-warm-cream"
                  : "text-primary/70 hover:text-primary hover:bg-warm-stone/30"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* 3. ACCORDION FAQs LIST */}
      <section className="flex flex-col gap-4 border-t border-primary/10 pt-4 w-full">
        {filteredFaqs.length > 0 ? (
          filteredFaqs.map((faq, idx) => {
            const isFaqActive = activeIdx === idx;
            return (
              <div key={idx} className="border-b border-primary/5 pb-4">
                <button
                  onClick={() => setActiveIdx(isFaqActive ? null : idx)}
                  className="w-full flex items-center justify-between text-left py-3 font-serif text-sm md:text-base text-primary hover:text-accent-gold transition-colors duration-300 cursor-pointer"
                >
                  <span className="pr-4">{faq.q}</span>
                  <span className={`text-xl transition-transform duration-300 shrink-0 ${isFaqActive ? "rotate-45 text-accent-gold" : ""}`}>+</span>
                </button>

                <AnimatePresence>
                  {isFaqActive && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <p className="text-xs md:text-sm font-sans text-primary/70 leading-relaxed pr-6 mt-1 pb-2">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })
        ) : (
          <div className="border border-dashed border-primary/10 rounded-2xl p-12 text-center text-xs font-sans text-primary/45">
            <span>No FAQs match your search query. Try typing 'hub' or 'pass'.</span>
          </div>
        )}
      </section>

    </div>
  );
}
