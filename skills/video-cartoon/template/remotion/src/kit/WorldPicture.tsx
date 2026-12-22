// A picture of one place in a world with its whole cast. Create World renders these for you to look at.
import { Character, type Look } from "./Character";
import { type Light, Stage } from "./Stage";

export type World = { CAST: Record<string, Look>; PLACES: Record<string, { Set: React.FC; light: Light }> };

export const WorldPicture: React.FC<{ world: World; place?: string }> = ({ world, place }) => {
  const { Set, light } = world.PLACES[place ?? ""] ?? Object.values(world.PLACES)[0];
  const cast = Object.entries(world.CAST);
  const middle = (cast.length - 1) / 2;
  const gap = Math.min(1.05, 2.3 / Math.max(1, middle * 2));
  return (
    <Stage light={light} shots={[{ from: 0, pos: [0, 1.5, 5.4], target: [0, 1.25, 0], fov: 41 }]}>
      <Set />
      {cast.map(([id, look], i) => (
        <Character key={id} look={look} mood="happy" at={[(i - middle) * gap, 0, 0.3]} turn={(i - middle) * -0.25} />
      ))}
    </Stage>
  );
};
