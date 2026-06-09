"use client";

import { useState } from "react";
import { ArrowRight, MapPin, Briefcase, Heart, Smile, Sparkles } from "lucide-react";
import FormModal from "@/components/FormModal";
import Magnetic from "@/components/Magnetic";

interface Job {
  id: string;
  title: string;
  type: string;
  location: string;
  desc: string;
}

const jobs: Job[] = [
  {
    id: "job-1",
    title: "Lead Educator & Early Childhood Specialist",
    type: "Full-Time, Salaried",
    location: "Seattle Hub, WA",
    desc: "Oversee preschool curriculum models, coach regional hub teachers, and lead parental workshops in our flagship center.",
  },
  {
    id: "job-2",
    title: "Regional Hub Partnership Coordinator",
    type: "Full-Time, Salaried",
    location: "Austin Hub, TX",
    desc: "Coordinate civic relationships, align school district grants, and help establish seedling parent hubs in Texas.",
  },
  {
    id: "job-3",
    title: "Frontend Developer — Operations Portal",
    type: "Contract-to-Hire, Remote",
    location: "Remote (US/Canada)",
    desc: "Maintain and polish our open-source parent toolkits portal, scheduling engine, and community dashboard metrics.",
  },
];

export default function CareersPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedJob, setSelectedJob] = useState("");

  const handleApply = (jobTitle: string) => {
    setSelectedJob(jobTitle);
    setIsModalOpen(true);
  };

  return (
    <div className="pt-24 md:pt-28 flex flex-col gap-20 md:gap-32 pb-20 max-w-7xl mx-auto px-6 md:px-8 w-full">
      
      {/* 1. EDITORIAL HEADER */}
      <section className="max-w-4xl flex flex-col gap-6">
        <span className="editorial-subtitle text-xs text-accent-gold font-bold">Careers & Alignment</span>
        <h1 className="editorial-title text-4xl sm:text-5xl md:text-6xl text-primary leading-tight">
          Join our core committee
        </h1>
        <p className="text-sm md:text-base font-sans text-primary/80 leading-relaxed max-w-2xl">
          Help us design early learning spaces and build social trust. We hire researchers, curriculum creators, and developers dedicated to systemic human scale change.
        </p>
      </section>

      {/* 2. CULTURE & VALUES GRID */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="border border-primary/5 bg-warm-cream rounded-3xl p-6 md:p-8 flex flex-col gap-4">
          <Heart className="w-5 h-5 text-accent-terracotta" />
          <h3 className="font-serif text-sm font-bold text-primary">Empathy & Listening</h3>
          <p className="text-xs font-sans text-primary/70 leading-relaxed">
            We prioritize parental feedback, emotional safety, and peer support. Our programs are designed to accommodate neurodiversity and cultural specificities.
          </p>
        </div>

        <div className="border border-primary/5 bg-warm-cream rounded-3xl p-6 md:p-8 flex flex-col gap-4">
          <Sparkles className="w-5 h-5 text-accent-gold" />
          <h3 className="font-serif text-sm font-bold text-primary">High-End Craftsmanship</h3>
          <p className="text-xs font-sans text-primary/70 leading-relaxed">
            From the visual grid layouts of our manuals to the joinery details of our physical play blocks — design quality signals respect to children.
          </p>
        </div>

        <div className="border border-primary/5 bg-warm-cream rounded-3xl p-6 md:p-8 flex flex-col gap-4">
          <Smile className="w-5 h-5 text-primary" />
          <h3 className="font-serif text-sm font-bold text-primary">Autonomy & Trust</h3>
          <p className="text-xs font-sans text-primary/70 leading-relaxed">
            We don't micromanage our developers or educators. We set clear, longitudinal outcome goals and support creative execution routes.
          </p>
        </div>
      </section>

      {/* 3. OPEN CAREER LISTINGS */}
      <section className="flex flex-col gap-10">
        <h2 className="editorial-title text-2xl md:text-3xl text-primary border-b border-primary/10 pb-4">
          Open Committee Positions
        </h2>

        <div className="flex flex-col gap-6">
          {jobs.map((job) => (
            <div
              key={job.id}
              className="border border-primary/5 bg-warm-cream rounded-3xl p-6 md:p-8 flex flex-col md:flex-row gap-6 items-start justify-between hover:shadow-xs group"
            >
              <div className="flex flex-col gap-3 max-w-2xl">
                <div className="flex gap-4 items-center text-[10px] font-sans font-bold uppercase tracking-widest text-primary/45">
                  <span className="flex items-center gap-1.5"><Briefcase className="w-3.5 h-3.5 text-accent-gold" /> {job.type}</span>
                  <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-accent-terracotta" /> {job.location}</span>
                </div>
                
                <h3 className="text-lg font-serif text-primary leading-snug group-hover:text-accent-gold transition-colors duration-300">
                  {job.title}
                </h3>
                
                <p className="text-xs font-sans text-primary/70 leading-relaxed mt-1">
                  {job.desc}
                </p>
              </div>

              <button
                onClick={() => handleApply(job.title)}
                className="btn-premium bg-primary text-warm-cream py-3 px-6 rounded-full text-xs font-bold font-sans uppercase tracking-widest mt-4 md:mt-0 border border-primary hover:bg-transparent hover:text-primary cursor-pointer shrink-0"
              >
                Apply for Role
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Career Submission Modal */}
      <FormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        type="career"
        metadata={{ jobTitle: selectedJob }}
      />

    </div>
  );
}
