# Script flow: write the story before the lines

The usual problems with AI-written reel scripts: lines that don't connect, weak sentence
formation, too much tech, and scenes that don't deliver. Each step below fixes one of those.
Do them in order, and show the creator the output of steps 1, 2 and 6. Don't save a script that hasn't passed step 6.

**With `/video-script`:** it does steps 0-2 in more depth (premise, story loop,
comedy game, beat sheet with timings) and scores the whole script at the end. When it's in
use, do its steps first, then start here at step 3. Without it, steps 0-2 below still apply.

## 0. Ask before you write (one message, at most three questions)

Don't guess the things that lead to revisions. If the video file or the creator hasn't
already settled them, ask:

- **The point:** what should the viewer feel or learn at the end? (one line)
- **The hook:** which hook line or idea, and is there an ask (mention/share/comment) in it?
- **The ending:** how should the payoff or twist land?

If they're already in the video file (story, notes, idea), say what you took from it in
one line each instead of asking.

## 1. Tell the story plainly (5-7 sentences)

Write the story in plain spoken English, the way you'd tell a friend over tea. No tech
words, no character catchphrases, no camera notes. Every sentence happens **because of**
the one before it ("so...", "but...", "then because of that..."). If a sentence only
works with "and then...", there's a missing reason. Fix the story here, not in the
dialogue.

## 2. Beat sheet (one line per beat)

| Beat | What happens | What the viewer feels | Why it follows the beat before |
| --- | --- | --- | --- |
| Hook (frame 1) | | | (opens the question) |
| Build-up (to 5-7 s) | | | |
| It gets worse | | | |
| Turn / real fix | | | |
| Payoff / twist | | | |
| Tag / loop | | | |

The main question opened in the hook stays open until the payoff. Every beat adds one new
thing. Nothing in a later beat needs something the viewer never saw or heard.

## 3. Write the lines in Tamil (think in Tamil, not English)

- **Each line is a reply.** It answers, reacts to or pushes back on the line before it, or
  on what just happened on screen. A character speaks because of what they just heard or
  saw, never to explain something to the audience.
- **Each line is a complete spoken sentence.** It says who does what, with the right endings, in the order people
  say it. A short reaction ("What?!") is fine; half a sentence or a list of words isn't.
- **One idea and one emotion per line.** If the mood changes, split it. Under ~12 words.
- **Who says what is clear.** The viewer always knows whose side a character is on. If
  a line could be read as praise or as a complaint, rewrite it until there's only one way to hear it.
- **Bridges, no skipped steps.** Every action is started on screen by whoever does it (an
  AI says it will fix the thing before the fix appears). A request comes after the reaction
  that leads to it. A turn gets its reason first. Wherever a viewer could ask "when did
  that happen?" or "why did they say that?", add a short bridging line.
- **Tech: at most one idea per scene.** Use words the viewer uses at work (PR, bug,
  deploy). If a line explains how something works, change it to what happens to the
  person ("the login page changed and the client never said OK", not "it refactored the
  auth flow").
- **Check `creator-fixes.md` first.** If a wording there fits, use the creator's version.

## 4. Meaning check (catches wrong Tamil)

For every line, write what the Tamil **literally** says in plain English, next to what the
scene needs it to say. If they differ, the Tamil is wrong, even if it looks fine. Typical
traps:

- Words with two meanings: `எல்லா பேரும்` reads as "everyone", not "all the names".
  Say whose names: `எல்லா branch பேரும்`.
- Lines translated from English keep English order and sound stiff. Say it the way the
  character would, then check the meaning again.
- The emotion tag must match the meaning ([pleading] on a line that reads like praise is wrong).

## 5. Subtitles from the final Tamil

Write the SUB only after the Tamil is final, from what the Tamil means. Follow
`subtitles.md` (simple English, the word swaps, max 6 words a part if your captions are short).

## 6. The line table (show this before saving or generating voices)

| # | Who [emotion] | Tamil line | Literally says | Picks up from the line before | SUB |
| --- | --- | --- | --- | --- | --- |

**"Picks up" quotes the words on both sides:** "Did you eat my cake?" → "I ate only half". On a new scene
or a silent action, name what the character just saw. A description ("starts showing it", "explains the plan") is not
a link, because any line can be given one.

**Then a separate pass, two lines at a time.** Rewrite the pair, usually as question and answer, or add a bridging line, when:

- the second line doesn't answer, question or push back on the first
- the two lines could swap places and nothing breaks
- one person makes two statements in a row (a one-person voiceover is fine: each line only has to follow from the last)

Weak: "I kept a cake in the fridge." / "I am hungry today."
Better: "Who ate the cake in my fridge?!" / "Your cake? It had no name on it!"

Then read the whole script top to bottom as one conversation, out loud in your head, as
each character. Ask: would a non-technical relative follow it and laugh? Does the end pay
off what the hook promised? Then run the lint, and only then save.

## 7. When the creator corrects a line

Add it to `creator-fixes.md` (before → after, project, episode, one-line reason) after the
creator OKs the wording. Tell them you added it. The next script starts from it.
