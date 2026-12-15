/* ============================================================================
   AMIR B2 ACADEMY — STRICT HONEST WRITING, TYPING (30+ WPM) & MEMORY GRADER
   Zero inflated scores: catches 3rd-person pronoun leaks (her/his vs your),
   phone-script leaks in emails, smashed punctuation, typos, and short drafts.
   ============================================================================ */

(function (global) {
  "use strict";

  const NUMBER_MAP = {
    "24": "twenty four", "twenty-four": "twenty four", "30": "thirty",
    "25": "twenty five", "35": "thirty five", "5": "five",
    "7740": "7740", "mp-7740": "mp 7740", "3092": "3092", "nv-3092": "nv 3092",
    "4821": "4821", "sb-4821": "sb 4821",
    "wi-fi": "wifi", "e-mail": "email",
  };

  const CONTRACTIONS = {
    "i'm": "i am", "you're": "you are", "we're": "we are", "they're": "they are",
    "don't": "do not", "doesn't": "does not", "didn't": "did not", "can't": "cannot",
    "won't": "will not", "isn't": "is not", "aren't": "are not", "wasn't": "was not",
    "haven't": "have not", "hasn't": "has not", "i'll": "i will", "we'll": "we will",
    "i've": "i have", "we've": "we have", "cannot": "can not",
  };

  const GRAMMAR_TRAPS = [
    { rx: /\bi using\b/, msg: "تجنب 'I using' — اكتب 'I use' أو 'I am using'." },
    { rx: /\b(is|was|are)\s+(help|helps|helped|has|have|make|makes|work|works|want|wants|won|ate|received)\b/, msg: "تجنب 'is/was + فعل عادي' (زي was ate / is received / is has)." },
    { rx: /\b(if\s+i\s+am\s+order|i\s+am\s+order)\b/, msg: "اكتب 'if I order' مباشرة بدون 'am'." },
    { rx: /\b(must|should|can|will)\s+to\s+[a-z]+\b/, msg: "بعد should/must/can/will اكتب المصدر مباشرة بدون 'to'." },
    { rx: /\bto\s+(watching|improving|learning|working|helping|checking|fixing|returning|unlocking|delivery)\b/, msg: "بعد 'to' استخدم فعل في المصدر ('to deliver / to unlock') مش اسم أو -ing." },
    { rx: /\bdid\s+not\s+(went|had|felt|apologized|called|fixed|got|lost|forgot)\b/, msg: "بعد 'didn't' استخدم المصدر ('didn't feel / didn't apologize')." },
    { rx: /\bi\s+am\s+(understand|see|agree|know|have|prefer)\b/, msg: "اكتب 'I understand / I prefer' مباشرة بدون 'am'." },
    { rx: /\b(felt|feel|was|am)\s+(exciting|interesting|boring)\b/, msg: "استخدم -ed لمشاعر الشخص ('felt excited') مش -ing." },
    { rx: /\b(buyed|mans|peoples|informations|advices)\b/, msg: "راجع الأفعال الشاذة وغير المعدودة ('bought', 'men', 'information', 'advice')." },
    { rx: /\bfocus\s+in\b/, msg: "اكتب 'focus ON' (مش focus in)." },
    { rx: /\bin\s+hold\b/, msg: "اكتب 'ON hold' (مش in hold)." },
    { rx: /\bcustomer\s+angry\b/, msg: "الصفة قبل الاسم في الإنجليزي ('angry customer')." },
    { rx: /\babout\s+you\s+(account|accoumt|plan|order|card|upgrade|router|details)\b/, msg: "اكتب 'your account / your plan' (ضمير ملكية your مش you!)." },
    { rx: /\bduring\s+(the\s+)?(driver|customer|i|you|we|he|she|they)\s+(is|are|was|were|come|comes|check|wait)\b/, msg: "استخدم 'While' قبل الجملة الكاملة (فاعل + فعل)، أما 'During' فقبل الاسم فقط!" },
    { rx: /\b(the|your)\s+(router|package|parcel|card|order|replacement|item)\s+delivered\b/, msg: "استخدم المبني للمجهول للتوصيل: 'will be delivered' أو 'was delivered' (مش 'router delivered'!)." },
    { rx: /\bwill\s+(delivered|refunded|shipped|sent|updated)\b/, msg: "نسيت كلمة 'be' في المبني للمجهول: اكتب 'will BE delivered / will BE refunded'." },
    { rx: /\bevery\s+(details|customers|orders|days|items)\b/, msg: "بعد 'every' الاسم دايماً مفرد بدون s ('every detail / every customer')." },
    { rx: /\b(tomorrow|monday|tuesday|wednesday|thursday|friday|saturday|sunday)\s+at\s+(morning|afternoon|evening|night)\b/, msg: "بدون 'at' قبل morning/afternoon — اكتب 'tomorrow morning' أو 'Thursday morning' مباشرة!" },
    { rx: /\bsimilar\s+(of|with)\b/, msg: "اكتب 'similar TO' (مش similar of ولا similar with)." },
    { rx: /\b(by\s+self|for\s+myself)\b/, msg: "اكتب 'by myself' (مش by self ولا for myself)." },
  ];

  const COMMON_TYPO_RX = /\b(accoumt|berifed|verifed|recieved|deliverd|updatesand|tomorow|tommorrow|adress|custommer|suport|upgrage|mondey|detailes|confirmmed|unlokced|routre|activaton|contaction|contactiom|upgrad|alreadt|confrim|mnday|pakage|replacment|replasment|investigaton|investigatuin|corier|couirer|securty|pasword|immediatly|unathorized|thursady)\b/gi;

  function normalizeText(raw) {
    let s = String(raw || "").toLowerCase().replace(/[’‘`]/g, "'");
    Object.keys(NUMBER_MAP).forEach((k) => {
      const esc = k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      s = s.replace(new RegExp(`(^|\\s)${esc}(?=$|\\s|[.,?!;:])`, "g"), `$1${NUMBER_MAP[k]}`);
    });
    Object.keys(CONTRACTIONS).forEach((k) => {
      const esc = k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      s = s.replace(new RegExp(`\\b${esc}\\b`, "g"), CONTRACTIONS[k]);
    });
    return s.replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
  }

  function tokenize(raw) {
    const n = normalizeText(raw);
    return n ? n.split(" ") : [];
  }

  function gradeMemoryTyping(targetText, typedText) {
    const target = tokenize(targetText);
    const typed = tokenize(typedText);
    if (!typed.length) return { score: 0, passed: false, matched: 0, total: target.length };
    const used = new Array(typed.length).fill(false);
    let matched = 0;
    target.forEach((tw) => {
      for (let i = 0; i < typed.length; i++) {
        if (!used[i] && typed[i] === tw) {
          used[i] = true;
          matched++;
          break;
        }
      }
    });
    const score = Math.round((matched / Math.max(1, target.length)) * 100);
    return { score, passed: score >= 85, matched, total: target.length };
  }

  function gradeEmailAndTyping(task, rawEmail, activeTypingSec, pasteAttempts) {
    const trimmed = String(rawEmail || "").trim();
    const rawWords = trimmed ? trimmed.split(/\s+/).filter(Boolean) : [];
    const wordCount = rawWords.length;
    const tokens = tokenize(trimmed);
    const lowerText = " " + tokens.join(" ") + " ";

    if (wordCount < 12) {
      return {
        score: 0,
        wordCount,
        wpm: 0,
        targetWpm: task.targetWpm || 30,
        passedWpm: false,
        pasteAttempts: pasteAttempts || 0,
        breakdown: { speed: 0, structure: 0, content: 0, grammar: 0 },
        issues: ["الإيميل قصير جداً — اكتب إيميل كامل (65 إلى 110 كلمة)."],
        emailText: trimmed,
      };
    }

    const mins = Math.max(0.25, (activeTypingSec || 60) / 60);
    const rawWpm = Math.round(wordCount / mins);
    const effectiveWpm = wordCount >= 40 ? rawWpm : Math.round(rawWpm * (wordCount / 40));
    const targetWpm = task.targetWpm || 30;
    const passedWpm = effectiveWpm >= targetWpm;

    let speedScore = 0;
    if (effectiveWpm >= 35) speedScore = 100;
    else if (effectiveWpm >= 30) speedScore = 90 + Math.round(((effectiveWpm - 30) / 5) * 10);
    else if (effectiveWpm >= 25) speedScore = 75 + Math.round(((effectiveWpm - 25) / 5) * 14);
    else if (effectiveWpm >= 20) speedScore = 58 + Math.round(((effectiveWpm - 20) / 5) * 16);
    else speedScore = Math.max(15, Math.round((effectiveWpm / 20) * 55));

    const hasGreeting = /^\s*(dear|hello|hi|good morning|good afternoon|good evening)\b/i.test(trimmed);
    const hasEmailClosing = /(best regards|kind regards|sincerely|warm regards|regards|best wishes|respectfully)/i.test(trimmed);
    const hasBasicClosing = hasEmailClosing || /\b(thanks|thank you)\b/i.test(trimmed);
    const lengthOk = wordCount >= 55;

    let structure = Math.round(
      (((hasGreeting ? 1 : 0) + (hasEmailClosing ? 1 : hasBasicClosing ? 0.6 : 0) + (lengthOk ? 1 : wordCount / 55)) / 3) * 100
    );

    const kws = task.keywords || [];
    const kwHits = kws.filter((k) => {
      const nk = normalizeText(k);
      return nk && (lowerText.includes(" " + nk + " ") || lowerText.includes(nk));
    });
    const content = Math.round(Math.min(1, kwHits.length / Math.min(7, Math.max(1, kws.length))) * 100);

    const issues = [];
    let grammar = 96;
    let criticalFlags = 0;

    if (!passedWpm) issues.push(`سرعة الكتابة ${effectiveWpm} WPM (التارجت بتاع TP هو ${targetWpm}+ WPM).`);
    if (!hasGreeting) issues.push("ابدأ بتحية واضحة زي 'Dear Omar,'.");
    if (!hasEmailClosing) issues.push("اختم بتوقيع إيميل احترافي زي 'Best regards,' (مش 'Thanks' لوحدها).");
    if (!lengthOk) {
      issues.push(`الإيميل قصير (${wordCount} كلمة — التارجت 65–110 كلمة).`);
      criticalFlags++;
    }

    // 1. CRITICAL: 3rd-person pronoun leak when addressing customer directly ("Dear Sarah/Omar")
    const pronounLeaks = trimmed.match(/\b(her|his)\s+(account|accoumt|details|card|plan|order|security|updates?|updatesand|router|upgrade|billing|address|replacement)\b/gi) || [];
    if (hasGreeting && pronounLeaks.length > 0) {
      const uniqueLeaks = Array.from(new Set(pronounLeaks.map((x) => x.toLowerCase()))).slice(0, 3);
      issues.push(`خطأ ضمير كبير (${uniqueLeaks.join(" / ")}): أنت بتخاطب العميل مباشرة بـ Dear — لازم تكتب YOUR مش her/his!`);
      grammar -= Math.min(35, 16 + pronounLeaks.length * 6);
      structure = Math.max(25, structure - 15);
      criticalFlags++;
    }

    // 2. Phone-script leak inside an email
    if (/\bthank\s+you\s+for\s+calling\b/i.test(trimmed)) {
      issues.push("جملة 'Thank you for calling' للمكالمات التليفونية فقط — في الإيميل اكتب 'Thank you for contacting...' واختم بـ 'Best regards,'.");
      grammar -= 12;
      structure = Math.max(25, structure - 10);
      criticalFlags++;
    }

    // 3. Wrong company name leak
    const kwSet = new Set(kws.map((k) => normalizeText(k)));
    if ((kwSet.has("novatel") && /\b(abs support|metropay)\b/i.test(trimmed)) ||
        (!kwSet.has("novatel") && /\babs support\b/i.test(trimmed))) {
      issues.push("اسم الشركة في الإيميل غلط! راجع اسم الشركة المكتوب في السؤال قبل Submit.");
      grammar -= 12;
      criticalFlags++;
    }

    // 4. Lowercase standalone 'i'
    if (/\bi\b/.test(trimmed)) {
      issues.push("خلّي ضمير 'I' دائماً Capital.");
      grammar -= 7;
    }

    // 5. Missing space after comma or period (e.g. "details,unlocked")
    const smashedPunct = trimmed.match(/[a-zA-Z],[a-zA-Z]/g) || [];
    if (smashedPunct.length > 0) {
      issues.push(`حط مسافة بعد الفاصلة (,) — لقينا: ${smashedPunct.slice(0, 2).join(" , ")}.`);
      grammar -= Math.min(18, 6 + smashedPunct.length * 4);
    }

    // 6. Common spelling slips / cut-off trailing letters (e.g. "reply t")
    const typos = Array.from(new Set((trimmed.match(COMMON_TYPO_RX) || []).map((t) => t.toLowerCase())));
    if (/\breply\s+t(\s|$|\n)/i.test(trimmed)) typos.push("reply t");
    if (typos.length > 0) {
      issues.push(`أخطاء إملائية لازم تتراجع قبل Submit: (${typos.slice(0, 4).join(" • ")}).`);
      grammar -= Math.min(32, typos.length * 9);
      criticalFlags++;
    }

    // 7. Sentence punctuation / run-on check
    const sentences = trimmed.split(/[.!?]+/).filter((s) => s.trim().length > 3);
    if (wordCount >= 40 && sentences.length < 3) {
      issues.push("قسّم الإيميل لجمل واضحة بنقط (.) في آخر كل جملة بدل جملة واحدة طويلة.");
      grammar -= 12;
    }

    // 8. Core grammar traps
    GRAMMAR_TRAPS.forEach((tr) => {
      if (tr.rx.test(lowerText)) {
        issues.push(tr.msg);
        grammar -= 12;
      }
    });

    if (pasteAttempts > 0) {
      issues.push(`تم منع ${pasteAttempts} محاولة لصق — الكتابة لازم تكون يدوي.`);
      grammar -= 15;
      criticalFlags++;
    }

    grammar = Math.max(15, Math.min(100, grammar));
    structure = Math.max(15, Math.min(100, structure));

    let total = Math.round(speedScore * 0.25 + structure * 0.25 + content * 0.20 + grammar * 0.30);

    // Honest HR ceiling: never hand out 85–95% when critical pronoun/spelling/length errors exist!
    if (criticalFlags >= 3) total = Math.min(total, 58);
    else if (criticalFlags === 2) total = Math.min(total, 68);
    else if (criticalFlags === 1) total = Math.min(total, 78);

    return {
      score: Math.max(0, Math.min(100, total)),
      wordCount,
      wpm: effectiveWpm,
      targetWpm,
      passedWpm,
      pasteAttempts: pasteAttempts || 0,
      breakdown: { speed: speedScore, structure, content, grammar },
      issues,
      emailText: trimmed,
    };
  }

  global.AcademyGrader = {
    normalizeText,
    tokenize,
    gradeMemoryTyping,
    gradeEmailAndTyping,
  };
})(window);
