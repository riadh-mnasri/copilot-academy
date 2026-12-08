// © 2026 Riadh MNASRI. MIT License.
// The agent loop, animated: the model calls tools, results come back, memory persists.
import { BRAND } from "@/lib/brand";

const D = BRAND.diagram;
export function LoopDiagram({ labels }: { labels: { model: string; tools: string; result: string; call: string; answer: string; memory: string } }) {
  return (
    <div className="relative">
      <div className="absolute inset-0 sm:-inset-6 rounded-[2.5rem] bg-gradient-to-br from-teal/30 via-sky/20 to-accent/30 blur-2xl" aria-hidden />
      <svg viewBox="0 0 420 340" className="relative h-auto w-full" role="img" aria-label={`${labels.model} → ${labels.call} → ${labels.tools} → ${labels.result}`}>
        <defs>
          <linearGradient id="card" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={D.bg1} />
            <stop offset="1" stopColor={D.bg2} />
          </linearGradient>
          <radialGradient id="model" cx="0.35" cy="0.3" r="0.8">
            <stop offset="0" stopColor={D.core1} />
            <stop offset="1" stopColor={D.core2} />
          </radialGradient>
          <marker id="arrow-sky" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" fill={D.call} /></marker>
          <marker id="arrow-teal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" fill={D.result} /></marker>
          <marker id="arrow-sun" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" fill={D.memory} /></marker>
        </defs>
        <rect x="6" y="6" width="408" height="328" rx="30" fill="url(#card)" />
        <g opacity="0.12" stroke="#ffffff">
          {Array.from({ length: 9 }, (_, i) => <line key={`v${i}`} x1={46 + i * 42} y1="20" x2={46 + i * 42} y2="320" />)}
          {Array.from({ length: 7 }, (_, i) => <line key={`h${i}`} x1="20" y1={46 + i * 42} x2="400" y2={46 + i * 42} />)}
        </g>
        <path d="M150 130 C 205 70, 245 70, 285 112" stroke={D.call} strokeWidth="2.5" fill="none" strokeDasharray="8 6" markerEnd="url(#arrow-sky)" style={{ animation: "dash 1.6s linear infinite" }} />
        <path d="M285 210 C 245 262, 200 262, 150 212" stroke={D.result} strokeWidth="2.5" fill="none" strokeDasharray="8 6" markerEnd="url(#arrow-teal)" style={{ animation: "dash 1.6s linear infinite" }} />
        <path d="M108 222 L108 266" stroke={D.memory} strokeWidth="2.5" fill="none" strokeDasharray="5 5" markerEnd="url(#arrow-sun)" />
        <text x="218" y="62" textAnchor="middle" fill={D.callText} className="font-mono text-[11px]">{labels.call}</text>
        <text x="218" y="286" textAnchor="middle" fill={D.resultText} className="font-mono text-[11px]">{labels.result}</text>
        <g style={{ transformOrigin: "108px 168px", animation: "pulse-node 3.2s ease-in-out infinite" }}>
          <circle cx="108" cy="168" r="60" fill={D.core2} opacity="0.18" />
          <circle cx="108" cy="168" r="50" fill="url(#model)" />
          <text x="108" y="174" textAnchor="middle" fill="#ffffff" className="font-display text-[18px] font-bold">{labels.model}</text>
        </g>
        <rect x="268" y="116" width="124" height="96" rx="20" fill={D.toolBg} stroke={D.result} strokeWidth="1.5" />
        <text x="330" y="158" textAnchor="middle" fill="#ffffff" className="text-[15px] font-semibold">{labels.tools}</text>
        <text x="330" y="180" textAnchor="middle" fill={D.resultText} className="font-mono text-[10px]">{D.toolSample}</text>
        <rect x="52" y="270" width="112" height="40" rx="14" fill={D.memoryBg} stroke={D.memory} strokeWidth="1.2" />
        <text x="108" y="295" textAnchor="middle" fill={D.memoryText} className="text-[12px] font-semibold">{labels.memory}</text>
        <rect x="288" y="262" width="96" height="40" rx="14" fill="#ffffff" />
        <text x="336" y="287" textAnchor="middle" fill={D.bg1} className="text-[12px] font-bold">{labels.answer} ✓</text>
      </svg>
    </div>
  );
}
