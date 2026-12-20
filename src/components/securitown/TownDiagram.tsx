/**
 * SecuriTownの図: 人(学生〜第一人者)・セキュリティ企業・日本企業が、真ん中の「街」でつながる。
 * 外側の点線は、日本と世界から集まることを示す。
 */
const WINE = "#7A1E35";

type Node = { x: number; y: number; lines: string[]; sub: string };

const nodes: Node[] = [
  { x: 260, y: 92, lines: ["人"], sub: "学生〜第一人者" },
  { x: 116, y: 340, lines: ["セキュリティ", "企業"], sub: "ベンダー・SIer" },
  { x: 404, y: 340, lines: ["日本企業"], sub: "課題を持つ企業" },
];

const C = { x: 260, y: 258 };

export function TownDiagram({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 520 520"
      role="img"
      aria-labelledby="town-title town-desc"
      className={className}
    >
      <title id="town-title">SecuriTownでつながる人と企業</title>
      <desc id="town-desc">
        学生から第一人者までの人、セキュリティ企業、課題を持つ日本企業が、真ん中のSecuriTownでつながります。日本と世界から参加できます。
      </desc>

      {/* 日本と世界から */}
      <circle cx={C.x} cy={C.y} r="236" fill="none" stroke="#1A1A1A" strokeOpacity="0.25" strokeWidth="1.5" strokeDasharray="4 8" />
      <rect x={C.x - 74} y={C.y + 222} width="148" height="28" fill="#FFFFFF" />
      <text x={C.x} y={C.y + 241} textAnchor="middle" fontSize="13" fontWeight="700" fill="#1A1A1A" fillOpacity="0.6" letterSpacing="2">
        日本と世界から
      </text>

      {/* ノード同士のつながり */}
      <polygon
        points={nodes.map((n) => `${n.x},${n.y}`).join(" ")}
        fill="none"
        stroke="#1A1A1A"
        strokeOpacity="0.18"
        strokeWidth="1.5"
        strokeDasharray="2 6"
      />
      {/* 街とのつながり */}
      {nodes.map((n, i) => (
        <line
          key={n.sub}
          x1={C.x}
          y1={C.y}
          x2={n.x}
          y2={n.y}
          stroke={WINE}
          strokeWidth="3"
          pathLength={1}
          strokeDasharray="1"
          strokeDashoffset="1"
          style={{ transitionDelay: `${500 + i * 200}ms` }}
          className="transition-[stroke-dashoffset] duration-700 ease-expo group-data-[visible=true]/reveal:[stroke-dashoffset:0]"
        />
      ))}

      {/* 真ん中の街 */}
      <g
        style={{ transformBox: "view-box", transformOrigin: `${C.x}px ${C.y}px` }}
        className="scale-50 opacity-0 transition-all duration-700 ease-expo group-data-[visible=true]/reveal:scale-100 group-data-[visible=true]/reveal:opacity-100"
      >
      <circle cx={C.x} cy={C.y} r="84" fill={WINE} />
      <text x={C.x} y={C.y + 2} textAnchor="middle" fontSize="24" fontWeight="900" fill="#FFFFFF">
        SecuriTown
      </text>
      <text x={C.x} y={C.y + 28} textAnchor="middle" fontSize="12" fontWeight="700" fill="#FFFFFF" fillOpacity="0.8" letterSpacing="2">
        人・企業・情報
      </text>
      </g>

      {/* まわりの3者 */}
      {nodes.map((n, ni) => {
        const top = n.y - (n.lines.length - 1) * 10 - 4;
        return (
          <g
            key={n.sub}
            style={{ transformBox: "fill-box", transformOrigin: "center", transitionDelay: `${900 + ni * 200}ms` }}
            className="scale-75 opacity-0 transition-all duration-700 ease-expo group-data-[visible=true]/reveal:scale-100 group-data-[visible=true]/reveal:opacity-100"
          >
            <circle cx={n.x} cy={n.y} r="64" fill="#FFFFFF" stroke={WINE} strokeWidth="3" />
            {n.lines.map((l, i) => (
              <text
                key={l}
                x={n.x}
                y={top + i * 22}
                textAnchor="middle"
                fontSize={n.lines[0].length > 4 ? 16 : 22}
                fontWeight="900"
                fill="#1A1A1A"
              >
                {l}
              </text>
            ))}
            <text x={n.x} y={top + (n.lines.length - 1) * 22 + 24} textAnchor="middle" fontSize="11.5" fontWeight="700" fill={WINE}>
              {n.sub}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
