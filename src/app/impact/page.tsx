"use client";

import { Download, FileText, ArrowRight, TrendingUp, CheckCircle, HeartHandshake } from "lucide-react";
import CommunityMap from "@/components/CommunityMap";
import MetricCounter from "@/components/MetricCounter";
import Magnetic from "@/components/Magnetic";

export default function ImpactPage() {
  return (
    <div className="pt-24 md:pt-28 flex flex-col gap-20 md:gap-32 pb-20 max-w-7xl mx-auto px-6 md:px-8 w-full">
      
      {/* 1. EDITORIAL HEADER */}
      <section className="max-w-4xl flex flex-col gap-6">
        <span className="editorial-subtitle text-xs text-accent-gold font-bold">Metrics & Accountability</span>
        <h1 className="editorial-title text-4xl sm:text-5xl md:text-6xl text-primary leading-tight">
          Measuring social impact, <br />
          <span className="italic text-accent-terracotta">node by node</span>.
        </h1>
        <p className="text-sm md:text-base font-sans text-primary/80 leading-relaxed max-w-2xl">
          Kindred holds its programs to rigorous academic and clinical assessments. We track childhood literacy advances, local tutoring cohesion, and neighborhood trust parameters to ensure transparent social outcomes.
        </p>
      </section>

      {/* 2. CORE OUTCOMES GRID */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="border border-primary/5 bg-warm-cream rounded-3xl p-6 md:p-8 flex flex-col gap-4">
          <TrendingUp className="w-5 h-5 text-accent-gold" />
          <h3 className="font-serif text-sm font-bold text-primary">Cognitive Literacy Gains</h3>
          <p className="text-3xl font-serif text-primary font-bold">
            <MetricCounter end={84} suffix="%" />
          </p>
          <p className="text-xs font-sans text-primary/70 leading-relaxed">
            Of children in our low-income tutoring pipelines show reading score advances within 6 months of weekly workshop alignment.
          </p>
        </div>

        <div className="border border-primary/5 bg-warm-cream rounded-3xl p-6 md:p-8 flex flex-col gap-4">
          <HeartHandshake className="w-5 h-5 text-accent-terracotta" />
          <h3 className="font-serif text-sm font-bold text-primary">Parental Cohesion Scores</h3>
          <p className="text-3xl font-serif text-primary font-bold">
            <MetricCounter end={92} suffix="%" />
          </p>
          <p className="text-xs font-sans text-primary/70 leading-relaxed">
            Of attending mothers, fathers, and caregivers report increased localized trust and support networks in their local hubs.
          </p>
        </div>

        <div className="border border-primary/5 bg-warm-cream rounded-3xl p-6 md:p-8 flex flex-col gap-4">
          <CheckCircle className="w-5 h-5 text-primary" />
          <h3 className="font-serif text-sm font-bold text-primary">Volunteer Retention</h3>
          <p className="text-3xl font-serif text-primary font-bold">
            <MetricCounter end={78} suffix="%" />
          </p>
          <p className="text-xs font-sans text-primary/70 leading-relaxed">
            Of recruited tutors, mentors, and program leaders renew their service commitments for multiple years.
          </p>
        </div>
      </section>

      {/* 3. INTERACTIVE NODE MAP INTEGRATION */}
      <section className="flex flex-col gap-8">
        <div className="max-w-xl flex flex-col gap-3">
          <span className="editorial-subtitle text-xs text-accent-gold font-bold">Ecosystem Connectivity</span>
          <h2 className="editorial-title text-2xl md:text-4xl text-primary">
            Active Hub Networks
          </h2>
          <p className="text-xs font-sans text-primary/70">
            Click on any regional connection pin to inspect local directors, program parameters, and next scheduled events.
          </p>
        </div>
        
        <CommunityMap />
      </section>

      {/* 4. REPORTS & DOCUMENTS */}
      <section className="flex flex-col gap-10">
        <div className="max-w-xl flex flex-col gap-3">
          <span className="editorial-subtitle text-xs text-accent-gold font-bold">Transparency & Data</span>
          <h2 className="editorial-title text-2xl md:text-4xl text-primary">
            Publications & Audits
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Card 1 */}
          <div className="border border-primary/5 bg-warm-sand/20 rounded-3xl p-6 md:p-8 flex items-center justify-between gap-6 hover:shadow-md transition-smooth">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-warm-cream flex items-center justify-center border border-primary/5 shrink-0">
                <FileText className="w-5 h-5 text-accent-gold" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-sm text-primary">2025 Annual Social Impact Report</h3>
                <p className="text-[10px] font-sans text-primary/50 uppercase tracking-widest mt-1">PDF Document — 4.2 MB</p>
              </div>
            </div>
            
            <a
              href="#"
              onClick={(e) => { e.preventDefault(); alert("Simulating PDF Download"); }}
              className="p-3 border border-primary/10 rounded-full hover:border-primary text-primary transition-colors bg-warm-cream/50"
              title="Download PDF"
            >
              <Download className="w-4 h-4" />
            </a>
          </div>

          {/* Card 2 */}
          <div className="border border-primary/5 bg-warm-sand/20 rounded-3xl p-6 md:p-8 flex items-center justify-between gap-6 hover:shadow-md transition-smooth">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-warm-cream flex items-center justify-center border border-primary/5 shrink-0">
                <FileText className="w-5 h-5 text-accent-terracotta" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-sm text-primary">Longitudinal Developmental Studies</h3>
                <p className="text-[10px] font-sans text-primary/50 uppercase tracking-widest mt-1">PDF Document — 8.6 MB</p>
              </div>
            </div>
            
            <a
              href="#"
              onClick={(e) => { e.preventDefault(); alert("Simulating PDF Download"); }}
              className="p-3 border border-primary/10 rounded-full hover:border-primary text-primary transition-colors bg-warm-cream/50"
              title="Download PDF"
            >
              <Download className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
