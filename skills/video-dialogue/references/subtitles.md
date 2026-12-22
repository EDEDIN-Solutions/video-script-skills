# English subtitles (the SUB lines)

Burn in an English subtitle for every spoken line, whatever language is spoken. Many viewers
watch with the sound off, and viewers who don't speak the language get the whole joke from it,
so it's written, not glossed. (For subtitles in another language, keep the same rules: simple words,
one sentence, meaning over word order.)

- **Simple English, always.** Many viewers read English as a second language
  and only see each caption for a second. Use common, short words and plain sentences a school student
  knows; say it the way you'd explain it to a friend. No idioms, slang or clipped phrases ("job's safe!",
  "Done... with us?", "Why'd it stop?", "remembered humans exist now?"), no fancy words ("cruelty",
  "critical", "risky", "verify"). Work tech words stay (PR, bug, review, deploy, file), and so do the
  characters' catchphrases ("Shall I proceed?"). Before / after:
  "It touched critical rules." → "It changed some important rules."; "They packed boxes at 6, yet I'm
  the one still stuck." → "They packed at 6. But I'm the one stuck here."; "Machi, job's safe!
  Unpack!" → "Machi, our job is safe! Open the box!"
- **Write the SUB last, from the final spoken line.** Never write English first and translate it into the
  spoken language. First the spoken line is final, then you write its plain meaning, and then the SUB from that meaning.
- **Simple-word swaps** (the lint warns on the left column; catchphrases like "Shall I proceed?" stay):

  | Hard | Simple |
  | --- | --- |
  | explore, attempt | try |
  | alert (a person), inform, notify | tell, send a message |
  | verify, ensure | check, make sure |
  | critical, crucial | important, big |
  | risky | not safe |
  | immediately | right now |
  | require, requires | need, needs |
  | assist | help |
  | purchase | buy |
  | modify | change |
  | additional | more |
  | previous | last |
  | approximately | about |
  | however, yet (= but) | but |
  | therefore | so |
  | eventually | in the end |
  | perhaps | maybe |
  | utilize | use |
  | sufficient | enough |
  | I'd, why'd, gonna, wanna, gotta | I would, why did, going to, want to, have to |

- **Full sentences, not clipped ones.** "Any error, I'll alert your phone." → "If there's an error,
  I'll send a message to your phone." Sarcasm like "Sure, you're fresh..." gets missed; say "Yes, you're fresh...".
- **Meaning and tone, not word order.** Tamil `நண்பா... which typo-னு நான் கேட்டிருப்பேன்.` →
  "Nanba, I would have asked which typo." Keep the punch word last, as in the spoken line.
- **Keep the flavour words romanised:** address words and food or culture words are part of the
  characters (Tamil: Nanba, Machi, Amma, Kanna, idli; Hindi: yaar, bhai, beta; any: sir, dude). Don't turn
  Nanba or yaar into "friend".
- **Digits and symbols:** "12 tasks", "3 AM", "10:58", "₹1,500", "500 error", "2019".
- **English parts of the line stay exactly as spoken**, so the viewer hears and reads the
  same words ("Done, dude.", "You're absolutely right!").
- **Short.** One sentence. A good house style shows captions of at most 6 words on up
  to two lines, so if a SUB runs past ~6 words, mark where it should split with ` / `
  ("Machi, breathe. / Restore last night's backup."). Use the
  lint's `--max-sub-words 6` to check it. Talking-head or explainer videos can run a little longer.
- **Wordplay:** if the joke is a pun in the spoken language, the SUB has to land the same laugh in
  English, or an ON SCREEN card explains it. Never leave a line that only native speakers get.
- **Shouts in caps** when the voice line is caps ("MACHI, NO!").
- **Cut-off lines** end with "..." in the subtitle even though the voice line has `|`.
- **Pronunciation swaps don't change the subtitle.** The voice says "browser window" or
  "log files", but the SUB still says "tabs" or "logs".
- Plain words, contractions, no em dashes. Read the final SUB lines once more for anything that sounds machine-written.
