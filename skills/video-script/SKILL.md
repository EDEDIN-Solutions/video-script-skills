---
name: video-script
description: Write, fix or review the story and structure of a short video (15-90 s Reels, Shorts, TikToks) before any lines are written - the core message, the visual hook made from the idea, the story loop (stakes, big question, head fake, re-hooks), the format's engine (a comedy game for skits, value steps for explainers, proof for demos), a timed beat sheet, the ending and the loop back - then score it with a scorecard before showing it. Works for any format (skit, explainer or tutorial, talking head, news, product demo or ad, short story) and any language. Use it whenever a video script, story, beat sheet, hook, episode idea, premise, twist, punchline or ending is drafted, changed or reviewed - "write the script", "make this funnier", "the story doesn't flow", "why will people watch till the end", "improve this video", "plan the next episode". Lines and voiceover are then written with /video-dialogue. Not for captions or analytics.
---

# Video script: story first, lines second

The lines are only as good as the story under them. Most scripts that come back for
revisions failed before the first line was written: no stakes, no question, a twist the
viewer saw coming, or a middle where nothing new happens. This skill fixes the story and
the structure. `/video-dialogue` then writes the spoken lines on top of it.

```
/video-script    →  core message, format, story loop, engine, beat sheet, ending, scorecard
/video-dialogue  →  the spoken lines / voiceover, meaning check, subtitles, line table, lint
```

## Before writing (read in this order)

1. The project's `CLAUDE.md` or style guide and the docs it points to. **Project rules win over this skill.**
2. The niche file for the project, if there is one: `references/niche/<project>.md`. It has the
   audience, cast or host, places, what works and the checks. Start one from `references/niche/_template.md`;
   `example-comedy-skit.md` and `example-explainer.md` show filled ones. No niche file → work from the project docs.
3. **The creator's own lessons** (from reference videos and past revisions), if the project keeps a
   file of them. They win over this skill's defaults, but not over the project rules.
4. **What the stats taught**, if the project keeps a learnings file ("proven" guides, "dropped" is
   avoided, "testing" only with the creator's OK).
5. The `video-dialogue` skill's `references/creator-fixes.md`, if it's installed (lines the creator corrected).
6. The video's own notes, if there are any (idea, story, script, footage list).

Then read these references when you reach the step that needs them:

| File | Use it for |
| --- | --- |
| `references/formats.md` | Steps 0-3: pick the format and its engine (skit, explainer, talking head, news, demo / ad, story, dubsmash) and the usual length |
| `references/story-loop.md` | Step 2: stakes, big question, head fake, re-hook, the skeleton |
| `references/comedy-craft.md` | Step 3 for comedy: the game of the scene, heighten, rule of three, button, callbacks |
| `references/visual-hook.md` | Step 4: the opening scene, invented from this video's own idea: the action that slowly reveals it, web research for it, the pace and the hook text |
| `references/hook-lines.md` | Steps 4-5: hook shapes (surprise, mistake, secret, result...) for talking-head, explainer and in-scene hooks, and stacking hook layers |
| `references/platform-signals.md` | Steps 1, 4 and 6: what Instagram and Facebook reward (stop, stay, finish, send), the time map, one main feeling, clean original video, the ten checks before posting, a caption for both apps, and what to do after posting |
| `references/retention-fixes.md` | Step 6 and after posting: which part failed (hook, build-up or payoff) from the retention graph, and its three fixes |
| `references/scorecard.md` | Step 6: score the script before showing it |

## The steps

### 0. Ask first (one message, at most three questions)

If the video's notes or the creator haven't settled them, ask: **the point** (what should the
viewer feel, learn or do at the end), **the hook** (the opening picture or action, the problem or promise it slowly reveals, and any ask the
project wants), **the ending** (how the payoff, result or twist lands). Also know the **format** and
the **length**. If they're settled, say what you took in one line each. Never invent the creator's
experiences, numbers or results; leave `{{...}}`.

### 1. Core message in one line

- Story or skit: `[who] has to [goal] before [deadline], but [obstacle]`, then the twist in a second line.
- Explainer, tutorial or demo: `[viewer] wants [result], but [problem]; this shows [the one way]`.
- Talking head or news: `[the claim or news] means [what changes for the viewer]`.

If you can't write it, the idea isn't ready. One situation or one idea per video, never two.
Add two more lines: **the one main feeling** the viewer gets in the first 3 seconds (curiosity,
jealousy, money pain, family pressure, fear, pride... `references/platform-signals.md`, part 4) and
**who they'll send it to** ("my manager", "my friend who still does this by hand").

### 2. Build the story loop (`references/story-loop.md`)

Every format uses it, not only stories. Write the four parts in one line each:

- **Stakes:** who we root for (a character, the host, or the viewer themselves), what they lose, why now.
- **Big question:** the one question the viewer wants answered. It opens when the opening's reveal is complete and stays
  open until the payoff.
- **Head fake:** what the viewer expects (A), and what really happens (B). B must be fair:
  set up earlier, and true. In an explainer it's the common belief vs the real answer.
- **Re-hooks:** where each smaller question opens as the last one closes (about every
  8-10 s), so there is no flat stretch.
- **Skeleton:** hook → lead (carries to about 10 s) → body 1 → open loop → body 2 → open loop →
  body 3 → ask (`story-loop.md`, "The skeleton").

### 3. Find the engine (`references/formats.md`)

Name what keeps this format moving, in one sentence:

- **Skit:** the game, the one funny pattern ("the helper fixes everything except the thing it was asked to").
  Plan how it heightens three times and where it breaks (`comedy-craft.md`).
- **Explainer / tutorial:** the value steps, each one a small payoff, ending on the biggest or most surprising.
- **Demo / ad:** the proof, shown not claimed (before → after, a counter, the real screen).
- **News / talking head:** the stakes for the viewer, then the clue ladder (fact, bigger fact, what it means).
- **Story / short film:** the mystery held back, a storyteller voice, motives that add up.

### 4. Story in plain sentences, then the beat sheet

**The opening scene first** (`references/visual-hook.md`): from this idea and script, invent the action that slowly reveals the scene.
There's no standard opening and no fixed timing. Look on the web for similar openings, imagine a few different ones, pick the one that
only fits this story, then write its hook text. For the line where the problem lands, write five options from `references/hook-lines.md` and pick the strongest. Run the pick through the
hook ladder in the same file (what the viewer thinks at 0-1, 1-3, 3-6 s...); if one of the first three steps fails, change the hook. Tell the
video in 5-7 plain sentences, each happening **because of** the one before ("so...", "but..."), no
jargon, as you'd tell a friend. Then the beat sheet:

| Beat | Time | What happens | Place + shot | Loop part | Engine move | New thing the viewer gets | Sound |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Visual hook | set by the story | the opening action + hook text | | curiosity | | | a sound on frame 1 |
| Reveal | set by the story | the scene uncovers itself, bit by bit | | stakes | | | |
| Problem lands | when the reveal is complete | said and shown clearly | | problem + big question opens | | | the hit |
| It gets worse / next step | | | | re-hook | heighten 1, 2 / value 2 | | |
| Head fake / turn | | | | head fake | heighten 3 / the surprise | | riser before it |
| Payoff | | | | question answered | button / result | | impact |
| Tag / loop / ask | | | | re-hook back to frame 1 | callback | | |

The Sound column says where a sound tells the viewer to look or to wait (a riser before the turn, an
impact on the button). Use the project's own beat names and timings where its docs give them (hook
text, a title card, an end tag). Every row adds one new thing; if a row adds nothing, cut it.
Slow build-up is not a slow start: clue, bigger clue, payoff, and the core fact stays in (only the
order changes).
The opening may be slow, never empty: something always moves, changes or is about to happen. Plan something new on screen about every 2-3 s (a face, the camera, a card, a cut), and
a short pause just before the punch or reveal (`platform-signals.md`, parts 3 and 6).
The Place + shot column says where the beat happens and how it's shot, using the places, sets or
footage the project actually has. A joke or reveal lands on an angle change; a new place gets a short
establishing shot. Flag anything the project doesn't have yet.

### 5. Hand over to `/video-dialogue`

Write the lines with `/video-dialogue` (its `references/script-flow.md` from step 3 on: each line
a reply, literal-meaning check, subtitles last, the line table, lint). Steps 0-2 of `script-flow.md`
are this skill's steps 0-4. Keep the story and beat sheet next to the line table so every
line can be traced to its beat. For a creator who records their own voice, write talking points.

### 6. Score it (`references/scorecard.md`)

Score the whole script with the scorecard. Fix anything under 2 before showing it; show the
creator the scores with one line on each fix. Then show: core message, story loop, engine, beat
sheet, line table, scorecard.

### 7. After the creator's changes

When the creator corrects the story or structure (not just a line) and OKs it, offer to add
the lesson to the project's lessons file (one rule, with date and episode). Write it only after
the OK. Line wording fixes go to `creator-fixes.md` as `/video-dialogue` says.

## Audit mode: improving a script that already exists

When the creator gives a script and asks to improve, audit or check it, don't rewrite from scratch:

1. Find the **weakest part of the hook** (an opening that could fit any video, nothing to discover, problem still unclear after the reveal, no question).
2. Find **vague claims** and name the concrete detail each needs: who, which file, what number,
   what time, what object ("a lot of changes" → "214 files"; "boss is angry" → "the manager, 9 PM, quick call").
3. Find **repeated points**: a line that says again what a line or the screen already said.
4. Find **lines to cut**: nothing new, no laugh, no reason to keep watching.
5. Say **what's missing from the opening** (stakes, the clock, the question).
6. Rewrite only those lines, **keeping the creator's message, jokes and voice**. Everything else stays word for word.
7. Show a change table, then the scorecard:

| # | Original line | Replacement | Why (vague → specific / repeat removed / cut / gives a reason to keep watching / ...) |
| --- | --- | --- | --- |

Spoken-line changes still go through `/video-dialogue` (literal meaning, subtitle, lint).

## Taking from reference videos

Copy the structure, the situation shape or the mechanism; never their clips, audio,
characters, card style or exact lines. Remake it with your cast or host, house style and voice,
plus your own spin. Say which reference a beat came from.

## Never

- A greeting, recap, logo or silent wait before the hook (unless the project has a fixed one-line opener).
- Explaining the topic like a class. Show what happens to the person.
- A twist that needs a fact the viewer never saw.
- A payoff smaller than the hook promised, or a fix or result that doesn't work in real life.
- A generic "like, share, follow". An in-video ask only when the project docs or the creator ask.
