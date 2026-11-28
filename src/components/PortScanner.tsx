import React, { useState } from 'react';
import {
  Search,
  Server,
  RefreshCw,
  Globe,
  CheckCircle2,
  Copy,
  AlertTriangle,
  ArrowRight,
  X,
  ShieldCheck,
  ShieldAlert,
  Info,
  Check,
} from 'lucide-react';
import { ScanResult } from '../../server/portScanner';

interface PortScannerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PortScanner: React.FC<PortScannerProps> = ({ isOpen, onClose }) => {
  const [target, setTarget] = useState('scanme.nmap.org');
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<ScanResult | null>(null);
  const [viewMode, setViewMode] = useState<'table' | 'raw'>('table');
  const [copiedRaw, setCopiedRaw] = useState(false);
  const [copiedBannerPort, setCopiedBannerPort] = useState<number | null>(null);

  const handleScan = async (overrideTarget?: string) => {
    const targetToScan = overrideTarget ?? target;
    if (!targetToScan.trim()) return;

    setIsScanning(true);
    setScanResult(null);

    try {
      const response = await fetch('/api/scan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ target: targetToScan }),
      });
      const data: ScanResult = await response.json();
      setScanResult(data);
    } catch (err: any) {
      console.error('Scan failed:', err);
    } finally {
      setIsScanning(false);
    }
  };

  const sampleTargets = [
    { label: 'scanme.nmap.org (SSH & Apache)', val: 'scanme.nmap.org' },
    { label: '1.1.1.1 (Cloudflare DNS & HTTPS)', val: '1.1.1.1' },
    { label: '8.8.8.8 (Google DNS 53 & 443)', val: '8.8.8.8' },
    { label: '127.0.0.1 (Local AegisSQL Node)', val: '127.0.0.1' },
    { label: '10.0.4.50:3306 (MySQL 8.0 Server)', val: '10.0.4.50:3306' },
    { label: '192.168.1.102 (PostgreSQL Cluster)', val: '192.168.1.102' },
  ];

  const handleCopyRaw = () => {
    if (!scanResult) return;
    navigator.clipboard.writeText(scanResult.rawNmapOutput);
    setCopiedRaw(true);
    setTimeout(() => setCopiedRaw(false), 2000);
  };

  const handleCopyBanner = (port: number, bannerText: string) => {
    navigator.clipboard.writeText(bannerText);
    setCopiedBannerPort(port);
    setTimeout(() => setCopiedBannerPort(null), 1800);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/85 backdrop-blur-md animate-in fade-in duration-200 font-mono">
      <div className="w-full max-w-5xl bg-[#171426] border-2 border-[rgba(168,85,247,0.7)] rounded-2xl shadow-2xl flex flex-col h-[740px] max-h-[92vh] overflow-hidden violet-border-glow">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-[rgba(168,85,247,0.2)] bg-[#211B35]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#100E1C] border border-[rgba(168,85,247,0.8)] flex items-center justify-center text-[#A855F7] shadow-md shadow-[#A855F7]/20">
              <Server className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-sm sm:text-base text-[#F5F3FF] tracking-wide">
                  AEGIS-SCAN // NETWORK PORT &amp; SERVICE VERSION DETECTOR
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#100E1C] text-[#C4B5FD] border border-[rgba(168,85,247,0.4)] font-bold uppercase">
                  NMAP v7.94 ENGINE
                </span>
              </div>
              <p className="text-[11px] text-[#AAA3BD]">
                Live Socket SYN/Connect Probes, Real Banner Grabbing &amp; CVE Vulnerability Intelligence
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-[#AAA3BD] hover:text-[#F5F3FF] p-1.5 rounded-xl hover:bg-[#211B35] transition-colors cursor-pointer border border-transparent hover:border-[rgba(168,85,247,0.3)]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Target Input & Scanner Controls */}
        <div className="p-4 sm:p-5 bg-[#100E1C] border-b border-[rgba(168,85,247,0.2)] space-y-3">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleScan();
            }}
            className="flex flex-col sm:flex-row gap-2.5"
          >
            <div className="relative flex-1">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#A855F7]">
                <Globe className="w-4 h-4" />
              </div>
              <input
                type="text"
                value={target}
                onChange={(e) => setTarget(e.target.value)}
                placeholder="Enter IP address or host (e.g., 1.1.1.1, 8.8.8.8, scanme.nmap.org, or custom IP:port)..."
                required
                className="w-full pl-10 pr-3 py-2.5 bg-[#090811] border border-[rgba(168,85,247,0.3)] rounded-xl text-[#F5F3FF] placeholder-[#77718B] text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#A855F7] font-mono"
              />
            </div>

            <button
              type="submit"
              disabled={isScanning || !target.trim()}
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#A855F7] to-[#7C3AED] hover:from-[#C4B5FD] hover:to-[#A855F7] text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all shadow-lg shadow-[#A855F7]/30 border border-[#A855F7] cursor-pointer disabled:opacity-50"
            >
              {isScanning ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-white" />
                  <span>Probing Active Ports &amp; Banners...</span>
                </>
              ) : (
                <>
                  <Search className="w-4 h-4 text-white" />
                  <span>Scan Target Ports</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Quick Target Presets */}
          <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px]">
            <span className="text-[#AAA3BD] font-bold">Quick Presets:</span>
            {sampleTargets.map((item, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setTarget(item.val);
                  handleScan(item.val);
                }}
                className={`px-2.5 py-1 rounded-lg border text-xs transition-colors cursor-pointer ${
                  target === item.val
                    ? 'bg-[#211B35] text-[#C4B5FD] border-[#A855F7] font-bold'
                    : 'bg-[#171426] hover:bg-[#211B35] text-[#AAA3BD] hover:text-[#F5F3FF] border-[rgba(168,85,247,0.2)]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Results Area */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
          {/* Scanning Progress Animation */}
          {isScanning && (
            <div className="text-center py-16 space-y-4 bg-[#100E1C]/60 rounded-2xl border border-[rgba(168,85,247,0.2)]">
              <div className="relative inline-flex items-center justify-center">
                <div className="w-16 h-16 rounded-full border-4 border-[rgba(168,85,247,0.2)] border-t-[#A855F7] animate-spin"></div>
                <Server className="w-6 h-6 text-[#C4B5FD] absolute" />
              </div>
              <div className="text-sm font-bold text-[#F5F3FF] tracking-wide">
                DISPATCHING TCP SYN &amp; BANNER INTERROGATION PACKETS
              </div>
              <p className="text-xs text-[#AAA3BD] max-w-md mx-auto">
                Connecting to target <code className="text-[#C4B5FD] bg-[#171426] px-1.5 py-0.5 rounded border border-[rgba(168,85,247,0.3)] font-bold">{target}</code> to inspect active TCP sockets, read daemon headers, and detect service versions...
              </p>
            </div>
          )}

          {/* Scan Results */}
          {!isScanning && scanResult && (
            <div className="space-y-4 animate-in fade-in duration-200">
              {/* Summary Stats HUD */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="bg-[#100E1C] border border-[rgba(168,85,247,0.2)] rounded-xl p-3">
                  <div className="text-[10px] uppercase text-[#A855F7] font-bold mb-0.5">
                    Target Host / IP
                  </div>
                  <div className="text-sm sm:text-base font-extrabold text-[#F5F3FF] truncate" title={scanResult.ip}>
                    {scanResult.ip}
                  </div>
                  {scanResult.hostname && scanResult.hostname !== scanResult.ip && (
                    <div className="text-[10px] text-[#AAA3BD] truncate">
                      ({scanResult.hostname})
                    </div>
                  )}
                  {scanResult.state === 'UP' ? (
                    <span className="text-[10px] text-[#34D399] font-bold flex items-center gap-1 mt-1">
                      <CheckCircle2 className="w-3 h-3 shrink-0" /> HOST IS UP ({scanResult.latencyMs}ms)
                    </span>
                  ) : (
                    <span className="text-[10px] text-[#FB7185] font-bold flex items-center gap-1 mt-1">
                      <AlertTriangle className="w-3 h-3 shrink-0" /> HOST DOWN / FILTERED
                    </span>
                  )}
                </div>

                <div className="bg-[#100E1C] border border-[rgba(168,85,247,0.2)] rounded-xl p-3">
                  <div className="text-[10px] uppercase text-[#A855F7] font-bold mb-0.5">
                    Open Ports Found
                  </div>
                  <div className="text-2xl font-black text-[#C4B5FD]">
                    {scanResult.openPortsCount}
                  </div>
                  <span className="text-[10px] text-[#AAA3BD]">
                    {scanResult.openPortsCount > 0 ? 'Live listening daemons' : 'No open services'}
                  </span>
                </div>

                <div className="bg-[#100E1C] border border-[rgba(168,85,247,0.2)] rounded-xl p-3">
                  <div className="text-[10px] uppercase text-[#A855F7] font-bold mb-0.5">
                    Closed Ports (RST)
                  </div>
                  <div className="text-2xl font-black text-[#AAA3BD]">
                    {scanResult.closedPortsCount}
                  </div>
                  <span className="text-[10px] text-[#77718B]">
                    RST reset responses
                  </span>
                </div>

                <div className="bg-[#100E1C] border border-[rgba(168,85,247,0.2)] rounded-xl p-3">
                  <div className="text-[10px] uppercase text-[#A855F7] font-bold mb-0.5">
                    Total Ports Scanned
                  </div>
                  <div className="text-2xl font-black text-[#E879F9]">
                    {scanResult.totalPortsScanned}
                  </div>
                  <span className="text-[10px] text-[#AAA3BD]">
                    Top common standard ports
                  </span>
                </div>
              </div>

              {/* View Switcher: Structured Table vs Raw Nmap Output */}
              <div className="flex items-center justify-between pb-1 border-b border-[rgba(168,85,247,0.2)]">
                <div className="flex space-x-2 text-xs">
                  <button
                    onClick={() => setViewMode('table')}
                    className={`px-3 py-1.5 rounded-lg font-bold transition-colors cursor-pointer ${
                      viewMode === 'table'
                        ? 'bg-[#211B35] text-[#C4B5FD] border border-[#A855F7]'
                        : 'text-[#AAA3BD] hover:text-[#F5F3FF]'
                    }`}
                  >
                    Structured Service &amp; Version Table ({scanResult.ports.length})
                  </button>
                  <button
                    onClick={() => setViewMode('raw')}
                    className={`px-3 py-1.5 rounded-lg font-bold transition-colors cursor-pointer ${
                      viewMode === 'raw'
                        ? 'bg-[#211B35] text-[#C4B5FD] border border-[#A855F7]'
                        : 'text-[#AAA3BD] hover:text-[#F5F3FF]'
                    }`}
                  >
                    Raw Nmap Terminal CLI Output
                  </button>
                </div>

                {viewMode === 'raw' && (
                  <button
                    onClick={handleCopyRaw}
                    className="flex items-center gap-1.5 text-xs text-[#C4B5FD] hover:text-[#F5F3FF] px-2.5 py-1 rounded bg-[#211B35] border border-[rgba(168,85,247,0.3)] transition-colors cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>{copiedRaw ? 'Copied CLI Text!' : 'Copy Raw Output'}</span>
                  </button>
                )}
              </div>

              {/* View 1: Detailed Table */}
              {viewMode === 'table' && (
                <div className="bg-[#100E1C] border border-[rgba(168,85,247,0.2)] rounded-xl overflow-hidden shadow-xl">
                  {scanResult.ports.length === 0 ? (
                    <div className="text-center py-12 px-4 space-y-2">
                      <ShieldCheck className="w-10 h-10 text-[#A855F7] mx-auto" />
                      <div className="text-sm font-bold text-[#F5F3FF]">
                        No Open Ports Detected on {scanResult.ip}
                      </div>
                      <p className="text-xs text-[#AAA3BD] max-w-md mx-auto">
                        All scanned ports are closed or firewalled. The target dropped or rejected connection packets.
                      </p>
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs text-[#F5F3FF] font-mono">
                        <thead className="bg-[#171426] text-[#A855F7] uppercase text-[10px] tracking-wider border-b border-[rgba(168,85,247,0.2)]">
                          <tr>
                            <th className="py-3 px-3.5">PORT / PROTO</th>
                            <th className="py-3 px-3.5">STATE</th>
                            <th className="py-3 px-3.5">SERVICE</th>
                            <th className="py-3 px-3.5">VERSION &amp; BANNER</th>
                            <th className="py-3 px-3.5">SECURITY / VULNERABILITY CONTEXT</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[rgba(168,85,247,0.1)]">
                          {scanResult.ports.map((p) => {
                            const isDatabasePort = [3306, 5432, 27017, 6379, 1433, 1521].includes(p.port);
                            const isCopied = copiedBannerPort === p.port;
                            return (
                              <tr key={p.port} className="hover:bg-[#211B35]/40 transition-colors">
                                <td className="py-3 px-3.5 font-bold text-[#F5F3FF] whitespace-nowrap">
                                  <span className="text-[#C4B5FD] font-black text-sm">{p.port}</span>
                                  <span className="text-[#77718B]">/{p.protocol}</span>
                                </td>
                                <td className="py-3 px-3.5">
                                  <span className="px-2 py-0.5 rounded-full bg-[#34D399]/10 text-[#34D399] border border-[#34D399]/40 text-[10px] font-bold inline-flex items-center gap-1">
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#34D399] animate-pulse"></span>
                                    {p.state}
                                  </span>
                                </td>
                                <td className="py-3 px-3.5 font-bold text-[#C4B5FD] whitespace-nowrap uppercase">
                                  {p.service}
                                </td>
                                <td className="py-3 px-3.5">
                                  <div className="font-bold text-[#F5F3FF] flex items-center gap-1.5">
                                    <span>{p.version}</span>
                                  </div>
                                  {p.banner && (
                                    <div className="flex items-center gap-2 mt-1">
                                      <code className="text-[10px] text-[#C4B5FD]/80 bg-[#171426] px-2 py-0.5 rounded border border-[rgba(168,85,247,0.2)] truncate max-w-sm">
                                        {p.banner}
                                      </code>
                                      <button
                                        type="button"
                                        onClick={() => handleCopyBanner(p.port, p.banner)}
                                        className="text-[#A855F7] hover:text-[#C4B5FD] p-1 rounded hover:bg-[#211B35] transition-colors"
                                        title="Copy banner"
                                      >
                                        {isCopied ? (
                                          <Check className="w-3 h-3 text-[#34D399]" />
                                        ) : (
                                          <Copy className="w-3 h-3" />
                                        )}
                                      </button>
                                    </div>
                                  )}
                                </td>
                                <td className="py-3 px-3.5 text-[11px]">
                                  {p.vulnerabilityHint ? (
                                    <div className="flex items-start gap-1.5 text-[#FBBF24]">
                                      <AlertTriangle className="w-3.5 h-3.5 shrink-0 text-[#FBBF24] mt-0.5" />
                                      <span>{p.vulnerabilityHint}</span>
                                    </div>
                                  ) : isDatabasePort ? (
                                    <div className="flex items-start gap-1.5 text-[#FB7185]">
                                      <ShieldAlert className="w-3.5 h-3.5 shrink-0 text-[#FB7185] mt-0.5" />
                                      <span>Database listener exposed directly to external networks. Verify SQL injection defense.</span>
                                    </div>
                                  ) : (
                                    <span className="text-[#AAA3BD] flex items-center gap-1">
                                      <Info className="w-3 h-3 text-[#77718B]" /> Standard operational service
                                    </span>
                                  )}
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              )}

              {/* View 2: Raw Nmap Output */}
              {viewMode === 'raw' && (
                <div className="bg-[#090811] border border-[rgba(168,85,247,0.3)] rounded-xl p-4 overflow-x-auto text-xs text-[#C4B5FD] font-mono leading-relaxed whitespace-pre shadow-inner">
                  {scanResult.rawNmapOutput}
                </div>
              )}
            </div>
          )}

          {/* Empty State before scan */}
          {!isScanning && !scanResult && (
            <div className="text-center py-16 text-[#AAA3BD] space-y-3">
              <Server className="w-12 h-12 mx-auto text-[#A855F7]/50" />
              <div className="text-base font-bold text-[#F5F3FF]">
                Ready to probe network target
              </div>
              <p className="text-xs text-[#AAA3BD] max-w-md mx-auto">
                Type an IP address or domain name (e.g. <code>scanme.nmap.org</code>, <code>1.1.1.1</code>, <code>8.8.8.8</code>, or custom target IP) to perform live active socket discovery, banner grabbing, and exact service version identification.
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-5 py-3 bg-[#100E1C] border-t border-[rgba(168,85,247,0.2)] flex items-center justify-between text-xs text-[#AAA3BD]">
          <span>AegisSQL Network Intelligence Layer • Socket SYN/Connect Probing</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl bg-[#211B35] hover:bg-[#2b2346] text-[#C4B5FD] text-xs font-bold border border-[rgba(168,85,247,0.4)] transition-colors cursor-pointer"
          >
            Close Scanner
          </button>
        </div>
      </div>
    </div>
  );
};
