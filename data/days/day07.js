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
      "6 كلمات Concentrix مركزة (مجموعتين × 3 كلمات) بصيغة SYNONYM / ANTONYM",
      "قاعدتين جرامر أساسيتين (جولتين × 3 فخاخ Concentrix = 6 أسئلة)",
      "3 جمل ذاكرة 5 ثواني + محادثة استنتاج نيتف (4 أسئلة)",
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

    // ---------------- MODULE 2: GRAMMAR SNIPER (2 FOCUSED ROUNDS × 3 EXAM TRAPS = 6) ----------------
    grammar: {
      lessons: [
        {
          id: "gl1",
          badge: "ROUND 1 • CONCENTRIX GRAMMAR FIX #1",
          title: "Uncountable Nouns & 'The number of' = Singular Verb",
          wrongEx: "Most of the milk are going bad. / The informations are helpful.",
          rightEx: "Most of the milk HAS gone bad. / The information IS helpful.",
          explainAr: "الأسماء غير المعدودة (اللي ما ينفعش تعدّها 1، 2، 3 زي milk, water, money, information, advice, news, equipment) بتتعامل معاملة المفرد دائماً في الإنجليزي: تاخد IS / HAS / WAS — وممنوع تحطلها s الجمع أو a/an!",
          deepBulletsAr: [
            "🔍 خدعة تلقطها في ثانيتين: اسأل نفسك 'هل ينفع أقول 3 milk أو 2 information؟' — الإجابة لأ! يبقى فوراً الفعل مفرد (is / has / was).",
            "🔍 حتى لو قبلها 'Most of the' أو 'All of the' أو 'Some of the': بص على الاسم اللي بعدها! (Most of the milk = غير معدود ⬅️ HAS) لكن (Most of the students = جمع معدود ⬅️ HAVE).",
            "🔍 قاعدة 'The number of + جمع': الكلمة الأساسية هنا هي 'The number' (العدد = مفرد واحد!) فبتاخد HAS / IS — مثال تاني: The number of customers IS growing.",
          ],
        },
        {
          id: "gl2",
          badge: "ROUND 2 • CONCENTRIX GRAMMAR FIX #2",
          title: "Never 'was + Past Simple' & Transport/Call Prepositions",
          wrongEx: "He was always ate. / go to Boston to sea / focus in / in hold",
          rightEx: "He WAS EATING. / go to Boston BY sea / focus ON / ON hold",
          explainAr: "قاعدتين بيوقعوا ناس كتير في امتحان Concentrix: (1) ممنوع تحط was/were وراها فعل ماضي عادي — لازم was + verb-ing! (2) وسائل السفر بتاخد BY مباشرة بدون a/the، وفي المكالمات دائماً ON.",
          deepBulletsAr: [
            "🔍 خدعة was/were: بعد was/were يا إما تحط verb+ing لو الشخص هو اللي بيعمل الفعل (He was eating = كان بياكل)، يا إما تشيل was خالص وتسيب الماضي البسيط لوحده (He ate = أكل). إنما (was ate) مستحيلة في الإنجليزي!",
            "🔍 خدعة وسائل السفر: by sea / by air / by car / by train / by bus (بدون the أو a في النص!). الاستثناء الوحيد المشهور هو: on foot (مشياً على الأقدام).",
            "🔍 خدعة حروف جر الكول سنتر: place you ON hold • focus ON • ON time (في الميعاد) • depend ON.",
          ],
        },
      ],
      quiz: [
        {
          id: "gq1", ruleId: "gl1",
          prompt: "Choose the grammatically correct sentence:",
          options: [
            "Most of the milk are going bad.",
            "Most of the milk has gone bad.",
            "Most of the milks have gone bad.",
            "Most of the milk were gone bad.",
          ],
          answer: 1,
          explainAr: "كلمة milk غير معدودة (مفرد دائماً) ⬅️ تاخد HAS gone bad.",
          optionExplainsAr: [
            "❌ غلط لأن 'are' للجمع، وكلمة milk غير معدودة (بتتعامل مفرد دائماً، مش جمع!).",
            "✅ صح 100%! milk غير معدودة ⬅️ تاخد فعل مفرد (has) + التصريف التالت (gone) = مضارع تام سليم.",
            "❌ غلط لسببين: ممنوع تحط s لـ milk (مفيش كلمة milks في الإنجليزي!)، وكمان 'have' للجمع.",
            "❌ غلط لسببين: 'were' للجمع، وكمان 'was/were gone' تركيب خاطئ هنا لأن الفعل go لازم مش بيتبني للمجهول — الصح has gone.",
          ],
          ruleTipAr: "لقطة أي مثال تاني: Most of the water HAS evaporated • Most of the money IS spent (مفرد دايماً مع غير المعدود!).",
        },
        {
          id: "gq4", ruleId: "gl1",
          prompt: "Choose the grammatically correct sentence:",
          options: [
            "The informations you sent are helpful.",
            "The information you sent are helpful.",
            "The information you sent is helpful.",
            "An information you sent is helpful.",
          ],
          answer: 2,
          explainAr: "information اسم غير معدود ⬅️ بدون s، بدون a/an، وبياخد فعل مفرد 'is'.",
          optionExplainsAr: [
            "❌ غلط لأن information اسم غير معدود فممنوع نحطله s (مفيش informations أبداً!) وكمان are للجمع.",
            "❌ غلط لأنها صح بدون s، بس الفعل 'are' للجمع — والاسم غير المعدود لازم ياخد مفرد (is)!",
            "✅ صح 100%! information بدون s + الفعل مفرد (is) = قاعدة مثالية.",
            "❌ غلط لأن الأسماء غير المعدودة ممنوع ييجي قبلها 'a / an' (متقولش an advice ولا an information — قول a piece of information أو the information).",
          ],
          ruleTipAr: "لقطة أي مثال تاني: The advice he gave IS useful • The news WAS surprising (كلهم بدون s وبدون a/an وفعلهم مفرد!).",
        },
        {
          id: "gq11", ruleId: "gl1",
          prompt: "Choose the grammatically correct sentence:",
          options: [
            "The number of calls have been increasing steadily.",
            "The number of calls are increasing steadily.",
            "The number of calls has been increasing steadily.",
            "The number of calls were increasing steadily.",
          ],
          answer: 2,
          explainAr: "'The number of + جمع' الفاعل الحقيقي هو (The number = العدد = مفرد) ⬅️ HAS been increasing!",
          optionExplainsAr: [
            "❌ فخ مشهور! عينك شافت كلمة 'calls' جمع فاخترت 'have' — لكن الفاعل الحقيقي هو 'The number' (العدد = مفرد واحد!) فـ have غلط.",
            "❌ غلط لنفس السبب: 'are' للجمع، وإحنا بنتكلم عن (العدد) المفرد مش عن المكالمات نفسها.",
            "✅ صح 100%! 'The number' مفرد ⬅️ ياخد 'has been increasing' (مضارع تام مستمر سليم).",
            "❌ غلط لأن 'were' للجمع، وكمان 'this month / steadily' بتدل على استمرار مش ماضي منتهي.",
          ],
          ruleTipAr: "لقطة أي مثال تاني: احفظ الفرق الذهبي ⬅️ 'THE number of students IS 50' (مفرد) لكن 'A number of students ARE absent' (كتير = جمع)!",
        },
        {
          id: "gq3", ruleId: "gl2",
          prompt: "Choose the grammatically correct sentence:",
          options: [
            "He was always ate in a hurry.",
            "He was eating in a hurry.",
            "He is ate in a hurry yesterday.",
            "He were eating in a hurry.",
          ],
          answer: 1,
          explainAr: "ممنوع was + فعل ماضي عادي (was ate)! الصح was + verb-ing (was eating).",
          optionExplainsAr: [
            "❌ غلط! ده أشهر فخ: ممنوع تحط (was) وبعدها الفعل في الماضي البسيط (ate) — يا إما تقول 'He always ate' (بدون was) يا إما 'He was eating'.",
            "✅ صح 100%! فاعل مفرد (He) + فعل مساعد مفرد في الماضي (was) + فعل آخره ing (eating) = ماضي مستمر سليم.",
            "❌ غلط لسببين: (is) مضارع ومينفعش مع (yesterday) الماضي، وكمان (is + ate) تركيب غلط تماماً!",
            "❌ غلط لأن (He) مفرد — والمفرد بياخد (was) مش (were)! (were بتيجي بس مع You / We / They).",
          ],
          ruleTipAr: "لقطة أي مثال تاني: أول ما تشوف was/is + ماضي عادي (was went / was won / was ate) اشطبها فوراً! الصح was going / won / was eating.",
        },
        {
          id: "gq2", ruleId: "gl2",
          prompt: "Choose the grammatically correct sentence:",
          options: [
            "We all decided to go to Boston to sea.",
            "We all decided to go to Boston in sea.",
            "We all decided to go to Boston by sea.",
            "We all decided to go to Boston by the sea.",
          ],
          answer: 2,
          explainAr: "وسيلة السفر بتاخد 'by' مباشرة بدون the ⬅️ by sea.",
          optionExplainsAr: [
            "❌ غلط لأن 'to' بتيجي قبل المكان اللي رايحه (go to Boston)، إنما وسيلة السفر ما ينفعش تاخد 'to'!",
            "❌ غلط لأن 'in sea' معناها غرقان جوه البحر مش مسافر بالباخرة!",
            "✅ صح 100%! القاعدة الثابتة: وسيلة السفر = by + الوسيلة مباشرة (by sea / by air / by train / by car).",
            "❌ فخ خبيث! لما تحط 'the' وتقول 'by the sea' معناها بيتغير تماماً ويبقى 'جمب الشط / على البحر' مش وسيلة سفر! (I live in a house by the sea).",
          ],
          ruleTipAr: "لقطة أي مثال تاني: She traveled BY air • He commutes BY train • We walked ON foot (مفيش the مع by!).",
        },
        {
          id: "gq9", ruleId: "gl2",
          prompt: "Choose the grammatically correct sentence:",
          options: [
            "Let me place you in hold while I focus in your request.",
            "Let me place you on hold while I focus in your request.",
            "Let me place you on hold while I focus on your request.",
            "Let me place you at hold while I focus on your request.",
          ],
          answer: 2,
          explainAr: "في الكول سنتر دايماً: place you ON hold + focus ON!",
          optionExplainsAr: [
            "❌ غلط مرتين: بنترجمها حرفي من العربي 'في الانتظار / أركز في' فيطلع 'in hold / focus in' — الاتنين غلط في الإنجليزي!",
            "❌ نص صح ونص غلط: 'on hold' صح ✅، لكن 'focus in' غلط ❌ (الفعل focus دايماً بياخد ON).",
            "✅ صح 100%! التعبيرين صح تماماً: place you ON hold + focus ON your request.",
            "❌ غلط لأن 'at hold' مش موجودة في الإنجليزي — دايماً ON hold (زي ON the phone و ON the line).",
          ],
          ruleTipAr: "لقطة أي مثال تاني: كل تعبيرات المكالمات بتاخد ON ⬅️ ON hold • ON the line • ON the call • focus ON • work ON!",
        },
      ],
    },

    // ---------------- MODULE 3: LISTENING & MEMORY LAB (3 CLIPS + 1 DIALOGUE) ----------------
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
