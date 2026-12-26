import asyncio
import json
import re
from pathlib import Path
import edge_tts

ROOT = Path(r"c:\Users\hp\Downloads\ai video\AMIR_B2_BOOTCAMP\academy")
DATA_JS = ROOT / "data" / "recruiter_pack.js"
OUT_DIR = ROOT / "audio" / "recruiter_pack"
OUT_DIR.mkdir(parents=True, exist_ok=True)

VOICE_HR = "en-GB-SoniaNeural"
VOICE_HR_FB = "en-US-JennyNeural"
VOICE_MODEL = "en-US-GuyNeural"
VOICE_MODEL_FB = "en-US-ChristopherNeural"


def parse_questions():
    # Use node to dump window.HR_RECRUITER_PACK.questions as clean JSON
    import subprocess
    cmd = [
        "node",
        "-e",
        f"global.window={{}}; require({json.dumps(str(DATA_JS))}); console.log(JSON.stringify(window.HR_RECRUITER_PACK.questions));",
    ]
    res = subprocess.run(cmd, capture_output=True, text=True, check=True)
    return json.loads(res.stdout)


async def synth_one(text: str, voice: str, fb_voice: str, out_path: Path, rate: str, min_bytes: int):
    if out_path.exists() and out_path.stat().st_size >= min_bytes:
        return
    voices = [voice, voice, fb_voice, VOICE_MODEL]
    for attempt in range(4):
        v = voices[min(attempt, len(voices) - 1)]
        try:
            comm = edge_tts.Communicate(text, v, rate=rate)
            await comm.save(str(out_path))
            if out_path.exists() and out_path.stat().st_size >= min_bytes:
                return
        except Exception as e:
            if attempt == 3:
                raise RuntimeError(f"Failed {out_path.name}: {e}") from e
        await asyncio.sleep(1.2 + attempt)
    raise RuntimeError(f"Truncated {out_path.name}: {out_path.stat().st_size if out_path.exists() else 0} bytes")


async def main():
    qs = parse_questions()
    sem = asyncio.Semaphore(3)

    async def run_job(text, voice, fb_voice, fname, rate, min_bytes):
        async with sem:
            out_path = OUT_DIR / fname
            await synth_one(text, voice, fb_voice, out_path, rate, min_bytes)
            print(f"OK {fname} ({out_path.stat().st_size // 1024} KB)", flush=True)

    jobs = []
    for q in qs:
        qid = q["id"]
        jobs.append(run_job(q["hrQuestion"], VOICE_HR, VOICE_HR_FB, f"{qid}_hr.mp3", "+0%", 6000))
        jobs.append(run_job(q["modelText"], VOICE_MODEL, VOICE_MODEL_FB, f"{qid}_slow.mp3", "-15%", 45000))
        jobs.append(run_job(q["modelText"], VOICE_MODEL, VOICE_MODEL_FB, f"{qid}_nat.mp3", "+0%", 40000))
        if q.get("myStyleText"):
            jobs.append(run_job(q["myStyleText"], VOICE_MODEL, VOICE_MODEL_FB, f"{qid}_my.mp3", "-6%", 35000))

    await asyncio.gather(*jobs)
    print(f"DONE: {len(jobs)} MP3 files generated in {OUT_DIR}", flush=True)


if __name__ == "__main__":
    asyncio.run(main())
