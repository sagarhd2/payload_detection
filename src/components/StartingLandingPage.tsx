import React, { useState, useEffect, useRef } from 'react';
import {
  ShieldCheck,
  ArrowRight,
  Activity,
  Terminal,
  BookOpen,
  Server,
  MessageSquare,
  Layers,
  Cpu,
  Lock,
  Zap,
  CheckCircle2,
  Sparkles,
  Info,
  ShieldAlert,
  Flame,
} from 'lucide-react';
import { AgentStatus } from '../types';

interface StartingLandingPageProps {
  status: AgentStatus;
  onGetStarted: (targetTab?: 'login' | 'training' | 'feeds' | 'sandbox' | 'logs') => void;
  onOpenPortScanner: () => void;
  onOpenChat: () => void;
  onOpenPresentation: () => void;
  onOpenMyInfo: () => void;
}

export const StartingLandingPage: React.FC<StartingLandingPageProps> = ({
  status,
  onGetStarted,
  onOpenPortScanner,
  onOpenChat,
  onOpenPresentation,
  onOpenMyInfo,
}) => {
  const [booting, setBooting] = useState(true);
  const [bootProgress, setBootProgress] = useState(0);
  const [threatsBlockedCount, setThreatsBlockedCount] = useState(1284);
  const [activeLogIndex, setActiveLogIndex] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Boot sequence timer
  useEffect(() => {
    const timer = setInterval(() => {
      setBootProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => setBooting(false), 300);
          return 100;
        }
        return prev + 15;
      });
    }, 150);
    return () => clearInterval(timer);
  }, []);

  // Live threat counter increment
  useEffect(() => {
    const interval = setInterval(() => {
      setThreatsBlockedCount((prev) => prev + Math.floor(Math.random() * 3) + 1);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  // Terminal log cycler
  const terminalLogs = [
    "[12:00:01] AST Lexer initialized → 2,600 compiled signatures active",
    "[12:00:03] Intercepted payload: ' OR 1=1 -- → tautology detected → BLOCKED",
    "[12:00:07] CISA KEV & NVD CVE feeds synchronized successfully",
    "[12:00:12] Gemini 4 Hydrogen model weights validated (Precision: 99.89%)",
    "[12:00:18] Autonomous 24h retraining cron scheduled (Next: 00:00 UTC)",
  ];

  useEffect(() => {
    const logInterval = setInterval(() => {
      setActiveLogIndex((prev) => (prev + 1) % terminalLogs.length);
    }, 3500);
    return () => clearInterval(logInterval);
  }, [terminalLogs.length]);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  if (booting) {
    return (
      <div className="fixed inset-0 z-50 bg-[#090811] flex flex-col items-center justify-center font-mono text-[#F5F3FF]">
        <div className="w-80 space-y-4 text-center">
          <div className="relative flex items-center justify-center w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-[#A855F7] via-[#7C3AED] to-[#100E1C] border border-[rgba(168,85,247,0.8)] shadow-2xl shadow-[#A855F7]/50 animate-pulse">
            <ShieldCheck className="w-8 h-8 text-[#F5F3FF]" />
          </div>
          <div className="text-sm font-bold tracking-widest text-[#C4B5FD]">
            INITIALIZING SENTINEL DEFENSE MATRIX...
          </div>
          <div className="w-full bg-[#171426] rounded-full h-2 overflow-hidden border border-[rgba(168,85,247,0.3)]">
            <div
              className="bg-gradient-to-r from-[#7C3AED] to-[#E879F9] h-full transition-all duration-150"
              style={{ width: `${bootProgress}%` }}
            ></div>
          </div>
          <div className="text-[11px] text-[#AAA3BD]">
            Loading AST Lexer &amp; Gemini Security Core [{bootProgress}%]
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      onMouseMove={handleMouseMove}
      className="min-h-screen bg-[#090811] text-[#F5F3FF] obsidian-grid flex flex-col font-sans selection:bg-[#A855F7]/30 selection:text-[#E879F9] relative overflow-hidden"
    >
      {/* Soft mouse-following purple glow */}
      <div
        className="absolute pointer-events-none w-[500px] h-[500px] rounded-full bg-[#A855F7]/10 blur-3xl transition-all duration-300 -translate-x-1/2 -translate-y-1/2 z-0"
        style={{ left: mousePos.x, top: mousePos.y }}
      ></div>

      {/* Floating blurred gradient orbs */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-[#7C3AED]/15 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-1/3 right-10 w-[500px] h-[500px] bg-[#E879F9]/10 rounded-full blur-[150px] pointer-events-none"></div>

      {/* Top Header Bar */}
      <header className="border-b border-[rgba(168,85,247,0.2)] bg-[#100E1C]/95 backdrop-blur sticky top-0 z-50 font-mono">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-br from-[#A855F7] via-[#7C3AED] to-[#100E1C] border border-[rgba(168,85,247,0.6)] shadow-md text-white">
              <ShieldCheck className="w-5 h-5 text-[#F5F3FF]" />
            </div>
            <div>
              <span className="font-extrabold text-base tracking-wide text-[#F5F3FF]">
                AegisSQL Sentinel
              </span>
              <span className="ml-2 text-[10px] text-[#A855F7] hidden sm:inline">
                Autonomous Defense Matrix
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-2.5">
            <button
              onClick={onOpenMyInfo}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#171426] hover:bg-[#211B35] text-[#C4B5FD] hover:text-[#F5F3FF] border border-[rgba(168,85,247,0.4)] text-xs font-bold transition-all cursor-pointer shadow-sm"
              title="Open My Info - Project Overview"
            >
              <Info className="w-3.5 h-3.5 text-[#A855F7]" />
              <span>My Info</span>
            </button>

            <button
              onClick={onOpenPresentation}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#171426] hover:bg-[#211B35] text-[#AAA3BD] hover:text-[#F5F3FF] border border-[rgba(168,85,247,0.2)] text-xs font-bold transition-all cursor-pointer"
              title="Open Architecture & Training Slides"
            >
              <BookOpen className="w-3.5 h-3.5 text-[#A855F7]" />
              <span>Project Deck</span>
            </button>

            <button
              onClick={onOpenChat}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-[#A855F7] to-[#7C3AED] hover:from-[#C4B5FD] hover:to-[#A855F7] text-white border border-[#A855F7] text-xs font-bold transition-all cursor-pointer shadow-sm"
              title="Open Gemini Multi-Turn Security Chatbot"
            >
              <MessageSquare className="w-3.5 h-3.5 text-white" />
              <span>Ask Security AI</span>
            </button>
          </div>
        </div>
      </header>

      {/* Live Threat Counter Floating Banner in Corner */}
      <div className="absolute top-20 right-4 sm:right-8 z-40 hidden md:flex items-center gap-2.5 px-4 py-2 rounded-2xl bg-[#171426]/90 border border-[rgba(168,85,247,0.4)] shadow-xl backdrop-blur font-mono animate-bounce">
        <Flame className="w-4 h-4 text-[#FB7185] animate-pulse" />
        <div className="text-xs">
          <span className="text-[#AAA3BD]">Threats blocked today:</span>{' '}
          <span className="font-extrabold text-[#E879F9]">{threatsBlockedCount.toLocaleString()}</span>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-16 sm:pt-20 sm:pb-24 border-b border-[rgba(168,85,247,0.15)] bg-gradient-to-b from-[#090811] to-[#100E1C] z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          {/* Status Subtitle Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#171426] border border-[rgba(168,85,247,0.3)] text-[#C4B5FD] text-xs font-mono font-semibold mb-6 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-[#E879F9] animate-pulse"></span>
            <span>NEXT-GEN AUTONOMOUS SQL INJECTION DEFENSE &amp; LEARNING MATRIX</span>
          </div>

          {/* 3D-Style Rotating Glowing Shield Graphic with Incoming Payload Simulation */}
          <div className="relative w-32 h-32 mx-auto mb-8 flex items-center justify-center">
            {/* Orbiting Ring */}
            <div className="absolute inset-0 rounded-full border border-[rgba(168,85,247,0.4)] animate-[spin_10s_linear_infinite]"></div>
            <div className="absolute -inset-2 rounded-full border border-dashed border-[rgba(232,121,249,0.3)] animate-[spin_15s_linear_infinite_reverse]"></div>
            
            {/* Core Shield */}
            <div className="relative w-20 h-20 rounded-2xl bg-gradient-to-br from-[#A855F7] via-[#7C3AED] to-[#211B35] border-2 border-[rgba(232,121,249,0.8)] shadow-2xl shadow-[#A855F7]/60 flex items-center justify-center animate-pulse">
              <ShieldCheck className="w-10 h-10 text-[#F5F3FF]" />
              <div className="absolute -bottom-2 px-2 py-0.5 bg-[#090811] border border-[#34D399] text-[#34D399] text-[9px] font-mono font-bold rounded-full uppercase tracking-wider">
                BLOCKED
              </div>
            </div>

            {/* Flying attack simulation text */}
            <div className="absolute -left-36 top-1 text-[10px] font-mono text-[#FB7185] bg-[#171426] px-2 py-0.5 rounded border border-[#FB7185]/40 animate-pulse hidden sm:block">
              &apos; OR 1=1 -- &rarr; 🛡️
            </div>
            <div className="absolute -right-36 bottom-2 text-[10px] font-mono text-[#FB7185] bg-[#171426] px-2 py-0.5 rounded border border-[#FB7185]/40 animate-pulse hidden sm:block">
              UNION SELECT &rarr; 🛡️
            </div>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-[#F5F3FF] max-w-4xl mx-auto leading-tight sm:leading-none">
            Stop SQL Injection at the Lexical{' '}
            <span className="bg-gradient-to-r from-[#A855F7] via-[#E879F9] to-[#C4B5FD] bg-clip-text text-transparent animate-pulse">
              AST Boundary
            </span>
            .
          </h1>

          <p className="mt-5 text-sm sm:text-base lg:text-lg text-[#AAA3BD] max-w-3xl mx-auto leading-relaxed">
            AegisSQL Sentinel intercepts sophisticated injection vectors—tautologies, column enumeration,
            blind time delays, and AST bypasses. Continuous 24-hour autonomous retraining synthesizes real-world
            threat telemetry from OWASP Honeypot clusters and CVE advisories.
          </p>

          {/* Typewriter Terminal Log Strip */}
          <div className="mt-6 max-w-xl mx-auto bg-[#100E1C] border border-[rgba(168,85,247,0.3)] rounded-xl p-3 text-xs font-mono text-[#C4B5FD] shadow-inner flex items-center gap-2.5">
            <Terminal className="w-4 h-4 text-[#A855F7] shrink-0 animate-pulse" />
            <div className="truncate flex-1 text-left">
              <span>{terminalLogs[activeLogIndex]}</span>
              <span className="inline-block w-1.5 h-3 bg-[#E879F9] ml-1 animate-pulse"></span>
            </div>
          </div>

          {/* Core Action CTAs */}
          <div className="mt-8 sm:mt-10 flex flex-wrap items-center justify-center gap-3.5 font-mono">
            <button
              onClick={() => onGetStarted('login')}
              className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#A855F7] to-[#7C3AED] hover:from-[#C4B5FD] hover:to-[#A855F7] text-white font-black text-sm tracking-wide shadow-xl shadow-[#A855F7]/30 border border-[#A855F7] flex items-center gap-2.5 transition-all hover:scale-105 active:scale-95 cursor-pointer group"
            >
              <span>Get Started</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={onOpenMyInfo}
              className="px-6 py-3.5 rounded-xl bg-[#171426] hover:bg-[#211B35] text-[#C4B5FD] hover:text-[#F5F3FF] font-extrabold text-xs sm:text-sm border border-[rgba(168,85,247,0.4)] flex items-center gap-2.5 transition-all hover:scale-105 cursor-pointer shadow-md"
            >
              <Info className="w-4 h-4 text-[#A855F7]" />
              <span>Explore My Project</span>
            </button>

            <button
              onClick={onOpenChat}
              className="px-5 py-3.5 rounded-xl bg-[#171426] hover:bg-[#211B35] text-[#F5F3FF] hover:text-[#A855F7] font-bold text-xs sm:text-sm border border-[rgba(168,85,247,0.3)] flex items-center gap-2 transition-all cursor-pointer shadow-md"
            >
              <MessageSquare className="w-4 h-4 text-[#A855F7]" />
              <span>Ask Security AI</span>
            </button>

            <button
              onClick={onOpenPortScanner}
              className="px-5 py-3.5 rounded-xl bg-[#100E1C] hover:bg-[#171426] text-[#AAA3BD] hover:text-[#A855F7] font-bold text-xs sm:text-sm border border-[rgba(168,85,247,0.2)] flex items-center gap-2 transition-all cursor-pointer"
            >
              <Server className="w-4 h-4 text-[#A855F7]" />
              <span>Nmap Port Scanner</span>
            </button>
          </div>

          {/* Quick Metrics Strip */}
          <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-4xl mx-auto text-left font-mono">
            <div className="p-3.5 rounded-xl bg-[#171426] border border-[rgba(168,85,247,0.2)] shadow-md hover:border-[rgba(168,85,247,0.5)] transition-colors">
              <span className="text-[11px] text-[#77718B] block">Model Engine</span>
              <span className="text-sm sm:text-base font-black text-[#F5F3FF]">{status.modelVersion}</span>
              <span className="text-[10px] text-[#34D399] mt-0.5 block flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" /> Online &amp; Synchronized
              </span>
            </div>

            <div className="p-3.5 rounded-xl bg-[#171426] border border-[rgba(168,85,247,0.2)] shadow-md hover:border-[rgba(168,85,247,0.5)] transition-colors">
              <span className="text-[11px] text-[#77718B] block">Detection Accuracy</span>
              <span className="text-sm sm:text-base font-black text-[#A855F7]">{status.accuracyRate}%</span>
              <span className="text-[10px] text-[#AAA3BD] mt-0.5 block">
                False Positive: {status.falsePositiveRate}%
              </span>
            </div>

            <div className="p-3.5 rounded-xl bg-[#171426] border border-[rgba(168,85,247,0.2)] shadow-md hover:border-[rgba(168,85,247,0.5)] transition-colors">
              <span className="text-[11px] text-[#77718B] block">Active Signatures</span>
              <span className="text-sm sm:text-base font-black text-[#F5F3FF]">
                {status.activeSignaturesCount.toLocaleString()}
              </span>
              <span className="text-[10px] text-[#A855F7] mt-0.5 block">Compiled AST Rules</span>
            </div>

            <div className="p-3.5 rounded-xl bg-[#171426] border border-[rgba(168,85,247,0.2)] shadow-md hover:border-[rgba(168,85,247,0.5)] transition-colors">
              <span className="text-[11px] text-[#77718B] block">Training Cycle</span>
              <span className="text-sm sm:text-base font-black text-[#F5F3FF]">Every 24h</span>
              <span className="text-[10px] text-[#AAA3BD] mt-0.5 block">00:00 UTC Scheduled</span>
            </div>
          </div>
        </div>
      </section>

      {/* MY INFO – PROJECT OVERVIEW Section */}
      <section className="py-14 sm:py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex-1">
        <div className="text-center mb-8">
          <h2 className="text-2xl sm:text-3xl font-black text-[#F5F3FF] tracking-tight">
            MY INFO – PROJECT OVERVIEW
          </h2>
          <p className="text-xs sm:text-sm text-[#AAA3BD] mt-2 font-mono">
            Explore the architecture, core modules, and technical specifications of AegisSQL Sentinel.
          </p>
        </div>

        {/* Attractive Central Card */}
        <div className="bg-[#211B35] border-2 border-[rgba(168,85,247,0.4)] rounded-2xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#A855F7] via-[#7C3AED] to-[#E879F9]"></div>

          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[rgba(168,85,247,0.2)]">
              <div>
                <span className="text-[10px] uppercase tracking-widest text-[#A855F7] font-mono font-bold block mb-1">
                  PROJECT SPECIFICATION RECORD
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-[#F5F3FF]">AegisSQL Sentinel</h3>
              </div>
              <span className="px-3 py-1 rounded-full bg-[#171426] text-[#C4B5FD] border border-[rgba(168,85,247,0.3)] text-xs font-mono font-bold">
                AI-Based Cybersecurity
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm font-mono">
              <div className="p-4 rounded-xl bg-[#100E1C] border border-[rgba(168,85,247,0.2)]">
                <span className="text-[#A855F7] font-bold block mb-1">Project Category:</span>
                <span className="text-[#F5F3FF]">AI-Based Cybersecurity</span>
              </div>
              <div className="p-4 rounded-xl bg-[#100E1C] border border-[rgba(168,85,247,0.2)]">
                <span className="text-[#A855F7] font-bold block mb-1">Main Focus:</span>
                <span className="text-[#F5F3FF]">SQL Injection Detection and Network Port Scanning</span>
              </div>
            </div>

            <div className="p-4 sm:p-5 rounded-xl bg-[#100E1C] border border-[rgba(168,85,247,0.2)] text-xs sm:text-sm text-[#AAA3BD] leading-relaxed">
              <strong className="text-[#C4B5FD] block mb-1.5 font-mono">Short Description:</strong>
              An intelligent security application designed to detect SQL injection vulnerabilities, analyze suspicious inputs, and perform basic network port scanning.
            </div>

            <div className="pt-2 text-center font-mono">
              <button
                onClick={onOpenMyInfo}
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-[#A855F7] to-[#7C3AED] hover:from-[#C4B5FD] hover:to-[#A855F7] text-white font-black text-sm tracking-wide shadow-xl shadow-[#A855F7]/30 border border-[#A855F7] flex items-center justify-center gap-3 transition-all hover:scale-105 active:scale-95 cursor-pointer mx-auto group"
              >
                <span>Explore My Project</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Callout Banner */}
        <div className="mt-12 p-6 sm:p-8 rounded-2xl bg-[#171426] border border-[rgba(168,85,247,0.3)] shadow-2xl flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-black text-lg sm:text-xl text-[#F5F3FF]">
                Ready to Test SQL Injection Defense?
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#AAA3BD] mt-1.5 max-w-xl font-mono">
              Launch the live Target Auth Portal to run real attack payloads like{' '}
              <code className="text-[#A855F7] bg-[#090811] px-1 rounded">admin' OR '1'='1</code>,{' '}
              <code className="text-[#A855F7] bg-[#090811] px-1 rounded">ORDER BY 1</code>, and{' '}
              <code className="text-[#A855F7] bg-[#090811] px-1 rounded">SUBSTRING(@@version,1,1)</code>.
            </p>
          </div>

          <button
            onClick={() => onGetStarted('login')}
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#A855F7] to-[#7C3AED] hover:from-[#C4B5FD] text-white font-extrabold text-xs sm:text-sm tracking-wide shadow-lg border border-[#A855F7] flex items-center gap-2 whitespace-nowrap transition-all hover:scale-105 active:scale-95 cursor-pointer shrink-0 font-mono"
          >
            <span>Get Started Now</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[rgba(168,85,247,0.2)] bg-[#100E1C] py-5 px-6 text-center text-xs text-[#77718B] font-mono">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <span className="flex items-center gap-1.5 text-[#AAA3BD]">
            <span className="w-2 h-2 rounded-full bg-[#A855F7] animate-pulse"></span>
            AEGIS-SQL SENTINEL • AUTONOMOUS INJECTION DEFENSE &amp; LEARNING AGENT
          </span>
          <span>
            PORT 3000 • OWASP TELEMETRY • NMAP PORT RECON
          </span>
        </div>
      </footer>
    </div>
  );
};
