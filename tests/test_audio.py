from array import array
import tempfile
from pathlib import Path
import unittest
import wave
from tools.check_audio import check

class AudioTest(unittest.TestCase):
    def test_valid_silent_and_overlap(self):
        with tempfile.TemporaryDirectory() as tmp:
            a,b=(Path(tmp)/p for p in ("voice.wav","voice.srt"))
            def write(level):
                with wave.open(str(a),"wb") as w:
                    w.setparams((1,2,16000,0,"NONE","not compressed"))
                    w.writeframes(array("h",[level,-level]*8000).tobytes())
            good="1\n00:00:00,100 --> 00:00:00,600\nGiọng kiểm thử.\n"
            b.write_text(good,encoding="utf-8")
            write(900); self.assertEqual(check(a,b),(1.0,1))
            write(0); self.assertRaisesRegex(ValueError,"im lặng",check,a,b)
            write(900); b.write_text(good+"\n2\n00:00:00,550 --> 00:00:00,900\nChồng lấn.\n",encoding="utf-8")
            self.assertRaisesRegex(ValueError,"chồng lấn",check,a,b)
