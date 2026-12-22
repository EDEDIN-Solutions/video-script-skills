// Frame size, fonts and the area that stays clear of the apps' own buttons.
import { loadFont } from "@remotion/google-fonts/Nunito";

export const { fontFamily: FONT } = loadFont("normal", { weights: ["700", "900"], subsets: ["latin"] });

export const W = 1080;
export const H = 1920;
export const FPS = 30;
export const s = (sec: number) => Math.round(sec * FPS);

// Text stays inside this box. It is centred, so nothing sits under the buttons on the right.
export const SAFE = { top: 230, bottom: 1440, side: 130 };

export type Vec3 = [number, number, number];
