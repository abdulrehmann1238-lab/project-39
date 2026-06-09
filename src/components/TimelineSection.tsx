"use client";

import { motion } from "framer-motion";

interface Milestone {
  year: string;
  title: string;
  desc: string;
  metric?: string;
  metricLabel?: string;
}

const milestones: Milestone[] = [
  {
    year: "2023",
    title: "Origins & Seed Phase",
    desc: "A small coalition of families, neuroscientists, and early educators convene in Seattle to draft the Kindred charter, focusing on parent-guided community spaces.",
    metric: "30+",
    metricLabel: "Founding Families",
  },
  {
    year: "2024",
    title: "The Network Expands",
    desc: "With support from educational endowments, Kindred pilots its first official Hubs in Seattle and Austin, launching the Community Series workshops.",
    metric: "1,200",
    metricLabel: "Children Supported",
  },
  {
    year: "2025",
    title: "National Thought Leadership",
    desc: "We host the inaugural Kindred Summit, bringing together 40 speakers and launching the Educator Grant system to support grassroots educators.",
    metric: "$250k",
    metricLabel: "Grants Distributed",
  },
  {
    year: "2026",
    title: "Ecosystem Maturation",
    desc: "Deploying the digital resource hub, scaling to 5 major metro hubs, and launching our impact measurement dashboard to chart systemic growth.",
    metric: "92%",
    metricLabel: "Program Satisfaction",
  },
];

export default function TimelineSection() {
  return (
    <div className="relative border-l border-primary/10 pl-6 md:pl-10 ml-4 md:ml-6 py-6 flex flex-col gap-16">
      {milestones.map((ms, index) => {
        const isEven = index % 2 === 0;
        return (
          <motion.div
            key={ms.year}
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
            className="relative"
          >
            {/* Timeline Circle Node dot */}
            <div className={`absolute -left-[31px] md:-left-[47px] top-1.5 w-[11px] h-[11px] rounded-full border-2 border-accent-gold bg-warm-cream flex items-center justify-center`}>
              <div className="w-[3px] h-[3px] rounded-full bg-accent-terracotta" />
            </div>

            {/* Content card grid */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
              
              {/* Year & Metric Panel */}
              <div className="md:col-span-4 flex flex-col gap-2">
                <span className="text-3xl font-serif text-accent-gold leading-none font-bold">
                  {ms.year}
                </span>
                
                {ms.metric && (
                  <div className="inline-flex flex-col border-l-2 border-accent-terracotta/40 pl-3 py-0.5 mt-1">
                    <span className="text-lg font-serif text-primary font-bold">{ms.metric}</span>
                    <span className="text-[9px] font-sans uppercase tracking-widest text-primary/50">{ms.metricLabel}</span>
                  </div>
                )}
              </div>

              {/* Title & Description */}
              <div className="md:col-span-8">
                <h4 className="text-base md:text-lg font-serif font-medium text-primary mb-2">
                  {ms.title}
                </h4>
                <p className="text-xs md:text-sm font-sans text-primary/70 leading-relaxed max-w-xl">
                  {ms.desc}
                </p>
              </div>

            </div>

          </motion.div>
        );
      })}
    </div>
  );
}
