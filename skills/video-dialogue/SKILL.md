---
name: video-dialogue
description: Write or fix the spoken lines of a short video - character dialogue, voiceover, a talking-head script or talking points - so they sound like real people talking, not a textbook or a translation app. Lines can be made ready for a TTS voice such as ElevenLabs (the right script per language, numbers as words, one take per sentence), each with a simple English subtitle, and a lint script checks them. Works in any language, with a built-in pack for Tamil / Tanglish and a template for adding others (Hindi / Hinglish, Telugu, Malayalam...). Use this whenever a script, voice line, voiceover, dialogue, punchline, hook line or subtitle is written, translated, rewritten or reviewed, even if the user just says "write the lines", "make it more natural", "this sounds odd", "translate this to Tanglish", "fix the dialogue" or "write the subtitles". For the story and structure first, use /video-script.
---

# Video dialogue

Writes the spoken lines for short videos: a cast of characters, a narrator, or the creator's own
talking points. Three things decide whether a line works:

1. **It sounds spoken.** It's how real people of that place and age talk, not the written form of a
   newspaper or a translation app. Written-register lines out of a character's mouth sound like a
   news anchor and kill the joke.
2. **The voice can say it.** A TTS voice reads exactly what's typed. The wrong script gets the wrong
   accent, digits get read in the wrong language, and some words come out wrong. The format rules below
   come from real voice tests.
3. **The subtitle carries the line for everyone else.** Many viewers watch on mute or don't speak
   the language, so the subtitle is the joke, not a word-for-word gloss.

## Before writing

Read the project's own notes first, if there are any. **Project rules win over this skill.**
Look for: a project `CLAUDE.md` or style guide, a cast file (who exists and how each one talks),
an emotion list, a pronunciation list (words the voice tool swaps automatically), and a
"what to avoid" list.

Then read:

- **The language pack** for the language of the lines: `references/languages/<language>.md`
  (built in: `tamil.md`). It has the spoken forms, the mixed-language grammar, register, numbers and
  the language's TTS traps. No pack for the language? Work from general rules below, and offer to start
  one from `references/languages/_template.md` as the creator corrects lines.
- `references/subtitles.md` before writing the subtitle lines.

**Always read these two as well, every time:**

- `references/creator-fixes.md`: every line the creator corrected, before → after. Use their
  wording when it fits, and never repeat a "before". (It starts with general examples; it
  grows with the project's own fixes.)
- `references/script-flow.md`: for a whole script or a scene (not a single hook line), follow its
  steps in order: ask first, tell the story plainly, beat sheet, lines, meaning check, subtitles
  last, and the line table. Show the creator the story, the beats and the line table before saving.
  If `/video-script` already did the story, start at its step 3.

If the video already has lines, start from them. Keep what the creator already approved and
change only what was asked or what fails the checks.

## How to write the lines

**Think in the spoken language first.** Picture the character in the scene and hear the line in their
mouth, then type it. Don't write English and translate it: translated lines keep English word order and
idioms that no one says (Tamil `நான் உங்களுக்கு உதவுவேன்` is a translation; people say `நான் help பண்றேன்`).

**Mixed-language balance** (Tanglish, Hinglish...). Work and tech nouns and English-heavy phrases stay
English (`bug`, `deploy`, `meeting`, `weekend`, `sorry`, `please`). Feelings, family, food, the glue
words and most verbs stay in the language. Don't translate tech into formal native words; it sounds
like a government notice. A full English sentence is fine when it's a catchphrase or the joke itself.

**Each character sounds like themselves.** Use the project's cast notes, not one generic voice. Give each
character a rhythm (short bursts, slow and polite, flat two-word replies), an address word they always
use (`machi`, `yaar`, `dude`, `sir`), and a register to each listener (friends vs elders vs customers).
The language pack's register table says what's polite and what's too intimate.

**Comedy rhythm.** The setup can be longer and the punch is short, with the punch word last. Use
reactions as their own lines ("What?!", "Ten hours?!"). Run a list of three with the third one breaking
the pattern. A callback to the hook at the end is good. One famous film line at most. A joke that only
works as wordplay must still land through the subtitle, or be explained on screen.

**Talking head and voiceover.** One idea per sentence. Say it the way the creator talks, with their
opener and their words. Short sentences that end on the important word. No "so today I want to talk about".

**Keep lines short.** One breath and one emotion. If the mood changes halfway, split the line. Most lines
should be under ~12 words. TTS voices act short lines better, and short captions read at a glance.

**Keep the pace understandable.** Brisk, tight gaps between lines, but each line under about 6-7
syllables a second once the audio is sped up. At 8 a second viewers couldn't follow. If the video is
too long, cut lines; don't speed the voice up more.

**Stay honest.** What a character says about a real tool or product must match what it can do. No
mocking real people or companies. No made-up numbers, clients, reviews or results (leave `{{...}}` and
ask). Never invent the creator's experiences.

## Voice format for TTS (ElevenLabs style, tested)

- `WHO [emotion]: text`. WHO is a key from the cast file, in caps. The emotion must be in the
  emotion list; leave it out for the character's default.
- **Use the script the voice expects for each language** (the language pack says which). Never
  romanise a non-Latin language in a voice line; it gets an English accent.
- **Numbers as words, no digits,** in the language they're spoken in. Times and years too, the way
  people say them. The subtitle uses digits.
- `CAPS` = emphasis, `...` = pause or trailing off, and `!` / `?` shape the delivery. No SSML tags.
  One or two sound tags at most (`[laughs]`, `[sighs]`, `[gulps]`).
- **One sentence = one take.** No `...` or extra comma inside a sentence the voice should say in one
  breath (`Sorry brain!`, not `Sorry, brain!`); the subtitle keeps normal punctuation.
- `|` marks where a speaker gets cut off (write the whole sentence and cut the audio there). Don't fake
  an interruption with `...`.
- Names and acronyms: test them. A name said bare at the start of a line can be misread ("It's called
  Snapcart" reads better than "Snapcart..." at the start); write acronyms out if the voice garbles them.
- Write `Dude.` with a full stop, not `Dude...` (some voices then say it twice).
- Tag the emotion the line **lands on**, not the one it starts with.

## Output

Give the creator the dialogue grouped by scene:

```
SCENE: S1
GUY [panic]: Resume-ல ஒரு typo. Fix பண்ணு.
  SUB: There's one typo in my resume. Fix it.
  ON SCREEN: Never ask for "one small fix" 1 hour before an interview.
FRIEND: Done, dude.
  SUB: Done, dude.
```

Then:

1. **Romanised reading line** under the block, only if the creator asks for it or is reviewing on a
   phone (`Resume-la oru typo. Fix pannu.`). It's for reading, never for the voice script.
2. **Voice script:** the same lines without `SUB:` / `ON SCREEN:`, one line per clip, in the same
   order, so row N = clip N.
3. **Run the lint** (below) and fix every error before showing the lines. Mention warnings you kept
   on purpose and say why.
4. **The line table** from `references/script-flow.md` step 6 (the line, what it literally says, why it
   follows the line before, SUB) for any script or scene. Fix every weak row first.
5. **Short notes:** any line where you picked between two wordings (give the other one), words you
   suspect the voice may say wrong (suggest a one-line test), and anything left as `{{...}}`.

When the creator corrects a line and OKs the new wording, add it to `references/creator-fixes.md`
(step 7 of `script-flow.md`) and tell them. A fix that's a rule of the language goes into its pack too.

Write into the project's files only when the creator asks or agrees.

## The creator's own voice (no TTS)

When the creator records the voiceover themselves:

- No voice format, no `WHO [emotion]:` lines and no cast. It's one voice, theirs.
- Write it the way they'd read it: for a non-Latin language, usually in Latin letters the way they
  say it (the language pack says how), with spoken forms.
- **Talking points, not a stiff script.** Short lines they can say in their own words. Keep their
  opener and their words, and never invent their experiences, numbers or results. Leave `{{...}}` and ask.
- Subtitles and on-screen text still follow `references/subtitles.md`.
- Don't run the lint on these lines. Read them back as the creator instead.

## The lint

```
python3 scripts/lint_dialogue.py <file> --cast examples/voice --max-sub-words 6           # Tamil checks on (default)
python3 scripts/lint_dialogue.py - --lang other --cast path/to/your/voice < draft.txt     # any other language
```

Paths are relative to this skill's folder. `--cast` is a folder with `characters.json` (+ optional
`emotions.json`), in the format of `examples/voice/`. Without it, names and emotions aren't checked.
`--lang ta` (the default) adds the Tamil checks; `--lang other` keeps only the checks that work for any language.

It reads either format: the script (with `SUB:` lines) or a plain voice script.

- **Errors** (any language): unknown WHO or emotion, digits in a voice line, a missing SUB in script
  format, a line over ~200 characters. **Tamil adds:** romanised Tamil, romanised case endings, `take` at the start.
- **Warnings** (any language): long lines, long subtitles, too many sound tags, both `...` and `|`, and
  hard English in a SUB or ON SCREEN (the swap table in `references/subtitles.md`, clipped forms like
  "I'd" or "gonna", long uncommon words). **Tamil adds:** written-Tamil forms with their spoken form, `டா`
  aimed at an elder.

It reads numbered script lines (`7. GUY [shock]: ...`) and skips `TRANSITION:`, `BLACKOUT:` and
`(stage notes)`, so lint the script exactly as it's saved. Warnings are judgement calls. Fix them or say
why they stay.

The lint catches mechanics, not naturalness. After it passes, read every line once more as the
character, out loud in your head: would this person really say it like that, to that person, in that
moment? If not, rewrite it. Then read the English subtitles once more for anything that sounds machine-written
(plain words, contractions, no em dashes).
