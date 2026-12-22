// THE PAGE'S WORLD: who lives in it, where it happens and how it is lit.
// Every video takes its people and places from here, so the page always looks the same.
// "Create World" in the app rewrites this file with you. Keep the shape: CAST, PLACES, SUBTITLE_COLORS.
import type { Look } from "../kit/Character";
import { Counter, Jar, Kettle, Lamp, Plant, Room, Shelf, Window } from "../kit/Room";
import { DAY, type Light } from "../kit/Stage";

export const CAST = {
  maya: { skin: "#c98a5e", hair: "#3a2420", hairStyle: "bun", top: "#e5a83b", bottom: "#4b5f86", shoes: "#f4efe7", apron: "#f3ece0" },
  sam: { skin: "#f0c19c", hair: "#7a4a2b", hairStyle: "curly", top: "#3f8f8a", bottom: "#54453f", shoes: "#d9534a", glasses: "#3a2e2b", size: 1.04 },
} satisfies Record<string, Look>;
export type Who = keyof typeof CAST;

export const SUBTITLE_COLORS: Record<Who, string> = { maya: "#ffd75e", sam: "#8fe3dc" };

// A kitchen. People stand in front of the counter, at about z = 0.2.
const Kitchen: React.FC = () => (
  <group>
    <Room wall="#f4d9b8" side="#efcda6" floor="#c58f63" />
    <Counter at={[0, 0, -1.25]} width={4.4} color="#7fb0a4" />
    <Window at={[-0.15, 1.85, -1.59]} size={[1.35, 1.15]} view="#bfe3f3" />
    <Shelf at={[1.75, 1.75, -1.46]} width={1.25}>
      <Jar at={[-0.42, 0, 0]} color="#d9534a" />
      <Jar at={[-0.2, 0, 0]} color="#e5a83b" tall={0.26} />
      <Jar at={[0.03, 0, 0]} color="#5e9c5a" tall={0.17} />
      <Plant at={[0.4, 0, 0]} size={0.6} />
    </Shelf>
    <Kettle at={[0.75, 0.935, -1.2]} />
    <Jar at={[1.25, 0.935, -1.25]} color="#efe5d3" tall={0.24} />
    <Plant at={[-1.75, 0.935, -1.25]} size={0.95} pot="#f4efe7" />
    <Lamp at={[-1.35, 2.7, -0.7]} />
  </group>
);

export const PLACES = {
  kitchen: { Set: Kitchen, light: DAY },
} satisfies Record<string, { Set: React.FC; light: Light }>;
export type Place = keyof typeof PLACES;
