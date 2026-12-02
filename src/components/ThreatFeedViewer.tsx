import React, { useState } from 'react';
import { ThreatFeedItem } from '../types';
import {
  Globe,
  Search,
  CheckCircle2,
  Copy,
  Terminal,
  Clock,
  ShieldAlert,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  SlidersHorizontal,
  Info,
} from 'lucide-react';

interface ThreatFeedViewerProps {
  threatFeeds: ThreatFeedItem[];
  onTestInSandbox: (payload: string) => void;
}

export const ThreatFeedViewer: React.FC<ThreatFeedViewerProps> = ({
  threatFeeds,
  onTestInSandbox,
}) => {
  const [selectedSeverityFilter, setSelectedSeverityFilter] = useState<string>('ALL');
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [expandedPayloadIds, setExpandedPayloadIds] = useState<Record<string, boolean>>({});

  const togglePayloadDetails = (id: string) => {
    setExpandedPayloadIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const filteredFeeds = threatFeeds.filter((item) => {
    // Severity Filter
    const matchesSeverity =
      selectedSeverityFilter === 'ALL' || item.severity.toUpperCase() === selectedSeverityFilter;

    // Category Filter
    const matchesCategory =
      selectedCategoryFilter === 'ALL' ||
      (selectedCategoryFilter === 'SQL_INJECTION' && item.attackCategory.toLowerCase().includes('sql')) ||
      (selectedCategoryFilter === 'XSS' && item.attackCategory.toLowerCase().includes('xss')) ||
      (selectedCategoryFilter === 'COMMAND_INJECTION' && item.attackCategory.toLowerCase().includes('command')) ||
      (selectedCategoryFilter === 'OTHER' && !item.attackCategory.toLowerCase().includes('sql') && !item.attackCategory.toLowerCase().includes('xss') && !item.attackCategory.toLowerCase().includes('command'));

    // Search Query
    const matchesSearch =
      item.cveId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.targetSoftware.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.affectedSoftware.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesSeverity && matchesCategory && matchesSearch;
  });

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="max-w-6xl mx-auto py-6 px-4 space-y-6 font-mono">
      {/* Header */}
      <div className="bg-[#171426]/95 border-2 border-[rgba(168,85,247,0.3)] rounded-2xl p-6 shadow-2xl relative overflow-hidden backdrop-blur violet-border-glow">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#211B35] border border-[rgba(168,85,247,0.3)] text-[#C4B5FD] text-xs mb-2">
              <Globe className="w-3.5 h-3.5 text-[#A855F7]" />
              <span>GLOBAL CYBER THREAT INTELLIGENCE &amp; CVE FEED</span>
            </div>
            <h1 className="text-2xl font-extrabold text-[#F5F3FF] tracking-tight">
              AUTONOMOUS VULNERABILITY &amp; ATTACK PAYLOAD INTELLIGENCE
            </h1>
            <p className="text-xs text-[#AAA3BD] mt-1 max-w-2xl">
              Live CVE telemetry synchronized from NVD NIST API v2, CISA KEV catalog, and GitHub Advisories. Inspect verified attack patterns, detection signatures, and defensive recommendations.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs px-3 py-1.5 rounded-xl bg-[#100E1C] border border-[rgba(168,85,247,0.4)] text-[#C4B5FD] font-bold shadow-md">
              {filteredFeeds.length} Active CVE Records
            </span>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="mt-6 pt-5 border-t border-[rgba(168,85,247,0.2)] space-y-3">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#77718B] absolute left-3.5 top-3 pointer-events-none" />
              <input
                type="text"
                placeholder="Search CVE ID, vulnerability name, affected software, or keywords..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-3 py-2.5 bg-[#100E1C] border border-[rgba(168,85,247,0.3)] rounded-xl text-xs text-[#F5F3FF] placeholder-[#77718B] focus:outline-none focus:ring-2 focus:ring-[#A855F7] font-mono"
              />
            </div>

            {/* Severity Filter */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
              <span className="text-[11px] text-[#AAA3BD] font-bold flex items-center gap-1 shrink-0">
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#A855F7]" /> Severity:
              </span>
              {['ALL', 'CRITICAL', 'HIGH', 'MEDIUM', 'LOW'].map((sev) => (
                <button
                  key={sev}
                  onClick={() => setSelectedSeverityFilter(sev)}
                  className={`px-2.5 py-1.5 rounded-xl text-[11px] whitespace-nowrap transition-all cursor-pointer font-bold ${
                    selectedSeverityFilter === sev
                      ? 'bg-[#211B35] text-[#C4B5FD] border border-[#A855F7]'
                      : 'bg-[#100E1C] border border-[rgba(168,85,247,0.2)] text-[#AAA3BD] hover:text-[#F5F3FF]'
                  }`}
                >
                  {sev}
                </button>
              ))}
            </div>
          </div>

          {/* Category Filter */}
          <div className="flex items-center gap-1.5 overflow-x-auto pt-1 text-[11px]">
            <span className="text-[#AAA3BD] font-bold shrink-0">Category:</span>
            {[
              { label: 'All Threats', val: 'ALL' },
              { label: 'SQL Injection', val: 'SQL_INJECTION' },
              { label: 'XSS', val: 'XSS' },
              { label: 'Command Injection', val: 'COMMAND_INJECTION' },
              { label: 'Other Vulnerabilities', val: 'OTHER' },
            ].map((cat) => (
              <button
                key={cat.val}
                onClick={() => setSelectedCategoryFilter(cat.val)}
                className={`px-3 py-1.5 rounded-xl whitespace-nowrap transition-all cursor-pointer font-bold ${
                  selectedCategoryFilter === cat.val
                    ? 'bg-[#211B35] text-[#C4B5FD] border border-[#A855F7]'
                    : 'bg-[#100E1C] border border-[rgba(168,85,247,0.2)] text-[#AAA3BD] hover:text-[#F5F3FF]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Feed Stream Cards */}
      <div className="grid grid-cols-1 gap-5">
        {filteredFeeds.map((feed) => {
          const isExpanded = Boolean(expandedPayloadIds[feed.id]);
          const hasPayload = feed.payloadSample && feed.payloadSample !== 'No verified payload available';

          return (
            <div
              key={feed.id}
              className="bg-[#171426]/95 border-2 border-[rgba(168,85,247,0.25)] hover:border-[rgba(168,85,247,0.6)] rounded-2xl p-5 transition-all shadow-xl space-y-4"
            >
              {/* Card Top: CVE & Metadata */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-3 border-b border-[rgba(168,85,247,0.2)]">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="text-xs font-black px-2.5 py-1 rounded-lg bg-[#211B35] text-[#C4B5FD] border border-[rgba(168,85,247,0.4)] shadow-sm">
                    {feed.cveId}
                  </span>
                  <span className="text-xs px-2 py-0.5 rounded-lg bg-[#100E1C] text-[#AAA3BD] border border-[rgba(168,85,247,0.20)]">
                    {feed.source.replace(/_/g, ' ')}
                  </span>
                  <span
                    className={`text-[10px] px-2.5 py-0.5 rounded-full font-extrabold uppercase tracking-wide ${
                      feed.severity === 'CRITICAL'
                        ? 'bg-[#FB7185]/15 text-[#FB7185] border border-[#FB7185]/50'
                        : feed.severity === 'HIGH'
                        ? 'bg-[#FBBF24]/15 text-[#FBBF24] border border-[#FBBF24]/50'
                        : 'bg-[#34D399]/15 text-[#34D399] border border-[#34D399]/50'
                    }`}
                  >
                    CVSS {feed.cvssScore} • {feed.severity}
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-[#100E1C] text-[#E879F9] border border-[rgba(232,121,249,0.3)] font-bold">
                    {feed.attackCategory}
                  </span>
                </div>

                <div className="flex items-center gap-3 text-xs text-[#AAA3BD]">
                  <div className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#77718B]" />
                    <span>Published: {new Date(feed.publishedDate).toLocaleDateString()}</span>
                  </div>
                  <span className="text-[#34D399] flex items-center gap-1 font-bold">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {feed.defenseStatus.replace(/_/g, ' ')}
                  </span>
                </div>
              </div>

              {/* Vulnerability Title & Description */}
              <div className="space-y-2">
                <h3 className="text-sm sm:text-base font-bold text-[#F5F3FF]">
                  {feed.targetSoftware}
                </h3>
                <p className="text-xs text-[#AAA3BD] leading-relaxed">
                  {feed.description}
                </p>

                {/* Affected Software & Versions Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-xs">
                  <div className="bg-[#100E1C] p-2.5 rounded-xl border border-[rgba(168,85,247,0.2)]">
                    <span className="text-[#A855F7] font-bold text-[10px] uppercase">Affected Software:</span>
                    <div className="text-[#F5F3FF] font-bold truncate">{feed.affectedSoftware}</div>
                  </div>
                  <div className="bg-[#100E1C] p-2.5 rounded-xl border border-[rgba(168,85,247,0.2)]">
                    <span className="text-[#A855F7] font-bold text-[10px] uppercase">Vulnerable Versions:</span>
                    <div className="text-[#C4B5FD] font-bold truncate">{feed.affectedVersions}</div>
                  </div>
                </div>
              </div>

              {/* Associated Attack Payload / Detection Pattern Section */}
              <div className="bg-[#100E1C] border border-[rgba(168,85,247,0.3)] rounded-xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-extrabold text-[#E879F9] tracking-wider uppercase flex items-center gap-1.5">
                    <Terminal className="w-4 h-4 text-[#A855F7]" />
                    ASSOCIATED ATTACK PAYLOAD / DETECTION PATTERN
                  </span>
                  {hasPayload && (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleCopy(feed.id, feed.payloadSample)}
                        className="text-xs text-[#C4B5FD] hover:text-[#F5F3FF] px-2.5 py-1 rounded-lg bg-[#171426] border border-[rgba(168,85,247,0.3)] flex items-center gap-1 cursor-pointer transition-colors"
                      >
                        <Copy className="w-3.5 h-3.5" />
                        <span>{copiedId === feed.id ? 'Copied Pattern!' : 'Copy Pattern'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onTestInSandbox(feed.payloadSample)}
                        className="text-xs text-white px-3 py-1 rounded-lg bg-gradient-to-r from-[#A855F7] to-[#7C3AED] hover:from-[#C4B5FD] hover:to-[#A855F7] font-bold flex items-center gap-1 cursor-pointer shadow-md shadow-[#A855F7]/30"
                      >
                        <Terminal className="w-3.5 h-3.5" />
                        <span>Test in Workbench &rarr;</span>
                      </button>
                    </div>
                  )}
                </div>

                {hasPayload ? (
                  <div className="bg-[#090811] p-3 rounded-lg border border-[rgba(168,85,247,0.25)] text-xs text-[#C4B5FD] font-mono select-all overflow-x-auto">
                    <code>{feed.payloadSample}</code>
                  </div>
                ) : (
                  <div className="text-xs text-[#77718B] italic bg-[#090811] p-3 rounded-lg border border-[rgba(168,85,247,0.15)]">
                    No verified public exploit payload associated with this CVE record. Detection relies on AST structural signature.
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-[11px] pt-1">
                  <div>
                    <span className="text-[#77718B]">Input Vector:</span> <span className="text-[#F5F3FF] font-bold">{feed.inputLocation}</span>
                  </div>
                  <div>
                    <span className="text-[#77718B]">Attack Technique:</span> <span className="text-[#C4B5FD] font-bold truncate">{feed.attackTechnique}</span>
                  </div>
                  <div>
                    <span className="text-[#77718B]">Security Impact:</span> <span className="text-[#FB7185] font-bold truncate">{feed.expectedImpact}</span>
                  </div>
                </div>
              </div>

              {/* View Payload Details Expansion Button & Panel */}
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => togglePayloadDetails(feed.id)}
                  className="w-full py-2.5 px-4 rounded-xl bg-[#211B35] hover:bg-[#2b2346] text-[#C4B5FD] hover:text-[#F5F3FF] text-xs font-bold border border-[rgba(168,85,247,0.4)] flex items-center justify-between transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <Info className="w-4 h-4 text-[#A855F7]" />
                    <span>{isExpanded ? 'Hide Payload & Defensive Details' : 'View Payload Details & Defensive Remediation'}</span>
                  </span>
                  {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>

                {isExpanded && (
                  <div className="mt-3 bg-[#100E1C] border border-[rgba(168,85,247,0.3)] rounded-xl p-4 space-y-3 text-xs animate-in fade-in duration-150">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-3">
                        <div>
                          <h4 className="text-[11px] uppercase text-[#A855F7] font-bold mb-1">1. Attack Category</h4>
                          <p className="text-[#F5F3FF]">{feed.attackCategory}</p>
                        </div>
                        <div>
                          <h4 className="text-[11px] uppercase text-[#A855F7] font-bold mb-1">2. Vulnerable Input Type</h4>
                          <p className="text-[#F5F3FF]">{feed.inputLocation}</p>
                        </div>
                        <div>
                          <h4 className="text-[11px] uppercase text-[#A855F7] font-bold mb-1">3. Sanitized Payload Representation</h4>
                          <code className="text-[#C4B5FD] bg-[#090811] px-2 py-1 rounded block border border-[rgba(168,85,247,0.2)] truncate">
                            {feed.payloadSample}
                          </code>
                        </div>
                        <div>
                          <h4 className="text-[11px] uppercase text-[#A855F7] font-bold mb-1">4. Explanation of Attack Pattern</h4>
                          <p className="text-[#AAA3BD] leading-relaxed">{feed.explanation}</p>
                        </div>
                      </div>

                      <div className="space-y-3 border-t md:border-t-0 md:border-l border-[rgba(168,85,247,0.2)] pt-3 md:pt-0 md:pl-4">
                        <div>
                          <h4 className="text-[11px] uppercase text-[#A855F7] font-bold mb-1">5. What AegisSQL Sentinel Detects</h4>
                          <code className="text-[#E879F9] bg-[#090811] px-2 py-1 rounded block border border-[rgba(168,85,247,0.2)] text-[11px]">
                            {feed.detectionSignature}
                          </code>
                        </div>
                        <div>
                          <h4 className="text-[11px] uppercase text-[#34D399] font-bold mb-1">6. Recommended Defensive Validation</h4>
                          <p className="text-[#34D399] bg-[#34D399]/10 p-2.5 rounded-lg border border-[#34D399]/30 leading-relaxed">
                            {feed.recommendedDefense}
                          </p>
                        </div>
                        <div>
                          <h4 className="text-[11px] uppercase text-[#A855F7] font-bold mb-1">7. Original Source Reference</h4>
                          <a
                            href={feed.payloadSourceUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#C4B5FD] hover:underline flex items-center gap-1.5 truncate font-bold"
                          >
                            <span>{feed.payloadSourceUrl}</span>
                            <ExternalLink className="w-3.5 h-3.5 text-[#A855F7] shrink-0" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {filteredFeeds.length === 0 && (
          <div className="text-center py-16 bg-[#171426]/60 border border-[rgba(168,85,247,0.2)] rounded-2xl text-[#77718B] space-y-2">
            <ShieldAlert className="w-10 h-10 mx-auto text-[#A855F7]/50" />
            <div className="text-sm font-bold text-[#F5F3FF]">No Threat Intelligence Records Found</div>
            <p className="text-xs text-[#AAA3BD]">
              Try adjusting your search query or severity/category filter criteria.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
