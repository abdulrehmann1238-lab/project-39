"use client";

import { useEffect, useState } from "react";

// Web Audio API State (module-level to persist across component remounts)
let audioCtx: AudioContext | null = null;
let masterGain: GainNode | null = null;
let oscillators: { osc: OscillatorNode; gain: GainNode }[] = [];
let lfo: OscillatorNode | null = null;
let filter: BiquadFilterNode | null = null;

// Global listeners registry to synchronize audio toggle across header/footer
const listeners = new Set<(isPlaying: boolean) => void>();

export const toggleGlobalAudio = (forceState?: boolean) => {
  const nextPlaying = forceState !== undefined ? forceState : !isGlobalAudioPlaying();
  
  if (nextPlaying) {
    startAudio();
  } else {
    stopAudio();
  }
  
  listeners.forEach((l) => l(nextPlaying));
  if (typeof window !== "undefined") {
    localStorage.setItem("kindred-audio-enabled", nextPlaying ? "true" : "false");
  }
};

export const isGlobalAudioPlaying = () => {
  if (typeof window === "undefined") return false;
  return localStorage.getItem("kindred-audio-enabled") === "true";
};

export const subscribeToAudioState = (callback: (isPlaying: boolean) => void) => {
  listeners.add(callback);
  callback(isGlobalAudioPlaying());
  return () => {
    listeners.delete(callback);
  };
};

function startAudio() {
  if (typeof window === "undefined") return;

  try {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!audioCtx) {
      audioCtx = new AudioContextClass();
    }

    if (audioCtx.state === "suspended") {
      audioCtx.resume();
    }

    if (masterGain) {
      // Already running, just fade in
      masterGain.gain.linearRampToValueAtTime(0.12, audioCtx.currentTime + 2.5);
      return;
    }

    // Initialize audio node graph
    masterGain = audioCtx.createGain();
    masterGain.gain.setValueAtTime(0, audioCtx.currentTime);

    // Warm Lowpass Filter
    filter = audioCtx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(350, audioCtx.currentTime);
    filter.Q.setValueAtTime(1, audioCtx.currentTime);

    // Dynamic Swell LFO
    lfo = audioCtx.createOscillator();
    lfo.type = "sine";
    lfo.frequency.setValueAtTime(0.08, audioCtx.currentTime); // very slow swell, ~12 seconds per cycle

    const lfoGain = audioCtx.createGain();
    lfoGain.gain.setValueAtTime(80, audioCtx.currentTime); // modulate filter by +/- 80Hz

    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    lfo.start();

    // Sound Generator Chord (F Major 7: F2, C3, A3, E4)
    const frequencies = [87.31, 130.81, 220.0, 329.63]; 
    
    frequencies.forEach((freq, i) => {
      const osc = audioCtx!.createOscillator();
      const oscGain = audioCtx!.createGain();
      
      // Triangle waves have a lovely soft flute/woodwind timbre
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, audioCtx!.currentTime);
      
      // Slight detune for lush organic chorusing
      osc.detune.setValueAtTime((Math.random() - 0.5) * 12, audioCtx!.currentTime);

      oscGain.gain.setValueAtTime(0.08 / frequencies.length, audioCtx!.currentTime);
      
      osc.connect(oscGain);
      oscGain.connect(filter!);
      osc.start();
      
      oscillators.push({ osc, gain: oscGain });
    });

    filter.connect(masterGain);
    masterGain.connect(audioCtx.destination);

    // Fade in chord gently
    masterGain.gain.linearRampToValueAtTime(0.12, audioCtx.currentTime + 3);
  } catch (error) {
    console.warn("Web Audio API not supported or blocked", error);
  }
}

function stopAudio() {
  if (!audioCtx || !masterGain) return;
  // Fade out chord
  masterGain.gain.linearRampToValueAtTime(0, audioCtx.currentTime + 1.5);
  // We keep the nodes running so we can resume them, but stop the audio processing after fade
}

export default function AudioSystem() {
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    // Initial sync
    const unsubscribe = subscribeToAudioState((playing) => {
      setIsPlaying(playing);
    });

    // Auto-resume if stored preference was active
    if (isGlobalAudioPlaying()) {
      startAudio();
    }

    return () => {
      unsubscribe();
    };
  }, []);

  return null; // pure headless controller
}
