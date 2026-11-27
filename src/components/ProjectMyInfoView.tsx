import React, { useState } from 'react';
import {
  ShieldCheck,
  ArrowLeft,
  Server,
  Database,
  Cpu,
  Terminal,
  Activity,
  Layers,
  CheckCircle2,
  Lock,
  Zap,
  BookOpen,
  Code2,
  GitBranch,
  Globe,
  Award,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Radar,
  RefreshCw,
} from 'lucide-react';

interface ProjectMyInfoViewProps {
  onBackToHome: () => void;
  onLaunchApp: () => void;
  onOpenPortScanner: () => void;
  onOpenChat: () => void;
}

export const ProjectMyInfoView: React.FC<ProjectMyInfoViewProps> = ({
  onBackToHome,
  onLaunchApp,
  onOpenPortScanner,
  onOpenChat,
}) => {
  const [expandedModules, setExpandedModules] = useState<Record<number, boolean>>({
    0: true,
    1: true,
  });

  const toggleModule = (idx: number) => {
    setExpandedModules((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const modulesData = [
    {
      title: '1. SQL Injection Detection Engine',
      description: 'Core AST and lexical rule interceptor for real-time query tampering identification.',
      whatItDoes:
        'Inspects incoming authentication parameters (usernames, passwords, and workbench payloads) against compiled Abstract Syntax Tree (AST) signatures and deterministic regex rules.',
      howItWorks:
        'Dissects input tokens, checks for quote breakouts, unclosed literals, comment sequences (-- or /* */), tautology patterns (OR 1=1), and boolean blind extractions before database execution.',
      inputOutput:
        'Input: Raw string payload / HTTP request body. Output: Verified SQLi warning object with threat severity, confidence score, and flagged tokens.',
      importance:
        'Prevents attackers from altering SQL command logic and bypassing authentication mechanisms.',
    },
    {
      title: '2. AI Security Analysis',
      description: 'Advanced Gemini API intelligence integration for deep semantic threat auditing.',
      whatItDoes:
        'Leverages Google Gemini models (gemini-4-hydrogen & gemini-3.1-flash-lite) through server-side proxy routes to analyze complex obfuscated payloads, polyglots, and second-order injection intent.',
      howItWorks:
        'Gathers live telemetry from backend modules and formats structured multi-turn security prompts, returning precise remediation recommendations and threat explanations.',
      inputOutput:
        'Input: Conversation history and live system context telemetry. Output: Real-time markdown security analysis and structured JSON classifications.',
      importance:
        'Provides expert-level cognitive auditing and automated secure coding guidance for developers.',
    },
    {
      title: '3. Nmap Port Scanner',
      description: 'Network reconnaissance tool for service discovery and open port enumeration.',
      whatItDoes:
        'Performs active TCP connection tests against target hosts and IP subnets to identify listening ports, protocol banners, and service versions (Express, MySQL, PostgreSQL, Nginx).',
      howItWorks:
        'Executes asynchronous network probes across common administrative and web ports, measuring latency and summarizing exposure states.',
      inputOutput:
        'Input: Target IP address or hostname. Output: Structured scan summary including open ports, service versions, latency metrics, and timestamp.',
      importance:
        'Assists security operators in mapping attack surfaces and closing unauthorized network exposures.',
    },
    {
      title: '4. Security Incident Management',
      description: 'Forensic incident logging and blocked threat ledger.',
      whatItDoes:
        'Records every intercepted SQL injection attempt with source IP addresses, attempted usernames, flagged tokens, and mitigation actions.',
      howItWorks:
        'Appends intrusion attempts into SQLite detection logs immediately upon rule triggering, providing a searchable audit trail for SOC analysts.',
      inputOutput:
        'Input: Intercepted threat metadata. Output: Persistent incident log records displayed in the Security Incidents dashboard.',
      importance:
        'Enables forensic investigation, threat tracking, and compliance reporting.',
    },
    {
      title: '5. Database Management',
      description: 'Robust SQLite persistence layer for rules, sync history, and telemetry.',
      whatItDoes:
        'Stores active detection rules, CVE threat intelligence feeds, model evaluation results, and retraining history across user sessions.',
      howItWorks:
        'Uses parameterized SQLite queries and automated schema migration helpers to maintain reliable data integrity.',
      inputOutput:
        'Input: Application records and telemetry updates. Output: Relational data storage for agent status and historical analytics.',
      importance:
        'Ensures fast, reliable local state persistence without requiring external database servers.',
    },
    {
      title: '6. Detection Improvement and Model Retraining',
      description: 'Continuous autonomous 24-hour calibration and threat ingestion loop.',
      whatItDoes:
        'Periodically collects fresh advisories from public feeds (CISA KEV, NVD CVE, OWASP) and evaluates candidate detection models.',
      howItWorks:
        'Runs scheduled cron intervals or manual trigger routines to ingest threat data, compute validation precision and F1 scores, and update active model signatures.',
      inputOutput:
        'Input: External threat feeds and local telemetry. Output: Updated AST rule weights, model evaluation records, and AI SOC briefings.',
      importance:
        'Keeps the defense matrix adaptive against newly published zero-day exploit techniques.',
    },
  ];

  const technologies = [
    {
      name: 'Node.js & TypeScript',
      role: 'Backend & Detection Engine',
      description: 'High-performance asynchronous server runtime executing AST lexical parsing, database operations, and API routing.',
      icon: <Server className="w-6 h-6 text-[#A855F7]" />,
    },
    {
      name: 'SQLite',
      role: 'Database Storage',
      description: 'Lightweight relational persistence engine storing detection rules, threat feeds, incident logs, and training history.',
      icon: <Database className="w-6 h-6 text-[#A855F7]" />,
    },
    {
      name: 'Gemini API',
      role: 'AI Security Analysis',
      description: 'State-of-the-art Google Gemini models providing cognitive payload deconstruction and multi-turn chat assistance.',
      icon: <Cpu className="w-6 h-6 text-[#A855F7]" />,
    },
    {
      name: 'React',
      role: 'Application Architecture',
      description: 'Component-driven frontend library powering interactive workspaces, sandboxes, dashboards, and live telemetry views.',
      icon: <Code2 className="w-6 h-6 text-[#A855F7]" />,
    },
    {
      name: 'Tailwind CSS',
      role: 'User Interface Design',
      description: 'Utility-first CSS framework establishing the Obsidian Neon Violet & Magenta aesthetic, clean glassmorphism, and responsive grids.',
      icon: <Zap className="w-6 h-6 text-[#A855F7]" />,
    },
    {
      name: 'TypeScript',
      role: 'Frontend Interactions',
      description: 'Type-safe client logic ensuring robust state management across security sandboxes, terminal simulators, and port scanners.',
      icon: <Terminal className="w-6 h-6 text-[#A855F7]" />,
    },
    {
      name: 'Nmap Engine',
      role: 'Network Port Scanning',
      description: 'TCP reconnaissance module performing socket probe discovery and service version fingerprinting.',
      icon: <Radar className="w-6 h-6 text-[#A855F7]" />,
    },
  ];

  const objectives = [
    'Detect potential SQL injection attempts in real-time before database compilation.',
    'Identify suspicious SQL input patterns using multi-layered AST heuristic rules.',
    'Improve threat classification accuracy using AI-assisted semantic analysis.',
    'Provide clear, understandable security incident reports and forensic logs.',
    'Integrate basic network port scanning to assess host vulnerability exposure.',
    'Help developers and security students understand application and network security.',
  ];

  const advantages = [
    'AI-assisted security analysis combined with deterministic AST rules for zero false positives on names like O\'Connor.',
    'Comprehensive SQL injection detection across multiple attack vectors (Tautology, UNION, Blind, Time-based).',
    'Network reconnaissance and port scanning integration in a single unified interface.',
    'Centralized security information with persistent SQLite logging and threat feeds.',
    'Easy-to-understand results with concrete parameterized remediation code examples.',
  ];

  const futureScope = [
    'Integration of advanced zero-day vulnerability scanning heuristics.',
    'Additional authorized penetration testing modules and protocol analyzers.',
    'Enhanced threat intelligence visualization charts and SOC reporting exports.',
    'Expanded AST rule coverage for NoSQL and ORM injection vectors.',
    'Enterprise multi-tenant RBAC and real-time webhook alerting.',
  ];

  return (
    <div className="min-h-screen bg-[#090811] text-[#F5F3FF] obsidian-grid flex flex-col font-sans selection:bg-[#A855F7]/30 selection:text-[#E879F9]">
      {/* Navbar Header */}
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
                Project Overview &amp; Technical Architecture
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={onBackToHome}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-[#A855F7] to-[#7C3AED] hover:from-[#C4B5FD] hover:to-[#A855F7] text-white font-black text-xs shadow-md border border-[#A855F7] transition-all cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Home</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-16 flex-1">
        {/* Page Title Banner */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#171426] border border-[rgba(168,85,247,0.3)] text-[#C4B5FD] text-xs font-mono font-semibold shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#A855F7] animate-pulse" />
            <span>MY INFO – COMPLETE PROJECT OVERVIEW</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#F5F3FF] tracking-tight">
            AegisSQL Sentinel Technical Portfolio
          </h1>
          <p className="text-sm sm:text-base text-[#AAA3BD] leading-relaxed font-mono">
            Autonomous SQL Injection Detection, AI Security Intelligence, and Network Reconnaissance Platform.
          </p>
        </div>

        {/* Section A: About the Project */}
        <section className="bg-[#211B35] border-2 border-[rgba(168,85,247,0.3)] rounded-2xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#A855F7] via-[#7C3AED] to-[#E879F9]"></div>
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2.5 rounded-xl bg-[#171426] border border-[rgba(168,85,247,0.3)] text-[#C4B5FD]">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-[#F5F3FF]">A. About the Project</h2>
              <p className="text-xs text-[#AAA3BD] font-mono">Purpose, Threat Vector Analysis, and Defense Mechanism</p>
            </div>
          </div>

          <div className="space-y-4 text-xs sm:text-sm text-[#AAA3BD] leading-relaxed pt-2">
            <p>
              <strong className="text-[#C4B5FD]">AegisSQL Sentinel</strong> is an advanced, production-grade cybersecurity intelligence and autonomous SQL injection detection platform. In modern web architectures, SQL injection (SQLi) remains one of the most critical OWASP Top 10 vulnerabilities (CWE-89), allowing malicious actors to bypass authentication gates, extract confidential database records, manipulate database schemas, or execute unauthorized operating system commands.
            </p>
            <p>
              SQL Injection is exceptionally dangerous because it occurs when untrusted user input is directly concatenated into database query strings rather than bound as parameter data. When an attacker supplies crafted payloads such as <code className="text-[#A855F7] bg-[#090811] px-1.5 py-0.5 rounded border border-[rgba(168,85,247,0.3)] font-mono">admin' OR '1'='1--</code>, the database compiler executes the injected logic directly, bypassing password verification entirely.
            </p>
            <div className="p-4 rounded-xl bg-[#100E1C] border border-[rgba(168,85,247,0.2)] space-y-2 font-mono">
              <span className="font-bold text-[#A855F7] block">How AegisSQL Sentinel Identifies Threat Patterns:</span>
              <ul className="list-disc list-inside space-y-1 text-[#F5F3FF] pl-2">
                <li><strong className="text-[#F5F3FF]">AST &amp; Lexical Token Analysis:</strong> Deconstructs inputs into syntax tokens to detect quote breakouts, comment sequences (<code className="text-[#A855F7]">--</code>, <code className="text-[#A855F7]">/* */</code>), and tautologies.</li>
                <li><strong className="text-[#F5F3FF]">Smart Benign Exemptions:</strong> Whitelists natural names with single apostrophes (e.g., <code className="text-[#34D399]">O'Connor</code>, <code className="text-[#34D399]">D'Angelo</code>) to eliminate false positives.</li>
                <li><strong className="text-[#F5F3FF]">Gemini AI Semantic Auditing:</strong> Uses Google Gemini models to evaluate complex obfuscated polyglots and provide developer-ready parameterized remediation code.</li>
                <li><strong className="text-[#F5F3FF]">Network Reconnaissance:</strong> Incorporates an Nmap-style port scanner to identify listening ports and service versions.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Section B: Project Objectives */}
        <section className="bg-[#211B35] border-2 border-[rgba(168,85,247,0.3)] rounded-2xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#A855F7] via-[#7C3AED] to-[#E879F9]"></div>
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2.5 rounded-xl bg-[#171426] border border-[rgba(168,85,247,0.3)] text-[#C4B5FD]">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-[#F5F3FF]">B. Project Objectives</h2>
              <p className="text-xs text-[#AAA3BD] font-mono">Core goals and system delivery targets</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono">
            {objectives.map((obj, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-[#100E1C] border border-[rgba(168,85,247,0.2)] flex items-start gap-3">
                <div className="w-7 h-7 rounded-lg bg-[#171426] border border-[rgba(168,85,247,0.4)] text-[#C4B5FD] font-black flex items-center justify-center shrink-0 text-xs">
                  {idx + 1}
                </div>
                <p className="text-xs sm:text-sm text-[#F5F3FF] leading-snug pt-1">{obj}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Section C: Technologies Used */}
        <section className="bg-[#211B35] border-2 border-[rgba(168,85,247,0.3)] rounded-2xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#A855F7] via-[#7C3AED] to-[#E879F9]"></div>
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2.5 rounded-xl bg-[#171426] border border-[rgba(168,85,247,0.3)] text-[#C4B5FD]">
              <Cpu className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-[#F5F3FF]">C. Technologies Used</h2>
              <p className="text-xs text-[#AAA3BD] font-mono">Actual technology stack implemented in the application</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 font-mono">
            {technologies.map((tech, idx) => (
              <div key={idx} className="p-5 rounded-xl bg-[#100E1C] border border-[rgba(168,85,247,0.2)] flex flex-col justify-between hover:border-[rgba(168,85,247,0.65)] transition-colors">
                <div>
                  <div className="w-11 h-11 rounded-xl bg-[#171426] border border-[rgba(168,85,247,0.3)] flex items-center justify-center mb-3">
                    {tech.icon}
                  </div>
                  <h3 className="font-bold text-sm sm:text-base text-[#F5F3FF]">{tech.name}</h3>
                  <span className="text-[11px] text-[#A855F7] font-semibold block mt-0.5">{tech.role}</span>
                  <p className="text-xs text-[#AAA3BD] mt-2.5 leading-relaxed">{tech.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section D: Main Project Modules (Expandable Cards) */}
        <section className="bg-[#211B35] border-2 border-[rgba(168,85,247,0.3)] rounded-2xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#A855F7] via-[#7C3AED] to-[#E879F9]"></div>
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2.5 rounded-xl bg-[#171426] border border-[rgba(168,85,247,0.3)] text-[#C4B5FD]">
              <Layers className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-[#F5F3FF]">D. Main Project Modules</h2>
              <p className="text-xs text-[#AAA3BD] font-mono">Expandable architectural module breakdowns</p>
            </div>
          </div>

          <div className="space-y-4 font-mono">
            {modulesData.map((mod, idx) => {
              const isOpen = Boolean(expandedModules[idx]);
              return (
                <div key={idx} className="rounded-xl bg-[#100E1C] border border-[rgba(168,85,247,0.2)] overflow-hidden transition-all">
                  <button
                    onClick={() => toggleModule(idx)}
                    className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 hover:bg-[#171426] transition-colors cursor-pointer"
                  >
                    <div>
                      <h3 className="font-black text-sm sm:text-base text-[#C4B5FD]">{mod.title}</h3>
                      <p className="text-xs text-[#AAA3BD] mt-1">{mod.description}</p>
                    </div>
                    <div className="p-1.5 rounded-lg bg-[#171426] border border-[rgba(168,85,247,0.3)] text-[#A855F7] shrink-0">
                      {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-2 border-t border-[rgba(168,85,247,0.15)] text-xs sm:text-sm space-y-3 text-[#AAA3BD]">
                      <div className="p-3 rounded-lg bg-[#171426] border border-[rgba(168,85,247,0.2)]">
                        <strong className="text-[#A855F7] block mb-1">What it does:</strong>
                        <p className="text-[#F5F3FF]">{mod.whatItDoes}</p>
                      </div>
                      <div className="p-3 rounded-lg bg-[#171426] border border-[rgba(168,85,247,0.2)]">
                        <strong className="text-[#A855F7] block mb-1">How it works:</strong>
                        <p className="text-[#F5F3FF]">{mod.howItWorks}</p>
                      </div>
                      <div className="p-3 rounded-lg bg-[#171426] border border-[rgba(168,85,247,0.2)]">
                        <strong className="text-[#A855F7] block mb-1">Input and Output:</strong>
                        <p className="text-[#F5F3FF]">{mod.inputOutput}</p>
                      </div>
                      <div className="p-3 rounded-lg bg-[#171426] border border-[rgba(168,85,247,0.2)]">
                        <strong className="text-[#A855F7] block mb-1">Importance in Cybersecurity:</strong>
                        <p className="text-[#F5F3FF]">{mod.importance}</p>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Section E: System Architecture */}
        <section className="bg-[#211B35] border-2 border-[rgba(168,85,247,0.3)] rounded-2xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#A855F7] via-[#7C3AED] to-[#E879F9]"></div>
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2.5 rounded-xl bg-[#171426] border border-[rgba(168,85,247,0.3)] text-[#C4B5FD]">
              <GitBranch className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-[#F5F3FF]">E. System Architecture</h2>
              <p className="text-xs text-[#AAA3BD] font-mono">Interactive data flow and component architecture</p>
            </div>
          </div>

          <div className="space-y-6 font-mono">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-4 rounded-xl bg-[#100E1C] border border-[rgba(168,85,247,0.2)] text-center">
                <span className="text-[10px] text-[#A855F7] font-bold block mb-1">STEP 01</span>
                <span className="font-bold text-[#F5F3FF] text-sm block">User Input</span>
                <p className="text-[11px] text-[#AAA3BD] mt-1">Auth forms, sandbox queries, or scan requests</p>
              </div>

              <div className="p-4 rounded-xl bg-[#100E1C] border border-[rgba(168,85,247,0.2)] text-center">
                <span className="text-[10px] text-[#A855F7] font-bold block mb-1">STEP 02</span>
                <span className="font-bold text-[#F5F3FF] text-sm block">Frontend Interface</span>
                <p className="text-[11px] text-[#AAA3BD] mt-1">React + Tailwind UI &amp; chat workspaces</p>
              </div>

              <div className="p-4 rounded-xl bg-[#100E1C] border border-[rgba(168,85,247,0.2)] text-center">
                <span className="text-[10px] text-[#A855F7] font-bold block mb-1">STEP 03</span>
                <span className="font-bold text-[#F5F3FF] text-sm block">Backend API</span>
                <p className="text-[11px] text-[#AAA3BD] mt-1">Node.js + Express proxy and router</p>
              </div>

              <div className="p-4 rounded-xl bg-[#100E1C] border border-[rgba(168,85,247,0.2)] text-center">
                <span className="text-[10px] text-[#A855F7] font-bold block mb-1">STEP 04</span>
                <span className="font-bold text-[#F5F3FF] text-sm block">SQLi Engine</span>
                <p className="text-[11px] text-[#AAA3BD] mt-1">AST heuristic &amp; WAF rules</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl bg-[#100E1C] border border-[rgba(168,85,247,0.2)] text-center">
                <span className="text-[10px] text-[#A855F7] font-bold block mb-1">STEP 05</span>
                <span className="font-bold text-[#F5F3FF] text-sm block">SQLite Database</span>
                <p className="text-[11px] text-[#AAA3BD] mt-1">Rules, threat feeds &amp; incident logs</p>
              </div>

              <div className="p-4 rounded-xl bg-[#100E1C] border border-[rgba(168,85,247,0.2)] text-center">
                <span className="text-[10px] text-[#A855F7] font-bold block mb-1">STEP 06</span>
                <span className="font-bold text-[#F5F3FF] text-sm block">Gemini API Analysis</span>
                <p className="text-[11px] text-[#AAA3BD] mt-1">Multi-turn semantic intelligence</p>
              </div>

              <div className="p-4 rounded-xl bg-[#100E1C] border border-[rgba(168,85,247,0.2)] text-center">
                <span className="text-[10px] text-[#A855F7] font-bold block mb-1">STEP 07</span>
                <span className="font-bold text-[#F5F3FF] text-sm block">Results &amp; Reports</span>
                <p className="text-[11px] text-[#AAA3BD] mt-1">Forensic alerts &amp; remediation code</p>
              </div>
            </div>

            {/* Separate Nmap Component */}
            <div className="p-5 rounded-xl bg-[#171426] border border-[rgba(168,85,247,0.4)] flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-[#090811] border border-[rgba(168,85,247,0.5)] text-[#A855F7]">
                  <Radar className="w-6 h-6 animate-spin" />
                </div>
                <div>
                  <h3 className="font-bold text-[#F5F3FF] text-sm sm:text-base">Nmap Port Scanner Component</h3>
                  <p className="text-xs text-[#AAA3BD] mt-0.5">Operates as a dedicated asynchronous network probe service connected directly to the Node.js backend.</p>
                </div>
              </div>
              <button
                onClick={onOpenPortScanner}
                className="px-4 py-2.5 rounded-xl bg-[#A855F7] hover:bg-[#C4B5FD] text-[#090811] font-bold text-xs transition-colors cursor-pointer shrink-0"
              >
                Launch Port Scanner
              </button>
            </div>
          </div>
        </section>

        {/* Section F: Project Workflow */}
        <section className="bg-[#211B35] border-2 border-[rgba(168,85,247,0.3)] rounded-2xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#A855F7] via-[#7C3AED] to-[#E879F9]"></div>
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2.5 rounded-xl bg-[#171426] border border-[rgba(168,85,247,0.3)] text-[#C4B5FD]">
              <Activity className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-[#F5F3FF]">F. Project Workflow</h2>
              <p className="text-xs text-[#AAA3BD] font-mono">Step-by-step execution pipelines</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 font-mono">
            {/* SQLi Workflow */}
            <div className="p-5 rounded-xl bg-[#100E1C] border border-[rgba(168,85,247,0.2)] space-y-3">
              <h3 className="font-black text-sm text-[#C4B5FD] border-b border-[rgba(168,85,247,0.2)] pb-2">SQL Injection Detection Pipeline</h3>
              <ol className="space-y-2 text-xs sm:text-sm text-[#AAA3BD] list-decimal list-inside">
                <li><strong className="text-[#F5F3FF]">User enters input:</strong> Submits login credentials or sandbox test strings.</li>
                <li><strong className="text-[#F5F3FF]">Application validates input:</strong> Checks length and basic format rules.</li>
                <li><strong className="text-[#F5F3FF]">SQLi detection engine analyzes patterns:</strong> Runs heuristic AST and WAF signatures.</li>
                <li><strong className="text-[#F5F3FF]">AI integration provides analysis:</strong> Gemini evaluates complex intent where applicable.</li>
                <li><strong className="text-[#F5F3FF]">Detection results generated:</strong> Returns severity, threat type, and confidence.</li>
                <li><strong className="text-[#F5F3FF]">Stored in SQLite:</strong> Incident logs and telemetry are persisted.</li>
                <li><strong className="text-[#F5F3FF]">User reviews reports:</strong> Security operators inspect forensic logs and remediation code.</li>
              </ol>
            </div>

            {/* Port Scanning Workflow */}
            <div className="p-5 rounded-xl bg-[#100E1C] border border-[rgba(168,85,247,0.2)] space-y-3">
              <h3 className="font-black text-sm text-[#C4B5FD] border-b border-[rgba(168,85,247,0.2)] pb-2">Network Port Scanning Pipeline</h3>
              <ol className="space-y-2 text-xs sm:text-sm text-[#AAA3BD] list-decimal list-inside">
                <li><strong className="text-[#F5F3FF]">User specifies target:</strong> Enters IP address or hostname in the Port Scanner workspace.</li>
                <li><strong className="text-[#F5F3FF]">Backend dispatches probe:</strong> Initiates asynchronous TCP connection tests across standard ports.</li>
                <li><strong className="text-[#F5F3FF]">Service version detection:</strong> Banners and responses are fingerprinted.</li>
                <li><strong className="text-[#F5F3FF]">Latency measurement:</strong> Computes network round-trip time in milliseconds.</li>
                <li><strong className="text-[#F5F3FF]">Results displayed &amp; recorded:</strong> Summarizes open ports and services, saving scan history to backend telemetry.</li>
              </ol>
            </div>
          </div>
        </section>

        {/* Section G: AI Integration and Learning */}
        <section className="bg-[#211B35] border-2 border-[rgba(168,85,247,0.3)] rounded-2xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#A855F7] via-[#7C3AED] to-[#E879F9]"></div>
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2.5 rounded-xl bg-[#171426] border border-[rgba(168,85,247,0.3)] text-[#C4B5FD]">
              <Cpu className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-[#F5F3FF]">G. AI Integration and Learning</h2>
              <p className="text-xs text-[#AAA3BD] font-mono">Gemini API &amp; Automated Retraining Mechanics</p>
            </div>
          </div>

          <div className="space-y-4 text-xs sm:text-sm text-[#AAA3BD] leading-relaxed pt-2 font-mono">
            <p>
              AegisSQL Sentinel integrates the official <code className="text-[#A855F7] bg-[#090811] px-1.5 py-0.5 rounded border border-[rgba(168,85,247,0.3)]">@google/genai</code> TypeScript SDK securely on the server side (`server/securityAiEngine.ts` and `server/detector.ts`). The Gemini API acts as an intelligent cognitive security analyst, helping operators deconstruct sophisticated polyglot payloads and understand underlying vulnerability mechanics.
            </p>
            <p>
              Additionally, the platform features a genuine automated retraining pipeline (`server/trainingAgent.ts` and `server/retrainingPipeline.ts`) that runs on a 24-hour cycle. It ingests real-world cybersecurity intelligence from public advisories, evaluates candidate detection models against validation splits, and updates AST rule weights to maintain optimal defense precision.
            </p>
          </div>
        </section>

        {/* Section H: Project Advantages and Future Scope */}
        <section className="bg-[#211B35] border-2 border-[rgba(168,85,247,0.3)] rounded-2xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#A855F7] via-[#7C3AED] to-[#E879F9]"></div>
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2.5 rounded-xl bg-[#171426] border border-[rgba(168,85,247,0.3)] text-[#C4B5FD]">
              <Zap className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-[#F5F3FF]">H. Project Advantages and Future Scope</h2>
              <p className="text-xs text-[#AAA3BD] font-mono">Key strengths and roadmap expansion</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 font-mono">
            <div className="p-5 rounded-xl bg-[#100E1C] border border-[rgba(168,85,247,0.2)] space-y-3">
              <h3 className="font-black text-sm text-[#C4B5FD] border-b border-[rgba(168,85,247,0.2)] pb-2">Project Advantages</h3>
              <ul className="space-y-2 text-xs sm:text-sm text-[#AAA3BD]">
                {advantages.map((adv, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#34D399] shrink-0 mt-0.5" />
                    <span className="text-[#F5F3FF]">{adv}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-5 rounded-xl bg-[#100E1C] border border-[rgba(168,85,247,0.2)] space-y-3">
              <h3 className="font-black text-sm text-[#C4B5FD] border-b border-[rgba(168,85,247,0.2)] pb-2">Future Scope</h3>
              <ul className="space-y-2 text-xs sm:text-sm text-[#AAA3BD]">
                {futureScope.map((scope, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <Sparkles className="w-4 h-4 text-[#A855F7] shrink-0 mt-0.5" />
                    <span className="text-[#F5F3FF]">{scope}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Developer Information Section */}
        <section className="bg-[#171426] border-2 border-[rgba(168,85,247,0.5)] rounded-2xl p-6 sm:p-8 shadow-2xl text-center space-y-4 font-mono">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#090811] text-[#C4B5FD] text-xs font-semibold border border-[rgba(168,85,247,0.3)]">
            <Globe className="w-3.5 h-3.5 text-[#A855F7]" />
            <span>PROJECT CREATOR &amp; MAINTAINER</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-black text-[#F5F3FF]">Project Developer</h2>
          <p className="text-lg font-bold text-[#A855F7]">Sagar H D</p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <a
              href="https://github.com/sagarhd2"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#090811] hover:bg-[#211B35] text-[#F5F3FF] font-bold text-xs border border-[rgba(168,85,247,0.4)] transition-all hover:scale-105 cursor-pointer shadow-lg"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
              </svg>
              <span>GitHub: github.com/sagarhd2</span>
              <ExternalLink className="w-3 h-3 text-[#A855F7]" />
            </a>

            <a
              href="https://linkedin.com/in/sagar-h-d-320725332"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#090811] hover:bg-[#211B35] text-[#F5F3FF] font-bold text-xs border border-[rgba(168,85,247,0.4)] transition-all hover:scale-105 cursor-pointer shadow-lg"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
              <span>LinkedIn: sagar-h-d-320725332</span>
              <ExternalLink className="w-3 h-3 text-[#A855F7]" />
            </a>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[rgba(168,85,247,0.2)] bg-[#100E1C] py-5 px-6 text-center text-xs text-[#77718B] font-mono">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <span className="flex items-center gap-1.5 text-[#AAA3BD]">
            <span className="w-2 h-2 rounded-full bg-[#A855F7] animate-pulse"></span>
            AEGIS-SQL SENTINEL • PROJECT OVERVIEW &amp; TECHNICAL SPECIFICATION
          </span>
          <span>
            DEVELOPER: SAGAR H D • PORT 3000
          </span>
        </div>
      </footer>
    </div>
  );
};
