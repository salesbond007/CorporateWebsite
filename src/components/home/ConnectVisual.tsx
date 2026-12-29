/**
 * トップのファーストビューの図。「人と人、企業と人をつなぐ」を表す。
 * 中心(セールスボンド)から人(丸)と企業(四角)へ線が伸び、外側の人と企業どうしも新しくつながる。
 * 線は読み込み時に引かれ、線の上を小さな点が行き来する。人は顔を描かない。
 * 動きを減らす設定では、線を最初から出して点は止める。
 */

const WINE = "#7A1E35";
const INK = "#1A1A1A";
const C = { x: 300, y: 270 };

type Node = { id: string; kind: "person" | "company"; x: number; y: number; label: string };
const nodes: Node[] = [
  { id: "p1", kind: "person", x: 110, y: 96, label: "PEOPLE" },
  { id: "c1", kind: "company", x: 470, y: 84, label: "COMPANY" },
  { id: "p2", kind: "person", x: 540, y: 300, label: "PEOPLE" },
  { id: "c2", kind: "company", x: 430, y: 478, label: "COMPANY" },
  { id: "p3", kind: "person", x: 150, y: 462, label: "PEOPLE" },
  { id: "c3", kind: "company", x: 62, y: 290, label: "COMPANY" },
];
/** 外側どうしの新しいつながり */
const links: [string, string][] = [
  ["p1", "c1"],
  ["c1", "p2"],
  ["c2", "p3"],
  ["p3", "c3"],
];
const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));

function Person({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r="42" fill="#fff" stroke={INK} strokeOpacity="0.18" strokeWidth="1.5" />
      <circle cy="-11" r="10" fill={WINE} />
      <path d="M-19 21c0-12 8.5-18 19-18s19 6 19 18z" fill={WINE} />
    </g>
  );
}

function Company({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="-40" y="-40" width="80" height="80" fill="#fff" stroke={INK} strokeOpacity="0.18" strokeWidth="1.5" />
      <rect x="-16" y="-20" width="32" height="40" fill="none" stroke={INK} strokeWidth="2" />
      <path d="M-8 -11h5M3 -11h5M-8 -1h5M3 -1h5M-8 9h5M3 9h5" stroke={INK} strokeWidth="2" />
    </g>
  );
}

export function ConnectVisual({ className }: { className?: string }) {
  return (
    <div className={className}>
      <style>{`
        .cv-line { stroke-dasharray: 600; stroke-dashoffset: 600; animation: cv-draw 1.6s cubic-bezier(.2,.7,.2,1) forwards; }
        .cv-node { opacity: 0; animation: cv-pop .7s ease-out forwards; }
        .cv-ring { transform-origin: ${C.x}px ${C.y}px; animation: cv-ring 3.2s ease-out infinite; }
        @keyframes cv-draw { to { stroke-dashoffset: 0; } }
        @keyframes cv-pop { to { opacity: 1; } }
        @keyframes cv-ring { 0% { transform: scale(1); opacity: .5; } 100% { transform: scale(2.1); opacity: 0; } }
        @media (prefers-reduced-motion: reduce) {
          .cv-line { animation: none; stroke-dashoffset: 0; }
          .cv-node { animation: none; opacity: 1; }
          .cv-ring, .cv-dot { display: none; }
        }
      `}</style>
      <svg viewBox="0 0 600 560" className="h-auto w-full" role="img" aria-label="中心から人と企業へ線が伸び、人と企業どうしもつながっていく図">
        {/* 中心から各点への線 */}
        {nodes.map((n, i) => (
          <path
            key={`l-${n.id}`}
            id={`cv-path-${n.id}`}
            d={`M${C.x} ${C.y}L${n.x} ${n.y}`}
            className="cv-line"
            style={{ animationDelay: `${0.4 + i * 0.12}s` }}
            stroke={WINE}
            strokeWidth="2"
            fill="none"
          />
        ))}
        {/* 外側どうしの新しいつながり(点線) */}
        {links.map(([a, b], i) => (
          <path
            key={`k-${a}-${b}`}
            d={`M${byId[a].x} ${byId[a].y}L${byId[b].x} ${byId[b].y}`}
            className="cv-node"
            style={{ animationDelay: `${1.5 + i * 0.2}s` }}
            stroke={INK}
            strokeOpacity="0.35"
            strokeWidth="1.5"
            strokeDasharray="4 7"
            fill="none"
          />
        ))}

        {/* 線の上を行き来する点 */}
        {nodes.map((n, i) => (
          <circle key={`d-${n.id}`} r="4.5" fill={WINE} className="cv-dot">
            <animateMotion dur={`${3.2 + (i % 3) * 0.6}s`} begin={`${1.8 + i * 0.35}s`} repeatCount="indefinite" keyPoints={i % 2 ? "0;1;0" : "1;0;1"} keyTimes="0;0.5;1" calcMode="linear">
              <mpath href={`#cv-path-${n.id}`} />
            </animateMotion>
          </circle>
        ))}

        {/* 人と企業 */}
        {nodes.map((n, i) => (
          <g key={n.id} className="cv-node" style={{ animationDelay: `${0.9 + i * 0.12}s` }}>
            {n.kind === "person" ? <Person x={n.x} y={n.y} /> : <Company x={n.x} y={n.y} />}
            <text
              x={n.x}
              y={n.y + (n.kind === "person" ? 64 : 62)}
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              letterSpacing="3"
              fill={INK}
              fillOpacity="0.45"
            >
              {n.label}
            </text>
          </g>
        ))}

        {/* 中心: セールスボンド */}
        <circle cx={C.x} cy={C.y} r="58" fill="none" stroke={WINE} strokeWidth="1.5" className="cv-ring" />
        <g className="cv-node" style={{ animationDelay: "0.2s" }}>
          <circle cx={C.x} cy={C.y} r="58" fill={WINE} />
          <text x={C.x} y={C.y - 4} textAnchor="middle" fontSize="15" fontWeight="800" letterSpacing="2" fill="#fff">
            SALES
          </text>
          <text x={C.x} y={C.y + 16} textAnchor="middle" fontSize="15" fontWeight="800" letterSpacing="2" fill="#fff">
            BOND
          </text>
        </g>
      </svg>
    </div>
  );
}
