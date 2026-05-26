"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Shield } from "lucide-react"; 

export default function Home() {
  const [started, setStarted] = useState(false);
  const [scanComplete, setScanComplete] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [flash, setFlash] = useState(false);

  // Dynamic Skill Index Tracking for Standalone Boxes
  const [langIdx, setLangIdx] = useState(0);
  const [conceptIdx, setConceptIdx] = useState(0);
  const [toolIdx, setToolIdx] = useState(0);

  const languages = ["PYTHON", "C++"];
  const concepts = ["DSA", "DBMS", "OOPs"];
  const tools = ["Git/GitHub", "REST APIs", "VS Code", "Leaflet.js", "MS Excel"];
  const headerText = "ADITI_PORTFOLIO // INITIALIZING SECURE CONNECTION...";

  useEffect(() => {
    setMounted(true);

    // Speed increased by 2 steps: Timers shifted to 1000ms (1 second)
    const langInterval = setInterval(() => {
      setLangIdx((prev) => (prev + 1) % languages.length);
    }, 1000);

    const conceptInterval = setInterval(() => {
      setConceptIdx((prev) => (prev + 1) % concepts.length);
    }, 1000);

    const toolInterval = setInterval(() => {
      setToolIdx((prev) => (prev + 1) % tools.length);
    }, 1000);

    return () => {
      clearInterval(langInterval);
      clearInterval(conceptInterval);
      clearInterval(toolInterval);
    };
  }, []);

  if (!mounted) return null;

  const triggerFlash = (callback: () => void) => {
    setFlash(true);
    setTimeout(() => {
      setFlash(false);
      callback();
    }, 350);
  };

  const handleWatchClick = () => {
    setIsClicking(true);
    setTimeout(() => {
      triggerFlash(() => {
        setStarted(true);
        setTimeout(() => {
          triggerFlash(() => {
            setScanComplete(true);
          });
        }, 3000);
      });
    }, 1500);
  };

  return (
    <main className="min-h-screen bg-[#030712] relative overflow-y-auto overflow-x-hidden font-sans select-none scroll-smooth">
      
      {/* ⚡ FLASH OVERLAY */}
      <AnimatePresence>
        {flash && (
          <motion.div
            key="flash"
            initial={{ opacity: 0.9 }}
            animate={{ opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="fixed inset-0 z-[9999] pointer-events-none"
            style={{
              background: "radial-gradient(ellipse at center, rgba(0,240,255,0.95) 0%, rgba(0,100,200,0.7) 40%, rgba(0,0,0,0.0) 100%)",
            }}
          />
        )}
      </AnimatePresence>

      {/* 🌌 CINEMATIC BACKGROUND GRID */}
      <div 
        className="absolute inset-0 opacity-15 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(to right, #00f0ff 1px, transparent 1px),
            linear-gradient(to bottom, #00f0ff 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
        }}
      />
      
      <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-cyan-500/10 blur-[160px] rounded-full animate-pulse pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-blue-500/10 blur-[160px] rounded-full animate-pulse pointer-events-none" />

      <AnimatePresence mode="wait">
        
        {/* PHASE 1: THE WATCH CORE LANDING */}
        {!started && !scanComplete && (
          <div key="landing-phase" className="w-full min-h-screen flex flex-col items-center justify-center relative z-10">
            <motion.div
              exit={{ opacity: 0, scale: 1.1 }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
              className="flex flex-col items-center justify-center text-center"
            >
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mb-12 font-mono text-xs text-cyan-400/80 font-bold uppercase tracking-[0.2em] h-5"
              >
                {(() => {
  return headerText.split("").map((char, index) => (
    <motion.span
                      key={index}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: index * 0.04, ease: "easeIn" }}
                    >
                      {char}
                    </motion.span>
                  ));
                })()}
                <motion.span
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ repeat: Infinity, duration: 0.8 }}
                  className="inline-block w-2 h-4 bg-cyan-400 ml-1 align-middle"
                />
              </motion.div>

              <motion.div
                onHoverStart={() => setIsHovered(true)}
                onHoverEnd={() => setIsHovered(false)}
                onClick={handleWatchClick}
                className="relative w-80 h-80 md:w-96 md:h-96 cursor-pointer flex items-center justify-center group"
              >
                {isClicking && (
                  <motion.div
                    initial={{ scale: 0.8, opacity: 1 }}
                    animate={{ scale: 3, opacity: 0 }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                    className="absolute inset-0 rounded-full border-4 border-cyan-400 bg-cyan-500/10 blur-md z-40"
                  />
                )}

                <div className={`absolute inset-0 rounded-full border border-blue-500/30 transition-all duration-700 ${isHovered ? 'border-cyan-400 shadow-[0_0_40px_rgba(0,240,255,0.3)] scale-105' : ''}`} />

                <motion.div
                  animate={isClicking ? { rotate: 720 } : { rotate: 360 }}
                  transition={isClicking ? { duration: 1.5, ease: "backInOut" } : { repeat: Infinity, duration: 25, ease: "linear" }}
                  className="absolute inset-4 rounded-full border border-dashed border-cyan-500/40 opacity-80"
                />

                <motion.div
                  animate={isClicking ? { rotate: -720 } : { rotate: -360 }}
                  transition={isClicking ? { duration: 1.5, ease: "backInOut" } : { repeat: Infinity, duration: 15, ease: "linear" }}
                  className="absolute inset-10 rounded-full border-2 border-dotted border-blue-400/50"
                />

                <motion.div 
                  animate={isHovered ? { scale: 0.95 } : { scale: 1 }}
                  transition={{ duration: 0.4 }}
                  className="absolute inset-20 rounded-full bg-gradient-to-b from-[#071324] via-[#030914] to-[#01040a] border-2 border-cyan-500/30 shadow-[inset_0_0_20px_rgba(0,240,255,0.15)] flex items-center justify-center z-20 overflow-hidden"
                >
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
                    className="absolute inset-0 pointer-events-none origin-center"
                    style={{ background: "conic-gradient(from 0deg, rgba(0, 240, 255, 0.15) 0deg, rgba(0, 240, 255, 0) 90deg)" }}
                  />
                  <motion.div
                    animate={isHovered ? { boxShadow: ["0 0 15px rgba(0,240,255,0.4)", "0 0 25px rgba(0,240,255,0.7)", "0 0 15px rgba(0,240,255,0.4)"] } : { boxShadow: "0 0 10px rgba(0,140,255,0.3)" }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className={`w-14 h-14 rounded-full bg-[#050e1a] border-2 flex items-center justify-center ${isHovered ? 'border-cyan-400 bg-cyan-950/20' : 'border-blue-500/40'}`}
                  >
                    <Shield className={`w-6 h-6 ${isHovered ? 'text-cyan-400 drop-shadow-[0_0_8px_#00f0ff]' : 'text-blue-400/80'}`} />
                  </motion.div>
                </motion.div>
              </motion.div>

              <div className="mt-12 font-mono text-[10px] text-slate-500 tracking-wider">SECURE PROTOCOL // PORTFOLIO V2.0.26</div>
            </motion.div>
          </div>
        )}

        {/* PHASE 2: SYSTEM CODE COMPILER LOADING */}
        {started && !scanComplete && (
          <div key="scan-phase" className="w-full min-h-screen flex flex-col items-center justify-center relative z-10 px-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.6 }}
              className="relative w-full max-w-xl"
            >
              <motion.div 
                initial={{ top: "0%" }}
                animate={{ top: ["0%", "100%", "0%"] }}
                transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_15px_#00f0ff] z-20 pointer-events-none"
              />

              <div className="w-full bg-[#071324]/60 backdrop-blur-md border border-cyan-500/20 rounded-xl p-8 shadow-[0_0_50px_rgba(0,240,255,0.05)] relative overflow-hidden">
                <h1 className="text-cyan-400 text-2xl font-black tracking-[0.15em] uppercase mb-1 drop-shadow-[0_0_10px_rgba(0,240,255,0.4)]">
                  Compiling Core...
                </h1>
                <p className="text-xs font-mono text-blue-400/60 tracking-widest mb-6">
                  EXECUTION: ADITI_ENGINE_INIT // OPTIMIZING CODES
                </p>

                <div className="w-full h-[6px] bg-slate-950 rounded-full overflow-hidden border border-slate-800 p-[1px] mb-6">
                  <motion.div 
                    initial={{ width: "0%" }} 
                    animate={{ width: "100%" }} 
                    transition={{ duration: 2.5, ease: "easeInOut" }} 
                    className="h-full bg-gradient-to-r from-blue-600 to-cyan-400 rounded-full shadow-[0_0_10px_#00f0ff]" 
                  />
                </div>

                <div className="text-left font-mono text-[11px] space-y-1.5 bg-black/50 p-4 rounded border border-slate-900 text-slate-400 max-h-36 overflow-hidden">
                  <p className="text-blue-400 font-bold">[cmd] g++ -std=c++20 main.cpp -o aditi_portfolio</p>
                  <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="text-slate-500">parsing syntax tree... done.</motion.p>
                  <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }} className="text-emerald-400">✓ imported dependencies: [react, tailwindcss, framer-motion]</motion.p>
                  <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}>[loading] resolving logic structures...</motion.p>
                  <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6 }} className="text-cyan-400 font-bold">⚡ build status: 0 errors. launching runtime environment.</motion.p>
                </div>
              </div>
            </motion.div>
          </div>
        )}

        {/* PHASE 3: MAIN PORTFOLIO PANELS */}
        {started && scanComplete && (
          <div key="about-phase" className="w-full min-h-screen flex flex-col items-center justify-start relative z-10 px-6 py-20 overflow-y-auto">
            
            {/* SCREEN 1: CLEAN ABOUT ME PANEL */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="w-full max-w-5xl bg-[#071324]/40 backdrop-blur-md border border-cyan-500/10 rounded-xl p-8 relative overflow-hidden shadow-2xl text-left"
            >
              <div className="flex items-center justify-between border-b border-slate-900 pb-4 mb-6">
                <span className="font-mono text-xs text-cyan-400 tracking-widest">// ABOUT ME</span>
                <div className="flex gap-1.5"><span className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse" /></div>
              </div>

              <div className="space-y-4">
                <h3 className="text-white text-3xl font-black tracking-wide uppercase">
                  ADITI MAHESHWARI
                </h3>
                <p className="text-slate-300 font-sans text-sm leading-relaxed tracking-wide max-w-3xl">
                  Second-year B.Tech Computer Science student with a strong interest in Generative AI. Skilled in Python and core computer science concepts, currently exploring AI tools and prompt engineering. Quick learner with good problem-solving and communication skills.
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 font-mono text-[11px]">
                  <div className="bg-black/30 p-3 rounded border border-slate-900/60">
                    <span className="text-slate-500 block mb-1">EDUCATION</span>
                    <span className="text-blue-400 font-bold">B.Tech in Computer Science (2024 – 2028)</span>
                    <span className="text-slate-400 block text-[10px] mt-0.5">Arya College of Engineering and IT, Jaipur</span>
                  </div>
                  
                  <div className="bg-black/30 p-3 rounded border border-slate-900/60">
                    <span className="text-slate-500 block mb-1">CONTACT & NETWORKS</span>
                    <span className="text-cyan-400 font-bold block mb-2">adiimaheshwari88@gmail.com</span>
                    
                    <div className="flex gap-3 mt-2 pt-2 border-t border-slate-900">
                      <a href="https://www.linkedin.com/in/aditi-maheshwari-595460333" target="_blank" rel="noopener noreferrer" className="text-xs font-mono text-slate-400 hover:text-blue-400 transition-colors duration-300">[↗] LINKEDIN</a>
                      <a href="https://github.com/aditi85" target="_blank" rel="noopener noreferrer" className="text-xs font-mono text-slate-400 hover:text-cyan-400 transition-colors duration-300">[↗] GITHUB</a>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* SCREEN 2: THE HIGH-TECH STANDALONE SKILLS DASHBOARD */}
            <div className="w-full max-w-5xl mt-16 text-left">
              
              {/* Elegant SKILLS Title Block with Neon Accent Bar */}
              <div className="flex items-center gap-3.5 mb-8 px-1">
                <span className="w-2.5 h-7 bg-cyan-400 rounded-md shadow-[0_0_12px_#00f0ff]" />
                <h2 className="font-sans text-2xl font-black tracking-[0.25em] text-white uppercase drop-shadow-[0_0_15px_rgba(0,240,255,0.6)]">
                  SKILLS
                </h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
                
                {/* BOX 1: PROGRAMMING */}
                <motion.div 
                  initial={{ opacity: 0, y: 20 }} 
                  animate={{ opacity: 1, y: 0 }} 
                  transition={{ duration: 0.5, delay: 0.1 }} 
                  className="bg-[#0b192e]/60 backdrop-blur-xl border-2 border-cyan-500/40 rounded-2xl p-6 flex flex-col items-center shadow-[0_0_30px_rgba(6,182,212,0.15),inset_0_0_20px_rgba(6,182,212,0.1)] relative group overflow-hidden"
                >
                  <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent" />
                  <span className="font-sans text-xl font-extrabold text-cyan-400 tracking-[0.15em] mb-8 drop-shadow-[0_0_10px_rgba(6,182,212,0.6)]">PROGRAMMING</span>
                  
                  {/* Enhanced Cyber Core Ring */}
                  <div className="relative w-44 h-44 flex items-center justify-center mb-8">
                    <svg className="absolute w-full h-full animate-[spin_10s_linear_infinite]" viewBox="0 0 100 100">
                      <circle cx="50" cy="50" r="46" stroke="rgba(6,182,212,0.15)" strokeWidth="1.5" fill="none" />
                      <circle cx="50" cy="50" r="42" stroke="#00f0ff" strokeWidth="2.5" fill="none" strokeDasharray="45 15 10 10 5 15" className="drop-shadow-[0_0_8px_#00f0ff]" />
                    </svg>
                    <svg className="absolute w-[84%] h-[84%] animate-[spin_6s_linear_infinite_reverse]" viewBox="0 0 100 100">
                      <circle cx="50" cy="50" r="41" stroke="rgba(0,240,255,0.4)" strokeWidth="1" fill="none" strokeDasharray="6 8" />
                    </svg>
                    <div className="font-mono text-sm text-cyan-300 font-black tracking-widest text-center px-4 bg-black/90 py-3 rounded-xl border-2 border-cyan-400/50 shadow-[0_0_20px_rgba(0,240,255,0.3)] min-w-[120px] z-10 animate-pulse">
                      {languages[langIdx]}
                    </div>
                  </div>

                  {/* High-Contrast Reactive Skill Blocks */}
                  <div className="grid grid-cols-2 gap-2 mt-auto w-full">
                    {languages.map((lang, index) => {
                      const isActive = index === langIdx;
                      return (
                        <span 
                          key={lang} 
                          className={`px-3 py-2 font-mono text-xs text-center rounded-lg border transition-all duration-300 ${
                            isActive 
                              ? "text-white font-black bg-gradient-to-r from-cyan-950 to-cyan-900 border-cyan-400 shadow-[0_0_15px_rgba(0,240,255,0.4)] scale-105" 
                              : "text-slate-500 bg-slate-950/40 border-slate-900 opacity-60"
                          }`}
                        >
                          {lang}
                        </span>
                      );
                    })}
                  </div>
                </motion.div>

                {/* BOX 2: CORE CONCEPTS */}
                <motion.div 
                  initial={{ opacity: 0, y: 20 }} 
                  animate={{ opacity: 1, y: 0 }} 
                  transition={{ duration: 0.5, delay: 0.2 }} 
                  className="bg-[#0b192e]/60 backdrop-blur-xl border-2 border-blue-500/40 rounded-2xl p-6 flex flex-col items-center shadow-[0_0_30px_rgba(59,130,246,0.15),inset_0_0_20px_rgba(59,130,246,0.1)] relative group overflow-hidden"
                >
                  <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-blue-400 to-transparent" />
                  <span className="font-sans text-xl font-extrabold text-blue-400 tracking-[0.15em] mb-8 drop-shadow-[0_0_10px_rgba(59,130,246,0.6)]">CORE CONCEPTS</span>
                  
                  {/* Enhanced Cyber Core Ring */}
                  <div className="relative w-44 h-44 flex items-center justify-center mb-8">
                    <svg className="absolute w-full h-full animate-[spin_12s_linear_infinite]" viewBox="0 0 100 100">
                      <circle cx="50" cy="50" r="46" stroke="rgba(59,130,246,0.15)" strokeWidth="1.5" fill="none" />
                      <circle cx="50" cy="50" r="42" stroke="#3b82f6" strokeWidth="2.5" fill="none" strokeDasharray="50 15 5 20" className="drop-shadow-[0_0_8px_#3b82f6]" />
                    </svg>
                    <svg className="absolute w-[84%] h-[84%] animate-[spin_7s_linear_infinite_reverse]" viewBox="0 0 100 100">
                      <circle cx="50" cy="50" r="41" stroke="rgba(59,130,246,0.4)" strokeWidth="1" fill="none" strokeDasharray="5 7" />
                    </svg>
                    <div className="font-mono text-sm text-blue-300 font-black tracking-widest text-center px-4 bg-black/90 py-3 rounded-xl border-2 border-blue-400/50 shadow-[0_0_20px_rgba(59,130,246,0.3)] min-w-[120px] z-10 animate-pulse">
                      {concepts[conceptIdx]}
                    </div>
                  </div>

                  {/* High-Contrast Reactive Skill Blocks */}
                  <div className="grid grid-cols-3 gap-1.5 mt-auto w-full">
                    {concepts.map((concept, index) => {
                      const isActive = index === conceptIdx;
                      return (
                        <span 
                          key={concept} 
                          className={`px-2 py-2 font-mono text-[11px] text-center rounded-lg border transition-all duration-300 ${
                            isActive 
                              ? "text-white font-black bg-gradient-to-r from-blue-950 to-blue-900 border-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.4)] scale-105" 
                              : "text-slate-500 bg-slate-950/40 border-slate-900 opacity-60"
                          }`}
                        >
                          {concept}
                        </span>
                      );
                    })}
                  </div>
                </motion.div>

                {/* BOX 3: TOOLS */}
                <motion.div 
                  initial={{ opacity: 0, y: 20 }} 
                  animate={{ opacity: 1, y: 0 }} 
                  transition={{ duration: 0.5, delay: 0.3 }} 
                  className="bg-[#0b192e]/60 backdrop-blur-xl border-2 border-slate-700 rounded-2xl p-6 flex flex-col items-center shadow-[0_0_30px_rgba(148,163,184,0.1),inset_0_0_20px_rgba(148,163,184,0.05)] relative group overflow-hidden"
                >
                  <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-slate-400 to-transparent" />
                  <span className="font-sans text-xl font-extrabold text-slate-300 tracking-[0.15em] mb-8 drop-shadow-[0_0_10px_rgba(148,163,184,0.4)]">TOOLS</span>
                  
                  {/* Enhanced Cyber Core Ring */}
                  <div className="relative w-44 h-44 flex items-center justify-center mb-8">
                    <svg className="absolute w-full h-full animate-[spin_14s_linear_infinite]" viewBox="0 0 100 100">
                      <circle cx="50" cy="50" r="46" stroke="rgba(148,163,184,0.15)" strokeWidth="1.5" fill="none" />
                      <circle cx="50" cy="50" r="42" stroke="#94a3b8" strokeWidth="2.2" fill="none" strokeDasharray="20 20 20 20" className="drop-shadow-[0_0_6px_rgba(148,163,184,0.6)]" />
                    </svg>
                    <svg className="absolute w-[84%] h-[84%] animate-[spin_9s_linear_infinite_reverse]" viewBox="0 0 100 100">
                      <circle cx="50" cy="50" r="41" stroke="rgba(148,163,184,0.3)" strokeWidth="1" fill="none" strokeDasharray="3 5" />
                    </svg>
                    <div className="font-mono text-sm text-slate-200 font-black tracking-widest text-center px-3 bg-black/90 py-3 rounded-xl border-2 border-slate-500 shadow-[0_0_15px_rgba(255,255,255,0.15)] min-w-[120px] z-10 animate-pulse">
                      {tools[toolIdx]}
                    </div>
                  </div>

                  {/* High-Contrast Reactive Skill Blocks */}
                  <div className="flex flex-wrap gap-1.5 justify-center mt-auto w-full">
                    {tools.map((tool, index) => {
                      const isActive = index === toolIdx;
                      return (
                        <span 
                          key={tool} 
                          className={`px-2.5 py-1.5 font-mono text-[10px] rounded-md border transition-all duration-300 ${
                            isActive 
                              ? "text-white font-black bg-slate-800 border-slate-400 shadow-[0_0_12px_rgba(255,255,255,0.2)] scale-105" 
                              : "text-slate-500 bg-slate-950/40 border-slate-900 opacity-60"
                          }`}
                        >
                          {tool}
                        </span>
                      );
                    })}
                  </div>
                </motion.div>
              </div>
            </div>

            {/* 🚀 SCREEN 3: ADITI'S DEPLOYED OPERATIONS (PROJECTS) */}
<div className="w-full max-w-5xl mt-20 text-left pb-20">
  
  {/* Elegant PROJECTS Title Block with Neon Accent Bar */}
  <div className="flex items-center gap-3.5 mb-10 px-1">
    <span className="w-2.5 h-7 bg-blue-500 rounded-md shadow-[0_0_12px_#3b82f6]" />
    <h2 className="font-sans text-2xl font-black tracking-[0.25em] text-white uppercase drop-shadow-[0_0_15px_rgba(59,130,246,0.6)]">
      PROJECTS
    </h2>
  </div>

  {/* Grid Layout for Actual Projects */}
  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
    
    {/* 1st PROJECT CARD: TAILMATES */}
    <motion.div 
      whileHover={{ y: -6, scale: 1.01 }}
      className="bg-[#071324]/40 backdrop-blur-md border border-slate-900 hover:border-cyan-500/40 rounded-xl p-6 flex flex-col justify-between min-h-[300px] transition-all duration-300 relative group overflow-hidden shadow-2xl"
    >
      <div>
        {/* Title and Exact Subtitle Requested */}
        <h3 className="text-white text-3xl font-black tracking-wider group-hover:text-cyan-400 transition-colors duration-300 drop-shadow-[0_0_10px_rgba(6,182,212,0.2)]">
          TailMates
        </h3>
        <span className="font-mono text-[11px] text-slate-400 font-bold tracking-wider block mt-1.5 opacity-90">
          // AI Powered Animal Healthcare & Management System
        </span>
        
        <p className="text-slate-300 text-xs mt-5 font-sans leading-relaxed">
          Designed and developed a full-stack AI-powered animal healthcare platform enabling appointment scheduling, pet profile management, vaccination reminders, emergency support, and AI-driven symptom analysis.
        </p>
        <p className="text-slate-400 font-mono text-[11px] mt-3 leading-relaxed border-t border-slate-900/60 pt-3">
          &gt;_ Implemented responsive UI, secure authentication, cloud database integration, and real-time healthcare tracking with modern dashboard architecture.
        </p>
      </div>

      <div className="flex flex-wrap gap-2 mt-6 font-mono text-[10px]">
        <span className="px-2.5 py-1 bg-slate-950 text-cyan-400 rounded border border-cyan-500/20 shadow-[0_0_8px_rgba(6,182,212,0.1)]">[Next.js]</span>
        <span className="px-2.5 py-1 bg-slate-950 text-cyan-400 rounded border border-cyan-500/20 shadow-[0_0_8px_rgba(6,182,212,0.1)]">[Gemini API]</span>
        <span className="px-2.5 py-1 bg-slate-950 text-slate-400 rounded border border-slate-800">[Tailwind CSS]</span>
        <span className="px-2.5 py-1 bg-slate-950 text-slate-400 rounded border border-slate-800">[Firebase]</span>
      </div>
    </motion.div>

    {/* 2nd PROJECT CARD: SMART REMINDER APP */}
    <motion.div 
      whileHover={{ y: -6, scale: 1.01 }}
      className="bg-[#071324]/40 backdrop-blur-md border border-slate-900 hover:border-blue-500/40 rounded-xl p-6 flex flex-col justify-between min-h-[300px] transition-all duration-300 relative group overflow-hidden shadow-2xl"
    >
      <div>
        {/* Title and Positioned Subtitle */}
        <h3 className="text-white text-3xl font-black tracking-wider group-hover:text-blue-400 transition-colors duration-300 drop-shadow-[0_0_10px_rgba(59,130,246,0.2)]">
          SMART REMINDER SYSTEM
        </h3>
        <span className="font-mono text-[10px] text-slate-400 font-bold tracking-widest block mt-1.5 uppercase opacity-80">
          // Automated Condition Alerts
        </span>
        
        <p className="text-slate-300 text-xs mt-5 font-sans leading-relaxed">
          Developed a reminder application for managing tasks and notifications. Implemented precise time-based alerts utilizing server-side Python mechanics coupled with lightweight client scripts.
        </p>
        <p className="text-slate-400 font-mono text-[11px] mt-3 leading-relaxed border-t border-slate-900/60 pt-3">
          &gt;_ Integrated a live weather API engine to dynamically evaluate weather metrics and trigger specific condition-based environment alerts through a user-friendly interface.
        </p>
      </div>

      <div className="flex flex-wrap gap-2 mt-6 font-mono text-[10px]">
        <span className="px-2.5 py-1 bg-slate-950 text-blue-400 rounded border border-blue-500/20 shadow-[0_0_8px_rgba(59,130,246,0.1)]">[Python]</span>
        <span className="px-2.5 py-1 bg-slate-950 text-blue-400 rounded border border-blue-500/20 shadow-[0_0_8px_rgba(59,130,246,0.1)]">[Weather API]</span>
        <span className="px-2.5 py-1 bg-slate-950 text-slate-400 rounded border border-slate-800">[JavaScript]</span>
        <span className="px-2.5 py-1 bg-slate-950 text-slate-400 rounded border border-slate-800">[HTML/CSS]</span>
      </div>
    </motion.div>

  </div>
</div>

</div>
)}

</AnimatePresence>
</main>
);
}