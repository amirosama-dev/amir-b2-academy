/* ============================================================================
   DAY 11 — PHASE 2 (NEW SURGICAL B2 ACCELERATOR • 20–25 MIN!)
   UK Accent + Future Tense (will / going to) • ZERO Dead Weight!
   - Stage 1: Compact Clinic (4 Flashback + 4×4s Pron Clips + 3 Traps = 11!)
   - Stage 2: Vocab (3 NEW Concentrix source.json + 3 Lock-In = 6 words)
   - Stage 3: Grammar Sniper (3 Concentrix Run #2 Misses + 3 Future/Day 10 Bugs)
   - Stage 4: Listening (5 Blind Concentrix L&R + 1 UK Real-Speed 1.0x Dialogue)
   - Stage 5: TP Email Sprint (4 min • 30+ WPM • BritAir Rebooking)
   - Stage 6: Speaking (ONLY 2 Voice Notes = 90s! NO long shadowing script!)
   ============================================================================ */

(function (global) {
  "use strict";

  global.ACADEMY_DAYS = global.ACADEMY_DAYS || {};

  global.ACADEMY_DAYS[11] = {
    day: 11,
    phase: 2,
    badge: "PHASE 2 • DAY 11 (TURBO)",
    title: "UK Accent + Future Tense & Concentrix Precision (20–25 min)",
    subtitleAr: "أول يوم بالنظام الجراحي الجديد (20–25 دقيقة بس!): عيادة مضغوطة + كلمات وجرامر Concentrix اللي وقعوا فعلياً + 5 جمل Listen & Repeat بدون كابشن + حوار بريطاني بالسرعة الحقيقية + ريكوردين بس (90 ثانية) بدون Shadowing طويل!",
    estimatedMin: "20–25 min + 2 short voice notes",
    targetsAr: [
      "قفل أخطاء Concentrix الحقيقية (ELEMENTARY / SETTLED / SQUANDER / DEPLETED + in green ink / IS large / go for a walk / No child dislikes)",
      "رفع Listen & Repeat بدون كابشن (5 جمل رسمية من بنك Concentrix) + الحفاظ على 4/4 في حوار بريطاني 1.0x",
      "رفع سرعة الإيميل من 20 → 25–30+ WPM (ومنع contaction و wanna وخاتمة المكالمة!)",
      "إزالة آخر 4 كلمات نطق لازقة (blocked/opened • de-LIV-erd/exact/Thursday/while • prefer/couple/hour) + ريكوردين بس!",
    ],

    // ---------------- STAGE 1: COMPACT PRE-DAY 11 CLINIC (3–4 MIN) ----------------
    fixMistakes: {
      title: "Compact Clinic: 4 Words + 4 Clips + 3 Traps (3 min)",
      subtitleAr: "ضغطنا العيادة لـ 3 دقايق بس — كل نقطة فيها بتضرب غلطة حقيقية من Day 10 أو محاكي Concentrix!",
      tab1LabelAr: "1. 🔁 4 كلمات وقعوا",
      tab1IntroAr: "🔁 <b>أهم 4 كلمات لسه معصّلجين:</b> ركّز على كلمة <b>SYNONYM (=)</b> ولا <b>ANTONYM (≠)</b> قبل ما تضغط!",
      tab1PlayBtnAr: "🔊 اسمع",
      tab1RevealedLabel: "💡 Example",

      listeningRescue: [
        {
          id: "d11fb1",
          num: 1,
          questionTag: "FLASHBACK 1/4 • MISSED 2 DAYS IN A ROW!",
          audio: "audio/day11/vocab/concise.mp3",
          spokenLine: "Please send a concise email confirming the new departure gate.",
          cluePhrase: "CONCISE = Brief / Short & Clear (≠ Wordy)",
          prompt: "Choose the closest SYNONYM (same meaning) for: CONCISE",
          options: [
            "Wordy (رغي وطويل)",
            "Brief (مختصر ومفيد)",
            "Confusing (مُلخبط)",
          ],
          answer: 1,
          earTipAr: "وقعت في D09 و D10! احفظها: CONCISE = BRIEF (مختصر ومفيد). أما Wordy دي العكس!",
        },
        {
          id: "d11fb2",
          num: 2,
          questionTag: "FLASHBACK 2/4 • DAY 10 + CONCENTRIX MISS!",
          audio: "audio/day11/vocab/audacious.mp3",
          spokenLine: "Moving abroad to start a business was an audacious decision.",
          cluePhrase: "AUDACIOUS = Bold • ANTONYM (العكس) = Cowardly!",
          prompt: "Choose the closest ANTONYM (opposite meaning) for: AUDACIOUS",
          options: [
            "Cowardly (جبان — العكس!)",
            "Brave (شجاع — نفس المعنى!)",
            "Bold (جريء — نفس المعنى!)",
          ],
          answer: 0,
          earTipAr: "المطلوب ANTONYM (العكس)! Audacious معناها جريء (Bold) ⬅️ يبقى عكسها COWARDLY (جبان)!",
        },
        {
          id: "d11fb3",
          num: 3,
          questionTag: "FLASHBACK 3/4 • CONCENTRIX RUN #2 MISS!",
          audio: "audio/day11/vocab/depleted.mp3",
          spokenLine: "Natural resources are being severely depleted every year.",
          cluePhrase: "DEPLETED = Used up / Exhausted (مُستنزَف)",
          prompt: "As poorer nations industrialize aggressively, natural resources are being severely ________.",
          options: [
            "worsened",
            "critical",
            "depleted",
          ],
          answer: 2,
          earTipAr: "سؤال حرفي من Concentrix! الموارد الطبيعية (natural resources) بتُستنزَف/بتخلص ⬅️ DEPLETED (مش worsened)!",
        },
        {
          id: "d11fb4",
          num: 4,
          questionTag: "FLASHBACK 4/4 • WEAK WORDS VAULT (0/3)",
          audio: "audio/day11/vocab/comprise.mp3",
          spokenLine: "Women comprise only three percent of senior management there.",
          cluePhrase: "COMPRISE = Include / Make up (تشكّل / تتكون من)",
          prompt: "In that country, women ________ only three percent of senior management.",
          options: [
            "contain",
            "comprise",
            "involve",
          ],
          answer: 1,
          earTipAr: "سؤال حرفي من Concentrix! مع النسبة المئوية (3% of management) بنختار COMPRISE (يشكّل / يشمل)!",
        },
      ],

      pronDrills: [
        {
          id: "d11pr1",
          tag: "SOUND FIX #1 • LAST 2 -ED LEAKS (4s)",
          title: "blocked (BLOKT) • opened (OH-pund)",
          wrongText: "block-ed / open-ed (مقطعين)",
          rightText: "Our team BLOCKED (BLOKT) the charge and OPENED (OH-pund) an urgent case.",
          audio: "audio/day11/clinic/d11_pron_ed.mp3",
          tipAr: "قفّلت امبارح locked / stopped / talked / relaxed / faced / used! فاضل دول بس عشان تقتل B6 للأبد!",
        },
        {
          id: "d11pr2",
          tag: "SOUND FIX #2 • LAST 4 B7 WORDS (4s)",
          title: "While • exact (ig-ZAKT) • de-LIV-erd (L) • Thursday",
          wrongText: "Why / excite address / de-RIV-erd / yesterday morning",
          rightText: "WHILE we wait, your EXACT ticket will be DELIVERED (L) on THURSDAY.",
          audio: "audio/day11/clinic/d11_pron_cs4.mp3",
          tipAr: "الـ 4 كلمات الوحيدة اللي فضلت في B7: أوعى تقرأ Thursday على إنها yesterday!",
        },
        {
          id: "d11pr3",
          tag: "SOUND FIX #3 • REBUILD P + SILENT H (4s)",
          title: "Prefer (P) • couple (P) • hours (OW-erz — silent H!)",
          wrongText: "berefer / coble / h-hour",
          rightText: "I PREFER (P) working from home for a COUPLE (P) of HOURS (OW-erz).",
          audio: "audio/day11/clinic/d11_pron_p_h.mp3",
          tipAr: "افتكر: hour زي honestly — حرف الـ H سايلنت تماماً (OW-er مش HOW-er)!",
        },
        {
          id: "d11pr4",
          tag: "SOUND FIX #4 • READING SWAPS FROM DAY 10 (4s)",
          title: "reset • compromised • login • concise",
          wrongText: "restart / comprehension / join / (skipped concise)",
          rightText: "We RESET your COMPROMISED (KOM-pruh-myzd) LOGIN and sent a CONCISE update.",
          audio: "audio/day11/clinic/d11_pron_swaps.mp3",
          tipAr: "ماتخمنش الكلمة من أول حرف! compromised = مُخترَق (مش comprehension) • reset = إعادة تعيين (مش restart).",
        },
      ],

      emailXray: {
        headingAr: "إيميل Day 10 نط من 14 → 20 WPM (+6!) — صلّح الـ 4 نقط دول وهتوصل 85/100:",
        wrongSnippet: "Thank you for contaction ... i calling beacuse you cas ... you amount will back ... iwaana ... deliverd by Thurday moriing ... Is There any thing else ... Have agreat Day",
        rightSnippet: "Dear Nadia, Thank you for contacting ApexBank Security Support regarding case #SEC-904. I sincerely apologize for the stress. Please do not worry—our system blocked the $450 charge, so no money left your account. Your new card will be delivered by Thursday morning. Best regards, Amir Osama",
        bulletsAr: [
          "❌ contaction (3 أيام ورا بعض!) ⬅️ احفظها: contact + ing = contacting!",
          "❌ غلطة معلومة: الـ $450 اتوقفت وماتسحبتش ⬅️ no money left your account (مش will back!).",
          "❌ ممنوع لغة المكالمة في الإيميل: i calling ⬅️ I am writing | iwaana ⬅️ I would like to | Have a great day ⬅️ Best regards, Amir Osama.",
          "⚡ ثبّت حرف I كابيتال + نقطة (.) في آخر كل جملة — وراجع الإملاء آخر 15 ثانية!",
        ],
      },

      quiz: [
        {
          id: "fm11_1",
          tag: "TRAP 1/3 • PREFER + -ING / TO • DO ANYTHING (DAY 10 V3)",
          prompt: "Fix Amir's real Day 10 Free Talk sentence:",
          options: [
            "I prefer work from home so I can make anything I want.",
            "I prefer working from home so I can make anything I want.",
            "I prefer working from home so I can do anything I want.",
            "I prefer work from home so I can do anything I want.",
          ],
          answer: 2,
          optionExplainsAr: [
            "❌ غلطين: بعد prefer لازم -ing أو to (مش prefer work!)، وكمان do anything مش make anything!",
            "❌ صلّحت prefer working ✅ بس لسه make anything غلط (الصح do anything)!",
            "✅ صح 100%! prefer working (أو prefer to work) + do anything!",
            "❌ صلّحت do anything ✅ بس prefer work ناقصة to أو -ing!",
          ],
          ruleTipAr: "مقفولة للأبد: I prefer WORKING / I prefer TO WORK • DO anything (مش make anything)!",
        },
        {
          id: "fm11_2",
          tag: "TRAP 2/3 • HAD KNOWN • NO 'WAS STOP' (DAY 10 GRAMMAR)",
          prompt: "Choose the sentence with ZERO grammar errors:",
          options: [
            "If I had known earlier, I would have locked the card. First I stopped, then I called.",
            "If I had know earlier, I would have locked the card. First I stopped, then I called.",
            "If I had known earlier, I would have locked the card. First I was stop, then I called.",
            "If I had know earlier, I would locked the card. First I was stop, then I called.",
          ],
          answer: 0,
          optionExplainsAr: [
            "✅ صح 100%! had KNOWN (V3) + would have locked + I stopped (ماضي بسيط بدون was)!",
            "❌ غلط: بعد had لازم التصريف التالت known مش know!",
            "❌ غلط: ممنوع was + فعل مجرد (I was stop غلط — الصح I stopped)!",
            "❌ 3 غلطات: had know + would locked + was stop!",
          ],
          ruleTipAr: "لقطة B1 + B3: had + V3 (had known) • ممنوع was + فعل مجرد (I stopped مش I was stop)!",
        },
        {
          id: "fm11_3",
          tag: "TRAP 3/3 • EMAIL ACCURACY & SIGN-OFF (DAY 10 EMAIL)",
          prompt: "Choose the 100% professional Call Center email line:",
          options: [
            "Thank you for contaction support. i calling about you case. Have a great day!",
            "Thank you for contacting support. i wanna tell you your money will back. Best regards, Amir",
            "Thank you for contacting support. I am writing about your case. Is there anything else I can help you with?",
            "Thank you for contacting support regarding your case. No money left your account. Best regards, Amir Osama",
          ],
          answer: 3,
          optionExplainsAr: [
            "❌ أخطاء كتير: contaction + حرف i صغير + i calling + you case + خاتمة مكالمة!",
            "❌ ممنوع i صغير + wanna في إيميل رسمي + will back ناقصة be!",
            "❌ أول جملتين صح ✅ لكن الخاتمة بتاعة مكالمة تليفون مش إيميل!",
            "✅ صح 100%! contacting + regarding your case + معلومة صح + Best regards, Amir Osama!",
          ],
          ruleTipAr: "contact + ing = contacting • خاتمة الإيميل دايماً: Best regards, Amir Osama!",
        },
      ],
    },

    // ---------------- STAGE 2: VOCABULARY (3 NEW SOURCE.JSON + 3 LOCK-IN) ----------------
    vocab: {
      sets: [
        {
          id: "d11_set1",
          num: 1,
          title: "Set 1: 3 NEW Official Concentrix Words",
          titleAr: "المجموعة 1 (جديد — من أخطاء Concentrix وبنك الأسئلة): ELEMENTARY • SETTLED • SQUANDER",
          wordIds: ["v11_elementary", "v11_settled", "v11_squander"],
          quizIds: ["v11q1", "v11q2", "v11q3"],
        },
        {
          id: "d11_set2",
          num: 2,
          title: "Set 2: 3 Final Lock-In Words",
          titleAr: "المجموعة 2 (تثبيت نهائي): CONCISE • AUDACIOUS • DEPLETED",
          wordIds: ["v11_concise", "v11_audacious", "v11_depleted"],
          quizIds: ["v11q4", "v11q5", "v11q6"],
        },
      ],
      words: [
        {
          id: "v11_elementary",
          word: "ELEMENTARY",
          phonetic: "el-ih-MEN-tuh-ree",
          pos: "Adjective",
          audio: "audio/day11/vocab/elementary.mp3",
          shortAr: "ابتدائي / أساسي / أولي",
          meaningAr: "أساسي أو بسيط في البداية (زي Elementary school = المدرسة الابتدائية / Primary school!)",
          meaningEn: "Basic, foundational, or relating to the earliest stages of learning.",
          exampleEn: "That is an elementary grammar rule you should know first.",
          exampleAr: "دي قاعدة جرامر أساسية لازم تعرفها الأول.",
          synonym: "Primary",
          antonym: "Advanced",
          examStem: "Choose the closest SYNONYM (same meaning) for: ELEMENTARY ➜ Primary",
          hookAr: "وقعت في Concentrix Run #2! اربطها بـ Elementary school = Primary school ⬅️ نفس المعنى = PRIMARY (وعكسها Advanced)!",
        },
        {
          id: "v11_settled",
          word: "SETTLED",
          phonetic: "SET-uld",
          pos: "Adjective",
          audio: "audio/day11/vocab/settled.mp3",
          shortAr: "مستقر / ثابت في مكانه",
          meaningAr: "ثابت ومستقر ومش بيتنقل كتير (عكسها: Mobile = متنقل / متحرك!)",
          meaningEn: "Fixed, stable, or permanently established in one place.",
          exampleEn: "After years of moving around, he finally lives a settled life.",
          exampleAr: "بعد سنين من التنقل، أخيراً عايش حياة مستقرة.",
          synonym: "Fixed",
          antonym: "Mobile",
          examStem: "Choose the closest ANTONYM (opposite meaning) for: SETTLED ➜ Mobile",
          hookAr: "وقعت في Concentrix Run #2! افتكر 'Settle down' = يستقر/يثبت ⬅️ يبقى عكسها (Antonym) هو MOBILE (متنقل زي الموبايل)!",
        },
        {
          id: "v11_squander",
          word: "SQUANDER",
          phonetic: "SKWON-der",
          pos: "Verb",
          audio: "audio/day11/vocab/squander.mp3",
          shortAr: "يُهدِر / يضيّع بغباء",
          meaningAr: "يضيّع وقت أو فلوس أو فرصة ذهبية بطريقة متهورة وغير حكيمة (موجودة حرفياً في ملف Concentrix!)",
          meaningEn: "To waste money, time, or a valuable opportunity recklessly.",
          exampleEn: "It is sad when people squander a once-in-a-lifetime opportunity.",
          exampleAr: "حاجة محزنة لما الناس تهدر فرصة ما بتتكررش غير مرة في العمر.",
          synonym: "Waste",
          antonym: "Save",
          examStem: "CONTEXT (Concentrix Source): It is sad the way she has ________ a once-in-a-lifetime opportunity. ➜ squandered",
          hookAr: "كلمة رسمية من بنك Concentrix! SQUANDER = يضيع/يهدر = WASTE (أول ما تشوف opportunity أو money اختارها!).",
        },
        {
          id: "v11_concise",
          word: "CONCISE",
          phonetic: "kun-SYS",
          pos: "Adjective",
          audio: "audio/day11/vocab/concise.mp3",
          shortAr: "مختصر ومفيد",
          meaningAr: "كلام أو إيميل قصير وواضح من غير رغي (نفس المعنى: Brief!)",
          meaningEn: "Giving clear information in very few words.",
          exampleEn: "Please send a concise email confirming the new departure gate.",
          exampleAr: "من فضلك ابعت إيميل مختصر ومفيد يأكد بوابة السفر الجديدة.",
          synonym: "Brief",
          antonym: "Wordy",
          examStem: "Choose the closest SYNONYM (same meaning) for: CONCISE ➜ Brief",
          hookAr: "CONCISE = BRIEF (مختصر)! Wordy يعني رغي = العكس!",
        },
        {
          id: "v11_audacious",
          word: "AUDACIOUS",
          phonetic: "aw-DAY-shus",
          pos: "Adjective",
          audio: "audio/day11/vocab/audacious.mp3",
          shortAr: "جريء ومغامر",
          meaningAr: "شجاع ومقدام وبياخد مخاطرة (عكسها: Cowardly = جبان!)",
          meaningEn: "Bold and willing to take daring risks.",
          exampleEn: "Moving abroad to start a business was an audacious decision.",
          exampleAr: "السفر بره عشان تبدأ بيزنس كان قرار جريء.",
          synonym: "Bold",
          antonym: "Cowardly",
          examStem: "Choose the closest ANTONYM (opposite meaning) for: AUDACIOUS ➜ Cowardly",
          hookAr: "AUDACIOUS = Bold ⬅️ العكس (ANTONYM) هو COWARDLY (جبان)!",
        },
        {
          id: "v11_depleted",
          word: "DEPLETED",
          phonetic: "dih-PLEE-tid",
          pos: "Adjective",
          audio: "audio/day11/vocab/depleted.mp3",
          shortAr: "مُستنزَف / خلصان",
          meaningAr: "مخزون أو موارد قلت جداً أو قربت تخلص بسبب الاستهلاك الزيادة",
          meaningEn: "Used up or reduced in supply to a very low level.",
          exampleEn: "Natural resources are being severely depleted every year.",
          exampleAr: "الموارد الطبيعية بتُستنزَف بشدة كل سنة.",
          synonym: "Exhausted",
          antonym: "Replenished",
          examStem: "CONTEXT (Concentrix Real Q): Natural resources are being severely ________. ➜ depleted",
          hookAr: "اربطها بكلمة Delete! لما الموارد تتمسح/تخلص تبقى DEPLETED!",
        },
      ],
      quiz: [
        {
          id: "v11q1", wordId: "v11_elementary", type: "SYNONYM (same meaning)",
          prompt: "Choose the closest SYNONYM (same meaning) for: ELEMENTARY",
          options: ["Advanced", "Primary", "Complex", "Final"], answer: 1,
          explainAr: "السؤال طالب SYNONYM (نفس المعنى)! Elementary = Primary (ابتدائي/أساسي). أما Advanced فهي العكس!",
        },
        {
          id: "v11q2", wordId: "v11_settled", type: "ANTONYM (opposite meaning)",
          prompt: "Choose the closest ANTONYM (opposite meaning) for: SETTLED",
          options: ["Fixed", "Stable", "Permanent", "Mobile"], answer: 3,
          explainAr: "السؤال طالب ANTONYM (العكس)! Settled = ثابت/مستقر ⬅️ عكسها Mobile (متنقل)!",
        },
        {
          id: "v11q3", wordId: "v11_squander", type: "CONTEXT (Concentrix Real Q)",
          prompt: "It is sad the way she has ________ a once-in-a-lifetime opportunity.",
          options: ["squandered", "saved", "collected", "protected"], answer: 0,
          explainAr: "سؤال حرفي من ملف Concentrix! squandered = أهدرت/ضيّعت الفرصة!",
        },
        {
          id: "v11q4", wordId: "v11_concise", type: "SYNONYM (same meaning)",
          prompt: "FINAL LOCK-IN — Choose the closest SYNONYM (same meaning) for: CONCISE",
          options: ["Wordy", "Lengthy", "Brief", "Vague"], answer: 2,
          explainAr: "CONCISE = مختصر ومفيد = BRIEF!",
        },
        {
          id: "v11q5", wordId: "v11_audacious", type: "ANTONYM (opposite meaning)",
          prompt: "FINAL LOCK-IN — Choose the closest ANTONYM (opposite meaning) for: AUDACIOUS",
          options: ["Cowardly", "Daring", "Bold", "Fearless"], answer: 0,
          explainAr: "AUDACIOUS = جريء/شجاع ⬅️ العكس (Antonym) هو COWARDLY (جبان)!",
        },
        {
          id: "v11q6", wordId: "v11_depleted", type: "CONTEXT (Concentrix Real Q)",
          prompt: "As poorer nations industrialize aggressively, natural resources are being severely ________.",
          options: ["hit", "depleted", "worsened", "expanded"], answer: 1,
          explainAr: "سؤال حرفي من Concentrix! الموارد الطبيعية بتُستنزَف ⬅️ depleted!",
        },
      ],
    },

    // ---------------- STAGE 3: GRAMMAR SNIPER (3 CONCENTRIX + 3 FUTURE/DAY 10) ----------------
    grammar: {
      lessons: [
        {
          id: "g11l1",
          badge: "ROUND 1 • CONCENTRIX RUN #2 EXACT MISSES",
          title: "Prepositions ('in ink / on the flight') + Singular/Uncountable Verbs",
          wrongEx: "into green ink / has large / for the walk / No child dislike / milk have",
          rightEx: "IN green ink / IS large / for A walk / No child dislikeS / milk HAS",
          explainAr: "دول الـ 4 أسئلة اللي وقّعوك من يومين في محاكي Concentrix (33%)! لو حفظتهم دلوقتي درجتك هتنط فوراً فوق 70%!",
          deepBulletsAr: [
            "🔍 حروف جر Concentrix: يكتب بحبر = IN green ink (مش into/by!) • على الرحلة = ON the flight • بالبحر = BY sea!",
            "🔍 الصفة تاخد IS مش HAS: The number of men required IS large (large صفة ⬅️ أبداً مش has large!).",
            "🔍 السوائل وغير المعدود = مفرد دايماً: Most of the milk HAS gone bad • Some of the cake IS left • The news WAS!",
            "🔍 تعبيرين ثابتين: go for A walk (مش the walk!) • No child / Nobody / Everyone = مفرد ⬅️ No child dislikeS!",
          ],
        },
        {
          id: "g11l2",
          badge: "ROUND 2 • DAY 11 FUTURE TENSE + SPEAKING FIXES",
          title: "Future ('am going to' vs 'will') + 'prefer -ing/to' + 'hear vs listen'",
          wrongEx: "I going to improve / I will to pass / I prefer work / listen the people to speak",
          rightEx: "I AM going to improve / I will pass / I prefer working / HEAR people talking",
          explainAr: "دي أدواتك لريكورد النهاردة (خطتك للـ 6 شهور الجايين!) + تصحيح أهم غلطتين في كلامك الحر في Day 10!",
          deepBulletsAr: [
            "🔍 الخطط والقرارات اللي خططتها قبل كده: am/is/are + going to + مصدر (I AM going to study 25 minutes daily — أوعى تنسى am!).",
            "🔍 الوعد أو القرار السريع: will + مصدر بدون to (I will pass • I will email you — ممنوع will to!).",
            "🔍 Prefer: بعد prefer لازم فعل فيه -ing أو to + مصدر (I prefer working / I prefer to work — أبداً مش prefer work!).",
            "🔍 Hear vs Listen: الصوت اللي بيوصلك غصب عنك (زي دوشة المكتب) = HEAR people talking around me!",
          ],
        },
      ],
      quiz: [
        {
          id: "g11q1", ruleId: "g11l1",
          prompt: "Choose the sentence with ZERO Concentrix preposition errors:",
          options: [
            "I am writing this letter into green ink, and it was difficult to sleep to the flight.",
            "I am writing this letter by green ink, and it was difficult to sleep on the flight.",
            "I am writing this letter in green ink, and it was difficult to sleep on the flight.",
            "I am writing this letter in green ink, and it was difficult to sleep into the flight.",
          ],
          answer: 2,
          explainAr: "سؤالين حرفيين من Concentrix! الحبر ياخد IN (in green ink)، والرحلة تاخد ON (on the flight)!",
          optionExplainsAr: [
            "❌ غلطين: into green ink غلط و to the flight غلط!",
            "❌ by green ink غلط (الحبر ياخد in — مش by)!",
            "✅ صح 100%! IN green ink + ON the flight!",
            "❌ صلّحت in green ink ✅ بس وقعت في into the flight (الصح on the flight)!",
          ],
          ruleTipAr: "احفظ الـ 3: IN green ink • ON the flight • BY sea!",
        },
        {
          id: "g11q2", ruleId: "g11l1",
          prompt: "Choose the grammatically correct sentence (Concentrix Real Bank):",
          options: [
            "The number of passengers required is large, and most of the milk has gone bad.",
            "The number of passengers required has large, and most of the milk has gone bad.",
            "The number of passengers required is large, and most of the milk have gone bad.",
            "The number of passengers required are large, and most of the milk were going bad.",
          ],
          answer: 0,
          explainAr: "large صفة فتاخد IS (مش has!)، و milk غير معدود مفرد فياخد HAS (مش have)!",
          optionExplainsAr: [
            "✅ صح 100%! The number ... IS large + most of the milk HAS gone bad!",
            "❌ غلط (وقعت فيها في Run #2!): large صفة متاخدش has أبداً — الصح IS large!",
            "❌ صلّحت IS large ✅ بس milk غير معدود مفرد (HAS مش have)!",
            "❌ غلطين: The number مفرد (is) و milk مفرد (has)!",
          ],
          ruleTipAr: "الصفة تاخد IS (never has large!) • اللبن/الكيك/الأخبار = مفرد (milk has / cake is / news was)!",
        },
        {
          id: "g11q3", ruleId: "g11l1",
          prompt: "Choose the sentence with ZERO errors (Concentrix Error-Spotting):",
          options: [
            "Going for the walk every evening keeps you fit, and no child dislike ice cream.",
            "Going for a walk every evening keeps you fit, and no child dislike ice cream.",
            "Going for the walk every evening keeps you fit, and no child dislikes ice cream.",
            "Going for a walk every evening keeps you fit, and no child dislikes ice cream.",
          ],
          answer: 3,
          explainAr: "سؤالين حرفيين من Concentrix! go for A walk (مش the) + No child dislikeS (مفرد + s)!",
          optionExplainsAr: [
            "❌ غلطين: the walk (الصح a walk) + no child dislike (ناقص s)!",
            "❌ صلّحت a walk ✅ بس no child مفرد لازم dislikeS!",
            "❌ صلّحت dislikes ✅ بس go for A walk مش the walk!",
            "✅ صح 100%! Going for a walk + no child dislikes!",
          ],
          ruleTipAr: "go for A walk • No child / Nobody / Everyone + فعل آخره S!",
        },
        {
          id: "g11q4", ruleId: "g11l2",
          prompt: "Choose the 100% correct Future Tense sentence for your 6-month plan:",
          options: [
            "In the next six months, I going to improve my grammar, and I will to pass my interview.",
            "In the next six months, I am going to improve my grammar, and I will pass my interview.",
            "In the next six months, I am going to improving my grammar, and I will pass my interview.",
            "In the next six months, I am going to improve my grammar, and I will passed my interview.",
          ],
          answer: 1,
          explainAr: "I AM going to + مصدر (improve) للخطة، و I WILL + مصدر (pass) بدون to أو -ed!",
          optionExplainsAr: [
            "❌ غلطين: نسيت am قبل going to + حطيت to بعد will!",
            "✅ صح 100%! I am going to improve + I will pass!",
            "❌ غلط: بعد to لازم مصدر (improve مش improving)!",
            "❌ غلط: بعد will لازم مصدر (pass مش passed)!",
          ],
          ruleTipAr: "للمستقبل: I AM going to + مصدر (خطة) • I WILL + مصدر (وعد/نتيجة)!",
        },
        {
          id: "g11q5", ruleId: "g11l2",
          prompt: "Upgrade Amir's Day 10 Free Talk (Work from Home vs Office):",
          options: [
            "I prefer working from home because when working on-site, I hear people talking around me.",
            "I prefer work from home because when work from site, I listen the people to speak with them.",
            "I prefer working from home because when working on-site, I listen people to speak around me.",
            "I prefer to work from home because when working on-site, I hear people to talk around me.",
          ],
          answer: 0,
          explainAr: "prefer working + working on-site + hear people talking around me = جملة B2 نيتف 100%!",
          optionExplainsAr: [
            "✅ صح 100%! prefer working + working on-site + hear people talking around me!",
            "❌ فيها أخطاء Day 10: prefer work + work from site + listen the people to speak!",
            "❌ listen بتحتاج to ومش مناسبة لدوشة الخلفية — الصح hear people talking!",
            "❌ بعد hear بنقول hear someone talking (مش to talk)!",
          ],
          ruleTipAr: "hear people talking around me = بسمع الناس بتتكلم حواليا!",
        },
        {
          id: "g11q6", ruleId: "g11l2",
          prompt: "Final Lock-In — Choose the sentence with ZERO errors:",
          options: [
            "If I had know about the delay earlier, I would have stop at home to make my work.",
            "If I had known about the delay earlier, I would have stopped at home to make my work.",
            "If I had known about the delay earlier, I would have stopped at home to do my work.",
            "If I knew about the delay earlier, I was stop at home to do my work.",
          ],
          answer: 2,
          explainAr: "had KNOWN + would have STOPPED + DO my work (الشغل ياخد do مش make)!",
          optionExplainsAr: [
            "❌ 3 غلطات: had know + would have stop + make my work!",
            "❌ قربت جداً! بس الشغل ياخد DO (do my work) مش make!",
            "✅ صح 100%! had known + would have stopped + do my work!",
            "❌ ممنوع was stop (الصح would have stopped)!",
          ],
          ruleTipAr: "had KNOWN • would have STOPPED • DO my work / DO anything!",
        },
      ],
    },

    // ---------------- STAGE 4: 5 BLIND L&R + 1 UK REAL-SPEED DIALOGUE (1.0x ONLY!) ----------------
    listening: {
      memoryDrills: [
        {
          id: "mem13", audio: "audio/day11/memory/m13.mp3", voiceTag: "US Male • 8 words",
          fullText: "Did he inform his manager about the leave?",
          chunks: ["Did he inform", "his manager", "about the leave?"],
          tipAr: "اقفل الـ Live Caption! اسمعها مرة واحدة وقسّمها 3 كتل سريعة (سؤال رسمي من Concentrix!).",
        },
        {
          id: "mem14", audio: "audio/day11/memory/m14.mp3", voiceTag: "UK Female • 8 words",
          fullText: "Please keep the files in the red folder.",
          chunks: ["Please keep", "the files", "in the red folder."],
          tipAr: "وقعت منك في Run #2 (72%)! لاحظ in the red folder (مش inside old folder)!",
        },
        {
          id: "mem15", audio: "audio/day11/memory/m15.mp3", voiceTag: "UK Male • 11 words",
          fullText: "According to his friends, the house he lived in was haunted.",
          chunks: ["According to his friends,", "the house he lived in", "was haunted."],
          tipAr: "وقعت منك في Run #2 (66%)! haunted = مسكون (HAWN-tid مش Huntington!).",
        },
        {
          id: "mem16", audio: "audio/day11/memory/m16.mp3", voiceTag: "US Female • 13 words",
          fullText: "Do you have any other storage device, or is this the only one?",
          chunks: ["Do you have", "any other storage device,", "or is this", "the only one?"],
          tipAr: "سؤال رسمي من Concentrix! notice: any other storage device (مش another!).",
        },
        {
          id: "mem17", audio: "audio/day11/memory/m17.mp3", voiceTag: "UK Male • 15 words (BOSS!)",
          fullText: "Give me the details of the tour, and I will confirm if I can join you.",
          chunks: ["Give me the details", "of the tour,", "and I will confirm", "if I can join you."],
          tipAr: "تحدي 15 كلمة بلهجة بريطاني! اقسمها نصين: (details of the tour) + (I will confirm if I can join you).",
        },
      ],
      conversation: {
        title: "UK Call Center (1.0x Real Speed): BritAir Flight Delay & Rebooking",
        instructionAr: "🔥 بما إنك جبت 4/4 من إعادة واحدة في Day 10، لغينا الصوت البطيء! اسمع الحوار البريطاني بالسرعة الحقيقية (1.0x) مرة أو مرتين بس وجاوب الـ 4 أسئلة!",
        audio: "audio/day11/day11_listening_conv_uk.mp3",
        preKeywords: [
          "🎯 Radar #1: Original flight, delay length & reason",
          "🎯 Radar #2: Why Hannah MUST arrive on time (exact time!)",
          "🎯 Radar #3: New flight number, departure time, gate & voucher",
        ],
        questions: [
          {
            id: "d11lc1",
            prompt: "1. Why is flight BA-318 delayed, and for how long?",
            options: [
              "By two hours because of a technical engine check.",
              "By one hour because of late airport staff.",
              "By three hours because of heavy fog.",
              "It was canceled until Friday morning due to rain.",
            ],
            answer: 2,
            explainAr: "Oliver قال بوضوح: 'BA-318 is delayed by three hours because of heavy fog.'",
            optionExplainsAr: [
              "❌ غلط: مقالش ساعتين ولا عطل فني.",
              "❌ غلط: التأخير 3 ساعات مش ساعة واحدة.",
              "✅ صح 100%! تأخير 3 ساعات بسبب الضباب الكثيف (heavy fog).",
              "❌ غلط: الرحلة متأجلة مش ملغية للجمعة.",
            ],
          },
          {
            id: "d11lc2",
            prompt: "2. Why is Hannah especially stressed about the delay?",
            options: [
              "She has a job interview in Manchester at 6:00 PM sharp.",
              "She is missing her sister's wedding in London.",
              "She forgot her passport at home and needs extra time.",
              "She has a connecting flight to Dubai at 5:00 PM.",
            ],
            answer: 0,
            explainAr: "Hannah قالت: 'I have a job interview in Manchester at six PM sharp!'",
            optionExplainsAr: [
              "✅ صح 100%! عندها مقابلة شغل في مانشستر الساعة 6 مساءً بالظبط.",
              "❌ غلط: مفيش فرح ولا لندن (هي مسافرة من لندن لمانشستر).",
              "❌ غلط: مقالتش إنها نسيت الباسبور.",
              "❌ غلط: مفيش ترانزيت لدبي.",
            ],
          },
          {
            id: "d11lc3",
            prompt: "3. Which flight does Oliver rebook her onto, and from which gate?",
            options: [
              "Flight BA-318 at 5:30 PM from Gate 14 for a £15 fee.",
              "Flight BA-402 at 2:30 PM from Gate 4.",
              "An express train to Manchester departing at 3:15 PM.",
              "Partner flight BA-402 departing at 3:15 PM from Gate 14, free of charge.",
            ],
            answer: 3,
            explainAr: "Oliver قال: 'free of charge onto our partner flight BA-402 departing at 3:15 PM from gate 14.'",
            optionExplainsAr: [
              "❌ غلط: BA-318 دي الرحلة القديمة، والـ £15 قسيمة أكل مش رسوم!",
              "❌ غلط: 2:30 PM ده معاد الرحلة القديمة، والبوابة 14 مش 4.",
              "❌ غلط: حجز لها على طيارة partner flight مش قطر.",
              "✅ صح 100%! BA-402 الساعة 3:15 PM من بوابة 14 مجاناً!",
            ],
          },
          {
            id: "d11lc4",
            prompt: "4. What extra support does Oliver add to Hannah's booking?",
            options: [
              "A free hotel night in Manchester.",
              "A £15 meal voucher plus a concise confirmation email.",
              "A 50% refund on her return ticket.",
              "A private taxi from the airport to her interview.",
            ],
            answer: 1,
            explainAr: "Oliver قال: 'I have also added a fifteen-pound meal voucher to your booking, and I will email you a concise confirmation right now.'",
            optionExplainsAr: [
              "❌ غلط: مفيش حجز فندق.",
              "✅ صح 100%! قسيمة وجبة بـ £15 + إيميل تأكيد مختصر (concise)!",
              "❌ غلط: مفيش خصم 50% على تذكرة العودة.",
              "❌ غلط: مفيش تاكسي خاص.",
            ],
          },
        ],
        transcript: [
          { speaker: "Oliver (Agent)", text: "Good afternoon, BritAir Support, Oliver speaking. How may I assist you today?", clue: false },
          { speaker: "Hannah (Customer)", text: "Hi Oliver, I just saw on the board that flight BA-318 from London to Manchester is delayed! It was supposed to leave at 2:30 PM today, Thursday.", clue: true },
          { speaker: "Oliver (Agent)", text: "Let me check that for you right away, Hannah. Yes, I sincerely apologize—BA-318 is delayed by three hours because of heavy fog.", clue: true },
          { speaker: "Hannah (Customer)", text: "Oh no! I have a job interview in Manchester at 6:00 PM sharp! If I leave three hours late, I will miss it completely.", clue: true },
          { speaker: "Oliver (Agent)", text: "I completely understand how urgent that is. I am going to rebook you free of charge onto our partner flight BA-402 departing at 3:15 PM from gate 14, so you will still arrive in plenty of time.", clue: true },
          { speaker: "Hannah (Customer)", text: "That is brilliant, thank you so much! Do I need to pay any extra fee?", clue: false },
          { speaker: "Oliver (Agent)", text: "Nothing at all. I have also added a £15 meal voucher to your booking, and I will email you a concise confirmation right now.", clue: true },
        ],
      },
    },

    // ---------------- STAGE 5: TIMED EMAIL SPRINT (4 MIN • 30+ WPM TARGET) ----------------
    writing: {
      title: "TP Email Sprint: BritAir Flight Rebooking (20 → 30+ WPM!)",
      durationSec: 240,
      targetWpm: 30,
      placeholder: "Dear Hannah,\n\nThank you for contacting BritAir Support today...",
      promptEn:
        "Write a concise follow-up email (65–100 words) to Hannah: apologize sincerely for the 3-hour delay of flight BA-318 due to heavy fog, confirm she has been rebooked free of charge on flight BA-402 departing Thursday at 3:15 PM from Gate 14, mention her £15 meal voucher, and close professionally.",
      promptAr:
        "🎯 تحدي اليوم: كسر الـ 25–30 WPM! اكتب إيميل لـ Hannah (65–100 كلمة): اعتذر عن تأخير BA-318 (3 ساعات بسبب الضباب)، أكّد الحجز المجاني الجديد على BA-402 الخميس 3:15 PM بوابة 14، واذكر قسيمة الوجبة £15. ⚠️ 3 خطوط حمراء: (1) اكتب contacting صح (مش contaction!)، (2) حرف I كابيتال + نقط (.)، (3) اختم بـ Best regards, Amir Osama (ممنوع wanna ولا Have a great day لوحدها!).",
      keywords: ["hannah", "contacting", "britair", "apologize", "318", "fog", "402", "3:15", "thursday", "gate", "14", "15", "voucher", "regards"],
      modelEmail:
        "Dear Hannah,\n\nThank you for contacting BritAir Support today. I sincerely apologize for the three-hour delay of your flight BA-318 caused by heavy fog.\n\nI am writing to confirm that you have been rebooked free of charge onto flight BA-402 departing this Thursday at 3:15 PM from Gate 14. I have also added a £15 meal voucher to your booking.\n\nPlease reply to this email if you need any further assistance. Best of luck with your interview!\n\nBest regards,\nAmir Osama",
    },

    // ---------------- STAGE 6: SPEAKING (SURGICAL — ONLY 2 VOICE NOTES = 90s!) ----------------
    speaking: {
      restNoteAr: "⚡ النظام الجراحي الجديد: لغينا الـ Shadowing الطويل (8 سطور) ومفيش مكالمة عميل النهاردة (هتكون مرتين بس في الأسبوع)! المطلوب منك ريكوردين بس (مجموعهم 90 ثانية!) — ممنوع تماماً تقرأ من ورقة في الريكورد #1!",
      audios: [
        { id: "d11_pron30", title: "1. 30-Sec Pronunciation Sniper Check (4 Lines)", descAr: "اسمع الـ 4 جمل القصيرة دول وسجّل زيهم بالظبط في الريكورد #2 (30 ثانية بس!).", src: "audio/day11/Day11_Pronunciation_Check_30s.mp3" },
        { id: "d11_lr", title: "2. BONUS — Concentrix Listen & Repeat (5 Clips, NO Caption)", descAr: "اقفل الـ Live Caption! 5 جمل رسمية من بنك Concentrix ورا كل واحدة 6 ثواني صمت تكرر فيها بصوت عالي.", src: "audio/day11/Day11_Concentrix_ListenRepeat_Drill.mp3" },
      ],
      shadowingScript: null,
      tasks: [
        {
          num: 1,
          title: "Voice 1 — Blind Free Talk (60s): خطتك للـ 6 شهور الجايين (Future Tense!)",
          descAr: "🚫 ممنوع ورقة أو سكريبت! خد 10 ثواني صمت في دماغك (3 نقط بس: هدفك في الإنجليزي + الشغل/الانترفيو + خطة القناة/البيزنس) واتكلم 60 ثانية بحرية! استخدم: I am going to... (خططك) • I will... (وعودك) • I prefer working / to work (بـ P قوية!) • وبدّل actually بـ However / Also / Finally!",
        },
        {
          num: 2,
          title: "Voice 2 — 30-Sec Pronunciation Sniper Check (4 جمل بس!)",
          descAr: "اقرأ الـ 4 جمل دول في 30 ثانية نضافة: (1) Our team blocked the charge and opened an urgent case. | (2) While we wait, your exact ticket will be delivered on Thursday. | (3) I prefer working from home for a couple of hours. | (4) We reset your compromised login and sent a concise update.",
        },
      ],
    },
  };
})(window);
