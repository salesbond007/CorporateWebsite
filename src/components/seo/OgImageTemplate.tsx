import { site } from "@/lib/site";

type Props = {
  /** 小さく添えるラベル(英字) */
  eyebrow?: string;
  /** 1行目(黒) */
  title: string;
  /** 2行目の前半(黒) */
  titleLine2?: string;
  /** 2行目の後半(ワインレッド) */
  highlight?: string;
  /** 下の帯に入れる説明 */
  subtitle?: string;
};

const WINE = "#7A1E35";
const INK = "#1A1A1A";
const FONT = "NotoSansJP";

/**
 * `opengraph-image.tsx` から `ImageResponse` で使うSNS共有用画像。
 * 白地にワインレッドの単色。角は四角、グラデーションは使わない。
 * インラインスタイルのみ(Tailwindは使えない)。
 */
export function OgImageTemplate({ eyebrow, title, titleLine2, highlight, subtitle }: Props) {
  const long = (title + (titleLine2 ?? "") + (highlight ?? "")).length > 40;
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        background: "#FFFFFF",
        fontFamily: FONT,
        position: "relative",
      }}
    >
      {/* 左端のワインレッドの縦帯 */}
      <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 18, background: WINE, display: "flex" }} />

      <div style={{ display: "flex", flexDirection: "column", flex: 1, padding: "64px 80px 0 98px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${site.url.replace(/\/$/, "")}/logo-square.png`}
            alt=""
            width={64}
            height={64}
            style={{ display: "block" }}
          />
          <div style={{ fontSize: 30, fontWeight: 700, color: INK, letterSpacing: "0.04em" }}>{site.name}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", marginTop: long ? 48 : 64 }}>
          {eyebrow ? (
            <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 22, fontWeight: 700, color: WINE, letterSpacing: "0.16em", marginBottom: 22 }}>
              <div style={{ width: 48, height: 3, background: WINE, display: "flex" }} />
              {eyebrow}
            </div>
          ) : null}
          <div style={{ display: "flex", fontSize: long ? 50 : 62, fontWeight: 900, color: INK, lineHeight: 1.4, letterSpacing: "0.02em" }}>
            {title}
          </div>
          {titleLine2 || highlight ? (
            <div style={{ display: "flex", fontSize: long ? 50 : 62, fontWeight: 900, color: INK, lineHeight: 1.4, letterSpacing: "0.02em" }}>
              {titleLine2}
              {highlight ? <span style={{ color: WINE }}>{highlight}</span> : null}
            </div>
          ) : null}
        </div>
      </div>

      {/* 下の帯 */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: WINE,
          color: "#FFFFFF",
          padding: "0 80px 0 98px",
          height: 96,
          fontSize: 24,
          fontWeight: 700,
          letterSpacing: "0.04em",
        }}
      >
        <div style={{ display: "flex", maxWidth: 820, overflow: "hidden", whiteSpace: "nowrap" }}>{subtitle ?? ""}</div>
        <div style={{ display: "flex", fontSize: 20, opacity: 0.85 }}>{site.url.replace(/^https?:\/\//, "").replace(/\/$/, "")}</div>
      </div>
    </div>
  );
}

type Segment = { t: string; wine?: boolean };

/**
 * セキュプロLP用のSNS共有画像。セールスボンドの社名・ロゴ・URLは入れず、セキュプロ単独で見せる。
 */
export function LpOgImageTemplate({
  brand = "セキュプロ",
  headingSize = 64,
  audience,
  lines,
  lead,
  band,
  cta,
}: {
  /** 左上のサービス名 */
  brand?: string;
  /** 見出しの文字サイズ */
  headingSize?: number;
  /** 「個人向け」「法人向け」 */
  audience: string;
  /** 見出しの各行。wine: true の部分をワインレッドにする */
  lines: Segment[][];
  lead?: string;
  band: string;
  cta: string;
}) {
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#FFFFFF", fontFamily: FONT, position: "relative" }}>
      <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 18, background: WINE, display: "flex" }} />
      <div style={{ display: "flex", flexDirection: "column", flex: 1, padding: "60px 80px 0 98px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ fontSize: 40, fontWeight: 900, color: INK, letterSpacing: "0.06em" }}>{brand}</div>
          <div style={{ display: "flex", background: WINE, color: "#FFFFFF", fontSize: 20, fontWeight: 700, padding: "6px 14px", letterSpacing: "0.1em" }}>
            {audience}
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", marginTop: 58 }}>
          {lines.map((line, i) => (
            <div key={i} style={{ display: "flex", fontSize: headingSize, fontWeight: 900, color: INK, lineHeight: 1.35, letterSpacing: "0.02em" }}>
              {line.map((seg, j) => (
                <span key={j} style={seg.wine ? { color: WINE } : {}}>
                  {seg.t}
                </span>
              ))}
            </div>
          ))}
          {lead ? (
            <div style={{ display: "flex", marginTop: 22, fontSize: 30, fontWeight: 700, color: "#3A3A3A", letterSpacing: "0.04em" }}>{lead}</div>
          ) : null}
        </div>
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: WINE,
          color: "#FFFFFF",
          padding: "0 64px 0 98px",
          height: 96,
          fontSize: 24,
          fontWeight: 700,
          letterSpacing: "0.04em",
        }}
      >
        <div style={{ display: "flex" }}>{band}</div>
        <div style={{ display: "flex", background: "#FFFFFF", color: WINE, padding: "10px 22px", fontSize: 22, fontWeight: 900 }}>{cta}</div>
      </div>
    </div>
  );
}

/**
 * 画像内の文字だけを含むNoto Sans JPをGoogle Fontsから取得する。
 * 取得できない場合は空配列(既定フォントで描画)。
 */
export async function loadOgFonts(text: string) {
  const weights = [700, 900] as const;
  const fonts = await Promise.all(
    weights.map(async (weight) => {
      try {
        const css = await (
          await fetch(
            `https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@${weight}&text=${encodeURIComponent(text)}`,
          )
        ).text();
        const url = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/)?.[1];
        if (!url) return null;
        const data = await (await fetch(url)).arrayBuffer();
        return { name: FONT, data, weight, style: "normal" as const };
      } catch {
        return null;
      }
    }),
  );
  return fonts.filter((f): f is NonNullable<typeof f> => f !== null);
}

export const OG_SIZE = { width: 1200, height: 630 } as const;
export const OG_CONTENT_TYPE = "image/png" as const;
