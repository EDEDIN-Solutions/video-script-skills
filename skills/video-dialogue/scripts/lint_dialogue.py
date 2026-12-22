#!/usr/bin/env python3
"""Lint video dialogue written for a TTS voice (ElevenLabs style) and English subtitles.

Reads either format:
  - script:        WHO [emotion]: line   followed by indented  SUB: ... / ON SCREEN: ...
  - voice script:  WHO [emotion]: line   (one line per voice clip)

  python3 lint_dialogue.py <file|-> [--lang ta|other] [--cast DIR] [--max-sub-words N]

--lang          ta (default): add the Tamil / Tanglish checks. other: only checks that work for any language.
--cast DIR      folder with characters.json and emotions.json (see ../examples/voice/).
                Without it, character and emotion names aren't checked.
--max-sub-words split long subtitles into parts of at most N words with " / " (e.g. 6).

Errors break the voice or the script format; warnings are style calls.
Exit code 1 if there are errors. Reads no secrets and makes no network calls.
"""
from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path

LINE = re.compile(r"^\s*(?:\d+[a-z]?[.)]\s*)?([A-Za-z]+)\s*(?:\[([a-z\- ]+)\])?\s*:\s*(.+?)\s*$")
SUB = re.compile(r"^\s+SUB:\s*(.*)$")
ONSCREEN = re.compile(r"^\s+ON SCREEN[^:]*:\s*(.*)$")
SCENE = re.compile(r"^\s*SCENE:", re.I)
# Script notes that are not spoken lines: TRANSITION: ..., BLACKOUT: ..., (stage notes), "Script v2 ..." headers.
DIRECTION = re.compile(r"^\s*(?:TRANSITION|BLACKOUT|CUT|SFX|MUSIC|NOTE|BUILD-UP|HOOK)\b[^:]*:|^\s*\(", re.I)
HEADER = re.compile(r"^(?:Script v\d|The whole story|Tanglish spoken line)", re.I)
SOUND_TAG = re.compile(r"\[[a-z ]+\]")
TAMIL = re.compile(r"[஀-௿]")
INDIC = re.compile(r"[ऀ-෿]")  # Devanagari to Sinhala: Hindi, Bengali, Tamil, Telugu, Kannada, Malayalam...
LATIN_WORD = re.compile(r"[A-Za-z][A-Za-z']*")
PUNCT = ".,!?…:;\"'()“”‘’|"

# Hard English for a subtitle -> the simple word (references/subtitles.md). Whole words, any case.
HARD_WORDS = {
    "explore": "try", "exploring": "trying", "attempt": "try", "attempting": "trying",
    "alert": "tell / send a message", "inform": "tell", "notify": "tell / send a message",
    "verify": "check", "verifying": "checking", "ensure": "make sure",
    "critical": "important / big", "crucial": "important", "risky": "not safe",
    "immediately": "right now", "require": "need", "requires": "needs", "required": "needed",
    "assist": "help", "purchase": "buy", "modify": "change", "modified": "changed",
    "additional": "more", "previous": "last", "approximately": "about",
    "however": "but", "yet": "but / still", "therefore": "so", "eventually": "in the end",
    "perhaps": "maybe", "utilize": "use", "sufficient": "enough", "regarding": "about",
    "obtain": "get", "commence": "start", "terminate": "stop", "numerous": "many",
    "furthermore": "also", "moreover": "also", "nevertheless": "but", "whereas": "but",
    "apparently": "it looks like", "basically": "(drop it)", "literally": "(drop it)",
    "cruelty": "being mean", "proceed": "go on (a catchphrase like 'Shall I proceed?' stays)",
}
CLIPPED = re.compile(r"\b(?:\w+'d|gonna|wanna|gotta|ain't|y'all|kinda|sorta|dunno|lemme)\b", re.I)
# Long words viewers know from work or daily life; other long words get a warning.
LONG_OK = {
    "migration", "migrations", "dashboard", "dashboards", "deployment", "notification",
    "notifications", "production", "everything", "everyone", "something", "somebody",
    "anything", "nothing", "interview", "yesterday", "tomorrow", "screenshot", "customers",
    "customer", "different", "important", "password", "passwords", "business", "computer",
    "developer", "developers", "WhatsApp", "Instagram", "remember",
    "questions", "question", "together", "understand", "beautiful", "afternoon", "breakfast",
}

ALIASES: dict[str, str] = {}  # filled from characters.json "_aliases"

# Common romanised Tamil words. In a voice line these get an English accent.
ROMANISED = set("""
da dei dey dai machi machan mama nanba nanbaa aiyo ayyo aiyyo seri sari aama aamaa
illa illai illaya pannu panna pannunga pannala pannitten panniten pannittiya pannatuma
pannalama pannuven sollu sollunga solla sonna sonnen vaa vaanga vanga po ponga poda
enna ennada yenna ennadhu ennathu naan nee neenga naanga avanga ivanga unga enga ungal
romba rombha konjam ippo appo eppo thaan dhaan than venam vendam venum vendum irukku
iruku irukka irukkaa paaru paathen paathiya paathiya saptiya sapteengala aachu achu
aagala agala aagudhu aaguthu aayiduchu mudinjiduchu mudinjathu theriyala puriyala
nalla semma sema mokka kalaai kalai adhu idhu ithu athu onnum onnu rendu moonu moonnu
naalu anju pathu amma appa anna akka thambi kanna kannu saar enakku unakku namma
nammaloda ennoda unnoda inga anga enga eppadi epdi yen yaaru yaru edhukku ethukku
""".split())
# English words that look like romanised Tamil; never flag these.
ENGLISH_OK = {"enable", "a", "an", "do", "go", "so", "no", "on", "to", "the", "sir", "anna"}
# Romanised case endings on an English word: resume-la, sir-ku, fix-nu ...
ROMAN_SUFFIX = re.compile(
    r"\b[A-Za-z]+-(la|le|lla|ku|kku|nu|nnu|kitta|oda|ode|ai|um|ae|ah|aa|o|a|e)\b", re.I)

# Written-Tamil forms -> spoken form (warning). Whole words.
FORMAL_WORDS = {
    "இருக்கிறது": "இருக்கு", "இருக்கின்றது": "இருக்கு", "இருக்கிறேன்": "இருக்கேன்",
    "வேண்டும்": "வேணும்", "வேண்டாம்": "வேணாம்", "இப்பொழுது": "இப்போ",
    "அப்பொழுது": "அப்போ", "எங்கே": "எங்க", "இங்கே": "இங்க", "அங்கே": "அங்க",
    "நீங்கள்": "நீங்க", "நாங்கள்": "நாங்க", "அவர்கள்": "அவங்க", "இவர்கள்": "இவங்க",
    "உங்கள்": "உங்க", "உங்களுடைய": "உங்க", "என்னுடைய": "என்னோட / என்",
    "தயவுசெய்து": "please", "மன்னிக்கவும்": "sorry", "ஆனால்": "ஆனா / but",
    "மிகவும்": "ரொம்ப / செம", "ஒன்றும்": "ஒண்ணும்", "ஒன்று": "ஒண்ணு",
    "இரண்டு": "ரெண்டு", "மூன்று": "மூணு", "நான்கு": "நாலு", "ஐந்து": "அஞ்சு",
    "ஒன்பது": "ஒம்பது", "பன்னிரண்டு": "பன்னெண்டு", "நாற்பது": "நாப்பது",
    "ஐம்பது": "அம்பது", "பார்த்தேன்": "பாத்தேன்", "பார்": "பாரு",
    "சாப்பிட்டாயா": "சாப்டியா", "எதற்கு": "எதுக்கு", "செய்": "பண்ணு",
    "செய்கிறேன்": "பண்றேன்", "தெரியவில்லை": "தெரியல", "புரியவில்லை": "புரியல",
    "செயலி": "app", "கணினி": "computer / laptop", "மென்பொருள்": "software",
    "வணிகம்": "business", "வணிகத்திற்கு": "business-க்கு", "பிழை": "mistake / error / typo",
    "சரிசெய்": "fix பண்ணு", "உதவ": "help பண்ண", "உதவுவேன்": "help பண்றேன்", "உருவாக்க": "build பண்ண / பண்ண",
}
FORMAL_ENDINGS = [
    ("கிறது", "-க்குது / -ுது (e.g. புரியுது)"), ("கின்றது", "-ுது"),
    ("கிறேன்", "-றேன் (பண்றேன், சொல்றேன்)"), ("கிறாய்", "-ற (என்ன பண்ற?)"),
    ("கிறீர்கள்", "-றீங்க"), ("கிறோம்", "-றோம்"), ("கின்றன", "-ுது"),
    ("வில்லை", "-ல (தெரியல, பண்ணல)"), ("விட்டது", "-ிடுச்சு / -ச்சு"),
    ("விட்டேன்", "-ிட்டேன்"), ("ுடைய", "-ஓட / short form (உங்க, என்)"),
    ("ர்கள்", "-ங்க (அவங்க, நீங்க)"),
]
ELDER_WORDS = ("sir", "அம்மா", "மேடம்", "அண்ணா", "அக்கா")
INFORMAL = ("டா", "டேய்", "டி")


def words(text: str) -> list[str]:
    return [w.strip(PUNCT) for w in text.split() if w.strip(PUNCT)]


def load(cast: Path):
    chars = json.loads((cast / "characters.json").read_text())
    ALIASES.update({k.lower(): v.lower() for k, v in chars.get("_aliases", {}).items()})
    who = {k.lower() for k in chars if not k.startswith("_")}
    emo_file = cast / "emotions.json"
    emo = json.loads(emo_file.read_text()) if emo_file.exists() else {}
    return who, set(emo.get("emotions", {})) or None


def parse(text: str):
    rows, cur, scene = [], None, 0
    for n, raw in enumerate(text.splitlines(), 1):
        if SCENE.match(raw):
            scene += 1
        if (not raw.strip() or raw.lstrip().startswith("#") or SCENE.match(raw)
                or DIRECTION.match(raw) or HEADER.match(raw)):
            continue
        if m := SUB.match(raw):
            if cur:
                cur["sub"] = m.group(1).strip()
            continue
        if m := ONSCREEN.match(raw):
            if cur:
                cur.setdefault("onscreen", []).append(m.group(1).strip())
            continue
        if m := LINE.match(raw):
            cur = {"n": n, "who": m.group(1), "emo": (m.group(2) or "").strip(),
                   "text": m.group(3), "sub": None, "scene": scene}
            rows.append(cur)
        else:
            rows.append({"n": n, "bad": raw})
    return rows


def check(row, known_who, known_emo, max_sub_words, script_mode, lang="ta"):
    ta = lang == "ta"
    err, warn = [], []
    if "bad" in row:
        return [f"can't read this line (expected WHO [emotion]: text): {row['bad'].strip()!r}"], []
    who = ALIASES.get(row["who"].lower(), row["who"].lower())
    if known_who is not None and who not in known_who:
        err.append(f"unknown character {row['who']!r} (known: {', '.join(sorted(known_who))})")
    if known_emo is not None and row["emo"] and row["emo"] not in known_emo:
        err.append(f"unknown emotion [{row['emo']}] (not in emotions.json)")

    text = row["text"]
    spoken = SOUND_TAG.sub(" ", text)
    toks = words(spoken)

    if re.search(r"\d", spoken):
        err.append("digits in a voice line: write numbers as words (Tamil words in Tamil, English words in English)")
    roman = [w for w in LATIN_WORD.findall(spoken)
             if w.lower() in ROMANISED and w.lower() not in ENGLISH_OK] if ta else []
    if roman:
        err.append(f"romanised Tamil {roman}: write these in Tamil script")
    if ta and (m := ROMAN_SUFFIX.search(spoken)):
        err.append(f"romanised case ending {m.group(0)!r}: use a Tamil ending (resume-ல, sir-க்கு, file-அ)")
    if ta and toks and toks[0].lower() == "take":
        err.append("'take' at the start of a line sounds wrong: put it right after a Tamil word")
    if re.search(r"\bbrowser\b", spoken, re.I) and re.search(r"\btabs?\b", spoken, re.I):
        warn.append("'browser' and 'tab' in one line: if your pronunciation list swaps 'tab' for 'browser window', it says browser twice")

    for w in toks if ta else []:
        if w in FORMAL_WORDS:
            warn.append(f"written Tamil {w!r} → spoken {FORMAL_WORDS[w]!r}")
            continue
        if TAMIL.search(w):
            for end, hint in FORMAL_ENDINGS:
                if w.endswith(end) and len(w) > len(end) + 1:
                    warn.append(f"written-Tamil ending in {w!r} → {hint}")
                    break
    if ta and (w := next((t for t in toks if t == "இல்லை"), None)):
        if len(toks) > 1:
            warn.append("'இல்லை' mid-sentence sounds written: use 'இல்ல' (இல்லை is ok as a one-word 'No.')")

    if len(spoken) > 200:
        err.append(f"line is {len(spoken)} characters: ElevenLabs acts lines under ~200 better; split it")
    elif len(toks) > 14:
        warn.append(f"{len(toks)} words: long for one breath; consider splitting")
    if len(SOUND_TAG.findall(text)) > 2:
        warn.append("more than two sound tags in one line")
    if "..." in text and "|" in text:
        warn.append("both '...' and '|': for a cut-off use only '|'")

    informal = [t for t in toks if t in INFORMAL] if ta else []
    if informal and any(e in spoken.lower() for e in ELDER_WORDS):
        warn.append(f"{informal} in a line addressed to an elder (sir / Amma / anna): check the register")
    if "டி" in informal:
        warn.append("'டி' is too intimate for the reels")

    sub = row["sub"]
    if script_mode and not sub:
        err.append("no SUB: line (every spoken line needs an English subtitle)")
    if sub:
        if (TAMIL if ta else INDIC).search(sub):
            err.append("SUB has non-Latin script: subtitles are English (romanise names like Nanba, Machi, yaar)")
        if "—" in sub or "–" in sub:
            warn.append("em/en dash in SUB: use a comma or full stop")
        n_sub = len([p for p in re.split(r"\s+", sub.replace(" / ", " ")) if p])
        longest = max(len(part.split()) for part in sub.split(" / "))
        if max_sub_words and longest > max_sub_words:
            warn.append(f"SUB part of {longest} words: captions show max {max_sub_words}; mark a split with ' / '")
        elif n_sub > 14:
            warn.append(f"SUB is {n_sub} words: shorten it")
    for label, txt in [("SUB", sub)] + [("ON SCREEN", t) for t in map(viewer_text, row.get("onscreen", []))]:
        if txt:
            warn.extend(simple_english(label, txt))
    return err, warn


def monologue(rows) -> dict[int, str]:
    """Rows where one person says a second line in a row in the same scene: often two separate
    statements instead of a conversation. Only rows that ask nothing count."""
    out = {}
    if len({r["who"].lower() for r in rows if "bad" not in r}) < 2:
        return out  # a one-person voiceover
    for i in range(1, len(rows)):
        a, b = rows[i - 1], rows[i]
        if "bad" in a or "bad" in b or a["who"].lower() != b["who"].lower() or a["scene"] != b["scene"]:
            continue
        if "?" in a["text"] or "?" in b["text"]:
            continue
        out[i] = "same speaker twice in a row: join the two lines, or let someone ask or react in between"
    return out


QUOTED = re.compile(r'"([^"]+)"|“([^”]+)”')
COMPONENT = re.compile(r"^[A-Z][a-z]+[A-Z]\w*")  # NotifyCard, ScreenshotCard, ... (build notes)


def viewer_text(onscreen: str) -> str:
    """The part of an ON SCREEN note that viewers read: the quoted text, or the whole note
    when it's plain card text. Build notes like 'NotifyCard ...' without quotes are skipped."""
    quoted = [a or b for a, b in QUOTED.findall(onscreen)]
    if quoted:
        return " / ".join(quoted)
    if COMPONENT.match(onscreen) or re.search(r"\b(card|style|highlight|counter|plate|frame \d)", onscreen, re.I):
        return ""
    return onscreen


def simple_english(label: str, text: str) -> list[str]:
    """Warnings for subtitle / on-screen English that isn't simple (references/subtitles.md)."""
    out = []
    # Claude's catchphrase and quoted on-screen names stay as they are.
    plain = re.sub(r"(?i)shall i proceed\??|^proceed!*$", " ", text)
    toks = [w.strip(PUNCT) for w in LATIN_WORD.findall(plain)]
    hard = sorted({w.lower() for w in toks if w.lower() in HARD_WORDS})
    for w in hard:
        out.append(f"{label}: hard word {w!r} → {HARD_WORDS[w]!r}")
    if m := CLIPPED.search(plain):
        out.append(f"{label}: clipped form {m.group(0)!r}: write it in full (I would, going to)")
    long = sorted({w for w in toks if len(w) >= 11 and w not in LONG_OK and w.lower() not in LONG_OK
                   and w.lower() not in HARD_WORDS and not w.isupper()})
    if long:
        out.append(f"{label}: long word(s) {long}: is there a shorter, everyday word?")
    return out


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("file", help="script or voice-script file, or - for stdin")
    ap.add_argument("--lang", default="ta", choices=["ta", "other"], help="ta adds the Tamil checks (default)")
    ap.add_argument("--cast", help="folder with characters.json (+ optional emotions.json)")
    ap.add_argument("--max-sub-words", type=int, default=0, help="max words per subtitle part (0 = off)")
    a = ap.parse_args()
    known_who = known_emo = None
    if a.cast:
        cast = Path(a.cast)
        if not (cast / "characters.json").exists():
            sys.exit(f"no characters.json in {cast}")
        known_who, known_emo = load(cast)
    text = sys.stdin.read() if a.file == "-" else Path(a.file).read_text()
    rows = parse(text)
    script_mode = bool(re.search(r"^\s+SUB:", text, re.M))
    n_err = n_warn = 0
    alone = monologue(rows) if script_mode else {}
    for i, row in enumerate(rows, 1):
        err, warn = check(row, known_who, known_emo, a.max_sub_words, script_mode, a.lang)
        if i - 1 in alone:
            warn.append(alone[i - 1])
        if not (err or warn):
            continue
        label = row.get("who", "?").upper()
        print(f"row {i} (file line {row['n']}) {label}: {row.get('text', row.get('bad', '')).strip()}")
        for e in err:
            print(f"   ERROR  {e}")
        for w in warn:
            print(f"   warn   {w}")
        n_err += len(err)
        n_warn += len(warn)
    mode = "script (with SUB)" if script_mode else "voice script"
    print(f"\n{len(rows)} lines, {mode}: {n_err} errors, {n_warn} warnings")
    sys.exit(1 if n_err else 0)


if __name__ == "__main__":
    main()
