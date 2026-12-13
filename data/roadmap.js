/* ============================================================================
   AMIR B2 ACADEMY — 21-DAY CALL CENTER B2 ROADMAP CONFIG
   Modular template designed for Amir's personal Bootcamp first, then reusable
   for the public Roadmap product!
   ZERO spoilers for locked days (Days 08-21).
   ============================================================================ */

(function (global) {
  "use strict";

  global.ACADEMY_CONFIG = {
    brand: "Amir B2 Academy",
    subtitle: "21-Day Call Center B2 Mastery Roadmap",
    student: {
      name: "Amir Osama",
      startDate: "Dec 6, 2026",
      baselineLabel: "B1 (62/100)",
      targetLabel: "Solid B2 (85+/100)",
      concentrixBaseline: {
        total: 60,
        cefr: "B1",
        readAloud: 78,
        listenRepeat: 46,
        listening: 70,
        grammar: 50,
        vocab: 13,
        noteAr: "أكبر 3 فجوات كشفها المحاكي: Vocabulary (13%) + Listen & Repeat (46%) + Grammar (50%) — وكلهم داخلين يومياً من Day 07 لـ Day 21.",
      },
    },
    currentDay: 7,
    unlockedUpTo: 7,
    totalDays: 21,

    phases: [
      {
        id: "phase-1",
        num: 1,
        title: "Phase 1: Foundation & Bug Elimination",
        titleAr: "المرحلة الأولى: التأسيس وقنص الأخطاء المتكررة",
        daysRange: [1, 7],
        goalAr: "تنظيف أخطاء النطق (P/B, Silent H, -ed)، تثبيت أساسيات المكالمة، وكسر حاجز الرهبة في الكلام الحر.",
      },
      {
        id: "phase-2",
        num: 2,
        title: "Phase 2: Assessment Precision & Memory Expansion",
        titleAr: "المرحلة الثانية: دقة امتحانات Concentrix و TP وتقوية الذاكرة",
        daysRange: [8, 14],
        goalAr: "رفع كلمات B2/C1، بناء ذاكرة الـ 5 ثواني للـ Listen & Repeat، ورفع الكلام الحر فوق 80/100.",
      },
      {
        id: "phase-3",
        num: 3,
        title: "Phase 3: Full B2 Pressure Simulation & Final Boss",
        titleAr: "المرحلة الثالثة: محاكاة الانترفيو الحقيقي والتخرج B2+",
        daysRange: [15, 21],
        goalAr: "مقابلات حقيقية كاملة تحت ضغط (Concentrix, TP, Vodafone UK, Sutherland) بدون تحضير حتى التخرج بـ 85+.",
      },
    ],

    // Verified Bug Tracker from AMIR_B2_COACHING_LOG.md (Voice-only honest audit)
    bugs: [
      {
        code: "B5",
        name: "Silent H (Honestly / Hours)",
        oldHabit: "Pronouncing H in 'honestly / hours'",
        targetFix: "Silent H — 'ON-ist-lee', 'OW-erz'",
        streak: 7,
        needed: 3,
        status: "cured",
        noteAr: "اتقفلت تماماً 7 أيام ورا بعض بدون غلطة واحدة!",
      },
      {
        code: "B1",
        name: "be / is + verb",
        oldHabit: "I using / is has / customer is received",
        targetFix: "I use / it has / no customer receives",
        streak: 0,
        needed: 3,
        status: "almost",
        noteAr: "اختفت 95%! فاضل نمسك آخر جملة لما التعب يظهر + نكتب are في if you are hungry.",
      },
      {
        code: "B4",
        name: "Egyptian P -> B",
        oldHabit: "blace / habby / abologize",
        targetFix: "Crisp air puff: Place / haPPy / aPologize",
        streak: 0,
        needed: 3,
        status: "almost",
        noteAr: "نظيفة تماماً في Roleplay و Free Talk! زلة واحدة بس في الـ Shadowing.",
      },
      {
        code: "B2",
        name: "Modals & to + Verb",
        oldHabit: "must to / to returning / to watching",
        targetFix: "should focus / to return / to watch",
        streak: 0,
        needed: 3,
        status: "watch",
        noteAr: "صلّحت we should focus ON لايف! ركّز بس على to + المصدر وقت السرعة.",
      },
      {
        code: "B7",
        name: "CS Words & Prepositions",
        oldHabit: "focus in / in hold / over (offer) / driv-ert",
        targetFix: "focus ON / ON hold / offer (F) / de-LIV-erd / YOO-nit",
        streak: 1,
        needed: 3,
        status: "watch",
        noteAr: "صلّحت unit و sincerely و ON hold! فاضل offer بالـ F و de-LIV-erd و his للرجل.",
      },
      {
        code: "B3",
        name: "Past Tense & Feelings",
        oldHabit: "felt exciting / buyed / I understand (in past)",
        targetFix: "felt excited / bought / understood / They should have...",
        streak: 0,
        needed: 3,
        status: "watch",
        noteAr: "قفزة ضخمة في Odyssey (+12 درجة)! فاضل تثبيت felt excited و bought و They should have.",
      },
      {
        code: "B6",
        name: "-ed 1-Beat Endings",
        oldHabit: "face-ed / save-ed / receive-ed / thank-ed",
        targetFix: "FAYST / SAYVD / re-SEEVD / THANKT (extra -id ONLY after T/D!)",
        streak: 0,
        needed: 3,
        status: "priority",
        noteAr: "أهم أولوية في Day 07! رجعت في قصص الماضي — هنقفلها النهاردة بنهاية مقطع واحد ناعم.",
      },
    ],

    // Completed Archive (Days 01-06) + Active Day 07 + Strictly Locked Days 08-21 (NO SPOILERS!)
    daysMeta: [
      {
        day: 1, phase: 1, status: "completed", date: "Dec 6",
        title: "Baseline Diagnosis & SwiftShop Roleplay",
        titleAr: "تشخيص البداية + مكالمة تأخير شاحن اللابتوب",
        roleplayScore: 84, blindScore: 62, shadowingScore: null,
        summaryAr: "بداية قوية: قفزت في الـ Roleplay من 62 لـ 84 (Solid B2) واكتشفنا فخوخ النطق والجرامر بدقة.",
        wins: ["Nailed My name is Amir + I understand", "Clean closing flow on retry", "Fixed opinion P sound"],
        fixes: ["Watch delivery/delivered", "Keep P air puff in Please"],
      },
      {
        day: 2, phase: 1, status: "completed", date: "Dec 7",
        title: "Double Charge ($200) & First Shadowing Peak",
        titleAr: "خصم مزدوج 200$ + أول قفزة في الـ Shadowing",
        roleplayScore: 85, blindScore: 71, shadowingScore: 88,
        summaryAr: "سجّلت 5 فويسات وأنت في الشغل! Roleplay 85 و Shadowing 88 (أعلى سكور shadowing حتى الآن).",
        wins: ["Roleplay 85/100 (Hired pace)", "Shadowing 88/100", "Silent H clean in hours"],
        fixes: ["requested (-id)", "sincerely not seriously", "focus ON / ON hold"],
      },
      {
        day: 3, phase: 1, status: "completed", date: "Dec 9–10",
        title: "UK Accent Outage & Strict HR Audit",
        titleAr: "لهجة بريطاني + أول تقييم HR صارم بدون تطبيل",
        roleplayScore: 74, blindScore: 67, shadowingScore: 78,
        summaryAr: "اتكلمت 2:39 دقيقة حرة بدون تحضير، واتعلمنا الفرق الحقيقي بين السكريبت والكلام الحر.",
        wins: ["CURED B5 (Silent H) in Honestly", "Nailed focus ON & ON hold", "Fixed web development"],
        fixes: ["Never ask 'anything else' after transfer", "Kill I using / is help / it for apps"],
      },
      {
        day: 4, phase: 1, status: "completed", date: "Dec 11",
        title: "Cancel Subscription ($49) + Bug Crusher Lab",
        titleAr: "إلغاء اشتراك 49$ + معمل تدمير الأخطاء (4 مراحل)",
        roleplayScore: 81, blindScore: 68, shadowingScore: 79,
        summaryAr: "صلّحت while ومنطق التحويل، وبعدها عملت Bug Crusher Lab وجبت 12/12 فخاخ و 30/30 و 91 في النطق و 75 في قصة الماضي!",
        wins: ["Bug Crusher: 12/12 Traps & 91 Reading Gauntlet", "Past story jumped 63 -> 75 (+12!)", "Fixed agent vs customer"],
        fixes: ["Stop is has / to + -ing", "Finish past stories with They should have"],
      },
      {
        day: 5, phase: 1, status: "completed", date: "Dec 11–12",
        title: "Defective Headphones & Blind Present Record",
        titleAr: "سماعة مكسورة + أعلى درجة في الكلام الحر بالمضارع",
        roleplayScore: 82, blindScore: 74, shadowingScore: 83,
        summaryAr: "كسرنا الرقم القياسي في الكلام الحر بالمضارع (74/100 في TikTok) بصفر I using وصفر to + -ing!",
        wins: ["ZERO I using / is has / to + -ing in Free Talk!", "Nailed sincerely, Place, requested, shipped", "Roleplay 82 / Shadowing 83"],
        fixes: ["Pick stories you know well in Arabic", "Fix felt excited & unit (YOO-nit)"],
      },
      {
        day: 6, phase: 1, status: "completed", date: "Dec 12–13",
        title: "Policy Refusal All-Time High & Odyssey 4-Box Jump",
        titleAr: "أعلى درجة Roleplay في المعسكر (86) + قفزة Odyssey (+12)",
        roleplayScore: 86, blindScore: 70, shadowingScore: 81,
        summaryAr: "أعلى Roleplay في تاريخ المعسكر (86/100 Solid B2)! و Odyssey نطّت من 58 لـ 70 بطريقة الـ 4 صناديق.",
        wins: ["ALL-TIME HIGH Roleplay 86/100!", "FIXED unit, he won, when I watched", "Self-repaired 'we should focus ON' live!"],
        fixes: ["Kill -ed extra beat (faced/saved/received/thanked)", "Fix bought, felt excited, his, offer (F)"],
      },
      {
        day: 7, phase: 1, status: "active", date: "Dec 13 (Today)",
        title: "Week 1 Finale: Concentrix Rescue + TP Typing + Manager Escalation",
        titleAr: "ختام الأسبوع الأول: إنقاذ كلمات وجرامر Concentrix + كتابة TP + تحويل المدير",
        roleplayScore: null, blindScore: null, shadowingScore: null,
        summaryAr: "اليوم المفتوح حالياً: 4 أقسام صامتة تذاكرهم دلوقتي بدون صوت + قسم الـ Speaking لما حلقك يرتاح.",
        wins: [],
        fixes: [],
      },
      // Strictly Locked Days 08-21 — ZERO topic spoilers!
      { day: 8, phase: 2, status: "locked", title: "Locked Mission — Phase 2 Start", titleAr: "مغلق — يفتح بعد إنهاء Day 07" },
      { day: 9, phase: 2, status: "locked", title: "Locked Mission", titleAr: "مغلق — يُفتح بأمرك بعد اليوم السابق" },
      { day: 10, phase: 2, status: "locked", title: "Locked Mission", titleAr: "مغلق — يُفتح بأمرك بعد اليوم السابق" },
      { day: 11, phase: 2, status: "locked", title: "Locked Mission", titleAr: "مغلق — يُفتح بأمرك بعد اليوم السابق" },
      { day: 12, phase: 2, status: "locked", title: "Locked Mission", titleAr: "مغلق — يُفتح بأمرك بعد اليوم السابق" },
      { day: 13, phase: 2, status: "locked", title: "Locked Mission", titleAr: "مغلق — يُفتح بأمرك بعد اليوم السابق" },
      { day: 14, phase: 2, status: "locked", title: "Phase 2 Checkpoint Boss", titleAr: "مغلق — اختبار نصف المعسكر (B2 Check)" },
      { day: 15, phase: 3, status: "locked", title: "Locked Mission — Phase 3 Start", titleAr: "مغلق — بداية أسبوع المقابلات الحقيقية" },
      { day: 16, phase: 3, status: "locked", title: "Locked Mission", titleAr: "مغلق — يُفتح بأمرك بعد اليوم السابق" },
      { day: 17, phase: 3, status: "locked", title: "Locked Mission", titleAr: "مغلق — يُفتح بأمرك بعد اليوم السابق" },
      { day: 18, phase: 3, status: "locked", title: "Locked Mission", titleAr: "مغلق — يُفتح بأمرك بعد اليوم السابق" },
      { day: 19, phase: 3, status: "locked", title: "Locked Mission", titleAr: "مغلق — يُفتح بأمرك بعد اليوم السابق" },
      { day: 20, phase: 3, status: "locked", title: "Locked Mission", titleAr: "مغلق — يُفتح بأمرك بعد اليوم السابق" },
      { day: 21, phase: 3, status: "locked", title: "Final B2 Graduation Exam", titleAr: "مغلق — امتحان التخرج النهائي (85+ B2!)" },
    ],
  };

  global.ACADEMY_DAYS = global.ACADEMY_DAYS || {};
})(window);
