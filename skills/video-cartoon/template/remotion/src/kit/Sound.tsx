// Everything you hear: the voices, sound effects on their own frame, and music that goes down while someone talks.
// Files go in public/. Use only sounds and music you have the rights to.
import { Audio } from "@remotion/media";
import { interpolate, Sequence, staticFile, useVideoConfig } from "remotion";
import type { Line } from "./Text";

export type Effect = { at: number; file: string; volume?: number };

export const Sound: React.FC<{
  lines: Line[];
  voices?: string[]; // one file for each line, in the same order
  effects?: Effect[];
  music?: { file: string; volume?: number; under?: number }; // volume when nobody talks, and under a voice
}> = ({ lines, voices = [], effects = [], music }) => {
  const { durationInFrames } = useVideoConfig();
  const loud = music?.volume ?? 0.3;
  const low = music?.under ?? 0.1;
  const musicAt = (frame: number) => {
    const talk = Math.max(0, ...lines.map((l) => interpolate(frame, [l.from - 8, l.from, l.to, l.to + 8], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })));
    const end = interpolate(frame, [durationInFrames - 20, durationInFrames], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    return (loud + (low - loud) * talk) * end;
  };
  return (
    <>
      {voices.map((file, i) => (
        <Sequence key={file} from={lines[i].from} layout="none">
          <Audio src={staticFile(file)} />
        </Sequence>
      ))}
      {effects.map((e) => (
        <Sequence key={`${e.file}-${e.at}`} from={e.at} layout="none">
          <Audio src={staticFile(e.file)} volume={e.volume ?? 0.4} />
        </Sequence>
      ))}
      {music && <Audio src={staticFile(music.file)} volume={musicAt} loop />}
    </>
  );
};
