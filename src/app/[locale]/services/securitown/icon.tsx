import { ImageResponse } from "next/og";

export const runtime = "edge";
export const size = { width: 64, height: 64 };
export const contentType = "image/png";

/** SecuriTown LPのファビコン(ヘッダーと同じ仮のマーク: ワインレッドの正方形に3つの建物) */
export default function Icon() {
  const b = (x: number, y: number, w: number, h: number, c = "#FFFFFF") => (
    <div style={{ position: "absolute", left: x * 1.6, top: y * 1.6, width: w * 1.6, height: h * 1.6, background: c, display: "flex" }} />
  );
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#7A1E35" }}>
        {b(7, 19, 8, 14)}
        {b(16.5, 9, 8, 24)}
        {b(26, 15, 7, 18)}
        {b(19, 13, 3, 3, "#7A1E35")}
        {b(19, 19, 3, 3, "#7A1E35")}
      </div>
    ),
    size,
  );
}
