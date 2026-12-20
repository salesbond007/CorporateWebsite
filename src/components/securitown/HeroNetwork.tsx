/**
 * ファーストビューの図: 真ん中のSecuriTownに、人と企業がつながっていく。
 * 線が順に伸び、点が線の上を行き来する(動きを減らす設定の端末では止める)。
 */
const WINE = "#7A1E35";
const C = 260;
const R = 178;

const nodes = [
  { label: "第一人者", deg: -90 },
  { label: "セキュリティのプロ", deg: -30 },
  { label: "セキュリティ企業", deg: 30 },
  { label: "課題を持つ企業", deg: 90 },
  { label: "海外のプロ・企業", deg: 150 },
  { label: "学生", deg: 210 },
].map((n) => {
  const rad = (n.deg * Math.PI) / 180;
  return { ...n, x: C + R * Math.cos(rad), y: C + R * Math.sin(rad), cos: Math.cos(rad), sin: Math.sin(rad) };
});

export function HeroNetwork({ className }: { className?: string }) {
  return (
    <svg viewBox="-80 0 680 520" className={className} aria-hidden="true">
      <style>{`
        .hn-line{stroke-dasharray:1;stroke-dashoffset:1;animation:hn-draw 1.1s cubic-bezier(.16,1,.3,1) forwards}
        .hn-node{opacity:0;transform-box:fill-box;transform-origin:center;animation:hn-pop .7s cubic-bezier(.16,1,.3,1) forwards}
        .hn-ring{transform-origin:260px 260px;animation:hn-spin 80s linear infinite}
        .hn-ring2{transform-origin:260px 260px;animation:hn-spin 120s linear infinite reverse}
        .hn-pulse{transform-origin:260px 260px;animation:hn-pulse 3.2s ease-out infinite}
        @keyframes hn-draw{to{stroke-dashoffset:0}}
        @keyframes hn-pop{from{opacity:0;transform:scale(.4)}to{opacity:1;transform:scale(1)}}
        @keyframes hn-spin{to{transform:rotate(360deg)}}
        @keyframes hn-pulse{0%{opacity:.35;transform:scale(1)}100%{opacity:0;transform:scale(1.9)}}
        @media (prefers-reduced-motion: reduce){
          .hn-line{animation:none;stroke-dashoffset:0}
          .hn-node{animation:none;opacity:1}
          .hn-ring,.hn-ring2,.hn-pulse,.hn-dot{animation:none;display:none}
        }
      `}</style>

      <circle className="hn-ring" cx={C} cy={C} r="236" fill="none" stroke="#1A1A1A" strokeOpacity="0.18" strokeWidth="1.5" strokeDasharray="3 9" />
      <circle className="hn-ring2" cx={C} cy={C} r="120" fill="none" stroke={WINE} strokeOpacity="0.25" strokeWidth="1.5" strokeDasharray="2 6" />

      {/* 隣どうしのつながり */}
      {nodes.map((n, i) => {
        const m = nodes[(i + 1) % nodes.length];
        return (
          <line
            key={`e${i}`}
            className="hn-line"
            pathLength={1}
            x1={n.x}
            y1={n.y}
            x2={m.x}
            y2={m.y}
            stroke="#1A1A1A"
            strokeOpacity="0.15"
            strokeWidth="1.5"
            style={{ animationDelay: `${900 + i * 120}ms` }}
          />
        );
      })}

      {/* 真ん中とのつながり */}
      {nodes.map((n, i) => (
        <g key={n.label}>
          <path
            id={`hn-path-${i}`}
            className="hn-line"
            pathLength={1}
            d={`M${C} ${C} L${n.x} ${n.y}`}
            stroke={WINE}
            strokeWidth="2.5"
            fill="none"
            style={{ animationDelay: `${200 + i * 140}ms` }}
          />
          <circle className="hn-dot" r="4" fill={WINE}>
            <animateMotion dur={`${2.6 + (i % 3) * 0.5}s`} begin={`${1.6 + i * 0.3}s`} repeatCount="indefinite" keyPoints={i % 2 ? "0;1" : "1;0"} keyTimes="0;1" calcMode="linear">
              <mpath href={`#hn-path-${i}`} />
            </animateMotion>
          </circle>
        </g>
      ))}

      {/* まわりの人と企業 */}
      {nodes.map((n, i) => {
        const lx = n.x + n.cos * 30;
        const ly = n.y + n.sin * 30;
        const anchor = Math.abs(n.cos) < 0.2 ? "middle" : n.cos > 0 ? "start" : "end";
        return (
          <g key={`n${i}`} className="hn-node" style={{ animationDelay: `${600 + i * 140}ms` }}>
            <circle cx={n.x} cy={n.y} r="17" fill="#FFFFFF" stroke={WINE} strokeWidth="2.5" />
            <circle cx={n.x} cy={n.y} r="7" fill={WINE} />
            <text
              x={lx}
              y={ly + (Math.abs(n.cos) < 0.2 ? (n.sin < 0 ? -2 : 12) : 5)}
              textAnchor={anchor}
              fontSize="15"
              fontWeight="800"
              fill="#1A1A1A"
            >
              {n.label}
            </text>
          </g>
        );
      })}

      {/* 真ん中の街 */}
      <circle className="hn-pulse" cx={C} cy={C} r="62" fill={WINE} />
      <g className="hn-node" style={{ animationDelay: "0ms" }}>
        <circle cx={C} cy={C} r="62" fill={WINE} />
        <g transform={`translate(${C - 24} ${C - 34}) scale(1.2)`}>
          <rect x="7" y="19" width="8" height="14" fill="#FFFFFF" />
          <rect x="16.5" y="9" width="8" height="24" fill="#FFFFFF" />
          <rect x="26" y="15" width="7" height="18" fill="#FFFFFF" />
          <rect x="19" y="13" width="3" height="3" fill={WINE} />
          <rect x="19" y="19" width="3" height="3" fill={WINE} />
        </g>
        <text x={C} y={C + 32} textAnchor="middle" fontSize="13" fontWeight="900" fill="#FFFFFF" letterSpacing="0.5">
          SecuriTown
        </text>
      </g>
    </svg>
  );
}
