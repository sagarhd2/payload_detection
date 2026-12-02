import React, { useState } from 'react';
import {
  ShieldAlert,
  ShieldCheck,
  Lock,
  User,
  ArrowRight,
  RefreshCw,
  CheckCircle2,
  Zap,
  BookOpen,
  XCircle,
  Layers,
  Eye,
  EyeOff,
  ChevronDown,
  ChevronUp,
  FileCode,
  ShieldCheck as ShieldIcon,
  AlertCircle,
} from 'lucide-react';
import { LoginResult } from '../types';

interface LoginPortalProps {
  onLoginAttempt: () => void;
}

export const LoginPortal: React.FC<LoginPortalProps> = ({ onLoginAttempt }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [loginResult, setLoginResult] = useState<LoginResult | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [scanTimestamp, setScanTimestamp] = useState<string>('');
  const [scanId, setScanId] = useState<string>('');
  const [infoTab, setInfoTab] = useState<'mechanism' | 'code' | 'types' | 'defense'>('mechanism');
  const [isIntelExpanded, setIsIntelExpanded] = useState<boolean>(true);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() && !password.trim()) return;

    setIsLoading(true);
    setLoginResult(null);
    setErrorMessage(null);

    const now = new Date();
    setScanTimestamp(now.toISOString());
    setScanId(`SCAN-${now.getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`);

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      const data: LoginResult = await response.json();

      if (!data.success && !data.blocked) {
        // Invalid credentials without SQLi: display inline error inside login form
        setErrorMessage(data.message || 'Invalid credentials. Please try again.');
      } else {
        setLoginResult(data);
      }
      onLoginAttempt();
    } catch (err: any) {
      console.error('Error submitting login:', err);
      setErrorMessage('Authentication server error. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setUsername('');
    setPassword('');
    setLoginResult(null);
    setErrorMessage(null);
  };

  const isSuspicious = loginResult && loginResult.warning;
  const isSafe = loginResult && loginResult.success;

  return (
    <div className="max-w-[1100px] mx-auto py-8 px-4 font-mono space-y-8">
      {/* Page Title and Description */}
      <div className="text-center max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#211B35] border border-[rgba(168,85,247,0.3)] text-[#C4B5FD] text-xs mb-3 shadow-md">
          <Zap className="w-3.5 h-3.5 text-[#A855F7] animate-pulse" />
          <span className="tracking-widest font-bold">AUTONOMOUS SQLi INTERCEPTOR // DEFENSE SENSORS ACTIVE</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#F5F3FF] tracking-tight">
          SECURE AUTHENTICATION GATEWAY &amp; ANALYSIS PORTAL
        </h1>
        <p className="mt-2 text-xs sm:text-sm text-[#AAA3BD]">
          Submit normal credentials or test SQL injection vectors to observe the autonomous AST security analysis dashboard.
        </p>
      </div>

      {/* Main SEC_PORTAL_AUTH login card (Before submission / Invalid credentials state) OR Result States */}
      {!loginResult ? (
        <div className="bg-[#171426] border-2 border-[rgba(168,85,247,0.4)] rounded-2xl p-6 sm:p-8 shadow-2xl relative overflow-hidden backdrop-blur violet-border-glow max-w-2xl mx-auto">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#A855F7] via-[#7C3AED] to-[#E879F9] animate-pulse"></div>

          <div className="flex items-center justify-between mb-6 pb-4 border-b border-[rgba(168,85,247,0.2)]">
            <div>
              <h2 className="text-lg font-bold text-[#F5F3FF] flex items-center gap-2">
                <Lock className="w-4 h-4 text-[#A855F7]" />
                <span>SEC_PORTAL_AUTH</span>
              </h2>
              <p className="text-[11px] text-[#AAA3BD] mt-0.5">
                [INSPECTION ENGINE: DUAL AST + GEMINI ANALYST]
              </p>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#211B35] border border-[rgba(168,85,247,0.4)] text-[#C4B5FD] text-xs font-bold tracking-wider">
              <span className="w-2 h-2 rounded-full bg-[#A855F7] animate-ping"></span>
              <span>GUARD ACTIVE</span>
            </div>
          </div>

          {/* Inline Error Message for Invalid Credentials */}
          {errorMessage && (
            <div className="mb-5 p-3.5 rounded-xl bg-[#FB7185]/15 border border-[#FB7185] text-[#FB7185] text-xs font-bold flex items-center gap-2.5 animate-in fade-in duration-150">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-semibold text-[#F5F3FF] mb-2 uppercase tracking-wide">
                Username / Test Payload
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#A855F7]">
                  <User className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter username or payload (e.g. admin' OR '1'='1)..."
                  required
                  className="w-full pl-10 pr-4 py-3 bg-[#100E1C] border border-[rgba(168,85,247,0.3)] rounded-xl text-[#F5F3FF] placeholder-[#77718B] text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#A855F7]/60 focus:border-[#A855F7] transition-all font-mono"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#F5F3FF] mb-2 uppercase tracking-wide">
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#A855F7]">
                  <Lock className="w-4 h-4" />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password..."
                  required
                  className="w-full pl-10 pr-12 py-3 bg-[#100E1C] border border-[rgba(168,85,247,0.3)] rounded-xl text-[#F5F3FF] placeholder-[#77718B] text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#A855F7]/60 focus:border-[#A855F7] transition-all font-mono"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-[#AAA3BD] hover:text-[#F5F3FF] transition-colors cursor-pointer focus:outline-none"
                  title={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="w-4 h-4 text-[#A855F7]" /> : <Eye className="w-4 h-4 text-[#AAA3BD]" />}
                </button>
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <button
                type="submit"
                disabled={isLoading}
                className="flex-1 py-3.5 px-6 rounded-xl bg-gradient-to-r from-[#A855F7] to-[#7C3AED] hover:from-[#C4B5FD] hover:to-[#A855F7] text-white font-black text-xs sm:text-sm shadow-lg border border-[#A855F7] flex items-center justify-center gap-2 transition-all disabled:opacity-50 cursor-pointer"
              >
                {isLoading ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin text-white" />
                    <span>DECONSTRUCTING PAYLOAD &amp; EVALUATING...</span>
                  </>
                ) : (
                  <>
                    <span>AUTHENTICATE CREDENTIALS</span>
                    <ArrowRight className="w-4 h-4 text-white" />
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleReset}
                className="py-3 px-5 rounded-xl bg-[#211B35] hover:bg-[#2b2346] text-[#C4B5FD] font-bold text-xs border border-[rgba(168,85,247,0.4)] transition-colors cursor-pointer"
              >
                Reset Inputs
              </button>
            </div>
          </form>

          <div className="mt-5 pt-4 border-t border-[rgba(168,85,247,0.2)] flex items-center justify-between text-xs text-[#AAA3BD]">
            <span>DEFENSE: FAST AST + GEMINI AI AGENT</span>
            <span className="text-[#34D399] font-bold">READY FOR LIVE INSPECTION</span>
          </div>
        </div>
      ) : (
        /* RESULT STATES */
        <div className="space-y-6 animate-in fade-in duration-200">
          {/* STATE 1: ACCESS GRANTED (Green Success Dashboard) */}
          {isSafe && (
            <div className="bg-[#171426] border-2 border-[#34D399] rounded-2xl p-6 sm:p-8 shadow-2xl space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#34D399]/30">
                <div className="flex items-center gap-3.5">
                  <div className="p-3.5 rounded-xl bg-[#34D399]/20 border border-[#34D399] text-[#34D399]">
                    <ShieldCheck className="w-7 h-7" />
                  </div>
                  <div>
                    <span className="text-xs uppercase font-extrabold text-[#34D399] tracking-wider">
                      SUCCESSFUL AUTHENTICATION // NO SQL INJECTION DETECTED
                    </span>
                    <h2 className="text-2xl font-black text-[#F5F3FF] tracking-tight mt-0.5">
                      ACCESS GRANTED
                    </h2>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <span className="text-xs px-3 py-1.5 rounded-xl bg-[#100E1C] text-[#C4B5FD] border border-[#34D399]/40 font-bold">
                    {scanId}
                  </span>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#A855F7] to-[#7C3AED] text-white font-bold text-xs flex items-center gap-1.5 cursor-pointer shadow-md"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Test Another</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                <div className="bg-[#100E1C] p-4 rounded-xl border border-[#34D399]/30 space-y-1">
                  <div className="text-[#77718B] uppercase text-[10px]">Authenticated Username</div>
                  <div className="text-base font-extrabold text-[#F5F3FF]">{loginResult.user?.username}</div>
                </div>
                <div className="bg-[#100E1C] p-4 rounded-xl border border-[#34D399]/30 space-y-1">
                  <div className="text-[#77718B] uppercase text-[10px]">Verified User Role</div>
                  <div className="text-base font-extrabold text-[#C4B5FD]">{loginResult.user?.role}</div>
                </div>
                <div className="bg-[#100E1C] p-4 rounded-xl border border-[#34D399]/30 space-y-1">
                  <div className="text-[#77718B] uppercase text-[10px]">Timestamp &amp; Status</div>
                  <div className="text-xs font-bold text-[#34D399]">No SQL Injection Detected ({new Date(scanTimestamp).toLocaleTimeString()})</div>
                </div>
              </div>
            </div>
          )}

          {/* STATE 2: SQL INJECTION ALERT (Red/Orange Security Alert Dashboard) */}
          {isSuspicious && loginResult.warning && (
            <div className="bg-[#171426] border-2 border-[#FB7185] rounded-2xl p-6 sm:p-8 shadow-2xl space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#FB7185]/40">
                <div className="flex items-center gap-3.5">
                  <div className="p-3.5 rounded-xl bg-[#FB7185]/20 border border-[#FB7185] text-[#FB7185]">
                    <ShieldAlert className="w-7 h-7 animate-bounce" />
                  </div>
                  <div>
                    <span className="text-xs uppercase font-extrabold text-[#FB7185] tracking-wider">
                      SECURITY ALERT // REQUEST BLOCKED
                    </span>
                    <h2 className="text-2xl font-black text-[#F5F3FF] tracking-tight mt-0.5">
                      SQL INJECTION DETECTED
                    </h2>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <span className="text-xs px-3 py-1.5 rounded-xl bg-[#100E1C] text-[#FB7185] border border-[#FB7185]/40 font-bold">
                    {loginResult.warning.severity} SEVERITY
                  </span>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#A855F7] to-[#7C3AED] text-white font-bold text-xs flex items-center gap-1.5 cursor-pointer shadow-md"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Test Another</span>
                  </button>
                </div>
              </div>

              {/* Metrics Row */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
                <div className="bg-[#100E1C] p-3.5 rounded-xl border border-[rgba(168,85,247,0.3)]">
                  <div className="text-[10px] text-[#AAA3BD] uppercase">Confidence</div>
                  <div className="text-lg font-black text-[#FB7185]">{loginResult.warning.confidence}%</div>
                </div>
                <div className="bg-[#100E1C] p-3.5 rounded-xl border border-[rgba(168,85,247,0.3)]">
                  <div className="text-[10px] text-[#AAA3BD] uppercase">Attack Category</div>
                  <div className="text-lg font-black text-[#C4B5FD] truncate">{loginResult.warning.attackVector}</div>
                </div>
                <div className="bg-[#100E1C] p-3.5 rounded-xl border border-[rgba(168,85,247,0.3)]">
                  <div className="text-[10px] text-[#AAA3BD] uppercase">Target Parameter</div>
                  <div className="text-lg font-black text-[#A855F7] uppercase truncate">{loginResult.warning.targetField}</div>
                </div>
                <div className="bg-[#100E1C] p-3 rounded-xl border border-[rgba(168,85,247,0.3)]">
                  <div className="text-[10px] text-[#AAA3BD] uppercase">Detection Engine</div>
                  <div className="text-lg font-black text-[#E879F9] truncate">{loginResult.warning.analysisMode}</div>
                </div>
              </div>

              {/* Detailed Input Analysis & Explanation */}
              <div className="space-y-4 text-xs">
                <div className="space-y-1.5">
                  <div className="text-[11px] font-bold text-[#AAA3BD] flex items-center gap-1.5">
                    <FileCode className="w-4 h-4 text-[#FB7185]" />
                    <span>SUBMITTED SUSPICIOUS INPUT (SAFELY ESCAPED):</span>
                  </div>
                  <div className="bg-[#090811] p-4 rounded-xl border border-[#FB7185]/40 text-[#FB7185] font-mono text-xs select-all overflow-x-auto break-all">
                    <code>{loginResult.warning.rawPayload || username}</code>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="text-[11px] font-bold text-[#AAA3BD]">SUSPICIOUS PATTERNS / TOKENS IDENTIFIED:</div>
                  <div className="flex flex-wrap gap-2">
                    {loginResult.warning.detectedTokens.map((token, idx) => (
                      <span key={idx} className="px-3 py-1 rounded-lg bg-[#211B35] text-[#FB7185] border border-[#FB7185]/40 font-bold font-mono text-xs">
                        {token}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5 bg-[#100E1C] p-4 rounded-xl border border-[rgba(168,85,247,0.2)]">
                  <div className="text-[11px] font-bold text-[#A855F7]">AI ANALYSIS &amp; CLASSIFICATION EXPLANATION:</div>
                  <p className="text-[#F5F3FF] leading-relaxed text-xs">
                    {loginResult.warning.explanation}
                  </p>
                </div>

                <div className="space-y-1.5 bg-[#100E1C] p-4 rounded-xl border border-[#34D399]/40">
                  <div className="text-[11px] font-bold text-[#34D399] flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>RECOMMENDED DEFENSIVE CORRECTION:</span>
                  </div>
                  <p className="text-[#34D399] leading-relaxed text-xs">
                    {loginResult.warning.recommendedRemediation}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* SQL Injection Intelligence & Architecture (Full Width Below) */}
      <div className="bg-[#171426] border-2 border-[rgba(168,85,247,0.3)] rounded-2xl p-6 sm:p-8 shadow-2xl space-y-5">
        <div className="flex items-center justify-between pb-4 border-b border-[rgba(168,85,247,0.2)]">
          <div className="flex items-center gap-2.5">
            <BookOpen className="w-6 h-6 text-[#A855F7]" />
            <h3 className="text-base sm:text-lg font-bold text-[#F5F3FF] tracking-tight">
              SQL INJECTION INTELLIGENCE &amp; ARCHITECTURE
            </h3>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-[10px] px-3 py-1 rounded-full bg-[#211B35] text-[#C4B5FD] border border-[rgba(168,85,247,0.3)] font-bold hidden sm:inline-block">
              OWASP TOP 10 • CWE-89
            </span>
            <button
              type="button"
              onClick={() => setIsIntelExpanded(!isIntelExpanded)}
              className="text-xs text-[#C4B5FD] hover:text-[#F5F3FF] px-4 py-2 rounded-xl bg-[#211B35] border border-[rgba(168,85,247,0.3)] flex items-center gap-1.5 cursor-pointer font-bold transition-colors"
            >
              <span>{isIntelExpanded ? 'Collapse Panel' : 'Expand Panel'}</span>
              {isIntelExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {isIntelExpanded && (
          <div className="space-y-5 animate-in fade-in duration-150">
            {/* Sub-tab Navigation */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-1.5 rounded-xl bg-[#100E1C] border border-[rgba(168,85,247,0.2)] text-xs">
              <button
                type="button"
                onClick={() => setInfoTab('mechanism')}
                className={`py-2.5 px-3 rounded-lg transition-colors cursor-pointer text-center font-bold ${
                  infoTab === 'mechanism'
                    ? 'bg-[#171426] text-[#C4B5FD] border border-[#A855F7] shadow-sm'
                    : 'text-[#AAA3BD] hover:text-[#F5F3FF]'
                }`}
              >
                Attack Anatomy
              </button>
              <button
                type="button"
                onClick={() => setInfoTab('code')}
                className={`py-2.5 px-3 rounded-lg transition-colors cursor-pointer text-center font-bold ${
                  infoTab === 'code'
                    ? 'bg-[#171426] text-[#C4B5FD] border border-[#A855F7] shadow-sm'
                    : 'text-[#AAA3BD] hover:text-[#F5F3FF]'
                }`}
              >
                Flaw vs Fix
              </button>
              <button
                type="button"
                onClick={() => setInfoTab('types')}
                className={`py-2.5 px-3 rounded-lg transition-colors cursor-pointer text-center font-bold ${
                  infoTab === 'types'
                    ? 'bg-[#171426] text-[#C4B5FD] border border-[#A855F7] shadow-sm'
                    : 'text-[#AAA3BD] hover:text-[#F5F3FF]'
                }`}
              >
                Exploit Types
              </button>
              <button
                type="button"
                onClick={() => setInfoTab('defense')}
                className={`py-2.5 px-3 rounded-lg transition-colors cursor-pointer text-center font-bold ${
                  infoTab === 'defense'
                    ? 'bg-[#171426] text-[#C4B5FD] border border-[#A855F7] shadow-sm'
                    : 'text-[#AAA3BD] hover:text-[#F5F3FF]'
                }`}
              >
                Aegis Guard
              </button>
            </div>

            {/* Tab Contents */}
            <div className="pt-2 text-xs">
              {infoTab === 'mechanism' && (
                <div className="space-y-3 text-[#AAA3BD] leading-relaxed">
                  <p>
                    <strong className="text-[#A855F7]">SQL Injection</strong> occurs when untrusted user input is directly concatenated into a SQL statement rather than bound as parameter data.
                  </p>
                  <div className="bg-[#100E1C] p-4 rounded-xl border border-[rgba(168,85,247,0.2)] space-y-2">
                    <div className="text-[11px] text-[#A855F7] font-bold flex items-center gap-1.5">
                      <Layers className="w-4 h-4" />
                      <span>THE 3-STEP EXPLOIT EXECUTION CHAIN:</span>
                    </div>
                    <ol className="space-y-2 list-decimal list-inside text-xs text-[#AAA3BD]">
                      <li>
                        <span className="text-[#F5F3FF] font-bold">Literal Breakout:</span> Injecting quote <code className="text-[#A855F7] bg-[#171426] px-1.5 py-0.5 rounded border border-[rgba(168,85,247,0.3)]">'</code> closes the string literal early.
                      </li>
                      <li>
                        <span className="text-[#F5F3FF] font-bold">Logic Manipulation:</span> Appending <code className="text-[#A855F7] bg-[#171426] px-1.5 py-0.5 rounded border border-[rgba(168,85,247,0.3)]">OR '1'='1</code> forces query evaluation to TRUE.
                      </li>
                      <li>
                        <span className="text-[#F5F3FF] font-bold">Syntax Truncation:</span> Comment sequences <code className="text-[#A855F7] bg-[#171426] px-1.5 py-0.5 rounded border border-[rgba(168,85,247,0.3)]">--</code> discard trailing authentications.
                      </li>
                    </ol>
                  </div>
                </div>
              )}

              {infoTab === 'code' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-[#100E1C] p-4 rounded-xl border border-[#FB7185]/40 space-y-2">
                    <div className="flex items-center gap-1.5 text-[#FB7185] font-bold text-xs">
                      <XCircle className="w-4 h-4" />
                      <span>FATAL FLAW: STRING CONCATENATION (CWE-89)</span>
                    </div>
                    <pre className="text-xs text-[#FB7185]/90 overflow-x-auto p-3 rounded bg-[#211B35] border border-[#FB7185]/30 font-mono">
{`const query = "SELECT * FROM users " +
  "WHERE username = '" + username + "' " +
  "AND password = '" + password + "'";
db.execute(query);`}
                    </pre>
                  </div>

                  <div className="bg-[#100E1C] p-4 rounded-xl border border-[#34D399]/40 space-y-2">
                    <div className="flex items-center gap-1.5 text-[#34D399] font-bold text-xs">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>HARDENED: PREPARED STATEMENT &amp; BINDING</span>
                    </div>
                    <pre className="text-xs text-[#34D399]/90 overflow-x-auto p-3 rounded bg-[#211B35] border border-[#34D399]/30 font-mono">
{`const query = "SELECT * FROM users " +
  "WHERE username = ? AND password = ?";
db.execute(query, [username, password]);`}
                    </pre>
                  </div>
                </div>
              )}

              {infoTab === 'types' && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { title: '1. In-Band Tautology', sig: "' OR '1'='1", desc: 'Injects perpetual TRUE boolean logic to authenticate as admin.' },
                    { title: '2. UNION Extraction', sig: "' UNION SELECT...", desc: 'Appends secondary query to extract sensitive database tables.' },
                    { title: '3. Time-Based Blind', sig: 'SLEEP(5)', desc: 'Infers data by measuring response latency.' },
                    { title: '4. Stacked Queries', sig: '; DROP TABLE...', desc: 'Executes destructive second-order commands.' },
                    { title: '5. ORDER BY Mapping', sig: 'ORDER BY 1', desc: 'Maps table layout before UNION projection.' },
                    { title: '6. Substring Inference', sig: 'SUBSTRING()', desc: 'Probes engine internals character-by-character.' },
                  ].map((t, idx) => (
                    <div key={idx} className="bg-[#100E1C] p-3 rounded-xl border border-[rgba(168,85,247,0.2)] space-y-1">
                      <div className="flex items-center justify-between font-bold text-[#F5F3FF]">
                        <span>{t.title}</span>
                        <span className="text-[#A855F7] font-mono">{t.sig}</span>
                      </div>
                      <p className="text-[11px] text-[#AAA3BD]">{t.desc}</p>
                    </div>
                  ))}
                </div>
              )}

              {infoTab === 'defense' && (
                <div className="space-y-3 text-[#AAA3BD]">
                  <p>
                    <strong className="text-[#A855F7]">AEGIS-SQL Sentinel</strong> operates a multi-layered defense interceptor:
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-[11px] font-mono">
                    <div className="bg-[#100E1C] p-3 rounded-xl border border-[rgba(168,85,247,0.2)]">
                      <span className="text-[#A855F7] font-bold block mb-1">⚡ Sub-ms AST Lexer</span>
                      <p className="text-[#AAA3BD]">Dissects raw inputs into syntax tokens catching comment evasions.</p>
                    </div>
                    <div className="bg-[#100E1C] p-3 rounded-xl border border-[rgba(168,85,247,0.2)]">
                      <span className="text-[#34D399] font-bold block mb-1">🎯 Zero False Positives</span>
                      <p className="text-[#AAA3BD]">Whitelists names with single quotes (e.g. O'Connor).</p>
                    </div>
                    <div className="bg-[#100E1C] p-3 rounded-xl border border-[rgba(168,85,247,0.2)]">
                      <span className="text-[#C4B5FD] font-bold block mb-1">🧠 Gemini AI Agent</span>
                      <p className="text-[#AAA3BD]">Evaluates intent and generates developer remediation guidance.</p>
                    </div>
                    <div className="bg-[#100E1C] p-3 rounded-xl border border-[rgba(168,85,247,0.2)]">
                      <span className="text-[#A855F7] font-bold block mb-1">🔄 24h Daily Retrain</span>
                      <p className="text-[#AAA3BD]">Ingests honeypot probes and fresh CVE feeds every 24 hours.</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
