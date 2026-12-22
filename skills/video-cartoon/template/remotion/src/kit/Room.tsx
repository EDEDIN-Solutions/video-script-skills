// A room open towards the camera, and simple things to put in it. Sizes are in the same units as the characters.
import type { Vec3 } from "./theme";

const Box: React.FC<{ at: Vec3; size: Vec3; color: string; rough?: number; turn?: number }> = ({ at, size, color, rough = 0.85, turn = 0 }) => (
  <mesh position={at} rotation={[0, turn, 0]}>
    <boxGeometry args={size} />
    <meshStandardMaterial color={color} roughness={rough} />
  </mesh>
);

export const Room: React.FC<{ wall: string; side?: string; floor: string; trim?: string; width?: number; depth?: number; height?: number }> = ({
  wall,
  side = wall,
  floor,
  trim = "#ffffff",
  width = 6.4,
  depth = 5,
  height = 5,
}) => (
  <group>
    <Box at={[0, -0.05, depth / 2 - 1.6]} size={[width, 0.1, depth]} color={floor} />
    <Box at={[0, height / 2, -1.65]} size={[width, height, 0.1]} color={wall} />
    <Box at={[-width / 2, height / 2, depth / 2 - 1.6]} size={[0.1, height, depth]} color={side} />
    <Box at={[width / 2, height / 2, depth / 2 - 1.6]} size={[0.1, height, depth]} color={side} />
    <Box at={[0, 0.07, -1.58]} size={[width, 0.14, 0.04]} color={trim} />
  </group>
);

export const Window: React.FC<{ at: Vec3; size?: [number, number]; view: string; frame?: string }> = ({ at, size = [1.3, 1.2], view, frame = "#ffffff" }) => (
  <group position={at}>
    <group name="flat">
      <mesh>
        <planeGeometry args={size} />
        <meshBasicMaterial color={view} />
      </mesh>
    </group>
    {[-1, 0, 1].map((k) => (
      <Box key={k} at={[(k * size[0]) / 2, 0, 0.03]} size={[k ? 0.09 : 0.045, size[1] + 0.09, 0.07]} color={frame} />
    ))}
    {[-1, 1].map((k) => (
      <Box key={k} at={[0, (k * size[1]) / 2, 0.03]} size={[size[0] + 0.09, 0.09, 0.07]} color={frame} />
    ))}
    <Box at={[0, -size[1] / 2 - 0.07, 0.1]} size={[size[0] + 0.25, 0.06, 0.22]} color={frame} />
  </group>
);

export const Counter: React.FC<{ at: Vec3; width?: number; color: string; top?: string }> = ({ at, width = 2.6, color, top = "#f3ede4" }) => {
  const doors = Math.max(1, Math.round(width / 0.65));
  return (
    <group position={at}>
      <Box at={[0, 0.44, 0]} size={[width, 0.86, 0.6]} color={color} />
      <Box at={[0, 0.9, 0.02]} size={[width + 0.06, 0.07, 0.68]} color={top} rough={0.4} />
      {Array.from({ length: doors }, (_, i) => {
        const w = width / doors;
        const x = -width / 2 + w * (i + 0.5);
        return (
          <group key={i}>
            <Box at={[x, 0.45, 0.31]} size={[w - 0.07, 0.72, 0.025]} color={color} />
            <Box at={[x + w / 2 - 0.12, 0.68, 0.335]} size={[0.025, 0.14, 0.025]} color="#c9a86a" rough={0.35} />
          </group>
        );
      })}
    </group>
  );
};

export const Shelf: React.FC<{ at: Vec3; width?: number; color?: string; children?: React.ReactNode }> = ({ at, width = 1.4, color = "#b98a5a", children }) => (
  <group position={at}>
    <Box at={[0, 0, 0]} size={[width, 0.05, 0.26]} color={color} />
    <group position={[0, 0.025, 0]}>{children}</group>
  </group>
);

export const Jar: React.FC<{ at: Vec3; color: string; tall?: number }> = ({ at, color, tall = 0.2 }) => (
  <group position={at}>
    <mesh position={[0, tall / 2, 0]}>
      <cylinderGeometry args={[0.07, 0.07, tall, 24]} />
      <meshStandardMaterial color={color} roughness={0.35} />
    </mesh>
    <mesh position={[0, tall + 0.02, 0]}>
      <cylinderGeometry args={[0.074, 0.074, 0.045, 24]} />
      <meshStandardMaterial color="#b98a5a" roughness={0.8} />
    </mesh>
  </group>
);

export const Cup: React.FC<{ at?: Vec3; color?: string; drink?: string }> = ({ at = [0, 0, 0], color = "#ffffff", drink = "#9a5a2c" }) => (
  <group position={at}>
    <mesh position={[0, 0.055, 0]}>
      <cylinderGeometry args={[0.062, 0.05, 0.11, 28]} />
      <meshStandardMaterial color={color} roughness={0.3} />
    </mesh>
    <mesh position={[0, 0.111, 0]}>
      <cylinderGeometry args={[0.053, 0.053, 0.004, 28]} />
      <meshStandardMaterial color={drink} roughness={0.2} />
    </mesh>
    <mesh position={[0.075, 0.058, 0]}>
      <torusGeometry args={[0.028, 0.009, 10, 24]} />
      <meshStandardMaterial color={color} roughness={0.3} />
    </mesh>
  </group>
);

export const Kettle: React.FC<{ at: Vec3; color?: string }> = ({ at, color = "#d9534a" }) => (
  <group position={at}>
    <mesh position={[0, 0.13, 0]}>
      <cylinderGeometry args={[0.1, 0.15, 0.26, 32]} />
      <meshStandardMaterial color={color} roughness={0.3} metalness={0.15} />
    </mesh>
    <mesh position={[0, 0.27, 0]}>
      <sphereGeometry args={[0.1, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
      <meshStandardMaterial color="#33302f" roughness={0.5} />
    </mesh>
    <mesh position={[-0.17, 0.18, 0]} rotation={[0, 0, 0.75]}>
      <cylinderGeometry args={[0.022, 0.038, 0.16, 16]} />
      <meshStandardMaterial color={color} roughness={0.3} metalness={0.15} />
    </mesh>
    <mesh position={[0.13, 0.2, 0]}>
      <torusGeometry args={[0.085, 0.018, 12, 28]} />
      <meshStandardMaterial color="#33302f" roughness={0.6} />
    </mesh>
  </group>
);

export const Plant: React.FC<{ at: Vec3; size?: number; pot?: string }> = ({ at, size = 1, pot = "#d98b5f" }) => (
  <group position={at} scale={size}>
    <mesh position={[0, 0.1, 0]}>
      <cylinderGeometry args={[0.11, 0.08, 0.2, 24]} />
      <meshStandardMaterial color={pot} roughness={0.9} />
    </mesh>
    {Array.from({ length: 9 }, (_, i) => {
      const a = (i / 9) * Math.PI * 2;
      const out = i % 2 ? 0.11 : 0.05;
      return (
        <mesh key={i} position={[Math.cos(a) * out, 0.33 + (i % 3) * 0.06, Math.sin(a) * out]} rotation={[Math.sin(a) * 0.6, 0, -Math.cos(a) * 0.6]} scale={[0.42, 1.25, 0.2]}>
          <sphereGeometry args={[0.13, 16, 12]} />
          <meshStandardMaterial color={i % 2 ? "#5e9c5a" : "#4a8450"} roughness={0.8} />
        </mesh>
      );
    })}
  </group>
);

export const Table: React.FC<{ at: Vec3; size?: Vec3; color?: string }> = ({ at, size = [1.4, 0.75, 0.75], color = "#b98a5a" }) => (
  <group position={at}>
    <Box at={[0, size[1], 0]} size={[size[0], 0.06, size[2]]} color={color} rough={0.6} />
    {[-1, 1].flatMap((x) =>
      [-1, 1].map((z) => <Box key={`${x}${z}`} at={[(x * (size[0] - 0.14)) / 2, size[1] / 2, (z * (size[2] - 0.14)) / 2]} size={[0.07, size[1], 0.07]} color={color} />),
    )}
  </group>
);

export const Lamp: React.FC<{ at: Vec3; color?: string; glow?: string }> = ({ at, color = "#f0b64b", glow = "#ffe2a8" }) => (
  <group position={at}>
    <Box at={[0, 0.5, 0]} size={[0.015, 1, 0.015]} color="#4a4340" />
    <mesh>
      <coneGeometry args={[0.24, 0.24, 32, 1, true]} />
      <meshStandardMaterial color={color} roughness={0.6} side={2} />
    </mesh>
    <group name="flat">
      <mesh position={[0, -0.06, 0]}>
        <sphereGeometry args={[0.07, 20, 14]} />
        <meshBasicMaterial color={glow} />
      </mesh>
    </group>
  </group>
);

// Soft puffs rising from a hot drink.
export const Steam: React.FC<{ at: Vec3; frame: number }> = ({ at, frame }) => (
  <group position={at} name="flat">
    {[0, 1, 2].map((i) => {
      const t = ((frame + i * 16) % 48) / 48;
      return (
        <mesh key={i} position={[Math.sin(t * 6 + i) * 0.02, t * 0.26, 0]} scale={0.6 + t}>
          <sphereGeometry args={[0.028, 14, 10]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.42 * (1 - t)} depthWrite={false} />
        </mesh>
      );
    })}
  </group>
);
