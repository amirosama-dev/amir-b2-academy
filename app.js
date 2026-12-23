/* ============================================================================
   AMIR B2 ACADEMY — LUXURY SEQUENTIAL ROADMAP & LIVE COACH SYNC ENGINE
   - Top 21-Day Roadmap Rail (Days 01-06 Archive • Day 07 Active • 08-21 Locked)
   - Day Home Card with bold "Start Day 07" CTA + 5-Stage Sequential Path
   - Strict Stage-by-Stage Unlocking:
       Stage 1: Vocabulary Mastery (3 Mini-Sets × Flip Card -> Match -> Mini-Quiz)
       Stage 2: Grammar Sniper (4 Rounds × 1 Rule -> 3 Traps)
       Stage 3: Listening & 5s Memory (5 Clips 1-by-1 + Inference Dialogue)
       Stage 4: Email & 30+ WPM Typing Sprint
       Stage 5: Speaking Mission & Native Audio Pack
   - 100% Live Sync to progress/amir_live_log.json & COACH_SUMMARY.md
   ============================================================================ */

(function () {
  "use strict";

  const STORAGE_KEY = "amir_b2_academy_live_v1";
  const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwh_DKtkw5Hi8ngRBL4ZDx6wEkUO3nrKK9sMpAIUKxkxN7LTkRNq1SdMV6PVfnJyvZ2/exec";
  const IS_LOCAL_HOST = /^(localhost|127\.0\.0\.1|192\.168\.|10\.|172\.(1[6-9]|2\d|3[01])\.)/.test(window.location.hostname);
  const CFG = window.ACADEMY_CONFIG;
  const DAYS = window.ACADEMY_DAYS;

  const BASE_STAGES = [
    { key: "vocab", icon: "📚", title: "Vocabulary Mastery", titleAr: "إتقان 6 كلمات يومياً (مجموعتين × 3 كلمات + توصيل + اختبار)", whyAr: "نثبت الـ 6 كلمات الجدد بتركيز عالي 100% بصيغة Concentrix." },
    { key: "grammar", icon: "⚙️", title: "Grammar Sniper", titleAr: "قناص الجرامر (قاعدتين × 3 فخاخ Concentrix بـ X-Ray كامل)", whyAr: "نثبت أهم قاعدتين النهاردة مع شرح تفصيلي لكل اختيار." },
    { key: "listening", icon: "🎧", title: "Listening & 5s Memory", titleAr: "3 جمل ذاكرة 5 ثواني + محادثة استماع ذكي بسرعتين (0.85x / 1.0x)", whyAr: "ندرب الودن والذاكرة الأول بوضوح وبعدها على سرعة الامتحان." },
    { key: "writing", icon: "⌨️", title: "Timed Email & 30+ WPM", titleAr: "كتابة إيميل TP مؤقت بسرعة 30+ كلمة/دقيقة وتقييم صارم", whyAr: "نطبّق عملياً في إيميل احترافي نضيف بدون أخطاء ضمائر أو إملاء." },
    { key: "speaking", icon: "🎙️", title: "Speaking Mission", titleAr: "مهمة التحدث والـ Shadowing (التراكات الكاملة + 4 فويسات)", whyAr: "التطبيق الصوتي النهائي — تبعت الـ 4 فويسات في الشات عشان نقيمك ونفتح اليوم الجاي." },
  ];

  function pad2(n) {
    return String(n).padStart(2, "0");
  }

  function getStagesForDay(day) {
    const list = [];
    if (day && day.fixMistakes) {
      const lrN = (day.fixMistakes.listeningRescue || []).length;
      const prN = (day.fixMistakes.pronDrills || []).length;
      const qN = (day.fixMistakes.quiz || []).length;
      list.push({
        key: "fixMistakes",
        icon: "🩹",
        title: `Pre-Day ${pad2(day.day)} Mistakes Clinic`,
        titleAr: `عيادة تصحيح أخطاء Day ${pad2(day.day - 1)} أولاً (${lrN} مراجعة + ${prN} مقاطع قصيرة 4ث + ${qN} فخاخ)`,
        whyAr: `نقفّل كل أخطاء Day ${pad2(day.day - 1)} الأول — وأول ما تخلصها يفتحلك Day ${pad2(day.day)} بالكامل!`,
      });
    }
    BASE_STAGES.forEach((s) => {
      if (day && s.key === "writing" && !day.writing) return;
      const copy = { ...s };
      if (day && s.key === "grammar" && day.grammar) {
        const hasCards = (day.grammar.lessons || []).some((l) => l.cards && l.cards.length);
        if (hasCards) {
          copy.titleAr = "قناص الجرامر (كروت شرح بالصوت ← اختبار إنجليزي صافي 6 أسئلة قصيرة!)";
          copy.whyAr = "تفهم كل قاعدة في كارت لوحدها بالصوت والعربي، وبعدها تختبر نفسك إنجليزي صافي بدون عربي!";
        }
      } else if (day && s.key === "listening" && day.listening) {
        const memN = (day.listening.memoryDrills || []).length;
        const hasSlow = Boolean(day.listening.conversation && day.listening.conversation.audioSlow);
        copy.titleAr = `${memN} جمل ذاكرة 5 ثواني + محادثة استماع ${hasSlow ? "بسرعتين (0.85x / 1.0x)" : "بالسرعة الحقيقية (1.0x)"}`;
        copy.whyAr = hasSlow ? "5 جمل بدون كابشن لرفع Listen & Repeat + حوار بسرعتين (0.85x تسخين و 1.0x امتحان)." : "5 جمل بدون كابشن لرفع Listen & Repeat + حوار سريع بالسرعة الحقيقية.";
      } else if (day && s.key === "speaking" && day.speaking) {
        const tN = (day.speaking.tasks || []).length;
        const hasSh = Boolean(day.speaking.shadowingScript);
        const countAr = tN === 2 ? "فويسين قصار" : `${tN} فويسات`;
        copy.titleAr = hasSh ? `مهمة التحدث والـ Shadowing (التراكات الكاملة + ${countAr})` : `مهمة التحدث المركّزة (${countAr} — بدون Shadowing طويل!)`;
        copy.whyAr = `التطبيق الصوتي النهائي — تبعت الـ ${countAr} في الشات عشان نقيمك ونفتح اليوم الجاي.`;
      }
      list.push(copy);
    });
    return list.map((s, idx) => ({ ...s, num: idx + 1 }));
  }

  const ui = {
    mode: "day-home",         // day-home | stage | archive | vault | analytics
    activeDayNum: CFG.currentDay,
    activeStageKey: null,     // fixMistakes | vocab | grammar | listening | writing | speaking
    archiveDayNum: Math.max(1, CFG.currentDay - 1),
    // Pre-Day Mistakes Clinic state
    clinicStep: "listening",  // listening | pron | quiz | rematch
    // Vocab guided state
    vocabSetIdx: 0,
    vocabStep: "cards",       // cards | match | quiz | rematch
    vocabCardIdx: 0,
    vocabFlipped: false,
    matchOrderAr: {},
    matchSelEn: null,
    matchSelAr: null,
    matchMatched: {},
    matchWrongPair: null,
    // Grammar guided state
    grammarRoundIdx: 0,
    grammarStep: "cards",     // cards | quiz
    grammarCardIdx: 0,
    grammarRematch: false,
    // Listening guided state
    listenClipIdx: 0,
    listenSpeed: "slow",      // slow | natural
    memMode: {},
    memSelected: {},
    memShuffled: {},
    // Writing state
    writingTimerId: null,
    writingLeftSec: 240,
    writingFirstKeyMs: 0,
    writingPasteAttempts: 0,
    // Coach & Server
    coachModalPayload: null,
    serverOnline: false,
    lanIp: "",
    port: 8765,
    activeAudio: null,
    railScrolledOnce: false,
  };

  let progress = {
    schemaVersion: 1,
    student: CFG.student.name,
    createdAt: new Date().toISOString(),
    lastSyncedAt: new Date().toISOString(),
    days: {},
    weakWordsVault: {},
    coachInbox: [],
    audioReplays: {},
  };

  function $(id) { return document.getElementById(id); }

  function escapeHtml(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function highlightWord(sentence, word) {
    const safe = escapeHtml(sentence);
    const cleaned = String(word || "").replace(/\(.*?\)/g, "").trim();
    if (!cleaned) return safe;
    const stemRaw = cleaned.slice(0, Math.max(4, cleaned.length - 1));
    const stemEsc = escapeHtml(stemRaw).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    try {
      const rx = new RegExp(`(\\b${stemEsc}[a-z]*\\b)`, "i");
      return safe.replace(rx, "<mark>$1</mark>");
    } catch (_) {
      return safe;
    }
  }

  function showToast(msg) {
    const el = $("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove("show"), 2600);
  }

  function ensureDayState(dayNum) {
    const k = String(dayNum);
    if (!progress.days[k]) {
      progress.days[k] = {
        clinicListening: {},
        clinicPron: [],
        clinicQuiz: {},
        vocabLearned: [],
        vocabHard: [],
        vocabMatchedSets: [],
        vocabQuiz: {},
        grammarLearned: [],
        grammarQuiz: {},
        listeningMemory: {},
        listeningConv: {},
        convReplays: 0,
        writing: null,
        speakingChecklist: [],
        speakingPlayedAudios: [],
      };
    }
    const ds = progress.days[k];
    if (!ds.vocabMatchedSets) ds.vocabMatchedSets = [];
    if (!ds.clinicListening) ds.clinicListening = {};
    if (!ds.clinicPron) ds.clinicPron = [];
    if (!ds.clinicQuiz) ds.clinicQuiz = {};
    if (!ds.grammarLearned) ds.grammarLearned = [];
    if (!ds.speakingPlayedAudios) ds.speakingPlayedAudios = [];
    return ds;
  }

  function getActiveDayData() {
    return DAYS[ui.activeDayNum] || DAYS[CFG.currentDay];
  }

  function playOneShotAudio(src) {
    if (ui.activeAudio) {
      try { ui.activeAudio.pause(); ui.activeAudio.currentTime = 0; } catch (_) {}
    }
    const a = new Audio(src);
    ui.activeAudio = a;
    a.play().catch(() => showToast("Tap again to play audio."));
  }

  function stopWritingTimer() {
    if (ui.writingTimerId) {
      clearInterval(ui.writingTimerId);
      ui.writingTimerId = null;
    }
  }

  // ---------------- SEQUENTIAL STAGE LOCK LOGIC ----------------
  function getStageStatuses(day, dState) {
    const stages = getStagesForDay(day);
    const hasClinic = Boolean(day.fixMistakes);

    let fmDone = true;
    let fmProgressLabel = "";
    let fmPct = 100;
    if (hasClinic) {
      const fm = day.fixMistakes;
      const lrDone = Object.keys(dState.clinicListening || {}).length;
      const lrTot = (fm.listeningRescue || []).length;
      const prDone = (dState.clinicPron || []).length;
      const prTot = (fm.pronDrills || []).length;
      const fqDone = Object.keys(dState.clinicQuiz || {}).length;
      const fqTot = (fm.quiz || []).length;
      const tot = lrTot + prTot + fqTot;
      const cur = lrDone + prDone + fqDone;
      fmDone = lrDone >= lrTot && prDone >= prTot && fqDone >= fqTot;
      fmProgressLabel = `${cur}/${tot} fixed`;
      fmPct = Math.round((cur / Math.max(1, tot)) * 100);
    }

    const vAns = Object.keys(dState.vocabQuiz || {}).length;
    const vTot = day.vocab.quiz.length;
    const vDone = vAns >= vTot;

    const gAns = Object.keys(dState.grammarQuiz || {}).length;
    const gTot = day.grammar.quiz.length;
    const gDone = gAns >= gTot;

    const lMemAns = Object.keys(dState.listeningMemory || {}).length;
    const lMemTot = day.listening.memoryDrills.length;
    const lConvAns = Object.keys(dState.listeningConv || {}).length;
    const lConvTot = day.listening.conversation.questions.length;
    const lDone = lMemAns >= lMemTot && lConvAns >= lConvTot;

    const hasWriting = Boolean(day.writing);
    const wDone = hasWriting ? Boolean(dState.writing) : true;
    const spTicked = (dState.speakingChecklist || []).length;
    const spDone = spTicked >= day.speaking.tasks.length;

    const map = {
      vocab: {
        completed: vDone,
        unlocked: fmDone,
        progressLabel: `${vAns}/${vTot} tested`,
        pct: Math.round((vAns / Math.max(1, vTot)) * 100),
      },
      grammar: {
        completed: gDone,
        unlocked: fmDone && vDone,
        progressLabel: `${gAns}/${gTot} traps`,
        pct: Math.round((gAns / Math.max(1, gTot)) * 100),
      },
      listening: {
        completed: lDone,
        unlocked: fmDone && vDone && gDone,
        progressLabel: `${lMemAns + lConvAns}/${lMemTot + lConvTot} done`,
        pct: Math.round(((lMemAns + lConvAns) / Math.max(1, lMemTot + lConvTot)) * 100),
      },
      writing: {
        completed: wDone,
        unlocked: fmDone && vDone && gDone && lDone,
        progressLabel: dState.writing ? `${dState.writing.wpm} WPM • ${dState.writing.score}%` : (hasWriting ? "4 min • 30+ WPM" : "Off today"),
        pct: wDone ? 100 : 0,
      },
      speaking: {
        completed: spDone,
        unlocked: fmDone && vDone && gDone && lDone && wDone,
        progressLabel: `${spTicked}/${day.speaking.tasks.length} voice tasks`,
        pct: Math.round((spTicked / Math.max(1, day.speaking.tasks.length)) * 100),
      },
    };

    if (hasClinic) {
      map.fixMistakes = {
        completed: fmDone,
        unlocked: true,
        progressLabel: fmProgressLabel,
        pct: fmPct,
      };
    }

    let nextStage = stages[0];
    for (const st of stages) {
      if (map[st.key].unlocked && !map[st.key].completed) {
        nextStage = st;
        break;
      }
      if (map[st.key].completed) nextStage = st;
    }

    const completedCount = stages.filter((s) => map[s.key].completed).length;
    const overallPct = Math.round((completedCount / stages.length) * 100);
    return { stages, map, nextStage, completedCount, overallPct };
  }

  // ---------------- LIVE COACH SYNC ----------------
  function saveLocal() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(progress)); } catch (_) {}
  }

  function updateSyncPill(online, tsStr) {
    const pill = $("sync-pill");
    const txt = $("sync-text");
    if (online) {
      pill.classList.remove("offline");
      const hhmm = tsStr ? tsStr.slice(11, 16) : new Date().toTimeString().slice(0, 5);
      txt.textContent = `Synced ${hhmm}`;
    } else if (!IS_LOCAL_HOST) {
      pill.classList.remove("offline");
      txt.textContent = "Saved 24/7";
    } else {
      pill.classList.add("offline");
      txt.textContent = "Saved Locally";
    }
  }

  let syncTimer = null;
  function scheduleSync(immediate) {
    progress.lastSyncedAt = new Date().toISOString();
    saveLocal();
    updateTopBadges();
    clearTimeout(syncTimer);
    if (!IS_LOCAL_HOST) {
      updateSyncPill(false);
      return;
    }
    if (immediate) pushSyncNow();
    else syncTimer = setTimeout(pushSyncNow, 300);
  }

  function buildCoachReportText() {
    const day = getActiveDayData();
    const dState = ensureDayState(day.day);
    let clinicLine = "";
    if (day.fixMistakes) {
      const fm = day.fixMistakes;
      const lrOk = Object.values(dState.clinicListening || {}).filter((x) => x.correct).length;
      const prOk = (dState.clinicPron || []).length;
      const fqArr = Object.values(dState.clinicQuiz || {});
      const fqOk = fqArr.filter((x) => x.correct || x.rematched).length;
      const fqWrong = fqArr.filter((x) => !x.correct).map((x) => {
        const q = (fm.quiz || []).find((item) => item.id === x.id);
        const pickedL = typeof x.pickedIdx === "number" ? String.fromCharCode(65 + x.pickedIdx) : "?";
        const rightL = q && typeof q.answer === "number" ? String.fromCharCode(65 + q.answer) : "?";
        return `${x.id}:${pickedL}->${rightL}${x.rematched ? "(fixed)" : ""}`;
      });
      clinicLine = `Pre-Day Clinic: Listening Rescue ${lrOk}/${fm.listeningRescue.length} • Short Pron Clips ${prOk}/${fm.pronDrills.length} • Fix Traps ${fqOk}/${fm.quiz.length}${fqWrong.length ? " | Missed: " + fqWrong.join(", ") : ""}`;
    }
    const vq = Object.values(dState.vocabQuiz || {});
    const vOk = vq.filter((x) => x.correct || x.rematched).length;
    const vWrong = vq.filter((x) => !x.correct).map((x) => `${x.id}:${x.pickedText}->${x.correctText}${x.rematched ? "(fixed)" : ""}`);
    const gq = Object.values(dState.grammarQuiz || {});
    const gOk = gq.filter((x) => x.correct || x.rematched).length;
    const gWrong = gq.filter((x) => !x.correct).map((x) => `${x.id}:${x.pickedText}->${x.correctText}${x.rematched ? "(fixed)" : ""}`);
    const lm = Object.values(dState.listeningMemory || {});
    const lmPass = lm.filter((x) => x.passed).length;
    const lc = Object.values(dState.listeningConv || {});
    const lcOk = lc.filter((x) => x.correct).length;
    const wr = dState.writing;
    const weakWords = Object.values(progress.weakWordsVault || {}).filter((w) => (w.mastery || 0) < 3).map((w) => `${w.word}(${w.mastery || 0}/3)`);
    const inbox = (progress.coachInbox || []).map((i) => `${i.section}: ${i.label}${i.note ? " (" + i.note + ")" : ""}`);

    return [
      `AMIR B2 ACADEMY — DAY ${pad2(day.day)} REPORT`,
      clinicLine,
      `Vocab: ${vOk}/${day.vocab.quiz.length}${vWrong.length ? " | Missed: " + vWrong.join("; ") : ""}`,
      `Grammar: ${gOk}/${day.grammar.quiz.length}${gWrong.length ? " | Missed: " + gWrong.join("; ") : ""}`,
      `Listening: Memory ${lmPass}/${day.listening.memoryDrills.length} • Dialogue ${lcOk}/${day.listening.conversation.questions.length} (replays: ${dState.convReplays || 0})`,
      day.writing ? (wr ? `Email: ${wr.score}% • ${wr.wpm} WPM • ${wr.wordCount}w • Paste:${wr.pasteAttempts || 0}${wr.issues.length ? " | Notes: " + wr.issues.join(" ; ") : ""}` : "Email: Not submitted yet") : "",
      `Speaking Ticked: ${(dState.speakingChecklist || []).length}/${day.speaking.tasks.length}`,
      weakWords.length ? `Weak Words: ${weakWords.join(", ")}` : "Weak Words: None",
      inbox.length ? `Coach Questions: ${inbox.join(" | ")}` : "",
      wr && wr.emailText ? `\n--- EMAIL DRAFT ---\n${wr.emailText}` : "",
    ].filter(Boolean).join("\n");
  }

  async function sendReportToCloudAndCopy() {
    const day = getActiveDayData();
    const dState = ensureDayState(day.day);
    const vq = Object.values(dState.vocabQuiz || {});
    const gq = Object.values(dState.grammarQuiz || {});
    const lm = Object.values(dState.listeningMemory || {});
    const lc = Object.values(dState.listeningConv || {});
    const wr = dState.writing;
    const reportText = buildCoachReportText();

    const vPct = Math.round((vq.filter((x) => x.correct || x.rematched).length / Math.max(1, day.vocab.quiz.length)) * 100);
    const gPct = Math.round((gq.filter((x) => x.correct || x.rematched).length / Math.max(1, day.grammar.quiz.length)) * 100);
    const lPct = Math.round(((lm.filter((x) => x.passed).length + lc.filter((x) => x.correct).length) / Math.max(1, day.listening.memoryDrills.length + day.listening.conversation.questions.length)) * 100);
    const wPct = wr ? wr.score : 0;
    const total = day.writing ? Math.round((vPct + gPct + lPct + wPct) / 4) : Math.round((vPct + gPct + lPct) / 3);

    if (IS_LOCAL_HOST) {
      await pushSyncNow();
    }
    try {
      await fetch(APPS_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          name: CFG.student.name,
          email: "amir.academy@local",
          phone: "01000000000",
          goal: `Amir Academy — Day ${pad2(day.day)}`,
          cefr: total >= 80 ? "B2" : total >= 65 ? "B1+" : "B1",
          cefrTitle: `Day ${pad2(day.day)} Silent Progress`,
          totalScore: total,
          grammarScore: `Grammar ${gPct}%`,
          listeningScore: `Listening ${lPct}%`,
          vocabScore: `Vocab ${vPct}%`,
          writingScore: wr ? `Email ${wPct}% (${wr.wpm} WPM)` : (day.writing ? "Email 0%" : "Email Off"),
          weakestSkill: Object.values(progress.weakWordsVault || {}).filter((w) => (w.mastery || 0) < 3).map((w) => w.word).join(", ") || "None",
          focusWarnings: 0,
          pasteAttempts: wr ? (wr.pasteAttempts || 0) : 0,
          writingIssues: (progress.coachInbox || []).map((i) => `${i.section}: ${i.label}`),
          roadmap: reportText,
          w1Text: wr ? wr.emailText : "",
          w2Text: "",
        }),
      });
    } catch (_) {}

    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(reportText);
        showToast("✅ تم إرسال التقرير لشيت الكوتش ونسخه — تقدر تلزقه في الشات!");
        return;
      } catch (_) {}
    }
    showToast(`✅ تم إرسال تقرير Day ${pad2(day.day)} للكوتش!`);
  }

  async function pushSyncNow() {
    if (!IS_LOCAL_HOST) {
      updateSyncPill(false);
      return;
    }
    try {
      const resp = await fetch("/api/sync", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(progress),
      });
      if (!resp.ok) throw new Error("HTTP " + resp.status);
      const data = await resp.json();
      ui.serverOnline = true;
      updateSyncPill(true, data.savedAt);
    } catch (_) {
      ui.serverOnline = false;
      updateSyncPill(false);
    }
  }

  async function initLiveSync() {
    let localData = null;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) localData = JSON.parse(raw);
    } catch (_) {}

    if (!IS_LOCAL_HOST) {
      if (localData) progress = localData;
      ui.serverOnline = false;
      updateSyncPill(false);
      ensureDayState(ui.activeDayNum);
      updateTopBadges();
      renderApp();
      return;
    }

    try {
      const [hResp, pResp] = await Promise.all([
        fetch("/api/health", { cache: "no-store" }),
        fetch("/api/progress", { cache: "no-store" }),
      ]);
      if (hResp.ok) {
        const h = await hResp.json();
        ui.lanIp = h.lanIp || "";
        ui.port = h.port || 8765;
        ui.serverOnline = true;
      }
      if (pResp.ok) {
        const serverData = await pResp.json();
        const localCount = localData ? JSON.stringify(localData.days || {}).length + Object.keys(localData.weakWordsVault || {}).length : 0;
        const serverCount = JSON.stringify(serverData.days || {}).length + Object.keys(serverData.weakWordsVault || {}).length;
        if (localData && localCount > serverCount && (localData.lastSyncedAt || "") > (serverData.lastSyncedAt || "")) {
          progress = localData;
          await pushSyncNow();
        } else {
          progress = serverData;
          saveLocal();
          updateSyncPill(true, serverData.lastSyncedAt);
        }
      }
    } catch (_) {
      if (localData) progress = localData;
      ui.serverOnline = false;
      updateSyncPill(false);
    }

    ensureDayState(ui.activeDayNum);
    updateTopBadges();
    renderApp();
  }

  function updateTopBadges() {
    const activeWeak = Object.values(progress.weakWordsVault || {}).filter((w) => (w.mastery || 0) < 3).length;
    const inboxCount = (progress.coachInbox || []).length;
    const bv = $("badge-vault");
    const bi = $("badge-inbox");
    bv.textContent = String(activeWeak);
    bv.classList.toggle("alert", activeWeak > 0);
    bi.textContent = String(inboxCount);
    bi.classList.toggle("alert", inboxCount > 0);
  }

  function addWordToVault(wordObj, source) {
    if (!wordObj || !wordObj.id) return;
    const existing = progress.weakWordsVault[wordObj.id];
    if (existing) {
      existing.misses = (existing.misses || 0) + (source === "quiz-miss" ? 1 : 0);
      existing.mastery = Math.max(0, (existing.mastery || 0) - (source === "quiz-miss" ? 1 : 0));
      existing.source = source;
      existing.updatedAt = new Date().toISOString();
    } else {
      progress.weakWordsVault[wordObj.id] = {
        id: wordObj.id,
        day: ui.activeDayNum,
        word: wordObj.word,
        phonetic: wordObj.phonetic,
        audio: wordObj.audio,
        meaningAr: wordObj.shortAr || wordObj.meaningAr,
        synonym: wordObj.synonym,
        antonym: wordObj.antonym,
        hookAr: wordObj.hookAr,
        source,
        misses: source === "quiz-miss" ? 1 : 0,
        mastery: 0,
        updatedAt: new Date().toISOString(),
      };
    }
  }

  // ---------------- TOP BAR & MODAL BINDINGS ----------------
  function leaveInterviewLabIfActive() {
    if (window.stopHRInterviewLab) window.stopHRInterviewLab();
  }
  $("brand-home-btn").addEventListener("click", () => {
    stopWritingTimer();
    leaveInterviewLabIfActive();
    ui.mode = "day-home";
    ui.activeStageKey = null;
    if (window.location.hash === "#interview") history.replaceState(null, "", window.location.pathname + window.location.search);
    renderApp();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  if ($("btn-mode-bootcamp")) {
    $("btn-mode-bootcamp").addEventListener("click", () => {
      stopWritingTimer();
      leaveInterviewLabIfActive();
      ui.mode = "day-home";
      ui.activeStageKey = null;
      if (window.location.hash === "#interview") history.replaceState(null, "", window.location.pathname + window.location.search);
      renderApp();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
  if ($("btn-mode-interview")) {
    $("btn-mode-interview").addEventListener("click", () => {
      stopWritingTimer();
      ui.mode = "interview-lab";
      ui.activeStageKey = null;
      if (window.location.hash !== "#interview") history.replaceState(null, "", "#interview");
      renderApp();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
  $("btn-open-vault").addEventListener("click", () => {
    stopWritingTimer();
    leaveInterviewLabIfActive();
    ui.mode = ui.mode === "vault" ? "day-home" : "vault";
    renderApp();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  $("btn-open-analytics").addEventListener("click", () => {
    stopWritingTimer();
    leaveInterviewLabIfActive();
    ui.mode = ui.mode === "analytics" ? "day-home" : "analytics";
    renderApp();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  $("sync-pill").style.cursor = "pointer";
  $("sync-pill").addEventListener("click", () => sendReportToCloudAndCopy());

  function openCoachModal(section, label) {
    ui.coachModalPayload = { day: ui.activeDayNum, section, label };
    $("coach-modal-target").textContent = `[Day ${ui.activeDayNum} • ${section}] ${label}`;
    $("coach-modal-note").value = "";
    $("coach-modal-bg").classList.add("open");
    $("coach-modal-note").focus();
  }
  function closeCoachModal() {
    $("coach-modal-bg").classList.remove("open");
    ui.coachModalPayload = null;
  }
  $("btn-coach-cancel").addEventListener("click", closeCoachModal);
  $("coach-modal-bg").addEventListener("click", (e) => { if (e.target === $("coach-modal-bg")) closeCoachModal(); });
  $("btn-coach-save").addEventListener("click", () => {
    if (!ui.coachModalPayload) return;
    const note = $("coach-modal-note").value.trim();
    progress.coachInbox = progress.coachInbox || [];
    progress.coachInbox.unshift({
      id: "ci_" + Date.now(),
      day: ui.coachModalPayload.day,
      section: ui.coachModalPayload.section,
      label: ui.coachModalPayload.label,
      note,
      createdAt: new Date().toISOString(),
    });
    closeCoachModal();
    scheduleSync(true);
    showToast("تم الحفظ في صندوق الكوتش ✅");
  });

  // ---------------- TOP 21-DAY ROADMAP RAIL ----------------
  function renderTopRoadmapRail() {
    const railWrap = $("roadmap-rail-wrap");
    const showRail = ui.mode === "day-home" || ui.mode === "archive";
    railWrap.classList.toggle("hidden", !showRail);
    if (!showRail) return;

    $("rail-phases").innerHTML = CFG.phases.map((ph) => {
      const isCurPhase = ph.daysRange[0] <= CFG.currentDay && CFG.currentDay <= ph.daysRange[1];
      return `<span class="phase-tag ${isCurPhase ? "active" : ""}">P${ph.num}: Days ${ph.daysRange[0]}–${ph.daysRange[1]}</span>`;
    }).join("");
    $("rail-progress-label").textContent = `Day ${pad2(CFG.currentDay)} of ${CFG.totalDays} • ${Math.round((CFG.currentDay / CFG.totalDays) * 100)}%`;

    $("rail-track").innerHTML = CFG.daysMeta.map((d) => {
      const isViewingArchive = ui.mode === "archive" && ui.archiveDayNum === d.day;
      const stateIcon = d.status === "completed" ? "✓" : d.status === "active" ? "START" : "🔒";
      return `
        <button class="day-pill ${d.status} ${isViewingArchive ? "viewing" : ""}" data-railday="${d.day}" data-railstatus="${d.status}">
          <span class="day-pill-num">DAY ${String(d.day).padStart(2, "0")}</span>
          <span class="day-pill-state">${stateIcon}</span>
        </button>
      `;
    }).join("");

    $("rail-track").querySelectorAll("[data-railday]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const dNum = Number(btn.dataset.railday);
        const st = btn.dataset.railstatus;
        if (st === "locked") {
          showToast(`🔒 Day ${String(dNum).padStart(2, "0")} مقفول — يفتح بأمرك بعد ما تخلص اليوم الحالي!`);
          return;
        }
        if (st === "active") {
          ui.mode = "day-home";
          ui.activeDayNum = dNum;
          renderApp();
          return;
        }
        ui.mode = "archive";
        ui.archiveDayNum = dNum;
        renderApp();
      });
    });

    if (!ui.railScrolledOnce) {
      ui.railScrolledOnce = true;
      requestAnimationFrame(() => {
        const activeNode = $("rail-track") && $("rail-track").querySelector(".day-pill.active");
        if (activeNode) activeNode.scrollIntoView({ behavior: "instant", inline: "start", block: "nearest" });
      });
    }
  }

  // ---------------- MASTER RENDER ----------------
  function renderApp() {
    $("btn-open-vault").classList.toggle("active", ui.mode === "vault");
    $("btn-open-analytics").classList.toggle("active", ui.mode === "analytics");
    if ($("btn-mode-bootcamp")) $("btn-mode-bootcamp").classList.toggle("active", ui.mode !== "interview-lab");
    if ($("btn-mode-interview")) $("btn-mode-interview").classList.toggle("active", ui.mode === "interview-lab");
    renderTopRoadmapRail();

    if (ui.mode === "interview-lab" && window.renderHRInterviewLab) {
      window.renderHRInterviewLab($("main-root"), {
        showToast,
        onBackToBootcamp: () => {
          ui.mode = "day-home";
          ui.activeStageKey = null;
          if (window.location.hash === "#interview") history.replaceState(null, "", window.location.pathname + window.location.search);
          renderApp();
          window.scrollTo({ top: 0, behavior: "smooth" });
        },
      });
      return;
    }

    if (ui.mode === "day-home") renderDayHome();
    else if (ui.mode === "stage") renderFocusedStage();
    else if (ui.mode === "archive") renderArchiveView();
    else if (ui.mode === "vault") renderVaultView();
    else if (ui.mode === "analytics") renderAnalyticsView();
  }

  // ---------------- MODE 1: ACTIVE DAY HOME (HERO + START CTA + SEQUENTIAL PATH) ----------------
  function renderDayHome() {
    const day = getActiveDayData();
    const dState = ensureDayState(day.day);
    const st = getStageStatuses(day, dState);
    const stages = st.stages;

    const anyProgress =
      Object.keys(dState.clinicListening || {}).length > 0 ||
      (dState.clinicPron || []).length > 0 ||
      Object.keys(dState.clinicQuiz || {}).length > 0 ||
      Object.keys(dState.vocabQuiz || {}).length > 0 ||
      (dState.vocabLearned || []).length > 0;

    const ctaText = st.completedCount === stages.length
      ? `🏆 Review Day ${pad2(day.day)} Stages`
      : anyProgress
        ? `▶ Continue — Stage ${st.nextStage.num}: ${st.nextStage.title}`
        : day.fixMistakes
          ? `🩹 Start Step 1: Pre-Day ${pad2(day.day)} Mistakes Clinic`
          : `▶ Start Day ${pad2(day.day)}`;

    const heroRuleAr = day.fixMistakes && !st.map.fixMistakes.completed
      ? `🔒 قبل ما يفتح Day ${pad2(day.day)}: خلّص عيادة تصحيح أخطاء Day ${pad2(day.day - 1)} (${(day.fixMistakes.listeningRescue || []).length} مراجعة + ${(day.fixMistakes.pronDrills || []).length} مقاطع قصيرة + ${(day.fixMistakes.quiz || []).length} فخاخ) وهيفتحلك باقي اليوم تلقائياً!`
      : `🔒 نظام المراحل بالترتيب: كل مرحلة بتقفل اللي بعدها وتجهّز دماغك ليها.`;

    $("main-root").innerHTML = `
      <div class="card card-luxury">
        <div class="btn-row space-between keep-inline">
          <span class="eyebrow gold">DAY ${pad2(day.day)} • ${escapeHtml(day.badge)}</span>
          <span class="eyebrow emerald">${st.completedCount} / ${stages.length} Stages Complete</span>
        </div>
        <h1>${escapeHtml(day.title)}</h1>
        <p class="ar muted" style="color:#d4d4d8;">${escapeHtml(day.subtitleAr)}</p>

        <div class="bar-track" style="margin-top:14px;">
          <div class="bar-fill" style="width:${st.overallPct}%;"></div>
        </div>

        <div class="hero-cta-row">
          <div class="ar muted" style="font-size:0.84rem;">${heroRuleAr}</div>
          <button class="btn btn-gold btn-lg" id="btn-hero-start">${escapeHtml(ctaText)}</button>
        </div>
      </div>

      <div class="card">
        <div class="btn-row space-between keep-inline" style="margin-bottom:6px;">
          <h2>Today's ${stages.length}-Stage Path (In Order)</h2>
          <span class="muted">Finish each stage to unlock the next</span>
        </div>

        <div class="stage-timeline">
          ${stages.map((stage) => {
            const info = st.map[stage.key];
            const cls = info.completed ? "completed" : info.unlocked ? "unlocked" : "locked";
            const badgeText = info.completed ? "✓" : info.unlocked ? `0${stage.num}` : "🔒";
            const rightEl = info.completed
              ? `<span class="eyebrow emerald">DONE • Review</span>`
              : info.unlocked
                ? `<span class="btn btn-gold btn-sm">Start →</span>`
                : `<span class="eyebrow">🔒 Finish Stage ${stage.num - 1}</span>`;
            return `
              <div class="stage-row ${cls}" data-openstage="${stage.key}">
                <div class="stage-left">
                  <div class="stage-num-badge">${badgeText}</div>
                  <div>
                    <div class="stage-title">${stage.icon} Stage ${stage.num}: ${escapeHtml(stage.title)}</div>
                    <div class="stage-meta ar">${escapeHtml(stage.titleAr)} • <b style="color:#d4d4d8;">${escapeHtml(info.progressLabel)}</b></div>
                  </div>
                </div>
                <div class="stage-right">${rightEl}</div>
              </div>
            `;
          }).join("")}
        </div>
        <div class="btn-row space-between" style="margin-top:16px; padding-top:14px; border-top:1px solid var(--border);">
          <span class="ar muted" style="font-size:0.82rem;">خلصت أو عاوز الكوتش يشوف نتيجتك وأخطائك؟</span>
          <button class="btn btn-ghost btn-sm" id="btn-home-send-report">📤 إرسال / نسخ نتيجتي للكوتش</button>
        </div>
      </div>
    `;

    $("btn-home-send-report").addEventListener("click", () => sendReportToCloudAndCopy());

    $("btn-hero-start").addEventListener("click", () => {
      openStage(st.nextStage.key);
    });

    $("main-root").querySelectorAll("[data-openstage]").forEach((row) => {
      row.addEventListener("click", () => {
        const key = row.dataset.openstage;
        const info = st.map[key];
        const stageObj = stages.find((s) => s.key === key);
        if (!info.unlocked) {
          showToast(`🔒 مقفولة! خلّص Stage ${stageObj.num - 1} الأول عشان تفتح ${stageObj.title}`);
          return;
        }
        openStage(key);
      });
    });
  }

  function openStage(stageKey) {
    stopWritingTimer();
    ui.mode = "stage";
    ui.activeStageKey = stageKey;
    renderApp();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ---------------- MODE 2: DISTRACTION-FREE FOCUSED STAGE ----------------
  function renderFocusedStage() {
    const day = getActiveDayData();
    const dState = ensureDayState(day.day);
    const st = getStageStatuses(day, dState);
    const stages = st.stages;
    const stageObj = stages.find((s) => s.key === ui.activeStageKey) || stages[0];
    const stageInfo = st.map[stageObj.key];
    const nextStageObj = stages.find((s) => s.num === stageObj.num + 1) || null;

    const completeHeading = !nextStageObj
      ? `🏆 قفّلت Day ${pad2(day.day)} بالكامل!`
      : stageObj.key === "fixMistakes"
        ? `🎉 قفّلت عيادة أخطاء Day ${pad2(day.day - 1)}! أهلاً بيك في Day ${pad2(day.day)} 🚀`
        : `🎉 عاش يا أمير! فتحت المرحلة ${nextStageObj.num}: ${nextStageObj.title}`;

    $("main-root").innerHTML = `
      <div class="stage-focus-bar">
        <button class="btn btn-ghost btn-sm" id="btn-back-dayhome">← خريطة اليوم (Day ${pad2(day.day)})</button>
        <div style="display:flex; align-items:center; gap:8px;">
          <span class="eyebrow gold">STAGE ${stageObj.num} OF ${stages.length}</span>
          <span style="font-weight:800; font-size:0.9rem;">${stageObj.icon} ${escapeHtml(stageObj.title)}</span>
        </div>
        <span class="eyebrow ${stageInfo.completed ? "emerald" : ""}">${escapeHtml(stageInfo.progressLabel)}</span>
      </div>

      <div id="focused-stage-body"></div>

      ${stageInfo.completed ? `
        <div class="stage-unlock-banner">
          <span class="eyebrow emerald">STAGE ${stageObj.num} COMPLETED</span>
          <h2 class="ar" style="margin:8px 0 6px;">${escapeHtml(completeHeading)}</h2>
          <p class="ar muted" style="margin-bottom:14px;">${nextStageObj ? escapeHtml(nextStageObj.whyAr) : `ابعت فويساتك للكوتش في الشات عشان نقيّمك ونفتحلك Day ${pad2(day.day + 1)}!`}</p>
          ${nextStageObj
            ? `<button class="btn btn-gold btn-lg" id="btn-unlock-next">Start Stage ${nextStageObj.num}: ${escapeHtml(nextStageObj.title)} →</button>`
            : `<button class="btn btn-gold" id="btn-finish-home">العودة لخريطة اليوم ←</button>`}
        </div>
      ` : ""}
    `;

    $("btn-back-dayhome").addEventListener("click", () => {
      stopWritingTimer();
      ui.mode = "day-home";
      renderApp();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    const nextBtn = $("btn-unlock-next");
    if (nextBtn && nextStageObj) nextBtn.addEventListener("click", () => openStage(nextStageObj.key));
    const finBtn = $("btn-finish-home");
    if (finBtn) finBtn.addEventListener("click", () => { ui.mode = "day-home"; renderApp(); });

    const target = $("focused-stage-body");
    if (stageObj.key === "fixMistakes") renderFixMistakesStage(target, day, dState);
    else if (stageObj.key === "vocab") renderVocabStage(target, day, dState);
    else if (stageObj.key === "grammar") renderGrammarStage(target, day, dState);
    else if (stageObj.key === "listening") renderListeningStage(target, day, dState);
    else if (stageObj.key === "writing") renderWritingStage(target, day, dState, stageObj);
    else if (stageObj.key === "speaking") renderSpeakingStage(target, day, dState);
  }

  // ---------------- PRE-DAY STAGE 1: FULL MISTAKES CLINIC (SHORT CLIPS + X-RAY) ----------------
  function renderFixMistakesStage(root, day, dState) {
    const fm = day.fixMistakes;
    const lrList = fm.listeningRescue || [];
    const prList = fm.pronDrills || [];
    const fqList = fm.quiz || [];

    const lrDone = lrList.filter((x) => dState.clinicListening[x.id]).length;
    const prDone = prList.filter((x) => (dState.clinicPron || []).includes(x.id)).length;
    const fqDone = fqList.filter((x) => dState.clinicQuiz[x.id]).length;
    const fqWrongIds = fqList
      .filter((q) => dState.clinicQuiz[q.id] && !dState.clinicQuiz[q.id].correct && !dState.clinicQuiz[q.id].rematched)
      .map((q) => q.id);

    let bodyHtml = "";

    if (ui.clinicStep === "listening") {
      const introHtml = fm.tab1IntroAr || `🎧 <b>تصحيح أخطاء الاستماع بتاعة Day ${pad2(day.day - 1)} (مقاطع 4–5 ثواني بس!):</b> بدل ما تعيد ريكورد طويل، قصّينا ليك الـ 4 جمل اللي فيهم مفتاح الإجابة بالظبط — اسمع كل 5 ثواني ولقط الدليل!`;
      const playLabel = fm.tab1PlayBtnAr || "🔊 اسمع المقطع (5 ثواني)";
      const revealedLabel = fm.tab1RevealedLabel || "🗣️ Exact line";
      bodyHtml = `
        <div class="hook-box ar" style="margin-bottom:14px;">
          ${introHtml}
        </div>
        ${lrList.map((item) => {
          const rec = dState.clinicListening[item.id];
          const answered = Boolean(rec);
          const isSilent = Boolean(item.silentExam || fm.silentExamTab1);
          return `
            <div class="quiz-item ${answered ? (rec.correct ? "correct" : "wrong") : ""}">
              <div class="btn-row space-between keep-inline">
                <span class="eyebrow gold">${escapeHtml(item.questionTag)}</span>
                ${isSilent ? `<span class="eyebrow ${answered ? "emerald" : "rose"}">${answered ? "🔓 UNLOCKED" : "🔇 EXAM MODE (NO AUDIO)"}</span>` : `<button class="btn btn-gold btn-sm" data-cplay="${escapeHtml(item.audio)}">${escapeHtml(playLabel)}</button>`}
              </div>
              <div class="quiz-prompt ${isSilent ? "" : "ar"}" style="margin-top:10px;">${escapeHtml(item.prompt)}</div>
              <div class="options-grid" style="grid-template-columns:1fr;">
                ${item.options.map((opt, oi) => {
                  let cls = "opt-btn";
                  if (answered) {
                    if (oi === item.answer) cls += " is-correct";
                    else if (oi === rec.pickedIdx) cls += " is-wrong";
                  }
                  return `<button class="${cls}" ${answered ? "disabled" : ""} data-clr="${item.id}" data-oi="${oi}">${String.fromCharCode(65 + oi)}. ${escapeHtml(opt)}</button>`;
                }).join("")}
              </div>
              ${answered ? `
                <div class="micro-fix ${rec.correct ? "ok" : "err"}">
                  ${isSilent && item.audio ? `<div style="margin-bottom:8px;"><button class="btn btn-gold btn-sm" data-cplay="${escapeHtml(item.audio)}">🔊 اسمع المثال دلوقتي</button></div>` : ""}
                  <div style="font-size:0.86rem; color:#fff; margin-bottom:6px;">
                    <b>${escapeHtml(revealedLabel)}:</b> "${escapeHtml(item.spokenLine)}"
                  </div>
                  <div style="font-size:0.84rem; color:var(--gold); font-weight:700; margin-bottom:6px;">
                    🔑 Key Clue: ${escapeHtml(item.cluePhrase)}
                  </div>
                  <div class="ar">${rec.correct ? "✅ ممتاز!" : "💡 شوف الدليل:"} ${escapeHtml(item.earTipAr)}</div>
                </div>
              ` : ""}
            </div>
          `;
        }).join("")}
        ${lrDone >= lrList.length ? `
          <div class="btn-row" style="justify-content:flex-end; margin-top:14px;">
            <button class="btn btn-gold" id="btn-clinic-to-pron">التالي: 🗣️ مقاطع النطق القصيرة (${prList.length} مقاطع × 4 ثواني) →</button>
          </div>
        ` : ""}
      `;
    } else if (ui.clinicStep === "pron") {
      bodyHtml = `
        <div class="hook-box ar" style="margin-bottom:14px;">
          🗣️ <b>مقاطع قصيرة مركزة (3–5 ثواني لكل خطأ) بدون ريكورد طويل:</b> اضغط 🔊 اسمع الجملة، كررها بصوت عالي مرتين صح، واضغط ✅ تم!
        </div>
        ${prList.map((p) => {
          const isDone = (dState.clinicPron || []).includes(p.id);
          return `
            <div class="clinic-pron-card ${isDone ? "done" : ""}">
              <div class="btn-row space-between keep-inline" style="margin-bottom:8px;">
                <span class="eyebrow ${isDone ? "emerald" : "gold"}">${escapeHtml(p.tag)}</span>
                <button class="btn btn-gold btn-sm" data-cplay="${escapeHtml(p.audio)}">🔊 اسمع (4 ثواني)</button>
              </div>
              <h3 style="margin-bottom:8px;">${escapeHtml(p.title)}</h3>
              <div class="vs-grid">
                <div class="vs-box wrong">❌ Day ${pad2(day.day - 1)}: ${escapeHtml(p.wrongText)}</div>
                <div class="vs-box right">✅ الصح: ${escapeHtml(p.rightText)}</div>
              </div>
              <div class="ar muted" style="font-size:0.86rem; color:#e4e4e7; margin-bottom:10px;">💡 ${escapeHtml(p.tipAr)}</div>
              <button class="btn ${isDone ? "btn-success" : "btn-ghost"} btn-sm" data-cpron="${p.id}">
                ${isDone ? "✅ سمعتها وكررتها صح!" : "⬜ اضغط بعد ما تسمعها وتكررها بصوت عالي"}
              </button>
            </div>
          `;
        }).join("")}
        ${prDone >= prList.length ? `
          <div class="btn-row" style="justify-content:flex-end; margin-top:14px;">
            <button class="btn btn-gold" id="btn-clinic-to-quiz">${fm.emailXray ? `التالي: ✉️ مراجعة الإيميل + ${fqList.length} فخاخ نهائية →` : `التالي: ⚡ ${fqList.length} فخاخ سريعة →`}</button>
          </div>
        ` : ""}
      `;
    } else {
      const isRematch = ui.clinicStep === "rematch";
      const list = isRematch ? fqList.filter((q) => fqWrongIds.includes(q.id)) : fqList;
      bodyHtml = `
        ${!isRematch && fm.emailXray ? `
          <div class="clinic-xray-box">
            <span class="eyebrow rose">✉️ DAY ${pad2(day.day - 1)} EMAIL X-RAY — BEFORE vs AFTER</span>
            <h3 class="ar" style="margin:8px 0;">${escapeHtml(fm.emailXray.headingAr || `مراجعة أخطاء إيميل Day ${pad2(day.day - 1)} (Before vs After)`)}</h3>
            <div class="vs-grid">
              <div class="vs-box wrong" style="font-weight:600; font-size:0.84rem;">❌ ${escapeHtml(fm.emailXray.wrongSnippet)}</div>
              <div class="vs-box right" style="font-weight:600; font-size:0.84rem;">✅ ${escapeHtml(fm.emailXray.rightSnippet)}</div>
            </div>
            <div class="ar" style="display:flex; flex-direction:column; gap:6px; margin-top:8px;">
              ${fm.emailXray.bulletsAr.map((b) => `<div style="font-size:0.85rem; color:#e4e4e7; background:rgba(0,0,0,0.3); padding:8px 11px; border-radius:9px;">${escapeHtml(b)}</div>`).join("")}
            </div>
          </div>
        ` : ""}

        <div class="btn-row space-between" style="margin-bottom:10px; flex-wrap:wrap; gap:8px; align-items:center;">
          <h3 class="ar">${isRematch ? `🔥 صحّح الفخاخ اللي وقعت فيها (باقي ${list.length}):` : `⚡ اختبار قفل أخطاء Day ${pad2(day.day - 1)} (${fqList.length} فخاخ بـ X-Ray كامل):`}</h3>
          <div class="btn-row keep-inline" style="gap:6px; flex-wrap:wrap;">
            ${fqWrongIds.length > 0 && !isRematch ? `<button class="btn btn-danger btn-sm" id="btn-clinic-rematch">🔥 صحّح الغلطات (${fqWrongIds.length})</button>` : ""}
            ${fqDone > 0 && !isRematch ? `<button class="btn btn-ghost btn-sm" id="btn-clinic-reset">🔄 أعد الـ ${fqList.length} أسئلة</button>` : ""}
          </div>
        </div>

        ${list.map((q, idx) => {
          const rec = isRematch ? null : dState.clinicQuiz[q.id];
          const answered = Boolean(rec);
          const isFixed = Boolean(rec && (rec.correct || rec.rematched));
          return `
            <div class="quiz-item ${answered ? (isFixed ? "correct" : "wrong") : ""}">
              <div class="btn-row space-between keep-inline">
                <span class="eyebrow gold">${escapeHtml(q.tag || `TRAP #${idx + 1}`)}</span>
                <button class="btn btn-ghost btn-sm" data-cask="${escapeHtml(q.prompt)}">❓ اشرحهالي</button>
              </div>
              <div class="quiz-prompt">${escapeHtml(q.prompt)}</div>
              <div class="options-grid">
                ${q.options.map((opt, oi) => {
                  let cls = "opt-btn";
                  if (answered) {
                    if (oi === q.answer) cls += " is-correct";
                    else if (oi === rec.pickedIdx) cls += " is-wrong";
                  }
                  return `<button class="${cls}" ${answered ? "disabled" : ""} data-cfq="${q.id}" data-oi="${oi}" data-rematch="${isRematch ? "1" : "0"}">${String.fromCharCode(65 + oi)}. ${escapeHtml(opt)}</button>`;
                }).join("")}
              </div>
              ${answered ? `
                <div class="micro-fix ar ${isFixed ? "ok" : "err"}">
                  <div style="font-weight:800; margin-bottom:6px;">${rec.correct ? "✅ قفّلت الغلطة! بص التفصيل الكامل للـ 4 اختيارات:" : rec.rematched ? "✅ صحّحتها في الإعادة! بص التفصيل الكامل للـ 4 اختيارات:" : "❌ وقعت تاني — بص ليه كل اختيار غلط وإيه الصح:"}</div>
                  ${q.optionExplainsAr ? `
                    <div style="display:flex; flex-direction:column; gap:6px; margin-top:6px;">
                      ${q.optionExplainsAr.map((ex, ei) => `
                        <div style="padding:7px 10px; border-radius:8px; font-size:0.85rem; background:${ei === q.answer ? "rgba(16,185,129,0.16)" : "rgba(0,0,0,0.28)"}; border:1px solid ${ei === q.answer ? "rgba(16,185,129,0.45)" : "rgba(255,255,255,0.08)"}; color:${ei === q.answer ? "#a7f3d0" : "#e4e4e7"};">
                          <b>${String.fromCharCode(65 + ei)}.</b> ${escapeHtml(ex)}
                        </div>
                      `).join("")}
                    </div>
                  ` : ""}
                  ${q.ruleTipAr ? `<div style="margin-top:8px; padding:8px 10px; border-radius:8px; background:rgba(245,196,81,0.1); border:1px solid rgba(245,196,81,0.3); color:#fde68a; font-size:0.85rem;">🎯 <b>${escapeHtml(q.ruleTipAr)}</b></div>` : ""}
                </div>
              ` : ""}
            </div>
          `;
        }).join("")}
      `;
    }

    root.innerHTML = `
      <div class="card">
        <span class="eyebrow rose">STEP 1 BEFORE DAY ${pad2(day.day)} • MISTAKES CLINIC</span>
        <h2 style="margin-top:6px;">🩹 ${escapeHtml(fm.title)}</h2>
        <p class="ar muted" style="margin-bottom:14px;">${escapeHtml(fm.subtitleAr)}</p>

        <div class="step-strip">
          <button class="step-chip ${ui.clinicStep === "listening" ? "active" : ""} ${lrDone >= lrList.length ? "done" : ""}" data-cstep="listening">${escapeHtml(fm.tab1LabelAr || `1. 🎧 سمعي Day ${pad2(day.day - 1)}`)} (${lrDone}/${lrList.length})</button>
          <button class="step-chip ${ui.clinicStep === "pron" ? "active" : ""} ${prDone >= prList.length ? "done" : ""}" data-cstep="pron">2. 🗣️ نطق قصير (${prDone}/${prList.length})</button>
          <button class="step-chip ${ui.clinicStep === "quiz" ? "active" : ""} ${fqDone >= fqList.length ? "done" : ""}" data-cstep="quiz">${fm.emailXray ? "3. ⚡ اختبار وإيميل" : "3. ⚡ فخاخ سريعة"} (${fqDone}/${fqList.length})</button>
          ${fqWrongIds.length > 0 ? `<button class="step-chip ${ui.clinicStep === "rematch" ? "active" : ""}" style="color:#fda4af;" data-cstep="rematch">🔥 تصحيح (${fqWrongIds.length})</button>` : ""}
        </div>

        ${bodyHtml}
      </div>
    `;

    root.querySelectorAll("[data-cstep]").forEach((b) => b.addEventListener("click", () => {
      ui.clinicStep = b.dataset.cstep;
      renderFocusedStage();
    }));
    root.querySelectorAll("[data-cplay]").forEach((b) => b.addEventListener("click", () => playOneShotAudio(b.dataset.cplay)));
    root.querySelectorAll("[data-cask]").forEach((b) => b.addEventListener("click", () => openCoachModal("Pre-Day Clinic", b.dataset.cask)));

    root.querySelectorAll("[data-clr]").forEach((b) => b.addEventListener("click", () => {
      const id = b.dataset.clr, oi = Number(b.dataset.oi);
      const item = lrList.find((x) => x.id === id);
      dState.clinicListening[id] = { id, pickedIdx: oi, correct: oi === item.answer };
      scheduleSync(true);
      renderFocusedStage();
    }));

    root.querySelectorAll("[data-cpron]").forEach((b) => b.addEventListener("click", () => {
      const id = b.dataset.cpron;
      if (dState.clinicPron.includes(id)) dState.clinicPron = dState.clinicPron.filter((x) => x !== id);
      else dState.clinicPron.push(id);
      scheduleSync(true);
      renderFocusedStage();
    }));

    root.querySelectorAll("[data-cfq]").forEach((b) => b.addEventListener("click", () => {
      const qid = b.dataset.cfq, oi = Number(b.dataset.oi), isRem = b.dataset.rematch === "1";
      const q = fqList.find((x) => x.id === qid);
      const isCorrect = oi === q.answer;
      if (isRem) {
        if (isCorrect) {
          dState.clinicQuiz[qid].rematched = true;
          const remaining = fqList.filter((x) => dState.clinicQuiz[x.id] && !dState.clinicQuiz[x.id].correct && !dState.clinicQuiz[x.id].rematched).length;
          if (remaining === 0) {
            ui.clinicStep = "quiz";
            showToast("🎉 قفّلت كل غلطات العيادة!");
          } else {
            showToast(`✅ قفّلتها! باقي ${remaining} بس`);
          }
        } else showToast("❌ جرّب تاني!");
      } else {
        dState.clinicQuiz[qid] = { id: qid, pickedIdx: oi, pickedText: q.options[oi], correctText: q.options[q.answer], correct: isCorrect, rematched: false };
      }
      scheduleSync(true);
      renderFocusedStage();
    }));

    const toPron = $("btn-clinic-to-pron");
    if (toPron) toPron.addEventListener("click", () => { ui.clinicStep = "pron"; renderFocusedStage(); window.scrollTo({ top: 0, behavior: "smooth" }); });
    const toQuiz = $("btn-clinic-to-quiz");
    if (toQuiz) toQuiz.addEventListener("click", () => { ui.clinicStep = "quiz"; renderFocusedStage(); window.scrollTo({ top: 0, behavior: "smooth" }); });
    const goRem = $("btn-clinic-rematch");
    if (goRem) goRem.addEventListener("click", () => { ui.clinicStep = "rematch"; renderFocusedStage(); window.scrollTo({ top: 0, behavior: "smooth" }); });
    const goReset = $("btn-clinic-reset");
    if (goReset) goReset.addEventListener("click", () => {
      dState.clinicQuiz = {};
      ui.clinicStep = "quiz";
      scheduleSync(true);
      renderFocusedStage();
      showToast("🔄 تم تصفير الأسئلة — جرّب تاني!");
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // ---------------- STAGE 1: VOCABULARY (3 SETS × FLIP CARD -> MATCH GAME -> MINI QUIZ) ----------------
  function getSetWords(day, setObj) {
    return setObj.wordIds.map((id) => day.vocab.words.find((w) => w.id === id)).filter(Boolean);
  }
  function getSetQuiz(day, setObj) {
    return setObj.quizIds.map((id) => day.vocab.quiz.find((q) => q.id === id)).filter(Boolean);
  }
  function ensureMatchShuffle(setObj, setWords) {
    if (!ui.matchOrderAr[setObj.id]) {
      const ids = setWords.map((w) => w.id);
      for (let i = ids.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [ids[i], ids[j]] = [ids[j], ids[i]];
      }
      if (ids.every((id, i) => id === setWords[i].id) && ids.length > 1) [ids[0], ids[1]] = [ids[1], ids[0]];
      ui.matchOrderAr[setObj.id] = ids;
    }
    if (!ui.matchMatched[setObj.id]) ui.matchMatched[setObj.id] = [];
  }

  function renderVocabStage(root, day, dState) {
    const sets = day.vocab.sets;
    const activeSet = sets[ui.vocabSetIdx] || sets[0];
    const setWords = getSetWords(day, activeSet);
    const setQuiz = getSetQuiz(day, activeSet);
    const setWrongIds = setQuiz
      .filter((q) => dState.vocabQuiz[q.id] && !dState.vocabQuiz[q.id].correct && !dState.vocabQuiz[q.id].rematched)
      .map((q) => q.id);

    const setPillsHtml = sets.map((s, idx) => {
      const sq = getSetQuiz(day, s);
      const qDone = sq.filter((q) => dState.vocabQuiz[q.id]).length;
      const isDone = qDone === sq.length;
      return `
        <button class="set-pill ${ui.vocabSetIdx === idx ? "active" : ""} ${isDone ? "done" : ""}" data-vset="${idx}">
          <div class="set-pill-title">${isDone ? "✓" : "0" + s.num} • Set ${s.num} (${s.wordIds.length} Words)</div>
          <div class="set-pill-sub ar">${escapeHtml(s.titleAr)}</div>
        </button>
      `;
    }).join("");

    const cardsSeenCount = setWords.filter((w) => dState.vocabLearned.includes(w.id) || dState.vocabHard.includes(w.id)).length;
    const matchDone = dState.vocabMatchedSets.includes(activeSet.id);
    const quizAnsweredCount = setQuiz.filter((q) => dState.vocabQuiz[q.id]).length;

    let bodyHtml = "";

    if (ui.vocabStep === "cards") {
      if (ui.vocabCardIdx >= setWords.length) ui.vocabCardIdx = 0;
      const w = setWords[ui.vocabCardIdx];
      const isHard = dState.vocabHard.includes(w.id);

      bodyHtml = `
        <div class="flashcard-shell">
          <div class="fc-top">
            <span class="eyebrow gold">SET ${activeSet.num} • WORD ${ui.vocabCardIdx + 1} OF ${setWords.length}</span>
            <div class="fc-dots">
              ${setWords.map((sw, i) => {
                let c = "fc-dot";
                if (i === ui.vocabCardIdx) c += " current";
                else if (dState.vocabLearned.includes(sw.id)) c += " learned";
                else if (dState.vocabHard.includes(sw.id)) c += " hard";
                return `<span class="${c}"></span>`;
              }).join("")}
            </div>
          </div>

          <div class="fc-word-hero">
            <div class="fc-big-word">${escapeHtml(w.word)}</div>
            <div class="fc-phon">/${escapeHtml(w.phonetic)}/ • ${escapeHtml(w.pos)}</div>
            <button class="btn btn-gold btn-sm" data-play="${escapeHtml(w.audio)}">🔊 اسمع النطق الصح</button>
          </div>

          ${!ui.vocabFlipped ? `
            <div class="fc-context-preview">
              <div class="muted ar" style="font-size:0.8rem; margin-bottom:6px;">خمّن المعنى من الجملة دي الأول:</div>
              "${highlightWord(w.exampleEn, w.word)}"
            </div>
            <div class="btn-row" style="justify-content:center;">
              <button class="btn btn-gold" id="btn-fc-flip" style="min-width:240px;">👁️ اكشف المعنى والشرح</button>
            </div>
          ` : `
            <div class="fc-back-block">
              <div class="fc-meaning-box">
                <div class="fc-meaning-main">${escapeHtml(w.shortAr)}</div>
                <div class="fc-meaning-sub">${escapeHtml(w.meaningAr)}</div>
              </div>

              <div class="fc-compare-row">
                <div class="fc-compare-cell syn">
                  <div class="fc-compare-label" style="color:#6ee7b7;">= SYNONYM (same meaning)</div>
                  <div class="fc-compare-val">${escapeHtml(w.synonym)}</div>
                </div>
                <div class="fc-compare-cell ant">
                  <div class="fc-compare-label" style="color:#fda4af;">≠ ANTONYM (opposite meaning)</div>
                  <div class="fc-compare-val">${escapeHtml(w.antonym)}</div>
                </div>
              </div>

              ${w.examStem ? `
                <div class="fc-example-box" style="border-color:var(--border-gold); background:rgba(245,196,81,0.06);">
                  <div style="font-size:0.72rem; font-weight:800; letter-spacing:0.6px; color:var(--gold); margin-bottom:4px;">🎯 EXAM QUESTION FORMAT</div>
                  <div style="font-size:0.9rem; color:#fff; font-weight:700;">${escapeHtml(w.examStem)}</div>
                </div>
              ` : ""}

              <div class="fc-example-box">
                <div class="fc-ex-en"><span class="eyebrow" style="margin-right:6px;">EN</span> "${highlightWord(w.exampleEn, w.word)}"</div>
                <div class="fc-ex-ar ar"><span class="eyebrow emerald" style="margin-left:6px;">المعنى</span> ${escapeHtml(w.exampleAr)}</div>
              </div>

              <details class="fc-hook-details">
                <summary class="ar">💡 حيلة حفظ سريعة (اضغط لو محتاجها)</summary>
                <div class="fc-hook-body ar">${escapeHtml(w.hookAr)}</div>
              </details>

              <div class="btn-row space-between" style="margin-top:6px;">
                <button class="btn ${isHard ? "btn-danger" : "btn-warn"}" id="btn-fc-hard">🚩 لسه صعبة</button>
                <button class="btn btn-success" id="btn-fc-learned">${ui.vocabCardIdx + 1 < setWords.length ? "✅ فهمتها — التالية →" : "✅ فهمتها — لعبة التوصيل 🎮"}</button>
              </div>
            </div>
          `}

          <div class="btn-row space-between keep-inline" style="margin-top:18px; padding-top:12px; border-top:1px solid var(--border);">
            <button class="btn btn-ghost btn-sm" id="btn-fc-prev" ${ui.vocabCardIdx === 0 ? "disabled" : ""}>← السابقة</button>
            <button class="btn btn-ghost btn-sm" data-vask="${escapeHtml(w.word)}">❓ اشرحهالي</button>
            <button class="btn btn-ghost btn-sm" id="btn-fc-next" ${ui.vocabCardIdx >= setWords.length - 1 ? "disabled" : ""}>التالية →</button>
          </div>
        </div>
      `;
    } else if (ui.vocabStep === "match") {
      ensureMatchShuffle(activeSet, setWords);
      const arIds = ui.matchOrderAr[activeSet.id];
      const matched = ui.matchMatched[activeSet.id] || [];
      const allMatched = matched.length === setWords.length;
      const isSilentMatch = Boolean(day.vocab.silentMatch);
      const useEnTargets = setWords.every((w) => Boolean(w.matchTargetEn));

      bodyHtml = `
        <div style="text-align:center; margin-bottom:12px;">
          <span class="eyebrow emerald">${isSilentMatch ? "🔇 SILENT MATCH • NO AUDIO" : "PAIR MATCH"} • SET ${activeSet.num}</span>
          <h3 class="ar" style="margin-top:6px;">${useEnTargets ? `🎮 وصّل الكلمة الإنجليزي بالمعنى/العكس الإنجليزي — بدون صوت ولا عربي! (${matched.length}/${setWords.length})` : `🎮 وصّل كل كلمة إنجليزي بمعناها العربي (${matched.length}/${setWords.length})`}</h3>
        </div>
        <div class="match-board">
          <div class="match-col">
            <div class="match-col-head">English Word</div>
            ${setWords.map((w) => {
              const isM = matched.includes(w.id);
              const isSel = ui.matchSelEn === w.id;
              const isWr = ui.matchWrongPair && ui.matchWrongPair.en === w.id;
              return `<button class="match-tile ${isM ? "matched" : ""} ${isSel ? "selected" : ""} ${isWr ? "wrong-flash" : ""}" ${isM ? "disabled" : ""} data-men="${w.id}" ${isSilentMatch ? "" : `data-maudio="${escapeHtml(w.audio)}"`}>${isM ? "✓ " : ""}${escapeHtml(w.word)}</button>`;
            }).join("")}
          </div>
          <div class="match-col">
            <div class="match-col-head ${useEnTargets ? "" : "ar"}">${useEnTargets ? "English Match" : "المعنى بالعربي"}</div>
            ${arIds.map((wid) => {
              const w = setWords.find((x) => x.id === wid);
              const isM = matched.includes(wid);
              const isSel = ui.matchSelAr === wid;
              const isWr = ui.matchWrongPair && ui.matchWrongPair.ar === wid;
              return `<button class="match-tile ${useEnTargets ? "" : "ar"} ${isM ? "matched" : ""} ${isSel ? "selected" : ""} ${isWr ? "wrong-flash" : ""}" ${isM ? "disabled" : ""} data-mar="${wid}">${isM ? "✓ " : ""}${escapeHtml(useEnTargets ? w.matchTargetEn : w.shortAr)}</button>`;
            }).join("")}
          </div>
        </div>
        ${allMatched ? `
          <div class="micro-fix ok ar" style="max-width:680px; margin:16px auto; text-align:center;">
            🔥 <b>عاش!</b> ثبتّت الـ ${setWords.length} كلمات — يلا الاختبار السريع (${setQuiz.length} أسئلة إنجليزي صافي):
            <div style="margin-top:10px;"><button class="btn btn-gold" id="btn-after-match">ابدأ الاختبار السريع →</button></div>
          </div>
        ` : ""}
      `;
    } else {
      const isRematch = ui.vocabStep === "rematch";
      const list = isRematch ? setQuiz.filter((q) => setWrongIds.includes(q.id)) : setQuiz;
      const allSetAnswered = setQuiz.every((q) => dState.vocabQuiz[q.id]);

      bodyHtml = `
        <div class="ar muted" style="margin-bottom:12px;">
          ${isRematch ? "🔥 صحّح الغلطات اللي وقعت فيها عشان تقفل المجموعة:" : `🎯 اختبار المجموعة ${activeSet.num} (${setQuiz.length} أسئلة Concentrix):`}
        </div>
        ${list.map((q, idx) => {
          const rec = isRematch ? null : dState.vocabQuiz[q.id];
          const answered = Boolean(rec);
          return `
            <div class="quiz-item ${answered ? (rec.correct ? "correct" : "wrong") : ""}">
              <div class="btn-row space-between keep-inline">
                <span class="eyebrow ${q.type.includes("ANTONYM") ? "rose" : "gold"}">${escapeHtml(q.type)} • #${idx + 1}</span>
                <button class="btn btn-ghost btn-sm" data-qask="${escapeHtml(q.prompt)}">❓ اشرحهالي</button>
              </div>
              <div class="quiz-prompt">${escapeHtml(q.prompt)}</div>
              <div class="options-grid">
                ${q.options.map((opt, oi) => {
                  let cls = "opt-btn";
                  if (answered) {
                    if (oi === q.answer) cls += " is-correct";
                    else if (oi === rec.pickedIdx) cls += " is-wrong";
                  }
                  return `<button class="${cls}" ${answered ? "disabled" : ""} data-vq="${q.id}" data-oi="${oi}" data-rematch="${isRematch ? "1" : "0"}">${String.fromCharCode(65 + oi)}. ${escapeHtml(opt)}</button>`;
                }).join("")}
              </div>
              ${answered ? `<div class="micro-fix ar ${rec.correct ? "ok" : "err"}">${rec.correct ? "✅ صح تمام!" : "❌ بص ليه:"} ${escapeHtml(q.explainAr)}</div>` : ""}
            </div>
          `;
        }).join("")}
        ${allSetAnswered && !isRematch ? `
          <div class="btn-row space-between" style="margin-top:14px;">
            ${setWrongIds.length > 0 ? `<button class="btn btn-danger" id="btn-go-rematch">🔥 صحّح الغلطات (${setWrongIds.length})</button>` : `<span></span>`}
            ${ui.vocabSetIdx + 1 < sets.length ? `<button class="btn btn-gold" id="btn-next-vset">انتقل للمجموعة ${activeSet.num + 1} →</button>` : `<span></span>`}
          </div>
        ` : ""}
      `;
    }

    root.innerHTML = `
      <div class="card">
        <div class="set-pills">${setPillsHtml}</div>
        <div class="step-strip">
          <button class="step-chip ${ui.vocabStep === "cards" ? "active" : ""} ${cardsSeenCount === setWords.length ? "done" : ""}" data-vstep="cards">1. البطاقات (${cardsSeenCount}/${setWords.length})</button>
          <button class="step-chip ${ui.vocabStep === "match" ? "active" : ""} ${matchDone ? "done" : ""}" data-vstep="match">2. لعبة التوصيل ${matchDone ? "✓" : "🎮"}</button>
          <button class="step-chip ${ui.vocabStep === "quiz" ? "active" : ""} ${quizAnsweredCount === setQuiz.length ? "done" : ""}" data-vstep="quiz">3. الاختبار (${quizAnsweredCount}/${setQuiz.length})</button>
          ${setWrongIds.length > 0 ? `<button class="step-chip ${ui.vocabStep === "rematch" ? "active" : ""}" style="color:#fda4af;" data-vstep="rematch">🔥 تصحيح (${setWrongIds.length})</button>` : ""}
        </div>
        ${bodyHtml}
      </div>
    `;

    root.querySelectorAll("[data-vset]").forEach((b) => b.addEventListener("click", () => {
      ui.vocabSetIdx = Number(b.dataset.vset); ui.vocabStep = "cards"; ui.vocabCardIdx = 0; ui.vocabFlipped = false;
      ui.matchSelEn = null; ui.matchSelAr = null; renderFocusedStage();
    }));
    root.querySelectorAll("[data-vstep]").forEach((b) => b.addEventListener("click", () => {
      ui.vocabStep = b.dataset.vstep; ui.vocabFlipped = false; ui.matchSelEn = null; ui.matchSelAr = null; renderFocusedStage();
    }));
    root.querySelectorAll("[data-play]").forEach((b) => b.addEventListener("click", () => playOneShotAudio(b.dataset.play)));
    root.querySelectorAll("[data-vask]").forEach((b) => b.addEventListener("click", () => openCoachModal("Vocabulary", b.dataset.vask)));
    root.querySelectorAll("[data-qask]").forEach((b) => b.addEventListener("click", () => openCoachModal("Vocab Quiz", b.dataset.qask)));

    const flipBtn = $("btn-fc-flip");
    if (flipBtn) flipBtn.addEventListener("click", () => { ui.vocabFlipped = true; renderFocusedStage(); });
    const prevBtn = $("btn-fc-prev");
    if (prevBtn) prevBtn.addEventListener("click", () => { ui.vocabCardIdx = Math.max(0, ui.vocabCardIdx - 1); ui.vocabFlipped = false; renderFocusedStage(); });
    const nextBtn = $("btn-fc-next");
    if (nextBtn) nextBtn.addEventListener("click", () => { ui.vocabCardIdx = Math.min(setWords.length - 1, ui.vocabCardIdx + 1); ui.vocabFlipped = false; renderFocusedStage(); });

    const advanceCard = () => {
      ui.vocabFlipped = false;
      if (ui.vocabCardIdx + 1 < setWords.length) ui.vocabCardIdx++;
      else ui.vocabStep = "match";
      renderFocusedStage();
    };
    const learnBtn = $("btn-fc-learned");
    if (learnBtn) learnBtn.addEventListener("click", () => {
      const w = setWords[ui.vocabCardIdx];
      if (!dState.vocabLearned.includes(w.id)) dState.vocabLearned.push(w.id);
      dState.vocabHard = dState.vocabHard.filter((x) => x !== w.id);
      scheduleSync(false);
      advanceCard();
    });
    const hardBtn = $("btn-fc-hard");
    if (hardBtn) hardBtn.addEventListener("click", () => {
      const w = setWords[ui.vocabCardIdx];
      if (!dState.vocabHard.includes(w.id)) dState.vocabHard.push(w.id);
      dState.vocabLearned = dState.vocabLearned.filter((x) => x !== w.id);
      addWordToVault(w, "flagged-hard");
      scheduleSync(true);
      showToast(`🚩 تم حفظ "${w.word}" في الخزنة`);
      advanceCard();
    });

    const checkMatch = () => {
      if (!ui.matchSelEn || !ui.matchSelAr) return;
      if (ui.matchSelEn === ui.matchSelAr) {
        ui.matchMatched[activeSet.id].push(ui.matchSelEn);
        ui.matchSelEn = null; ui.matchSelAr = null;
        if (ui.matchMatched[activeSet.id].length === setWords.length) {
          if (!dState.vocabMatchedSets.includes(activeSet.id)) dState.vocabMatchedSets.push(activeSet.id);
          scheduleSync(true);
          showToast(`🔥 ${setWords.length}/${setWords.length} صح!`);
        }
        renderFocusedStage();
      } else {
        ui.matchWrongPair = { en: ui.matchSelEn, ar: ui.matchSelAr };
        ui.matchSelEn = null; ui.matchSelAr = null;
        renderFocusedStage();
        setTimeout(() => { ui.matchWrongPair = null; renderFocusedStage(); }, 520);
      }
    };
    root.querySelectorAll("[data-men]").forEach((b) => b.addEventListener("click", () => {
      ui.matchSelEn = b.dataset.men;
      if (b.dataset.maudio) playOneShotAudio(b.dataset.maudio);
      if (ui.matchSelAr) checkMatch(); else renderFocusedStage();
    }));
    root.querySelectorAll("[data-mar]").forEach((b) => b.addEventListener("click", () => {
      ui.matchSelAr = b.dataset.mar;
      if (ui.matchSelEn) checkMatch(); else renderFocusedStage();
    }));
    const afterMatch = $("btn-after-match");
    if (afterMatch) afterMatch.addEventListener("click", () => { ui.vocabStep = "quiz"; renderFocusedStage(); });

    root.querySelectorAll("[data-vq]").forEach((b) => b.addEventListener("click", () => {
      const qid = b.dataset.vq, oi = Number(b.dataset.oi), isRematch = b.dataset.rematch === "1";
      const q = day.vocab.quiz.find((x) => x.id === qid);
      const isCorrect = oi === q.answer;
      if (isRematch) {
        if (isCorrect) {
          dState.vocabQuiz[qid].rematched = true;
          if (progress.weakWordsVault[q.wordId]) progress.weakWordsVault[q.wordId].mastery = Math.min(3, (progress.weakWordsVault[q.wordId].mastery || 0) + 1);
          showToast("✅ قفّلت الغلطة!");
        } else showToast("❌ جرّب تاني!");
      } else {
        dState.vocabQuiz[qid] = { id: qid, wordId: q.wordId, pickedIdx: oi, pickedText: q.options[oi], correctText: q.options[q.answer], correct: isCorrect, rematched: false };
        if (!isCorrect) addWordToVault(day.vocab.words.find((w) => w.id === q.wordId), "quiz-miss");
      }
      scheduleSync(true);
      renderFocusedStage();
    }));

    const goRem = $("btn-go-rematch");
    if (goRem) goRem.addEventListener("click", () => { ui.vocabStep = "rematch"; renderFocusedStage(); });
    const nextVs = $("btn-next-vset");
    if (nextVs) nextVs.addEventListener("click", () => {
      ui.vocabSetIdx++; ui.vocabStep = "cards"; ui.vocabCardIdx = 0; ui.vocabFlipped = false;
      renderFocusedStage(); window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // ---------------- STAGE 2: GRAMMAR SNIPER (INTERACTIVE CARDS + SHORT EXAM TRAPS) ----------------
  function renderGrammarStage(root, day, dState) {
    const lessons = day.grammar.lessons;
    const round = lessons[ui.grammarRoundIdx] || lessons[0];
    const roundQuiz = day.grammar.quiz.filter((q) => q.ruleId === round.id);
    const roundWrong = roundQuiz.filter((q) => dState.grammarQuiz[q.id] && !dState.grammarQuiz[q.id].correct && !dState.grammarQuiz[q.id].rematched);
    const allRoundAnswered = roundQuiz.every((q) => dState.grammarQuiz[q.id]);
    const list = ui.grammarRematch ? roundWrong : roundQuiz;
    const hasCards = Boolean(round.cards && round.cards.length);
    const cards = round.cards || [];
    if (ui.grammarCardIdx >= cards.length) ui.grammarCardIdx = 0;
    const cardsDone = cards.filter((c) => (dState.grammarLearned || []).includes(c.id)).length;
    const quizAnsweredCount = roundQuiz.filter((q) => dState.grammarQuiz[q.id]).length;

    let bodyHtml = "";
    if (hasCards && ui.grammarStep === "cards") {
      const card = cards[ui.grammarCardIdx] || cards[0];
      const isLearned = (dState.grammarLearned || []).includes(card.id);
      bodyHtml = `
        <div class="flashcard-shell" style="max-width:100%; margin-bottom:14px;">
          <div class="btn-row space-between keep-inline">
            <span class="eyebrow gold">RULE CARD ${ui.grammarCardIdx + 1} / ${cards.length}</span>
            <button class="btn btn-ghost btn-sm" data-gask="${escapeHtml(card.title)}">❓ اشرحهالي</button>
          </div>
          <h2 style="margin-top:8px;">${escapeHtml(card.title)}</h2>
          <div class="vs-grid" style="margin:12px 0;">
            <div class="vs-box wrong">❌ ${escapeHtml(card.wrongEx)}</div>
            <div class="vs-box right">✅ ${escapeHtml(card.rightEx)}</div>
          </div>
          ${card.audio ? `
            <div style="margin-bottom:12px; display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
              <button class="btn btn-gold btn-sm" data-gplay="${escapeHtml(card.audio)}">🔊 اسمع المثال الصح</button>
              <span style="font-size:0.88rem; color:#e4e4e7;">"${escapeHtml(card.exampleEn || card.rightEx)}"</span>
            </div>
          ` : ""}
          <div class="ar" style="font-size:0.94rem; color:#f4f4f5; background:var(--surface-2); padding:12px 14px; border-radius:10px; line-height:1.65;">
            💡 ${escapeHtml(card.explainAr)}
          </div>
          <div class="btn-row space-between keep-inline" style="margin-top:16px; padding-top:12px; border-top:1px solid var(--border);">
            <button class="btn btn-ghost btn-sm" id="btn-gc-prev" ${ui.grammarCardIdx === 0 ? "disabled" : ""}>← السابقة</button>
            <button class="btn ${isLearned ? "btn-success" : "btn-gold"}" id="btn-gc-gotit">
              ${ui.grammarCardIdx + 1 < cards.length ? "✅ فهمتها — القاعدة التالية →" : "✅ فهمتها — ابدأ الاختبار (إنجليزي صافي) 🎯"}
            </button>
          </div>
        </div>
      `;
    } else {
      const legacyCardHtml = !hasCards ? `
        <div class="flashcard-shell" style="max-width:100%; margin-bottom:16px;">
          <div class="btn-row space-between keep-inline">
            <span class="eyebrow gold">${escapeHtml(round.badge)}</span>
            <button class="btn btn-ghost btn-sm" data-gask="${escapeHtml(round.title)}">❓ اشرحهالي</button>
          </div>
          <h2 style="margin-top:8px;">${escapeHtml(round.title)}</h2>
          <div class="vs-grid">
            <div class="vs-box wrong">❌ ${escapeHtml(round.wrongEx)}</div>
            <div class="vs-box right">✅ ${escapeHtml(round.rightEx)}</div>
          </div>
          <div class="ar" style="font-size:0.92rem; color:#e4e4e7; background:var(--surface-2); padding:11px 14px; border-radius:10px;">💡 ${escapeHtml(round.explainAr)}</div>
          ${round.deepBulletsAr && round.deepBulletsAr.length ? `
            <div class="ar" style="margin-top:10px; display:flex; flex-direction:column; gap:7px;">
              ${round.deepBulletsAr.map((b) => `<div style="font-size:0.86rem; color:#d4d4d8; background:rgba(245,196,81,0.06); border:1px solid rgba(245,196,81,0.2); padding:9px 12px; border-radius:10px;">${escapeHtml(b)}</div>`).join("")}
            </div>
          ` : ""}
        </div>
      ` : `<div class="hook-box ar" style="margin-bottom:12px;">🔇 <b>وضع امتحان Concentrix:</b> اختبارات قصيرة إنجليزي صافي بدون عربي ولا صوت — الشرح يظهرلك بعد الإجابة!</div>`;

      bodyHtml = `
        ${legacyCardHtml}
        <div class="btn-row space-between keep-inline" style="margin-bottom:10px;">
          <h3>Instant Traps — Round ${ui.grammarRoundIdx + 1}</h3>
          ${roundWrong.length > 0 ? `<button class="btn btn-danger btn-sm" id="btn-g-rematch">${ui.grammarRematch ? "Show All" : `🔥 Fix Mistakes (${roundWrong.length})`}</button>` : ""}
        </div>

        ${list.map((q, idx) => {
          const rec = ui.grammarRematch ? null : dState.grammarQuiz[q.id];
          const answered = Boolean(rec);
          const isFixed = Boolean(rec && (rec.correct || rec.rematched));
          return `
            <div class="quiz-item ${answered ? (isFixed ? "correct" : "wrong") : ""}">
              <div class="btn-row space-between keep-inline">
                <span class="eyebrow">Q${idx + 1}</span>
                <button class="btn btn-ghost btn-sm" data-gask="${escapeHtml(q.prompt)}">❓ اشرحهالي</button>
              </div>
              <div class="quiz-prompt">${escapeHtml(q.prompt)}</div>
              <div class="options-grid">
                ${q.options.map((opt, oi) => {
                  let cls = "opt-btn";
                  if (answered) {
                    if (oi === q.answer) cls += " is-correct";
                    else if (oi === rec.pickedIdx) cls += " is-wrong";
                  }
                  return `<button class="${cls}" ${answered ? "disabled" : ""} data-gq="${q.id}" data-oi="${oi}" data-rematch="${ui.grammarRematch ? "1" : "0"}">${String.fromCharCode(65 + oi)}. ${escapeHtml(opt)}</button>`;
                }).join("")}
              </div>
              ${answered ? `
                <div class="micro-fix ar ${isFixed ? "ok" : "err"}">
                  <div style="font-weight:800; margin-bottom:6px;">${rec.correct ? "✅ قناص! اختارت الصح — بص التفصيل الكامل:" : rec.rematched ? "✅ صحّحتها في الإعادة! بص التفصيل:" : "❌ وقعت في الفخ — بص ليه كل اختيار غلط وإيه الصح:"}</div>
                  ${q.optionExplainsAr ? `
                    <div style="display:flex; flex-direction:column; gap:6px; margin-top:6px;">
                      ${q.optionExplainsAr.map((ex, ei) => `
                        <div style="padding:7px 10px; border-radius:8px; font-size:0.85rem; background:${ei === q.answer ? "rgba(16,185,129,0.16)" : "rgba(0,0,0,0.28)"}; border:1px solid ${ei === q.answer ? "rgba(16,185,129,0.45)" : "rgba(255,255,255,0.08)"}; color:${ei === q.answer ? "#a7f3d0" : "#e4e4e7"};">
                          <b>${String.fromCharCode(65 + ei)}.</b> ${escapeHtml(ex)}
                        </div>
                      `).join("")}
                    </div>
                  ` : `<div>${escapeHtml(q.explainAr)}</div>`}
                  ${q.ruleTipAr ? `<div style="margin-top:8px; padding:8px 10px; border-radius:8px; background:rgba(245,196,81,0.1); border:1px solid rgba(245,196,81,0.3); color:#fde68a; font-size:0.85rem;">🎯 <b>${escapeHtml(q.ruleTipAr)}</b></div>` : ""}
                </div>
              ` : ""}
            </div>
          `;
        }).join("")}

        ${allRoundAnswered && ui.grammarRoundIdx + 1 < lessons.length ? `
          <div class="btn-row" style="justify-content:flex-end; margin-top:12px;">
            <button class="btn btn-gold" id="btn-next-ground">Round ${ui.grammarRoundIdx + 2} →</button>
          </div>
        ` : ""}
      `;
    }

    root.innerHTML = `
      <div class="card">
        <div class="round-pills">
          ${lessons.map((l, idx) => {
            const rq = day.grammar.quiz.filter((q) => q.ruleId === l.id);
            const ans = rq.filter((q) => dState.grammarQuiz[q.id]).length;
            const done = ans === rq.length;
            return `<button class="set-pill ${ui.grammarRoundIdx === idx ? "active" : ""} ${done ? "done" : ""}" data-ground="${idx}"><div class="set-pill-title">${done ? "✓" : "0" + (idx + 1)} • Round ${idx + 1}</div><div class="set-pill-sub">${ans}/${rq.length} traps</div></button>`;
          }).join("")}
        </div>
        ${hasCards ? `
          <div class="step-strip">
            <button class="step-chip ${ui.grammarStep === "cards" ? "active" : ""} ${cardsDone >= cards.length ? "done" : ""}" data-gstep="cards">1. 💡 كروت الشرح (${cardsDone}/${cards.length})</button>
            <button class="step-chip ${ui.grammarStep === "quiz" ? "active" : ""} ${quizAnsweredCount >= roundQuiz.length ? "done" : ""}" data-gstep="quiz">2. 🎯 الاختبار الصامت (${quizAnsweredCount}/${roundQuiz.length})</button>
          </div>
        ` : ""}
        ${bodyHtml}
      </div>
    `;

    root.querySelectorAll("[data-ground]").forEach((b) => b.addEventListener("click", () => {
      ui.grammarRoundIdx = Number(b.dataset.ground); ui.grammarStep = "cards"; ui.grammarCardIdx = 0; ui.grammarRematch = false; renderFocusedStage();
    }));
    root.querySelectorAll("[data-gstep]").forEach((b) => b.addEventListener("click", () => {
      ui.grammarStep = b.dataset.gstep; ui.grammarRematch = false; renderFocusedStage();
    }));
    root.querySelectorAll("[data-gplay]").forEach((b) => b.addEventListener("click", () => playOneShotAudio(b.dataset.gplay)));
    const gcPrev = $("btn-gc-prev");
    if (gcPrev) gcPrev.addEventListener("click", () => { ui.grammarCardIdx = Math.max(0, ui.grammarCardIdx - 1); renderFocusedStage(); });
    const gcGot = $("btn-gc-gotit");
    if (gcGot) gcGot.addEventListener("click", () => {
      const card = cards[ui.grammarCardIdx];
      if (card && !dState.grammarLearned.includes(card.id)) dState.grammarLearned.push(card.id);
      scheduleSync(false);
      if (ui.grammarCardIdx + 1 < cards.length) ui.grammarCardIdx++;
      else ui.grammarStep = "quiz";
      renderFocusedStage();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    const grBtn = $("btn-g-rematch");
    if (grBtn) grBtn.addEventListener("click", () => { ui.grammarRematch = !ui.grammarRematch; renderFocusedStage(); });
    root.querySelectorAll("[data-gask]").forEach((b) => b.addEventListener("click", () => openCoachModal("Grammar", b.dataset.gask)));
    root.querySelectorAll("[data-gq]").forEach((b) => b.addEventListener("click", () => {
      const qid = b.dataset.gq, oi = Number(b.dataset.oi), rematch = b.dataset.rematch === "1";
      const q = day.grammar.quiz.find((x) => x.id === qid);
      const isCorrect = oi === q.answer;
      if (rematch) {
        if (isCorrect) {
          dState.grammarQuiz[qid].rematched = true;
          const remaining = roundQuiz.filter((x) => dState.grammarQuiz[x.id] && !dState.grammarQuiz[x.id].correct && !dState.grammarQuiz[x.id].rematched).length;
          if (remaining === 0) { ui.grammarRematch = false; showToast("🎉 قفّلت كل غلطات الجولة!"); }
          else showToast(`✅ صح! باقي ${remaining} بس`);
        } else showToast("❌ جرّب تاني!");
      } else {
        dState.grammarQuiz[qid] = { id: qid, ruleId: q.ruleId, pickedIdx: oi, pickedText: q.options[oi], correctText: q.options[q.answer], correct: isCorrect, rematched: false };
      }
      scheduleSync(true);
      renderFocusedStage();
    }));
    const nextGr = $("btn-next-ground");
    if (nextGr) nextGr.addEventListener("click", () => { ui.grammarRoundIdx++; ui.grammarStep = "cards"; ui.grammarCardIdx = 0; ui.grammarRematch = false; renderFocusedStage(); window.scrollTo({ top: 0, behavior: "smooth" }); });
  }

  // ---------------- STAGE 3: LISTENING & 5S MEMORY ----------------
  function getShuffledChunks(drill) {
    if (!ui.memShuffled[drill.id]) {
      const arr = drill.chunks.map((text, idx) => ({ text, origIdx: idx }));
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      if (arr.every((x, i) => x.origIdx === i) && arr.length > 1) [arr[0], arr[1]] = [arr[1], arr[0]];
      ui.memShuffled[drill.id] = arr;
    }
    return ui.memShuffled[drill.id];
  }

  function renderListeningStage(root, day, dState) {
    const mems = day.listening.memoryDrills;
    const m = mems[ui.listenClipIdx] || mems[0];
    const mode = ui.memMode[m.id] || "chunks";
    const saved = dState.listeningMemory[m.id];
    const shuffled = getShuffledChunks(m);
    const picked = ui.memSelected[m.id] || [];
    const conv = day.listening.conversation;
    const convAnswered = Object.keys(dState.listeningConv || {}).length;
    const convCorrect = Object.values(dState.listeningConv || {}).filter((x) => x.correct).length;

    root.innerHTML = `
      <div class="card">
        <span class="eyebrow gold">PART A • 5-SECOND WORKING MEMORY</span>
        <h2 style="margin-top:6px;">🧠 Listen &amp; Rebuild (${Object.keys(dState.listeningMemory || {}).length}/${mems.length})</h2>
        <div class="clip-pills" style="margin-top:10px;">
          ${mems.map((clip, i) => {
            const st = dState.listeningMemory[clip.id];
            return `<button class="set-pill ${ui.listenClipIdx === i ? "active" : ""} ${st && st.passed ? "done" : ""}" style="text-align:center; padding:8px 4px;" data-clipidx="${i}"><div class="set-pill-title">${st && st.passed ? "✓" : "🔊"} #${i + 1}</div></button>`;
          }).join("")}
        </div>
        <div class="mem-card ${saved && saved.passed ? "passed" : ""}">
          <div class="btn-row space-between keep-inline">
            <b>Clip ${ui.listenClipIdx + 1} / ${mems.length} <span class="muted">(${escapeHtml(m.voiceTag)})</span></b>
            <div class="btn-row keep-inline">
              <button class="btn ${mode === "chunks" ? "btn-gold" : "btn-ghost"} btn-sm" data-mmode="${m.id}:chunks">🧩 Tap</button>
              <button class="btn ${mode === "type" ? "btn-gold" : "btn-ghost"} btn-sm" data-mmode="${m.id}:type">⌨️ Type</button>
            </div>
          </div>
          <audio class="native-audio" controls preload="metadata" src="${escapeHtml(m.audio)}" data-mplay="${m.id}"></audio>
          ${mode === "chunks" ? `
            <div class="chunk-tray">
              ${picked.length === 0 ? `<span class="muted" style="font-size:0.84rem;">Tap chunks in exact order...</span>` : picked.map((sIdx, pos) => `<button class="chunk-btn picked" data-mremove="${m.id}:${pos}">${escapeHtml(shuffled[sIdx].text)}</button>`).join("")}
            </div>
            <div class="chunk-pool">
              ${shuffled.map((ch, sIdx) => `<button class="chunk-btn ${picked.includes(sIdx) ? "used" : ""}" data-madd="${m.id}:${sIdx}">${escapeHtml(ch.text)}</button>`).join("")}
            </div>
            <div class="btn-row space-between keep-inline">
              <button class="btn btn-ghost btn-sm" data-mclear="${m.id}">Clear</button>
              <button class="btn btn-success btn-sm" data-mcheck="${m.id}">Check Order ✅</button>
            </div>
          ` : `
            <input type="text" class="mem-type-input" id="mtype-${m.id}" placeholder="Type the exact sentence from memory..." autocomplete="off" />
            <button class="btn btn-success btn-sm" data-mtypecheck="${m.id}">Check Sentence ✅</button>
          `}
          ${saved ? `
            <div class="micro-fix ${saved.passed ? "ok" : "err"}">
              <div><b>Exact:</b> "${escapeHtml(m.fullText)}" (${saved.score}%)</div>
              <div class="ar" style="margin-top:4px;">💡 ${escapeHtml(m.tipAr)}</div>
              ${ui.listenClipIdx + 1 < mems.length ? `<div style="margin-top:8px;"><button class="btn btn-gold btn-sm" id="btn-next-clip">Next Clip (#${ui.listenClipIdx + 2}) →</button></div>` : ""}
            </div>
          ` : ""}
        </div>
      </div>

      <div class="card">
        <span class="eyebrow gold">PART B • MULTI-SPEAKER INFERENCE DIALOGUE</span>
        <h2 style="margin-top:6px;">🎧 ${escapeHtml(conv.title)} (${convCorrect}/${conv.questions.length})</h2>
        <div class="hook-box ar" style="margin:10px 0 12px;">${escapeHtml(conv.instructionAr)}</div>
        ${conv.preKeywords && conv.preKeywords.length ? `
          <div class="radar-strip">
            ${conv.preKeywords.map((kw) => `<span class="radar-chip">${escapeHtml(kw)}</span>`).join("")}
          </div>
        ` : ""}
        ${conv.audioSlow ? `
          <div class="speed-toggle-bar">
            <button class="speed-btn ${ui.listenSpeed === "slow" ? "active" : ""}" data-lspeed="slow">🐢 0.85x Slow Clear (تسخين الودن)</button>
            <button class="speed-btn ${ui.listenSpeed === "natural" ? "active" : ""}" data-lspeed="natural">⚡ 1.0x Real Exam Speed</button>
          </div>
        ` : ""}
        <audio class="native-audio" controls preload="none" src="${escapeHtml(conv.audioSlow && ui.listenSpeed === "slow" ? conv.audioSlow : conv.audio)}" id="conv-audio-el"></audio>
        <div style="margin-top:14px;">
          ${conv.questions.map((q) => {
            const rec = dState.listeningConv[q.id];
            const answered = Boolean(rec);
            return `
              <div class="quiz-item ${answered ? (rec.correct ? "correct" : "wrong") : ""}">
                <div class="btn-row space-between keep-inline">
                  <div class="quiz-prompt" style="margin:0;">${escapeHtml(q.prompt)}</div>
                  <button class="btn btn-ghost btn-sm" data-lask="${escapeHtml(q.prompt)}">❓ اشرحهالي</button>
                </div>
                <div class="options-grid" style="margin-top:10px;">
                  ${q.options.map((opt, oi) => {
                    let cls = "opt-btn";
                    if (answered) {
                      if (oi === q.answer) cls += " is-correct";
                      else if (oi === rec.pickedIdx) cls += " is-wrong";
                    }
                    return `<button class="${cls}" ${answered ? "disabled" : ""} data-lc="${q.id}" data-oi="${oi}">${String.fromCharCode(65 + oi)}. ${escapeHtml(opt)}</button>`;
                  }).join("")}
                </div>
                ${answered ? `
                  <div class="micro-fix ar ${rec.correct ? "ok" : "err"}">
                    <div style="font-weight:800; margin-bottom:4px;">${rec.correct ? "✅ لقطتها صح!" : "❌ الدليل:"} ${escapeHtml(q.explainAr)}</div>
                    ${q.optionExplainsAr ? `
                      <div style="display:flex; flex-direction:column; gap:5px; margin-top:6px;">
                        ${q.optionExplainsAr.map((ex, ei) => `
                          <div style="padding:6px 9px; border-radius:8px; font-size:0.84rem; background:${ei === q.answer ? "rgba(16,185,129,0.16)" : "rgba(0,0,0,0.28)"}; border:1px solid ${ei === q.answer ? "rgba(16,185,129,0.45)" : "rgba(255,255,255,0.08)"}; color:${ei === q.answer ? "#a7f3d0" : "#e4e4e7"};">
                            <b>${String.fromCharCode(65 + ei)}.</b> ${escapeHtml(ex)}
                          </div>
                        `).join("")}
                      </div>
                    ` : ""}
                  </div>
                ` : ""}
              </div>
            `;
          }).join("")}
        </div>
        <div style="margin-top:12px;">
          <button class="btn btn-ghost btn-sm" id="btn-toggle-transcript" ${convAnswered < conv.questions.length ? "disabled" : ""}>
            ${convAnswered < conv.questions.length ? `🔒 Reveal Transcript (Answer all ${conv.questions.length} Qs)` : "📜 Show / Hide Full Transcript"}
          </button>
          <div id="conv-transcript-box" class="transcript-box" style="display:none;">
            ${conv.transcript.map((line) => `<div class="t-line ${line.clue ? "clue" : ""}"><b>${escapeHtml(line.speaker)}:</b> ${escapeHtml(line.text)}</div>`).join("")}
          </div>
        </div>
      </div>
    `;

    root.querySelectorAll("[data-lspeed]").forEach((b) => b.addEventListener("click", () => {
      ui.listenSpeed = b.dataset.lspeed;
      renderFocusedStage();
    }));

    root.querySelectorAll("[data-clipidx]").forEach((b) => b.addEventListener("click", () => { ui.listenClipIdx = Number(b.dataset.clipidx); renderFocusedStage(); }));
    const nextClip = $("btn-next-clip");
    if (nextClip) nextClip.addEventListener("click", () => { ui.listenClipIdx++; renderFocusedStage(); });
    root.querySelectorAll("[data-mplay]").forEach((el) => el.addEventListener("play", () => {
      const mid = el.dataset.mplay;
      progress.audioReplays[mid] = (progress.audioReplays[mid] || 0) + 1;
      if (dState.listeningMemory[mid]) dState.listeningMemory[mid].replays = progress.audioReplays[mid];
      scheduleSync(false);
    }));
    const convEl = $("conv-audio-el");
    if (convEl) convEl.addEventListener("play", () => { dState.convReplays = (dState.convReplays || 0) + 1; scheduleSync(false); });
    root.querySelectorAll("[data-mmode]").forEach((b) => b.addEventListener("click", () => { const [mid, md] = b.dataset.mmode.split(":"); ui.memMode[mid] = md; renderFocusedStage(); }));
    root.querySelectorAll("[data-madd]").forEach((b) => b.addEventListener("click", () => { const [mid, sIdx] = b.dataset.madd.split(":"); ui.memSelected[mid] = ui.memSelected[mid] || []; if (!ui.memSelected[mid].includes(Number(sIdx))) ui.memSelected[mid].push(Number(sIdx)); renderFocusedStage(); }));
    root.querySelectorAll("[data-mremove]").forEach((b) => b.addEventListener("click", () => { const [mid, pos] = b.dataset.mremove.split(":"); ui.memSelected[mid] = (ui.memSelected[mid] || []).filter((_, i) => i !== Number(pos)); renderFocusedStage(); }));
    root.querySelectorAll("[data-mclear]").forEach((b) => b.addEventListener("click", () => { ui.memSelected[b.dataset.mclear] = []; renderFocusedStage(); }));
    root.querySelectorAll("[data-mcheck]").forEach((b) => b.addEventListener("click", () => {
      const mid = b.dataset.mcheck, drill = mems.find((x) => x.id === mid), shuf = getShuffledChunks(drill), pk = ui.memSelected[mid] || [];
      if (pk.length < drill.chunks.length) { showToast("كمّل اختيار كل المقاطع الأول!"); return; }
      let ok = 0; pk.forEach((sIdx, pos) => { if (shuf[sIdx].origIdx === pos) ok++; });
      const score = Math.round((ok / drill.chunks.length) * 100);
      dState.listeningMemory[mid] = { score, passed: score === 100, mode: "chunks", replays: progress.audioReplays[mid] || 1 };
      scheduleSync(true);
      showToast(score === 100 ? "✅ 100% ممتاز!" : `${score}% — راجع الترتيب!`);
      renderFocusedStage();
    }));
    root.querySelectorAll("[data-mtypecheck]").forEach((b) => b.addEventListener("click", () => {
      const mid = b.dataset.mtypecheck, drill = mems.find((x) => x.id === mid), typed = ($("mtype-" + mid)?.value || "").trim();
      if (!typed) { showToast("اكتب الجملة الأول!"); return; }
      const res = window.AcademyGrader.gradeMemoryTyping(drill.fullText, typed);
      dState.listeningMemory[mid] = { score: res.score, passed: res.passed, mode: "type", typed, replays: progress.audioReplays[mid] || 1 };
      scheduleSync(true);
      renderFocusedStage();
    }));
    root.querySelectorAll("[data-lask]").forEach((b) => b.addEventListener("click", () => openCoachModal("Listening", b.dataset.lask)));
    root.querySelectorAll("[data-lc]").forEach((b) => b.addEventListener("click", () => {
      const qid = b.dataset.lc, oi = Number(b.dataset.oi), q = conv.questions.find((x) => x.id === qid);
      dState.listeningConv[qid] = { id: qid, pickedIdx: oi, pickedText: q.options[oi], correctText: q.options[q.answer], correct: oi === q.answer };
      scheduleSync(true);
      renderFocusedStage();
    }));
    const trBtn = $("btn-toggle-transcript");
    if (trBtn) trBtn.addEventListener("click", () => { const box = $("conv-transcript-box"); box.style.display = box.style.display === "none" ? "block" : "none"; });
  }

  // ---------------- WRITING & 30+ WPM TYPING ----------------
  function renderWritingStage(root, day, dState, stageObj) {
    stopWritingTimer();
    const task = day.writing;
    const saved = dState.writing;
    const nextStageNum = (stageObj ? stageObj.num : 4) + 1;
    ui.writingLeftSec = task.durationSec || 240;
    ui.writingFirstKeyMs = 0;
    ui.writingPasteAttempts = 0;

    root.innerHTML = `
      <div class="card">
        <div class="btn-row space-between keep-inline">
          <span class="eyebrow gold">TP EMAIL SPRINT • TARGET ${task.targetWpm}+ WPM</span>
          <span class="eyebrow" id="wr-timer">04:00</span>
        </div>
        <h2 style="margin-top:8px;">⌨️ ${escapeHtml(task.title)}</h2>
        <div style="background:var(--surface-2); border:1px solid var(--border); border-radius:12px; padding:14px; margin:10px 0;">
          <div style="font-size:0.94rem; color:#f4f4f5; margin-bottom:8px;">${escapeHtml(task.promptEn)}</div>
          <div class="ar muted" style="font-size:0.86rem; color:var(--gold);">${escapeHtml(task.promptAr)}</div>
        </div>
        <div class="wpm-strip">
          <div class="wpm-stat" id="wr-wpm-box">Live Speed: <span id="wr-wpm">0 WPM</span></div>
          <div class="wpm-stat">Words: <span id="wr-words">0</span> / 65–110</div>
          <div class="muted" id="wr-status">العدّاد يبدأ مع أول حرف • ممنوع Copy/Paste</div>
        </div>
        <textarea id="wr-input" class="email-area" placeholder="${escapeHtml(task.placeholder || "Dear Customer,\n\nStart typing your email here...")}" spellcheck="false" autocomplete="off">${saved ? escapeHtml(saved.emailText) : ""}</textarea>
        <div class="btn-row space-between" style="margin-top:12px;">
          <button class="btn btn-ghost btn-sm" id="btn-wr-reset">🔄 Reset</button>
          <button class="btn btn-gold" id="btn-wr-submit">Grade &amp; Unlock Stage ${nextStageNum} ✅</button>
        </div>
        <div id="wr-result-slot" style="margin-top:16px;">${saved ? renderWritingReportHtml(saved, task) : ""}</div>
      </div>
    `;

    const ta = $("wr-input");
    const fmt = (s) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
    const blockPaste = (e) => { e.preventDefault(); ui.writingPasteAttempts++; showToast("🚫 ممنوع النسخ واللصق!"); };
    ta.addEventListener("paste", blockPaste);
    ta.addEventListener("drop", blockPaste);

    function refreshWpm() {
      const txt = ta.value.trim();
      const words = txt ? txt.split(/\s+/).filter(Boolean).length : 0;
      $("wr-words").textContent = String(words);
      if (ui.writingFirstKeyMs > 0 && words > 0) {
        const mins = Math.max(0.12, (Date.now() - ui.writingFirstKeyMs) / 60000);
        const wpm = Math.round(words / mins);
        $("wr-wpm").textContent = `${wpm} WPM`;
        $("wr-wpm-box").classList.toggle("pass", wpm >= task.targetWpm);
      }
    }
    ta.addEventListener("input", () => {
      if (!ui.writingFirstKeyMs && ta.value.trim().length > 0) {
        ui.writingFirstKeyMs = Date.now();
        $("wr-status").textContent = "Typing timer active...";
        ui.writingTimerId = setInterval(() => {
          ui.writingLeftSec--;
          $("wr-timer").textContent = fmt(Math.max(0, ui.writingLeftSec));
          refreshWpm();
          if (ui.writingLeftSec <= 0) submitWriting(true);
        }, 1000);
      }
      refreshWpm();
    });
    function submitWriting(fromTimeout) {
      stopWritingTimer();
      const raw = ta.value.trim();
      if (!raw) { showToast("اكتب الإيميل الأول!"); return; }
      const fullSec = task.durationSec || 240;
      const activeSec = fromTimeout
        ? fullSec
        : ui.writingFirstKeyMs
          ? Math.max(15, (Date.now() - ui.writingFirstKeyMs) / 1000)
          : (dState.writing && dState.writing.elapsedSec ? dState.writing.elapsedSec : fullSec);
      const res = window.AcademyGrader.gradeEmailAndTyping(task, raw, activeSec, ui.writingPasteAttempts);
      res.elapsedSec = Math.round(activeSec);
      dState.writing = res;
      scheduleSync(true);
      showToast(`✅ ${dState.writing.score}% (${dState.writing.wpm} WPM) — Stage ${nextStageNum} Unlocked!`);
      renderFocusedStage();
    }
    $("btn-wr-submit").addEventListener("click", () => submitWriting(false));
    $("btn-wr-reset").addEventListener("click", () => {
      stopWritingTimer(); ta.value = ""; ui.writingLeftSec = task.durationSec || 240; ui.writingFirstKeyMs = 0; ui.writingPasteAttempts = 0;
      $("wr-timer").textContent = fmt(ui.writingLeftSec); $("wr-wpm").textContent = "0 WPM"; $("wr-words").textContent = "0";
      $("wr-wpm-box").classList.remove("pass"); ta.focus();
    });
  }

  function renderWritingReportHtml(r, task) {
    return `
      <div class="micro-fix ${r.score >= 80 && r.passedWpm ? "ok" : "err"}">
        <div style="font-weight:800;">Email Score: ${r.score}% • ${r.wpm} WPM ${r.passedWpm ? "✅" : "⚠️ (<30)"} • ${r.wordCount} words</div>
        <div style="font-size:0.84rem; margin-top:4px;">Speed ${r.breakdown.speed}% • Structure ${r.breakdown.structure}% • Content ${r.breakdown.content}% • Grammar ${r.breakdown.grammar}%</div>
        ${r.issues.length ? `<div class="ar" style="margin-top:6px;">${r.issues.map((i) => "• " + escapeHtml(i)).join("<br/>")}</div>` : ""}
      </div>
      <div class="transcript-box" style="margin-top:12px;">
        <div class="eyebrow emerald">MODEL B2 EMAIL</div>
        <pre style="white-space:pre-wrap; font-family:inherit; font-size:0.9rem; color:#e4e4e7; margin-top:6px;">${escapeHtml(task.modelEmail)}</pre>
      </div>
    `;
  }

  // ---------------- STAGE 5: SPEAKING MISSION ----------------
  function renderSpeakingStage(root, day, dState) {
    const sp = day.speaking;
    const checked = dState.speakingChecklist || [];
    const played = dState.speakingPlayedAudios || [];
    root.innerHTML = `
      <div class="card">
        <span class="eyebrow gold">FINAL STAGE • VOICE RECORDING PACK</span>
        <h2 style="margin-top:6px;">🎙️ Day ${pad2(day.day)} Speaking Mission</h2>
        <div class="hook-box ar" style="margin:10px 0 16px;">${escapeHtml(sp.restNoteAr)}</div>
        <div class="grid-2" style="margin-bottom:16px;">
          ${sp.audios.map((a) => `
            <div class="lesson-card">
              <div style="font-weight:800; font-size:0.92rem;">${escapeHtml(a.title)}</div>
              <div class="ar muted" style="font-size:0.82rem; margin:4px 0 8px;">${escapeHtml(a.descAr)}</div>
              <audio class="native-audio" controls preload="none" src="${escapeHtml(a.src)}" data-spaudio="${escapeHtml(a.id)}"></audio>
            </div>
          `).join("")}
        </div>
        ${sp.shadowingScript ? `
        <details style="margin-bottom:16px;">
          <summary style="cursor:pointer; font-weight:700; color:var(--gold); padding:10px; background:var(--surface-2); border-radius:10px;">📝 Show Shadowing Script</summary>
          <div class="transcript-box" style="margin-top:8px;">"${escapeHtml(sp.shadowingScript)}"</div>
        </details>` : ""}
        <h3 style="margin-bottom:10px;">✅ Recording Checklist</h3>
        ${sp.tasks.map((t) => {
          const locked = Boolean(t.requireListenAudioId && !played.includes(t.requireListenAudioId));
          return `
          <label class="checklist-item" data-sptaskwrap="${t.num}" style="${locked ? "opacity:0.75;" : ""}">
            <input type="checkbox" data-spcheck="${t.num}" data-reqaudio="${escapeHtml(t.requireListenAudioId || "")}" ${checked.includes(t.num) ? "checked" : ""} ${locked ? "disabled" : ""} />
            <div>
              <div style="font-weight:800; font-size:0.92rem;">${escapeHtml(t.title)}</div>
              ${locked ? `<div class="ar" data-splock="${t.num}" style="font-size:0.8rem; color:#fda4af; font-weight:700; margin:3px 0;">🔒 اسمع التراك المطلوب الأول فوق عشان تتفتح المهمة دي!</div>` : ""}
              <div class="ar muted" style="font-size:0.84rem;">${escapeHtml(t.descAr)}</div>
            </div>
          </label>`;
        }).join("")}
      </div>
    `;
    root.querySelectorAll("[data-spaudio]").forEach((aud) => aud.addEventListener("play", () => {
      const aid = aud.dataset.spaudio;
      if (!dState.speakingPlayedAudios.includes(aid)) {
        dState.speakingPlayedAudios.push(aid);
        scheduleSync(true);
        root.querySelectorAll(`input[data-reqaudio="${aid}"]`).forEach((cb) => {
          cb.disabled = false;
          const n = cb.dataset.spcheck;
          const wrap = root.querySelector(`[data-sptaskwrap="${n}"]`);
          if (wrap) wrap.style.opacity = "1";
          const lk = root.querySelector(`[data-splock="${n}"]`);
          if (lk) lk.remove();
        });
        showToast("🔓 تمام! سمعت التراك — المهمة اتفتحت!");
      }
    }));
    root.querySelectorAll("[data-spcheck]").forEach((cb) => cb.addEventListener("change", () => {
      const n = Number(cb.dataset.spcheck);
      if (cb.checked) { if (!dState.speakingChecklist.includes(n)) dState.speakingChecklist.push(n); }
      else dState.speakingChecklist = dState.speakingChecklist.filter((x) => x !== n);
      scheduleSync(true);
      renderFocusedStage();
    }));
  }

  // ---------------- MODE 3: COMPLETED DAY ARCHIVE ----------------
  function renderArchiveView() {
    const d = CFG.daysMeta.find((x) => x.day === ui.archiveDayNum) || CFG.daysMeta[5];
    $("main-root").innerHTML = `
      <div class="card card-luxury">
        <div class="btn-row space-between keep-inline">
          <span class="eyebrow emerald">COMPLETED • DAY ${pad2(d.day)} (${escapeHtml(d.date)})</span>
          <button class="btn btn-gold btn-sm" id="btn-back-active">Back to Day ${pad2(CFG.currentDay)} →</button>
        </div>
        <h1>${escapeHtml(d.title)}</h1>
        <div class="btn-row" style="margin-bottom:10px; flex-wrap:wrap; gap:6px;">
          ${d.roleplayScore != null ? `<span class="eyebrow gold">Roleplay: ${d.roleplayScore}/100</span>` : ""}
          <span class="eyebrow">Blind Unscripted: ${d.blindScore}/100</span>
          ${d.shadowingScore != null ? `<span class="eyebrow emerald">${d.roleplayScore != null ? "Shadowing" : "Pronunciation"}: ${d.shadowingScore}/100</span>` : ""}
        </div>
        <p class="ar muted" style="color:#e4e4e7; margin-bottom:14px;">${escapeHtml(d.summaryAr)}</p>
        <div class="grid-2">
          <div class="lesson-card"><h3 style="color:#6ee7b7;">✓ Wins Locked</h3>${d.wins.map((w) => `<div style="font-size:0.86rem; margin-top:5px;">• ${escapeHtml(w)}</div>`).join("")}</div>
          <div class="lesson-card"><h3 style="color:#fda4af;">🎯 Fixes Carried Forward</h3>${d.fixes.map((f) => `<div style="font-size:0.86rem; margin-top:5px;">• ${escapeHtml(f)}</div>`).join("")}</div>
        </div>
      </div>
    `;
    $("btn-back-active").addEventListener("click", () => { ui.mode = "day-home"; renderApp(); });
  }

  // ---------------- MODE 4: WEAK WORDS VAULT ----------------
  function renderVaultView() {
    const items = Object.values(progress.weakWordsVault || {});
    const active = items.filter((w) => (w.mastery || 0) < 3);
    const mastered = items.filter((w) => (w.mastery || 0) >= 3);

    $("main-root").innerHTML = `
      <div class="card card-luxury">
        <div class="btn-row space-between keep-inline">
          <span class="eyebrow rose">SPACED REPETITION • 3 HITS = MASTERED</span>
          <button class="btn btn-ghost btn-sm" id="btn-vault-back">← Back to Day ${pad2(CFG.currentDay)}</button>
        </div>
        <h1>🚩 Weak Words Vault (${active.length} Active)</h1>
        <p class="ar muted">أي كلمة صعبة ضغطت عليها 🚩 أو غلطت فيها متجمعة هنا. كل ما تفتكرها اضغط <b>✅ افتكرتها</b> لحد 3/3!</p>
      </div>
      ${active.length === 0 ? `<div class="card ar" style="text-align:center; padding:28px;"><h3>✨ خزنتك فاضية حالياً</h3></div>` : `
        <div class="vocab-grid">
          ${active.map((w) => `
            <div class="vocab-card hard">
              <div class="vocab-head">
                <div><div class="vocab-word">${escapeHtml(w.word)}</div><div class="vocab-phonetic">/${escapeHtml(w.phonetic || "")}/ • ${w.mastery || 0}/3</div></div>
                ${w.audio ? `<button class="btn btn-gold btn-sm" data-play="${escapeHtml(w.audio)}">🔊</button>` : ""}
              </div>
              <div class="ar" style="font-weight:700; color:#fff;">${escapeHtml(w.meaningAr)}</div>
              <div class="btn-row keep-inline">
                <span class="pair-pill">= SYNONYM: ${escapeHtml(w.synonym || "")}</span>
                <span class="pair-pill ant">≠ ANTONYM: ${escapeHtml(w.antonym || "")}</span>
              </div>
              <div class="bar-track"><div class="bar-fill" style="width:${Math.round(((w.mastery || 0) / 3) * 100)}%;"></div></div>
              <div class="btn-row keep-inline">
                <button class="btn btn-success btn-sm" data-vboost="${w.id}">✅ افتكرتها (+1)</button>
                <button class="btn btn-ghost btn-sm" data-vreset="${w.id}">↺ 0/3</button>
              </div>
            </div>
          `).join("")}
        </div>
      `}
      ${mastered.length > 0 ? `<div class="card" style="margin-top:14px;"><h2 style="color:#6ee7b7;">🏆 Mastered (${mastered.length})</h2><div class="btn-row" style="margin-top:8px;">${mastered.map((w) => `<span class="pair-pill">✓ ${escapeHtml(w.word)}</span>`).join("")}</div></div>` : ""}
    `;
    $("btn-vault-back").addEventListener("click", () => { ui.mode = "day-home"; renderApp(); });
    $("main-root").querySelectorAll("[data-play]").forEach((b) => b.addEventListener("click", () => playOneShotAudio(b.dataset.play)));
    $("main-root").querySelectorAll("[data-vboost]").forEach((b) => b.addEventListener("click", () => {
      const w = progress.weakWordsVault[b.dataset.vboost];
      if (!w) return;
      w.mastery = Math.min(3, (w.mastery || 0) + 1);
      scheduleSync(true);
      renderVaultView();
    }));
    $("main-root").querySelectorAll("[data-vreset]").forEach((b) => b.addEventListener("click", () => {
      const w = progress.weakWordsVault[b.dataset.vreset];
      if (!w) return;
      w.mastery = 0;
      scheduleSync(true);
      renderVaultView();
    }));
  }

  // ---------------- MODE 5: STATS, BUGS & COACH INBOX ----------------
  function renderAnalyticsView() {
    const completed = CFG.daysMeta.filter((d) => d.status === "completed");
    const cx = CFG.student.concentrixBaseline;
    const inbox = progress.coachInbox || [];

    $("main-root").innerHTML = `
      <div class="card card-luxury">
        <div class="btn-row space-between keep-inline">
          <span class="eyebrow gold">PERFORMANCE ANALYTICS &amp; COACH INBOX</span>
          <button class="btn btn-ghost btn-sm" id="btn-stats-back">← Back to Day ${pad2(CFG.currentDay)}</button>
        </div>
        <h1>📊 Progress, Bugs &amp; Coach Inbox</h1>
      </div>

      <div class="grid-2">
        <div class="card">
          <span class="eyebrow emerald">VOICE TRAJECTORY (DAYS 01–${pad2(completed.length)})</span>
          <h2 style="margin:6px 0 12px;">📈 Real Scores</h2>
          ${completed.map((d) => `
            <div style="margin-bottom:10px;">
              <div style="display:flex; justify-content:space-between; font-size:0.82rem; font-weight:700;">
                <span>Day ${pad2(d.day)} (${escapeHtml(d.date)})</span>
                <span>${d.roleplayScore != null ? `RP <b style="color:#6ee7b7;">${d.roleplayScore}</b> • ` : ""}Blind <b style="color:var(--gold);">${d.blindScore}</b></span>
              </div>
              <div class="bar-track"><div class="bar-fill" style="width:${d.blindScore}%;"></div></div>
            </div>
          `).join("")}
        </div>
        <div class="card">
          <span class="eyebrow rose">CONCENTRIX BASELINE</span>
          <h2 style="margin:6px 0 12px;">🎯 ${cx.total}/100 (${cx.cefr}) → 80+</h2>
          ${[["Read Aloud", cx.readAloud], ["Listening", cx.listening], ["Grammar", cx.grammar], ["Listen & Repeat", cx.listenRepeat], ["Vocabulary", cx.vocab]].map(([lbl, pct]) => `
            <div style="margin-bottom:9px;">
              <div style="display:flex; justify-content:space-between; font-size:0.82rem; font-weight:700;">
                <span>${lbl}</span><span style="color:${pct >= 70 ? "#6ee7b7" : pct >= 50 ? "var(--gold)" : "#fda4af"};">${pct}%</span>
              </div>
              <div class="bar-track"><div class="bar-fill" style="width:${pct}%;"></div></div>
            </div>
          `).join("")}
        </div>
      </div>

      <div class="card">
        <span class="eyebrow">BUG TRACKER (3 CLEAN DAYS = CURED)</span>
        <h2 style="margin:6px 0 12px;">🐛 Bugs B1 – B7</h2>
        <div class="grid-3">
          ${CFG.bugs.map((b) => `
            <div class="bug-card ${b.status}">
              <div class="btn-row space-between keep-inline">
                <b>${escapeHtml(b.code)} — ${escapeHtml(b.name)}</b>
                <span class="eyebrow ${b.status === "cured" ? "emerald" : b.status === "priority" ? "rose" : "gold"}">${b.status === "cured" ? "CURED" : `${b.streak}/${b.needed}`}</span>
              </div>
              <div style="font-size:0.8rem; color:#fda4af; margin-top:6px;">❌ ${escapeHtml(b.oldHabit)}</div>
              <div style="font-size:0.8rem; color:#6ee7b7; margin-top:3px;">✅ ${escapeHtml(b.targetFix)}</div>
              <div class="ar muted" style="font-size:0.8rem; margin-top:6px;">${escapeHtml(b.noteAr)}</div>
            </div>
          `).join("")}
        </div>
      </div>

      <div class="card">
        <div class="btn-row space-between keep-inline">
          <h2>❓ Coach Inbox (${inbox.length})</h2>
          <button class="btn btn-gold btn-sm" id="btn-force-sync">📤 Send &amp; Copy Report for Coach</button>
        </div>
        ${inbox.length === 0 ? `<p class="ar muted" style="margin-top:8px;">أي نقطة تضغط عليها ❓ اشرحهالي هتتسجل هنا عندي أوتوماتيك.</p>` : `
          <div style="margin-top:12px;">
            ${inbox.map((item) => `
              <div class="lesson-card" style="margin-bottom:10px;">
                <div class="btn-row space-between keep-inline">
                  <span class="eyebrow gold">Day ${item.day} • ${escapeHtml(item.section)}</span>
                  <button class="btn btn-ghost btn-sm" data-delinbox="${item.id}">Remove</button>
                </div>
                <div style="font-weight:700; margin-top:4px;">${escapeHtml(item.label)}</div>
                ${item.note ? `<div class="ar muted" style="margin-top:4px; color:var(--gold);">ملاحظتك: ${escapeHtml(item.note)}</div>` : ""}
              </div>
            `).join("")}
          </div>
        `}
      </div>
    `;
    $("btn-stats-back").addEventListener("click", () => { ui.mode = "day-home"; renderApp(); });
    $("btn-force-sync").addEventListener("click", () => sendReportToCloudAndCopy());
    $("main-root").querySelectorAll("[data-delinbox]").forEach((b) => b.addEventListener("click", () => {
      progress.coachInbox = (progress.coachInbox || []).filter((x) => x.id !== b.dataset.delinbox);
      scheduleSync(true);
      renderAnalyticsView();
    }));
  }

  if (window.location.hash === "#interview") ui.mode = "interview-lab";
  initLiveSync();
})();
