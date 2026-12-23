# Video script skills for Claude Code

Three [Claude Code](https://claude.com/claude-code) skills for making short videos (Instagram Reels,
Facebook Reels, YouTube Shorts, TikTok): first the story, then the lines, then a 3D cartoon. Built and tested while making
real short videos every day, then made general for any creator, format and language.

| Skill | What it does |
| --- | --- |
| **video-script** | Fixes the story before the lines: the core message, a visual hook made from the video's own idea that slowly reveals the scene, the story loop (stakes, big question, head fake, re-hooks), the format's engine, a timed beat sheet, and a 15-row scorecard. Covers skits, explainers and tutorials, talking heads, news, product demos and ads, short stories and dubsmash. Includes what Instagram and Facebook reward (stop, stay, finish, send) and an audit mode for scripts you already have. |
| **video-dialogue** | Writes and fixes the spoken lines (dialogue, voiceover, talking points) so they sound like real people, not a textbook or a translation app. Lines can be made ready for a TTS voice such as ElevenLabs, each with a simple English subtitle. Language packs hold the details: **Tamil / Tanglish** is built in, and a template lets you add Hindi / Hinglish or any other. A lint script checks the mechanics. |
| **video-cartoon** | Builds 3D cartoon videos in code with [Remotion](https://www.remotion.dev) and three.js, no AI video tool. First one world (people, places, light) that every video shares, then vertical videos with camera shots, talking characters, subtitles, ElevenLabs voices, sound effects and music. Comes with a small kit and a finished example. Needs Node.js 18+, and an ElevenLabs plan if you want voices. |

## Install

As a plugin (inside Claude Code):

```
/plugin marketplace add EDEDIN-Solutions/video-script-skills
/plugin install video-script-skills@video-script-skills
```

Or copy the folders by hand:

```
git clone https://github.com/EDEDIN-Solutions/video-script-skills
cp -r video-script-skills/skills/* ~/.claude/skills/        # for all projects
# or: cp -r video-script-skills/skills/* <your project>/.claude/skills/
```

## What you need

- [Claude Code](https://claude.com/claude-code) with a paid Claude plan.
- `video-script` and `video-dialogue`: nothing else. (Python 3.9+ only if you want the lint.)
- `video-cartoon`: **Node.js 18 or newer**. Installing the skill does not install Remotion, React or three.js. The first time you use it,
  the skill checks what is missing, asks you, and installs it only if you say yes (about 1 GB in your project). [Remotion](https://www.remotion.dev/license) is free
  for individuals and small companies; bigger companies need a licence.
- An [ElevenLabs](https://elevenlabs.io) plan, only if you want made voices.

## Use

Just ask: "write a 30 second script about ...", "make this funnier", "why will people watch till the end?",
"make this Tamil sound natural", "fix the dialogue", "write the subtitles". Or call them by name:
`/video-script`, `/video-dialogue`, `/video-cartoon`.

Make them yours:

- **Your niche:** copy `skills/video-script/references/niche/_template.md` to `<your project>.md`
  (`example-comedy-skit.md` and `example-explainer.md` are filled examples).
- **Your cast:** copy `skills/video-dialogue/examples/voice/` and list your characters and emotion tags.
  Run the lint with `--cast path/to/your/voice`.
- **Your language:** copy `skills/video-dialogue/references/languages/_template.md` to `<language>.md`.
- **Your fixes:** every time you correct a line, the skill adds it to
  `skills/video-dialogue/references/creator-fixes.md` (after your OK). The model copies real fixes better
  than rules, so this file is what makes it sound like you over time.
- **Your rules win:** a `CLAUDE.md` in your project overrides anything in these skills.

## The lint

```
python3 skills/video-dialogue/scripts/lint_dialogue.py script.txt --cast skills/video-dialogue/examples/voice --max-sub-words 6
python3 skills/video-dialogue/scripts/lint_dialogue.py script.txt --lang other     # non-Tamil lines
python3 skills/video-dialogue/scripts/test_lint_dialogue.py
```

Python 3.9+, no extra packages, no network calls. (Only `video-cartoon`'s voice script goes online: it sends your lines to ElevenLabs.)

## Notes

- The platform advice in `video-script/references/platform-signals.md` marks what Meta says publicly and what
  is only common practice. Check it against your own stats.
- Credits for the storytelling ideas are in each reference file.
- Works well with the [instagram-agent-skill](https://github.com/Jakeschincariol/instagram-agent-skill) pack
  for captions, hooks and de-AI passes on English text.

## License

MIT
