"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import Loader from "@/components/Loader";
import CustomCursor from "@/components/CustomCursor";
import AudioSystem from "@/components/AudioSystem";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function AppWrapper({ children }: { children: React.ReactNode }) {
  const [isLoading, setIsLoading] = useState(true);
  const pathname = usePathname();

  useEffect(() => {
    // Keep loading state on reload
    // In production, we could restrict it to show once per session,
    // but for a demonstration, showing it on fresh loads is highly requested.
    const hasLoaded = sessionStorage.getItem("kindred-loader-shown");
    if (hasLoaded) {
      // Option: skip loader for returning clicks (subpages) if already loaded once in this tab session
      // For this demo, let's make it run once per tab session.
      setIsLoading(false);
    }
  }, []);

  const handleLoaderComplete = () => {
    setIsLoading(false);
    sessionStorage.setItem("kindred-loader-shown", "true");
  };

  return (
    <>
      {/* Premium custom mouse cursor */}
      <CustomCursor />

      {/* Web Audio Ambient Synth */}
      <AudioSystem />

      {/* Cinematic Loading Overlay */}
      <AnimatePresence mode="wait">
        {isLoading && (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="fixed inset-0 z-[9999]"
          >
            <Loader onComplete={handleLoaderComplete} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main App Layout Wrapper */}
      <div className={`min-h-screen flex flex-col transition-opacity duration-1000 ${isLoading ? "opacity-0 h-screen overflow-hidden" : "opacity-100"}`}>
        {/* Navigation Header */}
        {!isLoading && <Navbar />}

        {/* Dynamic Page Content with transitions */}
        <main className="flex-grow">
          <AnimatePresence mode="wait">
            <motion.div
              key={pathname}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Global Footer */}
        {!isLoading && <Footer />}
      </div>
    </>
  );
}
