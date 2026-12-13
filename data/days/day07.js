/* ============================================================================
   DAY 07 — WEEK 1 FINALE (GUIDED MINI-SETS + INTERACTIVE FLOW)
   Structured into 3 clean 4-word sets (1-by-1 Flip Card -> Match Game -> Mini Quiz),
   4 focused Grammar Rounds (1 Rule -> 3 Traps), 1-by-1 Listening Stepper,
   TP 30+ WPM Email Sprint, and Speaking Mission.
   ============================================================================ */

(function (global) {
  "use strict";

  global.ACADEMY_DAYS = global.ACADEMY_DAYS || {};

  global.ACADEMY_DAYS[7] = {
    day: 7,
    phase: 1,
    badge: "WEEK 1 FINALE",
    title: "Day 07: Concentrix Rescue, TP Email Typing & Manager Escalation",
    subtitleAr: "مذاكرة مركزة خطوة بخطوة بدون زحمة — كل شاشة فيها هدف واحد بس عشان تثبّت الكلمات والقواعد من أول مرة.",
    estimatedMin: "20–30 min (Silent)",
    targetsAr: [
      "6 كلمات Concentrix مركزة (مجموعتين × 3 كلمات) ببطاقات تفاعلية + لعبة توصيل",
      "4 جولات جرامر: قاعدة واحدة واضحة ⬅️ 3 أسئلة فورية عليها",
      "تدريب ذاكرة الـ 5 ثواني جملة بجملة + محادثة استنتاج نيتف",
      "تمرين سرعة كتابة إيميل TP فوق 30 WPM",
    ],

    // ---------------- MODULE 1: VOCABULARY (6 POWER WORDS = 2 SETS × 3 WORDS) ----------------
    vocab: {
      sets: [
        {
          id: "set1",
          num: 1,
          title: "Set 1: Concentrix Antonym & Mood Core",
          titleAr: "المجموعة 1: UNANIMOUS • EMINENT • DULLNESS",
          wordIds: ["v07_unanimous", "v07_eminent", "v07_dullness"],
          quizIds: ["vq1", "vq2", "vq6"],
        },
        {
          id: "set2",
          num: 2,
          title: "Set 2: Concentrix Synonym & Trap Core",
          titleAr: "المجموعة 2: DILIGENCE • FREQUENT • LATEST",
          wordIds: ["v07_diligence", "v07_frequent", "v07_latest"],
          quizIds: ["vq12", "vq3", "vq4"],
        },
      ],
      words: [
        {
          id: "v07_unanimous",
          word: "UNANIMOUS",
          phonetic: "yoo-NAN-uh-mus",
          pos: "Adjective",
          audio: "audio/day07/vocab/unanimous.mp3",
          shortAr: "بالإجماع (الكل موافق)",
          meaningAr: "الكل متفق على نفس الرأي بدون أي اعتراض",
          meaningEn: "Everyone shares the exact same opinion.",
          exampleEn: "The managers reached a unanimous decision to approve the refund.",
          exampleAr: "المديرين وصلوا لقرار بالإجماع للموافقة على الاسترجاع.",
          synonym: "Agreed",
          antonym: "Split",
          examStem: "Choose the closest ANTONYM (opposite meaning) for: UNANIMOUS ➜ Split",
          hookAr: "أولها UNI زي United = كلهم رأي واحد ⬅️ عكسها Split (منقسم).",
        },
        {
          id: "v07_eminent",
          word: "EMINENT",
          phonetic: "EM-uh-nunt",
          pos: "Adjective",
          audio: "audio/day07/vocab/eminent.mp3",
          shortAr: "بارز / مرموق",
          meaningAr: "شخصية مشهورة ومحترمة ومكانتها عالية في مجالها",
          meaningEn: "Famous, respected, and high-ranking in a profession.",
          exampleEn: "She is an eminent trainer in the call center industry.",
          exampleAr: "هي مدربة بارزة ومرموقة في مجال الكول سنتر.",
          synonym: "Respected",
          antonym: "Inferior",
          examStem: "Choose the closest ANTONYM (opposite meaning) for: EMINENT ➜ Inferior",
          hookAr: "شخصية عالية المكانة فوق ⬅️ عكسها في الامتحان Inferior (أقل شأناً).",
        },
        {
          id: "v07_dullness",
          word: "DULLNESS",
          phonetic: "DUL-nis",
          pos: "Noun",
          audio: "audio/day07/vocab/dullness.mp3",
          shortAr: "ملل وفتور",
          meaningAr: "جو ممل وباهت ومفيش فيه أي حماس أو طاقة",
          meaningEn: "Lack of interest, energy, or excitement.",
          exampleEn: "The whole place had an air of dullness because everyone looked bored.",
          exampleAr: "المكان كله كان فيه جو من الملل والفتور لأن الكل كان شكله زهقان.",
          synonym: "Boredom",
          antonym: "Excitement",
          examStem: "Select the most accurate word: \"The whole place had an air of _____, as everyone seemed uninterested.\" ➜ dullness",
          hookAr: "لما تشوف كلمة uninterested أو bored في الجملة ⬅️ اختار Dullness فوراً!",
        },
        {
          id: "v07_diligence",
          word: "DILIGENCE",
          phonetic: "DIL-uh-juns",
          pos: "Noun",
          audio: "audio/day07/vocab/diligence.mp3",
          shortAr: "اجتهاد ودقة",
          meaningAr: "شغل بتركيز ومثابرة وحرص على التفاصيل",
          meaningEn: "Careful, persistent, and thorough hard work.",
          exampleEn: "Her diligence in checking tickets helped her get promoted.",
          exampleAr: "اجتهادها ودقتها في مراجعة التذاكر ساعدوها تترقّى.",
          synonym: "Hard work",
          antonym: "Laziness",
          examStem: "Choose the closest SYNONYM (same meaning) for: DILIGENCE ➜ Hard work / Carefulness",
          hookAr: "كلمة إيجابية 100% (اجتهاد) — أوعى تخلطها مع Dullness (ملل)!",
        },
        {
          id: "v07_frequent",
          word: "FREQUENT",
          phonetic: "FREE-kwunt",
          pos: "Adjective",
          audio: "audio/day07/vocab/frequent.mp3",
          shortAr: "متكرر كتير",
          meaningAr: "حاجة بتحصل كتير وبشكل متكرر",
          meaningEn: "Happening often or repeatedly.",
          exampleEn: "We give special priority to our frequent callers.",
          exampleAr: "إحنا بندّي أولوية خاصة لعملائنا المتكررين.",
          synonym: "Repeated",
          antonym: "Rare",
          examStem: "Choose the closest SYNONYM (same meaning) for: FREQUENT ➜ Repeated",
          hookAr: "Frequent = متكرر (Repeated)، مالهاش أي علاقة بـ Delayed (متأخر)!",
        },
        {
          id: "v07_latest",
          word: "LATEST",
          phonetic: "LAY-tist",
          pos: "Adjective",
          audio: "audio/day07/vocab/latest.mp3",
          shortAr: "الأحدث / الحالي",
          meaningAr: "أحدث إصدار أو آخر حاجة نزلت دلوقتي (مش متأخر!)",
          meaningEn: "The most recent or up-to-date.",
          exampleEn: "Please update your phone to the latest version of the app.",
          exampleAr: "من فضلك حدّث تليفونك لأحدث نسخة من التطبيق.",
          synonym: "Current",
          antonym: "Outdated",
          examStem: "Choose the closest SYNONYM (same meaning) for: LATEST ➜ Current",
          hookAr: "أشهر فخ في Concentrix! Latest = الأحدث (Current) زي Latest iPhone — مش متأخر!",
        },
      ],
      quiz: [
        {
          id: "vq1", wordId: "v07_unanimous", type: "ANTONYM (opposite meaning)",
          prompt: "Choose the closest ANTONYM (opposite meaning) for: UNANIMOUS",
          options: ["Agreed", "Split", "United", "Total"], answer: 1,
          explainAr: "السؤال طالب ANTONYM (العكس)! Unanimous = بالإجماع، فالعكس هو Split (منقسم).",
        },
        {
          id: "vq2", wordId: "v07_eminent", type: "ANTONYM (opposite meaning)",
          prompt: "Choose the closest ANTONYM (opposite meaning) for: EMINENT",
          options: ["Respected", "Famous", "Inferior", "Senior"], answer: 2,
          explainAr: "Eminent = مرموق وعالي المكانة ⬅️ فالعكس (Antonym) هو Inferior (أقل شأناً).",
        },
        {
          id: "vq6", wordId: "v07_dullness", type: "CONTEXT",
          prompt: "The whole place had an air of ________, as everyone seemed uninterested.",
          options: ["diligence", "dullness", "excitement", "precision"], answer: 1,
          explainAr: "مفتاح الجملة 'uninterested' (زهقان/مش مهتم) ⬅️ يبقى الجو فيه dullness (ملل).",
        },
        {
          id: "vq12", wordId: "v07_diligence", type: "CONTEXT",
          prompt: "Because of her remarkable ________ and accuracy, Nadia was promoted.",
          options: ["dullness", "diligence", "laziness", "obscurity"], answer: 1,
          explainAr: "اترقّت بسبب اجتهادها ودقتها ⬅️ diligence!",
        },
        {
          id: "vq3", wordId: "v07_frequent", type: "SYNONYM (same meaning)",
          prompt: "Choose the closest SYNONYM (same meaning) for: FREQUENT",
          options: ["Delayed", "Repeated", "Rare", "Silent"], answer: 1,
          explainAr: "Frequent = متكرر كتير = Repeated (مش Delayed!).",
        },
        {
          id: "vq4", wordId: "v07_latest", type: "SYNONYM (same meaning)",
          prompt: "Choose the closest SYNONYM (same meaning) for: LATEST",
          options: ["Delayed", "Slowest", "Current", "Forgotten"], answer: 2,
          explainAr: "Latest = الأحدث / الحالي (Current) — أوعى تقع في فخ Delayed!",
        },
      ],
    },

    // ---------------- MODULE 2: GRAMMAR SNIPER (4 FOCUSED ROUNDS: 1 RULE -> 3 TRAPS) ----------------
    grammar: {
      lessons: [
        {
          id: "gl1",
          badge: "ROUND 1 • CONCENTRIX FIX",
          title: "Uncountable Nouns = Singular Verb",
          wrongEx: "Most of the milk are going bad. / The informations are helpful.",
          rightEx: "Most of the milk HAS gone bad. / The information IS helpful.",
          explainAr: "الأسماء غير المعدودة (milk, water, information, advice, news) وكمان (The number of + جمع) بياخدوا فعل مفرد دائماً: HAS / IS — مش ARE / HAVE!",
        },
        {
          id: "gl2",
          badge: "ROUND 2 • PREPOSITIONS",
          title: "Transport (by sea) & Call Center (ON)",
          wrongEx: "go to Boston to sea / focus in / put you in hold",
          rightEx: "go to Boston BY sea / focus ON / place you ON hold",
          explainAr: "وسائل السفر بتاخد BY بدون the (by sea, by air, by train). وفي المكالمات دائماً: focus ON و ON hold!",
        },
        {
          id: "gl3",
          badge: "ROUND 3 • PAST + BUG B6 (-ed)",
          title: "Never 'was + Past' & 1-Beat '-ed' Rule",
          wrongEx: "He was always ate. / face-ed, thank-ed (2 beats)",
          rightEx: "He WAS EATING. / faced (FAYST), thanked (THANKT) — 1 beat!",
          explainAr: "ممنوع was + ماضي (was ate / was won)! الصح was + ing. وفي النطق: بنزود مقطع (-id) بس لو الفعل آخره T أو D (requested, ended) — غير كده مقطع واحد ناعم!",
        },
        {
          id: "gl4",
          badge: "ROUND 4 • DAY 06 PRECISION",
          title: "Feelings (-ed), Irregular Past & 'should have'",
          wrongEx: "I felt exciting / I buyed / customer angry / should to",
          rightEx: "I felt EXCITED / I BOUGHT / ANGRY customer / SHOULD HAVE apologized",
          explainAr: "مشاعر الشخص بتاخد -ed (excited)، ماضي buy هو bought، الصفة قبل الاسم (angry customer)، والندم/اللوم في الماضي: should have + V3.",
        },
      ],
      quiz: [
        {
          id: "gq1", ruleId: "gl1",
          prompt: "Choose the grammatically correct sentence:",
          options: ["Most of the milk are going bad.", "Most of the milk has gone bad.", "Most of the milks have gone bad.", "Most of the milk were gone bad."],
          answer: 1, explainAr: "milk غير معدودة ⬅️ تاخد فعل مفرد HAS gone bad.",
        },
        {
          id: "gq4", ruleId: "gl1",
          prompt: "Which sentence uses 'information' correctly?",
          options: ["The informations you sent are helpful.", "The information you sent are helpful.", "The information you sent is helpful.", "An information you sent is helpful."],
          answer: 2, explainAr: "information غير معدودة: بدون s ولا an وبتاخد فعل مفرد 'is'.",
        },
        {
          id: "gq11", ruleId: "gl1",
          prompt: "'The number of calls to our support line ________ steadily this month.'",
          options: ["have been increasing", "are increasing", "has been increasing", "were increasing"],
          answer: 2, explainAr: "'The number of + جمع' الفاعل هو (العدد = مفرد) ⬅️ HAS been increasing!",
        },
        {
          id: "gq2", ruleId: "gl2",
          prompt: "Choose the grammatically correct sentence:",
          options: ["We all decided to go to Boston to sea.", "We all decided to go to Boston in sea.", "We all decided to go to Boston by sea.", "We all decided to go to Boston by the sea."],
          answer: 2, explainAr: "السفر بحراً بيتقال 'by sea' بدون the.",
        },
        {
          id: "gq9", ruleId: "gl2",
          prompt: "'Let me place you ________ hold while I focus ________ resolving your ticket.'",
          options: ["in / in", "on / in", "on / on", "at / on"],
          answer: 2, explainAr: "دائماً: place you ON hold + focus ON!",
        },
        {
          id: "gq12", ruleId: "gl2",
          prompt: "Choose the 100% clean B2 sentence (preposition + verbs):",
          options: [
            "He wanted to returning to her family after he was won the war.",
            "He wanted to return to his family after he won the war.",
            "He is wanted to return to his family after he won the war.",
            "He focused in returning to his family.",
          ],
          answer: 1, explainAr: "to + المصدر (to return) + his للرجل + he won بدون was!",
        },
        {
          id: "gq3", ruleId: "gl3",
          prompt: "Choose the grammatically correct sentence:",
          options: ["He was always ate in a hurry.", "He was eating in a hurry.", "He is ate in a hurry yesterday.", "He were eating in a hurry."],
          answer: 1, explainAr: "ممنوع was + ماضي (was ate)! الصح was eating.",
        },
        {
          id: "gq5", ruleId: "gl3",
          prompt: "BUG B6 (-ed): Which verb DOES add an extra '-id' syllable?",
          options: ["faced", "received", "requested", "saved"],
          answer: 2, explainAr: "request آخرها T ⬅️ re-KWES-tid. إنما faced / received / saved بدون مقطع زيادة!",
        },
        {
          id: "gq6", ruleId: "gl3",
          prompt: "BUG B6 (-ed): How many beats should 'thanked' have?",
          options: ["2 beats (thank-ed)", "1 smooth beat (THANKT)", "3 beats", "Same as 'ended'"],
          answer: 1, explainAr: "thank آخرها K (مش T/D) ⬅️ مقطع واحد ناعم: THANKT!",
        },
        {
          id: "gq7", ruleId: "gl4",
          prompt: "Fix Day 06 Odyssey: 'When I watched the movie, I ________.'",
          options: ["felt exciting", "feel exciting", "felt excited", "was felt excited"],
          answer: 2, explainAr: "أنت اللي حسيت بالإثارة ⬅️ felt excited (بـ -ed)!",
        },
        {
          id: "gq8", ruleId: "gl4",
          prompt: "Fix Day 06 Starbucks: 'Yesterday on my break, I went next door and ________ a sandwich.'",
          options: ["buyed", "bought", "was buy", "buying"],
          answer: 1, explainAr: "ماضي buy هو bought — مفيش حاجة اسمها buyed!",
        },
        {
          id: "gq10", ruleId: "gl4",
          prompt: "'The ________ waited 20 minutes; the agent ________ apologized immediately.'",
          options: ["customer angry / should", "angry customer / should have", "angry customer / should to", "customer angry / should has"],
          answer: 1, explainAr: "الصفة قبل الاسم (angry customer) + should have + التصريف التالت!",
        },
      ],
    },

    // ---------------- MODULE 3: LISTENING & MEMORY LAB (1-BY-1 STEPPER + DIALOGUE) ----------------
    listening: {
      memoryDrills: [
        {
          id: "mem1", audio: "audio/day07/memory/m1.mp3", voiceTag: "US Male • 13 words",
          fullText: "Unfortunately, we are unable to locate your booking ID for the evening flight.",
          chunks: ["Unfortunately,", "we are unable", "to locate", "your booking ID", "for the evening flight."],
          tipAr: "احفظها 3 كتل: (Unfortunately, we are unable) + (to locate your booking ID) + (for the evening flight).",
        },
        {
          id: "mem2", audio: "audio/day07/memory/m2.mp3", voiceTag: "US Female • 13 words",
          fullText: "We offer live customer support twenty-four hours a day, even on weekends.",
          chunks: ["We offer", "live customer support", "twenty-four hours a day,", "even on weekends."],
          tipAr: "لاحظ الـ F في offer، وخلي 'twenty-four hours a day' كتلة واحدة.",
        },
        {
          id: "mem3", audio: "audio/day07/memory/m3.mp3", voiceTag: "UK Male • 13 words",
          fullText: "Please tell me your ticket number so that I can process your details.",
          chunks: ["Please tell me", "your ticket number", "so that", "I can process", "your details."],
          tipAr: "اربط النصين بـ so that (لكي).",
        },
        {
          id: "mem4", audio: "audio/day07/memory/m4.mp3", voiceTag: "US Female • 11 words",
          fullText: "The number of visitors to the website has been increasing steadily.",
          chunks: ["The number of visitors", "to the website", "has been", "increasing steadily."],
          tipAr: "افتكر القاعدة: The number of visitors ... has been!",
        },
        {
          id: "mem5", audio: "audio/day07/memory/m5.mp3", voiceTag: "UK Female • 11 words",
          fullText: "I take full responsibility for every unanswered question on this call.",
          chunks: ["I take", "full responsibility", "for every", "unanswered question", "on this call."],
          tipAr: "جملة كول سنتر فخمة استخدمها في أي Roleplay!",
        },
      ],
      conversation: {
        title: "Business Dialogue: Cloud Vendor Renewal Meeting",
        instructionAr: "اقرأ الـ 4 أسئلة الأول بعينك، وبعدها شغّل المحادثة ولقط الإجابات — النص الكامل هيفتحلك بعد الحل.",
        audio: "audio/day07/day07_listening_conv.mp3",
        questions: [
          {
            id: "lc1",
            prompt: "1. What can be inferred about the venue of Nadia's meeting?",
            options: [
              "It is an online video call from her desk.",
              "It is outside her company's premises (downtown office).",
              "It is happening inside David's office right now.",
              "It was postponed until next Friday.",
            ],
            answer: 1,
            explainAr: "قالها 'before you head downtown' و 'once you are back at the office' ⬅️ الاجتماع برا الشركة!",
          },
          {
            id: "lc2",
            prompt: "2. Why doesn't David want Nadia to sign the contract today?",
            options: [
              "The vendor refused to offer a discount.",
              "The software doesn't support cloud storage.",
              "Their recent outage response was poor and he wants to compare other providers first.",
              "Nadia forgot to review the pricing proposal.",
            ],
            answer: 2,
            explainAr: "سرعة استجابتهم في عطل الشهر اللي فات كانت سيئة وعاوز يقارن شركتين تانيين الأول.",
          },
          {
            id: "lc3",
            prompt: "3. What does David tell Nadia to request from the vendor?",
            options: [
              "A 25% emergency discount.",
              "A written service guarantee in the contract draft.",
              "A free hardware upgrade.",
              "Immediate cancellation of all accounts.",
            ],
            answer: 1,
            explainAr: "قال بالنص: 'Ask them to put a written service guarantee in the draft'.",
          },
          {
            id: "lc4",
            prompt: "4. How can David's attitude toward Nadia best be described?",
            options: [
              "Indifferent and uninterested.",
              "Angry and blaming Nadia.",
              "Strategic and guiding her clearly on what steps to take.",
              "Eager to close the deal as fast as possible.",
            ],
            answer: 2,
            explainAr: "بيوجّهها بوضوح وخطوات عملية (Guiding clearly).",
          },
        ],
        transcript: [
          { speaker: "David (Manager)", text: "Hi Nadia, before you head downtown to meet the cloud software vendor, do you have a minute?", clue: true },
          { speaker: "Nadia (Executive)", text: "Sure, David. I just finished reviewing their annual pricing proposal. Should I sign the renewal contract today if they offer a ten percent discount?", clue: false },
          { speaker: "David (Manager)", text: "Hold off on signing anything today. Even with ten percent off, their response time during last month's outage was unacceptable.", clue: true },
          { speaker: "Nadia (Executive)", text: "Fair point. They promised a dedicated support engineer if we commit for two years.", clue: false },
          { speaker: "David (Manager)", text: "Promises are easy during a sales pitch. Ask them to put a written service guarantee in the draft, and let us compare at least two other providers before Friday.", clue: true },
          { speaker: "Nadia (Executive)", text: "Got it. I will gather their revised draft at the downtown office, request quotes from two competitors this afternoon, and send you a comparison sheet by Thursday morning.", clue: false },
          { speaker: "David (Manager)", text: "Perfect. Take clear notes during the meeting, and message me once you are back at the office.", clue: true },
        ],
      },
    },

    // ---------------- MODULE 4: WRITING & TYPING SPRINT ----------------
    writing: {
      title: "TP-Style Email Sprint: MetroPay Account Unlock",
      durationSec: 240,
      targetWpm: 30,
      promptEn:
        "A customer named Sarah called MetroPay Support three times because her account (#MP-7740) was locked. You verified her details, unlocked her account, saved her security updates, and confirmed her replacement card will be delivered tomorrow. Write a polite follow-up email (65–110 words).",
      promptAr:
        "اكتب إيميل متابعة لـ Sarah (حساب #MP-7740): اعتذر عن التأخير بعد 3 مكالمات، أكّد فتح الحساب وحفظ التحديثات ووصول الكارت بكرة، واختم بتحية محترمة.",
      keywords: ["sarah", "7740", "apologize", "sorry", "delay", "account", "unlocked", "saved", "card", "delivered", "tomorrow", "assistance", "help"],
      modelEmail:
        "Dear Sarah,\n\nThank you for your patience during our call today. I sincerely apologize for the delay and frustration you faced after contacting us three times regarding your MetroPay account (#MP-7740).\n\nI am pleased to confirm that we have verified your details, saved your security updates, and fully unlocked your account. In addition, your replacement card has been dispatched and is scheduled to be delivered tomorrow.\n\nPlease reply to this email or call our support line if you need any further assistance.\n\nBest regards,\nAmir Osama\nMetroPay Customer Support",
    },

    // ---------------- MODULE 5: SPEAKING MISSION ----------------
    speaking: {
      restNoteAr: "💛 متعملش القسم ده دلوقتي وأنت بتكح! خليه لما تنام وحلقك يرتاح — اسمع الصوتيات هنا وسجّل الـ 4 فويسات وابعتهملي في الشات عشان أفتحلك Day 08.",
      audios: [
        { id: "sp_slow", title: "1. Mouth Gym + Slow Shadowing (US)", descAr: "faced / saved / received / thanked مقطع واحد + offer (F) + de-LIV-erd.", src: "audio/day07/Day07_MouthGym_and_Shadowing_SLOW.mp3" },
        { id: "sp_nat", title: "2. Natural Speed Shadowing (US)", descAr: "اسمعه مرتين وقلّد السرعة في الفويس #2.", src: "audio/day07/Day07_Shadowing_NATURAL.mp3" },
        { id: "sp_cust", title: "3. LIVE Angry Customer (Manager Escalation)", descAr: "عميلة متعصبة اتصلت 3 مرات وعايزة المدير — رد لايف في الفويس #1!", src: "audio/day07/Day07_AngryCustomer_ManagerEscalation.mp3" },
        { id: "sp_lr", title: "4. BONUS — Concentrix Listen & Repeat (5 Clips)", descAr: "كل جملة وراها 6 ثواني صمت تكرر فيها فوراً بصوت عالي.", src: "audio/day07/Day07_Concentrix_ListenRepeat_Drill.mp3" },
      ],
      shadowingScript:
        "Thank you for calling MetroPay Support, my name is Amir, how can I help you today? I completely understand why you feel upset after calling three times, and I sincerely apologize for the delay you faced. Before I transfer you to my supervisor, I can offer to unlock your account right now while you stay on the line. Thank you for holding. I received your verification details, saved your changes, and confirmed your new card will be delivered tomorrow. If you still prefer to speak with my supervisor, I am transferring you right now. Thank you for your patience.",
      tasks: [
        { num: 1, title: "Voice 1 — Live Roleplay (Manager Escalation)", descAr: "اسمع العميلة في الملف #3 ورد لايف: هدّيها، اعرض الحل، ولو هتحوّل اقفل صح." },
        { num: 2, title: "Voice 2 — Natural Shadowing", descAr: "قلّد الملف #2 بنفس السرعة مع مقطع واحد في faced / saved / received." },
        { num: 3, title: "Voice 3 — Free Talk بالمضارع (60–90 ثانية بحرية)", descAr: "اشرح إزاي تطلب أكل أونلاين أو تحجز خدمة (حافظ على is/are بدون buyed)." },
        { num: 4, title: "Voice 4 — قصة ماضي حقيقية (60–90 ثانية)", descAr: "تجربة سيئة كعميل في مطعم أو طلب أونلاين (مش النت!) + ماضي مقفول + اختم بـ They should have..." },
      ],
    },
  };
})(window);
