"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Mail, Phone, MapPin, ArrowRight, User, Globe, MessageSquare } from "lucide-react";
import FormModal from "@/components/FormModal";
import Magnetic from "@/components/Magnetic";

function ContactPageContent() {
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState("general");

  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState<"volunteer" | "career">("volunteer");
  const [modalJobTitle, setModalJobTitle] = useState("");

  // Sync tab with URL search parameter
  useEffect(() => {
    const tabParam = searchParams?.get("tab");
    if (tabParam === "volunteer" || tabParam === "partner") {
      setActiveTab(tabParam);
    }
  }, [searchParams]);

  // Form Fields
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [org, setOrg] = useState("");
  const [message, setMessage] = useState("");

  const handleGeneralSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setModalType("volunteer"); // reuse loader success
    setIsModalOpen(true);
    // Reset
    setFullName("");
    setEmail("");
    setMessage("");
  };

  const handlePartnerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setModalType("career");
    setModalJobTitle(`Partner Proposal: ${org}`);
    setIsModalOpen(true);
    // Reset
    setFullName("");
    setEmail("");
    setOrg("");
    setMessage("");
  };

  const handleVolunteerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setModalType("volunteer");
    setIsModalOpen(true);
    // Reset
    setFullName("");
    setEmail("");
    setMessage("");
  };

  return (
    <div className="pt-24 md:pt-28 flex flex-col gap-20 md:gap-32 pb-20 max-w-7xl mx-auto px-6 md:px-8 w-full">
      
      {/* 1. EDITORIAL HEADER */}
      <section className="max-w-4xl flex flex-col gap-6">
        <span className="editorial-subtitle text-xs text-accent-gold font-bold">Connect with us</span>
        <h1 className="editorial-title text-4xl sm:text-5xl md:text-6xl text-primary leading-tight">
          How can we collaborate?
        </h1>
        <p className="text-sm md:text-base font-sans text-primary/80 leading-relaxed max-w-2xl">
          Whether you want to launch a Kindred Hub in your local school district, volunteer as a play mentor, explore sponsorships, or simply ask a question — our committee is ready.
        </p>
      </section>

      {/* 2. TAB FORM SWITCHER & CONTACT INFO */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Contact info column */}
        <div className="lg:col-span-5 flex flex-col gap-8">
          <div className="bg-warm-sand/40 border border-primary/5 rounded-3xl p-6 md:p-8 flex flex-col gap-6">
            <h3 className="font-serif text-lg text-primary">Regional Headquarters</h3>
            
            <div className="flex flex-col gap-5 text-xs font-sans text-primary/80">
              <div className="flex gap-4 items-start">
                <MapPin className="w-5 h-5 text-accent-gold shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold uppercase tracking-wider text-[10px] text-primary/60">Location</h4>
                  <p className="mt-1 leading-relaxed">
                    1208 Pine Street, Suite 400<br />
                    Seattle, WA 98101
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <Mail className="w-5 h-5 text-accent-terracotta shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold uppercase tracking-wider text-[10px] text-primary/60">Email Inquiries</h4>
                  <p className="mt-1 hover:text-accent-gold transition-colors">
                    <a href="mailto:hello@kindredmovement.org">hello@kindredmovement.org</a>
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <Phone className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold uppercase tracking-wider text-[10px] text-primary/60">Direct Support</h4>
                  <p className="mt-1">+1 (206) 555-0192</p>
                </div>
              </div>
            </div>
          </div>

          <div className="border border-primary/5 bg-warm-cream/50 rounded-3xl p-6 text-xs font-sans text-primary/70 leading-relaxed">
            <span className="text-[9px] uppercase tracking-widest text-accent-gold font-bold block mb-2">Notice</span>
            Our operations team addresses volunteer alignments and partnership review proposals within 3-5 business days. General emails are answered daily.
          </div>
        </div>

        {/* Dynamic Form Tabs Column */}
        <div className="lg:col-span-7 bg-warm-cream border border-primary/5 rounded-[32px] p-6 md:p-8 shadow-sm flex flex-col gap-8">
          
          {/* Tabs switch */}
          <div className="flex gap-1 bg-warm-stone/40 border border-primary/5 rounded-full p-1 self-start">
            <button
              onClick={() => setActiveTab("general")}
              className={`px-4 py-2 rounded-full text-[10px] font-sans font-bold uppercase tracking-widest transition-colors cursor-pointer ${
                activeTab === "general" ? "bg-primary text-warm-cream" : "text-primary/70 hover:text-primary"
              }`}
            >
              General
            </button>
            <button
              onClick={() => setActiveTab("volunteer")}
              className={`px-4 py-2 rounded-full text-[10px] font-sans font-bold uppercase tracking-widest transition-colors cursor-pointer ${
                activeTab === "volunteer" ? "bg-primary text-warm-cream" : "text-primary/70 hover:text-primary"
              }`}
            >
              Volunteer
            </button>
            <button
              onClick={() => setActiveTab("partner")}
              className={`px-4 py-2 rounded-full text-[10px] font-sans font-bold uppercase tracking-widest transition-colors cursor-pointer ${
                activeTab === "partner" ? "bg-primary text-warm-cream" : "text-primary/70 hover:text-primary"
              }`}
            >
              Partnership
            </button>
          </div>

          {/* Tab 1: General Inquiry Form */}
          {activeTab === "general" && (
            <form onSubmit={handleGeneralSubmit} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-sans uppercase tracking-widest text-primary/60 font-bold">
                  Your Name
                </label>
                <input
                  required
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Jane Doe"
                  className="w-full bg-warm-stone/40 border border-primary/10 rounded-xl px-4 py-3 text-xs font-sans text-primary focus:outline-none focus:border-accent-gold"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-sans uppercase tracking-widest text-primary/60 font-bold">
                  Email Address
                </label>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="jane@example.com"
                  className="w-full bg-warm-stone/40 border border-primary/10 rounded-xl px-4 py-3 text-xs font-sans text-primary focus:outline-none focus:border-accent-gold"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-sans uppercase tracking-widest text-primary/60 font-bold">
                  How can we help?
                </label>
                <textarea
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Type your question or request..."
                  className="w-full bg-warm-stone/40 border border-primary/10 rounded-xl px-4 py-3 text-xs font-sans text-primary focus:outline-none focus:border-accent-gold resize-none"
                />
              </div>

              <button
                type="submit"
                className="btn-premium bg-primary text-warm-cream py-3.5 rounded-full text-xs font-bold font-sans uppercase tracking-widest mt-4 border border-primary hover:bg-transparent hover:text-primary cursor-pointer flex items-center justify-center"
              >
                Send Message <ArrowRight className="ml-2 w-4 h-4" />
              </button>
            </form>
          )}

          {/* Tab 2: Volunteer form */}
          {activeTab === "volunteer" && (
            <form onSubmit={handleVolunteerSubmit} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-sans uppercase tracking-widest text-primary/60 font-bold">
                  Your Name
                </label>
                <input
                  required
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Jane Doe"
                  className="w-full bg-warm-stone/40 border border-primary/10 rounded-xl px-4 py-3 text-xs font-sans text-primary focus:outline-none focus:border-accent-gold"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-sans uppercase tracking-widest text-primary/60 font-bold">
                  Email Address
                </label>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="jane@example.com"
                  className="w-full bg-warm-stone/40 border border-primary/10 rounded-xl px-4 py-3 text-xs font-sans text-primary focus:outline-none focus:border-accent-gold"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-sans uppercase tracking-widest text-primary/60 font-bold">
                  Motivation statement
                </label>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Why do you wish to join our regional volunteer tutoring team?"
                  className="w-full bg-warm-stone/40 border border-primary/10 rounded-xl px-4 py-3 text-xs font-sans text-primary focus:outline-none focus:border-accent-gold resize-none"
                />
              </div>

              <button
                type="submit"
                className="btn-premium bg-primary text-warm-cream py-3.5 rounded-full text-xs font-bold font-sans uppercase tracking-widest mt-4 border border-primary hover:bg-transparent hover:text-primary cursor-pointer flex items-center justify-center"
              >
                Submit Application <ArrowRight className="ml-2 w-4 h-4" />
              </button>
            </form>
          )}

          {/* Tab 3: Partnership proposal form */}
          {activeTab === "partner" && (
            <form onSubmit={handlePartnerSubmit} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-sans uppercase tracking-widest text-primary/60 font-bold">
                  Lead Coordinator Name
                </label>
                <input
                  required
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Jane Doe"
                  className="w-full bg-warm-stone/40 border border-primary/10 rounded-xl px-4 py-3 text-xs font-sans text-primary focus:outline-none focus:border-accent-gold"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-sans uppercase tracking-widest text-primary/60 font-bold">
                  Official Email
                </label>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="jane@organization.org"
                  className="w-full bg-warm-stone/40 border border-primary/10 rounded-xl px-4 py-3 text-xs font-sans text-primary focus:outline-none focus:border-accent-gold"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-sans uppercase tracking-widest text-primary/60 font-bold">
                  Organization / School District
                </label>
                <input
                  required
                  type="text"
                  value={org}
                  onChange={(e) => setOrg(e.target.value)}
                  placeholder="Seattle Public Schools"
                  className="w-full bg-warm-stone/40 border border-primary/10 rounded-xl px-4 py-3 text-xs font-sans text-primary focus:outline-none focus:border-accent-gold"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-sans uppercase tracking-widest text-primary/60 font-bold">
                  Partnership proposal brief
                </label>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Describe your school district parameters or regional sponsorship parameters..."
                  className="w-full bg-warm-stone/40 border border-primary/10 rounded-xl px-4 py-3 text-xs font-sans text-primary focus:outline-none focus:border-accent-gold resize-none"
                />
              </div>

              <button
                type="submit"
                className="btn-premium bg-primary text-warm-cream py-3.5 rounded-full text-xs font-bold font-sans uppercase tracking-widest mt-4 border border-primary hover:bg-transparent hover:text-primary cursor-pointer flex items-center justify-center"
              >
                Send Proposal <ArrowRight className="ml-2 w-4 h-4" />
              </button>
            </form>
          )}

        </div>

      </section>

      {/* Transaction Success Overlay modal */}
      <FormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        type={modalType}
        metadata={{ jobTitle: modalJobTitle }}
      />

    </div>
  );
}

export default function ContactPage() {
  return (
    <Suspense fallback={
      <div className="pt-32 flex justify-center py-20">
        <span className="w-8 h-8 border-2 border-accent-gold border-t-transparent rounded-full animate-spin" />
      </div>
    }>
      <ContactPageContent />
    </Suspense>
  );
}
