import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  Send,
  Bot,
  User,
  X,
  RefreshCw,
  Shield,
  Swords,
  Zap,
  Trash2,
  Copy,
  Check,
  Cpu,
  Sparkles,
  AlertTriangle,
  Database,
  Activity,
  Radar,
  ShieldAlert,
  RotateCcw,
  Terminal,
} from 'lucide-react';

export type GeminiModel = 'gemini-4-hydrogen' | 'gemini-3.1-flash-lite';
export type ChatRole = 'red_team' | 'blue_team' | 'fast_auditor';

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  content: string;
  timestamp: string;
  modelUsed?: GeminiModel;
}

export interface ChatContextHint {
  activeTab?: string;
  currentWorkbenchPayload?: string;
}

interface ChatStatusResponse {
  configured: boolean;
  supportedModels: GeminiModel[];
  contextStats: {
    incidentsCount: number;
    threatFeedsCount: number;
    activeRulesCount: number;
    portScansCount: number;
    workbenchInspectionsCount: number;
  };
}

interface ChatErrorState {
  message: string;
  code?: string;
  retryHistory: ChatMessage[];
}

interface CyberAiChatbotProps {
  isOpen: boolean;
  onClose: () => void;
  contextHint?: ChatContextHint;
}

const STORAGE_KEY = 'aegis_sql_chat_history_v1';

const MODEL_CONFIGS: Record<
  GeminiModel,
  { label: string; tag: string; description: string }
> = {
  'gemini-4-hydrogen': {
    label: 'Gemini 4 Hydrogen',
    tag: 'Deep Security Reasoning',
    description:
      'Flagship reasoning for SQLi deconstruction, live incident correlation, and secure code remediation',
  },
  'gemini-3.1-flash-lite': {
    label: 'Gemini 3.1 Flash-Lite',
    tag: 'Ultra-Fast',
    description:
      'Low-latency engine for rapid syntax audits, quick Q&A, and token classification',
  },
};

const ROLE_CONFIGS: Record<
  ChatRole,
  { name: string; title: string; icon: React.ReactNode }
> = {
  red_team: {
    name: 'Red Team',
    title: 'Offensive Security & Exploit Analyst',
    icon: <Swords className="w-3.5 h-3.5 text-[#C4B5FD]" />,
  },
  blue_team: {
    name: 'Blue Team',
    title: 'Defensive Architect & Remediation',
    icon: <Shield className="w-3.5 h-3.5 text-[#34D399]" />,
  },
  fast_auditor: {
    name: 'Rapid Auditor',
    title: 'High-Speed SQL Syntax Classifier',
    icon: <Zap className="w-3.5 h-3.5 text-[#FBBF24]" />,
  },
};

const CORE_SUGGESTED_QUESTIONS = [
  'Explain SQL Injection.',
  "Analyze a suspicious SQL query: admin' OR '1'='1'--",
  'How can I prevent SQL Injection?',
  'Explain intercepted incidents in my logs.',
  'How do prepared statements work?',
];

const ROLE_SUGGESTIONS: Record<ChatRole, string[]> = {
  red_team: [
    ...CORE_SUGGESTED_QUESTIONS,
    "Compare Boolean-based, Error-based, UNION-based, and Time-based blind SQLi.",
    'What open ports or attack surfaces were found in recent Port Scanner results?',
  ],
  blue_team: [
    ...CORE_SUGGESTED_QUESTIONS,
    'Rewrite a vulnerable Node.js login query using parameterized prepared statements.',
    'How do I enforce Principle of Least Privilege for PostgreSQL/SQLite?',
  ],
  fast_auditor: [
    ...CORE_SUGGESTED_QUESTIONS,
    "Quick audit: 1' UNION SELECT null, table_name FROM information_schema.tables--",
    'Quick audit: SELECT id, email FROM users WHERE id = $1',
  ],
};

function createWelcomeMessage(model: GeminiModel, role: ChatRole): ChatMessage {
  return {
    id: `welcome-${Date.now()}`,
    role: 'model',
    content: `### 🛡️ AegisSQL Sentinel Security AI Active
Hello, Operator. I am your **Gemini-powered Cybersecurity Assistant** connected directly to AegisSQL Sentinel's live telemetry.

**Active Persona:** ${ROLE_CONFIGS[role].title}  
**Model Engine:** \`${model}\`

Ask me anything about:
- **SQL Injection Techniques:** Boolean-based, Error-based, Time-based, UNION-based, Stacked queries, and WAF evasion
- **Live System Telemetry:** Intercepted authentication incidents, Payload Workbench detections, SQLite detection rules, Threat Intelligence feeds, and Nmap Port Scanner findings
- **Secure Coding & Defense:** Parameterized queries, prepared statements, OWASP Top 10 (CWE-89), and database hardening`,
    timestamp: new Date().toLocaleTimeString(),
    modelUsed: model,
  };
}

function renderInlineFormatting(text: string): React.ReactNode[] {
  const parts: React.ReactNode[] = [];
  const tokenRegex = /(`[^`]+`|\*\*[^*]+\*\*)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let keyIdx = 0;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    const token = match[0];
    if (token.startsWith('`') && token.endsWith('`')) {
      parts.push(
        <code
          key={`code-${keyIdx++}`}
          className="px-1.5 py-0.5 mx-0.5 rounded bg-[#100E1C] border border-[rgba(168,85,247,0.3)] text-[#C4B5FD] font-mono text-[11px] sm:text-xs"
        >
          {token.slice(1, -1)}
        </code>
      );
    } else if (token.startsWith('**') && token.endsWith('**')) {
      parts.push(
        <strong key={`bold-${keyIdx++}`} className="font-bold text-[#F5F3FF]">
          {token.slice(2, -2)}
        </strong>
      );
    }
    lastIndex = match.index + token.length;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }
  return parts;
}

interface CodeBlockProps {
  language: string;
  code: string;
}

const CodeBlockCard: React.FC<CodeBlockProps> = ({ language, code }) => {
  const [copied, setCopied] = useState(false);

  const handleCopyCode = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="my-2.5 rounded-xl overflow-hidden border border-[rgba(168,85,247,0.3)] bg-[#100E1C] shadow-inner">
      <div className="flex items-center justify-between px-3 py-1.5 bg-[#211B35] border-b border-[rgba(168,85,247,0.2)] text-[10px] font-mono">
        <span className="flex items-center gap-1.5 text-[#C4B5FD] uppercase tracking-wider font-bold">
          <Terminal className="w-3 h-3 text-[#A855F7]" />
          <span>{language || 'code'}</span>
        </span>
        <button
          type="button"
          onClick={handleCopyCode}
          className="flex items-center gap-1 text-[#AAA3BD] hover:text-[#C4B5FD] transition-colors cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="w-3 h-3 text-[#34D399]" />
              <span className="text-[#34D399]">Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3 h-3" />
              <span>Copy code</span>
            </>
          )}
        </button>
      </div>
      <pre className="p-3 overflow-x-auto text-[11px] sm:text-xs font-mono text-[#C4B5FD] leading-relaxed">
        <code>{code}</code>
      </pre>
    </div>
  );
};

const MarkdownMessageContent: React.FC<{ content: string }> = ({ content }) => {
  const segments: Array<{ type: 'text' | 'code'; content: string; lang?: string }> = [];
  const fenceRegex = /```([a-zA-Z0-9_-]*)\n?([\s\S]*?)```/g;
  let lastIdx = 0;
  let match: RegExpExecArray | null;

  while ((match = fenceRegex.exec(content)) !== null) {
    if (match.index > lastIdx) {
      segments.push({ type: 'text', content: content.slice(lastIdx, match.index) });
    }
    segments.push({
      type: 'code',
      lang: match[1] || 'text',
      content: match[2].replace(/\n$/, ''),
    });
    lastIdx = match.index + match[0].length;
  }
  if (lastIdx < content.length) {
    segments.push({ type: 'text', content: content.slice(lastIdx) });
  }

  return (
    <div className="space-y-1.5 font-sans text-[#AAA3BD] leading-relaxed">
      {segments.map((seg, segIdx) => {
        if (seg.type === 'code') {
          return (
            <CodeBlockCard
              key={`seg-code-${segIdx}`}
              language={seg.lang || 'code'}
              code={seg.content}
            />
          );
        }

        const lines = seg.content.split('\n');
        return (
          <div key={`seg-txt-${segIdx}`} className="space-y-1">
            {lines.map((rawLine, lineIdx) => {
              const line = rawLine.trimEnd();
              if (!line.trim()) {
                return <div key={lineIdx} className="h-1.5" />;
              }
              if (line.startsWith('### ')) {
                return (
                  <h3
                    key={lineIdx}
                    className="font-mono text-[#C4B5FD] font-bold text-sm sm:text-base pt-1.5 pb-0.5"
                  >
                    {renderInlineFormatting(line.slice(4))}
                  </h3>
                );
              }
              if (line.startsWith('## ')) {
                return (
                  <h2
                    key={lineIdx}
                    className="font-mono text-[#F5F3FF] font-extrabold text-sm sm:text-base pt-2 pb-0.5 border-b border-[rgba(168,85,247,0.2)]"
                  >
                    {renderInlineFormatting(line.slice(3))}
                  </h2>
                );
              }
              if (line.startsWith('# ')) {
                return (
                  <h1
                    key={lineIdx}
                    className="font-mono text-[#F5F3FF] font-extrabold text-base pt-2 pb-1"
                  >
                    {renderInlineFormatting(line.slice(2))}
                  </h1>
                );
              }
              if (line.startsWith('> ')) {
                return (
                  <blockquote
                    key={lineIdx}
                    className="border-l-2 border-[#A855F7] pl-3 py-0.5 my-1 text-[#F5F3FF]/90 bg-[#211B35]/40 rounded-r"
                  >
                    {renderInlineFormatting(line.slice(2))}
                  </blockquote>
                );
              }
              const bulletMatch = line.match(/^\s*[-*]\s+(.*)$/);
              if (bulletMatch) {
                return (
                  <div key={lineIdx} className="flex items-start gap-2 pl-2">
                    <span className="text-[#A855F7] font-bold mt-0.5">•</span>
                    <div className="flex-1 text-[#AAA3BD]">
                      {renderInlineFormatting(bulletMatch[1])}
                    </div>
                  </div>
                );
              }
              const numMatch = line.match(/^\s*(\d+\.)\s+(.*)$/);
              if (numMatch) {
                return (
                  <div key={lineIdx} className="flex items-start gap-2 pl-2">
                    <span className="text-[#A855F7] font-mono font-bold text-xs mt-0.5 shrink-0">
                      {numMatch[1]}
                    </span>
                    <div className="flex-1 text-[#AAA3BD]">
                      {renderInlineFormatting(numMatch[2])}
                    </div>
                  </div>
                );
              }

              return (
                <p key={lineIdx} className="text-[#AAA3BD] break-words">
                  {renderInlineFormatting(line)}
                </p>
              );
            })}
          </div>
        );
      })}
    </div>
  );
};

export const CyberAiChatbot: React.FC<CyberAiChatbotProps> = ({
  isOpen,
  onClose,
  contextHint,
}) => {
  const [selectedModel, setSelectedModel] = useState<GeminiModel>('gemini-3.1-flash-lite');
  const [selectedRole, setSelectedRole] = useState<ChatRole>('red_team');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [chatStatus, setChatStatus] = useState<ChatStatusResponse | null>(null);
  const [errorState, setErrorState] = useState<ChatErrorState | null>(null);

  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed.map((m: ChatMessage) => ({
            ...m,
            modelUsed:
              m.modelUsed === 'gemini-4-hydrogen' || m.modelUsed === 'gemini-3.1-flash-lite'
                ? m.modelUsed
                : undefined,
          }));
        }
      }
    } catch {
      // Ignore corrupt storage
    }
    return [createWelcomeMessage('gemini-3.1-flash-lite', 'red_team')];
  });

  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const fetchChatStatus = useCallback(async () => {
    try {
      const res = await fetch('/api/chat/status', {
        headers: { Accept: 'application/json', 'Cache-Control': 'no-cache' },
      });
      if (res.ok) {
        const data: ChatStatusResponse = await res.json();
        setChatStatus(data);
      }
    } catch {
      // Status check failure should not block rendering
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(messages.slice(-40)));
    } catch {
      // Ignore storage quota errors
    }
  }, [messages]);

  useEffect(() => {
    if (isOpen) {
      fetchChatStatus();
      setTimeout(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    }
  }, [isOpen, fetchChatStatus]);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isLoading, isOpen]);

  // Auto-resize textarea height
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 128)}px`;
  }, [input]);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleClear = () => {
    const fresh = [createWelcomeMessage(selectedModel, selectedRole)];
    setMessages(fresh);
    setErrorState(null);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
    } catch {
      // Ignore
    }
  };

  const executeChatRequest = async (conversationHistory: ChatMessage[]) => {
    setIsLoading(true);
    setErrorState(null);

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 30000);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          messages: conversationHistory.map((m) => ({
            role: m.role,
            content: m.content,
          })),
          model: selectedModel,
          role: selectedRole,
          contextHint,
        }),
      });

      let data: {
        reply?: string;
        model?: GeminiModel;
        error?: string;
        code?: string;
        contextSummary?: ChatStatusResponse['contextStats'];
      } = {};

      try {
        data = await response.json();
      } catch {
        // Non-JSON response
      }

      if (!response.ok) {
        const errorMessage =
          data.error ||
          `Security AI returned HTTP ${response.status}. Please check server status or retry.`;
        if (data.code === 'INVALID_API_KEY' || data.code === 'MISSING_API_KEY') {
          setChatStatus((prev) => (prev ? { ...prev, configured: false } : prev));
        }
        setErrorState({
          message: errorMessage,
          code: data.code || `HTTP_${response.status}`,
          retryHistory: conversationHistory,
        });
        return;
      }

      if (!data.reply || !data.reply.trim()) {
        setErrorState({
          message: 'Gemini returned an empty response. Please retry your question.',
          code: 'EMPTY_RESPONSE',
          retryHistory: conversationHistory,
        });
        return;
      }

      const botMsg: ChatMessage = {
        id: `msg-${Date.now()}-model`,
        role: 'model',
        content: data.reply,
        timestamp: new Date().toLocaleTimeString(),
        modelUsed: data.model || selectedModel,
      };
      setMessages((prev) => [...prev, botMsg]);

      if (data.contextSummary) {
        setChatStatus((prev) =>
          prev ? { ...prev, contextStats: data.contextSummary! } : prev
        );
      }
    } catch (err: unknown) {
      const isAbort = err instanceof Error && err.name === 'AbortError';
      setErrorState({
        message: isAbort
          ? 'Request timed out after 30 seconds waiting for Gemini AI. Please retry.'
          : 'Network error reaching the backend Security AI server. Please check connectivity and retry.',
        code: isAbort ? 'TIMEOUT' : 'NETWORK_ERROR',
        retryHistory: conversationHistory,
      });
    } finally {
      clearTimeout(timeoutId);
      setIsLoading(false);
    }
  };

  const handleSend = async (messageText?: string) => {
    const rawText = messageText ?? input;
    const trimmed = rawText.trim();
    if (!trimmed || isLoading) return;

    if (trimmed.length > 16000) {
      setErrorState({
        message: 'Message exceeds the 16,000-character limit. Please shorten your prompt.',
        code: 'VALIDATION_ERROR',
        retryHistory: messages,
      });
      return;
    }

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}-user`,
      role: 'user',
      content: trimmed,
      timestamp: new Date().toLocaleTimeString(),
    };

    const updatedHistory = [...messages, userMsg];
    setMessages(updatedHistory);
    if (!messageText) {
      setInput('');
    }

    await executeChatRequest(updatedHistory);
  };

  const handleRetry = async () => {
    if (!errorState || isLoading) return;
    await executeChatRequest(errorState.retryHistory);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/85 backdrop-blur-md animate-in fade-in duration-200 font-mono">
      <div className="w-full max-w-4xl bg-[#171426] border-2 border-[rgba(168,85,247,0.7)] rounded-2xl shadow-2xl flex flex-col h-[760px] max-h-[92vh] overflow-hidden violet-border-glow">
        {/* Header Bar */}
        <div className="px-5 py-3.5 border-b border-[rgba(168,85,247,0.2)] bg-[#211B35] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#A855F7] via-[#7C3AED] to-[#100E1C] border border-[rgba(168,85,247,0.8)] flex items-center justify-center text-white shadow-md">
              <Bot className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-extrabold text-sm sm:text-base text-[#F5F3FF] tracking-wider">
                  AEGIS-SQL SENTINEL AI
                </span>
                <span
                  className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase border ${
                    chatStatus === null || chatStatus.configured
                      ? 'bg-[#34D399]/10 text-[#34D399] border-[#34D399]/40'
                      : 'bg-[#FB7185]/10 text-[#FB7185] border-[#FB7185]/40'
                  }`}
                >
                  {chatStatus === null
                    ? 'Connecting...'
                    : chatStatus.configured
                    ? 'Gemini Live'
                    : 'Key Missing'}
                </span>
              </div>
              <p className="text-[11px] text-[#AAA3BD] flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-[#A855F7]" />
                <span>Multi-Turn Gemini API • Grounded in Live Project Modules</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleClear}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#100E1C] hover:bg-[#211B35] text-[#AAA3BD] hover:text-[#C4B5FD] border border-[rgba(168,85,247,0.3)] text-xs transition-colors cursor-pointer"
              title="Clear & Reset Conversation History"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Clear Chat</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="text-[#AAA3BD] hover:text-[#F5F3FF] p-1.5 rounded-lg hover:bg-[#211B35] border border-transparent hover:border-[rgba(168,85,247,0.3)] transition-colors cursor-pointer"
              title="Close Security AI"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tactical Control Bar: Model, Role, and Live Module Grounding Telemetry */}
        <div className="px-4 py-2.5 bg-[#100E1C] border-b border-[rgba(168,85,247,0.2)] space-y-2 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-3">
            {/* Persona / Role Selector */}
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-[#AAA3BD] text-[11px] font-bold uppercase tracking-wider mr-1">
                Role:
              </span>
              {(Object.keys(ROLE_CONFIGS) as ChatRole[]).map((r) => {
                const active = selectedRole === r;
                return (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setSelectedRole(r)}
                    className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg font-bold text-[11px] transition-all cursor-pointer ${
                      active
                        ? 'bg-[#211B35] text-[#C4B5FD] border border-[#A855F7] shadow-sm'
                        : 'bg-[#171426] text-[#AAA3BD] hover:text-[#F5F3FF] border border-[rgba(168,85,247,0.2)]'
                    }`}
                  >
                    {ROLE_CONFIGS[r].icon}
                    <span>{ROLE_CONFIGS[r].name}</span>
                  </button>
                );
              })}
            </div>

            {/* Model Engine Selector */}
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-[#AAA3BD] text-[11px] font-bold uppercase tracking-wider mr-1 flex items-center gap-1">
                <Cpu className="w-3 h-3 text-[#A855F7]" />
                Model:
              </span>
              {(Object.keys(MODEL_CONFIGS) as GeminiModel[]).map((m) => {
                const active = selectedModel === m;
                return (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setSelectedModel(m)}
                    title={MODEL_CONFIGS[m].description}
                    className={`px-2.5 py-1 rounded-lg font-mono text-[11px] font-bold transition-all cursor-pointer ${
                      active
                        ? 'bg-[#A855F7] text-white border border-[#C4B5FD] shadow-sm'
                        : 'bg-[#171426] text-[#AAA3BD] hover:text-[#F5F3FF] border border-[rgba(168,85,247,0.2)]'
                    }`}
                  >
                    {MODEL_CONFIGS[m].label.replace('Gemini ', '')}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Connected Live Modules Telemetry Strip */}
          {chatStatus && (
            <div className="flex flex-wrap items-center gap-2 pt-1.5 border-t border-[rgba(168,85,247,0.15)] text-[10px] text-[#AAA3BD]">
              <span className="text-[#A855F7] font-bold uppercase tracking-wider">
                Connected Modules:
              </span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#171426] border border-[rgba(168,85,247,0.2)] text-[#C4B5FD]">
                <ShieldAlert className="w-3 h-3 text-[#FB7185]" />
                {chatStatus.contextStats.incidentsCount} Incidents
              </span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#171426] border border-[rgba(168,85,247,0.2)] text-[#C4B5FD]">
                <Database className="w-3 h-3 text-[#A855F7]" />
                {chatStatus.contextStats.activeRulesCount} SQLi Rules
              </span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#171426] border border-[rgba(168,85,247,0.2)] text-[#C4B5FD]">
                <Activity className="w-3 h-3 text-[#34D399]" />
                {chatStatus.contextStats.threatFeedsCount} Threat Intel
              </span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#171426] border border-[rgba(168,85,247,0.2)] text-[#C4B5FD]">
                <Radar className="w-3 h-3 text-[#FBBF24]" />
                {chatStatus.contextStats.portScansCount} Port Scans
              </span>
            </div>
          )}
        </div>

        {/* Scrollable Messages Thread */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 bg-[#090811]">
          {messages.map((m) => {
            const isUser = m.role === 'user';
            return (
              <div
                key={m.id}
                className={`flex items-start gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}
              >
                {!isUser && (
                  <div className="w-8 h-8 rounded-xl bg-[#211B35] border border-[rgba(168,85,247,0.4)] flex items-center justify-center text-[#C4B5FD] shrink-0 mt-0.5 shadow-sm">
                    <Bot className="w-4 h-4 text-[#A855F7]" />
                  </div>
                )}

                <div
                  className={`max-w-[88%] sm:max-w-[82%] rounded-2xl px-4 py-3.5 text-xs sm:text-[13px] shadow-lg ${
                    isUser
                      ? 'bg-gradient-to-r from-[#A855F7] to-[#7C3AED] text-white border border-[#A855F7] rounded-tr-none'
                      : 'bg-[#171426] text-[#F5F3FF] border border-[rgba(168,85,247,0.3)] rounded-tl-none shadow-black/60'
                  }`}
                >
                  {isUser ? (
                    <div className="whitespace-pre-wrap font-sans text-white break-words">
                      {m.content}
                    </div>
                  ) : (
                    <MarkdownMessageContent content={m.content} />
                  )}

                  {/* Message Meta & Copy Action */}
                  <div className="text-[10px] text-[#77718B] mt-2.5 pt-2 border-t border-[rgba(168,85,247,0.2)] flex items-center justify-between gap-3 font-mono">
                    <span className="flex items-center gap-1.5">
                      {m.modelUsed && (
                        <span className="px-1.5 py-0.5 rounded bg-[#100E1C] border border-[rgba(168,85,247,0.2)] text-[#C4B5FD]">
                          {m.modelUsed}
                        </span>
                      )}
                      <span>{m.timestamp}</span>
                    </span>

                    <button
                      type="button"
                      onClick={() => handleCopy(m.content, m.id)}
                      className="text-[#AAA3BD] hover:text-[#F5F3FF] flex items-center gap-1 cursor-pointer transition-colors"
                      title="Copy full message"
                    >
                      {copiedId === m.id ? (
                        <>
                          <Check className="w-3 h-3 text-[#34D399]" />
                          <span className="text-[#34D399]">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {isUser && (
                  <div className="w-8 h-8 rounded-xl bg-[#211B35] border border-[rgba(168,85,247,0.4)] flex items-center justify-center text-[#C4B5FD] shrink-0 mt-0.5 shadow-sm">
                    <User className="w-4 h-4 text-[#A855F7]" />
                  </div>
                )}
              </div>
            );
          })}

          {isLoading && (
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-xl bg-[#211B35] border border-[rgba(168,85,247,0.4)] flex items-center justify-center text-[#C4B5FD] shrink-0">
                <RefreshCw className="w-4 h-4 text-[#A855F7] animate-spin" />
              </div>
              <div className="bg-[#171426] border border-[rgba(168,85,247,0.3)] rounded-2xl px-4 py-3 text-xs text-[#C4B5FD] flex items-center gap-2.5">
                <span className="flex gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#A855F7] animate-bounce [animation-delay:-0.2s]"></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#A855F7] animate-bounce [animation-delay:-0.1s]"></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#A855F7] animate-bounce"></span>
                </span>
                <span>
                  Analyzing with {MODEL_CONFIGS[selectedModel].label} &amp; live telemetry...
                </span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Real Error Banner with Retry */}
        {errorState && (
          <div className="px-4 py-2.5 bg-[#FB7185]/20 border-t border-[#FB7185]/70 flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-start gap-2 text-[#FB7185] flex-1 min-w-[200px]">
              <AlertTriangle className="w-4 h-4 text-[#FB7185] shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-[#FB7185] uppercase mr-1.5">
                  [{errorState.code || 'AI_ERROR'}]
                </span>
                <span>{errorState.message}</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleRetry}
                disabled={isLoading}
                className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#FB7185] hover:bg-[#e05a70] text-[#090811] font-bold text-[11px] transition-colors cursor-pointer disabled:opacity-50"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Retry</span>
              </button>
              <button
                type="button"
                onClick={() => setErrorState(null)}
                className="p-1 text-[#FB7185] hover:text-white cursor-pointer"
                title="Dismiss error"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}

        {/* Suggested Security Prompts */}
        <div className="px-4 py-2 bg-[#100E1C] border-t border-[rgba(168,85,247,0.2)] overflow-x-auto flex items-center gap-2">
          <span className="text-[10px] text-[#AAA3BD] font-bold shrink-0 uppercase tracking-wider">
            Suggested:
          </span>
          {ROLE_SUGGESTIONS[selectedRole].map((p, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handleSend(p)}
              disabled={isLoading}
              className="px-2.5 py-1 rounded-lg bg-[#171426] hover:bg-[#211B35] border border-[rgba(168,85,247,0.3)] text-[#AAA3BD] hover:text-[#C4B5FD] text-[11px] whitespace-nowrap transition-colors cursor-pointer disabled:opacity-50"
            >
              {p}
            </button>
          ))}
        </div>

        {/* Multiline Chat Input Box */}
        <div className="p-3 sm:p-4 bg-[#211B35] border-t border-[rgba(168,85,247,0.3)]">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-end gap-2.5"
          >
            <textarea
              ref={textareaRef}
              rows={1}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={`Ask ${ROLE_CONFIGS[selectedRole].name} about SQLi attacks, logs, port scans, or prepared statements...`}
              className="flex-1 resize-none bg-[#100E1C] border border-[rgba(168,85,247,0.3)] rounded-xl px-4 py-2.5 text-xs sm:text-sm text-[#F5F3FF] placeholder-[#77718B] focus:outline-none focus:ring-1 focus:ring-[#A855F7] font-mono shadow-inner leading-relaxed"
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#A855F7] to-[#7C3AED] hover:from-[#C4B5FD] hover:to-[#A855F7] text-white font-bold text-xs sm:text-sm flex items-center gap-2 transition-all disabled:opacity-50 border border-[#A855F7] cursor-pointer shadow-lg shrink-0"
            >
              <Send className="w-4 h-4" />
              <span>Send</span>
            </button>
          </form>
          <div className="flex items-center justify-between text-[10px] text-[#77718B] mt-2 px-1">
            <span>
              Multi-turn conversation persisted locally • Engine: {MODEL_CONFIGS[selectedModel].label}
            </span>
            <span className={input.length > 14000 ? 'text-[#FBBF24] font-bold' : 'text-[#AAA3BD]'}>
              {input.length > 14000
                ? `${input.length}/16000 chars`
                : 'Enter to send • Shift+Enter for newline'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
