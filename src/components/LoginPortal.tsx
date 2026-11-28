import React, { useState } from 'react';
import {
  ShieldAlert,
  ShieldCheck,
  Lock,
  User,
  AlertOctagon,
  ArrowRight,
  RefreshCw,
  CheckCircle2,
  AlertTriangle,
  Zap,
  BookOpen,
  XCircle,
  Layers,
  Radio,
} from 'lucide-react';
import { SQLiWarning, LoginResult } from '../types';

interface LoginPortalProps {
  onLoginAttempt: () => void;
}

export const LoginPortal: React.FC<LoginPortalProps> = ({ onLoginAttempt }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [loginResult, setLoginResult] = useState<LoginResult | null>(null);
  const [infoTab, setInfoTab] = useState<'mechanism' | 'code' | 'types' | 'defense'>('mechanism');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() && !password.trim()) return;

    setIsLoading(true);
    setLoginResult(null);

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      const data: LoginResult = await response.json();
      setLoginResult(data);
      onLoginAttempt();
    } catch (err: any) {
      console.error('Error submitting login:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto py-6 px-4 font-mono">
      {/* Cyber HUD Header */}
      <div className="text-center max-w-2xl mx-auto mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#211B35] border border-[rgba(168,85,247,0.3)] text-[#C4B5FD] text-xs mb-3 shadow-md">
          <Zap className="w-3.5 h-3.5 text-[#A855F7] animate-pulse" />
          <span className="tracking-widest font-bold">AUTONOMOUS SQLi INTERCEPTOR // DEFENSE SENSORS ACTIVE</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#F5F3FF] tracking-tight">
          SECURE AUTHENTICATION GATEWAY
        </h1>
        <p className="mt-2 text-xs sm:text-sm text-[#AAA3BD]">
          Submit normal credentials to log in cleanly, or enter SQL injection code to observe the autonomous detection agent in action.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Login Portal Box */}
        <div className="lg:col-span-6 bg-[#171426] border-2 border-[rgba(168,85,247,0.4)] rounded-2xl p-6 shadow-2xl relative overflow-hidden backdrop-blur">
          {/* Top glowing accent line */}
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
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#211B35] border border-[rgba(168,85,247,0.4)] text-[#C4B5FD] text-[10px] font-bold tracking-wider">
              <span className="w-2 h-2 rounded-full bg-[#A855F7] animate-ping"></span>
              <span>GUARD ACTIVE</span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-[#A855F7] mb-1.5 flex items-center justify-between">
                <span>[INPUT_01: USERNAME_PAYLOAD]</span>
                <span className="text-[10px] text-[#77718B] lowercase">e.g. alice or admin' OR 1=1--</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#A855F7]">
                  <User className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter username or SQLi test string..."
                  required
                  className="w-full pl-9 pr-3 py-2.5 bg-[#100E1C] border border-[rgba(168,85,247,0.3)] rounded-xl text-[#F5F3FF] placeholder-[#77718B] text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#A855F7]/60 focus:border-[#A855F7] transition-all font-mono"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-[#A855F7] mb-1.5 flex items-center justify-between">
                <span>[INPUT_02: PASSWORD_HASH_KEY]</span>
                <span className="text-[10px] text-[#77718B] lowercase">••••••••••••</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#A855F7]">
                  <Lock className="w-4 h-4" />
                </div>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  required
                  className="w-full pl-9 pr-3 py-2.5 bg-[#100E1C] border border-[rgba(168,85,247,0.3)] rounded-xl text-[#F5F3FF] placeholder-[#77718B] text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#A855F7]/60 focus:border-[#A855F7] transition-all font-mono"
                />
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-[#A855F7] to-[#7C3AED] hover:from-[#C4B5FD] hover:to-[#A855F7] text-white font-black text-xs sm:text-sm shadow-lg border border-[#A855F7] flex items-center justify-center gap-2 transition-all disabled:opacity-50 cursor-pointer"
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
            </div>
          </form>

          {/* Quick Clear */}
          <div className="mt-4 pt-3 border-t border-[rgba(168,85,247,0.2)] flex items-center justify-between text-[11px] text-[#AAA3BD]">
            <span>DEFENSE: FAST AST + GEMINI AI AGENT</span>
            <button
              type="button"
              onClick={() => {
                setUsername('');
                setPassword('');
                setLoginResult(null);
              }}
              className="text-[#A855F7] hover:text-[#C4B5FD] underline cursor-pointer"
            >
              Reset Inputs
            </button>
          </div>
        </div>

        {/* Right Column: Intercept Alert Verdict & Intelligence Manual */}
        <div className="lg:col-span-6 space-y-4">
          {/* 1. If SQL Injection Detected: High-Visibility Security Alert */}
          {loginResult && loginResult.warning && (
            <div className="bg-[#211B35] border-2 border-[#FB7185] rounded-2xl p-5 shadow-2xl relative overflow-hidden animate-in fade-in zoom-in-95 duration-200">
              <div className="flex items-start gap-3.5">
                <div className="p-2.5 rounded-xl bg-[#FB7185]/20 border border-[#FB7185] text-[#FB7185] shrink-0">
                  <ShieldAlert className="w-6 h-6 animate-bounce" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#FB7185] flex items-center gap-1.5">
                      <AlertOctagon className="w-3.5 h-3.5" />
                      CRITICAL ALERT // SQL INJECTION DETECTED
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#FB7185] text-[#090811] font-black border border-[#FB7185] animate-pulse">
                      {loginResult.warning.severity} SEVERITY
                    </span>
                  </div>

                  <h3 className="text-lg font-black text-[#F5F3FF] mt-1 tracking-tight">
                    {loginResult.warning.threatType}
                  </h3>
                  <p className="text-xs text-[#F5F3FF]/90 mt-1">
                    {loginResult.warning.explanation}
                  </p>
                </div>
              </div>

              {/* Technical Analysis Breakdown */}
              <div className="mt-4 space-y-2.5 text-xs">
                <div className="bg-[#100E1C] border border-[#FB7185]/40 rounded-xl p-3">
                  <div className="text-[11px] text-[#FB7185] mb-1 flex items-center justify-between">
                    <span>FLAGGED EXPLOIT TOKENS / AST PATTERN:</span>
                    <span className="text-[#C4B5FD] font-bold">{loginResult.warning.confidence}% Certainty</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {loginResult.warning.detectedTokens.map((token, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded bg-[#171426] text-[#FB7185] border border-[#FB7185]/50 font-bold text-xs"
                      >
                        {token}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-[#100E1C] border border-[rgba(168,85,247,0.2)] rounded-xl p-3 space-y-1.5">
                  <div className="flex justify-between text-[#AAA3BD]">
                    <span>Target Parameter:</span>
                    <span className="text-[#A855F7] font-bold uppercase">{loginResult.warning.targetField}</span>
                  </div>
                  <div className="flex justify-between text-[#AAA3BD]">
                    <span>Attack Vector:</span>
                    <span className="text-[#C4B5FD] font-bold">{loginResult.warning.attackVector}</span>
                  </div>
                  <div className="flex justify-between text-[#AAA3BD]">
                    <span>Analysis Engine:</span>
                    <span className="text-[#A855F7] font-bold">{loginResult.warning.analysisMode}</span>
                  </div>
                  {loginResult.warning.cveReference && (
                    <div className="flex justify-between text-[#AAA3BD]">
                      <span>Vulnerability Class:</span>
                      <span className="text-[#FBBF24] font-bold">{loginResult.warning.cveReference}</span>
                    </div>
                  )}
                </div>

                {/* Remediation code snippet */}
                <div className="bg-[#100E1C] border border-[#34D399]/50 rounded-xl p-3">
                  <div className="text-[11px] text-[#34D399] font-bold mb-1 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>DEFENSIVE COUNTERMEASURE (PARAMETERIZED QUERY):</span>
                  </div>
                  <p className="text-[11px] text-[#F5F3FF]">
                    {loginResult.warning.recommendedRemediation}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* 2. If Normal User: Positive Login Confirmation */}
          {loginResult && loginResult.success && (
            <div className="bg-[#211B35] border-2 border-[#34D399] rounded-2xl p-5 shadow-2xl animate-in fade-in zoom-in-95 duration-200">
              <div className="flex items-start gap-3.5">
                <div className="p-2.5 rounded-xl bg-[#34D399]/20 border border-[#34D399] text-[#34D399] shrink-0">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#34D399]">
                      AUTHENTICATION VERIFIED
                    </span>
                    <span className="text-[11px] px-2 py-0.5 rounded-full bg-[#171426] text-[#34D399] font-bold border border-[#34D399]">
                      ZERO EXPLOIT PATTERNS
                    </span>
                  </div>

                  <h3 className="text-lg font-extrabold text-[#F5F3FF] mt-1">
                    Access Granted // Welcome, {loginResult.user?.username}!
                  </h3>
                  <p className="text-xs text-[#34D399] mt-1">
                    {loginResult.message}
                  </p>

                  <div className="mt-4 p-3 bg-[#100E1C] border border-[rgba(168,85,247,0.2)] rounded-xl text-xs space-y-1 text-[#AAA3BD]">
                    <div className="flex justify-between">
                      <span className="text-[#77718B]">Security Check:</span>
                      <span className="text-[#34D399] font-bold">Clean Credentials Verified</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#77718B]">User Role:</span>
                      <span className="text-[#A855F7]">{loginResult.user?.role}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#77718B]">Audit Timestamp:</span>
                      <span className="text-[#F5F3FF]">{loginResult.user?.lastLogin}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Educational Intelligence Guide */}
          <div className="bg-[#171426] border-2 border-[rgba(168,85,247,0.3)] rounded-2xl p-5 shadow-xl">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-[rgba(168,85,247,0.2)]">
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-[#A855F7]" />
                <h3 className="text-sm font-bold text-[#F5F3FF] tracking-tight">
                  SQL INJECTION INTELLIGENCE &amp; ARCHITECTURE
                </h3>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#211B35] text-[#C4B5FD] border border-[rgba(168,85,247,0.3)] font-bold">
                OWASP TOP 10 • CWE-89
              </span>
            </div>

            {/* Sub-tab Navigation */}
            <div className="flex space-x-1 mb-4 p-1 rounded-xl bg-[#100E1C] border border-[rgba(168,85,247,0.2)] text-[11px]">
              <button
                type="button"
                onClick={() => setInfoTab('mechanism')}
                className={`flex-1 py-1.5 px-2 rounded-lg transition-colors cursor-pointer text-center ${
                  infoTab === 'mechanism'
                    ? 'bg-[#171426] text-[#C4B5FD] font-bold border border-[#A855F7] shadow-sm'
                    : 'text-[#AAA3BD] hover:text-[#F5F3FF]'
                }`}
              >
                Attack Anatomy
              </button>
              <button
                type="button"
                onClick={() => setInfoTab('code')}
                className={`flex-1 py-1.5 px-2 rounded-lg transition-colors cursor-pointer text-center ${
                  infoTab === 'code'
                    ? 'bg-[#171426] text-[#C4B5FD] font-bold border border-[#A855F7] shadow-sm'
                    : 'text-[#AAA3BD] hover:text-[#F5F3FF]'
                }`}
              >
                Flaw vs Fix
              </button>
              <button
                type="button"
                onClick={() => setInfoTab('types')}
                className={`flex-1 py-1.5 px-2 rounded-lg transition-colors cursor-pointer text-center ${
                  infoTab === 'types'
                    ? 'bg-[#171426] text-[#C4B5FD] font-bold border border-[#A855F7] shadow-sm'
                    : 'text-[#AAA3BD] hover:text-[#F5F3FF]'
                }`}
              >
                Exploit Types
              </button>
              <button
                type="button"
                onClick={() => setInfoTab('defense')}
                className={`flex-1 py-1.5 px-2 rounded-lg transition-colors cursor-pointer text-center ${
                  infoTab === 'defense'
                    ? 'bg-[#171426] text-[#C4B5FD] font-bold border border-[#A855F7] shadow-sm'
                    : 'text-[#AAA3BD] hover:text-[#F5F3FF]'
                }`}
              >
                Aegis Guard
              </button>
            </div>

            {/* Tab 1: Attack Anatomy */}
            {infoTab === 'mechanism' && (
              <div className="space-y-3 text-xs text-[#AAA3BD] leading-relaxed animate-in fade-in duration-150">
                <p>
                  <strong className="text-[#A855F7]">SQL Injection</strong> occurs when untrusted user input is directly concatenated into a SQL statement rather than bound as parameter data.
                </p>

                <div className="bg-[#100E1C] p-3 rounded-xl border border-[rgba(168,85,247,0.2)] space-y-2">
                  <div className="text-[11px] text-[#A855F7] font-bold flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5" />
                    <span>THE 3-STEP EXPLOIT EXECUTION CHAIN:</span>
                  </div>
                  <ol className="space-y-1.5 list-decimal list-inside text-[11px] text-[#AAA3BD]">
                    <li>
                      <span className="text-[#F5F3FF] font-bold">Literal Breakout:</span> Injecting a quote <code className="text-[#A855F7] font-bold bg-[#171426] px-1 py-0.5 rounded border border-[rgba(168,85,247,0.3)]">'</code> closes the string literal early.
                    </li>
                    <li>
                      <span className="text-[#F5F3FF] font-bold">Logic Manipulation:</span> Appending <code className="text-[#A855F7] font-bold bg-[#171426] px-1 py-0.5 rounded border border-[rgba(168,85,247,0.3)]">OR '1'='1</code> forces query evaluation to TRUE.
                    </li>
                    <li>
                      <span className="text-[#F5F3FF] font-bold">Syntax Truncation:</span> Comment sequences <code className="text-[#A855F7] font-bold bg-[#171426] px-1 py-0.5 rounded border border-[rgba(168,85,247,0.3)]">--</code> or <code className="text-[#A855F7] font-bold bg-[#171426] px-1 py-0.5 rounded border border-[rgba(168,85,247,0.3)]">#</code> discard trailing password verifications.
                    </li>
                  </ol>
                </div>

                <div className="p-2.5 rounded-xl bg-[#211B35] border border-[rgba(168,85,247,0.3)] text-[11px] text-[#C4B5FD]">
                  <span className="font-bold text-[#A855F7]">Outcome:</span> The database interprets <code className="bg-[#100E1C] px-1 rounded text-[#A855F7]">WHERE user = '' OR '1'='1'</code> as always valid, granting administrative entry.
                </div>
              </div>
            )}

            {/* Tab 2: Flaw vs Fix */}
            {infoTab === 'code' && (
              <div className="space-y-3 text-xs animate-in fade-in duration-150">
                {/* Vulnerable */}
                <div className="bg-[#100E1C] p-3 rounded-xl border border-[#FB7185]/40">
                  <div className="flex items-center gap-1.5 text-[#FB7185] text-[11px] font-bold mb-1.5">
                    <XCircle className="w-3.5 h-3.5" />
                    <span>FATAL FLAW: STRING CONCATENATION (CWE-89)</span>
                  </div>
                  <pre className="text-[11px] text-[#FB7185]/90 overflow-x-auto p-2.5 rounded bg-[#211B35] border border-[#FB7185]/30 font-mono">
{`// ATTACK VECTOR: User input is executed as SQL command
const query = "SELECT * FROM users " +
  "WHERE username = '" + username + "' " +
  "AND password = '" + password + "'";
db.execute(query);`}
                  </pre>
                  <p className="text-[10px] text-[#77718B] mt-1">
                    Attacker payload alters SQL abstract syntax tree directly.
                  </p>
                </div>

                {/* Secure */}
                <div className="bg-[#100E1C] p-3 rounded-xl border border-[#34D399]/40">
                  <div className="flex items-center gap-1.5 text-[#34D399] text-[11px] font-bold mb-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>HARDENED: PREPARED STATEMENT &amp; PARAMETER BINDING</span>
                  </div>
                  <pre className="text-[11px] text-[#34D399]/90 overflow-x-auto p-2.5 rounded bg-[#211B35] border border-[#34D399]/30 font-mono">
{`// SECURE: Engine strictly treats input as inert string data
const query = "SELECT * FROM users " +
  "WHERE username = ? AND password = ?";
db.execute(query, [username, password]);`}
                  </pre>
                  <p className="text-[10px] text-[#77718B] mt-1">
                    The database compiles SQL structure first; parameters cannot alter query logic.
                  </p>
                </div>
              </div>
            )}

            {/* Tab 3: Exploit Types */}
            {infoTab === 'types' && (
              <div className="space-y-2 text-xs animate-in fade-in duration-150">
                <div className="bg-[#100E1C] p-2.5 rounded-xl border border-[rgba(168,85,247,0.2)]">
                  <div className="flex items-center justify-between text-[11px] mb-0.5">
                    <span className="font-bold text-[#F5F3FF]">1. In-Band Tautology Bypass</span>
                    <span className="text-[#A855F7] font-bold font-mono">' OR '1'='1</span>
                  </div>
                  <p className="text-[11px] text-[#AAA3BD]">
                    Injects a boolean condition that is perpetually true, causing the query to authenticate as the primary admin.
                  </p>
                </div>

                <div className="bg-[#100E1C] p-2.5 rounded-xl border border-[rgba(168,85,247,0.2)]">
                  <div className="flex items-center justify-between text-[11px] mb-0.5">
                    <span className="font-bold text-[#F5F3FF]">2. UNION Schema Extraction</span>
                    <span className="text-[#A855F7] font-bold font-mono">' UNION SELECT...</span>
                  </div>
                  <p className="text-[11px] text-[#AAA3BD]">
                    Appends a second query to extract sensitive database tables, password hashes, and user records across databases.
                  </p>
                </div>

                <div className="bg-[#100E1C] p-2.5 rounded-xl border border-[rgba(168,85,247,0.2)]">
                  <div className="flex items-center justify-between text-[11px] mb-0.5">
                    <span className="font-bold text-[#F5F3FF]">3. Time-Based Blind Inference</span>
                    <span className="text-[#A855F7] font-bold font-mono">SLEEP(5) / pg_sleep</span>
                  </div>
                  <p className="text-[11px] text-[#AAA3BD]">
                    Used when database errors are masked. The attacker infers characters by measuring response latency.
                  </p>
                </div>

                <div className="bg-[#100E1C] p-2.5 rounded-xl border border-[rgba(168,85,247,0.2)]">
                  <div className="flex items-center justify-between text-[11px] mb-0.5">
                    <span className="font-bold text-[#F5F3FF]">4. Stacked Query Destruction</span>
                    <span className="text-[#A855F7] font-bold font-mono">; DROP TABLE users;--</span>
                  </div>
                  <p className="text-[11px] text-[#AAA3BD]">
                    Appends a semicolon delimiter to execute destructive second-order commands like table drops or user creation.
                  </p>
                </div>

                <div className="bg-[#100E1C] p-2.5 rounded-xl border border-[rgba(168,85,247,0.2)]">
                  <div className="flex items-center justify-between text-[11px] mb-0.5">
                    <span className="font-bold text-[#F5F3FF]">5. ORDER BY Column Enumeration</span>
                    <span className="text-[#A855F7] font-bold font-mono">ORDER BY 1 / ORDER BY 2</span>
                  </div>
                  <p className="text-[11px] text-[#AAA3BD]">
                    Incrementally tests column indexes (<code className="text-[#A855F7]">ORDER BY 1</code>, <code className="text-[#A855F7]">ORDER BY 2</code>) to map table layout before launching UNION SELECT queries.
                  </p>
                </div>

                <div className="bg-[#100E1C] p-2.5 rounded-xl border border-[rgba(168,85,247,0.2)]">
                  <div className="flex items-center justify-between text-[11px] mb-0.5">
                    <span className="font-bold text-[#F5F3FF]">6. Blind Fingerprinting &amp; Substring Extraction</span>
                    <span className="text-[#A855F7] font-bold font-mono">(select substring(@@version...))</span>
                  </div>
                  <p className="text-[11px] text-[#AAA3BD]">
                    Probes database engine internals character-by-character using <code className="text-[#A855F7]">SUBSTRING(@@version,1,1)='X'</code> and boolean logic.
                  </p>
                </div>
              </div>
            )}

            {/* Tab 4: Aegis Guard */}
            {infoTab === 'defense' && (
              <div className="space-y-2.5 text-xs text-[#AAA3BD] animate-in fade-in duration-150">
                <p>
                  <strong className="text-[#A855F7]">AEGIS-SQL Sentinel</strong> operates a multi-layered defense interceptor:
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] font-mono">
                  <div className="bg-[#100E1C] p-2.5 rounded-xl border border-[rgba(168,85,247,0.2)]">
                    <span className="text-[#A855F7] font-bold block mb-1">⚡ Sub-ms AST Lexer</span>
                    <p className="text-[#AAA3BD]">
                      Dissects raw inputs into syntax tokens, catching comment evasions (<code className="text-[#A855F7]">--</code>, <code className="text-[#A855F7]">/* */</code>), hex payloads, and quote breakouts.
                    </p>
                  </div>

                  <div className="bg-[#100E1C] p-2.5 rounded-xl border border-[rgba(168,85,247,0.2)]">
                    <span className="text-[#34D399] font-bold block mb-1">🎯 Zero False Positives</span>
                    <p className="text-[#AAA3BD]">
                      Whitelists natural names with single apostrophes (e.g. <code className="text-[#34D399]">O'Connor</code>, <code className="text-[#34D399]">D'Angelo</code>) so genuine users never get blocked.
                    </p>
                  </div>

                  <div className="bg-[#100E1C] p-2.5 rounded-xl border border-[rgba(168,85,247,0.2)]">
                    <span className="text-[#C4B5FD] font-bold block mb-1">🧠 Gemini AI Agent</span>
                    <p className="text-[#AAA3BD]">
                      Evaluates complex intent, polyglots, and nested obfuscation while generating exact developer remediation guidance.
                    </p>
                  </div>

                  <div className="bg-[#100E1C] p-2.5 rounded-xl border border-[rgba(168,85,247,0.2)]">
                    <span className="text-[#A855F7] font-bold block mb-1">🔄 24h Daily Retrain</span>
                    <p className="text-[#AAA3BD]">
                      Ingests real-world honeypot probes and fresh CVE feeds every 24 hours to automatically counter zero-day bypasses.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
