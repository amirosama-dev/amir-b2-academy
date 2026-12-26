/* ============================================================================
   AMIR B2 ACADEMY — DEDICATED HR INTERVIEW LAB ENGINE (SEPARATE SECTION)
   4 Interactive Tabs:
     1) Mock #1 Audit & B2 Upgrades (Q1–Q5) + 2-Speed Audio + Blind Try (10s -> 60s) + Voice Self-Playback
     2) "You MUST Use X Instead of Y" Audio Sniper Board (16 Clips + Mastery Tracker)
     3) Pure-English HR Trap Quiz (10 Qs — ZERO Arabic until clicked + Full X-Ray + Rematch)
     4) Core HR Bank (Q6–Q8 from Round 1)
   ============================================================================ */

(function () {
  "use strict";

  const HR_STORAGE_KEY = "amir_hr_interview_lab_v1";

  const hrState = {
    tab: "recruiterPack",      // recruiterPack | mock1 | sniper | quiz | coreBank
    activeSprint: 1,           // 1 | 2 | 3
    activeRpId: "rp01",
    activeQid: "q1",
    activeCoreQid: "q6",
    sniperFilter: "all",       // all | grammar | pron | hr
    quizRematch: false,
    modelSpeed: "slow",        // slow | nat
    // Blind Try Simulator state
    blindMode: false,
    blindPhase: "idle",        // idle | prep | speak | done
    blindLeftSec: 10,
    blindTimerId: null,
    // Optional browser self-recorder (MediaRecorder)
    isRecording: false,
    mediaRecorder: null,
    recChunks: [],
    recBlobUrls: {},           // qid -> objectURL
    activeAudio: null,
  };

  let hrProgress = {
    sniperMastered: [],        // ["sf01", ...]
    quizAnswers: {},           // { hrq1: { chosen, firstChosen, correct } }
    questionDrilled: [],       // ["q1", ...]
    tryTicks: {},              // { q1: [0, 1, ...] }
    recruiterRecorded: [],     // ["rp01", ...]
  };

  function loadHrProgress() {
    try {
      const raw = localStorage.getItem(HR_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        hrProgress = {
          sniperMastered: Array.isArray(parsed.sniperMastered) ? parsed.sniperMastered : [],
          quizAnswers: parsed.quizAnswers && typeof parsed.quizAnswers === "object" ? parsed.quizAnswers : {},
          questionDrilled: Array.isArray(parsed.questionDrilled) ? parsed.questionDrilled : [],
          tryTicks: parsed.tryTicks && typeof parsed.tryTicks === "object" ? parsed.tryTicks : {},
          recruiterRecorded: Array.isArray(parsed.recruiterRecorded) ? parsed.recruiterRecorded : [],
        };
      }
    } catch (_) {}
  }

  function saveHrProgress() {
    try { localStorage.setItem(HR_STORAGE_KEY, JSON.stringify(hrProgress)); } catch (_) {}
  }

  function esc(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function highlightPhrases(text, phrases) {
    let html = esc(text);
    (phrases || []).forEach((p) => {
      const safe = esc(p).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      try {
        html = html.replace(new RegExp(`(${safe})`, "gi"), "<mark>$1</mark>");
      } catch (_) {}
    });
    return html;
  }

  function playClip(src, showToast) {
    if (hrState.activeAudio) {
      try { hrState.activeAudio.pause(); hrState.activeAudio.currentTime = 0; } catch (_) {}
    }
    const a = new Audio(src);
    hrState.activeAudio = a;
    a.play().catch(() => { if (showToast) showToast("Tap again to play audio."); });
  }

  function stopBlindTimerAndRec() {
    if (hrState.blindTimerId) {
      clearInterval(hrState.blindTimerId);
      hrState.blindTimerId = null;
    }
    if (hrState.mediaRecorder && hrState.isRecording) {
      try { hrState.mediaRecorder.stop(); } catch (_) {}
    }
    hrState.isRecording = false;
  }

  function playShortBeep(freq, durSec) {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      const ctx = new AC();
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq || 880;
      g.gain.value = 0.09;
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start();
      setTimeout(() => {
        try { osc.stop(); ctx.close(); } catch (_) {}
      }, Math.round((durSec || 0.16) * 1000));
    } catch (_) {}
  }

  function formatSec(sec) {
    const s = Math.max(0, Math.floor(sec));
    return `00:${String(s).padStart(2, "0")}`;
  }

  function buildHrReportText(data) {
    const mastered = hrProgress.sniperMastered.length;
    const totalSniper = data.sniperFixes.length;
    const qIds = data.quiz.map((q) => q.id);
    const qCorrect = qIds.filter((id) => hrProgress.quizAnswers[id] && hrProgress.quizAnswers[id].correct).length;
    const qAns = qIds.filter((id) => hrProgress.quizAnswers[id]).length;
    const drilled = hrProgress.questionDrilled.map((id) => id.toUpperCase()).join(", ") || "None yet";
    const rp = window.HR_RECRUITER_PACK;
    let rpLine = "";
    if (rp && rp.questions) {
      const s1 = rp.questions.filter((q) => q.sprint === 1 && hrProgress.recruiterRecorded.includes(q.id)).length;
      const s2 = rp.questions.filter((q) => q.sprint === 2 && hrProgress.recruiterRecorded.includes(q.id)).length;
      const s3 = rp.questions.filter((q) => q.sprint === 3 && hrProgress.recruiterRecorded.includes(q.id)).length;
      rpLine = `Recruiter Pack Recorded (${hrProgress.recruiterRecorded.length}/${rp.questions.length}): Sprint 1 (${s1}/8) • Sprint 2 (${s2}/8) • Sprint 3 (${s3}/8)`;
    }
    return [
      "AMIR HR INTERVIEW LAB — PROGRESS REPORT",
      rpLine,
      `Sniper "You MUST Use" Mastered: ${mastered}/${totalSniper}`,
      `Pure-EN HR Trap Quiz: ${qCorrect}/${data.quiz.length} (answered ${qAns}/${data.quiz.length})`,
      `Blind-Try Drilled Questions (${hrProgress.questionDrilled.length}/${data.questions.length}): ${drilled}`,
    ].filter(Boolean).join("\n");
  }

  loadHrProgress();

  window.stopHRInterviewLab = function () {
    stopBlindTimerAndRec();
    if (hrState.activeAudio) {
      try { hrState.activeAudio.pause(); } catch (_) {}
      hrState.activeAudio = null;
    }
  };

  window.renderHRInterviewLab = function (root, helpers) {
    const data = window.HR_INTERVIEW_LAB;
    const showToast = (helpers && helpers.showToast) || function () {};
    const onBackToBootcamp = (helpers && helpers.onBackToBootcamp) || function () {};

    if (!data || !root) return;

    const mMastered = hrProgress.sniperMastered.length;
    const qTotal = data.quiz.length;
    const qCorrect = data.quiz.filter((q) => hrProgress.quizAnswers[q.id] && hrProgress.quizAnswers[q.id].correct).length;
    const rpData = window.HR_RECRUITER_PACK;
    const rpTotal = rpData && rpData.questions ? rpData.questions.length : 24;
    const rpDone = hrProgress.recruiterRecorded.length;

    root.innerHTML = `
      <div class="card card-luxury hr-hero-card">
        <div class="btn-row space-between keep-inline" style="margin-bottom:8px;">
          <span class="eyebrow gold">🎙️ SEPARATE HR INTERVIEW STUDIO • FRI → SUN 10 AM</span>
          <button class="btn btn-ghost btn-sm" id="btn-hr-back-bootcamp">← العودة لمعسكر الـ 21 يوم</button>
        </div>
        <h1>${esc(data.meta.title)}</h1>
        <p class="ar muted" style="color:#e4e4e7; margin-top:4px;">${esc(data.meta.subtitleAr)}</p>

        <div class="hr-score-strip">
          <div class="hr-stat-box">
            <div class="hr-stat-lbl">Honest Strict TP Avg (22/24)</div>
            <div class="hr-stat-val gold">72 / 100</div>
            <div class="hr-stat-sub">Zero Flattery • Target 80+ B2</div>
          </div>
          <div class="hr-stat-box">
            <div class="hr-stat-lbl">Re-Recorded With Energy</div>
            <div class="hr-stat-val sky">${rpDone} / ${rpTotal}</div>
            <div class="hr-stat-sub">Sun 10:00 AM TP On-Site</div>
          </div>
          <div class="hr-stat-box">
            <div class="hr-stat-lbl">You MUST Use Mastered</div>
            <div class="hr-stat-val gold">${mMastered} / ${data.sniperFixes.length}</div>
            <div class="hr-stat-sub">Audio + Grammar Fixes</div>
          </div>
          <div class="hr-stat-box">
            <div class="hr-stat-lbl">Pure-EN Trap Quiz</div>
            <div class="hr-stat-val emerald">${qCorrect} / ${qTotal}</div>
            <div class="hr-stat-sub">Zero Arabic Test Mode</div>
          </div>
        </div>

        <div class="hr-rules-grid">
          ${data.meta.goldenRules.map((r) => `
            <div class="hr-rule-pill">
              <div class="hr-rule-head"><span>${r.icon}</span> <b>${esc(r.title)}</b></div>
              <div class="ar muted" style="font-size:0.8rem; margin-top:4px; color:#d4d4d8;">${esc(r.ar)}</div>
            </div>
          `).join("")}
        </div>

        <div class="btn-row keep-inline" style="margin-top:12px;">
          <button class="btn btn-gold btn-sm" id="btn-hr-copy-report">📋 نسخ تقرير تدريبات الإنترفيو للكوتش</button>
        </div>
      </div>

      <div class="hr-subnav hr-subnav-5" role="tablist">
        <button class="hr-subnav-btn ${hrState.tab === "recruiterPack" ? "active" : ""}" data-hrtab="recruiterPack">🎯 Recruiter Sheet (${rpDone}/${rpTotal})</button>
        <button class="hr-subnav-btn ${hrState.tab === "mock1" ? "active" : ""}" data-hrtab="mock1">📋 Mock #1 Audit (Q1–Q5)</button>
        <button class="hr-subnav-btn ${hrState.tab === "sniper" ? "active" : ""}" data-hrtab="sniper">⚡ You MUST Use (${mMastered}/${data.sniperFixes.length})</button>
        <button class="hr-subnav-btn ${hrState.tab === "quiz" ? "active" : ""}" data-hrtab="quiz">🧪 Pure-EN Trap Quiz (${qCorrect}/${qTotal})</button>
        <button class="hr-subnav-btn ${hrState.tab === "coreBank" ? "active" : ""}" data-hrtab="coreBank">🗂️ Core HR Bank (Q6–Q8)</button>
      </div>

      <div id="hr-tab-body"></div>
    `;

    root.querySelector("#btn-hr-back-bootcamp").addEventListener("click", () => {
      stopBlindTimerAndRec();
      onBackToBootcamp();
    });

    root.querySelector("#btn-hr-copy-report").addEventListener("click", async () => {
      const txt = buildHrReportText(data);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        try {
          await navigator.clipboard.writeText(txt);
          showToast("✅ تم نسخ تقرير HR Interview Lab — الزقه في الشات للكوتش!");
          return;
        } catch (_) {}
      }
      showToast("📋 Report ready!");
    });

    root.querySelectorAll("[data-hrtab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        stopBlindTimerAndRec();
        hrState.blindMode = false;
        hrState.blindPhase = "idle";
        hrState.tab = btn.dataset.hrtab;
        window.renderHRInterviewLab(root, helpers);
      });
    });

    const bodyEl = root.querySelector("#hr-tab-body");
    if (hrState.tab === "recruiterPack") renderRecruiterPackTab(bodyEl, root, helpers);
    else if (hrState.tab === "mock1") renderQuestionStudio(bodyEl, data, "mock1", root, helpers);
    else if (hrState.tab === "coreBank") renderQuestionStudio(bodyEl, data, "coreBank", root, helpers);
    else if (hrState.tab === "sniper") renderSniperBoard(bodyEl, data, root, helpers);
    else if (hrState.tab === "quiz") renderTrapQuiz(bodyEl, data, root, helpers);
  };

  // ---------------- TAB 0: RECRUITER INTERVIEW PACK (24 QS • 3 SPRINTS) ----------------
  function renderRecruiterPackTab(bodyEl, root, helpers) {
    const pack = window.HR_RECRUITER_PACK;
    const showToast = (helpers && helpers.showToast) || function () {};
    if (!pack || !pack.questions) return;

    const sprints = pack.meta.sprints;
    const sprintQs = pack.questions.filter((q) => q.sprint === hrState.activeSprint);
    let q = sprintQs.find((x) => x.id === hrState.activeRpId);
    if (!q) {
      q = sprintQs[0];
      hrState.activeRpId = q.id;
    }

    const totalDone = hrProgress.recruiterRecorded.length;
    const totalPct = Math.round((totalDone / pack.questions.length) * 100);
    const isRecorded = hrProgress.recruiterRecorded.includes(q.id);
    const recUrl = hrState.recBlobUrls[q.id] || "";
    const curGlobalIdx = pack.questions.findIndex((x) => x.id === q.id);
    const nextQ = pack.questions[curGlobalIdx + 1] || null;
    const scTone = q.myScore == null ? "sky" : q.myScore >= 80 ? "emerald" : q.myScore >= 72 ? "gold" : "rose";
    const scChip = q.myScore == null ? "mid" : q.myScore >= 80 ? "good" : q.myScore >= 72 ? "mid" : "low";
    const myFixes = q.myFixes || [];

    const phaseLabel =
      hrState.blindPhase === "prep" ? "🧠 10s SILENT PREP — رتب النقط بطريقتك وخد نفس قوي!"
      : hrState.blindPhase === "speak" ? "🎙️ SPEAK WITH ENERGY! — صوت عالي وواضح بدون همس (45 ثانية)"
      : hrState.blindPhase === "done" ? "✅ ممتاز! علّم إنك أعدت تسجيلها بطاقة وادخل عالسؤال اللي بعده"
      : "جاهز؟ اضغط ابدأ التايمر (10ث تحضير ← 45ث كلام بصوت عالي وطاقة!)";

    const timerText =
      hrState.blindPhase === "idle" ? "00:10"
      : hrState.blindPhase === "done" ? "00:00"
      : formatSec(hrState.blindLeftSec);

    bodyEl.innerHTML = `
      <div class="card" style="margin-bottom:14px;">
        <div class="btn-row space-between keep-inline" style="margin-bottom:6px;">
          <span class="eyebrow gold">🎯 ${esc(pack.meta.deadlineLabel)} • Strict Avg: ${pack.meta.strictAvg || 72}/100</span>
          <span class="eyebrow emerald">${totalDone} / ${pack.questions.length} Re-Recorded (${totalPct}%)</span>
        </div>
        <p class="ar muted" style="font-size:0.84rem; margin-bottom:10px;">${esc(pack.meta.subtitleAr)}</p>
        <div class="bar-track" style="margin-bottom:12px;"><div class="bar-fill" style="width:${totalPct}%;"></div></div>

        <div class="hr-sprint-grid">
          ${sprints.map((sp) => {
            const list = pack.questions.filter((x) => x.sprint === sp.id);
            const doneCount = list.filter((x) => hrProgress.recruiterRecorded.includes(x.id)).length;
            return `
              <button class="hr-sprint-btn ${hrState.activeSprint === sp.id ? "active" : ""} ${doneCount === list.length ? "completed" : ""}" data-rpsprint="${sp.id}">
                <div class="btn-row space-between keep-inline" style="width:100%;">
                  <span style="font-weight:900; font-size:0.8rem;">${sp.badge}</span>
                  <span class="hr-score-chip ${doneCount === list.length ? "good" : "mid"}">${doneCount}/${list.length}</span>
                </div>
                <div class="ar" style="font-weight:800; font-size:0.84rem; color:#fff; margin-top:4px;">${esc(sp.label)}</div>
                <div class="ar muted" style="font-size:0.74rem; margin-top:2px;">${esc(sp.subAr)}</div>
              </button>
            `;
          }).join("")}
        </div>
      </div>

      <div class="hr-q-pills">
        ${sprintQs.map((item) => {
          const done = hrProgress.recruiterRecorded.includes(item.id);
          const chipCls = item.myScore == null ? "mid" : item.myScore >= 80 ? "good" : item.myScore >= 72 ? "mid" : "low";
          const chipTxt = item.myScore == null ? "NEW" : String(item.myScore);
          return `
            <button class="hr-q-pill ${item.id === q.id ? "active" : ""} ${done ? "drilled" : ""}" data-rpq="${item.id}">
              <span class="hr-q-pill-top">
                <b>Q${item.num} ${done ? "✓" : ""}</b>
                <span class="hr-score-chip ${chipCls}">${chipTxt}</span>
              </span>
              <span class="hr-q-pill-title">${esc(item.shortTitle)}</span>
            </button>
          `;
        }).join("")}
      </div>

      <div class="card card-luxury">
        <div class="btn-row space-between keep-inline" style="margin-bottom:8px;">
          <span class="eyebrow ${scTone}">SPRINT ${q.sprint} • Q${q.num}/24 • ${q.myScore == null ? "NOT RECORDED YET" : `Strict TP Score: ${q.myScore}/100`}</span>
          <button class="btn ${isRecorded ? "btn-success" : "btn-ghost"} btn-sm" id="btn-rp-toggle-rec-top">
            ${isRecorded ? "✅ أعدت تسجيلها بطاقة" : "☐ علّم إنك عدّتها بطاقة"}
          </button>
        </div>

        <div class="hr-question-box">
          <div class="btn-row space-between keep-inline" style="margin-bottom:8px;">
            <span style="font-size:0.78rem; font-weight:800; color:var(--sky); letter-spacing:0.6px;">🎧 TP HR ASKS YOU:</span>
            <button class="btn btn-gold btn-sm" id="btn-rp-play-hr">🔊 اسمع السؤال</button>
          </div>
          <div style="font-size:1.02rem; font-weight:700; color:#fff; line-height:1.55;">"${esc(q.hrQuestion)}"</div>
          <div class="ar muted" style="font-size:0.84rem; color:#fde68a; margin-top:8px;">💡 ${esc(q.meaningAr)}</div>
        </div>

        ${q.myNoteAr ? `
          <div class="lesson-card" style="margin-bottom:12px; border-color:${q.myScore != null && q.myScore < 72 ? "rgba(244,63,94,0.5)" : "rgba(245,196,81,0.45)"};">
            <div class="btn-row space-between keep-inline" style="margin-bottom:4px;">
              <span style="font-weight:900; font-size:0.86rem; color:${q.myScore != null && q.myScore < 72 ? "#fda4af" : "var(--gold)"};">🎯 تقييم تسجيلك الصريح (بدون مجاملة):</span>
              <span class="hr-score-chip ${scChip}">${q.myScore == null ? "جديد" : q.myScore + " / 100"}</span>
            </div>
            <div class="ar" style="font-size:0.86rem; color:#f4f4f5; line-height:1.6;">${esc(q.myNoteAr)}</div>
          </div>
        ` : ""}

        <div class="hr-mode-banner">
          <div>
            <div style="font-weight:800; color:#fff; font-size:0.94rem;">${hrState.blindMode ? "🎯 وضع التجربة العمياء (النص مخفي — اتكلم بطريقتك وبطاقة!)" : "⚡ راجع تعديلاتك بطريقتك إنت (مش اسكريبت محفوظ!)"}</div>
            <div class="ar muted" style="font-size:0.8rem;">${hrState.blindMode ? "خد 10 ثواني رتب النقط واتكلم بصوت عالي وواضح كأن الـ HR قدامك!" : "بص على الغلطات اللي طلعت منك، اسمع نسختك المتظبّطة، وبعدها اخفي النص وسجّل بطاقة!"}</div>
          </div>
          <button class="btn ${hrState.blindMode ? "btn-ghost" : "btn-gold"}" id="btn-rp-toggle-blind">
            ${hrState.blindMode ? "📖 رجّع تعديلاتي" : "🎙️ اخفي النص وسجّل بطاقة (Blind Try) →"}
          </button>
        </div>

        ${hrState.blindMode ? `
          <div class="hr-blind-box">
            <div class="eyebrow gold" style="margin-bottom:8px;">🧠 YOUR OWN BULLETS ONLY (NO SCRIPT!)</div>
            <div class="hr-bullets-grid">
              ${q.mentalBullets.map((b) => `<div class="hr-bullet-chip">${esc(b)}</div>`).join("")}
            </div>

            <div class="hr-watchout-box ar">
              <b>⚠️ أوعى تغلط في دول وإنت بتسجّل:</b> ${esc(q.watchOutAr)}
            </div>

            <div class="hr-timer-panel ${hrState.blindPhase}">
              <div class="hr-timer-clock" id="hr-blind-clock">${timerText}</div>
              <div class="ar" id="hr-blind-phase-lbl" style="font-size:0.88rem; font-weight:700; color:#fff; margin-top:4px;">${phaseLabel}</div>

              <div class="btn-row keep-inline" style="justify-content:center; margin-top:12px;">
                <button class="btn btn-gold" id="btn-rp-blind-start">⏱️ 10ث تحضير ← 45ث كلام</button>
                <button class="btn btn-ghost" id="btn-rp-blind-skip">🎙️ اتكلم فوراً (45ث)</button>
                ${hrState.blindPhase !== "idle" ? `<button class="btn btn-ghost" id="btn-rp-blind-reset">↺ إعادة</button>` : ""}
              </div>

              <div class="hr-self-rec-bar">
                <button class="btn ${hrState.isRecording ? "btn-rose" : "btn-secondary"} btn-sm" id="btn-rp-self-rec">
                  ${hrState.isRecording ? "⏹ وقّف التسجيل واسمع صوتك" : "🎙️ سجّل صوتك هنا واسمع نفسك (اختياري)"}
                </button>
                <span class="ar muted" style="font-size:0.76rem;">أو سجّلها بصوت عالي في تليفونك وابعتهالي في الشات أو فولدر Interview!</span>
              </div>

              ${recUrl ? `
                <div class="hr-playback-box">
                  <div class="ar" style="font-size:0.8rem; font-weight:800; color:#6ee7b7; margin-bottom:6px;">🎧 تسجيلك الجديد لـ Q${q.num}:</div>
                  <audio controls src="${recUrl}" style="width:100%;"></audio>
                </div>
              ` : ""}
            </div>
          </div>
        ` : `
          ${myFixes.length > 0 ? `
            <div style="margin-bottom:16px;">
              <div class="eyebrow rose" style="margin-bottom:8px;">🔧 الحاجات اللي لازم تتعدل من تسجيلك إنت</div>
              ${myFixes.map((f) => `
                <div class="hr-fix-card">
                  <div class="hr-fix-cols">
                    <div class="hr-fix-wrong">
                      <div class="hr-fix-tag bad">❌ اللي قلته في التسجيل</div>
                      <div class="hr-fix-text bad">${esc(f.wrong)}</div>
                    </div>
                    <div class="hr-fix-right">
                      <div class="hr-fix-tag ok">✅ قولها كده بطريقتك</div>
                      <div class="hr-fix-text ok">${esc(f.fix)}</div>
                    </div>
                  </div>
                  <div class="ar muted" style="font-size:0.82rem; color:#d4d4d8; margin-top:8px; padding-top:8px; border-top:1px solid var(--border);">💡 ${esc(f.whyAr)}</div>
                </div>
              `).join("")}
            </div>
          ` : ""}

          <div class="hr-model-card" style="margin-top:0;">
            <span class="eyebrow emerald">🎙️ إجابتك إنت بعد التظبيط (كلامك وقصتك إنت — بدون أخطاء • 35–45 ثانية)</span>
            <p class="ar muted" style="font-size:0.8rem; margin:6px 0 8px;">دي نفس إجابتك إنت اللي قلتها في الفويس متظبّطة جرامر ونطق بس (مش اسكريبت محفوظ!) — اسمعها مرة وبعدها اخفي النص وقولها بطريقتك وبصوت عالي!</p>
            <audio class="native-audio" controls preload="none" src="${esc(q.myStyleAudio || q.modelAudioNat)}" style="width:100%; margin:4px 0 12px;"></audio>
            <div class="hr-model-text">${highlightPhrases(q.myStyleText || q.modelText, q.modelHighlights)}</div>
          </div>
        `}

        <div class="btn-row space-between keep-inline" style="margin-top:16px; padding-top:14px; border-top:1px solid var(--border);">
          <button class="btn ${isRecorded ? "btn-success" : "btn-gold"}" id="btn-rp-mark-done">
            ${isRecorded ? "✅ أعدت تسجيل Q" + q.num + " بطاقة!" : "✅ علّم إنك عدّت Q" + q.num + " بطاقة"}
          </button>
          ${nextQ ? `<button class="btn btn-ghost" id="btn-rp-next-q">السؤال التالي (Q${nextQ.num}) →</button>` : `<span class="eyebrow emerald">🏆 آخر سؤال في الورقة!</span>`}
        </div>
      </div>
    `;

    bodyEl.querySelectorAll("[data-rpsprint]").forEach((btn) => {
      btn.addEventListener("click", () => {
        stopBlindTimerAndRec();
        hrState.blindMode = false;
        hrState.blindPhase = "idle";
        hrState.activeSprint = Number(btn.dataset.rpsprint);
        const firstInSprint = pack.questions.find((x) => x.sprint === hrState.activeSprint);
        if (firstInSprint) hrState.activeRpId = firstInSprint.id;
        window.renderHRInterviewLab(root, helpers);
      });
    });

    bodyEl.querySelectorAll("[data-rpq]").forEach((btn) => {
      btn.addEventListener("click", () => {
        stopBlindTimerAndRec();
        hrState.blindMode = false;
        hrState.blindPhase = "idle";
        hrState.activeRpId = btn.dataset.rpq;
        window.renderHRInterviewLab(root, helpers);
      });
    });

    bodyEl.querySelector("#btn-rp-play-hr").addEventListener("click", () => playClip(q.hrAudio, showToast));

    function toggleRecorded() {
      if (hrProgress.recruiterRecorded.includes(q.id)) {
        hrProgress.recruiterRecorded = hrProgress.recruiterRecorded.filter((x) => x !== q.id);
      } else {
        hrProgress.recruiterRecorded.push(q.id);
        showToast(`✅ Q${q.num} متعلّم إنها اتسجلت وجاهزة للإرسال!`);
      }
      saveHrProgress();
      window.renderHRInterviewLab(root, helpers);
    }

    bodyEl.querySelector("#btn-rp-toggle-rec-top").addEventListener("click", toggleRecorded);
    bodyEl.querySelector("#btn-rp-mark-done").addEventListener("click", toggleRecorded);

    bodyEl.querySelector("#btn-rp-toggle-blind").addEventListener("click", () => {
      stopBlindTimerAndRec();
      hrState.blindMode = !hrState.blindMode;
      hrState.blindPhase = "idle";
      hrState.blindLeftSec = 10;
      window.renderHRInterviewLab(root, helpers);
    });

    const nextBtn = bodyEl.querySelector("#btn-rp-next-q");
    if (nextBtn && nextQ) {
      nextBtn.addEventListener("click", () => {
        stopBlindTimerAndRec();
        hrState.blindMode = false;
        hrState.blindPhase = "idle";
        hrState.activeSprint = nextQ.sprint;
        hrState.activeRpId = nextQ.id;
        window.renderHRInterviewLab(root, helpers);
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    bodyEl.querySelectorAll("[data-rpmspeed]").forEach((b) => {
      b.addEventListener("click", () => {
        hrState.modelSpeed = b.dataset.rpmspeed;
        window.renderHRInterviewLab(root, helpers);
      });
    });

    if (hrState.blindMode) {
      function startRpPhase(phase, sec) {
        if (hrState.blindTimerId) clearInterval(hrState.blindTimerId);
        hrState.blindPhase = phase;
        hrState.blindLeftSec = sec;
        const clock = bodyEl.querySelector("#hr-blind-clock");
        const lbl = bodyEl.querySelector("#hr-blind-phase-lbl");
        const panel = bodyEl.querySelector(".hr-timer-panel");
        if (panel) panel.className = "hr-timer-panel " + phase;
        if (clock) clock.textContent = formatSec(sec);
        if (lbl) {
          lbl.textContent =
            phase === "prep" ? "🧠 10s SILENT PREP — رتب النقط في دماغك بس!"
            : "🎙️ SPEAK NOW! — سجّل إجابتك (45 ثانية)";
        }
        hrState.blindTimerId = setInterval(() => {
          hrState.blindLeftSec--;
          const cEl = bodyEl.querySelector("#hr-blind-clock");
          if (cEl) cEl.textContent = formatSec(hrState.blindLeftSec);
          if (hrState.blindLeftSec <= 0) {
            clearInterval(hrState.blindTimerId);
            hrState.blindTimerId = null;
            if (hrState.blindPhase === "prep") {
              playShortBeep(920, 0.2);
              showToast("🎙️ ابدأ كلام دلوقتي! (45 ثانية)");
              startRpPhase("speak", 45);
            } else {
              playShortBeep(640, 0.28);
              hrState.blindPhase = "done";
              if (hrState.mediaRecorder && hrState.isRecording) {
                try { hrState.mediaRecorder.stop(); } catch (_) {}
              }
              window.renderHRInterviewLab(root, helpers);
            }
          }
        }, 1000);
      }

      bodyEl.querySelector("#btn-rp-blind-start").addEventListener("click", () => {
        playShortBeep(720, 0.12);
        startRpPhase("prep", 10);
      });
      bodyEl.querySelector("#btn-rp-blind-skip").addEventListener("click", () => {
        playShortBeep(920, 0.16);
        startRpPhase("speak", 45);
      });
      const rReset = bodyEl.querySelector("#btn-rp-blind-reset");
      if (rReset) {
        rReset.addEventListener("click", () => {
          stopBlindTimerAndRec();
          hrState.blindPhase = "idle";
          hrState.blindLeftSec = 10;
          window.renderHRInterviewLab(root, helpers);
        });
      }
      bodyEl.querySelector("#btn-rp-self-rec").addEventListener("click", async () => {
        if (hrState.isRecording && hrState.mediaRecorder) {
          try { hrState.mediaRecorder.stop(); } catch (_) {}
          return;
        }
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof MediaRecorder === "undefined") {
          showToast("سجّلها في تطبيق التسجيل على موبايلك وابعتهالي في الشات!");
          return;
        }
        try {
          const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
          hrState.recChunks = [];
          const mr = new MediaRecorder(stream);
          hrState.mediaRecorder = mr;
          hrState.isRecording = true;
          mr.ondataavailable = (ev) => { if (ev.data && ev.data.size > 0) hrState.recChunks.push(ev.data); };
          mr.onstop = () => {
            hrState.isRecording = false;
            try { stream.getTracks().forEach((t) => t.stop()); } catch (_) {}
            if (hrState.recChunks.length > 0) {
              const blob = new Blob(hrState.recChunks, { type: mr.mimeType || "audio/webm" });
              if (hrState.recBlobUrls[q.id]) {
                try { URL.revokeObjectURL(hrState.recBlobUrls[q.id]); } catch (_) {}
              }
              hrState.recBlobUrls[q.id] = URL.createObjectURL(blob);
            }
            window.renderHRInterviewLab(root, helpers);
          };
          mr.start();
          showToast("🎙️ التسجيل شغّال — اتكلم بصوت واضح!");
          const rBtn = bodyEl.querySelector("#btn-rp-self-rec");
          if (rBtn) {
            rBtn.className = "btn btn-rose btn-sm";
            rBtn.textContent = "⏹ وقّف التسجيل واسمع صوتك";
          }
        } catch (_) {
          hrState.isRecording = false;
          showToast("اسمح بالمايك أو سجّلها على تليفونك وابعتها في الشات.");
        }
      });
    }
  }

  // ---------------- TAB 1 & TAB 4: QUESTION AUDIT + AUDIO + BLIND TRY ----------------
  function renderQuestionStudio(bodyEl, data, group, root, helpers) {
    const showToast = (helpers && helpers.showToast) || function () {};
    const list = data.questions.filter((q) => q.group === group);
    const activeId = group === "mock1" ? hrState.activeQid : hrState.activeCoreQid;
    const q = list.find((x) => x.id === activeId) || list[0];
    const isDrilled = hrProgress.questionDrilled.includes(q.id);
    const ticks = hrProgress.tryTicks[q.id] || [];
    const recUrl = hrState.recBlobUrls[q.id] || "";
    const scoreTone = q.score >= 75 ? "emerald" : q.score >= 68 ? "gold" : "rose";

    bodyEl.innerHTML = `
      <div class="hr-q-pills">
        ${list.map((item) => {
          const done = hrProgress.questionDrilled.includes(item.id);
          const tone = item.score >= 75 ? "good" : item.score >= 68 ? "mid" : "low";
          return `
            <button class="hr-q-pill ${item.id === q.id ? "active" : ""} ${done ? "drilled" : ""}" data-selq="${item.id}">
              <span class="hr-q-pill-top">
                <b>Q${item.num}</b>
                <span class="hr-score-chip ${tone}">${item.score}</span>
              </span>
              <span class="hr-q-pill-title">${esc(item.shortTitle)}</span>
              ${done ? `<span class="hr-q-done-tag">✓ Drilled</span>` : ""}
            </button>
          `;
        }).join("")}
      </div>

      <div class="card card-luxury">
        <div class="btn-row space-between keep-inline" style="margin-bottom:8px;">
          <span class="eyebrow ${scoreTone}">${esc(q.typeBadge)}</span>
          <span class="eyebrow ${scoreTone}">Your Real Score: ${q.score} / 100 (${esc(q.level)})</span>
        </div>

        <div class="ar muted" style="font-size:0.84rem; color:#fde68a; margin-bottom:10px;">${esc(q.typeAr)}</div>

        <div class="hr-question-box">
          <div class="btn-row space-between keep-inline" style="margin-bottom:8px;">
            <span style="font-size:0.78rem; font-weight:800; color:var(--sky); letter-spacing:0.6px;">🎧 HR MANAGER ASKS YOU:</span>
            <button class="btn btn-gold btn-sm" id="btn-play-hr-q">🔊 اسمع الـ HR Manager</button>
          </div>
          <div style="font-size:1.02rem; font-weight:700; color:#fff; line-height:1.55;">"${esc(q.hrQuestion)}"</div>
        </div>

        <div class="hr-mode-banner">
          <div>
            <div style="font-weight:800; color:#fff; font-size:0.95rem;">${hrState.blindMode ? "🎯 وضع التجربة العمياء شغّال (النص مخفي!)" : "📚 وضع المراجعة والتعديل الصوتي"}</div>
            <div class="ar muted" style="font-size:0.8rem;">${hrState.blindMode ? "رتّب النقط في 10 ثواني واتكلم 60 ثانية من دماغك بدون قراية!" : "اسمع التعديلات والنموذج الأول، وبعدها اضغط جرّب بنفسك بدون نص!"}</div>
          </div>
          <button class="btn ${hrState.blindMode ? "btn-ghost" : "btn-gold"}" id="btn-toggle-blind">
            ${hrState.blindMode ? "📖 رجّع المراجعة والنموذج" : "🎙️ جرّب السؤال ده بدون نص (Blind Try) →"}
          </button>
        </div>

        ${hrState.blindMode ? renderBlindTryHtml(q, ticks, recUrl, isDrilled) : renderStudyAuditHtml(q)}
      </div>
    `;

    bodyEl.querySelectorAll("[data-selq]").forEach((btn) => {
      btn.addEventListener("click", () => {
        stopBlindTimerAndRec();
        hrState.blindMode = false;
        hrState.blindPhase = "idle";
        if (group === "mock1") hrState.activeQid = btn.dataset.selq;
        else hrState.activeCoreQid = btn.dataset.selq;
        window.renderHRInterviewLab(root, helpers);
      });
    });

    bodyEl.querySelector("#btn-play-hr-q").addEventListener("click", () => playClip(q.hrAudio, showToast));

    bodyEl.querySelector("#btn-toggle-blind").addEventListener("click", () => {
      stopBlindTimerAndRec();
      hrState.blindMode = !hrState.blindMode;
      hrState.blindPhase = "idle";
      hrState.blindLeftSec = 10;
      window.renderHRInterviewLab(root, helpers);
    });

    if (hrState.blindMode) {
      wireBlindTryEvents(bodyEl, q, root, helpers);
    } else {
      wireStudyAuditEvents(bodyEl, q, showToast, root, helpers);
    }
  }

  function renderStudyAuditHtml(q) {
    const modelSrc = hrState.modelSpeed === "slow" ? q.modelAudioSlow : q.modelAudioNat;
    return `
      <div class="hr-diag-grid">
        <div class="lesson-card" style="border-color:rgba(16,185,129,0.35);">
          <div style="font-weight:800; color:#6ee7b7; font-size:0.88rem; margin-bottom:6px;">✅ اللي عملته صح في تسجيلك:</div>
          ${q.winsAr.map((w) => `<div class="ar" style="font-size:0.84rem; color:#e4e4e7; margin-bottom:4px;">• ${esc(w)}</div>`).join("")}
        </div>
        <div class="lesson-card" style="border-color:rgba(244,63,94,0.4);">
          <div style="font-weight:800; color:#fda4af; font-size:0.88rem; margin-bottom:6px;">🔴 اللي نزل الدرجة لـ ${q.score}/100:</div>
          <div class="hr-quote-chip">${esc(q.yourQuote)}</div>
          <div class="ar" style="font-size:0.84rem; color:#e4e4e7; margin-top:6px;">${esc(q.diagnosisAr)}</div>
        </div>
      </div>

      <div style="margin-top:18px;">
        <div class="eyebrow rose" style="margin-bottom:8px;">⚡ YOU MUST USE THIS INSTEAD OF THAT (إجابة + صوت!)</div>
        ${q.mustUseFixes.map((f, idx) => `
          <div class="hr-fix-card">
            <div class="hr-fix-cols">
              <div class="hr-fix-wrong">
                <div class="hr-fix-tag bad">❌ STOP SAYING</div>
                <div class="hr-fix-text bad">${esc(f.wrong)}</div>
              </div>
              <div class="hr-fix-right">
                <div class="btn-row space-between keep-inline" style="margin-bottom:4px;">
                  <span class="hr-fix-tag ok">✅ YOU MUST USE</span>
                  ${f.audio ? `<button class="btn btn-gold btn-sm" data-playfix="${esc(f.audio)}">🔊 اسمع النطق</button>` : ""}
                </div>
                <div class="hr-fix-text ok">${esc(f.mustUse)}</div>
              </div>
            </div>
            <div class="ar muted" style="font-size:0.82rem; color:#d4d4d8; margin-top:8px; padding-top:8px; border-top:1px solid var(--border);">💡 ${esc(f.whyAr)}</div>
          </div>
        `).join("")}
      </div>

      <div class="hr-model-card">
        <div class="btn-row space-between keep-inline" style="margin-bottom:8px;">
          <div>
            <span class="eyebrow emerald">🎙️ B2 UPGRADED ANSWER (YOUR REAL STORY • 45–55s)</span>
            <div class="ar muted" style="font-size:0.82rem; margin-top:4px;">اسمعها بـ 0.85x الأول عشان تلقط النطق والإيقاع، وبعدها 1.0x، وبعدها اضغط <b>جرّب بدون نص</b> واتكلم من دماغك!</div>
          </div>
        </div>

        <div class="speed-toggle-bar">
          <button class="speed-btn ${hrState.modelSpeed === "slow" ? "active" : ""}" data-mspeed="slow">🐢 0.85x Slow (سماع النطق والتراكيب)</button>
          <button class="speed-btn ${hrState.modelSpeed === "nat" ? "active" : ""}" data-mspeed="nat">⚡ 1.0x Natural B2 (سرعة الإنترفيو الحقيقي)</button>
        </div>

        <audio class="native-audio" controls preload="none" src="${esc(modelSrc)}" style="width:100%; margin:8px 0 12px;"></audio>

        <div class="hr-model-text">${highlightPhrases(q.modelText, q.modelHighlights)}</div>

        <div class="btn-row" style="margin-top:14px;">
          <button class="btn btn-gold" id="btn-launch-blind-bottom" style="width:100%;">🎯 خلاص فهمتها؟ جرّب تجاوب السؤال ده بدون نص دلوقتي! →</button>
        </div>
      </div>
    `;
  }

  function wireStudyAuditEvents(bodyEl, q, showToast, root, helpers) {
    bodyEl.querySelectorAll("[data-playfix]").forEach((b) => {
      b.addEventListener("click", () => playClip(b.dataset.playfix, showToast));
    });
    bodyEl.querySelectorAll("[data-mspeed]").forEach((b) => {
      b.addEventListener("click", () => {
        hrState.modelSpeed = b.dataset.mspeed;
        window.renderHRInterviewLab(root, helpers);
      });
    });
    const launchBtn = bodyEl.querySelector("#btn-launch-blind-bottom");
    if (launchBtn) {
      launchBtn.addEventListener("click", () => {
        stopBlindTimerAndRec();
        hrState.blindMode = true;
        hrState.blindPhase = "idle";
        hrState.blindLeftSec = 10;
        window.renderHRInterviewLab(root, helpers);
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  }

  function renderBlindTryHtml(q, ticks, recUrl, isDrilled) {
    const phaseLabel =
      hrState.blindPhase === "prep" ? "🧠 10s SILENT PREP — رتب الـ 4 نقط في دماغك بس!"
      : hrState.blindPhase === "speak" ? "🎙️ SPEAK NOW! — اتكلم إنجليزي بس (45–60 ثانية)"
      : hrState.blindPhase === "done" ? "✅ الوقت خلص! قيّم نفسك في القائمة تحت واسمع تسجيلك"
      : "جاهز؟ اضغط ابدأ التايمر (10 ثواني صمت ← 60 ثانية كلام)";

    const timerText =
      hrState.blindPhase === "idle" ? "00:10"
      : hrState.blindPhase === "done" ? "00:00"
      : formatSec(hrState.blindLeftSec);

    return `
      <div class="hr-blind-box">
        <div class="eyebrow gold" style="margin-bottom:8px;">🧠 3–4 MENTAL BULLETS ONLY (NO SCRIPT!)</div>
        <div class="hr-bullets-grid">
          ${q.mentalBullets.map((b) => `<div class="hr-bullet-chip">${esc(b)}</div>`).join("")}
        </div>

        <div class="hr-timer-panel ${hrState.blindPhase}">
          <div class="hr-timer-clock" id="hr-blind-clock">${timerText}</div>
          <div class="ar" id="hr-blind-phase-lbl" style="font-size:0.88rem; font-weight:700; color:#fff; margin-top:4px;">${phaseLabel}</div>

          <div class="btn-row keep-inline" style="justify-content:center; margin-top:12px;">
            <button class="btn btn-gold" id="btn-blind-start">⏱️ ابدأ 10ث تحضير ← 60ث كلام</button>
            <button class="btn btn-ghost" id="btn-blind-skip-speak">🎙️ اتكلم فوراً (60ث)</button>
            ${hrState.blindPhase !== "idle" ? `<button class="btn btn-ghost" id="btn-blind-reset">↺ إعادة</button>` : ""}
          </div>

          <div class="hr-self-rec-bar">
            <button class="btn ${hrState.isRecording ? "btn-rose" : "btn-secondary"} btn-sm" id="btn-hr-self-rec">
              ${hrState.isRecording ? "⏹ وقّف التسجيل واسمع صوتك" : "🎙️ سجّل صوتك هنا واسمع نفسك (اختياري)"}
            </button>
            <span class="ar muted" style="font-size:0.76rem;">بيشتغل محلياً في المتصفح عشان تسمع نطقك لـ SKILZ / helps / Do agents use بنفسك!</span>
          </div>

          ${recUrl ? `
            <div class="hr-playback-box">
              <div class="ar" style="font-size:0.8rem; font-weight:800; color:#6ee7b7; margin-bottom:6px;">🎧 تسجيلك الأخير — اسمعه وراجع القائمة تحت:</div>
              <audio controls src="${recUrl}" style="width:100%;"></audio>
            </div>
          ` : ""}
        </div>

        <div style="margin-top:16px;">
          <div class="eyebrow emerald" style="margin-bottom:8px;">✅ SELF-CHECK: DID YOU HIT EVERY "MUST USE" FIX?</div>
          ${q.tryChecklist.map((item, idx) => `
            <label class="checklist-item">
              <input type="checkbox" data-trytick="${idx}" ${ticks.includes(idx) ? "checked" : ""} />
              <div class="ar" style="font-size:0.88rem; color:#f4f4f5; font-weight:700;">${esc(item)}</div>
            </label>
          `).join("")}

          <div class="btn-row space-between keep-inline" style="margin-top:12px;">
            <span class="ar muted" style="font-size:0.82rem;">لو طبّقتهم كلهم علّم عليه جاهز وابعت الفويس في الشات!</span>
            <button class="btn ${isDrilled ? "btn-success" : "btn-gold"}" id="btn-mark-q-drilled">
              ${isDrilled ? "✅ متمرن وجاهز للـ B2!" : "✅ علّم إن السؤال ده اتثبّت"}
            </button>
          </div>
        </div>
      </div>
    `;
  }

  function wireBlindTryEvents(bodyEl, q, root, helpers) {
    const showToast = (helpers && helpers.showToast) || function () {};

    function startPhase(phase, sec) {
      if (hrState.blindTimerId) clearInterval(hrState.blindTimerId);
      hrState.blindPhase = phase;
      hrState.blindLeftSec = sec;
      const clock = bodyEl.querySelector("#hr-blind-clock");
      const lbl = bodyEl.querySelector("#hr-blind-phase-lbl");
      const panel = bodyEl.querySelector(".hr-timer-panel");
      if (panel) panel.className = "hr-timer-panel " + phase;
      if (clock) clock.textContent = formatSec(sec);
      if (lbl) {
        lbl.textContent =
          phase === "prep" ? "🧠 10s SILENT PREP — رتب الـ 4 نقط في دماغك بس!"
          : "🎙️ SPEAK NOW! — اتكلم إنجليزي بس (45–60 ثانية)";
      }

      hrState.blindTimerId = setInterval(() => {
        hrState.blindLeftSec--;
        const cEl = bodyEl.querySelector("#hr-blind-clock");
        if (cEl) cEl.textContent = formatSec(hrState.blindLeftSec);
        if (hrState.blindLeftSec <= 0) {
          clearInterval(hrState.blindTimerId);
          hrState.blindTimerId = null;
          if (hrState.blindPhase === "prep") {
            playShortBeep(920, 0.2);
            showToast("🎙️ ابدأ كلام دلوقتي! (60 ثانية)");
            startPhase("speak", 60);
          } else {
            playShortBeep(640, 0.28);
            hrState.blindPhase = "done";
            if (hrState.mediaRecorder && hrState.isRecording) {
              try { hrState.mediaRecorder.stop(); } catch (_) {}
            }
            window.renderHRInterviewLab(root, helpers);
          }
        }
      }, 1000);
    }

    bodyEl.querySelector("#btn-blind-start").addEventListener("click", () => {
      playShortBeep(720, 0.12);
      startPhase("prep", 10);
    });
    bodyEl.querySelector("#btn-blind-skip-speak").addEventListener("click", () => {
      playShortBeep(920, 0.16);
      startPhase("speak", 60);
    });
    const resetBtn = bodyEl.querySelector("#btn-blind-reset");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        stopBlindTimerAndRec();
        hrState.blindPhase = "idle";
        hrState.blindLeftSec = 10;
        window.renderHRInterviewLab(root, helpers);
      });
    }

    bodyEl.querySelector("#btn-hr-self-rec").addEventListener("click", async () => {
      if (hrState.isRecording && hrState.mediaRecorder) {
        try { hrState.mediaRecorder.stop(); } catch (_) {}
        return;
      }
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof MediaRecorder === "undefined") {
        showToast("المتصفح مش داعم التسجيل الداخلي — سجّل بفويس نوت عادي مع التايمر!");
        return;
      }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        hrState.recChunks = [];
        const mr = new MediaRecorder(stream);
        hrState.mediaRecorder = mr;
        hrState.isRecording = true;
        mr.ondataavailable = (ev) => { if (ev.data && ev.data.size > 0) hrState.recChunks.push(ev.data); };
        mr.onstop = () => {
          hrState.isRecording = false;
          try { stream.getTracks().forEach((t) => t.stop()); } catch (_) {}
          if (hrState.recChunks.length > 0) {
            const blob = new Blob(hrState.recChunks, { type: mr.mimeType || "audio/webm" });
            if (hrState.recBlobUrls[q.id]) {
              try { URL.revokeObjectURL(hrState.recBlobUrls[q.id]); } catch (_) {}
            }
            hrState.recBlobUrls[q.id] = URL.createObjectURL(blob);
          }
          window.renderHRInterviewLab(root, helpers);
        };
        mr.start();
        showToast("🎙️ التسجيل شغّال — اتكلم بصوت واضح!");
        const rBtn = bodyEl.querySelector("#btn-hr-self-rec");
        if (rBtn) {
          rBtn.className = "btn btn-rose btn-sm";
          rBtn.textContent = "⏹ وقّف التسجيل واسمع صوتك";
        }
      } catch (_) {
        hrState.isRecording = false;
        showToast("اسمح بالمايك في المتصفح أو سجّل بفويس نوت مع التايمر.");
      }
    });

    bodyEl.querySelectorAll("[data-trytick]").forEach((cb) => {
      cb.addEventListener("change", () => {
        const idx = Number(cb.dataset.trytick);
        const cur = new Set(hrProgress.tryTicks[q.id] || []);
        if (cb.checked) cur.add(idx);
        else cur.delete(idx);
        hrProgress.tryTicks[q.id] = Array.from(cur);
        if (hrProgress.tryTicks[q.id].length === q.tryChecklist.length && !hrProgress.questionDrilled.includes(q.id)) {
          hrProgress.questionDrilled.push(q.id);
          showToast("🔥 وحش! قفلت كل تعديلات السؤال ده!");
        }
        saveHrProgress();
      });
    });

    bodyEl.querySelector("#btn-mark-q-drilled").addEventListener("click", () => {
      if (hrProgress.questionDrilled.includes(q.id)) {
        hrProgress.questionDrilled = hrProgress.questionDrilled.filter((x) => x !== q.id);
      } else {
        hrProgress.questionDrilled.push(q.id);
        showToast(`✅ Q${q.num} متعلّم إنه اتثبّت وجاهز!`);
      }
      saveHrProgress();
      window.renderHRInterviewLab(root, helpers);
    });
  }

  // ---------------- TAB 2: "YOU MUST USE X INSTEAD OF Y" SNIPER BOARD ----------------
  function renderSniperBoard(bodyEl, data, root, helpers) {
    const showToast = (helpers && helpers.showToast) || function () {};
    const filter = hrState.sniperFilter;
    const filtered = filter === "all" ? data.sniperFixes : data.sniperFixes.filter((x) => x.cat === filter);
    const pct = Math.round((hrProgress.sniperMastered.length / data.sniperFixes.length) * 100);

    bodyEl.innerHTML = `
      <div class="card">
        <div class="btn-row space-between keep-inline" style="margin-bottom:8px;">
          <div>
            <span class="eyebrow gold">⚡ 16 SURGICAL FIXES FROM YOUR REAL RECORDINGS</span>
            <h2 style="margin-top:4px;">You MUST Use THIS Instead of THAT</h2>
          </div>
          <span class="eyebrow emerald">${hrProgress.sniperMastered.length} / ${data.sniperFixes.length} Mastered (${pct}%)</span>
        </div>
        <div class="bar-track" style="margin-bottom:12px;"><div class="bar-fill" style="width:${pct}%;"></div></div>

        <div class="btn-row keep-inline" style="margin-bottom:14px; flex-wrap:wrap;">
          <button class="btn ${filter === "all" ? "btn-gold" : "btn-ghost"} btn-sm" data-sfilt="all">All (${data.sniperFixes.length})</button>
          <button class="btn ${filter === "grammar" ? "btn-gold" : "btn-ghost"} btn-sm" data-sfilt="grammar">🚫 Grammar Traps (${data.sniperFixes.filter((x) => x.cat === "grammar").length})</button>
          <button class="btn ${filter === "pron" ? "btn-gold" : "btn-ghost"} btn-sm" data-sfilt="pron">🗣️ Voice &amp; Pron (${data.sniperFixes.filter((x) => x.cat === "pron").length})</button>
          <button class="btn ${filter === "hr" ? "btn-gold" : "btn-ghost"} btn-sm" data-sfilt="hr">🎯 HR Phrases (${data.sniperFixes.filter((x) => x.cat === "hr").length})</button>
        </div>

        <div class="hr-sniper-grid">
          ${filtered.map((item) => {
            const done = hrProgress.sniperMastered.includes(item.id);
            return `
              <div class="hr-fix-card ${done ? "mastered" : ""}">
                <div class="btn-row space-between keep-inline" style="margin-bottom:8px;">
                  <span class="eyebrow ${item.cat === "pron" ? "gold" : item.cat === "hr" ? "emerald" : "rose"}">${esc(item.fromQ)} • ${item.cat.toUpperCase()}</span>
                  <div class="btn-row keep-inline" style="gap:6px;">
                    <button class="btn btn-gold btn-sm" data-splay="${esc(item.audio)}">🔊 اسمع</button>
                    <button class="btn ${done ? "btn-success" : "btn-ghost"} btn-sm" data-smaster="${item.id}">${done ? "✅ اتثبّتت" : "علّم اتثبّتت"}</button>
                  </div>
                </div>
                <div class="hr-fix-text bad" style="margin-bottom:6px;">❌ ${esc(item.wrong)}</div>
                <div class="hr-fix-text ok" style="margin-bottom:6px;">✅ ${esc(item.mustUse)}</div>
                <div class="ar muted" style="font-size:0.8rem; color:#d4d4d8;">💡 ${esc(item.whyAr)}</div>
              </div>
            `;
          }).join("")}
        </div>
      </div>
    `;

    bodyEl.querySelectorAll("[data-sfilt]").forEach((b) => {
      b.addEventListener("click", () => {
        hrState.sniperFilter = b.dataset.sfilt;
        window.renderHRInterviewLab(root, helpers);
      });
    });
    bodyEl.querySelectorAll("[data-splay]").forEach((b) => {
      b.addEventListener("click", () => playClip(b.dataset.splay, showToast));
    });
    bodyEl.querySelectorAll("[data-smaster]").forEach((b) => {
      b.addEventListener("click", () => {
        const id = b.dataset.smaster;
        if (hrProgress.sniperMastered.includes(id)) {
          hrProgress.sniperMastered = hrProgress.sniperMastered.filter((x) => x !== id);
        } else {
          hrProgress.sniperMastered.push(id);
        }
        saveHrProgress();
        window.renderHRInterviewLab(root, helpers);
      });
    });
  }

  // ---------------- TAB 3: PURE-ENGLISH HR TRAP QUIZ (ZERO ARABIC BEFORE ANSWERING!) ----------------
  function renderTrapQuiz(bodyEl, data, root, helpers) {
    const showToast = (helpers && helpers.showToast) || function () {};
    const allQs = data.quiz;
    const wrongQs = allQs.filter((q) => hrProgress.quizAnswers[q.id] && !hrProgress.quizAnswers[q.id].correct);
    const list = hrState.quizRematch && wrongQs.length > 0 ? wrongQs : allQs;
    const correctCount = allQs.filter((q) => hrProgress.quizAnswers[q.id] && hrProgress.quizAnswers[q.id].correct).length;
    const answeredCount = allQs.filter((q) => hrProgress.quizAnswers[q.id]).length;

    bodyEl.innerHTML = `
      <div class="card">
        <div class="btn-row space-between keep-inline" style="margin-bottom:8px;">
          <div>
            <span class="eyebrow gold">🧪 REAL EXAM MODE • 100% PURE ENGLISH BEFORE ANSWERING</span>
            <h2 style="margin-top:4px;">HR Interview Trap Quiz (${correctCount} / ${allQs.length})</h2>
          </div>
          <div class="btn-row keep-inline" style="gap:6px;">
            ${wrongQs.length > 0 ? `<button class="btn btn-gold btn-sm" id="btn-hr-rematch">${hrState.quizRematch ? "Show All 10" : `🔁 Rematch Missed (${wrongQs.length})`}</button>` : ""}
            ${answeredCount > 0 ? `<button class="btn btn-ghost btn-sm" id="btn-hr-reset-quiz">↺ Reset Quiz</button>` : ""}
          </div>
        </div>
        <p class="ar muted" style="font-size:0.84rem; margin-bottom:14px;">مفيش عربي ولا صوت في الاختيارات — اختار الإنجليزي الصح الأول، وأول ما تدوس هيطلعلك شرح A/B/C/D كامل بالعربي!</p>

        ${list.map((q, idx) => {
          const rec = hrProgress.quizAnswers[q.id];
          const letters = ["A", "B", "C", "D"];
          return `
            <div class="quiz-q-card" style="margin-bottom:14px;">
              <div class="btn-row space-between keep-inline" style="margin-bottom:6px;">
                <span class="eyebrow">${esc(q.tag)} • Q${idx + 1}</span>
                ${rec ? `<span class="eyebrow ${rec.correct ? "emerald" : "rose"}">${rec.correct ? "✓ CORRECT" : "✗ MISSED"}</span>` : ""}
              </div>
              <div style="font-weight:800; font-size:0.95rem; color:#fff; margin-bottom:10px; line-height:1.5;">${esc(q.prompt)}</div>
              <div class="options-grid">
                ${q.options.map((opt, oi) => {
                  let cls = "opt-btn";
                  if (rec) {
                    if (oi === q.ans) cls += " correct";
                    else if (oi === rec.chosen && !rec.correct) cls += " wrong";
                  }
                  return `
                    <button class="${cls}" data-hq="${q.id}" data-oi="${oi}" ${rec ? "disabled" : ""}>
                      <span class="opt-letter">${letters[oi]}</span>
                      <span>${esc(opt)}</span>
                    </button>
                  `;
                }).join("")}
              </div>
              ${rec ? `
                <div class="xray-box" style="margin-top:10px;">
                  <div class="ar" style="font-weight:800; color:${rec.correct ? "#6ee7b7" : "#fda4af"}; margin-bottom:6px;">
                    ${rec.correct ? "✅ برافو! إجابة B2 سليمة 100%!" : "❌ وقعّك الفخ — بص على X-Ray لكل اختيار:"}
                  </div>
                  ${q.optionExplainsAr.map((ex, ei) => `
                    <div class="ar" style="font-size:0.82rem; margin-top:4px; color:${ei === q.ans ? "#6ee7b7" : "#d4d4d8"};">
                      <b>${letters[ei]}:</b> ${esc(ex)}
                    </div>
                  `).join("")}
                </div>
              ` : ""}
            </div>
          `;
        }).join("")}
      </div>
    `;

    bodyEl.querySelectorAll("[data-hq]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qid = btn.dataset.hq;
        const oi = Number(btn.dataset.oi);
        const q = allQs.find((x) => x.id === qid);
        if (!q) return;
        const prev = hrProgress.quizAnswers[qid];
        hrProgress.quizAnswers[qid] = {
          chosen: oi,
          firstChosen: prev ? prev.firstChosen : oi,
          correct: oi === q.ans,
        };
        saveHrProgress();
        window.renderHRInterviewLab(root, helpers);
      });
    });

    const rematchBtn = bodyEl.querySelector("#btn-hr-rematch");
    if (rematchBtn) {
      rematchBtn.addEventListener("click", () => {
        if (!hrState.quizRematch) {
          wrongQs.forEach((q) => { delete hrProgress.quizAnswers[q.id]; });
          hrState.quizRematch = true;
          saveHrProgress();
        } else {
          hrState.quizRematch = false;
        }
        window.renderHRInterviewLab(root, helpers);
      });
    }

    const resetBtn = bodyEl.querySelector("#btn-hr-reset-quiz");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        hrProgress.quizAnswers = {};
        hrState.quizRematch = false;
        saveHrProgress();
        showToast("↺ Quiz reset — جرّب تجيب 10/10!");
        window.renderHRInterviewLab(root, helpers);
      });
    }
  }
})();
