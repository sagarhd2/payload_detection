import React from 'react';
import {
  ShieldCheck,
  Activity,
  BookOpen,
  Terminal,
  MessageSquare,
  Layers,
  ArrowLeft,
} from 'lucide-react';
import { AgentStatus } from '../types';

interface NavbarProps {
  activeTab: 'login' | 'training' | 'feeds' | 'sandbox' | 'logs';
  setActiveTab: (tab: 'login' | 'training' | 'feeds' | 'sandbox' | 'logs') => void;
  status: AgentStatus | null;
  incidentCount: number;
  onOpenChat: () => void;
  onOpenPortScanner?: () => void;
  onOpenPresentation?: () => void;
  onBackToLanding?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  status,
  incidentCount,
  onOpenChat,
  onBackToLanding,
}) => {
  return (
    <header className="border-b border-[rgba(168,85,247,0.2)] bg-[#100E1C]/95 backdrop-blur sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand Emblem */}
          <button
            onClick={onBackToLanding}
            className="flex items-center gap-3 text-left cursor-pointer group focus:outline-none"
            title="Return to Welcome Starting Page"
          >
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-[#A855F7] via-[#7C3AED] to-[#100E1C] border border-[rgba(168,85,247,0.6)] shadow-lg shadow-[#A855F7]/25 text-white font-mono group-hover:scale-105 transition-transform">
              <ShieldCheck className="w-5 h-5 text-[#F5F3FF]" />
              <span className="absolute -top-1 -right-1 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E879F9] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-[#A855F7]"></span>
              </span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono font-black text-lg tracking-wider text-[#F5F3FF] flex items-center gap-1.5 group-hover:text-[#A855F7] transition-colors">
                  AegisSQL Sentinel
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#171426] text-[#C4B5FD] border border-[rgba(168,85,247,0.3)] font-bold uppercase tracking-widest">
                  {status ? status.modelVersion : 'v3.8.5-adaptive'}
                </span>
              </div>
              <p className="text-[11px] font-mono text-[#AAA3BD] hidden sm:flex items-center gap-1">
                <span>Autonomous SQL Injection Defense &amp; Daily Learning Agent</span>
              </p>
            </div>
          </button>

          {/* Top Right Controls */}
          <div className="flex items-center gap-2.5 font-mono">
            {onBackToLanding && (
              <button
                onClick={onBackToLanding}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#171426] hover:bg-[#211B35] text-[#F5F3FF] hover:text-[#A855F7] border border-[rgba(168,85,247,0.3)] text-xs font-bold transition-all shadow-md cursor-pointer group"
                title="Return to Starting Landing Page"
              >
                <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform text-[#A855F7]" />
                <span>Back</span>
              </button>
            )}

            <button
              onClick={onOpenChat}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-[#A855F7] to-[#7C3AED] hover:from-[#C4B5FD] hover:to-[#A855F7] text-white border border-[#A855F7] text-xs font-black transition-all shadow-lg shadow-[#A855F7]/30 cursor-pointer"
              title="Open Gemini Multi-Turn Security Chatbot"
            >
              <MessageSquare className="w-3.5 h-3.5 text-white" />
              <span>Ask Security AI</span>
            </button>
          </div>
        </div>

        {/* Tactical Nav Tabs */}
        <div className="flex space-x-1 sm:space-x-2 border-t border-[rgba(168,85,247,0.15)] overflow-x-auto py-2 font-mono">
          <button
            onClick={() => setActiveTab('login')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'login'
                ? 'bg-[#211B35] text-[#C4B5FD] border border-[#A855F7] shadow-md font-bold'
                : 'text-[#AAA3BD] hover:text-[#F5F3FF] hover:bg-[#171426]'
            }`}
          >
            <ShieldCheck className="w-4 h-4 text-[#A855F7]" />
            <span>Target Auth Portal &amp; Alert</span>
          </button>

          <button
            onClick={() => setActiveTab('training')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'training'
                ? 'bg-[#211B35] text-[#C4B5FD] border border-[#A855F7] shadow-md font-bold'
                : 'text-[#AAA3BD] hover:text-[#F5F3FF] hover:bg-[#171426]'
            }`}
          >
            <Activity className="w-4 h-4 text-[#A855F7]" />
            <span>Autonomous Retraining Lab</span>
            <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-[#171426] text-[#C4B5FD] border border-[rgba(168,85,247,0.3)]">
              DAILY
            </span>
          </button>

          <button
            onClick={() => setActiveTab('feeds')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'feeds'
                ? 'bg-[#211B35] text-[#C4B5FD] border border-[#A855F7] shadow-md font-bold'
                : 'text-[#AAA3BD] hover:text-[#F5F3FF] hover:bg-[#171426]'
            }`}
          >
            <BookOpen className="w-4 h-4 text-[#A855F7]" />
            <span>Global Threat Feeds</span>
          </button>

          <button
            onClick={() => setActiveTab('sandbox')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'sandbox'
                ? 'bg-[#211B35] text-[#C4B5FD] border border-[#A855F7] shadow-md font-bold'
                : 'text-[#AAA3BD] hover:text-[#F5F3FF] hover:bg-[#171426]'
            }`}
          >
            <Terminal className="w-4 h-4 text-[#A855F7]" />
            <span>Payload Injector Workbench</span>
          </button>

          <button
            onClick={() => setActiveTab('logs')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'logs'
                ? 'bg-[#211B35] text-[#C4B5FD] border border-[#A855F7] shadow-md font-bold'
                : 'text-[#AAA3BD] hover:text-[#F5F3FF] hover:bg-[#171426]'
            }`}
          >
            <Layers className="w-4 h-4 text-[#A855F7]" />
            <span>Intercepted Incidents</span>
            {incidentCount > 0 && (
              <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-[#FB7185]/20 text-[#FB7185] font-bold border border-[#FB7185]/50">
                {incidentCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
