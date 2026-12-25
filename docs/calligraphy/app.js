(function () {
  if (window.PlatformUI) {
    PlatformUI.initHeader("calligraphy", "../");
    PlatformUI.initFooter("../");
  }

  const LETTERS = window.CALLIGRAPHY_LETTERS || [];
  const SENTENCES = window.CALLIGRAPHY_SENTENCES || [];
  const POSITIONS = [
    { key: "isolated", label: "منفصل" },
    { key: "initial", label: "أول الكلمة" },
    { key: "medial", label: "وسط الكلمة" },
    { key: "final", label: "آخر الكلمة" }
  ];
  const STORAGE_KEY = "khatarbi_calligraphy_progress_v1";

  const params = new URLSearchParams(window.location.search);
  const initialScript = params.get("script") === "ruqah" ? "ruqah" : "naskh";
  const initialPos = POSITIONS.some((p) => p.key === params.get("pos")) ? params.get("pos") : "isolated";
  const initialLetterIdx = Math.max(
    0,
    LETTERS.findIndex((l) => l.char === params.get("letter"))
  );

  const state = {
    script: initialScript,
    mode: "letter", // letter | word | custom
    letterIndex: initialLetterIdx >= 0 ? initialLetterIdx : 0,
    position: initialPos,
    customText: "العِلمُ نُورٌ",
    tool: "chisel", // chisel | round | highlighter | eraser
    color: "#172320",
    size: 13,
    guideOpacity: 0.22,
    lineStyle: "calligraphy",
    showGuide: true,
    progress: loadProgress()
  };

  const history = { stack: [], index: -1, max: 30 };

  const el = {
    letterGrid: document.getElementById("letterGrid"),
    positionsStrip: document.getElementById("positionsStrip"),
    customBar: document.getElementById("customBar"),
    customTextInput: document.getElementById("customTextInput"),
    applyCustomBtn: document.getElementById("applyCustomBtn"),
    sentenceChips: document.getElementById("sentenceChips"),
    currentTitle: document.getElementById("currentTitle"),
    currentScriptBadge: document.getElementById("currentScriptBadge"),
    currentRuleBadge: document.getElementById("currentRuleBadge"),
    sidebarScriptBadge: document.getElementById("sidebarScriptBadge"),
    progressLabel: document.getElementById("progressLabel"),
    progressCount: document.getElementById("progressCount"),
    progressFill: document.getElementById("progressFill"),
    toggleGuideBtn: document.getElementById("toggleGuideBtn"),
    markDoneBtn: document.getElementById("markDoneBtn"),
    sizeRange: document.getElementById("sizeRange"),
    opacityRange: document.getElementById("opacityRange"),
    lineStyleSelect: document.getElementById("lineStyleSelect"),
    lineLabels: document.getElementById("lineLabels"),
    canvasStage: document.getElementById("canvasStage"),
    guideCanvas: document.getElementById("guideCanvas"),
    drawCanvas: document.getElementById("drawCanvas"),
    undoBtn: document.getElementById("undoBtn"),
    redoBtn: document.getElementById("redoBtn"),
    clearBtn: document.getElementById("clearBtn"),
    evalBtn: document.getElementById("evalBtn"),
    savePngBtn: document.getElementById("savePngBtn"),
    printBtn: document.getElementById("printBtn"),
    feedbackBox: document.getElementById("feedbackBox"),
    scoreValue: document.getElementById("scoreValue"),
    feedbackTitle: document.getElementById("feedbackTitle"),
    feedbackDetail: document.getElementById("feedbackDetail"),
    compareGrid: document.getElementById("compareGrid"),
    compareLetterLabel: document.getElementById("compareLetterLabel"),
    seriesGrid: document.getElementById("seriesGrid"),
    printSheet: document.getElementById("printSheet")
  };

  const gCtx = el.guideCanvas.getContext("2d");
  const dCtx = el.drawCanvas.getContext("2d");

  let stageWidth = 800;
  let stageHeight = 360;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let drawing = false;
  let lastPoint = null;
  let hasInk = false;

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          naskh: Array.isArray(parsed.naskh) ? parsed.naskh : [],
          ruqah: Array.isArray(parsed.ruqah) ? parsed.ruqah : []
        };
      }
    } catch {}
    return { naskh: [], ruqah: [] };
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.progress));
    } catch {}
  }

  function currentLetter() {
    return LETTERS[state.letterIndex] || LETTERS[0];
  }

  function scriptFontFamily(script = state.script) {
    return script === "ruqah"
      ? '"Aref Ruqaa", "Amiri", serif'
      : '"Amiri", "Traditional Arabic", serif';
  }

  function scriptFontClass(script = state.script) {
    return script === "ruqah" ? "font-ruqah" : "font-naskh";
  }

  function getGuideText() {
    const letter = currentLetter();
    if (state.mode === "custom") {
      return (state.customText || "العِلمُ نُورٌ").trim();
    }
    if (state.mode === "word") {
      return letter.examples[state.position] || letter.examples.isolated;
    }
    return letter.forms[state.position] || letter.char;
  }

  function getGuideFontSize(text) {
    const len = [...text.replace(/\u200D/g, "")].length;
    if (state.mode === "letter") {
      return Math.min(stageHeight * 0.62, 230);
    }
    if (len <= 4) return Math.min(stageHeight * 0.48, 165);
    if (len <= 9) return Math.min(stageHeight * 0.36, 122);
    if (len <= 16) return Math.min(stageHeight * 0.28, 92);
    return Math.min(stageHeight * 0.22, 70);
  }

  function renderLetterGrid() {
    const doneSet = new Set(state.progress[state.script] || []);
    el.letterGrid.innerHTML = LETTERS.map((item, idx) => {
      const active = idx === state.letterIndex ? "active" : "";
      const nc = item.connectsAfter ? "" : "non-connector";
      const done = doneSet.has(item.char) ? '<span class="star-dot" title="مُتقَن">★</span>' : "";
      return `
        <button type="button" class="letter-btn ${active} ${nc}" data-idx="${idx}" role="option" aria-selected="${idx === state.letterIndex}" title="حرف ${item.name}">
          ${done}
          <span class="glyph ${scriptFontClass()}">${item.char}</span>
        </button>
      `;
    }).join("");

    el.letterGrid.querySelectorAll(".letter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.letterIndex = Number(btn.dataset.idx);
        if (state.mode === "custom") state.mode = "letter";
        syncUI(true);
      });
    });

    const count = doneSet.size;
    el.progressLabel.textContent = state.script === "naskh" ? "تقدّمك في خط النسخ" : "تقدّمك في خط الرقعة";
    el.progressCount.textContent = `${count} / ${LETTERS.length}`;
    el.progressFill.style.width = `${Math.round((count / LETTERS.length) * 100)}%`;
    el.sidebarScriptBadge.textContent = state.script === "naskh" ? "نسخ" : "رقعة";
  }

  function renderPositions() {
    const letter = currentLetter();
    const hidden = state.mode === "custom";
    el.positionsStrip.hidden = hidden;
    if (hidden) return;

    el.positionsStrip.innerHTML = POSITIONS.map((p) => {
      const active = p.key === state.position ? "active" : "";
      return `
        <button type="button" class="pos-card ${active}" data-pos="${p.key}">
          <div class="pos-label">${p.label}</div>
          <div class="pos-glyph ${scriptFontClass()}">${letter.forms[p.key]}</div>
          <div class="pos-word ${scriptFontClass()}">${letter.examples[p.key]}</div>
        </button>
      `;
    }).join("");

    el.positionsStrip.querySelectorAll(".pos-card").forEach((card) => {
      card.addEventListener("click", () => {
        state.position = card.dataset.pos;
        syncUI(true);
      });
    });
  }

  function renderComparison() {
    const letter = currentLetter();
    el.compareLetterLabel.textContent = `حرف ${letter.name}`;
    const nDesc = letter.descendsNaskh ? "ينزل عن السطر (في المفرد/النهاية)" : "يستقر على السطر";
    const rDesc = letter.descendsRuqah ? "يهبط جزئيًا تحت السطر" : "يستقر فوق السطر";

    const buildCard = (title, script, desc, tip) => `
      <div class="compare-box">
        <h4>
          <span>${title}</span>
          <span class="badge ${script === "naskh" ? "" : "badge-gold"}">${desc}</span>
        </h4>
        <div class="compare-glyphs">
          ${POSITIONS.map(
            (p) => `
              <div class="cg-item">
                <span class="${scriptFontClass(script)}">${letter.forms[p.key]}</span>
                <small>${p.label}</small>
              </div>
            `
          ).join("")}
        </div>
        <p class="compare-tip">${tip}</p>
      </div>
    `;

    el.compareGrid.innerHTML =
      buildCard("خط النسخ", "naskh", nDesc, letter.naskhTip) +
      buildCard("خط الرقعة", "ruqah", rDesc, letter.ruqahTip);
  }

  function renderHeaderMeta() {
    const letter = currentLetter();
    const posLabel = POSITIONS.find((p) => p.key === state.position)?.label || "";
    if (state.mode === "custom") {
      el.currentTitle.textContent = `تدريب حر: «${getGuideText()}»`;
      el.currentRuleBadge.textContent = "نص مخصص";
    } else if (state.mode === "word") {
      el.currentTitle.textContent = `كلمة «${letter.examples[state.position]}» — حرف ${letter.name} (${posLabel})`;
      el.currentRuleBadge.textContent = letter.connectsAfter
        ? (state.position === "final" ? "نهاية الكلمة" : "يتصل بما بعده")
        : "حرف رافس";
    } else {
      el.currentTitle.textContent = `حرف ${letter.name} — ${posLabel}`;
      if (!letter.connectsAfter) {
        el.currentRuleBadge.textContent = "حرف رافس (لا يتصل بعده)";
      } else if (state.position === "isolated") {
        el.currentRuleBadge.textContent = "حرف متصل (منفصل هنا)";
      } else if (state.position === "final") {
        el.currentRuleBadge.textContent = "متصل بما قبله فقط (آخر الكلمة)";
      } else {
        el.currentRuleBadge.textContent = "يتصل بما بعده";
      }
    }

    el.currentScriptBadge.textContent = state.script === "naskh" ? "خط النسخ" : "خط الرقعة";
    const isDone = (state.progress[state.script] || []).includes(letter.char);
    el.markDoneBtn.textContent = isDone ? "★ مُتقَن (إلغاء)" : "☆ أتممت التدريب";
    el.markDoneBtn.classList.toggle("btn-accent", isDone);
    el.markDoneBtn.classList.toggle("btn-outline", !isDone);
    el.toggleGuideBtn.textContent = state.showGuide ? "إخفاء النموذج (اختبار ذاتي)" : "إظهار النموذج الإرشادي";
  }

  function resizeCanvases(preserveDrawing = true) {
    let snapshot = null;
    if (preserveDrawing && hasInk && el.drawCanvas.width > 0 && el.drawCanvas.height > 0) {
      snapshot = el.drawCanvas.toDataURL();
    }

    const rect = el.canvasStage.getBoundingClientRect();
    stageWidth = Math.max(280, Math.round(rect.width));
    stageHeight = Math.max(240, Math.round(rect.height));
    dpr = Math.min(window.devicePixelRatio || 1, 2);

    [el.guideCanvas, el.drawCanvas].forEach((c) => {
      c.width = Math.round(stageWidth * dpr);
      c.height = Math.round(stageHeight * dpr);
      c.style.width = `${stageWidth}px`;
      c.style.height = `${stageHeight}px`;
    });

    gCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    dCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    drawGuideLayer();

    if (snapshot) {
      const img = new Image();
      img.onload = () => {
        dCtx.clearRect(0, 0, stageWidth, stageHeight);
        dCtx.drawImage(img, 0, 0, stageWidth, stageHeight);
      };
      img.src = snapshot;
    } else {
      resetHistory();
    }
  }

  function drawGuideLayer() {
    gCtx.clearRect(0, 0, stageWidth, stageHeight);

    // Subtle warm calligraphy paper backdrop
    gCtx.fillStyle = "#fffdf8";
    gCtx.fillRect(0, 0, stageWidth, stageHeight);

    const w = stageWidth;
    const h = stageHeight;
    const baselineY = Math.round(h * 0.64);
    const ascY = Math.round(h * 0.2);
    const descY = Math.round(h * 0.84);

    el.lineLabels.style.display = state.lineStyle === "calligraphy" ? "block" : "none";

    if (state.lineStyle === "calligraphy") {
      // Soft mid band
      gCtx.fillStyle = "rgba(20, 92, 76, 0.03)";
      gCtx.fillRect(0, Math.round(h * 0.43), w, baselineY - Math.round(h * 0.43));

      // Ascender & Descender dashed lines
      gCtx.save();
      gCtx.setLineDash([7, 6]);
      gCtx.lineWidth = 1;
      gCtx.strokeStyle = "rgba(20, 92, 76, 0.25)";
      gCtx.beginPath();
      gCtx.moveTo(0, ascY);
      gCtx.lineTo(w, ascY);
      gCtx.moveTo(0, descY);
      gCtx.lineTo(w, descY);
      gCtx.stroke();

      // Main baseline solid
      gCtx.setLineDash([]);
      gCtx.lineWidth = 1.8;
      gCtx.strokeStyle = "rgba(179, 128, 42, 0.62)";
      gCtx.beginPath();
      gCtx.moveTo(0, baselineY);
      gCtx.lineTo(w, baselineY);
      gCtx.stroke();

      // Center vertical guide
      gCtx.setLineDash([4, 6]);
      gCtx.lineWidth = 1;
      gCtx.strokeStyle = "rgba(20, 92, 76, 0.12)";
      gCtx.beginPath();
      gCtx.moveTo(w / 2, 0);
      gCtx.lineTo(w / 2, h);
      gCtx.stroke();
      gCtx.restore();
    } else if (state.lineStyle === "ruled") {
      gCtx.save();
      gCtx.strokeStyle = "rgba(20, 92, 76, 0.18)";
      gCtx.lineWidth = 1;
      for (let y = 36; y < h; y += 40) {
        gCtx.beginPath();
        gCtx.moveTo(0, y);
        gCtx.lineTo(w, y);
        gCtx.stroke();
      }
      gCtx.restore();
    } else if (state.lineStyle === "dots") {
      gCtx.fillStyle = "rgba(20, 92, 76, 0.18)";
      for (let x = 24; x < w; x += 28) {
        for (let y = 24; y < h; y += 28) {
          gCtx.beginPath();
          gCtx.arc(x, y, 1.3, 0, Math.PI * 2);
          gCtx.fill();
        }
      }
    }

    if (!state.showGuide) return;

    const text = getGuideText();
    const fontSize = getGuideFontSize(text);

    gCtx.save();
    gCtx.direction = "rtl";
    gCtx.textAlign = "center";
    gCtx.textBaseline = "alphabetic";
    gCtx.font = `400 ${fontSize}px ${scriptFontFamily()}`;
    gCtx.fillStyle = `rgba(20, 92, 76, ${state.guideOpacity})`;
    const yOffset = state.script === "ruqah" ? baselineY - fontSize * 0.04 : baselineY;
    gCtx.fillText(text, w / 2, yOffset);
    gCtx.restore();
  }

  function pushHistory() {
    const dataUrl = el.drawCanvas.toDataURL();
    if (history.index < history.stack.length - 1) {
      history.stack = history.stack.slice(0, history.index + 1);
    }
    history.stack.push(dataUrl);
    if (history.stack.length > history.max) {
      history.stack.shift();
    } else {
      history.index++;
    }
    updateUndoRedo();
  }

  function resetHistory() {
    history.stack = [el.drawCanvas.toDataURL()];
    history.index = 0;
    hasInk = false;
    updateUndoRedo();
  }

  function restoreHistory(idx) {
    if (idx < 0 || idx >= history.stack.length) return;
    history.index = idx;
    const img = new Image();
    img.onload = () => {
      dCtx.clearRect(0, 0, stageWidth, stageHeight);
      dCtx.drawImage(img, 0, 0, stageWidth, stageHeight);
      hasInk = idx > 0;
    };
    img.src = history.stack[idx];
    updateUndoRedo();
  }

  function updateUndoRedo() {
    el.undoBtn.disabled = history.index <= 0;
    el.redoBtn.disabled = history.index >= history.stack.length - 1;
  }

  function clearBoard(hideFeedback = true) {
    dCtx.clearRect(0, 0, stageWidth, stageHeight);
    hasInk = false;
    pushHistory();
    if (hideFeedback) el.feedbackBox.hidden = true;
  }

  function getPointerPos(evt) {
    const rect = el.drawCanvas.getBoundingClientRect();
    return {
      x: evt.clientX - rect.left,
      y: evt.clientY - rect.top,
      pressure: evt.pressure && evt.pressure > 0 ? evt.pressure : 0.65
    };
  }

  function drawChiselStamp(x, y, size, color) {
    // 50° angled Arabic Qalam (reed pen) nib
    const angle = (-50 * Math.PI) / 180;
    const nibLen = size * 1.45;
    const nibThick = Math.max(2, size * 0.24);
    dCtx.save();
    dCtx.translate(x, y);
    dCtx.rotate(angle);
    dCtx.fillStyle = color;
    dCtx.fillRect(-nibLen / 2, -nibThick / 2, nibLen, nibThick);
    dCtx.restore();
  }

  function drawSegment(from, to) {
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    const dist = Math.hypot(dx, dy);
    const pressureScale = 0.68 + to.pressure * 0.55;

    dCtx.save();
    if (state.tool === "eraser") {
      dCtx.globalCompositeOperation = "destination-out";
      dCtx.strokeStyle = "rgba(0,0,0,1)";
      dCtx.lineWidth = state.size * 2.2;
      dCtx.lineCap = "round";
      dCtx.lineJoin = "round";
      dCtx.beginPath();
      dCtx.moveTo(from.x, from.y);
      dCtx.lineTo(to.x, to.y);
      dCtx.stroke();
    } else if (state.tool === "chisel") {
      dCtx.globalCompositeOperation = "source-over";
      const steps = Math.max(1, Math.ceil(dist / 1.4));
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const x = from.x + dx * t;
        const y = from.y + dy * t;
        drawChiselStamp(x, y, state.size * pressureScale, state.color);
      }
    } else if (state.tool === "highlighter") {
      dCtx.globalCompositeOperation = "source-over";
      dCtx.globalAlpha = 0.26;
      dCtx.strokeStyle = state.color;
      dCtx.lineWidth = state.size * 1.9;
      dCtx.lineCap = "round";
      dCtx.lineJoin = "round";
      dCtx.beginPath();
      dCtx.moveTo(from.x, from.y);
      dCtx.lineTo(to.x, to.y);
      dCtx.stroke();
    } else {
      dCtx.globalCompositeOperation = "source-over";
      dCtx.strokeStyle = state.color;
      dCtx.lineWidth = Math.max(2, state.size * 0.72 * pressureScale);
      dCtx.lineCap = "round";
      dCtx.lineJoin = "round";
      dCtx.beginPath();
      dCtx.moveTo(from.x, from.y);
      dCtx.lineTo(to.x, to.y);
      dCtx.stroke();
    }
    dCtx.restore();
  }

  el.drawCanvas.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    el.drawCanvas.setPointerCapture(e.pointerId);
    drawing = true;
    const pt = getPointerPos(e);
    lastPoint = pt;
    drawSegment(pt, { x: pt.x + 0.1, y: pt.y + 0.1, pressure: pt.pressure });
    if (state.tool !== "eraser") hasInk = true;
  });

  el.drawCanvas.addEventListener("pointermove", (e) => {
    if (!drawing || !lastPoint) return;
    e.preventDefault();
    const pt = getPointerPos(e);
    drawSegment(lastPoint, pt);
    lastPoint = pt;
  });

  function stopDrawing() {
    if (!drawing) return;
    drawing = false;
    lastPoint = null;
    pushHistory();
  }

  el.drawCanvas.addEventListener("pointerup", stopDrawing);
  el.drawCanvas.addEventListener("pointercancel", stopDrawing);

  // Approximate visual alignment evaluator
  function evaluateTracing() {
    if (!hasInk) {
      if (window.PlatformUI) PlatformUI.toast("اكتب الحرف أو الكلمة أولًا على اللوح ثم اضغط «قيّم تتبعي».");
      return;
    }

    const w = 220;
    const h = Math.round((stageHeight / stageWidth) * w);

    const gOff = document.createElement("canvas");
    gOff.width = w;
    gOff.height = h;
    const gc = gOff.getContext("2d");
    const text = getGuideText();
    const fontSize = getGuideFontSize(text) * (w / stageWidth);
    const baselineY = h * 0.64;
    gc.direction = "rtl";
    gc.textAlign = "center";
    gc.textBaseline = "alphabetic";
    gc.font = `400 ${fontSize}px ${scriptFontFamily()}`;
    gc.fillStyle = "#000";
    // Draw thickened guide mask for fair tracing tolerance
    gc.lineWidth = Math.max(8, state.size * 0.75 * (w / stageWidth) + 5);
    gc.strokeStyle = "#000";
    const yOffset = state.script === "ruqah" ? baselineY - fontSize * 0.04 : baselineY;
    gc.strokeText(text, w / 2, yOffset);
    gc.fillText(text, w / 2, yOffset);

    const uOff = document.createElement("canvas");
    uOff.width = w;
    uOff.height = h;
    const uc = uOff.getContext("2d");
    uc.drawImage(el.drawCanvas, 0, 0, w, h);

    const gd = gc.getImageData(0, 0, w, h).data;
    const ud = uc.getImageData(0, 0, w, h).data;

    let guidePixels = 0;
    let userPixels = 0;
    let insideHits = 0;

    for (let i = 3; i < gd.length; i += 4) {
      const gOn = gd[i] > 50;
      const uOn = ud[i] > 40;
      if (gOn) guidePixels++;
      if (uOn) userPixels++;
      if (gOn && uOn) insideHits++;
    }

    if (guidePixels === 0 || userPixels === 0) {
      if (window.PlatformUI) PlatformUI.toast("حاول الكتابة بخط أوضح فوق المساحة المخصصة.");
      return;
    }

    const precision = insideHits / userPixels;
    const coverage = Math.min(1, insideHits / (guidePixels * 0.58));
    const score = Math.round(Math.min(100, (precision * 0.58 + coverage * 0.42) * 100));

    el.feedbackBox.hidden = false;
    el.feedbackBox.classList.remove("great", "good");
    el.scoreValue.textContent = `${score}%`;

    if (score >= 76) {
      el.feedbackBox.classList.add("great");
      el.feedbackTitle.textContent = "رائع جدًا! تتبّع متقن وتوازن جميل على السطر 🌟";
      el.feedbackDetail.textContent = `دقة البقاء على المسار: ${Math.round(precision * 100)}% • تغطية النموذج: ${Math.round(coverage * 100)}%. جرّب الآن إخفاء النموذج وكتابة الحرف من الذاكرة!`;
    } else if (score >= 52) {
      el.feedbackBox.classList.add("good");
      el.feedbackTitle.textContent = "بداية جميلة! استمر في التدرّب وستتحسن أكثر";
      el.feedbackDetail.textContent = `دقة المسار: ${Math.round(precision * 100)}% • تغطية النموذج: ${Math.round(coverage * 100)}%. راقب استقرار الحرف مع السطر الأساسي وميل القصبة.`;
    } else {
      el.feedbackTitle.textContent = "محاولة موفقة كبداية — جرّب التتبّع ببطء فوق النموذج";
      el.feedbackDetail.textContent = "ارفع شفافية النموذج قليلًا، واستخدم القصبة المائلة، وتأكد من بداية الحرف ونهايته فوق خط الأساس.";
    }
  }

  function exportPng() {
    const out = document.createElement("canvas");
    out.width = el.guideCanvas.width;
    out.height = el.guideCanvas.height;
    const ctx = out.getContext("2d");
    ctx.drawImage(el.guideCanvas, 0, 0);
    ctx.drawImage(el.drawCanvas, 0, 0);

    const link = document.createElement("a");
    const letter = currentLetter();
    link.download = `khat-${state.script}-${letter.char}-${state.position}.png`;
    link.href = out.toDataURL("image/png");
    link.click();
    if (window.PlatformUI) PlatformUI.toast("تم حفظ صورة تدريبك بنجاح!");
  }

  function printWorksheet() {
    const letter = currentLetter();
    const scriptName = state.script === "naskh" ? "خط النسخ" : "خط الرقعة";
    const fc = scriptFontClass();
    const sample = getGuideText();
    const rowItems = Array.from({ length: 5 }, (_, i) => {
      const alpha = (0.35 - i * 0.06).toFixed(2);
      return `<span class="sheet-trace ${fc}" style="color:rgba(0,0,0,${Math.max(0.08, Number(alpha))});">${sample}</span>`;
    }).join("");

    el.printSheet.innerHTML = `
      <div class="sheet-header">
        <div>
          <h2 style="margin:0;color:#145c4c;">ورقة تدريب ${scriptName} — حرف ${letter.name}</h2>
          <p style="margin:4px 0 0;font-size:13px;color:#555;">الاسم: ............................. &nbsp;&nbsp; الصف: ................ &nbsp;&nbsp; التاريخ: .... / .... / 202</p>
        </div>
        <div style="font-size:12px;color:#666;">منصة خط عربي ومِداد · khatarbi.pages.dev</div>
      </div>
      <div style="display:flex;justify-content:space-around;margin-bottom:16px;border:1px solid #ccc;border-radius:8px;padding:10px;text-align:center;">
        ${POSITIONS.map(
          (p) => `<div><div style="font-size:11px;color:#555;">${p.label}</div><div class="${fc}" style="font-size:40px;">${letter.forms[p.key]}</div><div class="${fc}" style="font-size:16px;color:#333;">${letter.examples[p.key]}</div></div>`
        ).join("")}
      </div>
      <p style="font-size:12px;color:#444;margin:0 0 12px;"><strong>إرشاد الخطاط:</strong> ${state.script === "naskh" ? letter.naskhTip : letter.ruqahTip}</p>
      <div class="sheet-row">${rowItems}</div>
      <div class="sheet-row">${rowItems}</div>
      <div class="sheet-row"><span class="sheet-trace ${fc}" style="color:rgba(0,0,0,0.22);">${sample}</span></div>
      <div class="sheet-row"></div>
      <div class="sheet-row"></div>
    `;
    window.print();
  }

  function syncUI(clearDrawing = false) {
    document.querySelectorAll("[data-script]").forEach((btn) => {
      const active = btn.dataset.script === state.script;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    document.querySelectorAll("[data-mode]").forEach((btn) => {
      const active = btn.dataset.mode === state.mode;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    el.customBar.hidden = state.mode !== "custom";
    renderLetterGrid();
    renderPositions();
    renderHeaderMeta();
    renderComparison();
    if (clearDrawing) {
      el.feedbackBox.hidden = true;
      dCtx.clearRect(0, 0, stageWidth, stageHeight);
      resetHistory();
    }
    drawGuideLayer();
  }

  // Wire controls
  document.querySelectorAll("[data-script]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.script = btn.dataset.script;
      syncUI(true);
    });
  });

  document.querySelectorAll("[data-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.mode = btn.dataset.mode;
      syncUI(true);
    });
  });

  el.applyCustomBtn.addEventListener("click", () => {
    state.customText = el.customTextInput.value.trim() || "العِلمُ نُورٌ";
    syncUI(true);
  });

  el.customTextInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      state.customText = el.customTextInput.value.trim() || "العِلمُ نُورٌ";
      syncUI(true);
    }
  });

  el.sentenceChips.innerHTML = SENTENCES.map(
    (s) => `<button type="button" class="chip-btn ${scriptFontClass()}" data-sent="${s}">${s}</button>`
  ).join("");
  el.sentenceChips.querySelectorAll(".chip-btn").forEach((chip) => {
    chip.addEventListener("click", () => {
      el.customTextInput.value = chip.dataset.sent;
      state.customText = chip.dataset.sent;
      syncUI(true);
    });
  });

  document.querySelectorAll("[data-tool]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.tool = btn.dataset.tool;
      document.querySelectorAll("[data-tool]").forEach((b) => b.classList.toggle("active", b === btn));
    });
  });

  document.querySelectorAll(".swatch").forEach((sw) => {
    sw.addEventListener("click", () => {
      state.color = sw.dataset.color;
      if (state.tool === "eraser") {
        state.tool = "chisel";
        document.querySelectorAll("[data-tool]").forEach((b) => b.classList.toggle("active", b.dataset.tool === "chisel"));
      }
      document.querySelectorAll(".swatch").forEach((s) => s.classList.toggle("active", s === sw));
    });
  });

  el.sizeRange.addEventListener("input", () => (state.size = Number(el.sizeRange.value)));
  el.opacityRange.addEventListener("input", () => {
    state.guideOpacity = Number(el.opacityRange.value);
    drawGuideLayer();
  });
  el.lineStyleSelect.addEventListener("change", () => {
    state.lineStyle = el.lineStyleSelect.value;
    drawGuideLayer();
  });

  el.toggleGuideBtn.addEventListener("click", () => {
    state.showGuide = !state.showGuide;
    renderHeaderMeta();
    drawGuideLayer();
  });

  el.markDoneBtn.addEventListener("click", () => {
    const ch = currentLetter().char;
    const arr = state.progress[state.script] || [];
    const idx = arr.indexOf(ch);
    if (idx >= 0) {
      arr.splice(idx, 1);
      if (window.PlatformUI) PlatformUI.toast("تمت إزالة العلامة من الحرف.");
    } else {
      arr.push(ch);
      if (window.PlatformUI) PlatformUI.toast(`ممتاز! أُضيف حرف ${currentLetter().name} إلى الحروف المُتقَنة ★`);
    }
    state.progress[state.script] = arr;
    saveProgress();
    renderLetterGrid();
    renderHeaderMeta();
  });

  el.undoBtn.addEventListener("click", () => restoreHistory(history.index - 1));
  el.redoBtn.addEventListener("click", () => restoreHistory(history.index + 1));
  el.clearBtn.addEventListener("click", () => clearBoard(true));
  el.evalBtn.addEventListener("click", evaluateTracing);
  el.savePngBtn.addEventListener("click", exportPng);
  el.printBtn.addEventListener("click", printWorksheet);

  // Load calligraphy series roadmap from JSON
  fetch("../data/calligraphy-series.json")
    .then((r) => (r.ok ? r.json() : null))
    .then((data) => {
      if (!data || !Array.isArray(data.modules)) return;
      el.seriesGrid.innerHTML = data.modules
        .map(
          (m) => `
            <article class="surface series-card">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                <span class="badge">${m.level}</span>
                <span style="font-size:11.5px;font-weight:700;color:var(--ink-soft);">المرحلة ${m.order}</span>
              </div>
              <h3>${m.title}</h3>
              <p>${m.summary}</p>
              <ul>${(m.tips || []).map((t) => `<li>${t}</li>`).join("")}</ul>
              <div class="series-letters">
                ${(m.practiceLetters || [])
                  .map(
                    (ch) =>
                      `<button type="button" class="mini-letter" data-jump-letter="${ch}" data-jump-script="${m.script === "ruqah" ? "ruqah" : "naskh"}" title="تدرّب على حرف ${ch}">${ch}</button>`
                  )
                  .join("")}
              </div>
            </article>
          `
        )
        .join("");

      el.seriesGrid.querySelectorAll("[data-jump-letter]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const idx = LETTERS.findIndex((l) => l.char === btn.dataset.jumpLetter);
          if (idx >= 0) {
            state.letterIndex = idx;
            state.script = btn.dataset.jumpScript;
            state.mode = "letter";
            syncUI(true);
            el.canvasStage.scrollIntoView({ behavior: "smooth", block: "center" });
          }
        });
      });
    })
    .catch(() => {});

  // Wait for fonts so canvas guide renders in Amiri / Aref Ruqaa cleanly
  resizeCanvases(false);
  syncUI(false);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => drawGuideLayer());
  }

  let resizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => resizeCanvases(true), 120);
  });
})();
