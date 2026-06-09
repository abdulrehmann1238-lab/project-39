"use client";

import { useState } from "react";
import Image from "next/image";
import { Ticket, Calendar, MapPin, ArrowRight, Layers, Users, HelpCircle, Check, Star } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import FormModal from "@/components/FormModal";
import Magnetic from "@/components/Magnetic";

interface Session {
  time: string;
  title: string;
  speaker: string;
  track: "policy" | "practice" | "innovation";
  desc: string;
}

const agendaData: Record<number, Session[]> = {
  1: [
    {
      time: "09:00 AM - 10:30 AM",
      title: "Opening Plenary: Systemic Childhood Capital",
      speaker: "Jane & Clarissa Montgomery",
      track: "policy",
      desc: "An introduction to early infrastructure deficits and the Kindred connection model framework.",
    },
    {
      time: "11:00 AM - 12:30 PM",
      title: "Neurological Milestones in Play-Based Environments",
      speaker: "Dr. Marcus Vance",
      track: "innovation",
      desc: "Longitudinal insights from early neurobiology mapping child social engagement scores.",
    },
    {
      time: "02:00 PM - 03:30 PM",
      title: "Educator Empowerment & Classrooms Partnerships",
      speaker: "Sarah Jenkins, M.Ed.",
      track: "practice",
      desc: "Blueprints for teachers to align local tutoring models with classroom requirements.",
    },
  ],
  2: [
    {
      time: "09:30 AM - 11:00 AM",
      title: "Municipal Social Budgets & Decentralized Hubs",
      speaker: "Elena Rostova & Guest Panelists",
      track: "policy",
      desc: "Navigating local civic financing systems to establish municipal funding allocations for childhood spaces.",
    },
    {
      time: "11:30 AM - 01:00 PM",
      title: "Designing Nurturing Interior Spaces",
      speaker: "Special Guest Architect",
      track: "innovation",
      desc: "How structural, physical environments and wooden play resources alter cognitive safety signals.",
    },
    {
      time: "02:30 PM - 04:00 PM",
      title: "Scaling Volunteer Networks Without Administrative Bloat",
      speaker: "David K. Chen",
      track: "practice",
      desc: "Practical operational blueprints utilizing digital portals, peer coaching, and local check-ins.",
    },
  ],
  3: [
    {
      time: "10:00 AM - 11:30 AM",
      title: "Closing Panel: Future Foundations",
      speaker: "Kindred Regional Hub Directors",
      track: "policy",
      desc: "A roundtable discussing future metrics, regional policy initiatives, and national expansions.",
    },
    {
      time: "01:00 PM - 02:30 PM",
      title: "Workshop: Building Your Local Kindred Charter",
      speaker: "Ecosystem Coordinators",
      track: "practice",
      desc: "A hands-on workspace for attendees to map out a charter and apply for seedling grants.",
    },
  ],
};

export default function SummitPage() {
  const [activeDay, setActiveDay] = useState(1);
  
  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalTicketType, setModalTicketType] = useState("general");

  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const faqs = [
    {
      q: "Who is the Kindred Summit designed for?",
      a: "The summit is tailored for educators, developmental psychologists, early education directors, community organizers, local policy makers, and parents interested in creating structured childhood hubs.",
    },
    {
      q: "Are virtual attendance passes available?",
      a: "Yes, our Educator Grant and General Admission passes include live broadcast streams, access to visual slide decks, and participation in Digital Q&A forums.",
    },
    {
      q: "How does the Educator Grant system work?",
      a: "Grassroots organizers, public school teachers, and non-profit operators can apply for the Free Grant Pass. This tier receives full forum entry, workshop materials, and local hub mentorship credits.",
    },
    {
      q: "What is the policy for ticket transfers?",
      a: "Tickets can be transferred to another attendee at no additional charge up to 7 days before the event. Simply email the team with your registration code.",
    },
  ];

  const handleBookTicket = (type: string) => {
    setModalTicketType(type);
    setIsModalOpen(true);
  };

  return (
    <div className="pt-24 md:pt-28 flex flex-col gap-20 md:gap-32 pb-20 max-w-7xl mx-auto px-6 md:px-8 w-full">
      
      {/* 1. HERO HEADER */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 flex flex-col gap-6">
          <span className="editorial-subtitle text-xs text-accent-gold font-bold">Thought Leadership</span>
          <h1 className="editorial-title text-4xl sm:text-6xl text-primary leading-tight">
            Kindred Global <br />
            Summit 2026
          </h1>
          <p className="text-sm md:text-base font-sans text-primary/80 leading-relaxed max-w-2xl">
            A three-day landmark symposium bringing together 400 national leaders, researchers, and family organizers to discuss policy alignments, clinical innovations, and childhood resilient metrics.
          </p>
          
          <div className="flex flex-wrap gap-6 items-center text-xs font-sans text-primary/60 mt-2">
            <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4 text-accent-gold" /> August 12 - 14, 2026</span>
            <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4 text-accent-terracotta" /> The Forum Hall, Austin TX</span>
          </div>
        </div>

        {/* Hero Image */}
        <div className="lg:col-span-5 relative aspect-[16/10] rounded-[32px] overflow-hidden shadow-lg border border-primary/5 group">
          <Image
            src="/images/summit_hall.png"
            alt="Modern premium architectural forum hall"
            fill
            className="object-cover transition-transform duration-[4000ms] group-hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-primary/10" />
        </div>
      </section>

      {/* 2. REGISTRATION EXPERIENCE / PASSES */}
      <section className="flex flex-col gap-10">
        <div className="text-center max-w-xl mx-auto flex flex-col gap-3">
          <span className="editorial-subtitle text-xs text-accent-gold font-bold">Pass Pricing</span>
          <h2 className="editorial-title text-2xl md:text-4xl text-primary">
            Select your Summit Pass
          </h2>
          <p className="text-xs font-sans text-primary/70">
            Every pass purchases direct grants for local educational groups. Bookings include interactive checkout models.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1: General */}
          <div className="border border-primary/5 bg-warm-cream rounded-3xl p-6 md:p-8 flex flex-col justify-between hover:shadow-md transition-smooth relative">
            <div className="flex flex-col gap-6">
              <div>
                <h3 className="text-lg font-serif text-primary font-bold">General Admission</h3>
                <p className="text-[10px] font-sans text-accent-gold uppercase tracking-widest font-bold mt-1">Single Registration</p>
              </div>
              <div className="text-3xl font-serif text-primary font-bold">$149</div>
              
              <ul className="flex flex-col gap-3 text-xs font-sans text-primary/75 border-t border-primary/5 pt-6">
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-accent-gold" /> Three-day access to all keynote sessions</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-accent-gold" /> Digital slide decks & research papers</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-accent-gold" /> Post-symposium networking cocktails</li>
              </ul>
            </div>
            
            <button
              onClick={() => handleBookTicket("general")}
              className="btn-premium w-full bg-primary text-warm-cream py-3.5 rounded-full text-xs font-bold font-sans uppercase tracking-widest mt-8 border border-primary hover:bg-transparent hover:text-primary cursor-pointer"
            >
              Book General Pass
            </button>
          </div>

          {/* Card 2: VIP */}
          <div className="border border-accent-gold bg-warm-sand/40 rounded-3xl p-6 md:p-8 flex flex-col justify-between hover:shadow-md transition-smooth relative shadow-sm">
            <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-accent-gold text-warm-charcoal text-[9px] uppercase tracking-widest font-bold px-3 py-1 rounded-full border border-accent-gold">
              Highly Recommended
            </span>
            <div className="flex flex-col gap-6">
              <div>
                <h3 className="text-lg font-serif text-primary font-bold">VIP Leadership Pass</h3>
                <p className="text-[10px] font-sans text-accent-terracotta uppercase tracking-widest font-bold mt-1">Ecosystem Leadership</p>
              </div>
              <div className="text-3xl font-serif text-primary font-bold">$399</div>
              
              <ul className="flex flex-col gap-3 text-xs font-sans text-primary/75 border-t border-accent-gold/20 pt-6">
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-accent-gold" /> Premium front-row reserved seating</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-accent-gold" /> Invitation to Founder's Board dinner</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-accent-gold" /> Private Q&A roundtable with speakers</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-accent-gold" /> Printed editorial program book</li>
              </ul>
            </div>
            
            <button
              onClick={() => handleBookTicket("vip")}
              className="btn-premium w-full bg-primary text-warm-cream py-3.5 rounded-full text-xs font-bold font-sans uppercase tracking-widest mt-8 border border-primary hover:bg-transparent hover:text-primary cursor-pointer"
            >
              Book Leadership Pass
            </button>
          </div>

          {/* Card 3: Grant */}
          <div className="border border-primary/5 bg-warm-cream rounded-3xl p-6 md:p-8 flex flex-col justify-between hover:shadow-md transition-smooth relative">
            <div className="flex flex-col gap-6">
              <div>
                <h3 className="text-lg font-serif text-primary font-bold">Educator Grant Pass</h3>
                <p className="text-[10px] font-sans text-accent-blue uppercase tracking-widest font-bold mt-1">Community Action</p>
              </div>
              <div className="text-3xl font-serif text-primary font-bold">Free</div>
              
              <ul className="flex flex-col gap-3 text-xs font-sans text-primary/75 border-t border-primary/5 pt-6">
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-accent-gold" /> Access to early educator panels</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-accent-gold" /> Workshop materials & printable guides</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-accent-gold" /> Application criteria for seed grants</li>
              </ul>
            </div>
            
            <button
              onClick={() => handleBookTicket("educator")}
              className="btn-premium w-full border border-primary/25 text-primary py-3.5 rounded-full text-xs font-bold font-sans uppercase tracking-widest mt-8 hover:border-primary cursor-pointer"
            >
              Apply For Grant Pass
            </button>
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE AGENDA DIRECTORY */}
      <section className="flex flex-col gap-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col gap-3 max-w-xl">
            <span className="editorial-subtitle text-xs text-accent-gold font-bold">The Agenda</span>
            <h2 className="editorial-title text-2xl md:text-4xl text-primary">
              Forum Sessions Timeline
            </h2>
          </div>

          {/* Day Toggles */}
          <div className="flex gap-2 bg-warm-stone/40 border border-primary/5 rounded-full p-1.5 self-start md:self-auto">
            {[1, 2, 3].map((day) => (
              <button
                key={day}
                onClick={() => setActiveDay(day)}
                className={`px-5 py-2.5 rounded-full text-xs font-sans font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                  activeDay === day 
                    ? "bg-primary text-warm-cream" 
                    : "text-primary/70 hover:text-primary"
                }`}
              >
                Day {day}
              </button>
            ))}
          </div>
        </div>

        {/* Sessions list */}
        <div className="flex flex-col gap-6">
          {agendaData[activeDay].map((session, i) => (
            <motion.div
              key={session.title}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="border border-primary/5 bg-warm-cream rounded-3xl p-6 md:p-8 flex flex-col md:flex-row gap-6 items-start justify-between hover:shadow-sm"
            >
              <div className="flex flex-col gap-2 max-w-2xl">
                <span className="text-[10px] font-sans font-mono tracking-widest text-primary/45 uppercase">
                  {session.time}
                </span>
                
                <h4 className="text-base md:text-lg font-serif font-medium text-primary">
                  {session.title}
                </h4>
                
                <p className="text-xs font-sans text-primary/70 leading-relaxed mt-1">
                  {session.desc}
                </p>
                
                <div className="text-[10px] font-sans text-primary/50 uppercase tracking-widest mt-1">
                  Moderator: {session.speaker}
                </div>
              </div>

              {/* Session Track Indicator badge */}
              <div className="self-stretch flex items-center md:pl-6 border-l border-primary/5">
                <span className={`text-[9px] uppercase tracking-widest font-bold px-3 py-1.5 rounded-full border ${
                  session.track === "policy" 
                    ? "border-accent-gold text-accent-gold bg-accent-gold/5" 
                    : session.track === "innovation" 
                    ? "border-accent-terracotta text-accent-terracotta bg-accent-terracotta/5" 
                    : "border-primary text-primary bg-primary/5"
                }`}>
                  {session.track}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 4. SYMPOSIUM SPEAKERS SECTION */}
      <section className="flex flex-col gap-10">
        <div className="max-w-xl flex flex-col gap-3">
          <span className="editorial-subtitle text-xs text-accent-gold font-bold">Presenters</span>
          <h2 className="editorial-title text-2xl md:text-4xl text-primary">
            Keynote Speakers
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="flex flex-col items-center text-center gap-3">
            <div className="w-24 h-24 rounded-full bg-accent-gold/20 flex items-center justify-center font-serif text-primary text-2xl font-bold border border-primary/5 shadow-sm">
              J
            </div>
            <div>
              <h4 className="text-xs font-bold font-sans uppercase tracking-wider text-primary">Jane Montgomery</h4>
              <p className="text-[9px] font-sans text-primary/50 uppercase tracking-widest">Co-Founder, Kindred</p>
            </div>
          </div>
          <div className="flex flex-col items-center text-center gap-3">
            <div className="w-24 h-24 rounded-full bg-accent-terracotta/20 flex items-center justify-center font-serif text-primary text-2xl font-bold border border-primary/5 shadow-sm">
              M
            </div>
            <div>
              <h4 className="text-xs font-bold font-sans uppercase tracking-wider text-primary">Dr. Marcus Vance</h4>
              <p className="text-[9px] font-sans text-primary/50 uppercase tracking-widest">Research Director</p>
            </div>
          </div>
          <div className="flex flex-col items-center text-center gap-3">
            <div className="w-24 h-24 rounded-full bg-primary/15 flex items-center justify-center font-serif text-primary text-2xl font-bold border border-primary/5 shadow-sm">
              E
            </div>
            <div>
              <h4 className="text-xs font-bold font-sans uppercase tracking-wider text-primary">Elena Rostova</h4>
              <p className="text-[9px] font-sans text-primary/50 uppercase tracking-widest">Austin Coordinator</p>
            </div>
          </div>
          <div className="flex flex-col items-center text-center gap-3">
            <div className="w-24 h-24 rounded-full bg-accent-blue/20 flex items-center justify-center font-serif text-primary text-2xl font-bold border border-primary/5 shadow-sm">
              D
            </div>
            <div>
              <h4 className="text-xs font-bold font-sans uppercase tracking-wider text-primary">David K. Chen</h4>
              <p className="text-[9px] font-sans text-primary/50 uppercase tracking-widest">Operations Advisor</p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. SUMMIT FAQS */}
      <section className="flex flex-col gap-10 max-w-4xl mx-auto w-full">
        <div className="text-center flex flex-col gap-3">
          <span className="editorial-subtitle text-xs text-accent-gold font-bold">Information</span>
          <h2 className="editorial-title text-2xl md:text-4xl text-primary">
            Symposium FAQ
          </h2>
        </div>

        <div className="flex flex-col gap-4 border-t border-primary/10 pt-4">
          {faqs.map((faq, idx) => {
            const isFaqActive = activeFaq === idx;
            return (
              <div key={idx} className="border-b border-primary/5 pb-4">
                <button
                  onClick={() => setActiveFaq(isFaqActive ? null : idx)}
                  className="w-full flex items-center justify-between text-left py-2 font-serif text-sm md:text-base text-primary hover:text-accent-gold transition-colors duration-300 cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <span className={`text-lg transition-transform duration-300 ${isFaqActive ? "rotate-45 text-accent-gold" : ""}`}>+</span>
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
          })}
        </div>
      </section>

      {/* Transactional checkout modal */}
      <FormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        type="ticket"
        metadata={{ ticketType: modalTicketType }}
      />

    </div>
  );
}
