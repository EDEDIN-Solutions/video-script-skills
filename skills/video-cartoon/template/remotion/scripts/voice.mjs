// Makes the voices with ElevenLabs (a paid plan is needed for commercial use).
//   node scripts/voice.mjs voice/Ep001.json          make every line that has no file yet
//   node scripts/voice.mjs voice/Ep001.json --only 2 make line 2 again
// voice/voices.json: { "maya": "<voice id>", "sam": "<voice id>" }
// voice/Ep001.json:  [{ "who": "maya", "text": "..." }, ...]
// The key is read from .env in this folder (ELEVENLABS_API_KEY=...). It is never printed.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const stop = (message) => {
  console.error(message);
  process.exit(1);
};
const [file, flag, only] = process.argv.slice(2);
if (!file) stop("Which lines? Example: node scripts/voice.mjs voice/Ep001.json");
if (flag && (flag !== "--only" || !(Number(only) >= 1))) stop("Use --only with a line number, for example --only 2");

const fromEnvFile = fs.existsSync(".env") ? fs.readFileSync(".env", "utf8").match(/^\s*ELEVENLABS_API_KEY\s*=\s*["']?([^"'\s]+)/m)?.[1] : undefined;
const key = process.env.ELEVENLABS_API_KEY || fromEnvFile;
if (!key) stop("No ELEVENLABS_API_KEY. Put it in .env in this folder yourself; do not paste it in the chat.");

const lines = JSON.parse(fs.readFileSync(file, "utf8"));
const voices = JSON.parse(fs.readFileSync("voice/voices.json", "utf8"));
const missing = [...new Set(lines.map((l) => l.who))].filter((who) => !voices[who]);
if (missing.length) stop(`voice/voices.json has no voice for: ${missing.join(", ")}`);

const name = path.basename(file, ".json");
const folder = path.join("public", "voice", name);
fs.mkdirSync(folder, { recursive: true });
const seconds = (mp3) =>
  Number(execFileSync("npx", ["remotion", "ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", mp3], { encoding: "utf8" }).trim());

const made = [];
for (const [i, line] of lines.entries()) {
  const mp3 = path.join(folder, `${String(i + 1).padStart(2, "0")}-${line.who}.mp3`);
  if (only ? Number(only) === i + 1 : !fs.existsSync(mp3)) {
    const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(voices[line.who])}?output_format=mp3_44100_128`, {
      method: "POST",
      headers: { "xi-api-key": key, "content-type": "application/json" },
      body: JSON.stringify({ text: line.text, model_id: process.env.ELEVENLABS_MODEL || "eleven_v3" }),
    });
    if (!res.ok) stop(`Line ${i + 1} failed: ElevenLabs answered ${res.status}. ${(await res.text()).slice(0, 300)}`);
    fs.writeFileSync(mp3, Buffer.from(await res.arrayBuffer()));
  }
  made.push({ file: path.relative("public", mp3).split(path.sep).join("/"), seconds: seconds(mp3) });
  console.log(`${i + 1}  ${made[i].seconds.toFixed(2)} s  ${line.who}: ${line.text}`);
}
fs.writeFileSync(path.join("voice", `${name}.times.json`), `${JSON.stringify(made, null, 2)}\n`);
console.log(`Saved voice/${name}.times.json. Use these lengths for the line times in the video.`);
