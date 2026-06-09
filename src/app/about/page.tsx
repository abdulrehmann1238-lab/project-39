"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Star, Heart, Check, Users, Sparkles, BookOpen } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Magnetic from "@/components/Magnetic";

interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  qualifications: string;
  initial: string;
  bg: string;
}

const team: TeamMember[] = [
  {
    id: "tm-1",
    name: "Jane Montgomery",
    role: "Co-Founder & Education Lead",
    bio: "Jane has spent 15 years developing early childhood literacy models. Formerly a senior curriculum developer at Seattle Public Schools, she chairs the Kindred educational council.",
    qualifications: "M.Ed. Harvard Graduate School of Education",
    initial: "J",
    bg: "bg-accent-gold/20",
  },
  {
    id: "tm-2",
    name: "Clarissa Montgomery",
    role: "Co-Founder & Director of Partnerships",
    bio: "Clarissa oversees strategic alignment, regional hub setups, and public policy partnerships. She previously served as an advisor for municipal social programs in Oregon.",
    qualifications: "B.A. Public Policy, Stanford University",
    initial: "C",
    bg: "bg-accent-terracotta/20",
  },
  {
    id: "tm-3",
    name: "Dr. Marcus Vance",
    role: "Research Director",
    bio: "Marcus conducts longitudinal assessments on play-based communities. His studies focus on how local tutoring and parent circles affect child emotional resilience scores.",
    qualifications: "Ph.D. Neurobiology, University of Washington",
    initial: "M",
    bg: "bg-primary/15",
  },
  {
    id: "tm-4",
    name: "Sarah Jenkins, M.Ed.",
    role: "Curriculum Coordinator",
    bio: "Sarah designs standard curricula for the Community Series, helping local hub coordinators execute tutoring models with high pedagogical alignment.",
    qualifications: "M.Ed. Early Childhood Development, UT Austin",
    initial: "S",
    bg: "bg-accent-blue/25",
  },
];

export default function AboutPage() {
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);

  const values = [
    {
      icon: <Heart className="w-5 h-5 text-accent-terracotta" />,
      title: "Human Scale Integration",
      desc: "Every resource we build is meant to be held, talked about, or experienced in physical spaces. We reject standard digital-only learning vectors.",
    },
    {
      icon: <Sparkles className="w-5 h-5 text-accent-gold" />,
      title: "Beautiful Utility",
      desc: "Design is not a decorative afterthought; it is a profound signal of trust and respect. If early learning materials are beautiful, kids cherish them.",
    },
    {
      icon: <BookOpen className="w-5 h-5 text-primary" />,
      title: "Child-First Pedagogies",
      desc: "Education is not an assembly line. We organize play-based structures that allow children to direct their curiosities while building core motor skills.",
    },
    {
      icon: <Users className="w-5 h-5 text-accent-blue" />,
      title: "Resilient Social Capital",
      desc: "We support parent alignment as heavily as child schooling. Strong, connected parents create naturally secure, nurturing environments.",
    },
  ];

  return (
    <div className="pt-24 md:pt-28 flex flex-col gap-20 md:gap-32 pb-20 max-w-7xl mx-auto px-6 md:px-8 w-full">
      
      {/* 1. EDITORIAL HEADER */}
      <section className="max-w-4xl flex flex-col gap-6">
        <span className="editorial-subtitle text-xs text-accent-gold font-bold">Our Manifesto</span>
        <h1 className="editorial-title text-4xl sm:text-5xl md:text-6xl text-primary leading-tight">
          We believe childhood is a shared, beautiful commitment.
        </h1>
        <p className="text-sm md:text-base font-sans text-primary/80 leading-relaxed max-w-2xl">
          Kindred was built to reverse the isolation of modern parenting and early schooling. We design physical resources, regional workshops, and national summits to unify families and educators under one human-centered movement.
        </p>
      </section>

      {/* 2. THE STORY / JOURNEY */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        <div className="lg:col-span-5 relative aspect-[4/5] rounded-[32px] overflow-hidden shadow-lg border border-primary/5 group">
          <Image
            src="/images/community_learning.png"
            alt="Child learning inside wooden classroom with mentor"
            fill
            className="object-cover transition-transform duration-[4000ms] group-hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-primary/10" />
        </div>

        <div className="lg:col-span-7 flex flex-col gap-6 lg:pl-6">
          <span className="editorial-subtitle text-xs text-accent-gold font-bold">Our Roots</span>
          <h2 className="editorial-title text-2xl md:text-4xl text-primary">
            How Kindred began
          </h2>
          
          <div className="flex flex-col gap-4 text-xs md:text-sm font-sans text-primary/75 leading-relaxed">
            <p>
              In the winter of 2022, sisters Jane and Clarissa Montgomery observed that municipal funding for neighborhood parent centers was dropping rapidly. Parents were increasingly forced to address education in siloed homes using online apps, while educators felt detached from parental realities.
            </p>
            <p>
              They organized a small 15-parent meeting inside a rented Seattle library room, hiring a local play-therapist and offering tea. The response was immediate: families didn't just want information, they craved collective presence.
            </p>
            <p>
              By formalizing these circles into the "Community Series" framework, and providing structured mentoring, Kindred blossomed into a national blueprint. We believe early development is too important to be automated.
            </p>
          </div>
        </div>

      </section>

      {/* 3. CORE VALUES GRID */}
      <section className="flex flex-col gap-10">
        <div className="max-w-xl flex flex-col gap-3">
          <span className="editorial-subtitle text-xs text-accent-gold font-bold">The Pillars</span>
          <h2 className="editorial-title text-2xl md:text-4xl text-primary">
            The values guiding our movement
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((val) => (
            <div
              key={val.title}
              className="border border-primary/5 bg-warm-sand/20 rounded-3xl p-6 flex flex-col gap-4 hover:shadow-md transition-smooth"
            >
              <div className="w-10 h-10 rounded-full bg-warm-cream flex items-center justify-center border border-primary/5 shadow-sm">
                {val.icon}
              </div>
              <h3 className="font-serif font-medium text-sm text-primary">
                {val.title}
              </h3>
              <p className="text-xs font-sans text-primary/70 leading-relaxed">
                {val.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. INTERACTIVE LEADERSHIP TEAM DIRECTORY */}
      <section className="flex flex-col gap-10">
        <div className="max-w-xl flex flex-col gap-3">
          <span className="editorial-subtitle text-xs text-accent-gold font-bold">Committee Members</span>
          <h2 className="editorial-title text-2xl md:text-4xl text-primary">
            Ecosystem Leadership
          </h2>
          <p className="text-xs font-sans text-primary/70 leading-relaxed">
            Click on any leader profile below to expand their educational backgrounds, research focuses, and statements of commitment.
          </p>
        </div>

        {/* Directory Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member) => {
            const isSelected = selectedMember?.id === member.id;
            return (
              <div
                key={member.id}
                onClick={() => setSelectedMember(isSelected ? null : member)}
                className={`border rounded-3xl p-6 flex flex-col justify-between hover:shadow-md cursor-pointer transition-all duration-300 ${
                  isSelected 
                    ? "border-accent-gold bg-warm-sand/50 shadow-sm" 
                    : "border-primary/5 bg-warm-cream"
                }`}
              >
                <div>
                  {/* Large initial badge avatar */}
                  <div className={`w-12 h-12 rounded-2xl ${member.bg} flex items-center justify-center text-primary font-serif font-bold text-lg mb-6 transition-all duration-300 ${
                    isSelected ? "scale-105" : ""
                  }`}>
                    {member.initial}
                  </div>
                  
                  <h3 className="font-serif font-medium text-sm text-primary">
                    {member.name}
                  </h3>
                  <p className="text-[10px] font-sans uppercase tracking-widest text-accent-gold font-bold mt-1">
                    {member.role}
                  </p>
                </div>

                <div className="text-[9px] font-sans uppercase tracking-widest text-primary/40 mt-8 flex items-center gap-1">
                  {isSelected ? "Click to Close" : "View Bio Details"} <ArrowRight className={`w-3.5 h-3.5 transition-transform duration-300 ${isSelected ? "rotate-90 text-accent-gold" : ""}`} />
                </div>
              </div>
            );
          })}
        </div>

        {/* Dynamic Expandable Bio Panel Drawer */}
        <AnimatePresence>
          {selectedMember && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden border border-accent-gold/30 bg-warm-sand/30 rounded-3xl p-6 md:p-8 flex flex-col md:flex-row gap-6 items-start justify-between"
            >
              <div className="flex flex-col gap-3 max-w-xl">
                <span className="text-[10px] font-sans uppercase tracking-widest text-accent-gold font-bold">
                  Committee Bio Details
                </span>
                <h4 className="text-xl font-serif text-primary">
                  {selectedMember.name}
                </h4>
                <p className="text-xs font-sans text-primary/80 leading-relaxed">
                  {selectedMember.bio}
                </p>
              </div>

              <div className="border border-primary/10 bg-warm-cream rounded-2xl p-4 md:p-6 w-full md:w-80 flex flex-col gap-3 self-stretch justify-between">
                <div>
                  <div className="text-[9px] uppercase tracking-widest text-primary/40">Credentials</div>
                  <div className="text-xs font-serif font-bold text-primary mt-1">{selectedMember.qualifications}</div>
                </div>
                
                <div className="border-t border-primary/5 pt-3 flex items-center justify-between text-xs">
                  <span className="text-[10px] font-sans uppercase tracking-widest text-primary/50">Status</span>
                  <span className="flex items-center gap-1.5 text-accent-gold text-[10px] uppercase font-bold">
                    <Check className="w-3.5 h-3.5" /> Fully Active
                  </span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </section>

      {/* 5. CALL TO ACTION FOR INQUIRIES */}
      <section className="max-w-5xl mx-auto px-6 w-full text-center py-16 flex flex-col items-center gap-8 border border-primary/10 rounded-[32px] bg-warm-sand/20">
        <span className="editorial-subtitle text-xs text-accent-gold font-bold">Join Committee</span>
        <h2 className="editorial-title text-3xl md:text-5xl text-primary leading-tight max-w-xl">
          Apply for advisory board roles.
        </h2>
        <p className="text-xs font-sans text-primary/75 leading-relaxed max-w-md">
          Our council accepts applications for researchers, child development clinicians, policy administrators, and regional leaders.
        </p>
        
        <Magnetic strength={0.15} range={25}>
          <Link
            href="/contact?tab=partner"
            className="btn-premium bg-primary text-warm-cream px-8 py-3.5 rounded-full text-xs uppercase tracking-widest font-sans font-bold border border-primary hover:bg-transparent hover:text-primary"
          >
            Submit Committee Candidacy
          </Link>
        </Magnetic>
      </section>

    </div>
  );
}
