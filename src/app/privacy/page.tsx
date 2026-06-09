"use client";

import { ShieldCheck, Scale, Scroll } from "lucide-react";

export default function PrivacyPage() {
  return (
    <div className="pt-24 md:pt-28 flex flex-col gap-16 md:gap-24 pb-20 max-w-4xl mx-auto px-6 w-full text-primary">
      
      {/* Editorial Header */}
      <section className="flex flex-col gap-6">
        <span className="editorial-subtitle text-xs text-accent-gold font-bold">Policy & Standards</span>
        <h1 className="editorial-title text-4xl sm:text-5xl text-primary leading-tight">
          Privacy Policy & <br />
          Terms of Service
        </h1>
        <p className="text-xs font-sans text-primary/60 uppercase tracking-widest">
          Last updated: June 10, 2026
        </p>
      </section>

      {/* Main Content Sections */}
      <section className="flex flex-col gap-12 font-sans text-xs md:text-sm text-primary/80 leading-relaxed border-t border-primary/10 pt-10">
        
        {/* Section 1: Privacy */}
        <div className="flex flex-col gap-4">
          <h2 className="text-lg font-serif font-medium text-primary flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-accent-gold" /> 1. Privacy & Information Standards
          </h2>
          <p>
            Kindred is built on trust. We collect only the minimum necessary data required to register summit tickets, coordinate local volunteers, and dispatch program newsletters. We never rent, share, or sell email addresses or billing details to advertising agencies or third-party networks.
          </p>
          <p>
            Credit card transactions are processed securely through sandbox/stripe API tunnels. We do not store raw card numbers, CVV codes, or expiry details inside our local database tables.
          </p>
        </div>

        {/* Section 2: Terms */}
        <div className="flex flex-col gap-4">
          <h2 className="text-lg font-serif font-medium text-primary flex items-center gap-2">
            <Scale className="w-5 h-5 text-accent-terracotta" /> 2. Community Code of Conduct
          </h2>
          <p>
            Attendees, volunteers, and educators participating in the Community Series or Summit agree to maintain respectful, cooperative dialogue. We do not tolerate hate speech, child discrimination, or political campaigning inside our physical hubs.
          </p>
          <p>
            Violating these terms will result in immediate cancellation of event passes, removal from leadership directories, and suspension of seedling grants.
          </p>
        </div>

        {/* Section 3: Liability */}
        <div className="flex flex-col gap-4">
          <h2 className="text-lg font-serif font-medium text-primary flex items-center gap-2">
            <Scroll className="w-5 h-5 text-accent-blue" /> 3. Grant & Seed Funding Liability
          </h2>
          <p>
            Grants distributed by the Kindred educational council are explicitly designated for early play setups, tutoring hours, and local hub operations. Recipient boards must submit quarterly expenditures records. Kindred reserves the right to audit and retract funding if misappropriation is flagged.
          </p>
        </div>

      </section>

    </div>
  );
}
