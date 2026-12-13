/* ============================================================================
   AMIR B2 ACADEMY — CLIENT-SIDE WRITING, TYPING (30+ WPM) & MEMORY GRADER
   ============================================================================ */

(function (global) {
  "use strict";

  const NUMBER_MAP = {
    "24": "twenty four", "twenty-four": "twenty four", "30": "thirty",
    "7740": "7740", "mp-7740": "mp 7740", "wi-fi": "wifi", "e-mail": "email",
  };

  const CONTRACTIONS = {
    "i'm": "i am", "you're": "you are", "we're": "we are", "they're": "they are",
    "don't": "do not", "doesn't": "does not", "didn't": "did not", "can't": "cannot",
    "won't": "will not", "isn't": "is not", "aren't": "are not", "wasn't": "was not",
    "haven't": "have not", "hasn't": "has not", "i'll": "i will", "we'll": "we will",
    "i've": "i have", "we've": "we have", "cannot": "can not",
  };

  const GRAMMAR_TRAPS = [
    { rx: /\bi using\b/, msg: "Avoid 'I using' — write 'I use' or 'I am using'." },
    { rx: /\b(is|was|are)\s+(help|helps|helped|has|have|make|makes|work|works|want|wants|won|ate|received)\b/, msg: "Avoid 'is/was + verb' (e.g., 'was ate', 'is received', 'is has')." },
    { rx: /\b(must|should|can|will)\s+to\s+[a-z]+\b/, msg: "Use base verb after modals ('should apologize'), without 'to'." },
    { rx: /\bto\s+(watching|improving|learning|working|helping|checking|fixing|returning|unlocking)\b/, msg: "Use base verb after 'to' ('to unlock / to return'), not '-ing'." },
    { rx: /\bdid\s+not\s+(went|had|felt|apologized|called|fixed|got|lost|forgot)\b/, msg: "Use base verb after 'didn't' ('didn't feel / didn't apologize')." },
    { rx: /\bi\s+am\s+(understand|see|agree|know|have)\b/, msg: "Write 'I understand / I see / I agree' directly without 'am'." },
    { rx: /\b(felt|feel|was|am)\s+(exciting|interesting|boring)\b/, msg: "Use '-ed' for personal feelings ('felt excited'), not '-ing'." },
    { rx: /\b(buyed|mans|peoples|informations|advices)\b/, msg: "Check irregular/uncountable forms ('bought', 'men', 'information', 'advice')." },
    { rx: /\bfocus\s+in\b/, msg: "Use 'focus ON' (not 'focus in')." },
    { rx: /\bin\s+hold\b/, msg: "Use 'ON hold' (not 'in hold')." },
    { rx: /\bcustomer\s+angry\b/, msg: "Put adjectives before nouns ('angry customer')." },
  ];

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
        issues: ["الإيميل قصير جداً — اكتب إيميل كامل (60 إلى 110 كلمة)."],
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
    const hasClosing = /(best regards|kind regards|sincerely|warm regards|regards|thank you|thanks|best wishes|respectfully)/i.test(trimmed);
    const lengthOk = wordCount >= 55;
    const structure = Math.round((((hasGreeting ? 1 : 0) + (hasClosing ? 1 : 0) + (lengthOk ? 1 : wordCount / 55)) / 3) * 100);

    const kws = task.keywords || [];
    const kwHits = kws.filter((k) => {
      const nk = normalizeText(k);
      return nk && (lowerText.includes(" " + nk + " ") || lowerText.includes(nk));
    });
    const content = Math.round(Math.min(1, kwHits.length / Math.min(7, kws.length)) * 100);

    const issues = [];
    let grammar = 95;
    if (!passedWpm) issues.push(`سرعة الكتابة ${effectiveWpm} WPM (التارجت بتاع TP هو ${targetWpm}+ WPM).`);
    if (!hasGreeting) issues.push("ابدأ بتحية واضحة زي 'Dear Sarah,'.");
    if (!hasClosing) issues.push("اختم بتوقيع احترافي زي 'Best regards,'.");
    if (!lengthOk) issues.push(`الإيميل قصير شوية (${wordCount} كلمة — التارجت 60–110 كلمة).`);

    if (/\bi\b/.test(trimmed)) {
      issues.push("خلّي ضمير 'I' دائماً Capital.");
      grammar -= 8;
    }
    const sentences = trimmed.split(/[.!?]+/).filter((s) => s.trim().length > 3);
    if (wordCount >= 45 && sentences.length < 3) {
      issues.push("قسّم الإيميل لجمل واضحة بنقط (.) بدل جملة واحدة طويلة.");
      grammar -= 10;
    }
    GRAMMAR_TRAPS.forEach((tr) => {
      if (tr.rx.test(lowerText)) {
        issues.push(tr.msg);
        grammar -= 12;
      }
    });
    if (pasteAttempts > 0) {
      issues.push(`تم منع ${pasteAttempts} محاولة لصق — الكتابة لازم تكون يدوي.`);
      grammar -= 10;
    }
    grammar = Math.max(30, Math.min(100, grammar));

    const total = Math.round(speedScore * 0.35 + structure * 0.25 + content * 0.20 + grammar * 0.20);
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
