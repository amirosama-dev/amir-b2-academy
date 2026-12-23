import asyncio
from pathlib import Path
import edge_tts

ROOT = Path(r"c:\Users\hp\Downloads\ai video\AMIR_B2_BOOTCAMP\academy")
OUT_DIR = ROOT / "audio" / "interview_lab"
OUT_DIR.mkdir(parents=True, exist_ok=True)

VOICE_HR = "en-GB-SoniaNeural"      # Crisp International HR Manager voice
VOICE_MODEL = "en-US-GuyNeural"     # Rock-solid natural US male voice matching Amir's pitch
VOICE_FALLBACK = "en-US-ChristopherNeural"

QUESTIONS = [
    (
        "q1",
        "Good morning, Amir! Thanks for joining today. Why are you leaving Starbucks after three years, and why do you think you will succeed in an international English call center?",
        "Good morning, thank you for having me. I really enjoyed my three years at Starbucks, where I worked as a barista trainer and developed strong communication, teamwork, and leadership skills. However, I am now looking for a new opportunity where I can grow professionally in an international environment and use my English every day. I believe I will succeed in a call center for two main reasons. First, I have three years of experience working in fast-paced customer service, so I stay calm under pressure and handle upset customers politely. Second, as a trainer, I am used to following strict quality standards and solving problems quickly. So overall, I am excited to bring that experience to your team.",
    ),
    (
        "q2",
        "Imagine an angry customer calls you shouting because they were charged twice by mistake, and they immediately demand to speak to your supervisor, even though you can solve the refund yourself in two minutes. Walk me through step by step how you handle that call.",
        "First, I would stay calm and let the customer finish speaking without interrupting, because angry callers want to feel heard. Second, I would acknowledge their frustration and apologize sincerely for the duplicate charge. Third, instead of putting them on a long hold for a supervisor, I would politely reassure them by saying: I completely understand why you want a supervisor, however I can verify your account and process your full refund right now in two minutes so you save time. Finally, once they agree, I would process the refund, confirm the exact timeframe, and send a confirmation email. Of course, if they still insist on speaking to a supervisor, I would transfer them politely with full notes. So overall, I always try to de-escalate and solve the issue on the first call.",
    ),
    (
        "q3",
        "Tell me about a real time at work when you made a mistake, or disagreed with a coworker or manager. What happened, how did you fix it, and what did you learn from it?",
        "I remember a busy rush hour at Starbucks when I made a mistake with a customer's order. He ordered a white mocha, however I was moving too fast and accidentally made him a basic latte instead. When the customer received his order and tasted it, he came back upset and told me the drink did not have white mocha in it. First, I stayed calm, listened carefully, and apologized sincerely without making excuses. After that, I immediately made him a fresh white mocha and double-checked the cup before handing it over. Finally, the customer was happy and thanked me. I learned a lot from that situation: we should never rush an order just for speed, and I should have double-checked the ticket before preparing the drink. Since then, I always verify details first.",
    ),
    (
        "q4",
        "Imagine you are already hired, and after two weeks your team leader tells you that your customer satisfaction score is high, but your average call handling time is too slow compared to the team target. How would you respond to your team leader, and what exact changes would you make?",
        "First, I would stay positive and thank my team leader for giving me clear feedback, because constructive feedback helps me improve faster. Then I would ask them to review two or three of my longest calls with me so I can see exactly where I am losing extra seconds. After that, I would make three practical changes. First, I would practice using the company system and keyboard shortcuts so I check accounts faster. Second, I would ask clear, direct questions at the start of the call to identify the customer's issue quickly. Finally, I would keep my explanations short and clear without losing empathy. That way, I can lower my average handling time while keeping my customer satisfaction score high.",
    ),
    (
        "q5",
        "Last question before we wrap up: where do you see yourself in one to two years if you join our company, and do you have any questions for me before we finish?",
        "In the first year, my main goal is to become one of the top-performing agents on the team by hitting both quality and speed targets consistently. After one to two years, I see myself growing into a senior agent, trainer, or team leader role, where I can use my strong communication and leadership skills to support new joiners. Yes, I do have two quick questions for you. First, how long is the training period for new agents? Second, do agents use a strict script on calls, or do they speak naturally using guidelines? Thank you so much for your time today. I really enjoyed speaking with you and I look forward to hearing from you.",
    ),
    (
        "q6",
        "In a call center, you might handle fifty or sixty back-to-back calls a day. How do you stay organized and accurate when the volume is very high?",
        "When call volume is high, I stay calm and follow a clear system. First, I focus on one call at a time so I never mix up two customers' details. Second, I take brief, organized notes while the customer is speaking and double-check key information like names, numbers, and order IDs before taking action. Third, I prioritize urgent issues first and wrap up my notes immediately after each call so nothing piles up. At Starbucks, I handled peak rush hours every day using this exact habit, and it kept my accuracy high without stressing me out. So overall, structure and focus keep me accurate under pressure.",
    ),
    (
        "q7",
        "Call center work can sometimes be repetitive, answering the same customer questions every day. How do you stay motivated and keep your energy positive?",
        "Even when the questions are similar, I remind myself that every call is a real person who needs my help right now. For them, it is the first time they are calling about their issue, so they deserve fresh energy and patience. Also, I stay motivated by setting small daily goals for myself, like beating my customer satisfaction score or improving my call clarity by a little bit each shift. At Starbucks, making hundreds of similar drinks taught me that quality is more important than just rushing through tasks. So overall, focusing on helping real people and tracking my daily progress keeps me energized.",
    ),
    (
        "q8",
        "What would you say is your biggest strength for this role, and what is one weakness you are currently working on?",
        "My biggest strength is staying calm under pressure and communicating clearly with upset customers. Over three years at Starbucks, I learned how to listen carefully to customer concerns, de-escalate tense situations, and find the best solution quickly. As for my weakness, sometimes I focus too much on small details because I want everything to be perfect, which can take a little extra time. However, I am actively working on balancing speed with accuracy by setting time checkpoints and focusing on the most important task first. So overall, my calm mindset helps me deliver strong service while I keep improving my time management.",
    ),
]

FIX_CLIPS = [
    ("fix_01", "I am looking for a new opportunity. Always say: I am looking for a new opportunity."),
    ("fix_02", "Three years of experience working in customer service. Three years of experience working in customer service."),
    ("fix_03", "Skills. Strong skills. Communication skills, leadership skills. Clear short i: skills."),
    ("fix_04", "Leadership, and grow professionally. Crisp P: leadership, professionally."),
    ("fix_05", "First, I stay calm and let the customer finish without interrupting. Second, I apologize sincerely."),
    ("fix_06", "I would politely reassure them that I can process the refund right now in two minutes."),
    ("fix_07", "Your full refund will be processed within twenty-four hours. Always will be processed."),
    ("fix_08", "If I can't solve it, I transfer them politely. Never say can't to solve."),
    ("fix_09", "The customer received his order and tasted it. Always tasted it, never was tasted."),
    ("fix_10", "I accidentally made him a basic latte. Adjective first: a basic latte."),
    ("fix_11", "I learned a lot from that situation. Learned from, in one beat: learned."),
    ("fix_12", "We should never rush an order. Rush. Don't rush the customer."),
    ("fix_13", "Feedback helps me become better. No is: feedback helps me improve faster."),
    ("fix_14", "Thank my team leader for giving me clear feedback. Always thank someone for giving."),
    ("fix_15", "Do agents use a script on calls, or do they speak naturally? Always do agents use."),
    ("fix_16", "How long is the training period? In two years, I see myself as a senior agent or team leader."),
]


async def synth_one(text: str, voice: str, out_path: Path, rate: str = "+0%"):
    if out_path.exists() and out_path.stat().st_size > 2000:
        return
    voices = [voice, VOICE_FALLBACK if voice != VOICE_HR else "en-US-JennyNeural", VOICE_MODEL]
    for attempt in range(4):
        v = voices[min(attempt, len(voices) - 1)]
        try:
            comm = edge_tts.Communicate(text, v, rate=rate)
            await comm.save(str(out_path))
            if out_path.exists() and out_path.stat().st_size > 1500:
                return
        except Exception as e:
            if attempt == 3:
                raise RuntimeError(f"Failed {out_path.name}: {e}") from e
            await asyncio.sleep(1.5 + attempt)


async def main():
    sem = asyncio.Semaphore(2)

    async def run_job(text, voice, fname, rate="+0%"):
        async with sem:
            out_path = OUT_DIR / fname
            await synth_one(text, voice, out_path, rate=rate)
            print(f"OK {fname} ({out_path.stat().st_size // 1024} KB)")

    jobs = []
    for qid, hr_txt, model_txt in QUESTIONS:
        jobs.append(run_job(hr_txt, VOICE_HR, f"{qid}_hr.mp3", "+0%"))
        jobs.append(run_job(model_txt, VOICE_MODEL, f"{qid}_model_slow.mp3", "-15%"))
        jobs.append(run_job(model_txt, VOICE_MODEL, f"{qid}_model_nat.mp3", "+0%"))

    for fid, ftxt in FIX_CLIPS:
        jobs.append(run_job(ftxt, VOICE_MODEL, f"{fid}.mp3", "-6%"))

    await asyncio.gather(*jobs)
    print(f"DONE: {len(jobs)} MP3 files generated in {OUT_DIR}")


if __name__ == "__main__":
    asyncio.run(main())
