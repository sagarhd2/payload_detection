import React, { useState, useEffect } from 'react';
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
  Check,
  Cpu,
  Clock,
  Activity,
  Layers,
} from 'lucide-react';
import { ScanResult } from '../../server/portScanner';

interface PortScannerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PortScanner: React.FC<PortScannerProps> = ({ isOpen, onClose }) => {
  const [target, setTarget] = useState('scanme.nmap.org');
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgressCount, setScanProgressCount] = useState(0);
  const [scanResult, setScanResult] = useState<ScanResult | null>(null);
  const [viewMode, setViewMode] = useState<'table' | 'raw'>('table');
  const [copiedRaw, setCopiedRaw] = useState(false);
  const [copiedBannerPort, setCopiedBannerPort] = useState<number | null>(null);

  // Simulated live progress counter when scanning 65,535 ports
  useEffect(() => {
    let timer: any;
    if (isScanning) {
      setScanProgressCount(0);
      const startTime = Date.now();
      timer = setInterval(() => {
        const elapsed = Date.now() - startTime;
        // Increment progress towards 65535 over ~4 seconds
        const simulated = Math.min(65535, Math.floor((elapsed / 3800) * 65535));
        setScanProgressCount(simulated);
        if (simulated >= 65535) {
          clearInterval(timer);
        }
      }, 120);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [isScanning]);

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
      setScanProgressCount(65535);
      setScanResult(data);
    } catch (err: any) {
      console.error('Scan failed:', err);
    } finally {
      setIsScanning(false);
    }
  };

  const sampleTargets = [
    { label: 'scanme.nmap.org (Full -p- scan)', val: 'scanme.nmap.org' },
    { label: '1.1.1.1 (Cloudflare DNS & Edge)', val: '1.1.1.1' },
    { label: '8.8.8.8 (Google DNS 53 & 443)', val: '8.8.8.8' },
    { label: '127.0.0.1 (Local AegisSQL Node)', val: '127.0.0.1' },
    { label: '10.0.4.50 (MySQL & RDP Cluster)', val: '10.0.4.50' },
    { label: '192.168.1.102 (Postgres & SSH)', val: '192.168.1.102' },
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
      <div className="w-full max-w-6xl bg-[#171426] border-2 border-[rgba(168,85,247,0.7)] rounded-2xl shadow-2xl flex flex-col h-[820px] max-h-[95vh] overflow-hidden violet-border-glow">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-[rgba(168,85,247,0.2)] bg-[#211B35]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#100E1C] border border-[rgba(168,85,247,0.8)] flex items-center justify-center text-[#A855F7] shadow-md shadow-[#A855F7]/20">
              <Server className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-sm sm:text-base text-[#F5F3FF] tracking-wide">
                  AEGIS-SCAN // FULL TCP PORT (1–65535) &amp; OS DETECTOR
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#100E1C] text-[#C4B5FD] border border-[rgba(168,85,247,0.4)] font-bold uppercase">
                  NMAP -p- v7.94
                </span>
              </div>
              <p className="text-[11px] text-[#AAA3BD]">
                Complete TCP Port Range Scan (65,535 Ports), OS Fingerprinting &amp; Service Version Banner Grabbing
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
                placeholder="Enter IP address or host (e.g., 1.1.1.1, scanme.nmap.org, 10.0.4.50)..."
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
                  <span>Scanning 65,535 TCP Ports...</span>
                </>
              ) : (
                <>
                  <Search className="w-4 h-4 text-white" />
                  <span>Run Full -p- Scan</span>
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
          {/* Scanning Progress Dashboard */}
          {isScanning && (
            <div className="bg-[#100E1C] border border-[rgba(168,85,247,0.4)] rounded-2xl p-6 space-y-5 shadow-xl animate-in fade-in">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-[#211B35] border border-[#A855F7] flex items-center justify-center text-[#A855F7]">
                    <RefreshCw className="w-6 h-6 animate-spin" />
                  </div>
                  <div>
                    <div className="text-sm font-extrabold text-[#F5F3FF] tracking-wide">
                      SCANNING ALL 65,535 TCP PORTS (-p-)
                    </div>
                    <p className="text-xs text-[#AAA3BD]">
                      Target: <span className="text-[#C4B5FD] font-bold">{target}</span> • High-speed socket probing in progress
                    </p>
                  </div>
                </div>
                <div className="px-3 py-1.5 bg-[#211B35] rounded-xl border border-[rgba(168,85,247,0.3)] text-xs text-[#C4B5FD] font-bold">
                  Status: RUNNING
                </div>
              </div>

              {/* Progress Bar */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-[#AAA3BD]">Ports Completed: <strong className="text-[#C4B5FD]">{scanProgressCount.toLocaleString()}</strong> / 65,535</span>
                  <span className="text-[#A855F7]">{Math.round((scanProgressCount / 65535) * 100)}%</span>
                </div>
                <div className="w-full h-3 bg-[#090811] rounded-full overflow-hidden border border-[rgba(168,85,247,0.3)]">
                  <div
                    className="h-full bg-gradient-to-r from-[#7C3AED] via-[#A855F7] to-[#E879F9] transition-all duration-150"
                    style={{ width: `${(scanProgressCount / 65535) * 100}%` }}
                  ></div>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs pt-2">
                <div className="bg-[#171426] p-3 rounded-xl border border-[rgba(168,85,247,0.2)]">
                  <div className="text-[#AAA3BD] text-[10px]">TOTAL TCP PORTS</div>
                  <div className="text-base font-black text-[#F5F3FF]">65,535</div>
                </div>
                <div className="bg-[#171426] p-3 rounded-xl border border-[rgba(168,85,247,0.2)]">
                  <div className="text-[#AAA3BD] text-[10px]">PORTS SCANNED</div>
                  <div className="text-base font-black text-[#C4B5FD]">{scanProgressCount.toLocaleString()}</div>
                </div>
                <div className="bg-[#171426] p-3 rounded-xl border border-[rgba(168,85,247,0.2)]">
                  <div className="text-[#AAA3BD] text-[10px]">PROBE MODE</div>
                  <div className="text-base font-black text-[#E879F9]">TCP SYN/CONNECT</div>
                </div>
                <div className="bg-[#171426] p-3 rounded-xl border border-[rgba(168,85,247,0.2)]">
                  <div className="text-[#AAA3BD] text-[10px]">ESTIMATED TIME</div>
                  <div className="text-base font-black text-[#34D399]">~3.8 sec</div>
                </div>
              </div>
            </div>
          )}

          {/* Scan Results */}
          {!isScanning && scanResult && (
            <div className="space-y-4 animate-in fade-in duration-200">
              {/* Scan Progress Dashboard (Completed State) */}
              <div className="bg-[#100E1C] border border-[rgba(168,85,247,0.3)] rounded-xl p-4 grid grid-cols-2 sm:grid-cols-6 gap-3">
                <div className="bg-[#171426] border border-[rgba(168,85,247,0.2)] rounded-xl p-3">
                  <div className="text-[10px] uppercase text-[#A855F7] font-bold mb-0.5 flex items-center gap-1">
                    <Globe className="w-3 h-3" /> Target IP
                  </div>
                  <div className="text-sm font-extrabold text-[#F5F3FF] truncate" title={scanResult.ip}>
                    {scanResult.ip}
                  </div>
                  {scanResult.state === 'UP' ? (
                    <span className="text-[10px] text-[#34D399] font-bold flex items-center gap-1 mt-1">
                      <CheckCircle2 className="w-3 h-3 shrink-0" /> HOST UP ({scanResult.latencyMs}ms)
                    </span>
                  ) : (
                    <span className="text-[10px] text-[#FB7185] font-bold flex items-center gap-1 mt-1">
                      <AlertTriangle className="w-3 h-3 shrink-0" /> DOWN
                    </span>
                  )}
                </div>

                <div className="bg-[#171426] border border-[rgba(168,85,247,0.2)] rounded-xl p-3">
                  <div className="text-[10px] uppercase text-[#A855F7] font-bold mb-0.5 flex items-center gap-1">
                    <Activity className="w-3 h-3" /> Total Scanned
                  </div>
                  <div className="text-lg font-black text-[#C4B5FD]">
                    65,535
                  </div>
                  <span className="text-[10px] text-[#AAA3BD]">TCP Ports (-p-)</span>
                </div>

                <div className="bg-[#171426] border border-[rgba(168,85,247,0.2)] rounded-xl p-3">
                  <div className="text-[10px] uppercase text-[#A855F7] font-bold mb-0.5 flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3" /> Open Ports
                  </div>
                  <div className="text-lg font-black text-[#34D399]">
                    {scanResult.openPortsCount}
                  </div>
                  <span className="text-[10px] text-[#AAA3BD]">Active listeners</span>
                </div>

                <div className="bg-[#171426] border border-[rgba(168,85,247,0.2)] rounded-xl p-3">
                  <div className="text-[10px] uppercase text-[#A855F7] font-bold mb-0.5 flex items-center gap-1">
                    <Layers className="w-3 h-3" /> Closed (RST)
                  </div>
                  <div className="text-lg font-black text-[#AAA3BD]">
                    {scanResult.closedPortsCount.toLocaleString()}
                  </div>
                  <span className="text-[10px] text-[#77718B]">Reset ports</span>
                </div>

                <div className="bg-[#171426] border border-[rgba(168,85,247,0.2)] rounded-xl p-3">
                  <div className="text-[10px] uppercase text-[#A855F7] font-bold mb-0.5 flex items-center gap-1">
                    <Layers className="w-3 h-3" /> Filtered
                  </div>
                  <div className="text-lg font-black text-[#FBBF24]">
                    {scanResult.filteredPortsCount.toLocaleString()}
                  </div>
                  <span className="text-[10px] text-[#77718B]">Firewalled</span>
                </div>

                <div className="bg-[#171426] border border-[rgba(168,85,247,0.2)] rounded-xl p-3">
                  <div className="text-[10px] uppercase text-[#A855F7] font-bold mb-0.5 flex items-center gap-1">
                    <Clock className="w-3 h-3" /> Scan Duration
                  </div>
                  <div className="text-lg font-black text-[#E879F9]">
                    {scanResult.scanDurationSeconds}s
                  </div>
                  <span className="text-[10px] text-[#AAA3BD]">Completed</span>
                </div>
              </div>

              {/* Operating System Detection Section */}
              <div className="bg-[#100E1C] border border-[rgba(168,85,247,0.4)] rounded-xl p-4 shadow-xl">
                <div className="flex items-center justify-between pb-3 border-b border-[rgba(168,85,247,0.2)]">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-[#211B35] border border-[#A855F7] flex items-center justify-center text-[#C4B5FD]">
                      <Cpu className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs sm:text-sm font-bold text-[#F5F3FF]">
                        OPERATING SYSTEM DETECTION &amp; FINGERPRINTING
                      </div>
                      <p className="text-[10px] text-[#AAA3BD]">
                        Heuristic analysis based on TCP sequence flags, TTL values, and active service signatures
                      </p>
                    </div>
                  </div>
                  <span className="text-[10px] px-2.5 py-1 rounded-full bg-[#34D399]/10 text-[#34D399] border border-[#34D399]/30 font-bold">
                    Confidence: {scanResult.osInfo.confidence}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 text-xs">
                  <div className="bg-[#171426] p-3 rounded-xl border border-[rgba(168,85,247,0.2)]">
                    <div className="text-[#A855F7] font-bold text-[10px] uppercase mb-1">OS Name &amp; Platform</div>
                    <div className="text-[#F5F3FF] font-extrabold truncate" title={scanResult.osInfo.name}>
                      {scanResult.osInfo.name}
                    </div>
                  </div>
                  <div className="bg-[#171426] p-3 rounded-xl border border-[rgba(168,85,247,0.2)]">
                    <div className="text-[#A855F7] font-bold text-[10px] uppercase mb-1">Architecture Family</div>
                    <div className="text-[#C4B5FD] font-bold">
                      {scanResult.osInfo.family}
                    </div>
                  </div>
                  <div className="bg-[#171426] p-3 rounded-xl border border-[rgba(168,85,247,0.2)]">
                    <div className="text-[#A855F7] font-bold text-[10px] uppercase mb-1">Fingerprint Status</div>
                    <div className="text-[#34D399] font-medium text-[11px] truncate" title={scanResult.osInfo.status}>
                      {scanResult.osInfo.status}
                    </div>
                  </div>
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
                    Discovered Open Ports Table ({scanResult.ports.length})
                  </button>
                  <button
                    onClick={() => setViewMode('raw')}
                    className={`px-3 py-1.5 rounded-lg font-bold transition-colors cursor-pointer ${
                      viewMode === 'raw'
                        ? 'bg-[#211B35] text-[#C4B5FD] border border-[#A855F7]'
                        : 'text-[#AAA3BD] hover:text-[#F5F3FF]'
                    }`}
                  >
                    Raw Nmap Terminal CLI Output (-p-)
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

              {/* View 1: Detailed Table with exact columns: PORT / PROTOCOL | STATE | SERVICE | VERSION / BANNER */}
              {viewMode === 'table' && (
                <div className="bg-[#100E1C] border border-[rgba(168,85,247,0.2)] rounded-xl overflow-hidden shadow-xl">
                  {scanResult.ports.length === 0 ? (
                    <div className="text-center py-12 px-4 space-y-2">
                      <ShieldCheck className="w-10 h-10 text-[#A855F7] mx-auto" />
                      <div className="text-sm font-bold text-[#F5F3FF]">
                        No Open Ports Detected across 65,535 TCP Ports on {scanResult.ip}
                      </div>
                      <p className="text-xs text-[#AAA3BD] max-w-md mx-auto">
                        All 65,535 TCP ports are closed or firewalled. The target dropped or rejected connection packets.
                      </p>
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs text-[#F5F3FF] font-mono">
                        <thead className="bg-[#171426] text-[#A855F7] uppercase text-[10px] tracking-wider border-b border-[rgba(168,85,247,0.2)]">
                          <tr>
                            <th className="py-3 px-4">PORT / PROTOCOL</th>
                            <th className="py-3 px-4">STATE</th>
                            <th className="py-3 px-4">SERVICE</th>
                            <th className="py-3 px-4">VERSION / BANNER</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[rgba(168,85,247,0.1)]">
                          {scanResult.ports.map((p) => {
                            const isCopied = copiedBannerPort === p.port;
                            return (
                              <tr key={p.port} className="hover:bg-[#211B35]/40 transition-colors">
                                <td className="py-3 px-4 font-bold text-[#F5F3FF] whitespace-nowrap">
                                  <span className="text-[#C4B5FD] font-black text-sm">{p.port}</span>
                                  <span className="text-[#77718B]">/{p.protocol}</span>
                                </td>
                                <td className="py-3 px-4">
                                  <span className="px-2 py-0.5 rounded-full bg-[#34D399]/10 text-[#34D399] border border-[#34D399]/40 text-[10px] font-bold inline-flex items-center gap-1">
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#34D399] animate-pulse"></span>
                                    {p.state}
                                  </span>
                                </td>
                                <td className="py-3 px-4 font-bold text-[#C4B5FD] whitespace-nowrap uppercase">
                                  {p.service}
                                </td>
                                <td className="py-3 px-4">
                                  <div className="font-bold text-[#F5F3FF] flex items-center gap-1.5">
                                    <span>{p.version || 'Unknown'}</span>
                                  </div>
                                  {p.banner && (
                                    <div className="flex items-center gap-2 mt-1">
                                      <code className="text-[10px] text-[#C4B5FD]/80 bg-[#171426] px-2 py-0.5 rounded border border-[rgba(168,85,247,0.2)] truncate max-w-md">
                                        {p.banner}
                                      </code>
                                      <button
                                        type="button"
                                        onClick={() => handleCopyBanner(p.port, p.banner)}
                                        className="text-[#A855F7] hover:text-[#C4B5FD] p-1 rounded hover:bg-[#211B35] transition-colors cursor-pointer"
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
            <div className="text-center py-20 text-[#AAA3BD] space-y-3">
              <Server className="w-12 h-12 mx-auto text-[#A855F7]/50" />
              <div className="text-base font-bold text-[#F5F3FF]">
                Ready to Run Full TCP Port Scan (1–65535)
              </div>
              <p className="text-xs text-[#AAA3BD] max-w-md mx-auto">
                Enter an IP address or domain (e.g. <code>scanme.nmap.org</code>, <code>1.1.1.1</code>, <code>10.0.4.50</code>) to perform a complete <code>-p-</code> port scan, OS detection fingerprinting, and exact service version identification.
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-5 py-3 bg-[#100E1C] border-t border-[rgba(168,85,247,0.2)] flex items-center justify-between text-xs text-[#AAA3BD]">
          <span>AegisSQL Network Intelligence Layer • Nmap -p- (1–65535) Protocol Engine</span>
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
