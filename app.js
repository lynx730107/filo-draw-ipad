import { BUILTIN_LESSONS } from './lessons.js';
import {
  loadAllData,
  saveCustomLesson,
  deleteCustomLesson,
  saveJournalEntry,
  deleteJournalEntry,
  saveCompletedIds
} from './storage.js';

const SVG_NS = 'http://www.w3.org/2000/svg';

// =========================================================================
// 1. STATO APPLICATIVO
// =========================================================================
const state = {
  activeTab: 'lessons',
  catalogFilter: 'all',
  customLessons: [],
  completedIds: [],
  journalEntries: [],

  // Player state (rAF e timeout loop separati + delta-time per cambio velocità fluido)
  currentLesson: null,
  currentStepIdx: 0,
  isPlaying: true,
  loopEnabled: true,
  showGuides: true,
  showGrid: false,
  speed: 1,
  animFrameId: null,
  loopTimeoutId: null,
  animQueue: [],
  animStrokeIdx: 0,
  strokeElapsedMs: 0,
  lastFrameTime: 0,

  // Wake Lock (mantiene acceso lo schermo dell'iPad mentre si disegna)
  wakeLock: null,
  wakeLockDesired: false,

  // Verify modal state (con pan, zoom, rotazione e 3 modalità overlay)
  verifyStream: null,
  verifyMode: 'upto', // 'upto' | 'guides' | 'full'
  verifyTx: 0,
  verifyTy: 0,
  verifyScale: 1,
  verifyRotate: 0,
  verifyOpacity: 0.55,

  // Journal modal state
  pendingJournalImage: null,

  // Authoring state (con Redo stack per passo e griglia 3x3)
  authorTool: 'freehand',
  authorStrokeType: 'pencil',
  authorShowGrid: false,
  authorLesson: createEmptyAuthorLesson(),
  authorStepIdx: 0,
  authorRedoStacks: [[]],
  isDrawing: false,
  activePointerId: null,
  currentPoints: [],
  dragStart: null
};

function createEmptyAuthorLesson() {
  return {
    id: 'custom-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
    title: 'La mia lezione',
    difficulty: 'Facile',
    description: 'Lezione personalizzata creata con Filo Draw.',
    isCustom: true,
    createdAt: Date.now(),
    steps: [
      {
        title: 'Passo 1: Costruzione',
        instruction: 'Traccia le forme geometriche di base con mano leggera.',
        tip: 'Usa le linee guida blu per impostare le proporzioni.',
        strokes: []
      }
    ]
  };
}

function normalizeDifficulty(diff) {
  if (diff === 'Avanzato') return 'Avanzato';
  if (diff === 'Intermedio') return 'Intermedio';
  return 'Facile';
}

function getDifficultyBadgeClass(diff) {
  if (diff === 'Avanzato') return 'badge-advanced';
  if (diff === 'Intermedio') return 'badge-medium';
  return 'badge-easy';
}

function getAllLessons() {
  return [...BUILTIN_LESSONS, ...state.customLessons];
}

// =========================================================================
// 2. UTILITIES UI (Toast, Confirm Modal, SVG Path Builder)
// =========================================================================
function showToast(msg) {
  const container = document.getElementById('toastContainer');
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  container.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    setTimeout(() => el.remove(), 260);
  }, 2800);
}

let confirmCallback = null;
function showConfirm(title, message, onConfirm, okLabel = 'Elimina') {
  document.getElementById('confirmTitle').textContent = title;
  document.getElementById('confirmMessage').textContent = message;
  document.getElementById('confirmOkBtn').textContent = okLabel;
  confirmCallback = onConfirm;
  document.getElementById('confirmModal').classList.add('open');
}

function closeConfirm() {
  document.getElementById('confirmModal').classList.remove('open');
  confirmCallback = null;
}

function createSvgPath(stroke, mode = 'active') {
  const path = document.createElementNS(SVG_NS, 'path');
  path.setAttribute('d', stroke.d);
  path.setAttribute('fill', 'none');
  path.setAttribute('stroke-linecap', 'round');
  path.setAttribute('stroke-linejoin', 'round');

  if (stroke.type === 'guide') {
    path.setAttribute('stroke', '#3B82F6');
    path.setAttribute('stroke-width', mode === 'thumb' ? '1.2' : '1.6');
    path.setAttribute('stroke-dasharray', '6 5');
    path.setAttribute('opacity', mode === 'past' ? '0.32' : (mode === 'thumb' ? '0.28' : '0.78'));
    path.dataset.stype = 'guide';
  } else if (stroke.type === 'shading') {
    path.setAttribute('stroke', '#55504A');
    path.setAttribute('stroke-width', mode === 'thumb' ? '1.2' : '1.5');
    path.setAttribute('opacity', mode === 'past' ? '0.35' : '0.58');
    path.dataset.stype = 'shading';
  } else {
    path.setAttribute('stroke', mode === 'past' ? '#4A4640' : '#222222');
    path.setAttribute('stroke-width', mode === 'thumb' ? '2.4' : '2.8');
    path.setAttribute('opacity', mode === 'past' ? '0.52' : '1');
    path.dataset.stype = 'pencil';
  }
  return path;
}

// =========================================================================
// 3. WAKE LOCK (Schermo attivo iPad durante il disegno)
// =========================================================================
async function requestWakeLock() {
  if (!('wakeLock' in navigator)) {
    showToast('Schermo attivo automatico non supportato su questo browser.');
    return false;
  }
  try {
    state.wakeLock = await navigator.wakeLock.request('screen');
    state.wakeLock.addEventListener('release', () => {
      state.wakeLock = null;
      updateWakeLockButton();
    });
    updateWakeLockButton();
    return true;
  } catch {
    state.wakeLock = null;
    updateWakeLockButton();
    return false;
  }
}

async function releaseWakeLock() {
  if (state.wakeLock) {
    try { await state.wakeLock.release(); } catch {}
    state.wakeLock = null;
  }
  updateWakeLockButton();
}

function updateWakeLockButton() {
  const btn = document.getElementById('toggleWakeLockBtn');
  if (!btn) return;
  const active = Boolean(state.wakeLock);
  btn.textContent = active ? 'Schermo attivo: ON' : 'Schermo attivo: OFF';
  btn.classList.toggle('btn-soft', active);
}

// =========================================================================
// 4. NAVIGAZIONE TRA SCHEDE
// =========================================================================
function switchView(viewId, tabName) {
  stopPlayerAnimation();
  if (viewId !== 'view-player' && state.wakeLock) {
    state.wakeLockDesired = false;
    releaseWakeLock();
  }
  document.querySelectorAll('.view').forEach((v) => v.classList.remove('active'));
  document.getElementById(viewId).classList.add('active');

  if (tabName) {
    state.activeTab = tabName;
    document.querySelectorAll('.nav-tab').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === tabName);
    });
  }
}

// =========================================================================
// 5. CATALOGO LEZIONI (Con filtri e gestione Modifica/Elimina custom)
// =========================================================================
function renderCatalog() {
  const grid = document.getElementById('catalogGrid');
  grid.innerHTML = '';

  const diffOrder = { Facile: 0, Intermedio: 1, Avanzato: 2 };
  const lessons = getAllLessons()
    .filter((lesson) => {
      if (state.catalogFilter === 'all') return true;
      if (state.catalogFilter === 'custom') return Boolean(lesson.isCustom);
      return normalizeDifficulty(lesson.difficulty) === state.catalogFilter;
    })
    .sort((a, b) => diffOrder[normalizeDifficulty(a.difficulty)] - diffOrder[normalizeDifficulty(b.difficulty)]);

  if (lessons.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'empty-state';
    empty.style.gridColumn = '1 / -1';
    const h3 = document.createElement('h3');
    h3.textContent = 'Nessuna lezione in questa categoria';
    const p = document.createElement('p');
    p.textContent = state.catalogFilter === 'custom'
      ? 'Crea una nuova lezione nella scheda "Crea" oppure importa un file JSON.'
      : 'Prova a cambiare filtro per visualizzare tutte le lezioni.';
    empty.append(h3, p);
    grid.appendChild(empty);
    return;
  }

  lessons.forEach((lesson) => {
    const isDone = state.completedIds.includes(lesson.id);
    const card = document.createElement('article');
    card.className = 'lesson-card';

    const mainArea = document.createElement('div');
    mainArea.className = 'lesson-card-main';
    mainArea.tabIndex = 0;
    mainArea.setAttribute('role', 'button');
    mainArea.setAttribute('aria-label', `Apri lezione ${lesson.title}`);

    const thumbWrap = document.createElement('div');
    thumbWrap.className = 'lesson-thumb';
    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('viewBox', '0 0 400 400');

    lesson.steps.forEach((step) => {
      step.strokes.forEach((st) => {
        if (st.type !== 'guide') {
          svg.appendChild(createSvgPath(st, 'thumb'));
        }
      });
    });
    thumbWrap.appendChild(svg);

    if (isDone) {
      const pill = document.createElement('span');
      pill.className = 'badge badge-done done-pill';
      pill.textContent = '✓ Completata';
      thumbWrap.appendChild(pill);
    }

    const body = document.createElement('div');
    body.className = 'lesson-body';

    const meta = document.createElement('div');
    meta.className = 'lesson-meta';

    const badges = document.createElement('div');
    badges.className = 'lesson-badges';

    const diff = normalizeDifficulty(lesson.difficulty);
    const diffBadge = document.createElement('span');
    diffBadge.className = 'badge ' + getDifficultyBadgeClass(diff);
    diffBadge.textContent = diff;
    badges.appendChild(diffBadge);

    if (lesson.isCustom) {
      const customBadge = document.createElement('span');
      customBadge.className = 'badge badge-custom';
      customBadge.textContent = 'Tua';
      badges.appendChild(customBadge);
    }

    const countSpan = document.createElement('span');
    countSpan.className = 'lesson-steps-count';
    countSpan.textContent = `${lesson.steps.length} ${lesson.steps.length === 1 ? 'passo' : 'passi'}`;

    meta.append(badges, countSpan);

    const titleEl = document.createElement('h3');
    titleEl.className = 'lesson-title';
    titleEl.textContent = lesson.title;

    const descEl = document.createElement('p');
    descEl.className = 'lesson-desc';
    descEl.textContent = lesson.description || '';

    body.append(meta, titleEl, descEl);
    mainArea.append(thumbWrap, body);

    const open = () => openLessonInPlayer(lesson.id);
    mainArea.addEventListener('click', open);
    mainArea.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open();
      }
    });

    card.appendChild(mainArea);

    // Azioni Modifica / Elimina per le lezioni personalizzate
    if (lesson.isCustom) {
      const actions = document.createElement('div');
      actions.className = 'lesson-custom-actions';

      const editBtn = document.createElement('button');
      editBtn.type = 'button';
      editBtn.className = 'btn btn-sm';
      editBtn.textContent = 'Modifica';
      editBtn.addEventListener('click', () => {
        state.authorLesson = JSON.parse(JSON.stringify(lesson));
        state.authorStepIdx = 0;
        state.authorRedoStacks = state.authorLesson.steps.map(() => []);
        renderAuthorUI();
        switchView('view-create', 'create');
        showToast(`Modifica di "${lesson.title}"`);
      });

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'btn btn-sm btn-danger';
      delBtn.textContent = 'Elimina';
      delBtn.addEventListener('click', () => {
        showConfirm(
          'Elimina lezione',
          `Vuoi eliminare definitivamente "${lesson.title}" dal catalogo?`,
          async () => {
            try {
              await deleteCustomLesson(lesson.id);
              state.customLessons = state.customLessons.filter((l) => l.id !== lesson.id);
              if (state.completedIds.includes(lesson.id)) {
                state.completedIds = state.completedIds.filter((id) => id !== lesson.id);
                await saveCompletedIds(state.completedIds);
              }
              renderCatalog();
              showToast('Lezione eliminata.');
            } catch {
              showToast('Errore durante l’eliminazione della lezione.');
            }
          }
        );
      });

      actions.append(editBtn, delBtn);
      card.appendChild(actions);
    }

    grid.appendChild(card);
  });
}

// =========================================================================
// 6. PLAYER PASSO-PASSO & MOTORE DI ANIMAZIONE (Bug-fixed)
// =========================================================================
function openLessonInPlayer(lessonId) {
  const lesson = getAllLessons().find((l) => l.id === lessonId);
  if (!lesson) return;

  state.currentLesson = lesson;
  state.currentStepIdx = 0;
  state.isPlaying = true;

  document.getElementById('playerLessonTitle').textContent = lesson.title;
  const badge = document.getElementById('playerLessonBadge');
  const diff = normalizeDifficulty(lesson.difficulty);
  badge.textContent = diff;
  badge.className = 'badge ' + getDifficultyBadgeClass(diff);

  switchView('view-player', 'lessons');
  updateMarkCompletedButton();
  loadPlayerStep(0);
}

function stopPlayerAnimation() {
  if (state.animFrameId !== null) {
    cancelAnimationFrame(state.animFrameId);
    state.animFrameId = null;
  }
  if (state.loopTimeoutId !== null) {
    clearTimeout(state.loopTimeoutId);
    state.loopTimeoutId = null;
  }
}

function updateMarkCompletedButton() {
  const btn = document.getElementById('markCompletedBtn');
  if (!btn || !state.currentLesson) return;
  const isDone = state.completedIds.includes(state.currentLesson.id);
  btn.textContent = isDone ? 'Completata ✓ (annulla)' : 'Segna come completata ✓';
  btn.classList.toggle('btn-success', !isDone);
}

function loadPlayerStep(stepIdx) {
  stopPlayerAnimation();
  const lesson = state.currentLesson;
  if (!lesson) return;

  state.currentStepIdx = Math.max(0, Math.min(stepIdx, lesson.steps.length - 1));
  const step = lesson.steps[state.currentStepIdx];
  const isLast = state.currentStepIdx === lesson.steps.length - 1;

  document.getElementById('stepCounterText').textContent = `Passo ${state.currentStepIdx + 1} di ${lesson.steps.length}`;
  document.getElementById('stepTitle').textContent = step.title;
  document.getElementById('stepInstruction').textContent = step.instruction;
  document.getElementById('stepTip').textContent =
    step.tip || 'Procedi con calma e controlla le proporzioni rispetto ai tratti precedenti.';

  // Barra segmentata cliccabile
  const segWrap = document.getElementById('progressSegments');
  segWrap.innerHTML = '';
  lesson.steps.forEach((_, idx) => {
    const seg = document.createElement('button');
    seg.type = 'button';
    seg.className =
      'progress-seg' +
      (idx < state.currentStepIdx ? ' done' : '') +
      (idx === state.currentStepIdx ? ' current' : '');
    seg.title = `Vai al passo ${idx + 1}`;
    seg.setAttribute('aria-label', `Vai al passo ${idx + 1}`);
    seg.addEventListener('click', () => loadPlayerStep(idx));
    segWrap.appendChild(seg);
  });

  document.getElementById('prevStepBtn').disabled = state.currentStepIdx === 0;
  document.getElementById('nextStepBtn').textContent = isLast ? 'Ultimo passo' : 'Successivo →';
  document.getElementById('nextStepBtn').disabled = isLast;
  document.getElementById('completionBanner').classList.toggle('visible', isLast);
  updateMarkCompletedButton();

  // Passi precedenti
  const pastLayer = document.getElementById('playerPastLayer');
  pastLayer.innerHTML = '';
  for (let i = 0; i < state.currentStepIdx; i++) {
    lesson.steps[i].strokes.forEach((st) => {
      if (st.type === 'guide' && !state.showGuides) return;
      pastLayer.appendChild(createSvgPath(st, 'past'));
    });
  }

  // Passo attivo
  const activeLayer = document.getElementById('playerActiveLayer');
  activeLayer.innerHTML = '';
  state.animQueue = [];

  step.strokes.forEach((st) => {
    if (st.type === 'guide' && !state.showGuides) return;
    const pathEl = createSvgPath(st, 'active');
    activeLayer.appendChild(pathEl);
    let len = 100;
    try {
      len = Math.max(1, pathEl.getTotalLength());
    } catch {
      len = 100;
    }

    pathEl.dataset.fullLen = len;
    pathEl.dataset.isGuide = st.type === 'guide' ? '1' : '0';
    pathEl.style.strokeDasharray = `${len} ${len}`;
    pathEl.style.strokeDashoffset = `${len}`;

    const baseDuration = Math.max(380, Math.min(1800, len * 4.2));
    state.animQueue.push({ el: pathEl, len, duration: baseDuration });
  });

  state.animStrokeIdx = 0;
  state.strokeElapsedMs = 0;
  state.lastFrameTime = performance.now();
  state.isPlaying = true;
  updatePlayPauseButton();

  if (state.animQueue.length > 0) {
    document.getElementById('pencilCursor').style.display = 'block';
    state.animFrameId = requestAnimationFrame(tickPlayerAnimation);
  } else {
    document.getElementById('pencilCursor').style.display = 'none';
  }
}

function tickPlayerAnimation(now) {
  if (!state.isPlaying) return;

  const dt = Math.min(100, Math.max(0, now - state.lastFrameTime));
  state.lastFrameTime = now;

  const item = state.animQueue[state.animStrokeIdx];
  if (!item) {
    document.getElementById('pencilCursor').style.display = 'none';
    if (state.loopEnabled) {
      state.loopTimeoutId = setTimeout(() => {
        state.loopTimeoutId = null;
        if (state.isPlaying && state.currentLesson) {
          restartCurrentStepAnimation();
        }
      }, 950);
    } else {
      state.isPlaying = false;
      updatePlayPauseButton();
    }
    return;
  }

  // Accumulo delta-time scalato: il cambio velocità a metà tratto non provoca salti
  state.strokeElapsedMs += dt * state.speed;
  const progress = Math.min(1, state.strokeElapsedMs / item.duration);
  const eased = progress < 0.5
    ? 2 * progress * progress
    : 1 - Math.pow(-2 * progress + 2, 2) / 2;

  const drawn = item.len * eased;
  item.el.style.strokeDashoffset = `${item.len - drawn}`;

  try {
    const pt = item.el.getPointAtLength(drawn);
    const cursor = document.getElementById('pencilCursor');
    cursor.setAttribute('transform', `translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)})`);
  } catch {}

  if (progress >= 1) {
    if (item.el.dataset.isGuide === '1') {
      item.el.style.strokeDasharray = '6 5';
      item.el.style.strokeDashoffset = '0';
    } else {
      item.el.style.strokeDasharray = 'none';
      item.el.style.strokeDashoffset = '0';
    }
    state.animStrokeIdx++;
    state.strokeElapsedMs = 0;
  }

  state.animFrameId = requestAnimationFrame(tickPlayerAnimation);
}

function restartCurrentStepAnimation() {
  stopPlayerAnimation();
  state.animQueue.forEach((item) => {
    item.el.style.strokeDasharray = `${item.len} ${item.len}`;
    item.el.style.strokeDashoffset = `${item.len}`;
  });
  state.animStrokeIdx = 0;
  state.strokeElapsedMs = 0;
  state.lastFrameTime = performance.now();
  state.isPlaying = true;
  updatePlayPauseButton();
  if (state.animQueue.length > 0) {
    document.getElementById('pencilCursor').style.display = 'block';
    state.animFrameId = requestAnimationFrame(tickPlayerAnimation);
  }
}

function togglePlayPause() {
  if (!state.currentLesson) return;
  if (state.isPlaying) {
    state.isPlaying = false;
    stopPlayerAnimation();
  } else {
    if (state.animStrokeIdx >= state.animQueue.length) {
      restartCurrentStepAnimation();
      return;
    }
    state.isPlaying = true;
    state.lastFrameTime = performance.now();
    state.animFrameId = requestAnimationFrame(tickPlayerAnimation);
  }
  updatePlayPauseButton();
}

function updatePlayPauseButton() {
  document.getElementById('playPauseBtn').textContent = state.isPlaying ? 'Pausa' : 'Play ▶';
}

// =========================================================================
// 7. VERIFICA PROPORZIONI (Con Pan, Pinch-to-Zoom, Rotazione e 3 modalità)
// =========================================================================
function openVerifyModal() {
  if (!state.currentLesson) return;
  document.getElementById('verifyModal').classList.add('open');
  renderVerifyOverlay();
}

function closeVerifyModal() {
  stopVerifyCamera();
  document.getElementById('verifyModal').classList.remove('open');
}

function stopVerifyCamera() {
  if (state.verifyStream) {
    state.verifyStream.getTracks().forEach((t) => t.stop());
    state.verifyStream = null;
  }
  const video = document.getElementById('verifyVideo');
  video.srcObject = null;
  video.classList.remove('active');
}

async function startVerifyCamera() {
  stopVerifyCamera();
  const video = document.getElementById('verifyVideo');
  const img = document.getElementById('verifyPhotoImg');
  const placeholder = document.getElementById('verifyPlaceholder');

  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    showToast('Fotocamera non supportata qui. Usa "Carica foto".');
    return;
  }

  try {
    const stream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: { ideal: 'environment' } },
      audio: false
    });
    state.verifyStream = stream;
    video.srcObject = stream;
    img.classList.remove('active');
    placeholder.style.display = 'none';
    video.classList.add('active');
  } catch {
    showToast('Accesso fotocamera negato o non disponibile. Puoi caricare una foto.');
  }
}

function resetVerifyTransform() {
  state.verifyTx = 0;
  state.verifyTy = 0;
  state.verifyScale = 1;
  state.verifyRotate = 0;
  document.getElementById('verifyScaleRange').value = '100';
  document.getElementById('verifyRotateRange').value = '0';
  applyVerifyTransform();
}

function applyVerifyTransform() {
  const svg = document.getElementById('verifyOverlaySvg');
  document.getElementById('verifyOpacityVal').textContent = `${Math.round(state.verifyOpacity * 100)}%`;
  document.getElementById('verifyScaleVal').textContent = `${Math.round(state.verifyScale * 100)}%`;
  document.getElementById('verifyRotateVal').textContent = `${Math.round(state.verifyRotate)}°`;

  svg.style.opacity = String(state.verifyOpacity);
  svg.style.transform = `translate(${state.verifyTx.toFixed(1)}px, ${state.verifyTy.toFixed(1)}px) scale(${state.verifyScale.toFixed(3)}) rotate(${state.verifyRotate.toFixed(1)}deg)`;
}

function renderVerifyOverlay() {
  const svg = document.getElementById('verifyOverlaySvg');
  svg.innerHTML = '';
  if (!state.currentLesson) return;

  const maxStep = state.verifyMode === 'full'
    ? state.currentLesson.steps.length - 1
    : state.currentStepIdx;

  for (let i = 0; i <= maxStep; i++) {
    state.currentLesson.steps[i].strokes.forEach((st) => {
      if (state.verifyMode === 'guides' && st.type !== 'guide') return;
      const p = createSvgPath(st, 'active');
      if (st.type !== 'guide') {
        p.setAttribute('stroke', '#D95D39');
        p.setAttribute('stroke-width', '2.5');
      } else {
        p.setAttribute('stroke', '#60A5FA');
        p.setAttribute('stroke-width', '2');
      }
      svg.appendChild(p);
    });
  }
  applyVerifyTransform();
}

function setupVerifyGestures() {
  const wrap = document.getElementById('verifyOverlayWrap');
  const pointers = new Map();
  let gestureStart = null;

  const getPairMetrics = () => {
    const pts = [...pointers.values()];
    const dx = pts[1].x - pts[0].x;
    const dy = pts[1].y - pts[0].y;
    return {
      cx: (pts[0].x + pts[1].x) / 2,
      cy: (pts[0].y + pts[1].y) / 2,
      dist: Math.hypot(dx, dy) || 1,
      angle: (Math.atan2(dy, dx) * 180) / Math.PI
    };
  };

  wrap.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    wrap.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (pointers.size === 1) {
      gestureStart = {
        mode: 'pan',
        x: e.clientX,
        y: e.clientY,
        tx: state.verifyTx,
        ty: state.verifyTy
      };
    } else if (pointers.size === 2) {
      const m = getPairMetrics();
      gestureStart = {
        mode: 'pinch',
        ...m,
        tx: state.verifyTx,
        ty: state.verifyTy,
        scale: state.verifyScale,
        rotate: state.verifyRotate
      };
    }
  });

  wrap.addEventListener('pointermove', (e) => {
    if (!pointers.has(e.pointerId) || !gestureStart) return;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (pointers.size === 1 && gestureStart.mode === 'pan') {
      state.verifyTx = gestureStart.tx + (e.clientX - gestureStart.x);
      state.verifyTy = gestureStart.ty + (e.clientY - gestureStart.y);
      applyVerifyTransform();
    } else if (pointers.size === 2 && gestureStart.mode === 'pinch') {
      const m = getPairMetrics();
      state.verifyTx = gestureStart.tx + (m.cx - gestureStart.cx);
      state.verifyTy = gestureStart.ty + (m.cy - gestureStart.cy);
      state.verifyScale = Math.max(0.5, Math.min(1.6, gestureStart.scale * (m.dist / gestureStart.dist)));
      let rot = gestureStart.rotate + (m.angle - gestureStart.angle);
      rot = Math.max(-45, Math.min(45, rot));
      state.verifyRotate = rot;

      document.getElementById('verifyScaleRange').value = String(Math.round(state.verifyScale * 100));
      document.getElementById('verifyRotateRange').value = String(Math.round(state.verifyRotate));
      applyVerifyTransform();
    }
  });

  const endPointer = (e) => {
    pointers.delete(e.pointerId);
    if (pointers.size === 1) {
      const [only] = pointers.values();
      gestureStart = {
        mode: 'pan',
        x: only.x,
        y: only.y,
        tx: state.verifyTx,
        ty: state.verifyTy
      };
    } else if (pointers.size === 0) {
      gestureStart = null;
    }
  };

  wrap.addEventListener('pointerup', endPointer);
  wrap.addEventListener('pointercancel', endPointer);
}

// =========================================================================
// 8. DIARIO DEI PROGRESSI (DOM sicuro anti-XSS + IndexedDB)
// =========================================================================
function renderJournal() {
  const container = document.getElementById('journalContainer');
  container.innerHTML = '';

  if (state.journalEntries.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'empty-state';
    const h3 = document.createElement('h3');
    h3.textContent = 'Il tuo Diario è ancora vuoto';
    const p = document.createElement('p');
    p.textContent = 'Completa una lezione su carta e salva una foto del risultato per seguire i tuoi miglioramenti nel tempo.';
    empty.append(h3, p);
    container.appendChild(empty);
    return;
  }

  const grid = document.createElement('div');
  grid.className = 'journal-grid';

  state.journalEntries.forEach((entry) => {
    const card = document.createElement('article');
    card.className = 'journal-card';

    const photoWrap = document.createElement('div');
    photoWrap.className = 'journal-photo-wrap';
    const img = document.createElement('img');
    img.src = entry.imageData;
    img.alt = `Disegno: ${entry.lessonTitle}`;
    photoWrap.appendChild(img);

    photoWrap.addEventListener('click', () => {
      document.getElementById('lightboxTitle').textContent = entry.lessonTitle;
      document.getElementById('lightboxImg').src = entry.imageData;
      document.getElementById('lightboxMeta').textContent =
        `${entry.date}${entry.note ? ' — ' + entry.note : ''}`;
      document.getElementById('lightboxModal').classList.add('open');
    });

    const body = document.createElement('div');
    body.className = 'journal-body';

    const dateEl = document.createElement('span');
    dateEl.className = 'journal-date';
    dateEl.textContent = entry.date;

    const titleEl = document.createElement('h3');
    titleEl.className = 'journal-title';
    titleEl.textContent = entry.lessonTitle;

    const noteEl = document.createElement('p');
    noteEl.className = 'journal-note';
    noteEl.textContent = entry.note || 'Nessuna nota aggiunta.';

    const actions = document.createElement('div');
    actions.className = 'journal-actions';

    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.className = 'btn btn-sm btn-danger';
    delBtn.textContent = 'Elimina';
    delBtn.addEventListener('click', () => {
      showConfirm('Elimina disegno', 'Vuoi rimuovere questa foto dal tuo Diario?', async () => {
        try {
          await deleteJournalEntry(entry.id);
          state.journalEntries = state.journalEntries.filter((j) => j.id !== entry.id);
          renderJournal();
          showToast('Voce rimossa dal Diario.');
        } catch {
          showToast('Errore durante l’eliminazione dal Diario.');
        }
      });
    });

    actions.appendChild(delBtn);
    body.append(dateEl, titleEl, noteEl, actions);
    card.append(photoWrap, body);
    grid.appendChild(card);
  });

  container.appendChild(grid);
}

function openJournalModal(preselectedLessonTitle = '') {
  const select = document.getElementById('journalLessonSelect');
  select.innerHTML = '';
  getAllLessons().forEach((l) => {
    const opt = document.createElement('option');
    opt.value = l.title;
    opt.textContent = l.title;
    if (l.title === preselectedLessonTitle) opt.selected = true;
    select.appendChild(opt);
  });

  const freeOpt = document.createElement('option');
  freeOpt.value = 'Disegno libero';
  freeOpt.textContent = 'Disegno libero';
  select.appendChild(freeOpt);

  state.pendingJournalImage = null;
  document.getElementById('journalPreviewWrap').style.display = 'none';
  document.getElementById('journalNoteInput').value = '';
  document.getElementById('journalFileInput').value = '';
  document.getElementById('journalModal').classList.add('open');
}

function resizeImageToDataUrl(file, maxSide = 1200) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        let w = img.width;
        let h = img.height;
        if (w > maxSide || h > maxSide) {
          if (w > h) {
            h = Math.round((h * maxSide) / w);
            w = maxSide;
          } else {
            w = Math.round((w * maxSide) / h);
            h = maxSide;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL('image/jpeg', 0.84));
      };
      img.onerror = reject;
      img.src = reader.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

// =========================================================================
// 9. EDITOR DI AUTHORING ("CREA") — Pointer Events, Undo/Redo, Riordino
// =========================================================================
function ensureRedoStack(idx) {
  while (state.authorRedoStacks.length <= idx) {
    state.authorRedoStacks.push([]);
  }
  return state.authorRedoStacks[idx];
}

function renderAuthorUI() {
  const lesson = state.authorLesson;
  document.getElementById('authorTitle').value = lesson.title;
  document.getElementById('authorDifficulty').value = normalizeDifficulty(lesson.difficulty);
  document.getElementById('authorDesc').value = lesson.description;

  const pills = document.getElementById('authorStepPills');
  pills.innerHTML = '';
  lesson.steps.forEach((_, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'step-pill' + (idx === state.authorStepIdx ? ' active' : '');
    btn.textContent = `Passo ${idx + 1}`;
    btn.addEventListener('click', () => {
      state.authorStepIdx = idx;
      renderAuthorUI();
    });
    pills.appendChild(btn);
  });

  const currentStep = lesson.steps[state.authorStepIdx];
  document.getElementById('authorStepTitle').value = currentStep.title;
  document.getElementById('authorStepInstruction').value = currentStep.instruction;
  document.getElementById('authorStepTip').value = currentStep.tip;
  document.getElementById('authorDeleteStepBtn').disabled = lesson.steps.length <= 1;
  document.getElementById('authorMoveStepLeftBtn').disabled = state.authorStepIdx === 0;
  document.getElementById('authorMoveStepRightBtn').disabled = state.authorStepIdx >= lesson.steps.length - 1;

  renderAuthorCanvas();
}

function renderAuthorCanvas() {
  const pastLayer = document.getElementById('authorPastLayer');
  const currLayer = document.getElementById('authorCurrentLayer');
  pastLayer.innerHTML = '';
  currLayer.innerHTML = '';

  const steps = state.authorLesson.steps;
  for (let i = 0; i < state.authorStepIdx; i++) {
    steps[i].strokes.forEach((st) => pastLayer.appendChild(createSvgPath(st, 'past')));
  }
  const currStrokes = steps[state.authorStepIdx].strokes;
  currStrokes.forEach((st) => currLayer.appendChild(createSvgPath(st, 'active')));

  document.getElementById('authorStrokeCount').textContent =
    `${currStrokes.length} ${currStrokes.length === 1 ? 'tratto' : 'tratti'} in questo passo`;

  const redoStack = ensureRedoStack(state.authorStepIdx);
  document.getElementById('authorUndoBtn').disabled = currStrokes.length === 0;
  document.getElementById('authorRedoBtn').disabled = redoStack.length === 0;
}

function getSvgCoords(svgEl, evt) {
  const rect = svgEl.getBoundingClientRect();
  const x = ((evt.clientX - rect.left) / rect.width) * 400;
  const y = ((evt.clientY - rect.top) / rect.height) * 400;
  return {
    x: Math.max(0, Math.min(400, Math.round(x * 10) / 10)),
    y: Math.max(0, Math.min(400, Math.round(y * 10) / 10))
  };
}

function simplifyPoints(pts, minDist = 3.5) {
  if (pts.length <= 2) return pts;
  const out = [pts[0]];
  for (let i = 1; i < pts.length - 1; i++) {
    const last = out[out.length - 1];
    if (Math.hypot(pts[i].x - last.x, pts[i].y - last.y) >= minDist) {
      out.push(pts[i]);
    }
  }
  out.push(pts[pts.length - 1]);
  return out;
}

function pointsToSmoothPath(pts) {
  if (pts.length < 2) return '';
  if (pts.length === 2) return `M ${pts[0].x} ${pts[0].y} L ${pts[1].x} ${pts[1].y}`;
  let d = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const mx = ((pts[i].x + pts[i + 1].x) / 2).toFixed(1);
    const my = ((pts[i].y + pts[i + 1].y) / 2).toFixed(1);
    d += ` Q ${pts[i].x} ${pts[i].y}, ${mx} ${my}`;
  }
  const last = pts[pts.length - 1];
  d += ` L ${last.x} ${last.y}`;
  return d;
}

function ellipseToPath(p1, p2) {
  const cx = ((p1.x + p2.x) / 2).toFixed(1);
  const cy = ((p1.y + p2.y) / 2).toFixed(1);
  const rx = Math.max(2, Math.abs(p2.x - p1.x) / 2).toFixed(1);
  const ry = Math.max(2, Math.abs(p2.y - p1.y) / 2).toFixed(1);
  const xStart = (parseFloat(cx) - parseFloat(rx)).toFixed(1);
  const xEnd = (parseFloat(cx) + parseFloat(rx)).toFixed(1);
  return `M ${xStart} ${cy} A ${rx} ${ry} 0 1 0 ${xEnd} ${cy} A ${rx} ${ry} 0 1 0 ${xStart} ${cy} Z`;
}

function setupAuthorCanvasEvents() {
  const svg = document.getElementById('authorSvg');
  const preview = document.getElementById('authorPreviewLayer');

  svg.addEventListener('pointerdown', (e) => {
    if (state.isDrawing) return;
    e.preventDefault();
    svg.setPointerCapture(e.pointerId);
    state.isDrawing = true;
    state.activePointerId = e.pointerId;
    const pt = getSvgCoords(svg, e);
    state.dragStart = pt;
    state.currentPoints = [pt];
  });

  svg.addEventListener('pointermove', (e) => {
    if (!state.isDrawing || e.pointerId !== state.activePointerId) return;
    e.preventDefault();
    const pt = getSvgCoords(svg, e);
    let d = '';
    if (state.authorTool === 'freehand') {
      state.currentPoints.push(pt);
      d = pointsToSmoothPath(simplifyPoints(state.currentPoints, 3));
    } else if (state.authorTool === 'line') {
      d = `M ${state.dragStart.x} ${state.dragStart.y} L ${pt.x} ${pt.y}`;
    } else if (state.authorTool === 'ellipse') {
      d = ellipseToPath(state.dragStart, pt);
    }
    preview.innerHTML = '';
    if (d) {
      preview.appendChild(createSvgPath({ type: state.authorStrokeType, d }, 'active'));
    }
  });

  const finishStroke = (e, commit) => {
    if (!state.isDrawing || e.pointerId !== state.activePointerId) return;
    state.isDrawing = false;
    state.activePointerId = null;

    if (commit) {
      const previewPath = preview.querySelector('path');
      if (previewPath) {
        const d = previewPath.getAttribute('d');
        if (d) {
          state.authorLesson.steps[state.authorStepIdx].strokes.push({
            type: state.authorStrokeType,
            d
          });
          ensureRedoStack(state.authorStepIdx).length = 0;
          renderAuthorCanvas();
        }
      }
    }
    preview.innerHTML = '';
    state.currentPoints = [];
    state.dragStart = null;
  };

  svg.addEventListener('pointerup', (e) => finishStroke(e, true));
  svg.addEventListener('pointercancel', (e) => finishStroke(e, false));
}

function validateImportedLesson(obj) {
  if (!obj || typeof obj.title !== 'string' || !Array.isArray(obj.steps) || obj.steps.length === 0) {
    return null;
  }
  return {
    id: 'custom-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
    title: obj.title.trim() || 'Lezione importata',
    difficulty: normalizeDifficulty(obj.difficulty),
    description: typeof obj.description === 'string' ? obj.description : 'Lezione importata da file JSON.',
    isCustom: true,
    createdAt: Date.now(),
    steps: obj.steps.map((s, i) => ({
      title: typeof s.title === 'string' && s.title.trim() ? s.title : `Passo ${i + 1}`,
      instruction: typeof s.instruction === 'string' ? s.instruction : '',
      tip: typeof s.tip === 'string' ? s.tip : '',
      strokes: Array.isArray(s.strokes)
        ? s.strokes
            .filter((st) => st && typeof st.d === 'string')
            .map((st) => ({
              type: ['guide', 'pencil', 'shading'].includes(st.type) ? st.type : 'pencil',
              d: st.d
            }))
        : []
    }))
  };
}

// =========================================================================
// 10. EVENT LISTENERS & AVVIO
// =========================================================================
function bindEvents() {
  // Navigazione principale
  document.getElementById('brandHomeBtn').addEventListener('click', () => {
    renderCatalog();
    switchView('view-catalog', 'lessons');
  });

  document.getElementById('tabLessons').addEventListener('click', () => {
    renderCatalog();
    switchView('view-catalog', 'lessons');
  });

  document.getElementById('tabJournal').addEventListener('click', () => {
    renderJournal();
    switchView('view-journal', 'journal');
  });

  document.getElementById('tabCreate').addEventListener('click', () => {
    renderAuthorUI();
    switchView('view-create', 'create');
  });

  // Filtri catalogo
  document.querySelectorAll('[data-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.catalogFilter = btn.dataset.filter;
      document.querySelectorAll('[data-filter]').forEach((b) => b.classList.toggle('active', b === btn));
      renderCatalog();
    });
  });

  // Import JSON dal catalogo
  document.getElementById('importCatalogJsonBtn').addEventListener('click', () => {
    document.getElementById('importCatalogJsonInput').click();
  });
  document.getElementById('importCatalogJsonInput').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const parsed = validateImportedLesson(JSON.parse(reader.result));
        if (!parsed) throw new Error('Formato non valido');
        await saveCustomLesson(parsed);
        state.customLessons.push(parsed);
        renderCatalog();
        showToast(`Lezione "${parsed.title}" aggiunta al catalogo!`);
      } catch {
        showToast('File JSON non valido per Filo Draw.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  });

  // Controlli Player
  document.getElementById('backToCatalogBtn').addEventListener('click', () => {
    renderCatalog();
    switchView('view-catalog', 'lessons');
  });
  document.getElementById('finishBackBtn').addEventListener('click', () => {
    renderCatalog();
    switchView('view-catalog', 'lessons');
  });

  document.getElementById('toggleWakeLockBtn').addEventListener('click', async () => {
    if (state.wakeLock) {
      state.wakeLockDesired = false;
      await releaseWakeLock();
      showToast('Blocco schermo automatico ripristinato.');
    } else {
      state.wakeLockDesired = true;
      const ok = await requestWakeLock();
      if (ok) showToast('Lo schermo resterà acceso mentre disegni.');
    }
  });

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && state.wakeLockDesired && !state.wakeLock) {
      requestWakeLock();
    }
  });

  document.getElementById('playPauseBtn').addEventListener('click', togglePlayPause);
  document.getElementById('replayStepBtn').addEventListener('click', restartCurrentStepAnimation);

  document.getElementById('prevStepBtn').addEventListener('click', () => {
    if (state.currentStepIdx > 0) loadPlayerStep(state.currentStepIdx - 1);
  });
  document.getElementById('nextStepBtn').addEventListener('click', () => {
    if (state.currentLesson && state.currentStepIdx < state.currentLesson.steps.length - 1) {
      loadPlayerStep(state.currentStepIdx + 1);
    }
  });

  document.getElementById('markCompletedBtn').addEventListener('click', async () => {
    if (!state.currentLesson) return;
    const id = state.currentLesson.id;
    const wasDone = state.completedIds.includes(id);
    const nextIds = wasDone
      ? state.completedIds.filter((x) => x !== id)
      : [...state.completedIds, id];
    try {
      await saveCompletedIds(nextIds);
      state.completedIds = nextIds;
      updateMarkCompletedButton();
      showToast(wasDone ? 'Lezione segnata come non completata.' : 'Complimenti! Lezione segnata come completata.');
    } catch {
      showToast('Impossibile salvare lo stato di completamento.');
    }
  });

  document.querySelectorAll('.speed-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.speed = parseFloat(btn.dataset.speed);
      document.querySelectorAll('.speed-btn').forEach((b) => b.classList.toggle('active', b === btn));
    });
  });

  document.getElementById('toggleGuidesBtn').addEventListener('click', (e) => {
    state.showGuides = !state.showGuides;
    e.currentTarget.classList.toggle('active', state.showGuides);
    loadPlayerStep(state.currentStepIdx);
  });

  document.getElementById('toggleGridBtn').addEventListener('click', (e) => {
    state.showGrid = !state.showGrid;
    e.currentTarget.classList.toggle('active', state.showGrid);
    document.getElementById('playerGridLayer').setAttribute('opacity', state.showGrid ? '1' : '0');
  });

  document.getElementById('toggleLoopBtn').addEventListener('click', (e) => {
    state.loopEnabled = !state.loopEnabled;
    e.currentTarget.classList.toggle('active-warm', state.loopEnabled);
    e.currentTarget.textContent = state.loopEnabled ? 'Loop: ON' : 'Loop: OFF';
  });

  document.getElementById('saveToJournalFromPlayerBtn').addEventListener('click', () => {
    openJournalModal(state.currentLesson ? state.currentLesson.title : '');
  });

  // Scorciatoie tastiera (Player + chiusura modali con Esc)
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (document.getElementById('verifyModal').classList.contains('open')) closeVerifyModal();
      else if (document.getElementById('journalModal').classList.contains('open')) {
        document.getElementById('journalModal').classList.remove('open');
      } else if (document.getElementById('lightboxModal').classList.contains('open')) {
        document.getElementById('lightboxModal').classList.remove('open');
      } else if (document.getElementById('confirmModal').classList.contains('open')) {
        closeConfirm();
      }
      return;
    }

    const tag = (e.target && e.target.tagName) || '';
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(tag)) return;
    if (!document.getElementById('view-player').classList.contains('active')) return;
    if (document.querySelector('.modal-backdrop.open')) return;

    if (e.code === 'Space') {
      e.preventDefault();
      togglePlayPause();
    } else if (e.key === 'r' || e.key === 'R') {
      restartCurrentStepAnimation();
    } else if (e.key === 'ArrowLeft' && state.currentStepIdx > 0) {
      loadPlayerStep(state.currentStepIdx - 1);
    } else if (e.key === 'ArrowRight' && state.currentLesson && state.currentStepIdx < state.currentLesson.steps.length - 1) {
      loadPlayerStep(state.currentStepIdx + 1);
    }
  });

  // Chiusura modali su click backdrop
  document.getElementById('verifyModal').addEventListener('click', (e) => {
    if (e.target === e.currentTarget) closeVerifyModal();
  });
  document.getElementById('journalModal').addEventListener('click', (e) => {
    if (e.target === e.currentTarget) e.currentTarget.classList.remove('open');
  });
  document.getElementById('lightboxModal').addEventListener('click', (e) => {
    if (e.target === e.currentTarget) e.currentTarget.classList.remove('open');
  });
  document.getElementById('confirmModal').addEventListener('click', (e) => {
    if (e.target === e.currentTarget) closeConfirm();
  });

  // Modal Verifica Proporzioni
  document.getElementById('openVerifyBtn').addEventListener('click', openVerifyModal);
  document.getElementById('closeVerifyBtn').addEventListener('click', closeVerifyModal);
  document.getElementById('startCameraBtn').addEventListener('click', startVerifyCamera);
  document.getElementById('uploadVerifyPhotoBtn').addEventListener('click', () => {
    document.getElementById('uploadVerifyPhotoInput').click();
  });
  document.getElementById('uploadVerifyPhotoInput').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    stopVerifyCamera();
    const reader = new FileReader();
    reader.onload = () => {
      const img = document.getElementById('verifyPhotoImg');
      img.src = reader.result;
      img.classList.add('active');
      document.getElementById('verifyPlaceholder').style.display = 'none';
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  });

  document.getElementById('verifyModeToggleBtn').addEventListener('click', (e) => {
    const order = ['upto', 'guides', 'full'];
    const labels = {
      upto: 'Fino a questo passo',
      guides: 'Solo linee guida',
      full: 'Disegno completo'
    };
    const nextIdx = (order.indexOf(state.verifyMode) + 1) % order.length;
    state.verifyMode = order[nextIdx];
    e.currentTarget.textContent = labels[state.verifyMode];
    renderVerifyOverlay();
  });

  document.getElementById('verifyResetBtn').addEventListener('click', resetVerifyTransform);

  document.getElementById('verifyOpacityRange').addEventListener('input', (e) => {
    state.verifyOpacity = parseInt(e.target.value, 10) / 100;
    applyVerifyTransform();
  });
  document.getElementById('verifyScaleRange').addEventListener('input', (e) => {
    state.verifyScale = parseInt(e.target.value, 10) / 100;
    applyVerifyTransform();
  });
  document.getElementById('verifyRotateRange').addEventListener('input', (e) => {
    state.verifyRotate = parseInt(e.target.value, 10);
    applyVerifyTransform();
  });

  setupVerifyGestures();

  // Modal Diario
  document.getElementById('openNewJournalBtn').addEventListener('click', () => openJournalModal());
  document.getElementById('closeJournalModalBtn').addEventListener('click', () => {
    document.getElementById('journalModal').classList.remove('open');
  });
  document.getElementById('cancelJournalModalBtn').addEventListener('click', () => {
    document.getElementById('journalModal').classList.remove('open');
  });
  document.getElementById('journalUploadBtn').addEventListener('click', () => {
    document.getElementById('journalFileInput').click();
  });
  document.getElementById('journalFileInput').addEventListener('change', async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      const dataUrl = await resizeImageToDataUrl(file);
      state.pendingJournalImage = dataUrl;
      document.getElementById('journalPreviewImg').src = dataUrl;
      document.getElementById('journalPreviewWrap').style.display = 'block';
    } catch {
      showToast('Impossibile leggere l’immagine selezionata.');
    }
  });

  document.getElementById('saveJournalEntryBtn').addEventListener('click', async () => {
    if (!state.pendingJournalImage) {
      showToast('Scatta o seleziona prima una foto del tuo disegno.');
      return;
    }
    const entry = {
      id: 'j-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
      createdAt: Date.now(),
      lessonTitle: document.getElementById('journalLessonSelect').value,
      date: new Date().toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: 'numeric' }),
      note: document.getElementById('journalNoteInput').value.trim(),
      imageData: state.pendingJournalImage
    };
    try {
      await saveJournalEntry(entry);
      state.journalEntries.unshift(entry);
      document.getElementById('journalModal').classList.remove('open');
      renderJournal();
      showToast('Disegno salvato nel Diario!');
    } catch {
      showToast('Errore di salvataggio: spazio insufficiente sul dispositivo.');
    }
  });

  // Lightbox & Confirm modal
  document.getElementById('closeLightboxBtn').addEventListener('click', () => {
    document.getElementById('lightboxModal').classList.remove('open');
  });
  document.getElementById('confirmCancelBtn').addEventListener('click', closeConfirm);
  document.getElementById('confirmOkBtn').addEventListener('click', () => {
    const cb = confirmCallback;
    closeConfirm();
    if (cb) cb();
  });

  // Authoring ("Crea")
  document.querySelectorAll('[data-tool]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.authorTool = btn.dataset.tool;
      document.querySelectorAll('[data-tool]').forEach((b) => b.classList.toggle('active', b === btn));
    });
  });

  document.querySelectorAll('[data-stype]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.authorStrokeType = btn.dataset.stype;
      document.querySelectorAll('[data-stype]').forEach((b) => b.classList.toggle('active', b === btn));
    });
  });

  document.getElementById('authorGridBtn').addEventListener('click', (e) => {
    state.authorShowGrid = !state.authorShowGrid;
    e.currentTarget.classList.toggle('active', state.authorShowGrid);
    document.getElementById('authorGridLayer').setAttribute('opacity', state.authorShowGrid ? '1' : '0');
  });

  document.getElementById('authorNewLessonBtn').addEventListener('click', () => {
    const hasStrokes = state.authorLesson.steps.some((s) => s.strokes.length > 0);
    const reset = () => {
      state.authorLesson = createEmptyAuthorLesson();
      state.authorStepIdx = 0;
      state.authorRedoStacks = [[]];
      renderAuthorUI();
      showToast('Nuova lezione pronta.');
    };
    if (hasStrokes) {
      showConfirm('Nuova lezione', 'Vuoi iniziare una nuova lezione vuota nell’editor?', reset, 'Crea nuova');
    } else {
      reset();
    }
  });

  document.getElementById('authorTitle').addEventListener('input', (e) => {
    state.authorLesson.title = e.target.value;
  });
  document.getElementById('authorDifficulty').addEventListener('change', (e) => {
    state.authorLesson.difficulty = e.target.value;
  });
  document.getElementById('authorDesc').addEventListener('input', (e) => {
    state.authorLesson.description = e.target.value;
  });
  document.getElementById('authorStepTitle').addEventListener('input', (e) => {
    state.authorLesson.steps[state.authorStepIdx].title = e.target.value;
  });
  document.getElementById('authorStepInstruction').addEventListener('input', (e) => {
    state.authorLesson.steps[state.authorStepIdx].instruction = e.target.value;
  });
  document.getElementById('authorStepTip').addEventListener('input', (e) => {
    state.authorLesson.steps[state.authorStepIdx].tip = e.target.value;
  });

  document.getElementById('authorAddStepBtn').addEventListener('click', () => {
    const nextNum = state.authorLesson.steps.length + 1;
    state.authorLesson.steps.push({
      title: `Passo ${nextNum}`,
      instruction: 'Aggiungi i nuovi dettagli seguendo i tratti precedenti.',
      tip: 'Controlla sempre le proporzioni.',
      strokes: []
    });
    state.authorRedoStacks.push([]);
    state.authorStepIdx = state.authorLesson.steps.length - 1;
    renderAuthorUI();
  });

  document.getElementById('authorDeleteStepBtn').addEventListener('click', () => {
    if (state.authorLesson.steps.length <= 1) return;
    state.authorLesson.steps.splice(state.authorStepIdx, 1);
    state.authorRedoStacks.splice(state.authorStepIdx, 1);
    state.authorStepIdx = Math.max(0, state.authorStepIdx - 1);
    renderAuthorUI();
  });

  document.getElementById('authorMoveStepLeftBtn').addEventListener('click', () => {
    const i = state.authorStepIdx;
    if (i <= 0) return;
    [state.authorLesson.steps[i - 1], state.authorLesson.steps[i]] =
      [state.authorLesson.steps[i], state.authorLesson.steps[i - 1]];
    [state.authorRedoStacks[i - 1], state.authorRedoStacks[i]] =
      [state.authorRedoStacks[i], state.authorRedoStacks[i - 1]];
    state.authorStepIdx = i - 1;
    renderAuthorUI();
  });

  document.getElementById('authorMoveStepRightBtn').addEventListener('click', () => {
    const i = state.authorStepIdx;
    if (i >= state.authorLesson.steps.length - 1) return;
    [state.authorLesson.steps[i + 1], state.authorLesson.steps[i]] =
      [state.authorLesson.steps[i], state.authorLesson.steps[i + 1]];
    [state.authorRedoStacks[i + 1], state.authorRedoStacks[i]] =
      [state.authorRedoStacks[i], state.authorRedoStacks[i + 1]];
    state.authorStepIdx = i + 1;
    renderAuthorUI();
  });

  document.getElementById('authorUndoBtn').addEventListener('click', () => {
    const strokes = state.authorLesson.steps[state.authorStepIdx].strokes;
    if (strokes.length === 0) return;
    const removed = strokes.pop();
    ensureRedoStack(state.authorStepIdx).push(removed);
    renderAuthorCanvas();
  });

  document.getElementById('authorRedoBtn').addEventListener('click', () => {
    const redoStack = ensureRedoStack(state.authorStepIdx);
    if (redoStack.length === 0) return;
    state.authorLesson.steps[state.authorStepIdx].strokes.push(redoStack.pop());
    renderAuthorCanvas();
  });

  document.getElementById('authorClearStepBtn').addEventListener('click', () => {
    const strokes = state.authorLesson.steps[state.authorStepIdx].strokes;
    if (strokes.length === 0) return;
    state.authorLesson.steps[state.authorStepIdx].strokes = [];
    ensureRedoStack(state.authorStepIdx).length = 0;
    renderAuthorCanvas();
  });

  document.getElementById('authorTestPlayerBtn').addEventListener('click', async () => {
    const hasStrokes = state.authorLesson.steps.some((s) => s.strokes.length > 0);
    if (!hasStrokes) {
      showToast('Disegna almeno un tratto prima di salvare e provare la lezione.');
      return;
    }
    const clone = JSON.parse(JSON.stringify(state.authorLesson));
    clone.title = (clone.title || '').trim() || 'Lezione senza titolo';
    clone.isCustom = true;
    clone.createdAt = clone.createdAt || Date.now();

    try {
      await saveCustomLesson(clone);
      const existingIdx = state.customLessons.findIndex((l) => l.id === clone.id);
      if (existingIdx >= 0) {
        state.customLessons[existingIdx] = clone;
      } else {
        state.customLessons.push(clone);
      }
      renderCatalog();
      openLessonInPlayer(clone.id);
      showToast('Lezione salvata e aperta nel Player!');
    } catch {
      showToast('Errore durante il salvataggio della lezione.');
    }
  });

  document.getElementById('authorExportBtn').addEventListener('click', () => {
    const dataStr = JSON.stringify(state.authorLesson, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const safeName = (state.authorLesson.title || 'lezione').toLowerCase().replace(/[^a-z0-9]+/g, '-');
    a.href = url;
    a.download = `filodraw-${safeName}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('File JSON esportato!');
  });

  document.getElementById('authorImportBtn').addEventListener('click', () => {
    document.getElementById('authorImportInput').click();
  });

  document.getElementById('authorImportInput').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = validateImportedLesson(JSON.parse(reader.result));
        if (!parsed) throw new Error('Formato non valido');
        state.authorLesson = parsed;
        state.authorStepIdx = 0;
        state.authorRedoStacks = parsed.steps.map(() => []);
        renderAuthorUI();
        showToast('Lezione caricata nell’editor!');
      } catch {
        showToast('File JSON non valido.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  });

  setupAuthorCanvasEvents();
}

async function init() {
  const data = await loadAllData();
  state.customLessons = data.customLessons;
  state.journalEntries = data.journalEntries;
  state.completedIds = data.completedIds;

  bindEvents();
  renderCatalog();
  renderJournal();
  renderAuthorUI();

  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('./sw.js').catch((err) => {
      console.warn('Registrazione Service Worker non riuscita:', err);
    });
  }
}

window.addEventListener('DOMContentLoaded', init);
