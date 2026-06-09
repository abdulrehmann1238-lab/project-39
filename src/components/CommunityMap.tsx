"use client";

import { useState } from "react";
import { MapPin, Users, BookOpen, Calendar, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface HubData {
  id: string;
  name: string;
  x: number;
  y: number;
  leader: string;
  families: number;
  tutors: number;
  workshop: string;
  date: string;
}

const hubs: HubData[] = [
  {
    id: "hub-1",
    name: "Seattle Collective",
    x: 15,
    y: 25,
    leader: "Dr. Marcus Vance",
    families: 420,
    tutors: 84,
    workshop: "Nurturing Resilience in Early Childhood",
    date: "June 24, 2026",
  },
  {
    id: "hub-2",
    name: "Denver Initiative",
    x: 40,
    y: 45,
    leader: "Sarah Jenkins, M.Ed.",
    families: 310,
    tutors: 55,
    workshop: "Parent-School Alliance Forum",
    date: "July 02, 2026",
  },
  {
    id: "hub-3",
    name: "Austin Alliance",
    x: 55,
    y: 75,
    leader: "Elena Rostova",
    families: 590,
    tutors: 110,
    workshop: "Literacy & Play-Based Learning",
    date: "June 29, 2026",
  },
  {
    id: "hub-4",
    name: "Chicago Hub",
    x: 70,
    y: 35,
    leader: "David K. Chen",
    families: 850,
    tutors: 195,
    workshop: "Youth Thought Leadership Summit",
    date: "July 15, 2026",
  },
  {
    id: "hub-5",
    name: "Boston Collective",
    x: 88,
    y: 28,
    leader: "Clarissa Montgomery",
    families: 640,
    tutors: 130,
    workshop: "Early STEM for Families",
    date: "July 08, 2026",
  },
];

export default function CommunityMap() {
  const [selectedHub, setSelectedHub] = useState<HubData>(hubs[2]); // Default to Austin

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
      
      {/* Map SVG Area */}
      <div className="lg:col-span-7 bg-warm-stone/40 border border-primary/5 rounded-3xl p-6 relative overflow-hidden flex flex-col justify-between min-h-[400px]">
        {/* Editorial Subtitle */}
        <div className="flex justify-between items-start z-10">
          <div>
            <span className="editorial-subtitle text-[10px] text-accent-gold block mb-1">Interactive</span>
            <h4 className="font-serif text-lg text-primary">Ecosystem Node Network</h4>
          </div>
          <span className="text-[10px] font-sans text-primary/40 uppercase tracking-widest bg-warm-cream px-3 py-1.5 rounded-full border border-primary/5">
            5 Active Hubs
          </span>
        </div>

        {/* Dynamic Interactive SVG Network map */}
        <div className="relative flex-grow flex items-center justify-center py-12">
          <svg
            viewBox="0 0 100 100"
            className="w-full max-w-[500px] h-auto overflow-visible"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Draw connection pathways */}
            {hubs.map((h, i) => {
              if (i === hubs.length - 1) return null;
              // Connect every node to the next one and central hub (Austin)
              const nextHub = hubs[i + 1];
              return (
                <line
                  key={`line-${h.id}`}
                  x1={h.x}
                  y1={h.y}
                  x2={nextHub.x}
                  y2={nextHub.y}
                  stroke="#1D4A47"
                  strokeWidth="0.5"
                  strokeOpacity={selectedHub.id === h.id || selectedHub.id === nextHub.id ? "0.4" : "0.15"}
                  strokeDasharray={selectedHub.id === h.id || selectedHub.id === nextHub.id ? "0" : "2 2"}
                  className="transition-all duration-500"
                />
              );
            })}
            
            {/* Draw additional hub lines to center */}
            {hubs.map((h) => {
              if (h.id === "hub-3") return null; // center node
              return (
                <line
                  key={`center-line-${h.id}`}
                  x1={h.x}
                  y1={h.y}
                  x2={55} // Austin center X
                  y2={75} // Austin center Y
                  stroke="#C8A261"
                  strokeWidth="0.4"
                  strokeOpacity={selectedHub.id === h.id || selectedHub.id === "hub-3" ? "0.3" : "0.1"}
                />
              );
            })}

            {/* Hub Node Pins */}
            {hubs.map((hub) => {
              const isSelected = selectedHub.id === hub.id;
              return (
                <g
                  key={hub.id}
                  className="cursor-pointer group"
                  onClick={() => setSelectedHub(hub)}
                >
                  {/* Outer breathing ring */}
                  <circle
                    cx={hub.x}
                    cy={hub.y}
                    r={isSelected ? 6 : 4}
                    className="fill-primary/5 stroke-accent-gold transition-all duration-300"
                    strokeWidth={isSelected ? 1.5 : 1}
                    strokeDasharray={isSelected ? "none" : "1 1"}
                  />
                  {/* Pulse Animation */}
                  {isSelected && (
                    <circle
                      cx={hub.x}
                      cy={hub.y}
                      r="12"
                      className="fill-transparent stroke-accent-gold/40 animate-ping"
                      strokeWidth="0.5"
                      style={{ transformOrigin: `${hub.x}px ${hub.y}px` }}
                    />
                  )}
                  {/* Center Dot */}
                  <circle
                    cx={hub.x}
                    cy={hub.y}
                    r="2.5"
                    className={`${
                      isSelected ? "fill-accent-terracotta" : "fill-primary group-hover:fill-accent-gold"
                    } transition-colors duration-300`}
                  />
                  {/* Label tooltip */}
                  <text
                    x={hub.x}
                    y={hub.y - (isSelected ? 8 : 6)}
                    textAnchor="middle"
                    className="font-sans text-[3.5px] uppercase tracking-wider font-bold fill-primary pointer-events-none select-none transition-all"
                    opacity={isSelected ? 1 : 0.4}
                  >
                    {hub.name.split(" ")[0]}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Legend */}
        <div className="text-[9px] font-sans text-primary/50 flex gap-4 uppercase tracking-widest border-t border-primary/5 pt-4">
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-accent-gold" /> Hub Location</span>
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-accent-terracotta" /> Selected Node</span>
        </div>

      </div>

      {/* Detail Panel */}
      <div className="lg:col-span-5 flex">
        <div className="bg-warm-sand/50 border border-primary/5 rounded-3xl p-6 md:p-8 flex flex-col justify-between flex-grow w-full relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedHub.id}
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -15 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="flex flex-col gap-6"
            >
              <div>
                <span className="text-[10px] font-sans uppercase tracking-widest text-accent-gold font-bold">
                  Active Hub Profile
                </span>
                <h3 className="text-2xl font-serif text-primary mt-1">
                  {selectedHub.name}
                </h3>
                <div className="flex items-center gap-1 text-xs text-primary/60 font-sans mt-1">
                  <MapPin className="w-3.5 h-3.5" /> United States Regional Initiative
                </div>
              </div>

              {/* Hub Coordinator Card */}
              <div className="border border-primary/5 bg-warm-cream/60 rounded-2xl p-4 flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/15 flex items-center justify-center text-primary font-serif font-bold text-sm">
                  {selectedHub.leader.charAt(0)}
                </div>
                <div>
                  <div className="text-[9px] font-sans uppercase tracking-widest text-primary/40">Hub Director</div>
                  <div className="text-xs font-semibold text-primary">{selectedHub.leader}</div>
                </div>
              </div>

              {/* Stats Block */}
              <div className="grid grid-cols-2 gap-4">
                <div className="border border-primary/5 bg-warm-cream/40 rounded-2xl p-4">
                  <Users className="w-4 h-4 text-accent-gold mb-2" />
                  <div className="text-[10px] font-sans uppercase tracking-wider text-primary/50">Families Enabled</div>
                  <div className="text-lg font-serif text-primary font-bold mt-0.5">{selectedHub.families}+</div>
                </div>
                <div className="border border-primary/5 bg-warm-cream/40 rounded-2xl p-4">
                  <BookOpen className="w-4 h-4 text-accent-terracotta mb-2" />
                  <div className="text-[10px] font-sans uppercase tracking-wider text-primary/50">Active Educators</div>
                  <div className="text-lg font-serif text-primary font-bold mt-0.5">{selectedHub.tutors}+</div>
                </div>
              </div>

              {/* Upcoming Workshop */}
              <div className="border border-primary/5 bg-primary/5 rounded-2xl p-4">
                <div className="flex items-center gap-2 text-primary text-[10px] font-sans uppercase tracking-widest font-bold">
                  <Calendar className="w-3.5 h-3.5 text-accent-gold" /> Local Community Event
                </div>
                <div className="text-xs font-serif font-medium text-primary mt-2">
                  "{selectedHub.workshop}"
                </div>
                <div className="text-[10px] font-sans text-primary/60 mt-1">
                  Scheduled for: {selectedHub.date}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <button className="btn-premium w-full bg-primary text-warm-cream py-3.5 rounded-full text-xs font-bold font-sans uppercase tracking-widest mt-8 border border-primary hover:bg-transparent hover:text-primary cursor-pointer flex items-center justify-center">
            Connect With Local Coordinator <ArrowRight className="ml-2 w-4 h-4" />
          </button>
        </div>
      </div>

    </div>
  );
}
