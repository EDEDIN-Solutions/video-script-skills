---
name: video-cartoon
description: Builds 3D cartoon videos in code (Remotion + three.js), with no AI video tool - first one world (the people, the places, the light) that every video shares, then vertical videos made in that world with camera shots, talking characters and subtitles. Use when the user wants to make a cartoon, a 3D animated reel or short, a cartoon world, a character, a place or set for their videos, or says "build my world", "make a cartoon about ...", "add a new character", "render the video". Scripts come from /video-script and lines from /video-dialogue.
---

# Video cartoon: one world, then many videos

The people and places are code, so they look the same in every video. The world is made once. Each new video only needs
lines, camera shots and acting.

```
/video-script    the story: hook, beats, ending
/video-dialogue  the lines and simple subtitles
/video-cartoon   the world, the people, the camera, the finished video
```

## What it needs

| Need | For | How it gets there |
| --- | --- | --- |
| Node.js 18 or newer (npm comes with it) | everything | the user's computer; check it first |
| Remotion, React, three.js, TypeScript | building and rendering | `npm install` in `remotion/` (the versions are in its `package.json`) |
| A browser for rendering | stills and videos | Remotion downloads its own once, if it needs one |
| ElevenLabs paid plan and key | made voices (optional) | the user signs up and puts the key in `remotion/.env` themselves |

No separate ffmpeg is needed: use `npx remotion ffmpeg` and `npx remotion ffprobe`. Remotion is free for individuals and
small companies; bigger companies need a licence. Say so once.

Without ElevenLabs, use the user's own recordings, or make a silent video with subtitles and say so. Never read, print or
commit the key.

### Check first, ask, then install

Do this before Step 1, the first time in a project:

1. Check only, change nothing: `node -v`, `npm -v`, and if `remotion/node_modules` exists.
2. If something is missing, **ask the user in one message**: what is missing, what it is for, where it comes from, and the exact
   command you would run. For example: "Node.js is missing. Cartoons cannot be made without it. Can I install it with
   `brew install node`? After that I will run `npm install` in `remotion/` to get Remotion. With its browser that is about 1 GB in this
   project."
3. **Install only after a clear yes**, and only what they agreed to. Then check the version again and go on.
   - macOS: `brew install node` if Homebrew is there. If not, send them to the installer on https://nodejs.org; do not install
     Homebrew just for this.
   - Windows: `winget install OpenJS.NodeJS.LTS`, then open a new terminal.
   - Linux: the system's package manager if it has version 18 or newer, or their version manager (nvm, fnm). `sudo` needs their own password.
   - An old Node.js: ask before you upgrade it, because other projects may use it.
4. **If they say no**, do not install anything. Give them the steps to do it themselves, and offer what works without it: the
   script and the lines.

## Step 1: set up (once per project)

1. If the project has no `remotion/src/kit/`, copy `template/remotion/` from this skill's folder to `remotion/` in the
   project. Never copy over an existing `remotion/` folder; ask first.
2. After their yes (see above), run `npm install` in `remotion/`, then `npm run check`.

## Step 2: build the world (once per page)

Ask at most three questions: who lives here, where it happens, and the mood (day, evening, night). Then change
`remotion/src/world/world.tsx` and keep its shape:

- `CAST`: each person's skin, hair, clothes and size. Give each a clear colour, so they can be told apart when small.
- `PLACES`: each place is a small component made from `kit/Room` parts, with a light (`DAY`, `EVENING`, `NIGHT`).
- `SUBTITLE_COLORS`: one per person.

Look at it before showing it, from `remotion/`:

```
npx remotion still src/episodes/entry.tsx World out/world.png --props='{"place":"<place>"}'
```

Show the user the picture and wait for their OK. Fix faces that are cut off, people inside furniture and empty walls first.

## Step 3: make a video

1. Get the script (`/video-script`), the lines (`/video-dialogue`), and the user's OK on both.
2. Write `remotion/src/episodes/Ep001.tsx` (then `Ep002`, ...) and add it to `src/episodes/index.ts`.
   `template/example-Ep001.tsx` is a finished example: lines with times, one list of camera shots, and people who act on their own lines.
3. Never redefine a person or place inside a video. A new one goes in the world; a new prop that a second video could use goes in `kit/`.
4. Hook text is on screen from frame 1. Change the shot every 2 to 4 seconds. Keep text out of the top 230 px and bottom 480 px.
5. Add the voices and the sound (below), and set the line times to the real voice lengths.
6. Check it: `npm run check`, then one still for every camera shot, and **look at each one**. Nobody is cut off, blocked or inside furniture.
7. Render: `npx remotion render src/episodes/entry.tsx Ep001 out/Ep001.mp4`

## Voices, sound effects and music

1. **Voices.** Ask the user which ElevenLabs voice each person has, and put the voice IDs in `voice/voices.json`. Write the
   lines in `voice/Ep001.json` (`[{ "who", "text" }]`), then run `node scripts/voice.mjs voice/Ep001.json`. It costs the user
   credits, so do it only after they have approved the script. `--only 2` makes one line again.
2. **Times.** `voice/Ep001.times.json` has the real length of each line. Each `to` is `from` plus that length, with a gap of
   about 0.2 s before the next line. Move the camera shots with their lines.
3. **Sound.** Put `<Sound lines={LINES} voices={[...]} effects={[...]} music={...} />` from `kit/Sound` in the video. Effects sit
   on the exact frame of the thing they belong to (a cup lands, a card appears). Music goes down by itself while someone talks.
4. Use only sounds and music the user gives you or has the rights to. Never take them from another video.

## Changes

Change only what the user asked for, check the stills it touches, and render again under a new name (`Ep001-v2.mp4`).

## Never

- Install, upgrade or download a program without a yes from the user.
- Copy a real person's face, or a film's or brand's characters.
- Say a video is ready before looking at the stills.
