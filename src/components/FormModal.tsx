"use client";

import { useEffect, useState } from "react";
import { X, Check, ArrowRight, CreditCard, Ticket, User, Briefcase, Heart } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface FormModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: "ticket" | "career" | "volunteer";
  metadata?: {
    jobTitle?: string;
    ticketType?: string;
  };
}

export default function FormModal({ isOpen, onClose, type, metadata }: FormModalProps) {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [completed, setCompleted] = useState(false);

  // Form Fields
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [ticketQty, setTicketQty] = useState(1);
  const [ticketClass, setTicketClass] = useState("general");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCVC, setCardCVC] = useState("");
  
  // Career form fields
  const [coverLetter, setCoverLetter] = useState("");
  const [resumeName, setResumeName] = useState("");

  // Volunteer fields
  const [volunteerArea, setVolunteerArea] = useState("mentorship");
  const [message, setMessage] = useState("");

  // Reset state on open/close
  useEffect(() => {
    if (isOpen) {
      setStep(1);
      setCompleted(false);
      setLoading(false);
      setFullName("");
      setEmail("");
      setCardNumber("");
      setCardExpiry("");
      setCardCVC("");
      setCoverLetter("");
      setResumeName("");
      setMessage("");
      if (metadata?.ticketType) {
        setTicketClass(metadata.ticketType);
      }
    }
  }, [isOpen, metadata]);

  if (!isOpen) return null;

  const ticketPrices: Record<string, number> = {
    general: 149,
    vip: 399,
    educator: 0,
  };

  const getTicketName = (code: string) => {
    if (code === "vip") return "VIP Leadership Pass";
    if (code === "educator") return "Educator Grant Pass";
    return "General Admission";
  };

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(step + 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setCompleted(true);
    }, 1800); // realistic agency-level loader duration
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
        {/* Backdrop Mask */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-warm-charcoal/40 backdrop-blur-md"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-lg bg-warm-cream border border-primary/10 rounded-3xl shadow-2xl p-6 md:p-8 z-10 overflow-hidden"
        >
          {/* Header */}
          <div className="flex justify-between items-center mb-6 pb-4 border-b border-primary/5">
            <div className="flex items-center gap-2.5">
              {type === "ticket" && <Ticket className="w-5 h-5 text-accent-gold" />}
              {type === "career" && <Briefcase className="w-5 h-5 text-accent-gold" />}
              {type === "volunteer" && <Heart className="w-5 h-5 text-accent-terracotta" />}
              
              <h3 className="text-lg font-serif text-primary uppercase tracking-wider">
                {type === "ticket" && "Summit Registration"}
                {type === "career" && `Apply: ${metadata?.jobTitle || "Role"}`}
                {type === "volunteer" && "Volunteer Enrollment"}
              </h3>
            </div>

            <button
              onClick={onClose}
              className="p-1 rounded-full text-primary/40 hover:text-primary transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body Content */}
          {!completed ? (
            <div>
              {/* TICKET CHECKOUT - STEP 1 */}
              {type === "ticket" && step === 1 && (
                <form onSubmit={handleNextStep} className="flex flex-col gap-5">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-sans uppercase tracking-widest text-primary/60 font-bold">
                      Pass Category
                    </label>
                    <select
                      value={ticketClass}
                      onChange={(e) => setTicketClass(e.target.value)}
                      className="w-full bg-warm-stone/50 border border-primary/10 rounded-xl px-4 py-3 text-xs font-sans text-primary focus:outline-none focus:border-accent-gold"
                    >
                      <option value="general">General Admission — $149</option>
                      <option value="vip">VIP Leadership Pass — $399</option>
                      <option value="educator">Educator & Community Grant — Free</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-sans uppercase tracking-widest text-primary/60 font-bold">
                      Quantity
                    </label>
                    <div className="flex items-center gap-4">
                      <button
                        type="button"
                        onClick={() => setTicketQty(Math.max(1, ticketQty - 1))}
                        className="w-10 h-10 border border-primary/10 rounded-xl flex items-center justify-center text-sm hover:border-accent-gold cursor-pointer"
                      >
                        -
                      </button>
                      <span className="font-sans font-bold text-sm text-primary w-6 text-center">{ticketQty}</span>
                      <button
                        type="button"
                        onClick={() => setTicketQty(Math.min(10, ticketQty + 1))}
                        className="w-10 h-10 border border-primary/10 rounded-xl flex items-center justify-center text-sm hover:border-accent-gold cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="bg-warm-stone/40 rounded-2xl p-4 flex items-center justify-between mt-2 border border-primary/5">
                    <span className="text-xs font-sans uppercase tracking-wider text-primary/70">Total Fees</span>
                    <span className="text-lg font-serif text-primary font-bold">
                      ${ticketPrices[ticketClass] * ticketQty}
                    </span>
                  </div>

                  <button
                    type="submit"
                    className="btn-premium w-full bg-primary text-warm-cream py-3.5 rounded-full text-xs font-bold font-sans uppercase tracking-widest mt-4 border border-primary hover:bg-transparent hover:text-primary cursor-pointer"
                  >
                    Select Payment Method <ArrowRight className="ml-2 w-4 h-4" />
                  </button>
                </form>
              )}

              {/* TICKET CHECKOUT - STEP 2 / GENERAL FORMS */}
              {((type === "ticket" && step === 2) || type === "career" || type === "volunteer") && (
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-sans uppercase tracking-widest text-primary/60 font-bold">
                      Full Name
                    </label>
                    <input
                      required
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Jane Doe"
                      className="w-full bg-warm-stone/50 border border-primary/10 rounded-xl px-4 py-3 text-xs font-sans text-primary focus:outline-none focus:border-accent-gold"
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
                      className="w-full bg-warm-stone/50 border border-primary/10 rounded-xl px-4 py-3 text-xs font-sans text-primary focus:outline-none focus:border-accent-gold"
                    />
                  </div>

                  {/* Dynamic Ticket Fields */}
                  {type === "ticket" && ticketPrices[ticketClass] > 0 && (
                    <div className="flex flex-col gap-4 border-t border-primary/5 pt-4 mt-2">
                      <div className="flex flex-col gap-1">
                        <label className="text-[10px] font-sans uppercase tracking-widest text-primary/60 font-bold flex items-center gap-1.5">
                          <CreditCard className="w-3.5 h-3.5" /> Credit Card Number
                        </label>
                        <input
                          required
                          type="text"
                          value={cardNumber}
                          onChange={(e) => setCardNumber(e.target.value.replace(/\D/g, "").slice(0, 16))}
                          placeholder="4111 2222 3333 4444"
                          className="w-full bg-warm-stone/50 border border-primary/10 rounded-xl px-4 py-3 text-xs font-sans text-primary focus:outline-none focus:border-accent-gold"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="flex flex-col gap-1">
                          <label className="text-[10px] font-sans uppercase tracking-widest text-primary/60 font-bold">
                            Expiry (MM/YY)
                          </label>
                          <input
                            required
                            type="text"
                            value={cardExpiry}
                            onChange={(e) => setCardExpiry(e.target.value.slice(0, 5))}
                            placeholder="12/28"
                            className="w-full bg-warm-stone/50 border border-primary/10 rounded-xl px-4 py-3 text-xs font-sans text-primary focus:outline-none focus:border-accent-gold"
                          />
                        </div>
                        <div className="flex flex-col gap-1">
                          <label className="text-[10px] font-sans uppercase tracking-widest text-primary/60 font-bold">
                            CVC
                          </label>
                          <input
                            required
                            type="password"
                            value={cardCVC}
                            onChange={(e) => setCardCVC(e.target.value.replace(/\D/g, "").slice(0, 3))}
                            placeholder="***"
                            className="w-full bg-warm-stone/50 border border-primary/10 rounded-xl px-4 py-3 text-xs font-sans text-primary focus:outline-none focus:border-accent-gold"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Dynamic Career Fields */}
                  {type === "career" && (
                    <div className="flex flex-col gap-4 border-t border-primary/5 pt-4 mt-2">
                      <div className="flex flex-col gap-1">
                        <label className="text-[10px] font-sans uppercase tracking-widest text-primary/60 font-bold">
                          Cover Letter / Statement of Purpose
                        </label>
                        <textarea
                          required
                          rows={4}
                          value={coverLetter}
                          onChange={(e) => setCoverLetter(e.target.value)}
                          placeholder="Tell us why you are interested in this position..."
                          className="w-full bg-warm-stone/50 border border-primary/10 rounded-xl px-4 py-3 text-xs font-sans text-primary focus:outline-none focus:border-accent-gold resize-none"
                        />
                      </div>
                      
                      <div className="flex flex-col gap-1">
                        <label className="text-[10px] font-sans uppercase tracking-widest text-primary/60 font-bold">
                          Resume Upload
                        </label>
                        <div 
                          className="border border-dashed border-primary/25 rounded-xl p-6 text-center bg-warm-stone/20 hover:bg-warm-stone/40 transition-colors cursor-pointer"
                          onClick={() => setResumeName("resume-jane-doe.pdf")}
                        >
                          <span className="text-xs font-sans text-primary/60">
                            {resumeName ? `Attached: ${resumeName}` : "Click to attach your Resume (PDF/DOCX)"}
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Dynamic Volunteer Fields */}
                  {type === "volunteer" && (
                    <div className="flex flex-col gap-4 border-t border-primary/5 pt-4 mt-2">
                      <div className="flex flex-col gap-1">
                        <label className="text-[10px] font-sans uppercase tracking-widest text-primary/60 font-bold">
                          Area of Interest
                        </label>
                        <select
                          value={volunteerArea}
                          onChange={(e) => setVolunteerArea(e.target.value)}
                          className="w-full bg-warm-stone/50 border border-primary/10 rounded-xl px-4 py-3 text-xs font-sans text-primary focus:outline-none focus:border-accent-gold"
                        >
                          <option value="mentorship">Educational Mentorship & Tutoring</option>
                          <option value="events">Summit & Community Series Logistics</option>
                          <option value="outreach">Family Outreach & Partnerships</option>
                          <option value="marketing">Creative Writing & Photography</option>
                        </select>
                      </div>

                      <div className="flex flex-col gap-1">
                        <label className="text-[10px] font-sans uppercase tracking-widest text-primary/60 font-bold">
                          Share your motivation
                        </label>
                        <textarea
                          required
                          rows={4}
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder="Why do you want to join our movement?"
                          className="w-full bg-warm-stone/50 border border-primary/10 rounded-xl px-4 py-3 text-xs font-sans text-primary focus:outline-none focus:border-accent-gold resize-none"
                        />
                      </div>
                    </div>
                  )}

                  {/* Submit Button with Loading Loader */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-premium w-full bg-primary text-warm-cream py-3.5 rounded-full text-xs font-bold font-sans uppercase tracking-widest mt-4 border border-primary hover:bg-transparent hover:text-primary cursor-pointer disabled:opacity-50 flex items-center justify-center"
                  >
                    {loading ? (
                      <span className="flex items-center gap-2">
                        <span className="w-4 h-4 border-2 border-warm-cream border-t-transparent rounded-full animate-spin" />
                        Processing...
                      </span>
                    ) : (
                      <>Submit Application <ArrowRight className="ml-2 w-4 h-4" /></>
                    )}
                  </button>
                </form>
              )}
            </div>
          ) : (
            /* COMPLETED SUCCESS STATE */
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center text-center py-6"
            >
              <div className="w-14 h-14 bg-accent-gold/15 rounded-full flex items-center justify-center mb-6">
                <Check className="w-7 h-7 text-accent-gold" />
              </div>

              <h4 className="text-xl font-serif text-primary mb-2">
                {type === "ticket" && "Registration Confirmed!"}
                {type === "career" && "Application Received!"}
                {type === "volunteer" && "Application Submitted!"}
              </h4>
              
              <p className="text-xs font-sans text-primary/75 max-w-sm leading-relaxed mb-6">
                {type === "ticket" && `Thank you, ${fullName}. A confirmation email with your digital pass has been sent to ${email}.`}
                {type === "career" && `Thank you, ${fullName}. Our design and people committee has received your resume and statement. We will reach out within 5 working days.`}
                {type === "volunteer" && `Welcome, ${fullName}. The Kindred committee will verify your details and coordinate a brief intro call.`}
              </p>

              {/* Printable Ticket mock representation */}
              {type === "ticket" && (
                <div className="w-full bg-white border border-primary/10 rounded-2xl p-5 text-left font-sans shadow-md border-t-4 border-t-accent-gold mb-6 relative">
                  {/* Decorative ticket notch cutout */}
                  <div className="absolute top-1/2 -left-2 w-4 h-4 rounded-full bg-warm-cream border-r border-primary/10 -translate-y-1/2" />
                  <div className="absolute top-1/2 -right-2 w-4 h-4 rounded-full bg-warm-cream border-l border-primary/10 -translate-y-1/2" />

                  <div className="flex justify-between items-start gap-4 mb-4">
                    <div>
                      <div className="text-[10px] uppercase text-primary/40 tracking-wider">Event</div>
                      <div className="text-xs font-serif font-bold text-primary">Kindred Global Summit 2026</div>
                    </div>
                    <div className="text-right">
                      <div className="text-[10px] uppercase text-primary/40 tracking-wider">Pass Class</div>
                      <div className="text-xs font-bold text-accent-gold uppercase">{ticketClass}</div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-xs mb-4">
                    <div>
                      <div className="text-[9px] uppercase text-primary/40 tracking-wider">Attendee</div>
                      <div className="font-semibold text-primary">{fullName}</div>
                    </div>
                    <div>
                      <div className="text-[9px] uppercase text-primary/40 tracking-wider">Quantity</div>
                      <div className="font-semibold text-primary">{ticketQty} Person(s)</div>
                    </div>
                  </div>

                  <div className="border-t border-primary/5 pt-4 flex justify-between items-center text-xs">
                    <div>
                      <div className="text-[9px] uppercase text-primary/40 tracking-wider">Ticket Code</div>
                      <div className="font-mono text-primary font-bold">KND-2026-{Math.floor(100000 + Math.random() * 900000)}</div>
                    </div>
                    <div className="w-10 h-10 border border-primary/20 flex items-center justify-center font-bold text-[10px] text-primary bg-warm-stone/20">
                      QR
                    </div>
                  </div>
                </div>
              )}

              <div className="flex gap-4 w-full">
                {type === "ticket" && (
                  <button
                    onClick={() => window.print()}
                    className="btn-premium flex-1 border border-primary/20 text-primary py-3 rounded-full text-xs font-bold font-sans uppercase tracking-widest hover:border-primary cursor-pointer"
                  >
                    Print Ticket
                  </button>
                )}
                <button
                  onClick={onClose}
                  className="btn-premium flex-1 bg-primary text-warm-cream py-3 rounded-full text-xs font-bold font-sans uppercase tracking-widest border border-primary hover:bg-transparent hover:text-primary cursor-pointer"
                >
                  Close Portal
                </button>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
