/* Interactive Rollout Inspector, Benchmark Charts (arXiv:2611.30145), and Quickstart Tabs for RMR-VLA
 *
 * Every success rate below is the value reported in Tables 2 and 3 of arXiv:2611.30145. Published
 * baselines keep the overall average of their original report, and methods are grouped as the paper
 * groups them: by whether the system uses a high-level reasoning model outside the VLA backbone.
 */

const ROBOMME_BARS_DATA = [
  { group: "Without an external reasoning model" },
  { label: "RMR-VLA + GRPO", val: 66.46, cls: "primary", highlight: true },
  { label: "RMR-VLA (supervised)", val: 59.71, cls: "secondary", highlight: true },
  { label: "LTM-π (DreamDojo)", val: 58.54 },
  { label: "T²Mem", val: 56.83 },
  { label: "D&R (256 tokens)", val: 50.11 },
  { label: "Dual-Stream Memory", val: 49.22 },
  { label: "TacitVLA", val: 48.1 },
  { label: "FrameSamp+Modul", val: 44.51 },
  { label: "SAM2Act+ ∗", val: 21.37 },
  { label: "π0.5", val: 17.93 },
  { label: "MemoryVLA ∗", val: 7.12 },
  { group: "With an external reasoning model" },
  { label: "GAMMA (Qwen3.5-9B)", val: 66.0 },
  { label: "PonderPounce (9B)", val: 60.83 },
  { label: "GAMMA (Qwen3.5-0.8B)", val: 57.4 },
  { label: "PAL (Qwen3-VL-4B)", val: 56.05 },
  { label: "LoopVLA (Qwen3-VL-4B)", val: 47.17 },
  { label: "MemER ∗ (Qwen3-VL-4B)", val: 42.38 },
];

const ROBOMME_TASKS_DATA = [
  ["Counting", "BinFill", 66.67, 73.33],
  ["Counting", "PickXtimes", 100.0, 99.33],
  ["Counting", "SwingXtimes", 82.0, 92.0],
  ["Counting", "StopCube", 12.67, 6.0],
  ["Permanence", "VideoUnmask", 78.67, 94.67],
  ["Permanence", "ButtonUnmask", 81.33, 93.33],
  ["Permanence", "VideoUnmaskSwap", 31.33, 30.67],
  ["Permanence", "ButtonUnmaskSwap", 38.0, 50.67],
  ["Reference", "PickHighlight", 63.33, 69.33],
  ["Reference", "VideoRepick", 54.0, 72.67],
  ["Reference", "VideoPlaceButton", 86.67, 86.67],
  ["Reference", "VideoPlaceOrder", 87.33, 90.67],
  ["Imitation", "MoveCube", 82.67, 90.67],
  ["Imitation", "InsertPeg", 8.67, 5.33],
  ["Imitation", "PatternLock", 34.67, 56.67],
  ["Imitation", "RouteStick", 47.33, 51.33],
];

const ROBOMME_CATEGORY_DATA = [
  ["Counting", 65.33, 67.67],
  ["Permanence", 57.33, 67.33],
  ["Reference", 72.83, 79.83],
  ["Imitation", 43.33, 51.0],
];

const LIBERO_BARS_DATA = [
  { group: "Without an external reasoning model" },
  { label: "RMR-VLA + GRPO", val: 90.08, cls: "primary", highlight: true },
  { label: "RMR-VLA (supervised)", val: 89.17, cls: "secondary", highlight: true },
  { label: "ActMem-VLA", val: 80.8 },
  { label: "LTM-π (DreamDojo)", val: 80.5 },
  { label: "SmoLSTM", val: 77.5 },
  { label: "LTM-π (CD-LAM)", val: 74.5 },
  { label: "π0.5", val: 65.2 },
  { label: "MemoryVLA", val: 49.5 },
  { label: "MemoryVAM (UNet)", val: 42.5 },
  { label: "STVLA", val: 41.0 },
  { label: "MemoryVAM (DiT)", val: 40.5 },
  { label: "π0 (reproduced by 2AM) †", val: 37.42 },
  { label: "GMP", val: 19.5 },
  { group: "With an external reasoning model" },
  { label: "2AM (Qwen3.8-27B) †", val: 63.0 },
  { label: "HeLM (Qwen2.5-VL-7B)", val: 58.5 },
];

const LIBERO_TASKS_DATA = [
  ["Motion", "T1: return the bowl (1×)", 95.83, 99.17],
  ["Motion", "T2: return the bottle (1×)", 95.0, 92.5],
  ["Sequence", "T3: return the bowl (3×)", 100.0, 99.17],
  ["Sequence", "T4: return the bottle (3×)", 85.83, 87.5],
  ["Sequence", "T5: return the bowl (5×)", 95.83, 98.33],
  ["Sequence", "T6: return the bowl (7×)", 95.0, 97.5],
  ["Relation", "T7: swap 2 bowls", 72.5, 64.17],
  ["Relation", "T8: rotate 3 bowls", 51.67, 63.33],
  ["Occlusion", "T9: object → nearer basket", 100.0, 99.17],
  ["Occlusion", "T10: object → empty basket", 100.0, 100.0],
];

const CODE_SNIPPETS = {
  python: `from rmr_vla import InferenceConfig, RMRPolicy

# Unified inference API for both RoboMME and LIBERO-Mem
cfg = InferenceConfig.for_benchmark("robomme", dtype="bfloat16")
policy = RMRPolicy("/path/to/robomme/model.safetensors", config=cfg)
policy.reset()

# Append newly observed front-camera frames and proprioception states
policy.add_frames(front_rgb_frames, states)

# Run write pass (when due every 16 steps) + 10-step flow-matching act pass
out = policy.infer(front_rgb, wrist_rgb, state, instruction)
actions = out["actions"][:16]   # execute 16 steps per decision cycle
trace   = out["trace_lines"]    # Observation | Event | Memory | Subgoal`,

  robomme: `# 1. Start the inference server (policy environment: JAX / openpi / mme_vla_suite)
python -m rmr_vla.server \\
    --benchmark robomme \\
    --checkpoint /path/to/robomme/model.safetensors \\
    --host 127.0.0.1 --port 8000

# 2. Run the official 16-task RoboMME test evaluation (800 episodes)
python scripts/eval_robomme.py \\
    --host 127.0.0.1 --port 8000 \\
    --split test --shader minimal --num-episodes 50 \\
    --out results/robomme_test`,

  libero: `# 1. Start the inference server (policy environment)
python -m rmr_vla.server \\
    --benchmark libero_mem \\
    --checkpoint /path/to/libero_mem/model.safetensors \\
    --host 127.0.0.1 --port 8000

# 2. Run the official 10-task LIBERO-Mem evaluation (400 episodes: 20 seen + 20 unseen)
MUJOCO_GL=osmesa PYOPENGL_PLATFORM=osmesa \\
python scripts/eval_libero_mem.py \\
    --host 127.0.0.1 --port 8000 \\
    --raw /path/to/libero_mem_raw \\
    --out results/libero_mem_eval`,
};

let allCases = [];
let activeBench = "robomme";
let activeCase = null;
let activeTraceIdx = -1;

const videoEl = document.getElementById("rollout-video");
const scrubberEl = document.getElementById("video-scrubber");
const ticksEl = document.getElementById("scrubber-ticks");
const crosshairSvg = document.getElementById("crosshair-svg");
const toggleCrosshairEl = document.getElementById("toggle-crosshair");
const playBtn = document.getElementById("btn-play");
const prevBtn = document.getElementById("btn-prev");
const nextBtn = document.getElementById("btn-next");
const traceListEl = document.getElementById("trace-list");

function renderBars(containerId, items) {
  const el = document.getElementById(containerId);
  el.innerHTML = items
    .map((item) => {
      if (item.group) {
        return `<div class="bar-group-head">${escapeHtml(item.group)}</div>`;
      }
      const width = Math.max(0.6, Math.min(100, item.val));
      return `
    <div class="bar-row">
      <div class="bar-label ${item.highlight ? "highlight" : ""}" title="${escapeHtml(item.label)}">${escapeHtml(item.label)}</div>
      <div class="bar-track"><div class="bar-fill ${item.cls || ""}" style="width:${width}%"></div></div>
      <div class="bar-val">${item.val.toFixed(2)}%</div>
    </div>`;
    })
    .join("");
}

function renderTables() {
  const cell = (v) => `<td class="num">${v.toFixed(2)}</td>`;

  const rmBody = document.querySelector("#robomme-table tbody");
  rmBody.innerHTML =
    ROBOMME_TASKS_DATA.map(
      ([cat, name, sup, rl]) => `<tr><td>${cat}</td><td><code>${name}</code></td>${cell(sup)}${cell(rl)}</tr>`
    ).join("") +
    ROBOMME_CATEGORY_DATA.map(
      ([cat, sup, rl], i) =>
        `<tr class="subtotal-row${i === 0 ? " subtotal-first" : ""}"><td colspan="2">${cat} average</td>${cell(sup)}${cell(rl)}</tr>`
    ).join("") +
    `<tr class="total-row"><td colspan="2">16-task average</td>${cell(59.71)}${cell(66.46)}</tr>`;

  const lmBody = document.querySelector("#libero-table tbody");
  lmBody.innerHTML =
    LIBERO_TASKS_DATA.map(
      ([grp, name, sup, rl]) => `<tr><td>${grp}</td><td>${name}</td>${cell(sup)}${cell(rl)}</tr>`
    ).join("") +
    `<tr class="total-row"><td colspan="2">10-task average</td>${cell(89.17)}${cell(90.08)}</tr>`;
}

function currentEnvFrame() {
  if (!activeCase) return 0;
  const stride = activeCase.frame_stride || 1;
  const fps = activeCase.fps || 25;
  const raw = Math.round((videoEl.currentTime || 0) * fps * stride);
  return Math.max(0, Math.min(activeCase.total_frames - 1, raw));
}

function seekToEnvFrame(frame) {
  if (!activeCase) return;
  const stride = activeCase.frame_stride || 1;
  const fps = activeCase.fps || 25;
  const targetTime = Math.max(0, frame / (fps * stride));
  if (Number.isFinite(videoEl.duration) && videoEl.duration > 0) {
    videoEl.currentTime = Math.min(videoEl.duration - 0.01, targetTime);
  } else {
    videoEl.currentTime = targetTime;
  }
  syncUI(frame);
}

function findTraceIndexForFrame(frame) {
  if (!activeCase || !activeCase.trace.length) return -1;
  let idx = 0;
  for (let i = 0; i < activeCase.trace.length; i++) {
    if (activeCase.trace[i].frame <= frame) {
      idx = i;
    } else {
      break;
    }
  }
  return idx;
}

function drawCrosshairs(coords) {
  if (!toggleCrosshairEl.checked || !coords || !coords.length) {
    crosshairSvg.innerHTML = "";
    return;
  }
  const parts = coords.map(([y, x], i) => {
    const label = `<${y},${x}>`;
    const tagX = Math.min(186, Math.max(6, x + 10));
    const tagY = Math.min(242, Math.max(18, y - 10));
    return `
      <g>
        <line class="reticle-axis" x1="${x}" y1="${Math.max(0, y - 16)}" x2="${x}" y2="${Math.min(256, y + 16)}" />
        <line class="reticle-axis" x1="${Math.max(0, x - 16)}" y1="${y}" x2="${Math.min(256, x + 16)}" y2="${y}" />
        <circle class="reticle-ring" cx="${x}" cy="${y}" r="11" />
        <circle class="reticle-dot" cx="${x}" cy="${y}" r="3.2" />
        <rect class="reticle-tag-bg" x="${tagX}" y="${tagY - 11}" width="58" height="15" rx="3" />
        <text class="reticle-tag-text" x="${tagX + 5}" y="${tagY}">${label}${coords.length > 1 ? ` #${i + 1}` : ""}</text>
      </g>`;
  });
  crosshairSvg.innerHTML = parts.join("");
}

function syncUI(forcedFrame) {
  if (!activeCase) return;
  const frame = forcedFrame !== undefined ? forcedFrame : currentEnvFrame();
  const total = Math.max(1, activeCase.total_frames - 1);
  scrubberEl.value = String(Math.round((frame / total) * 1000));
  document.getElementById("frame-readout").textContent = `t = ${frame} / ${activeCase.total_frames - 1}`;

  const phaseEl = document.getElementById("phase-badge");
  const isWatch = activeCase.exec_start > 0 && frame < activeCase.exec_start;
  phaseEl.textContent = isWatch ? "WATCH PHASE" : "ACT PHASE";
  phaseEl.className = `phase-badge ${isWatch ? "watch" : "act"}`;

  const idx = findTraceIndexForFrame(frame);
  if (idx === activeTraceIdx) return;
  activeTraceIdx = idx;

  const rec = activeCase.trace[idx];
  if (!rec) return;

  document.getElementById("active-cycle-label").textContent =
    `Active Write Pass #${idx + 1} · Frame ${rec.frame}${rec.phase ? ` (${rec.phase})` : ""}`;
  document.getElementById("active-coords-label").textContent =
    rec.coords && rec.coords.length
      ? `Target: ${rec.coords.map(([y, x]) => `<${y},${x}>`).join(", ")}`
      : "No pixel target";

  document.getElementById("field-o").textContent = rec.observation || "—";
  document.getElementById("field-e").textContent = rec.event || "—";
  document.getElementById("field-s").textContent = rec.memory || "—";
  document.getElementById("field-g").textContent = rec.subgoal || "—";
  drawCrosshairs(rec.coords);

  const items = traceListEl.querySelectorAll(".trace-item");
  items.forEach((node, i) => {
    const isActive = i === idx;
    node.classList.toggle("active", isActive);
    if (isActive) {
      const top = node.offsetTop - traceListEl.offsetTop;
      const bottom = top + node.offsetHeight;
      if (top < traceListEl.scrollTop || bottom > traceListEl.scrollTop + traceListEl.clientHeight) {
        traceListEl.scrollTop = Math.max(0, top - 16);
      }
    }
  });
}

function loadCase(c) {
  activeCase = c;
  activeTraceIdx = -1;

  document.getElementById("case-title").textContent = `${c.task} — ${c.subtitle}`;
  document.getElementById("case-meta").textContent = `${c.benchmark_label} · ${c.split} · ep ${c.episode} · ${c.total_frames} steps`;
  document.getElementById("case-instruction").textContent = c.instruction;
  document.getElementById("trace-count").textContent = `${c.trace.length} write cycles`;

  videoEl.pause();
  playBtn.textContent = "Play";
  videoEl.poster = c.poster;
  videoEl.src = c.video;
  videoEl.load();

  // Render cycle ticks on scrubber
  const total = Math.max(1, c.total_frames - 1);
  const ticks = c.trace.map((rec) => {
    const pct = (rec.frame / total) * 100;
    return `<span class="scrubber-tick" style="left:${pct.toFixed(2)}%"></span>`;
  });
  if (c.exec_start > 0) {
    const pct = (c.exec_start / total) * 100;
    ticks.push(`<span class="scrubber-tick exec-mark" style="left:${pct.toFixed(2)}%" title="Execution start"></span>`);
  }
  ticksEl.innerHTML = ticks.join("");

  // Render full clickable trace list
  traceListEl.innerHTML = c.trace
    .map(
      (rec, i) => `
      <button class="trace-item" data-idx="${i}" type="button">
        <div class="trace-item-meta">
          <span>Cycle #${i + 1} &middot; t=${rec.frame}${rec.phase ? ` &middot; ${rec.phase}` : ""}</span>
          <span>${rec.coords && rec.coords.length ? rec.coords.map(([y, x]) => `<${y},${x}>`).join(" ") : ""}</span>
        </div>
        <div class="trace-item-g">${escapeHtml(rec.subgoal || "—")}</div>
        <div class="trace-item-s">${escapeHtml(rec.memory || "")}</div>
      </button>`
    )
    .join("");

  traceListEl.querySelectorAll(".trace-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      const i = Number(btn.dataset.idx);
      seekToEnvFrame(activeCase.trace[i].frame);
    });
  });

  document.querySelectorAll(".case-pill").forEach((p) => {
    p.classList.toggle("active", p.dataset.id === c.id);
    p.setAttribute("aria-selected", String(p.dataset.id === c.id));
  });

  syncUI(0);
}

function escapeHtml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function renderCasePills() {
  const benchCases = allCases.filter((c) => c.benchmark === activeBench);
  const pillsEl = document.getElementById("case-pills");
  pillsEl.innerHTML = benchCases
    .map(
      (c) => `
      <button class="case-pill" data-id="${c.id}" role="tab" type="button">
        <span>${escapeHtml(c.task)}</span>
        <span class="pill-cat">${escapeHtml(c.category)}</span>
      </button>`
    )
    .join("");

  pillsEl.querySelectorAll(".case-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      const found = benchCases.find((x) => x.id === btn.dataset.id);
      if (found) loadCase(found);
    });
  });

  if (benchCases.length) {
    loadCase(benchCases[0]);
  }
}

function setupControls() {
  document.querySelectorAll(".bench-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      activeBench = tab.dataset.bench;
      document.querySelectorAll(".bench-tab").forEach((t) => {
        const on = t.dataset.bench === activeBench;
        t.classList.toggle("active", on);
        t.setAttribute("aria-selected", String(on));
      });
      renderCasePills();
    });
  });

  playBtn.addEventListener("click", () => {
    if (videoEl.paused) {
      videoEl.play().catch(() => {});
      playBtn.textContent = "Pause";
    } else {
      videoEl.pause();
      playBtn.textContent = "Play";
    }
  });

  videoEl.addEventListener("play", () => { playBtn.textContent = "Pause"; });
  videoEl.addEventListener("pause", () => { playBtn.textContent = "Play"; });
  videoEl.addEventListener("ended", () => { playBtn.textContent = "Replay"; });
  videoEl.addEventListener("timeupdate", () => syncUI());

  scrubberEl.addEventListener("input", () => {
    if (!activeCase) return;
    const frac = Number(scrubberEl.value) / 1000;
    const targetFrame = Math.round(frac * (activeCase.total_frames - 1));
    seekToEnvFrame(targetFrame);
  });

  prevBtn.addEventListener("click", () => {
    if (!activeCase || !activeCase.trace.length) return;
    const nextIdx = Math.max(0, activeTraceIdx - 1);
    seekToEnvFrame(activeCase.trace[nextIdx].frame);
  });

  nextBtn.addEventListener("click", () => {
    if (!activeCase || !activeCase.trace.length) return;
    const nextIdx = Math.min(activeCase.trace.length - 1, activeTraceIdx + 1);
    seekToEnvFrame(activeCase.trace[nextIdx].frame);
  });

  document.querySelectorAll(".speed-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      videoEl.playbackRate = Number(btn.dataset.speed);
      document.querySelectorAll(".speed-btn").forEach((b) => b.classList.toggle("active-speed", b === btn));
    });
  });

  toggleCrosshairEl.addEventListener("change", () => {
    if (activeCase && activeTraceIdx >= 0) {
      drawCrosshairs(activeCase.trace[activeTraceIdx].coords);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    const tag = (event.target.tagName || "").toLowerCase();
    if (tag === "input" || tag === "textarea" || tag === "select") return;
    if (!activeCase || !inspectorInView()) return;

    if (event.key === " " || event.key === "Spacebar") {
      event.preventDefault();
      playBtn.click();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      prevBtn.click();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      nextBtn.click();
    }
  });

  const codeContent = document.getElementById("code-content");
  let activeCodeKey = "python";
  codeContent.textContent = CODE_SNIPPETS[activeCodeKey];

  document.querySelectorAll(".code-tab[data-code]").forEach((tab) => {
    tab.addEventListener("click", () => {
      activeCodeKey = tab.dataset.code;
      codeContent.textContent = CODE_SNIPPETS[activeCodeKey];
      document.querySelectorAll(".code-tab[data-code]").forEach((t) => t.classList.toggle("active", t === tab));
    });
  });

  document.getElementById("btn-copy-code").addEventListener("click", (e) => {
    navigator.clipboard.writeText(CODE_SNIPPETS[activeCodeKey]).then(() => {
      e.target.textContent = "Copied";
      setTimeout(() => { e.target.textContent = "Copy"; }, 1400);
    });
  });

  document.getElementById("btn-copy-bib").addEventListener("click", (e) => {
    const bib = document.getElementById("bib-content").textContent;
    navigator.clipboard.writeText(bib).then(() => {
      e.target.textContent = "Copied";
      setTimeout(() => { e.target.textContent = "Copy BibTeX"; }, 1400);
    });
  });
}

function inspectorInView() {
  const box = document.getElementById("inspector").getBoundingClientRect();
  return box.bottom > 0 && box.top < window.innerHeight;
}

// The hero clip is decorative, so it stays paused when the visitor asks for reduced motion.
function setupTeaser() {
  const teaser = document.getElementById("teaser-video");
  if (teaser && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    teaser.removeAttribute("autoplay");
    teaser.pause();
  }
}

async function init() {
  renderBars("robomme-bars", ROBOMME_BARS_DATA);
  renderBars("libero-bars", LIBERO_BARS_DATA);
  renderTables();
  setupControls();
  setupTeaser();

  try {
    const res = await fetch("cases/manifest.json", { cache: "no-cache" });
    const manifest = await res.json();
    const loaded = await Promise.all(
      manifest.cases.map((file) => fetch(`cases/${file}`).then((r) => r.json()))
    );
    allCases = loaded;
    renderCasePills();
  } catch (err) {
    document.getElementById("case-title").textContent = "Rollout assets unavailable";
    document.getElementById("case-instruction").textContent =
      "Serve docs/ over HTTP (e.g., python -m http.server -d docs) to view the interactive rollouts.";
  }
}

init();
