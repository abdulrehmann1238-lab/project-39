"use client";

import { Download, FileText, Globe, Volume2, ArrowRight, Newspaper } from "lucide-react";
import Magnetic from "@/components/Magnetic";

interface Resource {
  title: string;
  type: string;
  size: string;
  desc: string;
  accent: string;
}

const tools: Resource[] = [
  {
    title: "Parent Play Guide: Home Pedagogies",
    type: "Parent Toolkit",
    size: "3.2 MB",
    desc: "Phonetic workshops, learning game boards, and structured emotional schedules for residential spaces.",
    accent: "text-accent-gold bg-accent-gold/10",
  },
  {
    title: "Tutor Training Blueprint & Standards",
    type: "Educator Handbook",
    size: "5.1 MB",
    desc: "Longitudinal tutoring criteria, check-in templates, and learning assessment sheets for local mentors.",
    accent: "text-primary bg-primary/10",
  },
  {
    title: "How to Build a Kindred Hub Charter",
    type: "Operations Manual",
    size: "2.8 MB",
    desc: "Municipal registration templates, local board staffing configurations, and seedling grant instructions.",
    accent: "text-accent-terracotta bg-accent-terracotta/10",
  },
];

const news = [
  {
    date: "May 28, 2026",
    title: "Kindred Expands Play-Based Tutoring Pipelines to Chicago Hub",
    summary: "With local school district endorsements, Kindred launches 3 neighborhood centers supporting 400 children.",
  },
  {
    date: "April 15, 2026",
    title: "Longitudinal Study Confirms Parental Cohesion Lowers Learning Anxiety",
    summary: "A joint report by Dr. Marcus Vance and UW Neurobiology tracks significant emotional safety metrics in family circles.",
  },
  {
    date: "March 02, 2026",
    title: "Kindred Announces Austin Global Summit Agenda",
    summary: "Three days of panels detailing policy, clinical innovations, and childhood resilient scores. Registrations open.",
  },
];

export default function ResourcesPage() {
  return (
    <div className="pt-24 md:pt-28 flex flex-col gap-20 md:gap-32 pb-20 max-w-7xl mx-auto px-6 md:px-8 w-full">
      
      {/* 1. EDITORIAL HEADER */}
      <section className="max-w-4xl flex flex-col gap-6">
        <span className="editorial-subtitle text-xs text-accent-gold font-bold">Materials & Newsroom</span>
        <h1 className="editorial-title text-4xl sm:text-5xl md:text-6xl text-primary leading-tight">
          Resource Center
        </h1>
        <p className="text-sm md:text-base font-sans text-primary/80 leading-relaxed max-w-2xl">
          Download our open-source parent toolkits, curriculum blueprints, operations handbooks, and read recent press releases regarding our ecosystem developments.
        </p>
      </section>

      {/* 2. DOWLOADABLE HANDBOOKS GRID */}
      <section className="flex flex-col gap-10">
        <h2 className="editorial-title text-2xl md:text-3xl text-primary border-b border-primary/10 pb-4">
          Toolkits & Blueprints
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {tools.map((t) => (
            <div
              key={t.title}
              className="border border-primary/5 bg-warm-cream rounded-3xl p-6 md:p-8 flex flex-col justify-between hover:shadow-md transition-smooth group"
            >
              <div className="flex flex-col gap-6">
                <div className="flex justify-between items-start">
                  <span className={`text-[10px] font-sans font-bold uppercase tracking-widest px-3 py-1 rounded-full ${t.accent}`}>
                    {t.type}
                  </span>
                  <span className="text-[9px] font-sans text-primary/45 uppercase font-bold">{t.size}</span>
                </div>
                
                <h3 className="text-lg font-serif text-primary leading-snug group-hover:text-accent-gold transition-colors duration-300">
                  {t.title}
                </h3>
                
                <p className="text-xs font-sans text-primary/70 leading-relaxed">
                  {t.desc}
                </p>
              </div>

              <button
                onClick={() => alert("Simulating Toolkit PDF download...")}
                className="btn-premium w-full bg-primary text-warm-cream py-3 rounded-full text-xs font-bold font-sans uppercase tracking-widest mt-8 border border-primary hover:bg-transparent hover:text-primary cursor-pointer flex items-center justify-center"
              >
                Download Guide <Download className="ml-2 w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* 3. MEDIA KIT SECTION */}
      <section className="bg-warm-sand/40 border border-primary/5 rounded-[32px] p-6 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-center">
        <div className="lg:col-span-5 flex flex-col gap-6">
          <span className="editorial-subtitle text-xs text-accent-gold font-bold">Brand Assets</span>
          <h2 className="editorial-title text-2xl md:text-4xl text-primary">
            Official Media Kit
          </h2>
          <p className="text-xs md:text-sm font-sans text-primary/70 leading-relaxed">
            Access our approved brand mark guidelines, vector logos, media image assets, boilerplate manifesto paragraphs, and media contact channels for press reviews.
          </p>
          
          <button
            onClick={() => alert("Simulating Media Kit zip download...")}
            className="btn-premium bg-primary text-warm-cream py-3.5 px-6 rounded-full text-xs font-bold font-sans uppercase tracking-widest border border-primary hover:bg-transparent hover:text-primary cursor-pointer self-start"
          >
            Download ZIP Assets (12.4 MB)
          </button>
        </div>

        <div className="lg:col-span-7 border-t lg:border-t-0 lg:border-l border-primary/10 pt-8 lg:pt-0 lg:pl-12 flex flex-col gap-6">
          <div>
            <h4 className="text-[10px] font-sans font-bold uppercase tracking-widest text-primary/40">Press Inquiries</h4>
            <div className="text-xs font-serif font-bold text-primary mt-1">press@kindredmovement.org</div>
          </div>
          <div>
            <h4 className="text-[10px] font-sans font-bold uppercase tracking-widest text-primary/40">Institutional Boilerplate</h4>
            <p className="text-xs font-sans text-primary/70 mt-1 leading-relaxed">
              Kindred is a national human-centered early childhood development platform linking parents, communities, and educational centers to empower children under one integrated, organic ecosystem framework.
            </p>
          </div>
        </div>
      </section>

      {/* 4. NEWSROOM PRESS ARCHIVE */}
      <section className="flex flex-col gap-10">
        <h2 className="editorial-title text-2xl md:text-3xl text-primary border-b border-primary/10 pb-4">
          Newsroom & Press Releases
        </h2>

        <div className="flex flex-col gap-8">
          {news.map((item) => (
            <div key={item.title} className="grid grid-cols-1 md:grid-cols-12 gap-4 pb-8 border-b border-primary/5">
              <div className="md:col-span-3 text-[10px] font-sans font-bold uppercase tracking-widest text-accent-gold">
                {item.date}
              </div>
              <div className="md:col-span-9 flex flex-col gap-2">
                <h3 className="text-base md:text-lg font-serif font-medium text-primary hover:text-accent-gold transition-colors duration-300">
                  <a href="#" onClick={(e) => e.preventDefault()}>{item.title}</a>
                </h3>
                <p className="text-xs font-sans text-primary/75 leading-relaxed">
                  {item.summary}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
