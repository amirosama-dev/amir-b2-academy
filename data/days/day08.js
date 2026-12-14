/* ============================================================================
   DAY 08 — PHASE 2 LAUNCH (PRE-DAY 08 MISTAKES CLINIC + FULL DAY 08)
   Stage 1 (Pre-Day 08): Full Day 07 Mistakes Clinic (Listening 0/4 Short Clues
     + 5 Short 4s Pronunciation Clips + Email X-Ray + 5 Surgical Traps)
   Stages 2-6 (Unlock automatically once Stage 1 is complete!):
     Vocab (6 Power Words) -> Grammar (2 Rules x 3 A/B/C/D X-Ray Traps) ->
     2-Speed Listening (0.85x Slow + 1.0x Exam) -> TP Email Sprint -> Speaking
   ============================================================================ */

(function (global) {
  "use strict";

  global.ACADEMY_DAYS = global.ACADEMY_DAYS || {};

  global.ACADEMY_DAYS[8] = {
    day: 8,
    phase: 2,
    badge: "PHASE 2 LAUNCH • DAY 08",
    title: "Pre-Day 08 Mistakes Clinic + Plan Upgrade & 2-Speed Listening",
    subtitleAr: "أولاً: عيادة تصحيح أخطاء Day 07 (أخطاء الاستماع + 5 مقاطع نطق قصيرة 4 ثواني + تصحيح الإيميل)، وأول ما تخلصها يفتحلك Day 08 بالكامل تلقائياً!",
    estimatedMin: "25–35 min (Silent) + Voice Tasks",
    targetsAr: [
      "عيادة ما قبل Day 08: قفل أخطاء الاستماع 0/4 + 5 مقاطع نطق قصيرة + تصحيح الإيميل",
      "6 كلمات Concentrix جديدة (DISTRACTED, INDUSTRIOUS, OBSCURE, DEPLETED, COMPRISE, PROCRASTINATE)",
      "قاعدتين جرامر بـ X-Ray كامل: (While vs During + should have V3) و (-ed/-ing + bought)",
      "استماع ذكي بسرعتين (0.85x واضح + 1.0x سرعة الامتحان) + إيميل NovaTel فوق 30 WPM",
    ],

    // ---------------- STAGE 1: PRE-DAY 08 FULL RESCUE CLINIC ----------------
    fixMistakes: {
      title: "Pre-Day 08 Clinic: Fix Day 07 Mistakes First",
      subtitleAr: "قبل ما نبدأ أي كلمة جديدة في Day 08 — هنقفّل كل أخطاء Day 07 في 3 خطوات سريعة بمقاطع صوت قصيرة (4 ثواني لكل نقطة) بدون ريكورد طويل ممل!",

      // Step 1: Day 07 Listening (0/4) Rescue — 4 short 4–6 sec clue clips!
      listeningRescue: [
        {
          id: "d7lr1",
          num: 1,
          questionTag: "Day 07 Q1 • Venue Clue (5s Clip)",
          audio: "audio/day08/clinic/d7_clue1.mp3",
          spokenLine: "Hi Nadia, before you head downtown to meet the cloud software vendor, do you have a minute? Message me once you are back at the office.",
          cluePhrase: "head downtown ... once you are back at the office",
          prompt: "اسمع الـ 5 ثواني دول بس — الاجتماع ده فين بالظبط؟",
          options: [
            "Online video call from Nadia's desk",
            "Outside her company's premises (downtown)",
            "Inside David's office right now",
          ],
          answer: 1,
          earTipAr: "لما تسمع 'head downtown' (نازلة وسط البلد) + 'back at the office' (لما ترجعي المكتب) ⬅️ يبقى 100% الاجتماع برا مقر الشركة! في Concentrix مش هيقولك 'outside' صريحة، هيقولك كلمة بتدل عليها.",
        },
        {
          id: "d7lr2",
          num: 2,
          questionTag: "Day 07 Q2 • Why Not Sign Today? (5s Clip)",
          audio: "audio/day08/clinic/d7_clue2.mp3",
          spokenLine: "Hold off on signing anything today. Their response time during last month's outage was unacceptable, so let us compare two other providers first.",
          cluePhrase: "response time ... unacceptable + compare two other providers",
          prompt: "اسمع الـ 5 ثواني — ليه David مش عاوزها تمضي النهاردة؟",
          options: [
            "Because the vendor refused to offer a discount",
            "Because their outage response was poor & he wants to compare other providers first",
            "Because Nadia forgot the pricing sheet",
          ],
          answer: 1,
          earTipAr: "كلمة 'Hold off' = استنّي متمضيش دلوقتي! ولقط الكلمتين الذهبيتين: 'outage was unacceptable' + 'compare two other providers'.",
        },
        {
          id: "d7lr3",
          num: 3,
          questionTag: "Day 07 Q3 • Specific Request (4s Clip)",
          audio: "audio/day08/clinic/d7_clue3.mp3",
          spokenLine: "Promises are easy during a sales pitch. Ask them to put a written service guarantee in the contract draft.",
          cluePhrase: "put a written service guarantee in the contract draft",
          prompt: "اسمع الـ 4 ثواني — David طلب منها تطلب إيه من الشركة؟",
          options: [
            "A 25% emergency discount",
            "A written service guarantee in the contract draft",
            "Immediate cancellation of all accounts",
          ],
          answer: 1,
          earTipAr: "دايماً في سؤال 'What does X ask Y to do?' ودنك بتستنى الفعل 'Ask them to...' واللي بعده بالظبط هو الإجابة: written service guarantee!",
        },
        {
          id: "d7lr4",
          num: 4,
          questionTag: "Day 07 Q4 • Manager's Attitude (4s Clip)",
          audio: "audio/day08/clinic/d7_clue4.mp3",
          spokenLine: "Take clear notes during the meeting, request quotes from two competitors, and message me once you are back.",
          cluePhrase: "Take clear notes ... request quotes ... message me",
          prompt: "من نبرة صوته والخطوات الواضحة دي — أسلوب David مع Nadia عامل إزاي؟",
          options: [
            "Indifferent and uninterested (مش مهتم)",
            "Angry and blaming Nadia (متعصب ويلومها)",
            "Strategic and guiding her clearly (بيوجّهها بوضوح)",
          ],
          answer: 2,
          earTipAr: "لما المدير يدي 3 خطوات منظمة بهدوء (خدي ملاحظات + اطلبي عروض + ابعتيلي) ⬅️ نبرته دائماً 'Guiding clearly' (بيوجّه بوضوح) مش Indifferent!",
        },
      ],

      // Step 2: 5 Ultra-Short Pronunciation & Phrase Mini-Clips (3–5 sec each!)
      pronDrills: [
        {
          id: "pr1",
          tag: "SOUND FIX #1 • 4 SEC CLIP",
          title: "offer (F) ≠ over (V)",
          wrongText: "I can OVER you...",
          rightText: "We OFFER free support. We OFFER a better plan.",
          audio: "audio/day08/clinic/pron_offer.mp3",
          tipAr: "سنّانك اللي فوق على شفتك اللي تحت وهواء ناعم (F) بدون ذبذبة في الحنجرة: OF-fer (مش O-ver!).",
        },
        {
          id: "pr2",
          tag: "SOUND FIX #2 • 5 SEC CLIP",
          title: "Prefer & PrePare (Strong P, NOT B!)",
          wrongText: "stay brefer / brebare",
          rightText: "Which plan do you PREFER? I will PREPARE your summary.",
          audio: "audio/day08/clinic/pron_prefer_prepare.mp3",
          tipAr: "طلّع نفخة هواء قوية في الـ P: Pre-FER / Pre-PARE (في Prepare فيه اتنين P — الاتنين بهواء!).",
        },
        {
          id: "pr3",
          tag: "PAST STRUCTURE FIX • 4 SEC CLIP",
          title: "Subject + should have + V3",
          wrongText: "should the waiter upselling...",
          rightText: "The waiter SHOULD HAVE OFFERED salad with the meal.",
          audio: "audio/day08/clinic/pron_should_have.mp3",
          tipAr: "احفظ القالب ده زي اسمك للقصص: (الشخص) + should have + (التصريف التالت V3) — ممنوع تبدأ بـ should ولا تحط ing!",
        },
        {
          id: "pr4",
          tag: "MEANING + CONNECTOR FIX • 5 SEC CLIP",
          title: "While (+ جملة) & deliver ≠ receive",
          wrongText: "During the driver come to receive my order",
          rightText: "WHILE the driver is coming to DELIVER my order, I wait and RECEIVE it.",
          audio: "audio/day08/clinic/pron_while_deliver.mp3",
          tipAr: "المندوب هو اللي بيعمل DELIVER (بيوصّل)، وأنت العميل بتعمل RECEIVE (بتستلم)! ورابط الجملة الكاملة هو WHILE مش During.",
        },
        {
          id: "pr5",
          tag: "FREE TALK CLEANUP • 4 SEC CLIP",
          title: "an app • if I order • to deliver",
          wrongText: "a application / if I am order / to delivery",
          rightText: "I open AN APP. IF I ORDER food, the driver comes TO DELIVER it.",
          audio: "audio/day08/clinic/pron_freetalk.mp3",
          tipAr: "3 أخطاء صغيرة بتطير درجات سهلة: (an app) مش a، و (if I order) بدون am، و (to deliver) فعل مش اسم delivery!",
        },
      ],

      // Email Before/After X-Ray shown right inside Step 3
      emailXray: {
        wrongSnippet: "About you accoumt we berifed her details,unlocked her account,saved her security updatesand confirmed her replacement card will be delivered tomorrow ... Thank you for calling ABS Support",
        rightSnippet: "I sincerely apologize for the delay regarding YOUR MetroPay account (#MP-7740). We verified YOUR details, saved YOUR security updates, and unlocked YOUR account. Your replacement card will be delivered tomorrow. Best regards, Amir Osama",
        bulletsAr: [
          "1️⃣ لما تكتب 'Dear Sarah,' أنت بتكلمها هي مباشرة ⬅️ قول YOUR account / YOUR details (مش her! كلمة her كانت مكتوبة في وصف السؤال بس).",
          "2️⃣ خد 15 ثانية مراجعة إملائية قبل Submit: accoumt ⬅️ account • berifed ⬅️ verified • updatesand ⬅️ updates and • حط مسافة بعد كل فاصلة ونقطة في آخر كل جملة.",
          "3️⃣ اسم الشركة في الإيميل كان MetroPay مش ABS Support! وختام الإيميل 'Best regards,' مش 'Thank you for calling' (ده إيميل مش مكالمة!).",
        ],
      },

      // Step 3: 5 Surgical Fix Traps (ALL with full A/B/C/D X-Ray!)
      quiz: [
        {
          id: "fm1",
          tag: "TRAP 1 • VOICE PRONUNCIATION & WORD CHOICE",
          prompt: "Choose the completely correct Call Center sentence:",
          options: [
            "We can over you a better plan if you brefer.",
            "We can offer you a better plan if you prefer.",
            "We can offer to you a better plan if you are prefer.",
            "We can over to you a better plan if you prefer.",
          ],
          answer: 1,
          optionExplainsAr: [
            "❌ غلط: 'over' معناها (فوق/انتهى) مش (يعرض)، و 'brefer' خطأ نطق وإملاء!",
            "✅ صح 100%! 'offer you' (يعرض عليك — بدون to) + 'if you prefer' (لو تفضّل — بدون are).",
            "❌ غلط مرتين: بعد offer بنقول 'offer you' مباشرة بدون 'to'، و 'if you are prefer' غلط زي 'if I am order'!",
            "❌ غلط لأن 'over' مش فعل العرض، وكمان 'to' زيادة.",
          ],
          ruleTipAr: "لقطة فورية: I can OFFER you... (F ناعمة) • If you PREFER... (P قوية بدون are!).",
        },
        {
          id: "fm2",
          tag: "TRAP 2 • RESTAURANT STORY FIX (SHOULD HAVE + V3)",
          prompt: "Fix Amir's Day 07 restaurant sentence: \"The waiter didn't offer salad with my meal.\"",
          options: [
            "Should the waiter upselling salad with my meal.",
            "The waiter should offering salad with my meal.",
            "The waiter should have offered salad with my meal.",
            "The waiter should had offered salad with my meal.",
          ],
          answer: 2,
          optionExplainsAr: [
            "❌ غلط: لما تبدأ بـ Should تبقى سؤال مش جملة خبرية! وكمان بعد should ممنوع ing.",
            "❌ غلط: بعد should ييجي مصدر بس (should offer = دلوقتي)، لكن إحنا بنلومه على حاجة حصلت في الماضي!",
            "✅ صح 100%! القاعدة الذهبية لندم/لوم الماضي: الفاعل (The waiter) + should have + التصريف التالت (offered).",
            "❌ غلط: بعد should ييجي (have) دايماً — ممنوع أبداً تقول 'should had'!",
          ],
          ruleTipAr: "احفظ القالب ده لقصة Day 08: [Person] + should have + [V3] (مثلاً: They should have informed me earlier).",
        },
        {
          id: "fm3",
          tag: "TRAP 3 • TALABAT FIX (WHILE vs DURING + DELIVER vs RECEIVE)",
          prompt: "Choose the natural, accurate sentence about waiting for a food delivery:",
          options: [
            "During the driver is coming to receive my order, I wait at home.",
            "While the driver is coming to deliver my order, I wait at home.",
            "During the driver coming to deliver my order, I wait at home.",
            "While the delivery, the driver receives my food at home.",
          ],
          answer: 1,
          optionExplainsAr: [
            "❌ غلط مرتين: 'During' مينفعش ييجي بعدها جملة كاملة (فاعل + فعل)، وكمان المندوب بيعمل deliver مش receive!",
            "✅ صح 100%! 'While' + جملة كاملة (the driver is coming) + الفعل الصح للمندوب (to deliver) = 10/10.",
            "❌ غلط: 'During' بيجي بعدها اسم بس (During the delivery) مش جملة كاملة فيها فاعل وفعل.",
            "❌ غلط مرتين: 'While' مش بيجي بعدها اسم لوحده (During the delivery هي الصح)، وكمان المندوب مش بيستلم — أنت اللي بتستلم!",
          ],
          ruleTipAr: "معادلة مقفولة: WHILE + فاعل وفعل (While the driver is coming) | DURING + اسم بس (During the call / During the shift).",
        },
        {
          id: "fm4",
          tag: "TRAP 4 • FREE TALK CLEANUP (AN / IF I ORDER / TO DELIVER)",
          prompt: "Choose the sentence with ZERO small slips:",
          options: [
            "I open a application, and if I am order food, the driver comes to delivery it.",
            "I open an app, and if I order food, the driver comes to delivery it.",
            "I open an app, and if I order food, the driver comes to deliver it.",
            "I open an app, and if I am order food, the driver comes to deliver it.",
          ],
          answer: 2,
          optionExplainsAr: [
            "❌ فيها الـ 3 غلطات: 'a application' (المفروض an)، 'if I am order' (بدون am)، 'to delivery' (اسم مش فعل!).",
            "❌ صلّحت اتنين ووقعت في التالتة: 'to delivery' غلط لأن delivery اسم (التوصيل)، وبعد to لازم فعل (to deliver).",
            "✅ صح 100%! an app (قبل حرف متحرك) + if I order (مضارع بسيط نضيف) + to deliver (to + فعل في المصدر).",
            "❌ غلط بسبب 'if I am order' — ممنوع تحط am قبل فعل في المصدر! قول 'if I order' مباشرة.",
          ],
          ruleTipAr: "شيك سريع على أي جملة Free Talk: (an + a/e/i/o/u) • (I order بدون am) • (to + فعل مش اسم!).",
        },
        {
          id: "fm5",
          tag: "TRAP 5 • DAY 07 EMAIL PERSPECTIVE & CLOSING RESCUE",
          prompt: "You are writing a follow-up email starting with 'Dear Sarah,' for MetroPay. Which sentence is 100% correct?",
          options: [
            "We verified her details and unlocked her account. Thank you for calling ABS Support.",
            "We verified your details and unlocked your account. Thank you for calling MetroPay.",
            "I apologize for the delay. We verified your details and unlocked your account. Best regards, Amir.",
            "About you accoumt, we berifed her details and unlocked her account. Thanks.",
          ],
          answer: 2,
          optionExplainsAr: [
            "❌ غلطين كبار: استخدمت 'her' كأنك بتتكلم عن شخص غايب مش بتخاطب Sarah، وكمان 'Thank you for calling' وشركة غلط (ABS)!",
            "❌ نص صح: 'your' و 'MetroPay' صح ✅، بس في الإيميل ما بنقولش 'Thank you for calling' — دي جملة مكالمة تليفون!",
            "✅ صح 100%! اعتذار واضح + مخاطبة مباشرة بـ 'your' + نقط بين الجمل + ختام إيميل احترافي 'Best regards,'.",
            "❌ أخطاء إملائية (accoumt / berifed) + خطأ ضمير (her بدل your) + بدون اعتذار.",
          ],
          ruleTipAr: "قاعدة إيميلات TP الذهبية: اقرأ السؤال واعكس كل his/her لـ YOUR + راجع الإملاء 15 ثانية قبل Submit!",
        },
      ],
    },

    // ---------------- STAGE 2: VOCABULARY (6 POWER WORDS = 2 SETS × 3 WORDS) ----------------
    vocab: {
      sets: [
        {
          id: "d8_set1",
          num: 1,
          title: "Set 1: Concentrix Context & Antonym Core",
          titleAr: "المجموعة 1: DISTRACTED • INDUSTRIOUS • OBSCURE",
          wordIds: ["v08_distracted", "v08_industrious", "v08_obscure"],
          quizIds: ["v8q1", "v8q2", "v8q3"],
        },
        {
          id: "d8_set2",
          num: 2,
          title: "Set 2: Concentrix B2/C1 Action & Supply Core",
          titleAr: "المجموعة 2: DEPLETED • COMPRISE • PROCRASTINATE",
          wordIds: ["v08_depleted", "v08_comprise", "v08_procrastinate"],
          quizIds: ["v8q4", "v8q5", "v8q6"],
        },
      ],
      words: [
        {
          id: "v08_distracted",
          word: "DISTRACTED",
          phonetic: "dis-TRAK-tid",
          pos: "Adjective",
          audio: "audio/day08/vocab/distracted.mp3",
          shortAr: "مشتّت الذهن",
          meaningAr: "فقد تركيزه بسبب حاجة شغلت باله أو قطعت حبل أفكاره",
          meaningEn: "Unable to concentrate because attention is drawn away.",
          exampleEn: "Human beings get easily distracted by materialistic pleasures.",
          exampleAr: "البشر بيتشتتوا بسهولة بسبب المغريات المادية.",
          synonym: "Unfocused",
          antonym: "Focused",
          examStem: "Select the most accurate word: \"Human beings get easily _____ by materialistic pleasures.\" ➜ distracted",
          hookAr: "دي الكلمة اللي وقعت فيها في المحاكي! أول ما تشوف 'get easily ____ by' ⬅️ distracted فوراً.",
        },
        {
          id: "v08_industrious",
          word: "INDUSTRIOUS",
          phonetic: "in-DUS-tree-us",
          pos: "Adjective",
          audio: "audio/day08/vocab/industrious.mp3",
          shortAr: "نشيط ومجتهد في شغله",
          meaningAr: "شخص شغّيل بجد ومثابرة دايماً — عكس كسول (Lazy) تماماً!",
          meaningEn: "Diligent, hardworking, and consistently productive.",
          exampleEn: "He is an industrious agent who resolves complex tickets quickly.",
          exampleAr: "هو موظف مجتهد ونشيط بيحل التذاكر الصعبة بسرعة.",
          synonym: "Hardworking",
          antonym: "Lazy",
          examStem: "Trap from Concentrix: \"Monika is quite intelligent BUT rather _____.\" ➜ lazy (NOT industrious — 'but' flips positive to negative!)",
          hookAr: "خدعة الامتحان: Industrious = مجتهد (إيجابي زي intelligent)، فلما الجملة فيها 'BUT' (لكن) يبقى عايزين العكس = LAZY!",
        },
        {
          id: "v08_obscure",
          word: "OBSCURE",
          phonetic: "ub-SKYOOR",
          pos: "Adjective",
          audio: "audio/day08/vocab/obscure.mp3",
          shortAr: "غامض / غير واضح",
          meaningAr: "حاجة مش واضحة أو غير معروفة وصعب فهمها",
          meaningEn: "Not clear, uncertain, or hard to understand.",
          exampleEn: "The contract included obscure legal terms that confused customers.",
          exampleAr: "العقد كان فيه شروط قانونية غامضة لخبطت العملاء.",
          synonym: "Unclear",
          antonym: "Obvious",
          examStem: "Choose the closest ANTONYM (opposite meaning) for: OBSCURE ➜ Clear / Obvious",
          hookAr: "Obscure = ضبابي وغامض (Unclear) ⬅️ عكسها Obvious / Clear (واضح زي الشمس).",
        },
        {
          id: "v08_depleted",
          word: "DEPLETED",
          phonetic: "di-PLEE-tid",
          pos: "Adjective / Verb",
          audio: "audio/day08/vocab/depleted.mp3",
          shortAr: "مُستنفَذ / خلصان",
          meaningAr: "الكمية أو المخزون أو الطاقة خلصت وفضيت تماماً",
          meaningEn: "Used up completely; greatly reduced in supply or energy.",
          exampleEn: "Our store inventory was completely depleted during the holiday sale.",
          exampleAr: "مخزون المحل بتاعنا خلص بالكامل خلال عروض الإجازة.",
          synonym: "Exhausted",
          antonym: "Replenished",
          examStem: "Choose the closest SYNONYM (same meaning) for: DEPLETED ➜ Exhausted / Drained",
          hookAr: "افتكرها بكلمة DE-LETE (مسح/فضّى) ⬅️ Depleted = خلصان ومستنفذ (Exhausted)!",
        },
        {
          id: "v08_comprise",
          word: "COMPRISE",
          phonetic: "kum-PRYZ",
          pos: "Verb",
          audio: "audio/day08/vocab/comprise.mp3",
          shortAr: "يتكون من / يشمل",
          meaningAr: "يحتوي على أو بيتكوّن من عدة أجزاء (بدون of بعده!)",
          meaningEn: "To consist of or be made up of specific parts.",
          exampleEn: "The training program comprises four core communication modules.",
          exampleAr: "البرنامج التدريبي بيتكون من أربع وحدات أساسية للتواصل.",
          synonym: "Include",
          antonym: "Exclude",
          examStem: "Choose the closest SYNONYM (same meaning) for: COMPRISE ➜ Consist of / Include",
          hookAr: "Comprise = يتكون من / يشمل (Include) ⬅️ عكسها Exclude (يستبعد).",
        },
        {
          id: "v08_procrastinate",
          word: "PROCRASTINATE",
          phonetic: "pro-KRAS-ti-nayt",
          pos: "Verb",
          audio: "audio/day08/vocab/procrastinate.mp3",
          shortAr: "يُماطل / يأجّل الشغل",
          meaningAr: "يأجل حاجة مهمة لبكرة وبعده بدون داعي لحد ما الوقت يضيع",
          meaningEn: "To delay or postpone doing something that needs attention.",
          exampleEn: "Do not procrastinate on urgent customer callbacks.",
          exampleAr: "ماتأجلش وتماطل في مكالمات المتابعة العاجلة للعملاء.",
          synonym: "Postpone",
          antonym: "Act promptly",
          examStem: "Choose the closest SYNONYM (same meaning) for: PROCRASTINATE ➜ Delay / Postpone",
          hookAr: "المماطلة والتسويف = Postpone / Delay ⬅️ عكسها Act promptly (يتصرف فوراً).",
        },
      ],
      quiz: [
        {
          id: "v8q1", wordId: "v08_distracted", type: "CONTEXT",
          prompt: "Human beings get easily ________ by materialistic pleasures.",
          options: ["intelligent", "distracted", "industrious", "replenished"], answer: 1,
          explainAr: "البشر بيتشتتوا بسهولة (get easily distracted) — دي نفس جملة محاكي Concentrix!",
        },
        {
          id: "v8q2", wordId: "v08_industrious", type: "ANTONYM (opposite meaning)",
          prompt: "Choose the closest ANTONYM (opposite meaning) for: INDUSTRIOUS",
          options: ["Hardworking", "Diligent", "Lazy", "Active"], answer: 2,
          explainAr: "السؤال طالب ANTONYM (العكس)! Industrious = مجتهد ونشيط ⬅️ عكسها Lazy (كسول).",
        },
        {
          id: "v8q3", wordId: "v08_obscure", type: "ANTONYM (opposite meaning)",
          prompt: "Choose the closest ANTONYM (opposite meaning) for: OBSCURE",
          options: ["Unclear", "Hidden", "Obvious", "Confusing"], answer: 2,
          explainAr: "Obscure = غامض ومش واضح ⬅️ العكس (Antonym) هو Obvious (واضح تماماً).",
        },
        {
          id: "v8q4", wordId: "v08_depleted", type: "SYNONYM (same meaning)",
          prompt: "Choose the closest SYNONYM (same meaning) for: DEPLETED",
          options: ["Exhausted", "Replenished", "Increased", "Expanded"], answer: 0,
          explainAr: "Depleted = مُستنفذ وخلصان = Exhausted (مش Replenished اللي معناها متجدد ومليان!).",
        },
        {
          id: "v8q5", wordId: "v08_comprise", type: "SYNONYM (same meaning)",
          prompt: "Choose the closest SYNONYM (same meaning) for: COMPRISE",
          options: ["Exclude", "Remove", "Include", "Cancel"], answer: 2,
          explainAr: "Comprise = يشمل / يتكون من = Include / Consist of.",
        },
        {
          id: "v8q6", wordId: "v08_procrastinate", type: "SYNONYM (same meaning)",
          prompt: "Choose the closest SYNONYM (same meaning) for: PROCRASTINATE",
          options: ["Complete", "Postpone", "Accelerate", "Confirm"], answer: 1,
          explainAr: "Procrastinate = يماطل ويأجل = Postpone / Delay!",
        },
      ],
    },

    // ---------------- STAGE 3: GRAMMAR SNIPER (2 CORE RULES × 3 TRAPS = 6) ----------------
    grammar: {
      lessons: [
        {
          id: "g8l1",
          badge: "ROUND 1 • PHASE 2 GRAMMAR RULE #1",
          title: "While (+ Clause) vs During (+ Noun) & 'Subject + should have + V3'",
          wrongEx: "During I was working... / Should they calling me earlier.",
          rightEx: "WHILE I was working... / DURING my shift... / They SHOULD HAVE CALLED me.",
          explainAr: "قاعدتين هيفرقوا في كلامك الحر واختبار Concentrix فوراً: (1) WHILE وراها جملة كاملة فيها فاعل وفعل، أما DURING وراها اسم بس! (2) لوم أو ندم في الماضي = الفاعل + should have + التصريف التالت (V3).",
          deepBulletsAr: [
            "🔍 اختبار الـ 2 ثانية لـ While vs During: بص على اللي بعد النقط — لو فيه فعل (is coming / was talking / I check) ⬅️ WHILE فوراً! لو اسم بس بدون فعل (the call / the shift / the meeting) ⬅️ DURING!",
            "🔍 اختبار should have + V3: الترتيب ثابت لا يتغير في الجملة الخبرية: [الفاعل] + should have + [التصريف التالت: offered / informed / sent / checked].",
            "🔍 ممنوع أبداً تحط (should + ing) أو (should had) أو تبدأ الجملة بـ Should إلا لو بتسأل سؤال!",
          ],
        },
        {
          id: "g8l2",
          badge: "ROUND 2 • PHASE 2 GRAMMAR RULE #2",
          title: "-ed Feelings vs -ing Things & Clean Past Forms (bought / felt / faced)",
          wrongEx: "I felt exciting / I buyed a router / The story was amazed",
          rightEx: "I felt EXCITED / I BOUGHT a router / The story was AMAZING",
          explainAr: "فرق بسيط بيفرق B1 من B2 في ثانية: الصفات اللي آخرها (-ed) توصف إحساس الشخص (أنا حاسس بإيه)، أما (-ing) توصف الشيء أو الموقف اللي سبّب الإحساس! والماضي من buy هو bought (مفيش buyed!).",
          deepBulletsAr: [
            "🔍 قاعدة الشخص vs الشيء: I felt EXCITED / frustrated / bored / tired (إحساسي أنا = -ed) — لكن The movie / call / job was EXCITING / frustrating / boring / tiring (الموقف نفسه = -ing).",
            "🔍 أفعال شاذة لا تقبل -ed أبداً: buy ⬅️ BOUGHT • understand ⬅️ UNDERSTOOD • feel ⬅️ FELT • tell ⬅️ TOLD.",
            "🔍 لو الجملة ماضي ومنتهي (yesterday / last week / last month) كل الأفعال في القصة لازم تقفل ماضي مع بعض بدون ما تنط لمضارع فجأة!",
          ],
        },
      ],
      quiz: [
        {
          id: "g8q1", ruleId: "g8l1",
          prompt: "Choose the grammatically correct sentence:",
          options: [
            "During I check your billing usage, please stay on the line.",
            "While I check your billing usage, please stay on the line.",
            "While the billing check, please stay on the line.",
            "During you staying on the line, I check your usage.",
          ],
          answer: 1,
          explainAr: "بعد النقط فيه فاعل وفعل (I check) ⬅️ يبقى نستخدم WHILE مش During!",
          optionExplainsAr: [
            "❌ غلط لأن 'I check' جملة كاملة فيها فاعل وفعل، و During مينفعش ييجي وراها جملة — لازم اسم بس!",
            "✅ صح 100%! 'While' + فاعل وفعل (I check your billing usage) = جملة كول سنتر نيتف سليمة.",
            "❌ غلط لأن 'the billing check' اسم فقط بدون فعل، فكان لازم نستخدم 'During' مش 'While'!",
            "❌ غلط مرتين: During قبل جملة، وكمان 'you staying' ناقصها فعل مساعد 'are'!",
          ],
          ruleTipAr: "لقطة فورية: While I check / While you wait (فيها فعل!) vs During the call / During the meeting (اسم فقط!).",
        },
        {
          id: "g8q2", ruleId: "g8l1",
          prompt: "Choose the grammatically correct sentence:",
          options: [
            "Please take clear notes while the team meeting.",
            "Please take clear notes during the team meeting.",
            "Please take clear notes during the manager speaks.",
            "Please take clear notes while the meeting's end.",
          ],
          answer: 1,
          optionExplainsAr: [
            "❌ غلط لأن 'the team meeting' اسم فقط بدون فعل — While تحتاج جملة فيها فعل!",
            "✅ صح 100%! 'during' + اسم فقط ('the team meeting') = قاعدة سليمة 100%.",
            "❌ غلط لأن 'the manager speaks' جملة كاملة فيها فاعل وفعل — فالمفروض 'while' مش 'during'!",
            "❌ غلط لأن 'the meeting's end' اسم بدون فعل — فمينفعش مع While.",
          ],
          ruleTipAr: "أي اسم فترة زمنية (the meeting / the outage / the shift / the weekend) ياخد DURING!",
        },
        {
          id: "g8q3", ruleId: "g8l1",
          prompt: "The courier arrived two hours late without calling. Choose the best B2 response:",
          options: [
            "Should the courier calling me before arriving.",
            "The courier should had called me before arriving.",
            "The courier should have called me before arriving.",
            "The courier should to call me before arriving.",
          ],
          answer: 2,
          optionExplainsAr: [
            "❌ غلط: بدأت بـ Should فقلبتها سؤال، وكمان 'calling' غلط بعد should!",
            "❌ غلط: بعد should ييجي دائماً 'have' — ممنوع تماماً تقول 'should had'!",
            "✅ صح 100%! الفاعل (The courier) + should have + التصريف التالت (called) = جملة B2 مثالية للوم الماضي.",
            "❌ غلط لأن الأفعال الناقصة (should/must/can) ممنوع ييجي بعدها 'to'!",
          ],
          ruleTipAr: "قالب لوم الماضي الثابت: [Subject] + should have + [V3] (called / offered / checked / explained).",
        },
        {
          id: "g8q4", ruleId: "g8l2",
          prompt: "Choose the grammatically correct sentence:",
          options: [
            "I felt very exciting when the manager offered me the job.",
            "I felt very excited when the manager offered me the job.",
            "The job offer was very excited for my whole family.",
            "I am feeling excited when the manager offered me the job yesterday.",
          ],
          answer: 1,
          optionExplainsAr: [
            "❌ غلط! 'exciting' توصف الشيء المثير مش إحساس الشخص — لما تقول 'I felt' لازم تختار -ed!",
            "✅ صح 100%! 'I felt excited' (إحساسي أنا = -ed) + 'offered' (ماضي سليم متناسق مع felt).",
            "❌ غلط لأن 'The job offer' (عرض الشغل) شيء مش إنسان! والشيء بياخد -ing ⬅️ 'The job offer was exciting'.",
            "❌ غلط في الزمن: 'am feeling' مضارع مستمر، لكن 'offered ... yesterday' ماضي منتهي!",
          ],
          ruleTipAr: "لقطة فورية: I felt EXCITED (شخص) • The news was EXCITING (شيء)!",
        },
        {
          id: "g8q5", ruleId: "g8l2",
          prompt: "Choose the grammatically correct sentence:",
          options: [
            "Yesterday I buyed a new router because the old one stopped working.",
            "Yesterday I bought a new router because the old one stopped working.",
            "Yesterday I was bought a new router because the old one stop working.",
            "Yesterday I buy a new router because the old one stopped working.",
          ],
          answer: 1,
          optionExplainsAr: [
            "❌ غلط: مفيش كلمة اسمها 'buyed' في الإنجليزي! الفعل buy شاذ والماضي بتاعه bought.",
            "✅ صح 100%! 'bought' (ماضي buy الصحيح) + 'stopped' (ماضي متناسق مع Yesterday).",
            "❌ غلطين: 'was bought' معناها (أنا اتشريت!) مبني للمجهول غلط، وكمان 'stop' مضارع مش ماضي!",
            "❌ غلط لأن 'Yesterday' بتقفل الجملة في الماضي، فمينفعش 'buy' في المضارع.",
          ],
          ruleTipAr: "احفظ الـ 4 ماضي دول زي اسمك: buy ⬅️ bought • feel ⬅️ felt • understand ⬅️ understood • eat ⬅️ ate.",
        },
        {
          id: "g8q6", ruleId: "g8l2",
          prompt: "Choose the sentence where BOTH feelings and tense are 100% accurate:",
          options: [
            "The delay was very frustrated, so the customer felt annoying.",
            "The delay was very frustrating, so the customer felt annoyed.",
            "The delay was very frustrating, so the customer felt annoying.",
            "The delay was very frustrated, so the customer felt annoyed.",
          ],
          answer: 1,
          optionExplainsAr: [
            "❌ عكست الاتنين! التأخير شيء ⬅️ ياخد -ing (frustrating)، والعميل شخص ⬅️ ياخد -ed (annoyed).",
            "✅ صح 100%! التأخير (شيء = frustrating) ⬅️ فـ العميل (شخص = felt annoyed).",
            "❌ النص الأول صح ✅، لكن 'the customer felt annoying' معناها العميل حس إنه هو شخص مزعج مش متضايق!",
            "❌ النص التاني صح ✅، لكن التأخير مش إنسان عشان يبقى frustrated — التأخير 'frustrating'!",
          ],
          ruleTipAr: "القاعدة الذهبية: الموقف (Thing) = -ing (frustrating / confusing / tiring) • الإنسان (Person) = -ed (frustrated / confused / tired)!",
        },
      ],
    },

    // ---------------- STAGE 4: LISTENING & 5S MEMORY (2-SPEED DIALOGUE UPGRADE!) ----------------
    listening: {
      memoryDrills: [
        {
          id: "mem4", audio: "audio/day08/memory/m4.mp3", voiceTag: "US Female • 11 words",
          fullText: "The number of visitors to the website has been increasing steadily.",
          chunks: ["The number of visitors", "to the website", "has been increasing", "steadily."],
          tipAr: "افتكر قاعدة Day 07! 'The number of...' مفرد ⬅️ HAS been increasing steadily.",
        },
        {
          id: "mem5", audio: "audio/day08/memory/m5.mp3", voiceTag: "UK Female • 11 words",
          fullText: "I take full responsibility for every unanswered question on this call.",
          chunks: ["I take full responsibility", "for every", "unanswered question", "on this call."],
          tipAr: "قسّمها كتلتين: (I take full responsibility) + (for every unanswered question on this call).",
        },
        {
          id: "mem6", audio: "audio/day08/memory/m6.mp3", voiceTag: "US Female • 11 words",
          fullText: "We can upgrade your monthly plan today with zero activation fees.",
          chunks: ["We can upgrade", "your monthly plan today", "with zero", "activation fees."],
          tipAr: "جملة كول سنتر ذهبية! احفظ كتلة (with zero activation fees).",
        },
      ],
      conversation: {
        title: "Call Center Dialogue: NovaTel Plan Upgrade (Sam & Mona)",
        instructionAr: "💡 التطوير الجديد للاستماع: اقرأ الكلمات المفتاحية والـ 4 أسئلة الأول، اسمع بـ 🐢 0.85x لو عايز تسخّن ودنك، وبعدها اسمع بـ ⚡ 1.0x سرعة الامتحان وجاوب!",
        audioSlow: "audio/day08/day08_listening_conv_slow.mp3",
        audio: "audio/day08/day08_listening_conv_natural.mp3",
        preKeywords: [
          "🎯 Radar #1: Why Mona's speed slows down",
          "🎯 Radar #2: What Mona was worried about paying",
          "🎯 Radar #3: When speed starts vs When router arrives",
        ],
        questions: [
          {
            id: "d8lc1",
            prompt: "1. Why does Mona's internet speed slow down every evening?",
            options: [
              "Her Wi-Fi router is broken and needs repair.",
              "She hits her Basic Plan monthly data limit by the 20th of each month.",
              "NovaTel shuts down service every night for maintenance.",
              "She forgot to pay her $25 monthly bill.",
            ],
            answer: 1,
            explainAr: "Sam قالها بوضوح: 'Looking at your usage, you hit your monthly limit by the twentieth of every month.'",
            optionExplainsAr: [
              "❌ غلط: محصلش ذكر إن الراوتر مكسور — المشكلة في استهلاك باقة الـ Basic Plan.",
              "✅ صح 100%! Sam راجع استهلاكها وقالها بتخلص الحد الشهري يوم 20 في الشهر.",
              "❌ غلط: مفيش صيانة يومية اتذكرت في المكالمة.",
              "❌ غلط: مفيش فاتورة متأخرة — هي بتدفع 25$ بانتظام.",
            ],
          },
          {
            id: "d8lc2",
            prompt: "2. What made Mona hesitate before upgrading to the Plus Plan ($35)?",
            options: [
              "She thought the Plus Plan was $70 a month.",
              "She was worried about paying an extra installation fee.",
              "She wanted to cancel NovaTel and move to another company.",
              "She did not want a new Wi-Fi router.",
            ],
            answer: 1,
            explainAr: "Mona قالت بالنص: 'I was worried about paying an extra installation fee.'",
            optionExplainsAr: [
              "❌ غلط: هي عارفة إن الـ Plus Plan بـ 35$ مش 70$.",
              "✅ صح 100%! كانت خايفة تدفع رسوم تركيب إضافية (extra installation fee)، وSam طمّنها إنها Zero!",
              "❌ غلط: هي متصلة عشان تفكر في الترقية مش الإلغاء.",
              "❌ غلط: بالعكس، فرحت إن فيه راوتر جديد مجاني.",
            ],
          },
          {
            id: "d8lc3",
            prompt: "3. What extra benefit is included free with the Plus Plan upgrade?",
            options: [
              "Three free months of service.",
              "A brand-new Wi-Fi router delivered free to her address.",
              "A free mobile SIM card.",
              "A 50% discount for one full year.",
            ],
            answer: 1,
            explainAr: "Sam قال: 'we include a brand-new Wi-Fi router delivered free to your address.'",
            optionExplainsAr: [
              "❌ غلط: متذكرش شهور مجانية في المكالمة.",
              "✅ صح 100%! راوتر Wi-Fi جديد بيتوصّل مجاناً لعنوانها (delivered free) + صفر رسوم تركيب.",
              "❌ غلط: مفيش شريحة موبايل اتذكرت.",
              "❌ غلط: مفيش خصم 50% — الباقة 35$ شهرياً.",
            ],
          },
          {
            id: "d8lc4",
            prompt: "4. When will the faster speed start working, and when will the router arrive?",
            options: [
              "Both start on Monday afternoon.",
              "Speed activates at midnight tonight; the router arrives Monday afternoon.",
              "Speed starts next month; the router arrives tonight.",
              "Speed activates immediately after a technician visits next Friday.",
            ],
            answer: 1,
            explainAr: "Sam فرق بين معادين: السرعة بتتفعّل تلقائياً 'at midnight tonight' والراوتر بيوصل 'this Monday afternoon'!",
            optionExplainsAr: [
              "❌ فخ كلاسيكي في Concentrix! خلط المعادين في يوم واحد (الاتنين).",
              "✅ صح 100%! السرعة = midnight tonight (نص الليل النهاردة) • الراوتر = Monday afternoon (الاتنين الظهر).",
              "❌ عكس المواعيد تماماً!",
              "❌ مفيش ذكر ليوم الجمعة خالص.",
            ],
          },
        ],
        transcript: [
          { speaker: "Sam (Agent)", text: "Good afternoon, NovaTel Support, this is Sam speaking. How can I help you today?", clue: false },
          { speaker: "Mona (Customer)", text: "Hi Sam. My Basic internet plan costs twenty-five dollars a month, but my speed slows down every evening when I work from home.", clue: false },
          { speaker: "Sam (Agent)", text: "I see why that is frustrating, Mona. Looking at your usage, you hit your monthly limit by the twentieth of every month.", clue: true },
          { speaker: "Mona (Customer)", text: "Oh, that explains it. I thought about upgrading to the Plus Plan for thirty-five dollars, but I was worried about paying an extra installation fee.", clue: true },
          { speaker: "Sam (Agent)", text: "Good news — existing customers pay zero installation fees. Plus, we include a brand-new Wi-Fi router delivered free to your address.", clue: true },
          { speaker: "Mona (Customer)", text: "That actually sounds very reasonable. If I upgrade today, when will the faster speed start working?", clue: false },
          { speaker: "Sam (Agent)", text: "The speed upgrade activates automatically at midnight tonight, and your new router will arrive this Monday afternoon.", clue: true },
          { speaker: "Mona (Customer)", text: "Great, let us go ahead with the Plus Plan then. Thank you for explaining everything so clearly, Sam.", clue: false },
        ],
      },
    },

    // ---------------- STAGE 5: WRITING & 30+ WPM TYPING SPRINT ----------------
    writing: {
      title: "TP-Style Email Sprint: NovaTel Plan Upgrade Confirmation",
      durationSec: 240,
      targetWpm: 30,
      placeholder: "Dear Omar,\n\nThank you for contacting NovaTel Billing Support today...",
      promptEn:
        "A customer named Omar (#NV-3092) contacted NovaTel Billing Support to upgrade from the Basic Plan ($25/month) to the Plus Plan ($35/month). Confirm his upgrade with zero activation fees, unlimited high-speed data activating at midnight tonight, and a free Wi-Fi router delivered on Monday. Write a clear, polite email (65–110 words). REMEMBER: Address Omar directly using 'your' — NEVER 'his'!",
      promptAr:
        "اكتب إيميل تأكيد لـ Omar (حساب #NV-3092) من NovaTel: أكّد الترقية لـ Plus Plan ($35) بصفر رسوم تفعيل + تفعيل السرعة نص الليل + توصيل الراوتر المجاني يوم الإثنين. ⚠️ انتبه لأخطاء Day 07: استخدم YOUR (مش his!) + نقط بين الجمل + Best regards (مش Thank you for calling) + راجع الإملاء 15 ثانية قبل Submit!",
      keywords: ["omar", "3092", "novatel", "plus", "35", "zero", "activation", "midnight", "router", "monday", "delivered", "assistance", "regards"],
      modelEmail:
        "Dear Omar,\n\nThank you for contacting NovaTel Billing Support today. I am pleased to confirm that your account (#NV-3092) has been upgraded from the Basic Plan to our Plus Plan for $35 per month, with zero activation fees.\n\nYour unlimited high-speed data will activate automatically at midnight tonight. In addition, your free Wi-Fi router has been scheduled to be delivered to your address on Monday.\n\nPlease reply to this email if you have any questions or need further assistance.\n\nBest regards,\nAmir Osama\nNovaTel Billing Support",
    },

    // ---------------- STAGE 6: SPEAKING MISSION (FULL AUDIO TRACKS LIVE HERE!) ----------------
    speaking: {
      restNoteAr: "🎙️ هنا الريكوردات الكاملة بتاعة تاسكات Day 08! اسمع كل تراك بهدوء، سجّل الـ 4 فويسات وابعتهملي في الشات عشان أقيّمك تقييم HR صريح ونفتح Day 09.",
      audios: [
        { id: "d8_slow", title: "1. Mouth Gym + Slow Shadowing (US)", descAr: "تدريب هادي على offer (F) + Prefer/PrePare (P) + While + deliver + should have offered.", src: "audio/day08/Day08_MouthGym_and_Shadowing_SLOW.mp3" },
        { id: "d8_nat", title: "2. Natural Speed Shadowing (US)", descAr: "اسمعه مرتين وقلّد الإيقاع والسرعة الطبيعية في الفويس #2.", src: "audio/day08/Day08_Shadowing_NATURAL.mp3" },
        { id: "d8_cust", title: "3. LIVE Customer (Billing Plan Upgrade)", descAr: "عميلة باقتها بتخلص كل شهر وخايفة من رسوم مخفية — اعرض عليها الـ Plus Plan بهدوء بدون ضغط في الفويس #1!", src: "audio/day08/Day08_Customer_BillingPlanUpgrade.mp3" },
        { id: "d8_lr", title: "4. BONUS — Concentrix Listen & Repeat (5 Clips)", descAr: "5 جمل بالسرعة الطبيعية ورا كل جملة 6 ثواني صمت تكررها بصوت عالي.", src: "audio/day08/Day08_Concentrix_ListenRepeat_Drill.mp3" },
      ],
      shadowingScript:
        "Thank you for calling NovaTel Billing Support, my name is Amir, how can I help you today? I completely understand that you want the best value for your monthly budget. While I review your current usage, I can offer you our Plus Plan for only ten dollars more per month. It includes unlimited high-speed data and a free Wi-Fi router that we will deliver to your home on Monday. If you prefer to stay on your current plan, there is no pressure at all. I can prepare a quick comparison email right now so you can review every detail at your own pace. Is there anything else I can assist you with today?",
      tasks: [
        { num: 1, title: "Voice 1 — Live Roleplay (Billing Plan Upgrade / Calm Upsell)", descAr: "اسمع العميلة في الملف #3 ورد لايف: اتعاطف، اعرض Plus Plan ($35) + صفر رسوم + راوتر مجاني، واضرب offer (F) و Prefer/PrePare (P) نضاف!" },
        { num: 2, title: "Voice 2 — Natural Speed Shadowing", descAr: "قلّد الملف #2 بنفس السرعة النيتف مع F ناعمة في offer و P قوية في prefer/prepare و While + deliver." },
        { num: 3, title: "Voice 3 — Free Talk Comparison (60–90 ثانية من دماغك بحرية)", descAr: "قارن بين الشغل Night Shift vs Day Shift (مميزات وعيوب كل واحد وأنت بتفضّل أنهي وليه) — ركّز على Prefer (P) + While + بدون if I am!" },
        { num: 4, title: "Voice 4 — قصة ماضي حقيقية (60–90 ثانية — 4 صناديق)", descAr: "احكي عن موقف ساعدت فيه شخص كان محتاج دعم (في الشغل أو الحياة) — ماضي مقفول + felt excited/proud + جملة واحدة نضيفة بـ [Subject] should have + [V3]!" },
      ],
    },
  };
})(window);
