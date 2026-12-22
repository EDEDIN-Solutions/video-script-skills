// Sample: why your tea tastes flat. A finished example of how a video is put together:
// lines with their times, one list of camera shots, and people who act on their own lines.
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Character, type Mood } from "../kit/Character";
import { Cup, Steam } from "../kit/Room";
import { type Shot, Stage } from "../kit/Stage";
import { Hook, type Line, lineAt, Subtitles } from "../kit/Text";
import { s } from "../kit/theme";
import { CAST, PLACES, SUBTITLE_COLORS } from "../world/world";

type Spoken = Line & { mood: Mood };
const LINES: Spoken[] = [
  { who: "maya", mood: "confused", text: "Same tea, same cup. Why does it taste flat?", from: s(0.2), to: s(3.4) },
  { who: "sam", mood: "calm", text: "Is that water from last night?", from: s(3.7), to: s(6) },
  { who: "maya", mood: "annoyed", text: "It was already hot once. I saved time.", from: s(6.4), to: s(9.4) },
  { who: "sam", mood: "calm", text: "Boil fresh water. Then taste it.", from: s(9.8), to: s(12.4) },
  { who: "maya", mood: "happy", text: "That is a different tea!", from: s(13.4), to: s(15.6) },
  { who: "maya", mood: "confused", text: "So when did you fill the coffee machine?", from: s(16), to: s(18.8) },
  { who: "sam", mood: "sad", text: "Let us not talk about Monday.", from: s(19.4), to: s(22) },
];
export const EP001_FRAMES = s(23);

const SHOTS: Shot[] = [
  { from: 0, pos: [-0.35, 1.5, 2.9], target: [-0.45, 1.3, 0], fov: 38, to: { pos: [-0.38, 1.46, 2.6] } },
  { from: s(3.6), pos: [0.1, 1.5, 5.2], target: [0.04, 1.12, 0], fov: 40 },
  { from: s(6.3), pos: [0.1, 1.35, 0], target: [0.72, 1.05, -1.2], fov: 46, to: { pos: [0.16, 1.32, -0.1] } },
  { from: s(8), pos: [-0.3, 1.5, 2.7], target: [-0.45, 1.3, 0], fov: 38 },
  { from: s(9.7), pos: [0.65, 1.55, 2.8], target: [0.55, 1.32, 0], fov: 38 },
  { from: s(12.7), pos: [-0.4, 1.5, 2.9], target: [-0.45, 1.28, 0], fov: 38, to: { pos: [-0.42, 1.46, 2.6] } },
  { from: s(15.9), pos: [0, 1.5, 5.2], target: [0.04, 1.12, 0], fov: 40 },
  { from: s(19.3), pos: [0.6, 1.5, 2.7], target: [0.55, 1.32, 0], fov: 36, to: { pos: [0.58, 1.48, 2.3] } },
];

export const Ep001: React.FC = () => {
  const frame = useCurrentFrame();
  const { Set, light } = PLACES.kitchen;
  const now = lineAt(LINES, frame) as Spoken | undefined;
  const mood = (who: string): Mood => (now?.who === who ? now.mood : who === "sam" && frame > s(16.4) ? "surprised" : "calm");
  const fresh = frame > s(12.7);
  return (
    <AbsoluteFill>
      <Stage shots={SHOTS} light={light}>
        <Set />
        <Character
          look={CAST.maya}
          at={[-0.5, 0, 0.1]}
          turn={0.35}
          head={frame < s(3.4) ? -0.2 : 0.35}
          mood={mood("maya")}
          talking={now?.who === "maya"}
          arms="hold"
          held={
            <>
              <Cup />
              {fresh && <Steam at={[0, 0.14, 0]} frame={frame} />}
            </>
          }
        />
        <Character
          look={CAST.sam}
          at={[0.6, 0, 0.1]}
          turn={-0.35}
          head={frame > s(19.3) ? 0.75 : -0.35}
          mood={mood("sam")}
          talking={now?.who === "sam"}
          arms={frame > s(9.7) && frame < s(12.5) ? "point" : frame > s(19.3) ? "shrug" : "down"}
        />
      </Stage>
      <Hook text="Why does your tea taste flat?" until={s(3.4)} />
      <Subtitles lines={LINES} colors={SUBTITLE_COLORS} />
    </AbsoluteFill>
  );
};
