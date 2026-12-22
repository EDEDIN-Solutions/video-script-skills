// One simple cartoon person. How they look comes from the page's world (src/world/world.tsx);
// what they do comes from the video. Feet on y = 0, about 1.75 units tall, facing +z.
import { interpolate, useCurrentFrame } from "remotion";
import type { Vec3 } from "./theme";

export type Look = {
  skin: string;
  hair: string;
  hairStyle: "short" | "bun" | "long" | "curly" | "bald";
  top: string;
  bottom: string;
  shoes: string;
  glasses?: string;
  apron?: string;
  size?: number; // 1 = normal
};
export type Mood = "calm" | "happy" | "confused" | "surprised" | "sad" | "annoyed";
export type Arms = "down" | "hold" | "point" | "shrug" | "wave" | "think";

const MOODS: Record<Mood, { brow: number; lift: number; eye: number; smile: number }> = {
  calm: { brow: 0, lift: 0, eye: 1, smile: 0.35 },
  happy: { brow: 0, lift: 0.02, eye: 0.85, smile: 1 },
  confused: { brow: 0.28, lift: 0.015, eye: 1, smile: -0.35 },
  surprised: { brow: 0, lift: 0.05, eye: 1.25, smile: 0 },
  sad: { brow: 0.35, lift: 0, eye: 0.9, smile: -0.9 },
  annoyed: { brow: -0.35, lift: -0.015, eye: 0.75, smile: -0.5 },
};
// [shoulder forward, shoulder out, elbow bend] for the left and the right arm
const ARMS: Record<Arms, [Vec3, Vec3]> = {
  down: [[0.05, 0.13, 0.15], [0.05, 0.13, 0.15]],
  hold: [[0.05, 0.13, 0.15], [0.75, 0.05, 1.25]],
  point: [[0.05, 0.13, 0.15], [1.35, 0.1, 0.1]],
  shrug: [[0.45, 0.5, 1.35], [0.45, 0.5, 1.35]],
  wave: [[0.05, 0.13, 0.15], [0.3, 2.3, 0.6]],
  think: [[0.5, -0.15, 1.5], [0.95, -0.2, 1.95]],
};

const Arm: React.FC<{ side: 1 | -1; pose: Vec3; look: Look; held?: React.ReactNode }> = ({ side, pose, look, held }) => (
  <group position={[side * 0.245, 1.0, 0]} rotation={[-pose[0], 0, side * pose[1]]}>
    <mesh position={[0, -0.12, 0]}>
      <capsuleGeometry args={[0.068, 0.17, 8, 16]} />
      <meshStandardMaterial color={look.top} roughness={0.85} />
    </mesh>
    <group position={[0, -0.25, 0]} rotation={[-pose[2], 0, 0]}>
      <mesh position={[0, -0.1, 0]}>
        <capsuleGeometry args={[0.054, 0.17, 8, 16]} />
        <meshStandardMaterial color={look.skin} roughness={0.7} />
      </mesh>
      <mesh position={[0, -0.25, 0]}>
        <sphereGeometry args={[0.072, 20, 16]} />
        <meshStandardMaterial color={look.skin} roughness={0.7} />
      </mesh>
      {/* What the hand holds stays upright while the arm bends. */}
      {held && (
        <group position={[0, -0.27, 0.05]} rotation={[pose[0] + pose[2], 0, 0]}>
          {held}
        </group>
      )}
    </group>
  </group>
);

const Hair: React.FC<{ look: Look }> = ({ look }) => {
  if (look.hairStyle === "bald") return null;
  const mat = <meshStandardMaterial color={look.hair} roughness={0.9} />;
  return (
    <group>
      <mesh position={[0, 0.05, -0.04]} rotation={[-0.45, 0, 0]}>
        <sphereGeometry args={[0.3, 32, 24, 0, Math.PI * 2, 0, Math.PI * 0.54]} />
        {mat}
      </mesh>
      {look.hairStyle === "bun" && (
        <mesh position={[0, 0.33, -0.13]}>
          <sphereGeometry args={[0.125, 24, 18]} />
          {mat}
        </mesh>
      )}
      {look.hairStyle === "long" && (
        <mesh position={[0, -0.12, -0.15]} scale={[1.05, 1.25, 0.6]}>
          <sphereGeometry args={[0.27, 28, 20]} />
          {mat}
        </mesh>
      )}
      {look.hairStyle === "curly" &&
        Array.from({ length: 13 }, (_, i) => {
          const a = (i / 13) * Math.PI * 2;
          return (
            <mesh key={i} position={[Math.cos(a) * 0.2, 0.22 + (i % 3) * 0.035, Math.sin(a) * 0.19 - 0.05]}>
              <sphereGeometry args={[0.105, 16, 12]} />
              {mat}
            </mesh>
          );
        })}
    </group>
  );
};

export const Character: React.FC<{
  look: Look;
  at: Vec3;
  turn?: number; // which way the body faces, in radians (0 = to the camera, + = to screen right)
  head?: number; // extra turn of the head, to look at someone
  mood?: Mood;
  arms?: Arms;
  talking?: boolean;
  walking?: boolean;
  held?: React.ReactNode; // in the right hand, with arms="hold"
}> = ({ look, at, turn = 0, head = 0, mood = "calm", arms = "down", talking = false, walking = false, held }) => {
  const frame = useCurrentFrame();
  const m = MOODS[mood];
  const seed = at[0] * 17 + look.top.length + parseInt(look.top.slice(1, 3), 16);
  const blink = (frame + Math.round(seed * 3)) % 104 < 4 ? 0.08 : 1;
  const breathe = Math.sin(frame / 17 + seed) * 0.006;
  const nod = talking ? Math.sin(frame / 4.2) * 0.035 : Math.sin(frame / 26 + seed) * 0.012;
  const open = talking ? 0.25 + 0.75 * Math.abs(Math.sin(frame * 0.62) * Math.cos(frame * 0.23)) : 0;
  const step = walking ? Math.sin(frame / 3.4) * 0.5 : 0;
  const [left, right] = ARMS[arms];
  const wave = arms === "wave" ? Math.sin(frame / 3) * 0.22 : 0;
  const gesture = talking && arms === "down" ? 0.35 + Math.sin(frame / 9) * 0.18 : 0;
  return (
    <group position={at} rotation={[0, turn, 0]} scale={look.size ?? 1}>
      {([1, -1] as const).map((side) => (
        <group key={side} position={[side * 0.105, 0.52, 0]} rotation={[step * side, 0, 0]}>
          <mesh position={[0, -0.2, 0]}>
            <capsuleGeometry args={[0.085, 0.3, 8, 16]} />
            <meshStandardMaterial color={look.bottom} roughness={0.9} />
          </mesh>
          <mesh position={[0, -0.465, 0.045]} scale={[1, 0.62, 1.55]}>
            <sphereGeometry args={[0.092, 20, 14]} />
            <meshStandardMaterial color={look.shoes} roughness={0.7} />
          </mesh>
        </group>
      ))}
      <group position={[0, breathe, 0]}>
        <mesh position={[0, 0.79, 0]} scale={[1, 1, 0.8]}>
          <capsuleGeometry args={[0.215, 0.27, 12, 28]} />
          <meshStandardMaterial color={look.top} roughness={0.85} />
        </mesh>
        {look.apron && (
          <mesh position={[0, 0.71, 0.034]} scale={[0.9, 1, 0.83]}>
            <capsuleGeometry args={[0.218, 0.2, 32, 48]} />
            <meshStandardMaterial color={look.apron} roughness={0.95} />
          </mesh>
        )}
        <Arm side={-1} pose={[left[0] + gesture, left[1], left[2] + gesture]} look={look} />
        <Arm side={1} pose={[right[0], right[1] + wave, right[2]]} look={look} held={held} />
        <group position={[0, 1.4, 0]} rotation={[nod, head, mood === "confused" ? 0.09 : 0]}>
          <mesh position={[0, -0.24, 0]}>
            <cylinderGeometry args={[0.075, 0.085, 0.14, 20]} />
            <meshStandardMaterial color={look.skin} roughness={0.7} />
          </mesh>
          <mesh scale={[1, 1.03, 0.95]}>
            <sphereGeometry args={[0.285, 40, 32]} />
            <meshStandardMaterial color={look.skin} roughness={0.65} />
          </mesh>
          {([1, -1] as const).map((side) => (
            <mesh key={side} position={[side * 0.28, -0.02, 0]}>
              <sphereGeometry args={[0.055, 16, 12]} />
              <meshStandardMaterial color={look.skin} roughness={0.7} />
            </mesh>
          ))}
          <mesh position={[0, -0.035, 0.28]}>
            <sphereGeometry args={[0.032, 16, 12]} />
            <meshStandardMaterial color={look.skin} roughness={0.6} />
          </mesh>
          <Hair look={look} />
          <group name="flat">
            {([1, -1] as const).map((side) => (
              <group key={side} position={[side * 0.1, 0.03, 0.247]} rotation={[0, side * 0.33, 0]}>
                <mesh scale={[1, 1.25 * m.eye * blink, 0.4]}>
                  <sphereGeometry args={[0.04, 20, 16]} />
                  <meshStandardMaterial color="#2a2020" roughness={0.25} />
                </mesh>
                {blink === 1 && (
                  <mesh position={[0.013, 0.02, 0.016]}>
                    <sphereGeometry args={[0.009, 10, 8]} />
                    <meshBasicMaterial color="#ffffff" />
                  </mesh>
                )}
                <mesh position={[0, 0.09 + m.lift, 0.004]} rotation={[0, 0, Math.PI / 2 + side * -m.brow]}>
                  <capsuleGeometry args={[0.011, 0.062, 6, 10]} />
                  <meshStandardMaterial color={look.hair} roughness={0.9} />
                </mesh>
              </group>
            ))}
            {look.glasses &&
              ([1, -1] as const).map((side) => (
                <mesh key={side} position={[side * 0.103, 0.03, 0.272]} rotation={[0, side * 0.3, 0]}>
                  <torusGeometry args={[0.068, 0.009, 10, 32]} />
                  <meshStandardMaterial color={look.glasses} roughness={0.4} />
                </mesh>
              ))}
            <Mouth smile={m.smile} open={mood === "surprised" ? Math.max(open, 0.7) : open} />
          </group>
        </group>
      </group>
    </group>
  );
};

const Mouth: React.FC<{ smile: number; open: number }> = ({ smile, open }) => {
  if (open > 0.05)
    return (
      <mesh position={[0, -0.125, 0.25]} scale={[1.15 - open * 0.2, open, 0.35]}>
        <sphereGeometry args={[0.045, 20, 16]} />
        <meshStandardMaterial color="#6d2230" roughness={0.6} />
      </mesh>
    );
  // A small arc: up for a smile, down for a frown, nearly flat when calm.
  const bend = interpolate(Math.abs(smile), [0, 1], [0.35, 2.3]);
  const r = 0.115 / bend;
  return (
    <group position={[0, -0.125 + (smile >= 0 ? r : -r), 0.258]} rotation={[0, 0, (smile >= 0 ? -Math.PI / 2 : Math.PI / 2) - bend / 2]}>
      <mesh>
        <torusGeometry args={[r, 0.0095, 10, 28, bend]} />
        <meshStandardMaterial color="#6d2230" roughness={0.6} />
      </mesh>
    </group>
  );
};
