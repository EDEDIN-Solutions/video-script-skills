// The 3D stage: camera shots, lights and shadows. Put one <Stage> in a video and everything 3D inside it.
import { useThree } from "@react-three/fiber";
import { ThreeCanvas } from "@remotion/three";
import { useLayoutEffect, useRef } from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { type Group, type Mesh, PerspectiveCamera } from "three";
import type { Vec3 } from "./theme";

// One camera shot. It starts at frame `from` and lasts until the next one (a hard cut).
// `to` moves the camera slowly over the shot.
export type Shot = { from: number; pos: Vec3; target: Vec3; fov: number; to?: { pos?: Vec3; target?: Vec3; fov?: number } };

export type Light = { sky: string; key: string; keyPower: number; keyFrom: Vec3; fill: string; fillPower: number };
export const DAY: Light = { sky: "#cfe6f5", key: "#fff1d6", keyPower: 2.3, keyFrom: [2.5, 4.5, 6], fill: "#dfeaff", fillPower: 2.5 };
export const EVENING: Light = { sky: "#e9a77c", key: "#ffc48a", keyPower: 2, keyFrom: [-4, 3.5, 4], fill: "#b9b4e6", fillPower: 1.8 };
export const NIGHT: Light = { sky: "#1c2445", key: "#ffd9a0", keyPower: 1.5, keyFrom: [1.5, 4, 3], fill: "#7f93d8", fillPower: 1.1 };

const mix = (a: Vec3, b: Vec3, t: number): Vec3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];

const Camera: React.FC<{ shots: Shot[] }> = ({ shots }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const { camera } = useThree();
  const i = Math.max(0, shots.findLastIndex((x) => frame >= x.from));
  const shot = shots[i];
  const end = shots[i + 1]?.from ?? durationInFrames;
  const t = interpolate(frame, [shot.from, Math.max(end, shot.from + 1)], [0, 1], { extrapolateRight: "clamp", easing: Easing.inOut(Easing.ease) });
  const cam = camera as PerspectiveCamera;
  cam.position.set(...mix(shot.pos, shot.to?.pos ?? shot.pos, t));
  cam.fov = shot.fov + ((shot.to?.fov ?? shot.fov) - shot.fov) * t;
  cam.lookAt(...mix(shot.target, shot.to?.target ?? shot.target, t));
  cam.updateProjectionMatrix();
  return null;
};

export const Stage: React.FC<{ shots: Shot[]; light?: Light; children: React.ReactNode }> = ({ shots, light = DAY, children }) => {
  const { width, height } = useVideoConfig();
  const scene = useRef<Group>(null);
  // Every part throws and catches shadows, except groups named "flat" (eyes, mouths, glass).
  useLayoutEffect(() => {
    scene.current?.traverse((o) => {
      let flat = false;
      for (let p: typeof o | null = o; p; p = p.parent) flat ||= p.name === "flat";
      if ((o as Mesh).isMesh) o.castShadow = o.receiveShadow = !flat;
    });
  });
  return (
    <ThreeCanvas width={width} height={height} shadows flat style={{ background: light.sky }} camera={{ fov: 35, near: 0.1, far: 60 }}>
      <Camera shots={shots} />
      <hemisphereLight args={[light.fill, "#8a7466", light.fillPower]} />
      <directionalLight
        position={light.keyFrom}
        color={light.key}
        intensity={light.keyPower}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0004}
        shadow-normalBias={0.03}
        shadow-radius={6}
        shadow-camera-left={-5}
        shadow-camera-right={5}
        shadow-camera-top={5}
        shadow-camera-bottom={-5}
      />
      <group ref={scene}>{children}</group>
    </ThreeCanvas>
  );
};
