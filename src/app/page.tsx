"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Play, Star, Calendar, ArrowUpRight, GraduationCap, Heart, Handshake } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import MetricCounter from "@/components/MetricCounter";
import TimelineSection from "@/components/TimelineSection";
import Magnetic from "@/components/Magnetic";

export default function HomePage() {
  const [videoPlaying, setVideoPlaying] = useState(false);

  // Testimonials state
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const testimonials = [
    {
      quote: "Kindred has completely transformed how our family connects with our local neighborhood. The parent-guided workshops gave us tools we didn't know we needed, and my daughter has made friends for life.",
      author: "Helena Rostova",
      role: "Parent of 2, Seattle Hub",
      avatar: "H",
    },
    {
      quote: "As an educator, finding platforms that treat childhood development as a unified social responsibility is rare. Kindred bridges classrooms and living rooms with immense grace and premium execution.",
      author: "Marcus Vance, Ph.D.",
      role: "Professor of Education, Stanford",
      avatar: "M",
    },
    {
      quote: "The grants provided by Kindred allowed us to expand our local literacy lab in Austin. Their design templates and mentorship support saved us months of administration.",
      author: "David K. Chen",
      role: "Executive Director, Literacy Labs",
      avatar: "D",
    },
  ];

  return (
    <div className="pt-24 md:pt-28 flex flex-col gap-24 md:gap-32 pb-20">
      
      {/* 1. HERO SECTION */}
      <section className="relative max-w-7xl mx-auto px-6 md:px-8 w-full flex flex-col gap-10">
        <div className="max-w-4xl flex flex-col gap-6">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="editorial-subtitle text-xs text-accent-gold font-bold"
          >
            A Human-Centered Movement
          </motion.span>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="editorial-title text-4xl sm:text-6xl md:text-7xl lg:text-8xl text-primary"
          >
            Nurturing the future, <br />
            <span className="italic text-accent-terracotta">one family</span> at a time.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-sm md:text-base font-sans text-primary/80 max-w-2xl leading-relaxed mt-2"
          >
            Kindred brings together children, parents, and leading educators to create premium spaces for learning, thought leadership, and structural community engagement.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-wrap gap-4 mt-2"
          >
            <Magnetic strength={0.15} range={25}>
              <Link
                href="/summit"
                className="btn-premium bg-primary text-warm-cream px-8 py-3.5 rounded-full text-xs uppercase tracking-widest font-sans font-bold border border-primary hover:bg-transparent hover:text-primary"
              >
                Join Global Summit
              </Link>
            </Magnetic>
            
            <Magnetic strength={0.15} range={25}>
              <Link
                href="/about"
                className="btn-premium border border-primary/20 text-primary px-8 py-3.5 rounded-full text-xs uppercase tracking-widest font-sans font-bold hover:border-primary"
              >
                Read Manifesto <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Magnetic>
          </motion.div>
        </div>

        {/* Hero Image Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="relative h-[250px] sm:h-[400px] md:h-[500px] w-full rounded-3xl overflow-hidden shadow-xl border border-primary/5 group"
        >
          <Image
            src="/images/hero_banner.png"
            alt="Warm sunlit family interaction in modern organic home"
            fill
            className="object-cover transition-transform duration-[4000ms] ease-out group-hover:scale-[1.03]"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/25 to-transparent" />
        </motion.div>
      </section>

      {/* 2. MANIFESTO SECTION */}
      <section className="bg-warm-sand/40 py-20 border-y border-primary/5">
        <div className="max-w-7xl mx-auto px-6 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-5 flex flex-col gap-6">
            <span className="editorial-subtitle text-xs text-accent-gold font-bold">The Manifesto</span>
            <h2 className="editorial-title text-3xl md:text-5xl text-primary">
              Why childhood is a collective responsibility.
            </h2>
            <p className="text-xs md:text-sm font-sans text-primary/75 leading-relaxed">
              We believe system-level changes begin at the smallest nodes. When parents are supported, when educators are empowered, and when communities provide safe, beautiful public learning spaces, children flourish naturally.
            </p>
          </div>

          <div className="lg:col-span-7 border-l border-primary/10 pl-6 md:pl-12 py-2 flex flex-col gap-8">
            <blockquote className="font-serif italic text-lg md:text-2xl text-primary/90 leading-relaxed">
              "To elevate a child is to enrich an entire future generation. Kindred doesn't build simple tools; it designs local ecosystems of trust, beauty, and premium early resources."
            </blockquote>
            
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-accent-gold/20 flex items-center justify-center font-serif text-primary font-bold">
                K
              </div>
              <div>
                <h4 className="text-xs font-bold font-sans uppercase tracking-wider text-primary">The Kindred Charter</h4>
                <p className="text-[10px] font-sans text-primary/50 uppercase tracking-widest">Signed by 100+ Leading Educators</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 3. KEY METRICS STATS */}
      <section className="max-w-7xl mx-auto px-6 md:px-8 w-full">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          
          <div className="flex flex-col gap-2 border-l-2 border-accent-gold/30 pl-4 py-1">
            <span className="text-3xl md:text-5xl text-primary font-serif font-medium">
              <MetricCounter end={5000} suffix="+" />
            </span>
            <span className="text-[10px] font-sans text-primary/50 uppercase tracking-widest font-bold">
              Families Assisted
            </span>
          </div>

          <div className="flex flex-col gap-2 border-l-2 border-accent-gold/30 pl-4 py-1">
            <span className="text-3xl md:text-5xl text-primary font-serif font-medium">
              <MetricCounter end={120} suffix="+" />
            </span>
            <span className="text-[10px] font-sans text-primary/50 uppercase tracking-widest font-bold">
              Grants Awarded
            </span>
          </div>

          <div className="flex flex-col gap-2 border-l-2 border-accent-gold/30 pl-4 py-1">
            <span className="text-3xl md:text-5xl text-primary font-serif font-medium">
              <MetricCounter end={96} suffix="%" />
            </span>
            <span className="text-[10px] font-sans text-primary/50 uppercase tracking-widest font-bold">
              Program Success Rate
            </span>
          </div>

          <div className="flex flex-col gap-2 border-l-2 border-accent-gold/30 pl-4 py-1">
            <span className="text-3xl md:text-5xl text-primary font-serif font-medium">
              <MetricCounter end={18} suffix="k" />
            </span>
            <span className="text-[10px] font-sans text-primary/50 uppercase tracking-widest font-bold">
              Tutoring Hours Completed
            </span>
          </div>

        </div>
      </section>

      {/* 4. VIDEO STORY SECTION */}
      <section className="max-w-7xl mx-auto px-6 md:px-8 w-full">
        <div className="bg-warm-stone/40 border border-primary/5 rounded-[32px] p-6 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-center">
          
          <div className="lg:col-span-5 flex flex-col gap-6">
            <span className="editorial-subtitle text-xs text-accent-gold font-bold">Cinematic Story</span>
            <h3 className="editorial-title text-2xl md:text-4xl text-primary">
              Watch: The Spark of Kinship
            </h3>
            <p className="text-xs md:text-sm font-sans text-primary/70 leading-relaxed">
              Explore how the Kindred collective was formed, hearing directly from founders, child development researchers, and the families who attend our monthly series workshops.
            </p>
            
            <div className="flex gap-4 items-center text-xs font-sans text-primary/80 border-t border-primary/10 pt-6 mt-2">
              <div className="flex -space-x-2">
                <div className="w-8 h-8 rounded-full bg-accent-gold text-warm-cream flex items-center justify-center font-bold font-serif text-[10px] border border-warm-cream">C</div>
                <div className="w-8 h-8 rounded-full bg-accent-terracotta text-warm-cream flex items-center justify-center font-bold font-serif text-[10px] border border-warm-cream">R</div>
                <div className="w-8 h-8 rounded-full bg-primary text-warm-cream flex items-center justify-center font-bold font-serif text-[10px] border border-warm-cream">S</div>
              </div>
              <span>Reviewed by over 1,200 educators worldwide.</span>
            </div>
          </div>

          {/* Interactive Simulated Video Block */}
          <div className="lg:col-span-7 flex justify-center w-full">
            <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden shadow-lg border border-primary/5 group cursor-pointer"
                 onClick={() => setVideoPlaying(true)}>
              <Image
                src="/images/community_learning.png"
                alt="Child building block structures with instructor"
                fill
                className="object-cover transition-transform duration-[3000ms] group-hover:scale-[1.02]"
              />
              <div className="absolute inset-0 bg-primary/25 group-hover:bg-primary/35 transition-colors duration-300 flex items-center justify-center" />
              
              <div className="absolute w-16 h-16 rounded-full border border-warm-cream/50 bg-warm-cream/20 backdrop-blur-sm flex items-center justify-center text-warm-cream group-hover:scale-110 transition-transform duration-300">
                <Play className="w-6 h-6 fill-warm-cream ml-0.5" />
              </div>
              <span className="absolute bottom-4 left-4 text-[9px] uppercase tracking-widest text-warm-cream/80 bg-warm-charcoal/50 px-3 py-1 rounded-full backdrop-blur-sm">
                Play Documentary (6:40)
              </span>
            </div>
          </div>

        </div>

        {/* Video Player Modal overlay */}
        <AnimatePresence>
          {videoPlaying && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[1000] bg-warm-charcoal/90 backdrop-blur-md flex items-center justify-center p-4"
              onClick={() => setVideoPlaying(false)}
            >
              <div className="relative w-full max-w-4xl aspect-[16/9] bg-black rounded-3xl overflow-hidden shadow-2xl">
                {/* Close Button */}
                <button
                  className="absolute top-4 right-4 z-10 p-2 bg-warm-cream/10 rounded-full text-warm-cream hover:bg-warm-cream/25 transition-colors cursor-pointer"
                  onClick={() => setVideoPlaying(false)}
                >
                  Close
                </button>
                {/* Simulated playback representation */}
                <div className="w-full h-full flex flex-col justify-between p-8 text-warm-cream">
                  <div className="text-sm font-serif italic text-accent-gold">Kindred Ecosystems Documentary</div>
                  <div className="flex flex-col items-center my-auto">
                    <span className="w-12 h-12 border-2 border-accent-gold border-t-transparent rounded-full animate-spin mb-4" />
                    <span className="text-xs uppercase tracking-widest font-sans text-warm-cream/60">Simulating High-End Video Playback...</span>
                  </div>
                  <div className="flex items-center gap-4 text-xs font-mono text-warm-cream/60 w-full justify-between">
                    <span>0:02</span>
                    <div className="flex-grow h-1 bg-warm-cream/20 rounded-full relative overflow-hidden">
                      <div className="absolute top-0 left-0 w-[5%] h-full bg-accent-gold" />
                    </div>
                    <span>6:40</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* 5. UPCOMING EVENTS */}
      <section className="max-w-7xl mx-auto px-6 md:px-8 w-full flex flex-col gap-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col gap-3">
            <span className="editorial-subtitle text-xs text-accent-gold font-bold">Engagement Series</span>
            <h3 className="editorial-title text-2xl md:text-4xl text-primary">
              Upcoming Community Workshops
            </h3>
          </div>
          <Magnetic strength={0.15} range={25}>
            <Link
              href="/community-series"
              className="text-xs uppercase tracking-widest font-bold font-sans text-primary border-b border-primary/20 hover:border-primary pb-1 self-start md:self-auto"
            >
              Explore All Events
            </Link>
          </Magnetic>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          
          {/* Card 1 */}
          <div className="border border-primary/5 bg-warm-cream rounded-3xl p-6 md:p-8 flex flex-col justify-between hover:shadow-md transition-smooth group relative overflow-hidden">
            <div className="flex flex-col gap-6">
              <div className="flex justify-between items-start">
                <span className="text-[10px] uppercase font-bold tracking-widest text-accent-gold bg-accent-gold/10 px-3 py-1 rounded-full">
                  Educators
                </span>
                <span className="text-[9px] uppercase tracking-widest text-primary/40 flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-accent-terracotta" /> June 24
                </span>
              </div>
              <h4 className="text-lg font-serif font-medium text-primary leading-snug group-hover:text-accent-gold transition-colors duration-300">
                Nurturing Resilience in Early Childhood Education
              </h4>
              <p className="text-xs font-sans text-primary/70 leading-relaxed">
                Explore neuro-affirming practices and social emotional curriculum blueprints for early preschool educators.
              </p>
            </div>
            
            <div className="border-t border-primary/5 pt-6 mt-8 flex justify-between items-center text-xs">
              <span className="text-primary/50">Seattle & Online</span>
              <Link href="/community-series" className="text-primary font-bold uppercase tracking-widest text-[10px] flex items-center gap-1.5 hover:text-accent-gold">
                RSVP Pass <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Card 2 */}
          <div className="border border-primary/5 bg-warm-cream rounded-3xl p-6 md:p-8 flex flex-col justify-between hover:shadow-md transition-smooth group relative overflow-hidden">
            <div className="flex flex-col gap-6">
              <div className="flex justify-between items-start">
                <span className="text-[10px] uppercase font-bold tracking-widest text-accent-terracotta bg-accent-terracotta/10 px-3 py-1 rounded-full">
                  Families
                </span>
                <span className="text-[9px] uppercase tracking-widest text-primary/40 flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-accent-terracotta" /> June 29
                </span>
              </div>
              <h4 className="text-lg font-serif font-medium text-primary leading-snug group-hover:text-accent-gold transition-colors duration-300">
                Play-Based Literacy: A Living Room Blueprint
              </h4>
              <p className="text-xs font-sans text-primary/70 leading-relaxed">
                Practical guides for parents to introduce phonetics, storytelling, and collaborative books directly into playtime.
              </p>
            </div>
            
            <div className="border-t border-primary/5 pt-6 mt-8 flex justify-between items-center text-xs">
              <span className="text-primary/50">Austin Hub</span>
              <Link href="/community-series" className="text-primary font-bold uppercase tracking-widest text-[10px] flex items-center gap-1.5 hover:text-accent-gold">
                RSVP Pass <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Card 3 */}
          <div className="border border-primary/5 bg-warm-cream rounded-3xl p-6 md:p-8 flex flex-col justify-between hover:shadow-md transition-smooth group relative overflow-hidden">
            <div className="flex flex-col gap-6">
              <div className="flex justify-between items-start">
                <span className="text-[10px] uppercase font-bold tracking-widest text-primary bg-primary/10 px-3 py-1 rounded-full">
                  Summit Prep
                </span>
                <span className="text-[9px] uppercase tracking-widest text-primary/40 flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-accent-terracotta" /> July 02
                </span>
              </div>
              <h4 className="text-lg font-serif font-medium text-primary leading-snug group-hover:text-accent-gold transition-colors duration-300">
                Thought Leadership: Policy & Childhood Equity
              </h4>
              <p className="text-xs font-sans text-primary/70 leading-relaxed">
                A pre-summit digital panel assessing early education budget allocations and community hubs policy advocacy.
              </p>
            </div>
            
            <div className="border-t border-primary/5 pt-6 mt-8 flex justify-between items-center text-xs">
              <span className="text-primary/50">Digital Webinar</span>
              <Link href="/community-series" className="text-primary font-bold uppercase tracking-widest text-[10px] flex items-center gap-1.5 hover:text-accent-gold">
                RSVP Pass <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* 6. SUMMIT SPOTLIGHT */}
      <section className="bg-warm-charcoal text-warm-cream py-24 border-y border-primary/10 relative overflow-hidden">
        {/* Abstract vector accents */}
        <div className="absolute right-0 top-0 w-[400px] h-[400px] rounded-full border border-warm-cream/5 opacity-10 -translate-y-1/2 translate-x-1/2" />
        
        <div className="max-w-7xl mx-auto px-6 md:px-8 relative grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-7 flex flex-col gap-6">
            <span className="editorial-subtitle text-xs text-accent-gold font-bold">Annual Gathering</span>
            <h2 className="editorial-title text-3xl md:text-5xl lg:text-6xl text-warm-cream leading-tight">
              Kindred Global Summit 2026: <br />
              <span className="italic text-accent-gold">Future of Kinship</span>
            </h2>
            <p className="text-xs md:text-sm font-sans text-warm-cream/70 leading-relaxed max-w-2xl">
              Join 400 researchers, policymakers, community architects, and parents for our three-day landmark symposium. Set in our architectural forum hall, we will chart early development, school alignments, and sustainable local fundraising.
            </p>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 border-t border-warm-cream/10 pt-8 mt-4">
              <div>
                <div className="text-[9px] uppercase tracking-widest text-warm-cream/40">Venue</div>
                <div className="text-xs font-semibold text-warm-cream mt-0.5">The Forum Hall, Austin TX</div>
              </div>
              <div>
                <div className="text-[9px] uppercase tracking-widest text-warm-cream/40">Dates</div>
                <div className="text-xs font-semibold text-warm-cream mt-0.5">August 12 - 14, 2026</div>
              </div>
              <div>
                <div className="text-[9px] uppercase tracking-widest text-warm-cream/40">Tracks</div>
                <div className="text-xs font-semibold text-warm-cream mt-0.5">Policy, Practice, Innovation</div>
              </div>
            </div>

            <div className="flex gap-4 mt-4">
              <Magnetic strength={0.15} range={25}>
                <Link
                  href="/summit"
                  className="btn-premium bg-accent-gold text-warm-charcoal px-8 py-3.5 rounded-full text-xs uppercase tracking-widest font-sans font-bold border border-accent-gold hover:bg-transparent hover:text-warm-cream"
                >
                  Register Pass
                </Link>
              </Magnetic>
            </div>
          </div>

          {/* Graphic Countdown Box */}
          <div className="lg:col-span-5 border border-warm-cream/10 rounded-[24px] p-6 bg-warm-cream/5 backdrop-blur-sm">
            <div className="text-[10px] uppercase tracking-widest font-sans font-bold text-accent-gold mb-6 text-center">
              Symposium Countdown
            </div>
            
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="bg-warm-charcoal border border-warm-cream/5 rounded-2xl p-4">
                <div className="text-2xl md:text-3xl font-serif text-warm-cream">63</div>
                <div className="text-[8px] uppercase tracking-widest text-warm-cream/40 mt-1">Days</div>
              </div>
              <div className="bg-warm-charcoal border border-warm-cream/5 rounded-2xl p-4">
                <div className="text-2xl md:text-3xl font-serif text-warm-cream">14</div>
                <div className="text-[8px] uppercase tracking-widest text-warm-cream/40 mt-1">Hours</div>
              </div>
              <div className="bg-warm-charcoal border border-warm-cream/5 rounded-2xl p-4">
                <div className="text-2xl md:text-3xl font-serif text-warm-cream">45</div>
                <div className="text-[8px] uppercase tracking-widest text-warm-cream/40 mt-1">Minutes</div>
              </div>
            </div>
            
            <div className="border-t border-warm-cream/10 pt-4 mt-6 text-center text-xs font-sans text-warm-cream/60">
              Limited to 400 total attendee spots.
            </div>
          </div>

        </div>
      </section>

      {/* 7. THE TIMELINE & STATISTICS */}
      <section className="max-w-7xl mx-auto px-6 md:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5 flex flex-col gap-6">
          <span className="editorial-subtitle text-xs text-accent-gold font-bold">The Journey</span>
          <h2 className="editorial-title text-3xl md:text-5xl text-primary leading-tight">
            How we grew, year by year.
          </h2>
          <p className="text-xs md:text-sm font-sans text-primary/75 leading-relaxed">
            From three families sitting around a kitchen table in the Pacific Northwest to thousands of supported parents, tutors, and teachers across the country. Our milestones show steady, organic growth.
          </p>
          <div className="mt-4 flex flex-col gap-4 border border-primary/5 bg-warm-stone/20 rounded-2xl p-4 max-w-sm">
            <span className="text-[10px] font-sans uppercase tracking-widest text-primary/40 font-bold">Social Impact Priority</span>
            <span className="text-xs font-serif text-primary leading-relaxed italic">"Systems changes do not happen overnight; they are local habits built consistently."</span>
          </div>
        </div>

        <div className="lg:col-span-7">
          <TimelineSection />
        </div>
      </section>

      {/* 8. FOUNDER MESSAGE */}
      <section className="max-w-7xl mx-auto px-6 md:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-5 relative aspect-[4/5] rounded-[32px] overflow-hidden shadow-lg border border-primary/5 max-w-md mx-auto w-full group">
            <Image
              src="/images/community_learning.png"
              alt="Co-founders of Kindred in conversation"
              fill
              className="object-cover transition-transform duration-[3000ms] group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent" />
            <div className="absolute bottom-6 left-6 text-warm-cream">
              <div className="text-sm font-serif font-bold">Jane & Clarissa Montgomery</div>
              <div className="text-[10px] font-sans uppercase tracking-widest opacity-80">Co-Founders, Kindred</div>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-6">
            <span className="editorial-subtitle text-xs text-accent-gold font-bold">Founder's Message</span>
            <h3 className="editorial-title text-2xl md:text-4xl text-primary">
              "Systemic change starts inside the family."
            </h3>
            
            <div className="flex flex-col gap-4 text-xs md:text-sm font-sans text-primary/85 leading-relaxed">
              <p>
                When Clarissa and I started sketching out plans in late 2022, we were reacting to a distinct void: childhood education was increasingly being outsourced to sterile screens and digital apps, while physical community support centers were dissolving.
              </p>
              <p>
                Our initial pilot was simple: get 15 parents in a room, hire a professional early therapist, provide free childminders, and share practical blueprints. The energy was electric. It was instantly clear that the issue wasn't a lack of interest, but a lack of infrastructure.
              </p>
              <p>
                Today, Kindred serves as a global template for community alignment. We are so proud to welcome you to the 2026 Summit. Let us rebuild our futures, together.
              </p>
            </div>
            
            <div className="flex items-center gap-4 border-t border-primary/10 pt-6 mt-2">
              <span className="font-serif italic text-lg text-accent-terracotta">Jane Montgomery</span>
              <span className="w-1.5 h-1.5 rounded-full bg-accent-gold/40" />
              <span className="font-serif italic text-lg text-accent-terracotta">Clarissa Montgomery</span>
            </div>
          </div>

        </div>
      </section>

      {/* 9. TESTIMONIALS */}
      <section className="bg-warm-sand/30 py-20 border-y border-primary/5">
        <div className="max-w-7xl mx-auto px-6 md:px-8 flex flex-col gap-10">
          
          <div className="text-center max-w-xl mx-auto flex flex-col gap-3">
            <span className="editorial-subtitle text-xs text-accent-gold font-bold">Testimonials</span>
            <h3 className="editorial-title text-2xl md:text-4xl text-primary">
              Trusted by communities
            </h3>
          </div>

          <div className="max-w-3xl mx-auto w-full relative min-h-[200px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTestimonial}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
                className="text-center flex flex-col gap-6"
              >
                <div className="flex justify-center text-accent-gold gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-accent-gold" />
                  ))}
                </div>

                <blockquote className="font-serif italic text-lg md:text-xl text-primary leading-relaxed px-4 md:px-12">
                  "{testimonials[activeTestimonial].quote}"
                </blockquote>

                <div className="flex flex-col items-center gap-1">
                  <div className="text-xs font-bold font-sans uppercase tracking-wider text-primary">
                    {testimonials[activeTestimonial].author}
                  </div>
                  <div className="text-[10px] font-sans text-primary/50 uppercase tracking-widest">
                    {testimonials[activeTestimonial].role}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Testimonials Toggles */}
            <div className="flex justify-center gap-3 mt-8">
              {testimonials.map((t, idx) => (
                <button
                  key={t.author}
                  onClick={() => setActiveTestimonial(idx)}
                  className={`w-2 h-2 rounded-full cursor-pointer transition-colors duration-300 ${
                    activeTestimonial === idx ? "bg-accent-gold" : "bg-primary/20 hover:bg-primary/45"
                  }`}
                  aria-label={`Go to testimonial ${idx + 1}`}
                />
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* 10. PARTNERS LOGOS */}
      <section className="max-w-7xl mx-auto px-6 md:px-8 w-full flex flex-col gap-8">
        <div className="text-center text-[10px] font-sans uppercase tracking-widest text-primary/40 font-bold mb-4">
          Endorsed by leading institutions
        </div>
        
        {/* Simple elegant inline text partner grid */}
        <div className="flex flex-wrap items-center justify-center gap-10 md:gap-20 opacity-50 grayscale hover:grayscale-0 transition-all duration-700">
          <span className="font-serif text-lg md:text-xl tracking-wider text-primary select-none">MILKEN INSTITUTE</span>
          <span className="font-sans font-bold text-sm md:text-base tracking-[0.2em] text-primary select-none">ASPEN IDEAS</span>
          <span className="font-serif italic text-lg md:text-xl text-primary select-none">The Obama Foundation</span>
          <span className="font-sans text-xs md:text-sm tracking-widest text-primary select-none">TED CONFERENCES</span>
          <span className="font-serif text-lg tracking-widest text-primary select-none">GATES FOUNDATION</span>
        </div>
      </section>

      {/* 11. DYNAMIC CALL TO ACTION */}
      <section className="max-w-5xl mx-auto px-6 w-full text-center py-12 md:py-20 flex flex-col items-center gap-8 border border-primary/10 rounded-[32px] bg-warm-sand/20">
        <span className="editorial-subtitle text-xs text-accent-gold font-bold">Join the Movement</span>
        <h2 className="editorial-title text-3xl md:text-5xl text-primary leading-tight max-w-xl">
          Unlock the potential of your local community.
        </h2>
        <p className="text-xs md:text-sm font-sans text-primary/70 leading-relaxed max-w-md">
          Whether you want to attend a workshop, join our next thought leadership summit, apply for a regional educator grant, or enroll as a volunteer tutor — your presence changes futures.
        </p>
        
        <div className="flex flex-wrap gap-4 justify-center">
          <Magnetic strength={0.2} range={30}>
            <Link
              href="/contact?tab=volunteer"
              className="btn-premium bg-primary text-warm-cream px-8 py-3.5 rounded-full text-xs uppercase tracking-widest font-sans font-bold border border-primary hover:bg-transparent hover:text-primary"
            >
              Sign Up As Volunteer
            </Link>
          </Magnetic>
          <Magnetic strength={0.2} range={30}>
            <Link
              href="/contact?tab=partner"
              className="btn-premium border border-primary/20 text-primary px-8 py-3.5 rounded-full text-xs uppercase tracking-widest font-sans font-bold hover:border-primary"
            >
              Partner Inquiries
            </Link>
          </Magnetic>
        </div>
      </section>

    </div>
  );
}
