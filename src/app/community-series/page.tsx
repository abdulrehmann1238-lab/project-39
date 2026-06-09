"use client";

import { useState } from "react";
import { Search, Calendar, Bookmark, BookmarkCheck, Bell, MapPin, ArrowRight, Heart } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Magnetic from "@/components/Magnetic";

interface EventItem {
  id: string;
  title: string;
  category: "children" | "parents" | "educators" | "all";
  date: string;
  time: string;
  location: string;
  desc: string;
}

const events: EventItem[] = [
  {
    id: "evt-1",
    title: "Nurturing Resilience in Early Childhood Education",
    category: "educators",
    date: "June 24, 2026",
    time: "09:00 AM - 12:00 PM",
    location: "Seattle Hub & Webinar",
    desc: "A curriculum design laboratory focused on early trauma-informed practices and sensory play integration models.",
  },
  {
    id: "evt-2",
    title: "Play-Based Literacy: A Living Room Blueprint",
    category: "parents",
    date: "June 29, 2026",
    time: "03:00 PM - 05:00 PM",
    location: "Austin Hub, Austin TX",
    desc: "Cooperative parent workshop discussing home phonetics setups, reading circles, and vocabulary block games.",
  },
  {
    id: "evt-3",
    title: "Parent-School Alliance Forum",
    category: "parents",
    date: "July 02, 2026",
    time: "06:00 PM - 08:00 PM",
    location: "Denver Hub, Denver CO",
    desc: "A roundtable discussing teacher communication protocols, report card evaluations, and advocacy boards.",
  },
  {
    id: "evt-4",
    title: "Sensory Arts & Collaborative Clay Sculpting",
    category: "children",
    date: "July 05, 2026",
    time: "10:00 AM - 12:00 PM",
    location: "Seattle Hub, Seattle WA",
    desc: "Hands-on structural sculpture workshop for kids aged 4-9, building motor coordination and teamwork.",
  },
  {
    id: "evt-5",
    title: "Early STEM Pathways for Families",
    category: "educators",
    date: "July 08, 2026",
    time: "01:00 PM - 04:00 PM",
    location: "Boston Collective, Boston MA",
    desc: "Training session detailing how to construct simple wooden gears and natural science cabinets inside classrooms.",
  },
  {
    id: "evt-6",
    title: "Saturday Storytelling & Organic Puppet Show",
    category: "children",
    date: "July 12, 2026",
    time: "11:00 AM - 01:00 PM",
    location: "Austin Hub, Austin TX",
    desc: "An organic puppet theatre presenting regional folklore, encouraging active audience participation and play.",
  },
];

export default function CommunitySeriesPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [savedEvents, setSavedEvents] = useState<string[]>([]);
  const [activeAlert, setActiveAlert] = useState<string | null>(null);

  // Toggle saving an event
  const toggleSaveEvent = (id: string) => {
    if (savedEvents.includes(id)) {
      setSavedEvents(savedEvents.filter((item) => item !== id));
    } else {
      setSavedEvents([...savedEvents, id]);
      
      // Flash reminder setup alert
      const eventName = events.find((e) => e.id === id)?.title || "Event";
      setActiveAlert(eventName);
      setTimeout(() => setActiveAlert(null), 3000);
    }
  };

  const filteredEvents = events.filter((e) => {
    const matchesCategory = selectedCategory === "all" || e.category === selectedCategory;
    const matchesSearch = 
      e.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      e.desc.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="pt-24 md:pt-28 flex flex-col gap-16 md:gap-24 pb-20 max-w-7xl mx-auto px-6 md:px-8 w-full relative">
      
      {/* Dynamic Reminder Alert Banner */}
      <AnimatePresence>
        {activeAlert && (
          <motion.div
            initial={{ opacity: 0, y: -50, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: -50, x: "-50%" }}
            className="fixed top-28 left-1/2 z-[500] bg-primary text-warm-cream border border-accent-gold/30 px-6 py-3.5 rounded-full text-xs font-sans font-bold flex items-center gap-2.5 shadow-xl whitespace-nowrap"
          >
            <Bell className="w-4 h-4 text-accent-gold animate-bounce" />
            <span>Reminder set for "{activeAlert.split(":")[0]}"</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 1. HEADER SECTION */}
      <section className="max-w-4xl flex flex-col gap-6">
        <span className="editorial-subtitle text-xs text-accent-gold font-bold">Local Operations</span>
        <h1 className="editorial-title text-4xl sm:text-5xl md:text-6xl text-primary leading-tight">
          Community Series
        </h1>
        <p className="text-sm md:text-base font-sans text-primary/80 leading-relaxed max-w-2xl">
          Monthly local workshops, family check-ins, and educator symposiums hosted across our regional hubs. Discover agendas, bookmark schedules, and join local circles.
        </p>
      </section>

      {/* 2. DIRECTORY TOOLS: CATEGORY SWITCHER & SEARCH BAR */}
      <section className="flex flex-col md:flex-row gap-4 justify-between items-center bg-warm-stone/40 border border-primary/5 rounded-3xl p-4">
        
        {/* Category Toggles */}
        <div className="flex flex-wrap gap-2 w-full md:w-auto">
          {["all", "children", "parents", "educators"].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-sans font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? "bg-primary text-warm-cream"
                  : "text-primary/70 hover:text-primary hover:bg-warm-stone/50"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search Bar Input */}
        <div className="relative w-full md:w-80">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search workshops..."
            className="w-full bg-warm-cream border border-primary/10 rounded-full py-2.5 pl-10 pr-4 text-xs font-sans text-primary focus:outline-none focus:border-accent-gold"
          />
          <Search className="absolute left-3.5 top-3 w-4 h-4 text-primary/45" />
        </div>

      </section>

      {/* 3. EVENT GRID & MY SCHEDULE SIDEBAR */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Event List column */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          {filteredEvents.length > 0 ? (
            filteredEvents.map((evt) => {
              const isSaved = savedEvents.includes(evt.id);
              return (
                <div
                  key={evt.id}
                  className="border border-primary/5 bg-warm-cream rounded-3xl p-6 md:p-8 hover:shadow-sm transition-smooth flex flex-col justify-between"
                >
                  <div className="flex flex-col gap-4">
                    
                    {/* Event tags & metadata */}
                    <div className="flex items-center justify-between">
                      <span className={`text-[10px] font-sans font-bold uppercase tracking-widest px-3 py-1 rounded-full ${
                        evt.category === "children" 
                          ? "bg-accent-terracotta/10 text-accent-terracotta" 
                          : evt.category === "parents" 
                          ? "bg-accent-gold/10 text-accent-gold" 
                          : "bg-primary/10 text-primary"
                      }`}>
                        {evt.category}
                      </span>
                      
                      <button
                        onClick={() => toggleSaveEvent(evt.id)}
                        className="p-2 border border-primary/10 hover:border-primary/40 text-primary rounded-full transition-colors cursor-pointer flex items-center justify-center bg-warm-cream/40"
                        title={isSaved ? "Remove from My Schedule" : "Add to My Schedule"}
                      >
                        {isSaved ? (
                          <BookmarkCheck className="w-4 h-4 text-accent-gold fill-accent-gold" />
                        ) : (
                          <Bookmark className="w-4 h-4 opacity-65" />
                        )}
                      </button>
                    </div>

                    <h3 className="text-lg md:text-xl font-serif text-primary">
                      {evt.title}
                    </h3>
                    
                    <p className="text-xs font-sans text-primary/75 leading-relaxed">
                      {evt.desc}
                    </p>

                  </div>

                  <div className="border-t border-primary/5 pt-6 mt-6 flex flex-wrap gap-4 items-center justify-between text-xs font-sans text-primary/60">
                    <div className="flex gap-4">
                      <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5 text-accent-gold" /> {evt.date}</span>
                      <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-accent-terracotta" /> {evt.location}</span>
                    </div>

                    <button className="text-[10px] font-sans font-bold uppercase tracking-widest text-primary hover:text-accent-gold flex items-center gap-1">
                      RSVP Workshop <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="border border-dashed border-primary/15 rounded-3xl p-12 text-center bg-warm-sand/10">
              <span className="text-sm font-sans text-primary/50">No workshops found matching your filters.</span>
            </div>
          )}
        </div>

        {/* Schedule widget sidebar column */}
        <div className="lg:col-span-4 lg:sticky lg:top-28">
          <div className="bg-warm-sand/50 border border-primary/5 rounded-3xl p-6 flex flex-col gap-6">
            <div>
              <h3 className="font-serif text-base text-primary">My Schedule</h3>
              <p className="text-[10px] font-sans text-primary/50 uppercase tracking-widest mt-1">Bookmarked Events</p>
            </div>

            {savedEvents.length > 0 ? (
              <div className="flex flex-col gap-4">
                {savedEvents.map((id) => {
                  const evt = events.find((e) => e.id === id);
                  if (!evt) return null;
                  return (
                    <div key={evt.id} className="border border-primary/5 bg-warm-cream rounded-2xl p-4 flex flex-col gap-2 relative group hover:shadow-xs transition-smooth">
                      <div className="text-[9px] font-mono text-accent-gold font-bold uppercase">
                        {evt.date}
                      </div>
                      <h4 className="text-xs font-serif font-bold text-primary leading-snug">
                        {evt.title}
                      </h4>
                      <button
                        onClick={() => toggleSaveEvent(evt.id)}
                        className="text-[9px] uppercase tracking-widest text-accent-terracotta font-sans font-bold border-b border-accent-terracotta/20 hover:border-accent-terracotta self-start mt-1 cursor-pointer"
                      >
                        Remove Pass
                      </button>
                    </div>
                  );
                })}
                
                <button className="btn-premium w-full bg-primary text-warm-cream py-3 rounded-full text-xs font-bold font-sans uppercase tracking-widest mt-4 border border-primary hover:bg-transparent hover:text-primary cursor-pointer flex items-center justify-center">
                  Register Saved Passes <ArrowRight className="ml-2 w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="border border-dashed border-primary/10 rounded-2xl p-8 text-center text-xs font-sans text-primary/45">
                <span>Bookmarked workshops will populate here for registration shortcuts.</span>
              </div>
            )}
          </div>
        </div>

      </section>

    </div>
  );
}
