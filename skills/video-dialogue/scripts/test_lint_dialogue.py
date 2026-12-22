#!/usr/bin/env python3
"""Tests for lint_dialogue.py.  python3 skills/video-dialogue/scripts/test_lint_dialogue.py"""
from __future__ import annotations

import subprocess
import sys
import unittest
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import lint_dialogue as L  # noqa: E402

CAST = HERE.parent / "examples" / "voice"


def lint(text: str, *extra: str) -> tuple[int, str]:
    r = subprocess.run([sys.executable, str(HERE / "lint_dialogue.py"), "-", "--cast", str(CAST), "--max-sub-words", "6", *extra],
                       input=text, capture_output=True, text=True)
    return r.returncode, r.stdout


SAVED_SCRIPT = """Script v2. Tanglish spoken line, then the English subtitle.

SCENE: S1 (hook)
   ON SCREEN (frame 1): red "I WAS AWAY FOR 1 WEEK."
1. ASSISTANT [calm]: நண்பா... ஒரு வாரம் தான் நான் இல்ல.
   SUB: Nanba... / I was away just one week.
   ON SCREEN: ScreenshotCard of a generic branches page, highlight pulses
TRANSITION: title card "EP 16" + whoosh
2. GUY [panic]: அது... நானே தான் பண்ணேன்!
   SUB: Uh... I made them myself!
   (one slow nod)
BLACKOUT: hard cut to black 0.7 s
"""


class SavedScriptFormat(unittest.TestCase):
    def test_reads_numbered_lines_and_skips_directions(self):
        code, out = lint(SAVED_SCRIPT)
        self.assertEqual(code, 0, out)
        self.assertIn("2 lines, script (with SUB): 0 errors, 0 warnings", out)

    def test_voice_errors(self):
        code, out = lint("GUY [scared]: Naan test pannala da!\nBOSS: 12 task முடிச்சிடு.\nBOB: hi\n")
        self.assertEqual(code, 1, out)
        for bit in ("romanised Tamil", "digits", "unknown character 'BOB'"):
            self.assertIn(bit, out)

    def test_sub_word_limit(self):
        code, out = lint("GUY: சரி.\n   SUB: This subtitle is far too long for one part.\n")
        self.assertIn("captions show max 6", out)

    def test_other_language_skips_tamil_checks(self):
        code, out = lint("GUY [panic]: Yaar, kal demo hai aur kuch kaam nahi kar raha!\n   SUB: Dude, the demo is tomorrow and nothing works!\n", "--lang", "other")
        self.assertEqual(code, 0, out)
        code, out = lint("GUY: Naan test pannala da!\n", "--lang", "other")
        self.assertNotIn("romanised Tamil", out)
        code, out = lint("GUY: kal 5 baje.\n   SUB: कल\n", "--lang", "other")
        self.assertIn("digits", out)
        self.assertIn("non-Latin", out)

    def test_no_cast_skips_names(self):
        r = subprocess.run([sys.executable, str(HERE / "lint_dialogue.py"), "-"],
                           input="ANYONE [whatever]: சரி.\n", capture_output=True, text=True)
        self.assertEqual(r.returncode, 0, r.stdout)


class SimpleEnglish(unittest.TestCase):
    def test_hard_word(self):
        w = L.simple_english("SUB", "Any error, I'll alert your phone.")
        self.assertTrue(any("'alert'" in x for x in w), w)

    def test_clipped_form(self):
        w = L.simple_english("SUB", "Nanba, I'd have asked which typo.")
        self.assertTrue(any("clipped" in x for x in w), w)

    def test_catchphrase_stays(self):
        self.assertEqual(L.simple_english("SUB", "You sleep. Shall I proceed?"), [])
        self.assertEqual(L.simple_english("SUB", "PROCEED!!"), [])

    def test_long_uncommon_word(self):
        w = L.simple_english("SUB", "That was unbelievably irresponsible.")
        self.assertTrue(any("long word" in x for x in w), w)

    def test_simple_line_passes(self):
        self.assertEqual(L.simple_english("SUB", "If there's an error, I'll send a message to your phone."), [])


class Monologue(unittest.TestCase):
    def rows(self, text):
        return L.monologue(L.parse(text))

    def test_two_statements_by_one_person(self):
        self.assertEqual(list(self.rows("SCENE: S1\nGUY: One.\n  SUB: One.\nGUY: Two.\n  SUB: Two.\nMOM: Three.\n  SUB: Three.")), [1])

    def test_one_person_voiceover_passes(self):
        self.assertEqual(self.rows("GUY: One.\nGUY: Two."), {})

    def test_conversation_question_and_new_scene_pass(self):
        self.assertEqual(self.rows("GUY: One.\nMOM: Two.\nGUY: Three."), {})
        self.assertEqual(self.rows("GUY: One?\nGUY: Two.\nMOM: Three."), {})
        self.assertEqual(self.rows("SCENE: S1\nGUY: One.\nSCENE: S2\nGUY: Two.\nMOM: Three."), {})


class ViewerText(unittest.TestCase):
    def test_quoted_text_only(self):
        self.assertEqual(L.viewer_text('NotifyCard "Claude: weekly limit reset. Back!" (notify.wav)'),
                         "Claude: weekly limit reset. Back!")

    def test_build_note_skipped(self):
        self.assertEqual(L.viewer_text("ScreenshotCard of a generic branches page, highlight pulses"), "")

    def test_plain_card_text_checked(self):
        self.assertEqual(L.viewer_text("3 problems are hiding in this AI-made app."),
                         "3 problems are hiding in this AI-made app.")


if __name__ == "__main__":
    unittest.main()
