// Words on screen: the hook at the start, and one subtitle at a time.
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT, SAFE } from "./theme";

export type Line = { who: string; text: string; from: number; to: number };

export const lineAt = (lines: Line[], frame: number) => lines.find((l) => frame >= l.from && frame < l.to);

export const Subtitles: React.FC<{ lines: Line[]; colors: Record<string, string> }> = ({ lines, colors }) => {
  const frame = useCurrentFrame();
  const line = lineAt(lines, frame);
  if (!line) return null;
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 1920 - SAFE.bottom }}>
      <div
        style={{
          fontFamily: FONT,
          fontWeight: 900,
          fontSize: 62,
          lineHeight: 1.16,
          textAlign: "center",
          textWrap: "balance",
          maxWidth: 1080 - SAFE.side * 2,
          color: colors[line.who] ?? "#ffffff",
          WebkitTextStroke: "12px #221a18",
          paintOrder: "stroke fill",
        }}
      >
        {line.text}
      </div>
    </AbsoluteFill>
  );
};

export const Hook: React.FC<{ text: string; until: number; color?: string }> = ({ text, until, color = "#ffd75e" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame >= until) return null;
  // Full size on the first frame, so it reads at once; then a small settle and a quick exit.
  const settle = interpolate(spring({ frame, fps, config: { damping: 14 } }), [0, 1], [1.06, 1]);
  const out = interpolate(frame, [until - 6, until], [1, 0], { extrapolateLeft: "clamp" });
  return (
    <AbsoluteFill style={{ alignItems: "center", paddingTop: SAFE.top + 30 }}>
      <div
        style={{
          fontFamily: FONT,
          fontWeight: 900,
          fontSize: 92,
          lineHeight: 1.04,
          textAlign: "center",
          textWrap: "balance",
          maxWidth: 1080 - SAFE.side * 2,
          color,
          WebkitTextStroke: "16px #221a18",
          paintOrder: "stroke fill",
          scale: String(settle),
          opacity: out,
        }}
      >
        {text}
      </div>
    </AbsoluteFill>
  );
};
