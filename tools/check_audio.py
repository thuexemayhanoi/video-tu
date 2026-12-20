import argparse
import math
import re
import wave
from array import array
from pathlib import Path

def seconds(stamp):
    h,m,s,ms=(int(x) for x in re.split("[:,.]", stamp))
    if m >= 60 or s >= 60:
        raise ValueError("Mốc SRT sai phút/giây")
    return h*3600+m*60+s+ms/1000

def check(wav, srt, duration=26):
    with wave.open(str(wav), "rb") as f:
        if f.getsampwidth()!=2 or f.getnchannels() not in (1,2):
            raise ValueError("Cần WAV PCM 16-bit mono hoặc stereo")
        rate=f.getframerate()
        if rate<16000:
            raise ValueError("Tần số WAV thấp hơn 16 kHz")
        d=f.getnframes()/rate
        if not 0.5<=d<=duration:
            raise ValueError("Thời lượng WAV ngoài giới hạn cảnh")
        samples=array("h")
        samples.frombytes(f.readframes(f.getnframes()))
    rms=math.sqrt(sum(x*x for x in samples)/len(samples))/32768 if samples else 0
    if rms<0.006:
        raise ValueError("WAV quá nhỏ hoặc im lặng; không dùng làm giọng")
    prev=0.0
    n=0
    pat=r"^\s*(\d{2,}:\d{2}:\d{2}[,.]\d{3})\s*-->\s*(\d{2,}:\d{2}:\d{2}[,.]\d{3})\s*$"
    for block in re.split(r"\n\s*\n", Path(srt).read_text(encoding="utf-8-sig").strip()):
        lines=block.splitlines()
        if len(lines)<3 or not lines[0].strip().isdecimal() or not any(x.strip() for x in lines[2:]):
            raise ValueError("Khối phụ đề không đúng định dạng")
        match=re.fullmatch(pat,lines[1])
        if not match:
            raise ValueError("Dòng mốc thời gian không hợp lệ")
        start,end=map(seconds,match.groups())
        if not prev<=start<end<=min(d+0.15,duration):
            raise ValueError("SRT chồng lấn, bị đảo khoảng hoặc vượt WAV/cảnh")
        n+=1
        prev=end
    return d,n

if __name__=="__main__":
    p=argparse.ArgumentParser()
    p.add_argument("wav")
    p.add_argument("srt")
    a=p.parse_args()
    try:
        duration,count=check(a.wav,a.srt)
    except (OSError, ValueError, wave.Error) as exc:
        p.exit(1,f"Audio QA không đạt: {exc}\n")
    print(f"Audio QA: {duration:.2f}s, {count} cue SRT")
