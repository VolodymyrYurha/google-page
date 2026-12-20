"use strict";

/* ============ helpers ============ */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const uid = () => Math.random().toString(36).slice(2, 9);
const h = (tag, props = {}, ...kids) => {
  const el = document.createElement(tag);
  Object.assign(el, props);
  kids.flat().forEach(k => k != null && k !== false && el.append(k));
  return el;
};

const ICON = {
  download: '<path d="M12 3v12m0 0l-4-4m4 4l4-4M4 21h16"/>',
  upload: '<path d="M12 15V3m0 0L8 7m4-4l4 4M4 21h16"/>',
  trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
  eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  eyeoff: '<path d="M3 3l18 18M10.6 6.1A9.8 9.8 0 0112 6c6 0 10 6 10 6a17 17 0 01-3.2 3.9M6.6 6.6A17 17 0 002 12s4 7 10 7a9.7 9.7 0 004-.9"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 01-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 010-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 014 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 010 4h-.1a1.7 1.7 0 00-1.5 1z"/>',
  notext: '<path d="M5 7V5h14v2M12 5v14M9 19h6M3 3l18 18"/>',
  grid: '<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><path d="M14 17h6M17 14v6"/>',
  incognito: '<path d="M3 11h18M5 11l2-6h10l2 6"/><circle cx="8" cy="16" r="3"/><circle cx="16" cy="16" r="3"/><path d="M11 16h2"/>',
  image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-8 9"/>',
  boxes: '<rect x="4" y="4" width="6" height="6" rx="1.5"/><rect x="14" y="4" width="6" height="6" rx="1.5"/><rect x="4" y="14" width="6" height="6" rx="1.5"/><rect x="14" y="14" width="6" height="6" rx="1.5"/>',
  horiz: '<path d="M3 12h18M7 8l-4 4 4 4M17 8l4 4-4 4"/>',
  inline: '<rect x="3" y="8" width="18" height="8" rx="2.5"/><path d="M9 8v8"/>',
  ctitle: '<path d="M7 7h10M4 12h16M8 17h8"/>',
  fit: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
  order: '<path d="M4 7h10M4 12h16M4 17h10"/><path d="M18 5v4M16 7h4"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  left: '<path d="M15 5l-7 7 7 7"/>',
  right: '<path d="M9 5l7 7-7 7"/>',
  chrome: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.5"/><path d="M12 8.5h8.5M8.9 14l-4.3-7.4M15.1 14l-4.3 7.4"/>',
  file: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 13h6M9 17h6"/>',
};
const svg = p => `<svg viewBox="0 0 24 24">${p}</svg>`;

const WALLS = [
  { id: "default",  name: "Default",  mode: "dark",  accent: "#1fe08a",
    css: "radial-gradient(900px 520px at 90% -5%, rgba(31,224,138,.16), transparent 62%), radial-gradient(800px 520px at -5% 105%, rgba(80,110,255,.20), transparent 60%), #1d222c" },
  { id: "crimson",  name: "Crimson",  mode: "dark",  accent: "#e5323b", card: "rgba(44,14,18,.72)",
    css: "radial-gradient(1000px 600px at 70% 0%, rgba(229,50,59,.45), transparent 60%), radial-gradient(900px 600px at 0% 100%, rgba(120,10,20,.55), transparent 60%), #1a0c0e" },
  { id: "midnight", name: "Midnight", mode: "dark",  accent: "#8b9cff", card: "rgba(22,24,44,.74)",
    css: "radial-gradient(900px 600px at 80% 0%, rgba(124,140,255,.35), transparent 60%), radial-gradient(900px 600px at 0% 100%, rgba(150,60,200,.25), transparent 60%), #10131f" },
  { id: "sunset",   name: "Sunset",   mode: "dark",  accent: "#ffb25b", card: "rgba(38,14,30,.62)",
    css: "linear-gradient(160deg, #2b1224 0%, #5a1d2e 40%, #b8442e 75%, #f0924a 100%)" },
  { id: "forest",   name: "Forest",   mode: "dark",  accent: "#34d399", card: "rgba(14,32,25,.74)",
    css: "radial-gradient(900px 600px at 20% 0%, rgba(52,211,153,.28), transparent 60%), #0e1a16" },
  { id: "graphite", name: "Graphite", mode: "dark",  accent: "#9bb0ff",
    css: "linear-gradient(135deg, #16181d, #262a33)" },
  { id: "aurora",   name: "Aurora ✦",  mode: "dark",  accent: "#5eead4", anim: true, card: "rgba(14,30,36,.66)",
    css: "linear-gradient(120deg, #0f2027, #1d4e5f, #2c7a7b, #3b1f5e, #0f2027)" },
  { id: "lava",     name: "Lava ✦",    mode: "dark",  accent: "#ff6b4a", anim: true, card: "rgba(40,12,16,.66)",
    css: "linear-gradient(120deg, #1a0c0e, #5a1020, #c2303a, #5a1020, #1a0c0e)" },
  { id: "dusk",     name: "Dusk ✦",    mode: "dark",  accent: "#a78bfa", anim: true, card: "rgba(24,18,44,.66)",
    css: "linear-gradient(120deg, #10131f, #2b2a5c, #6d3a8c, #2b2a5c, #10131f)" },
  { id: "paper",    name: "Paper",    mode: "light", accent: "#16a34a", css: "linear-gradient(160deg, #f4f5f8, #e6e9ef)" },
  { id: "sky",      name: "Sky",      mode: "light", accent: "#2563eb", css: "linear-gradient(160deg, #dbeafe, #e0f2fe 50%, #f0f9ff)" },
  { id: "rose",     name: "Rose",     mode: "light", accent: "#e11d48", css: "linear-gradient(160deg, #ffe4e6, #fdf2f8)" },
  { id: "mint",     name: "Mint",     mode: "light", accent: "#0d9488", css: "linear-gradient(160deg, #d1fae5, #ecfeff)" },
  { id: "breeze",   name: "Breeze ✦", mode: "light", accent: "#0ea5e9", anim: true, css: "linear-gradient(120deg, #e0f2fe, #fce7f3, #ede9fe, #dcfce7, #e0f2fe)" },
];

const DEF = { mode: "dark", wall: "default", accent: null, dim: 0, desc: true, incognito: false, privacy: false, fab: true,
  blur: 26, tint: 1, pad: 22, slide: false, home: null };

/* ============ state ============ */
let state = null, lastAccent = null;
let customBg = null;
let editMode = false, delMode = false;
let drag = null;

const L = (title, url, desc = "") => ({ id: uid(), title, url, desc });
const B = (title, links) => ({ id: uid(), title, links });
const P = (name, boards = []) => ({ id: uid(), name, boards });

function defaults() {
  const home = P("Home", [
    B("Email & Calendar", [L("Gmail", "https://mail.google.com", "Inbox"), L("Google Calendar", "https://calendar.google.com")]),
    B("AI Tools", [L("ChatGPT", "https://chatgpt.com"), L("Claude", "https://claude.ai"), L("Gemini", "https://gemini.google.com")]),
    B("Dev & Code", [L("GitHub", "https://github.com"), L("Stack Overflow", "https://stackoverflow.com"), L("MDN", "https://developer.mozilla.org")]),
    B("Cloud Storage", [L("Google Drive", "https://drive.google.com"), L("Dropbox", "https://dropbox.com")]),
  ]);
  return { v: 2, active: home.id, pages: [home, P("Work"), P("Entertainment"), P("Learning")], settings: { ...DEF } };
}

/* ---- IndexedDB for big uploaded files (video / GIF) ---- */
const idbOpen = () => new Promise((res, rej) => {
  const r = indexedDB.open("sp", 1);
  r.onupgradeneeded = () => r.result.createObjectStore("f");
  r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
});
async function idbDo(mode, fn) {
  const db = await idbOpen();
  return new Promise((res, rej) => {
    const tx = db.transaction("f", mode), req = fn(tx.objectStore("f"));
    tx.oncomplete = () => res(req && req.result); tx.onerror = () => rej(tx.error);
  });
}
const idbPut = (k, v) => idbDo("readwrite", s => s.put(v, k));
const idbGet = k => idbDo("readonly", s => s.get(k));
const idbDel = k => idbDo("readwrite", s => s.delete(k));
const VIDEO_URL = /\.(mp4|webm|ogv|mov)(\?|#|$)/i;

async function recToRuntime(rec) {
  if (!rec) return null;
  if (rec.type === "blob") {
    const b = await idbGet("bgfile").catch(() => null);
    return b ? { kind: rec.kind, src: URL.createObjectURL(b) } : null;
  }
  return rec.value ? { kind: rec.kind || "image", src: rec.value } : null;
}

let saveT;
const save = () => { clearTimeout(saveT); saveT = setTimeout(() => chrome.storage.local.set({ sp: state }), 120); };
const activePage = () => state.pages.find(p => p.id === state.active) || state.pages[0];
const allBoards = () => state.pages.flatMap(p => p.boards);

async function load() {
  const r = await chrome.storage.local.get(["sp", "bg"]);
  state = r.sp && r.sp.v === 2 ? r.sp : defaults();
  state.settings = { ...DEF, ...state.settings };
  const home = rootPage();
  if (home) state.active = home.id;                         // the root (priority #1) is always the default
  centerRoot = true;
  customBg = await recToRuntime(r.bg);
  applyTheme();
  render();
  document.body.classList.add("ready");
}

/* ============ small utils ============ */
let toastT;
function toast(msg) {
  const t = $("#toast"); t.textContent = msg; t.classList.add("show");
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("show"), 4200);
}
function normUrl(u) {
  u = (u || "").trim(); if (!u) return null;
  if (!/^[a-z][a-z0-9+.-]*:/i.test(u)) u = "https://" + u;
  try { const x = new URL(u); return /^https?:$/.test(x.protocol) ? x.href : null; } catch { return null; }
}
const hostOf = url => { try { return new URL(url).hostname.replace(/^www\./, ""); } catch { return url; } };
function readable(hex) {
  const n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  return (0.299 * r + 0.587 * g + 0.114 * b) > 150 ? "#0b0f14" : "#ffffff";
}

function ask(title, fields = [], okText = "OK", note = "") {
  return new Promise(resolve => {
    const d = h("dialog");
    const form = h("form", { method: "dialog" });
    form.append(h("h3", { textContent: title }));
    if (note) form.append(h("p", { className: "hint", textContent: note }));
    const inputs = {};
    fields.forEach(f => {
      const i = h("input", { type: "text", value: f.type === "icon" && /^data:/.test(f.value || "") ? "" : f.value || "", placeholder: f.placeholder || "" });
      inputs[f.key] = i;
      if (f.type === "icon") {                                   // own icon: image URL or an uploaded picture (kept as a small data URL)
        i._data = /^data:/.test(f.value || "") ? f.value : "";
        const pv = h("img", { className: "icopv", alt: "" }), file = h("input", { type: "file", accept: "image/*", hidden: true });
        const sync = () => { const s = i._data || i.value.trim(); pv.src = s || ""; pv.style.visibility = s ? "visible" : "hidden"; };
        i.addEventListener("input", () => { i._data = ""; sync(); });
        const up = h("button", { type: "button", textContent: "Upload", onclick: () => file.click() });
        const clr = h("button", { type: "button", textContent: "Reset", onclick: () => { i.value = ""; i._data = ""; sync(); } });
        file.onchange = () => {
          const fl = file.files[0]; if (!fl) return;
          const u = URL.createObjectURL(fl), im = new Image();
          im.onload = () => { const cv = document.createElement("canvas"); cv.width = cv.height = 64;
            const k = Math.min(64 / im.width, 64 / im.height), w = im.width * k, hh = im.height * k;
            cv.getContext("2d").drawImage(im, (64 - w) / 2, (64 - hh) / 2, w, hh);
            i._data = cv.toDataURL("image/png"); i.value = ""; URL.revokeObjectURL(u); sync(); };
          im.src = u;
        };
        form.append(h("label", {}, h("span", { textContent: f.label }), h("div", { className: "icorow" }, pv, i, up, clr, file)));
        sync(); return;
      }
      form.append(h("label", {}, h("span", { textContent: f.label }), i));
    });
    const cancel = h("button", { type: "button", textContent: "Cancel" });
    const ok = h("button", { type: "submit", className: "primary", textContent: okText });
    form.append(h("div", { className: "row" }, cancel, ok));
    d.append(form); document.body.append(d);
    let done = false;
    const fin = v => { if (done) return; done = true; d.close(); d.remove(); resolve(v); };
    cancel.onclick = () => fin(null);
    d.addEventListener("cancel", e => { e.preventDefault(); fin(null); });
    form.onsubmit = e => { e.preventDefault(); const o = {}; for (const k in inputs) o[k] = inputs[k]._data || inputs[k].value.trim(); fin(o); };
    d.showModal();
    (Object.values(inputs)[0] || ok).focus();
  });
}

/* ============ theme ============ */
function applyTheme() {
  const s = state.settings, root = document.documentElement, bg = $("#bg"), vid = $("#bgVideo");
  const w = WALLS.find(x => x.id === s.wall);
  const base = w || WALLS[0];
  const useCustom = s.wall === "custom" && customBg;
  const useVideo = useCustom && customBg.kind === "video";
  bg.style.cssText = "";
  if (useVideo) {
    bg.style.background = "#000";
    if (vid.dataset.src !== customBg.src) { vid.dataset.src = customBg.src; vid.src = customBg.src; }
    vid.hidden = false; vid.muted = true; vid.play().catch(() => {});
  } else {
    if (vid.dataset.src) { vid.pause(); vid.removeAttribute("src"); vid.load(); delete vid.dataset.src; }
    vid.hidden = true;
    bg.style.background = useCustom ? `center / cover no-repeat url(${JSON.stringify(customBg.src)})` : base.css;
  }
  root.dataset.mode = s.mode;
  root.dataset.wall = useCustom ? "custom" : base.id;
  root.dataset.anim = !useCustom && base.anim ? "1" : "";
  const accent = s.accent || (useCustom ? "#1fe08a" : base.accent);
  root.style.setProperty("--accent", accent);
  root.style.setProperty("--onaccent", readable(accent));
  root.style.setProperty("--dim", s.dim);
  root.style.setProperty("--blur", s.blur + "px");
  root.style.setProperty("--tint", s.tint);
  root.style.setProperty("--pad", s.pad + "px");
  document.body.classList.toggle("slide-always", !!s.slide);
  if (!useCustom && base.card && s.mode === "dark") root.style.setProperty("--card", base.card);
  else root.style.removeProperty("--card");
  try { localStorage.setItem("sp-theme", JSON.stringify({ mode: s.mode, accent })); } catch {}
  try { if (accent !== lastAccent) { lastAccent = accent; chrome.storage.local.set({ accent }); } } catch {}   // the toolbar icon follows the accent (background.js)
}

/* ============ render ============ */
function render() {
  const s = state.settings;
  if (!editMode && !delMode && activePage().hidden) {
    const v = state.pages.find(p => !p.hidden);
    if (v) { state.active = v.id; save(); }
  }
  document.body.classList.toggle("edit", editMode);
  document.body.classList.toggle("del", delMode);
  document.body.classList.toggle("privacy", s.privacy === true);
  document.body.classList.toggle("privacy-text", s.privacy === "text");
  renderPages(); renderBoards(); syncFab();
}

/* pages are stored in priority order: #1 = root (centre), #2 left of it, #3 right, #4 further left, ... */
let centerRoot = false;
const rootPage = () => state.pages.find(p => !p.hidden);
function displayOrder(pages) {
  const out = [];
  pages.forEach((p, i) => { if (i % 2 === 1) out.unshift(p); else out.push(p); });
  return out;
}
const slotLabel = i => i === 0 ? "root" : (i % 2 ? "L" + Math.ceil(i / 2) : "R" + i / 2);
function renderPages() {
  const el = $("#pages"); el.replaceChildren();
  displayOrder(state.pages).filter(p => editMode || delMode || !p.hidden).forEach(p => {
    const b = h("button", { className: "pill" + (p.id === state.active ? " active" : "") + (p.hidden ? " hid" : "") });
    b.dataset.id = p.id;
    b.append(h("span", { textContent: p.name }));
    if (editMode) {
      const eye = h("span", { className: "px eye", title: p.hidden ? "Hidden — click to show" : "Click to hide this page", innerHTML: svg(p.hidden ? ICON.eyeoff : ICON.eye) });
      eye.onclick = e => { e.stopPropagation(); toggleHidden(p); };
      b.append(eye);
    }
    if (delMode && state.pages.length > 1) {
      const x = h("span", { className: "px", textContent: "✕" });
      x.onclick = e => { e.stopPropagation(); deletePage(p); };
      b.append(x);
    }
    b.onclick = () => { state.active = p.id; save(); render(); };
    b.ondblclick = () => { if (editMode) renamePage(p); };
    if (editMode) {
      b.title = "Double-click to rename · drop a link here to move it · order: use the page-order button";
      b.ondragover = e => { if (drag && drag.t === "link") { e.preventDefault(); b.classList.add("over"); } };
      b.ondragleave = () => b.classList.remove("over");
      b.ondrop = e => { if (!drag || drag.t !== "link") return; e.preventDefault(); moveLinkToPage(drag.id, p.id); };
    }
    el.append(b);
  });
  try {
    if (centerRoot) { centerRoot = false; const r = rootPage(); const t = r && el.querySelector(`.pill[data-id="${r.id}"]`);
      if (t) el.scrollLeft = t.offsetLeft - (el.clientWidth - t.offsetWidth) / 2; }
    else el.querySelector(".active")?.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "instant" });
  } catch {}
}

function favicon(url, custom) {
  const host = hostOf(url);
  /* the per-page icon service first (gives Gmail/Drive/Docs their own icons), then the per-domain one, then a letter */
  const srcs = [
    `https://t3.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&size=64&url=${encodeURIComponent(url)}`,
    `https://www.google.com/s2/favicons?sz=64&domain=${encodeURIComponent(host)}`,
  ];
  if (custom) srcs.unshift(custom);                         // an icon chosen by the user wins
  let n = 0;
  const img = h("img", { className: "fav", alt: "", loading: "lazy", src: srcs[0] });
  img.onerror = () => { if (++n < srcs.length) img.src = srcs[n]; else img.replaceWith(h("span", { className: "fav letter", textContent: (host[0] || "?").toUpperCase() })); };
  return img;
}

const BW = 280, GAP = 18;

function renderBoards() {
  const root = $("#boards"); root.replaceChildren();
  const pg = activePage();
  pg.boards.forEach(b => root.append(boardEl(b)));
  if (!pg.boards.length && !editMode) {
    root.append(h("div", { className: "empty", textContent: "Empty page. Turn on edit mode (grid button) to add boards, or import links." }));
  }
  layoutBoards();
}

/* boards live on a free canvas: pos.x is 0..1 across the free width (inside the edge padding), pos.y is px */
const padPx = () => state.settings.pad;
const freeW = (W, bw) => Math.max(0, W - 2 * padPx() - bw);
const toLeft = (x, W, bw) => padPx() + x * freeW(W, bw);
const toX = (left, W, bw) => { const f = freeW(W, bw); return f > 0 ? Math.min(1, Math.max(0, (left - padPx()) / f)) : 0.5; };
const canvasH = () => Math.max(200, innerHeight - $("#boards").offsetTop);
const maxY = el => Math.max(padPx(), canvasH() - padPx() - el.offsetHeight);
const rectOf = e => ({ l: e.offsetLeft, t: e.offsetTop, r: e.offsetLeft + e.offsetWidth, b: e.offsetTop + e.offsetHeight });
const hits = (a, o, P) => a.l < o.r + P && a.r > o.l - P && a.t < o.b + P && a.b > o.t - P;
/* the padding is also the minimum gap between boards: push a board out of its neighbours' padding zone */
function pushOut(l, t, w, hgt, others, W, maxT) {
  const P = padPx(), minL = P, maxL = Math.max(P, W - P - w), minT = P;
  const ok = (x, y) => x >= minL && x <= maxL && y >= minT && y <= maxT;
  for (let n = 0; n < 24; n++) {
    const a = { l, t, r: l + w, b: t + hgt }, o = others.find(o => hits(a, o, P));
    if (!o) break;
    const cand = [[o.r + P, t], [o.l - P - w, t], [l, o.b + P], [l, o.t - P - hgt]]
      .filter(([x, y]) => ok(x, y)).sort((p, q) => Math.abs(p[0] - l) + Math.abs(p[1] - t) - Math.abs(q[0] - l) - Math.abs(q[1] - t));
    if (!cand.length) break;
    [l, t] = cand[0];
  }
  return [l, t];
}
const setMode = (el, w) => {
  const b = el._b || {}, tiles = !!b.icons || (!b.inline && !b.auto && w < 150);       // "icons only" forces the tile look at any width
  el.classList.toggle("tiles", tiles); el.classList.toggle("compact", !tiles && !b.inline && !b.auto && w < 230);
  el.classList.toggle("horiz", !!b.horiz || !!b.inline); el.classList.toggle("inline", !!b.inline); el.classList.toggle("ctitle", !!b.ctitle);
};
/* auto size: shrink-wrap the board to its content (a near-square tile block in icons mode) */
function fitBoard(el, b) {
  const P = padPx(), W = $("#boards").clientWidth, maxW = Math.max(120, W - 2 * P), maxH = Math.max(80, canvasH() - 2 * P);
  el.style.height = ""; el.style.maxHeight = maxH + "px"; delete b.h;
  const items = $$(":scope > .links > .item", el), n = items.length;
  let w;
  if (el.classList.contains("tiles") && !b.horiz && !b.inline && n) {
    const cs = getComputedStyle(el), T = items[0].offsetWidth || 40, gap = parseFloat(getComputedStyle($(".links", el)).columnGap) || 6;
    const padH = parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight) + parseFloat(cs.borderLeftWidth) + parseFloat(cs.borderRightWidth);
    let best = null;
    for (let cols = 1; cols <= Math.min(n, 16); cols++) {
      const cw = Math.ceil(padH + cols * T + (cols - 1) * gap) + 1; if (cw > maxW) break;
      el.style.width = cw + "px"; const sc = Math.abs(cw - el.offsetHeight);
      if (!best || sc < best.sc) best = { w: cw, sc };
    }
    w = best ? best.w : maxW;
  } else {
    for (let k = 0; k < 2; k++) {                                // measuring may switch the mode (compact hides descriptions), so twice
      el.style.width = "max-content"; w = Math.min(maxW, Math.max(b.inline ? 0 : 170, Math.ceil(el.offsetWidth) + 2));
      el.style.width = w + "px"; setMode(el, w);
    }
  }
  el.style.width = w + "px"; setMode(el, w); b.w = w;
}

function layoutBoards() {
  const root = $("#boards"), pg = activePage(), W = root.clientWidth, P = padPx();
  const els = $$(":scope > .board", root);
  if (pg.boards.some(b => !b.pos)) {
    if (!pg.boards.some(b => b.pos)) {                       // first time: tidy masonry, centered
      const G = Math.max(GAP, P), cols = Math.max(1, Math.floor((W - 2 * P + G) / (BW + G)));
      const total = cols * BW + (cols - 1) * G, start = Math.max(P, (W - total) / 2);
      const hts = Array(cols).fill(P);
      pg.boards.forEach((b, i) => {
        const c = hts.indexOf(Math.min(...hts));
        b.pos = { x: toX(start + c * (BW + G), W, els[i].offsetWidth), y: hts[c] };
        hts[c] += els[i].offsetHeight + Math.max(GAP, P);
      });
    } else {                                                  // a new board: drop it below the others
      let bottom = 0;
      pg.boards.forEach((b, i) => { if (b.pos) bottom = Math.max(bottom, b.pos.y + els[i].offsetHeight); });
      let y = bottom + Math.max(GAP, P);
      pg.boards.forEach((b, i) => { if (!b.pos) { b.pos = { x: 0.5, y }; y += els[i].offsetHeight + Math.max(GAP, P); } });
    }
    save();
  }
  pg.boards.forEach((b, i) => { if (b.auto) fitBoard(els[i], b); });
  pg.boards.forEach((b, i) => {
    const el = els[i];
    el.style.maxHeight = Math.max(80, canvasH() - 2 * P) + "px";
    let l = toLeft(b.pos.x, W, el.offsetWidth), t = Math.min(Math.max(P, b.pos.y), maxY(el));
    [l, t] = pushOut(l, t, el.offsetWidth, el.offsetHeight, els.slice(0, i).map(rectOf), W, maxY(el));
    el.style.left = l + "px"; el.style.top = t + "px";
  });
  fitHeight(); measureSlides();
}
function fitHeight() {
  const root = $("#boards");
  root.style.height = canvasH() + "px";
}
/* names that don't fit get a left-right slide (hover, or always if enabled) */
function measureSlides() {
  $$(".ln").forEach(ln => {
    const inner = ln.firstElementChild; if (!inner) return;
    const ov = Math.ceil(inner.offsetWidth - ln.clientWidth);
    ln.classList.toggle("ovf", ov > 1);
    if (ov > 1) { ln.style.setProperty("--slide", -ov + "px"); ln.style.setProperty("--dur", (1.4 + ov / 28).toFixed(2) + "s"); }
  });
}

function boardEl(b) {
  const el = h("section", { className: "board" });
  el._b = b;
  el.style.width = (b.w || BW) + "px";
  if (b.h) el.style.height = b.h + "px";
  setMode(el, b.w || BW);
  const title = h("h4", {}, h("span", { className: "t ln" }, h("span", { className: "lni", textContent: b.title })));
  const tools = h("span");
  const tg = (key, icon, name, fn) => h("button", { className: "ib e tg" + (b[key] ? " on" : ""), innerHTML: svg(ICON[icon]), title: name,
    onclick: e => { e.stopPropagation(); fn ? fn() : (b[key] = !b[key]); save(); render(); } });
  tools.append(tg("icons", "boxes", "Icons only"), tg("horiz", "horiz", "Horizontal"), tg("inline", "inline", "Title and links in one row"), tg("ctitle", "ctitle", "Centre the title"),
    tg("auto", "fit", "Auto size to content", () => { b.auto = !b.auto; if (!b.auto) delete b.autow; }));
  tools.append(h("button", { className: "ib e", textContent: "✎", title: "Rename", onclick: () => renameBoard(b) }));
  tools.append(h("button", { className: "ib d", textContent: "✕", title: "Delete board", onclick: () => deleteBoard(b) }));
  title.append(tools);
  const links = h("div", { className: "links" });
  b.links.forEach(l => links.append(linkEl(b, l)));
  const rz = h("div", { className: "rz", title: "Drag to resize · double-click: auto height" });
  el.append(title, links, h("button", { className: "addlink", textContent: "+ Add link", onclick: () => editLink(b, null) }), rz);

  // drag the board by its title to place it anywhere (edit mode)
  title.addEventListener("pointerdown", e => {
    if (!editMode || e.button !== 0 || e.target.closest("button")) return;
    e.preventDefault();
    const root = $("#boards"), sx = e.clientX, sy = e.clientY, x0 = el.offsetLeft, y0 = el.offsetTop;
    el.setPointerCapture(e.pointerId); el.classList.add("moving");
    const move = ev => {
      const W = root.clientWidth, bw = el.offsetWidth, P = padPx();
      let nx = x0 + ev.clientX - sx, ny = y0 + ev.clientY - sy;
      if (!ev.altKey) { nx = Math.round(nx / 10) * 10; ny = Math.round(ny / 10) * 10; }   // hold Alt for free placement
      nx = Math.min(Math.max(P, nx), Math.max(P, W - P - bw)); ny = Math.min(Math.max(P, ny), maxY(el));
      [nx, ny] = pushOut(nx, ny, bw, el.offsetHeight, $$(":scope > .board", root).filter(x => x !== el).map(rectOf), W, maxY(el));
      el.style.left = nx + "px"; el.style.top = ny + "px";
    };
    const up = ev => {
      el.removeEventListener("pointermove", move); el.removeEventListener("pointerup", up);
      try { el.releasePointerCapture(ev.pointerId); } catch {}
      el.classList.remove("moving");
      b.pos = { x: toX(el.offsetLeft, root.clientWidth, el.offsetWidth), y: el.offsetTop };
      save(); fitHeight();
    };
    el.addEventListener("pointermove", move); el.addEventListener("pointerup", up);
  });

  // resize from the bottom-right corner (edit mode); height only changes if you drag vertically
  rz.addEventListener("pointerdown", e => {
    if (e.button !== 0) return;
    e.preventDefault(); e.stopPropagation();
    const root = $("#boards"), sx = e.clientX, sy = e.clientY, w0 = el.offsetWidth, h0 = el.offsetHeight;
    let touchedH = false;
    rz.setPointerCapture(e.pointerId); el.classList.add("moving");
    const move = ev => {
      const W = root.clientWidth, P = padPx(), left = el.offsetLeft;
      let nw = w0 + ev.clientX - sx;
      if (!ev.altKey) nw = Math.round(nw / 10) * 10;
      nw = Math.max(64, Math.min(nw, W - P - left));
      const others = $$(":scope > .board", root).filter(x => x !== el).map(rectOf), pw = el.offsetWidth, ph = el.style.height;
      el.style.width = nw + "px"; setMode(el, nw);
      if (Math.abs(ev.clientY - sy) > 6) {
        touchedH = true;
        let nh = h0 + ev.clientY - sy; if (!ev.altKey) nh = Math.round(nh / 10) * 10;
        el.style.height = Math.max(60, Math.min(nh, canvasH() - padPx() - el.offsetTop)) + "px";
      }
      if (others.some(o => hits(rectOf(el), o, P))) {            // would break the minimum gap: keep the last valid size
        el.style.width = pw + "px"; setMode(el, pw); el.style.height = ph;
      }
      measureSlides();
    };
    const up = ev => {
      rz.removeEventListener("pointermove", move); rz.removeEventListener("pointerup", up);
      try { rz.releasePointerCapture(ev.pointerId); } catch {}
      el.classList.remove("moving");
      b.w = el.offsetWidth; if (touchedH) b.h = el.offsetHeight;
      const wasAuto = b.auto; b.auto = false;
      b.pos = { x: toX(el.offsetLeft, root.clientWidth, b.w), y: el.offsetTop };
      save(); fitHeight(); if (wasAuto) render();
    };
    rz.addEventListener("pointermove", move); rz.addEventListener("pointerup", up);
  });
  rz.addEventListener("dblclick", e => { e.stopPropagation(); delete b.h; el.style.height = ""; save(); layoutBoards(); });

  if (editMode) {                                            // links can still be dragged between boards
    el.ondragover = e => { if (drag && drag.t === "link") { e.preventDefault(); el.classList.add("over"); } };
    el.ondragleave = e => { if (e.target === el) el.classList.remove("over"); };
    el.ondrop = e => { if (!drag || drag.t !== "link") return; e.preventDefault(); moveLink(drag.id, b.id, null); };
  }
  return el;
}

function linkEl(b, l) {
  const item = h("div", { className: "item" });
  const a = h("a", { className: "link", href: l.url, title: `${l.title} — ${hostOf(l.url)}` });
  const txt = h("span", { className: "lt" }, h("span", { className: "ln" }, h("span", { className: "lni", textContent: l.title })));
  if (state.settings.desc && l.desc) txt.append(h("span", { className: "ld", textContent: l.desc }));
  a.append(favicon(l.url, l.icon), txt);
  a.addEventListener("click", e => {
    if (editMode || delMode) { e.preventDefault(); return; }
    if (state.settings.incognito) { e.preventDefault(); openIncognito(l.url); }
  });
  item.append(a,
    h("button", { className: "ib e", textContent: "✎", title: "Edit", onclick: () => editLink(b, l) }),
    h("button", { className: "ib d", textContent: "✕", title: "Delete", onclick: () => deleteLink(b, l) }));

  if (editMode) {
    item.draggable = true;
    item.ondragstart = e => { drag = { t: "link", id: l.id }; e.stopPropagation(); e.dataTransfer.effectAllowed = "move"; e.dataTransfer.setData("text/plain", l.id); item.classList.add("dragging"); };
    item.ondragend = () => { drag = null; clearOver(); item.classList.remove("dragging"); };
    item.ondragover = e => { if (drag && drag.t === "link") { e.preventDefault(); e.stopPropagation(); item.classList.add("over"); } };
    item.ondragleave = () => item.classList.remove("over");
    item.ondrop = e => { if (!drag || drag.t !== "link") return; e.preventDefault(); e.stopPropagation(); moveLink(drag.id, b.id, l.id); };
  }
  return item;
}

const clearOver = () => $$(".over").forEach(x => x.classList.remove("over"));

function syncFab() {
  const s = state.settings;
  $("#fab").classList.toggle("closed", !s.fab);
  $("#fIncog").classList.toggle("on", s.incognito);
  $("#fEdit").classList.toggle("on", editMode);
  $("#fDel").classList.toggle("on", delMode);
  $("#fPriv").classList.toggle("on", !!s.privacy);
  $("#fPriv").innerHTML = svg(s.privacy === "text" ? ICON.notext : s.privacy ? ICON.eyeoff : ICON.eye);
  $("#fPriv").title = s.privacy === "text" ? "Privacy: text hidden, icons visible (click: off)" : s.privacy ? "Privacy: blur (click: hide text only)" : "Privacy mode (click: blur)";
}

/* ============ mutations ============ */
function takeLink(id) {
  for (const b of allBoards()) {
    const i = b.links.findIndex(l => l.id === id);
    if (i >= 0) return b.links.splice(i, 1)[0];
  }
}
function moveLink(id, toBoardId, beforeId) {
  if (id === beforeId) return;
  const l = takeLink(id); if (!l) return;
  const tb = allBoards().find(b => b.id === toBoardId); if (!tb) return;
  const i = beforeId ? tb.links.findIndex(x => x.id === beforeId) : -1;
  if (i >= 0) tb.links.splice(i, 0, l); else tb.links.push(l);
  save(); render();
}
function moveBoard(id, beforeId) {
  if (id === beforeId) return;
  const boards = activePage().boards;
  const i = boards.findIndex(b => b.id === id); if (i < 0) return;
  const [b] = boards.splice(i, 1);
  const j = boards.findIndex(x => x.id === beforeId);
  boards.splice(j < 0 ? boards.length : j, 0, b);
  save(); render();
}
function movePage(id, beforeId) {
  if (id === beforeId) return;
  const i = state.pages.findIndex(p => p.id === id); if (i < 0) return;
  const [p] = state.pages.splice(i, 1);
  const j = state.pages.findIndex(x => x.id === beforeId);
  state.pages.splice(j < 0 ? state.pages.length : j, 0, p);
  save(); render();
}
function moveLinkToPage(linkId, pageId) {
  const pg = state.pages.find(p => p.id === pageId); if (!pg) return;
  let b = pg.boards[0];
  if (!b) { b = B("Unsorted", []); pg.boards.push(b); }
  moveLink(linkId, b.id, null);
  toast(`Moved to “${pg.name}”`);
}

async function addPage() {
  const r = await ask("New page", [{ key: "name", label: "Name" }], "Create");
  if (!r || !r.name) return;
  const p = P(r.name); state.pages.push(p); state.active = p.id; save(); render();
}
async function renamePage(p) {
  const r = await ask("Rename page", [{ key: "name", label: "Name", value: p.name }], "Save");
  if (!r || !r.name) return; p.name = r.name; save(); render();
}
function toggleHidden(p) {
  if (!p.hidden && state.pages.filter(x => !x.hidden).length <= 1) return toast("At least one page has to stay visible.");
  p.hidden = !p.hidden;
  save(); render();
}
async function deletePage(p) {
  if (!p.hidden && state.pages.filter(x => !x.hidden).length <= 1) return toast("At least one page has to stay visible.");
  if (!await ask(`Delete page “${p.name}” and everything on it?`, [], "Delete")) return;
  state.pages = state.pages.filter(x => x !== p);
  if (state.active === p.id) state.active = state.pages[0].id;
  save(); render();
}
async function addBoard() {
  const r = await ask("New board", [{ key: "name", label: "Name" }], "Create");
  if (!r || !r.name) return;
  activePage().boards.push(B(r.name, [])); save(); render();
}
async function renameBoard(b) {
  const r = await ask("Rename board", [{ key: "name", label: "Name", value: b.title }], "Save");
  if (!r || !r.name) return; b.title = r.name; save(); render();
}
async function deleteBoard(b) {
  if (!await ask(`Delete board “${b.title}”?`, [], "Delete")) return;
  const pg = activePage(); pg.boards = pg.boards.filter(x => x !== b); save(); render();
}
async function editLink(b, l) {
  const r = await ask(l ? "Edit link" : "Add link", [
    { key: "title", label: "Title", value: l ? l.title : "" },
    { key: "url", label: "URL", value: l ? l.url : "", placeholder: "https://…" },
    { key: "desc", label: "Description (optional)", value: l ? l.desc || "" : "" },
    { key: "icon", type: "icon", label: "Icon (optional, empty = site icon)", value: l ? l.icon || "" : "", placeholder: "Image URL…" },
  ], l ? "Save" : "Add");
  if (!r) return;
  const url = normUrl(r.url); if (!url) return toast("That URL doesn’t look valid.");
  if (l) { l.title = r.title || hostOf(url); l.url = url; l.desc = r.desc; if (r.icon) l.icon = r.icon; else delete l.icon; }
  else b.links.push({ id: uid(), title: r.title || hostOf(url), url, desc: r.desc, ...(r.icon ? { icon: r.icon } : {}) });
  save(); render();
}
function deleteLink(b, l) { b.links = b.links.filter(x => x !== l); save(); render(); }

async function openIncognito(url) {
  try { await chrome.windows.create({ url, incognito: true }); }
  catch (e) { toast("Chrome blocked it: open chrome://extensions → this extension → Details → turn on “Allow in Incognito”."); }
}

/* ============ import / export ============ */
function addEntries(entries, page) {
  let n = 0;
  for (const e of entries) {
    const url = normUrl(e.url); if (!url) continue;
    const title = (e.title || "").trim() || hostOf(url);
    const bt = (e.board || "Imported").trim() || "Imported";
    let b = page.boards.find(x => x.title === bt);
    if (!b) { b = B(bt, []); page.boards.push(b); }
    if (b.links.some(l => l.url === url)) continue;
    b.links.push({ id: uid(), title, url, desc: "" }); n++;
  }
  return n;
}

function splitCsv(line) {
  const r = []; let cur = "", q = false;
  for (const c of line) {
    if (c === '"') q = !q;
    else if (c === "," && !q) { r.push(cur); cur = ""; }
    else cur += c;
  }
  r.push(cur); return r.map(s => s.trim());
}
const URL_CELL = /^(https?:\/\/\S+|(www\.)?([\w-]+\.)+[a-z]{2,}(\/\S*)?)$/i;

function parseInput(text, name = "") {
  const out = [];
  if (/<a\s[^>]*href/i.test(text)) {            // Netscape bookmarks HTML
    const doc = new DOMParser().parseFromString(text, "text/html");
    doc.querySelectorAll("a[href]").forEach(a => {
      const dl = a.closest("dl"); let h3 = null;
      if (dl) {
        const p = dl.previousElementSibling;
        h3 = p && p.tagName === "H3" ? p : dl.parentElement && dl.parentElement.querySelector(":scope > h3");
      }
      out.push({ board: h3 ? h3.textContent.trim() : "Imported", title: a.textContent.trim(), url: a.getAttribute("href") });
    });
    return out;
  }
  const csv = name.toLowerCase().endsWith(".csv");
  let board = "Imported";
  text.split(/\r?\n/).forEach(raw => {
    const line = raw.trim(); if (!line) return;
    if (line.startsWith("#")) { board = line.replace(/^#+\s*/, "") || board; return; }
    const cells = (csv ? splitCsv(line) : line.split(/\s*[|\t]\s*/)).filter(Boolean);
    let ui = cells.findIndex(c => /^https?:\/\//i.test(c));
    if (ui < 0) for (let i = cells.length - 1; i >= 0; i--) if (URL_CELL.test(cells[i])) { ui = i; break; }
    if (ui >= 0) {
      const rest = cells.filter((_, i) => i !== ui);
      out.push({ board: csv && rest[1] ? rest[1] : board, title: rest[0] || "", url: cells[ui] });
    } else {
      const m = line.match(/https?:\/\/\S+/i);
      if (m) out.push({ board, title: line.replace(m[0], "").replace(/[\s\-–—:,]+$/g, "").trim(), url: m[0] });
    }
  });
  return out;
}

async function importBookmarks() {
  closeMenu();
  let ok = false;
  try { ok = await chrome.permissions.request({ permissions: ["bookmarks"] }); } catch { ok = false; }
  if (!ok) return toast("Bookmarks permission was not granted.");
  const tree = await chrome.bookmarks.getTree();
  const entries = [];
  const walk = (n, path) => {
    if (n.url) { entries.push({ board: path[path.length - 1] || "Bookmarks", title: n.title, url: n.url }); return; }
    const p = n.title ? [...path, n.title] : path;
    (n.children || []).forEach(c => walk(c, p));
  };
  walk(tree[0], []);
  const page = P("Chrome Bookmarks");
  const n = addEntries(entries, page);
  if (!n) return toast("No bookmarks found.");
  state.pages.push(page); state.active = page.id; save(); render();
  toast(`Imported ${n} bookmarks into a new page.`);
}

let importName = "";
function openImportDialog() { closeMenu(); $("#itText").value = ""; importName = ""; $("#dlgImport").showModal(); $("#itText").focus(); }

async function exportBackup() {
  closeMenu();
  let { bg } = await chrome.storage.local.get("bg");
  if (bg && bg.type === "blob") { bg = null; toast("Uploaded video/GIF backgrounds are not included in the backup file."); }
  const blob = new Blob([JSON.stringify({ app: "start-page", v: 2, state, bg: bg || null })], { type: "application/json" });
  const a = h("a", { href: URL.createObjectURL(blob), download: `start-page-backup-${new Date().toISOString().slice(0, 10)}.json` });
  document.body.append(a); a.click(); a.remove();
}

/* ============ wallpaper / panel ============ */
function downscale(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file), img = new Image();
    img.onload = () => {
      const k = Math.min(1, 2560 / Math.max(img.width, img.height));
      const c = document.createElement("canvas");
      c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url); resolve(c.toDataURL("image/jpeg", 0.88));
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error("bad image")); };
    img.src = url;
  });
}

async function setCustomBg(rec, runtime, blob) {
  if (blob) await idbPut("bgfile", blob); else await idbDel("bgfile").catch(() => {});
  await chrome.storage.local.set({ bg: rec });
  customBg = runtime;
  const s = state.settings; s.wall = "custom"; if (!s.dim) s.dim = 0.3;
  applyTheme(); save(); renderPanel();
}

function renderPanel() {
  const s = state.settings;
  $$(".seg button").forEach(b => b.classList.toggle("sel", b.dataset.mode === s.mode));
  const g = $("#walls"); g.replaceChildren();
  if (customBg) {
    const d = h("button", { className: "wall" + (s.wall === "custom" ? " sel" : ""), textContent: customBg.kind === "video" ? "Yours ▶" : "Yours" });
    d.style.background = customBg.kind === "video" ? "#111" : `center / cover url(${JSON.stringify(customBg.src)})`;
    d.onclick = () => { s.wall = "custom"; if (!s.dim) s.dim = 0.3; applyTheme(); save(); renderPanel(); };
    g.append(d);
  }
  WALLS.filter(w => w.mode === s.mode).forEach(w => {
    const d = h("button", { className: "wall" + (s.wall === w.id ? " sel" : ""), textContent: w.name });
    d.style.background = w.css;
    d.onclick = () => { s.wall = w.id; s.dim = 0; applyTheme(); save(); renderPanel(); };
    g.append(d);
  });
  $("#dim-range").value = s.dim;
  $("#blur").value = s.blur; $("#tint").value = s.tint; $("#padr").value = s.pad; $("#optSlide").checked = s.slide;
  const base = WALLS.find(w => w.id === s.wall) || WALLS[0];
  $("#accent").value = s.accent || (s.wall === "custom" ? "#1fe08a" : base.accent);
  $("#optDesc").checked = s.desc;
}

/* ============ menus ============ */
function openMenu() {
  const m = $("#importMenu"), r = $("#fImport").getBoundingClientRect();
  m.hidden = false;
  m.style.right = (innerWidth - r.left + 10) + "px";
  m.style.top = Math.max(10, r.top + r.height / 2 - m.offsetHeight / 2) + "px";
}
const closeMenu = () => { $("#importMenu").hidden = true; };
const closePanel = () => { $("#panel").hidden = true; };

/* ============ wiring ============ */
function wire() {
  $$("[data-i]").forEach(el => { el.innerHTML = svg(ICON[el.dataset.i]); });

  $("#pgAdd").onclick = addPage;
  $("#pgAddL").onclick = addPage;
  $("#newBoard").onclick = addBoard;
  $("#pages").addEventListener("wheel", e => {               // scroll the pages bar with the wheel / trackpad
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) { e.currentTarget.scrollLeft += e.deltaY; e.preventDefault(); }
  }, { passive: false });
  let rz; addEventListener("resize", () => { clearTimeout(rz); rz = setTimeout(layoutBoards, 80); });

  const s = () => state.settings;
  $("#fGear").onclick = () => { s().fab = !s().fab; save(); syncFab(); };
  $("#fOrder").onclick = openOrder;
  $("#fEdit").onclick = () => { editMode = !editMode; if (editMode) delMode = false; render(); };
  $("#fDel").onclick = () => { delMode = !delMode; if (delMode) editMode = false; render(); };
  $("#fPriv").onclick = () => { const p = s().privacy; s().privacy = !p ? true : p === true ? "text" : false; save(); render(); };   // off → blur → text only → off
  $("#fIncog").onclick = () => {
    s().incognito = !s().incognito; save(); syncFab();
    toast(s().incognito ? "Incognito mode on — links open in a private window." : "Incognito mode off.");
  };
  $("#fImport").onclick = e => { e.stopPropagation(); $("#importMenu").hidden ? openMenu() : closeMenu(); };
  $("#miBookmarks").onclick = importBookmarks;
  $("#miText").onclick = openImportDialog;
  $("#miRestore").onclick = () => { closeMenu(); $("#fileRestore").click(); };
  $("#miBackup").onclick = exportBackup;

  // text/file import dialog
  $("#itFile").onclick = () => $("#fileImport").click();
  $("#fileImport").onchange = async e => {
    const f = e.target.files[0]; if (!f) return;
    importName = f.name; $("#itText").value = await f.text(); e.target.value = "";
  };
  $("#itCancel").onclick = () => $("#dlgImport").close();
  $("#itOk").onclick = () => {
    const n = addEntries(parseInput($("#itText").value, importName), activePage());
    $("#dlgImport").close();
    if (n) { save(); render(); toast(`Imported ${n} link${n === 1 ? "" : "s"}.`); } else toast("No valid links found.");
  };

  // restore backup
  $("#fileRestore").onchange = async e => {
    const f = e.target.files[0]; if (!f) return;
    try {
      const d = JSON.parse(await f.text());
      if (!d.state || !Array.isArray(d.state.pages) || !d.state.pages.length) throw new Error("bad");
      state = d.state; state.v = 2; state.settings = { ...DEF, ...state.settings };
      if (!state.pages.some(p => p.id === state.active)) state.active = state.pages[0].id;
      if (d.bg && d.bg.value && d.bg.type !== "blob") { customBg = await recToRuntime(d.bg); await chrome.storage.local.set({ bg: d.bg }); await idbDel("bgfile").catch(() => {}); }
      else { customBg = null; await chrome.storage.local.remove("bg"); await idbDel("bgfile").catch(() => {}); }
      await chrome.storage.local.set({ sp: state });
      applyTheme(); render(); toast("Backup restored.");
    } catch { toast("That doesn’t look like a valid backup file."); }
    e.target.value = "";
  };

  // style panel
  $("#btnStyle").onclick = e => { e.stopPropagation(); const p = $("#panel"); p.hidden = !p.hidden; if (!p.hidden) renderPanel(); };
  $$(".seg button").forEach(b => b.onclick = () => {
    s().mode = b.dataset.mode;
    if (s().wall !== "custom") {
      const cur = WALLS.find(w => w.id === s().wall);
      if (!cur || cur.mode !== s().mode) { s().wall = WALLS.find(w => w.mode === s().mode).id; s().dim = 0; }
    }
    applyTheme(); save(); renderPanel();
  });
  $("#bgUpload").onclick = () => $("#fileBg").click();
  $("#fileBg").onchange = async e => {
    const f = e.target.files[0]; if (!f) return;
    try {
      if (f.type.startsWith("video/")) {
        await setCustomBg({ type: "blob", kind: "video" }, { kind: "video", src: URL.createObjectURL(f) }, f);
      } else if (/^image\/(gif|webp|apng)$/.test(f.type)) {   // keep animation: no canvas re-encode
        await setCustomBg({ type: "blob", kind: "image" }, { kind: "image", src: URL.createObjectURL(f) }, f);
      } else {
        const data = await downscale(f);
        await setCustomBg({ type: "data", kind: "image", value: data }, { kind: "image", src: data }, null);
      }
      toast("Background set.");
    } catch { toast("Couldn’t read that file."); }
    e.target.value = "";
  };
  $("#bgUrlOk").onclick = async () => {
    const u = normUrl($("#bgUrl").value); if (!u) return toast("Enter a valid image or video URL.");
    const kind = VIDEO_URL.test(u) ? "video" : "image";
    await setCustomBg({ type: "url", kind, value: u }, { kind, src: u }, null); $("#bgUrl").value = "";
  };
  $("#bgRemove").onclick = async () => {
    customBg = null; await chrome.storage.local.remove("bg"); await idbDel("bgfile").catch(() => {});
    if (s().wall === "custom") { s().wall = WALLS.find(w => w.mode === s().mode).id; s().dim = 0; }
    applyTheme(); save(); renderPanel();
  };
  $("#dim-range").oninput = e => { s().dim = +e.target.value; applyTheme(); save(); };
  $("#blur").oninput = e => { s().blur = +e.target.value; applyTheme(); save(); };
  $("#tint").oninput = e => { s().tint = +e.target.value; applyTheme(); save(); };
  $("#padr").oninput = e => { s().pad = +e.target.value; applyTheme(); layoutBoards(); save(); };
  $("#optSlide").onchange = e => { s().slide = e.target.checked; applyTheme(); save(); };
  $("#accent").oninput = e => { s().accent = e.target.value; applyTheme(); save(); };
  document.querySelectorAll(".rs[data-k]").forEach(b => b.onclick = () => {
    s()[b.dataset.k] = DEF[b.dataset.k]; applyTheme(); save(); renderPanel();
  });
  $("#accentReset").onclick = () => { s().accent = null; applyTheme(); save(); renderPanel(); };
  $("#optDesc").onchange = e => { s().desc = e.target.checked; save(); render(); };

  // global
  document.addEventListener("click", e => {
    const path = e.composedPath();
    if (!path.includes($("#importMenu"))) closeMenu();
    if (!path.includes($("#panel")) && !path.includes($("#btnStyle"))) closePanel();
  });
  document.addEventListener("visibilitychange", () => {
    const v = $("#bgVideo"); if (v.hidden || !v.dataset.src) return;
    if (document.hidden) v.pause(); else v.play().catch(() => {});
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") { closeMenu(); closePanel(); if (editMode || delMode) { editMode = delMode = false; render(); } }
  });
}

wire();
load();
if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => measureSlides());
/* links saved from the toolbar popup show up in tabs that are already open */
chrome.storage.onChanged && chrome.storage.onChanged.addListener((ch, area) => {
  if (area === "local" && ch.sp && document.hidden && !editMode) { const act = state && state.active; load().then(() => { if (act && state.pages.some(p => p.id === act && !p.hidden) ) { state.active = act; render(); } }); }
});

/* ---- page priority dialog: reorder, rename, create, delete (single or grouped, always confirmed) ---- */
function openOrder() {
  const dlg = $("#dlgOrder"), list = $("#ordList"), prev = $("#ordPrev"), delBtn = $("#ordDel"), allBox = $("#ordAll");
  let dragId = null, sel = new Set(), hot = null, focusId = null, lastClick = null;
  const move = (id, to) => {
    const i = state.pages.findIndex(p => p.id === id); if (i < 0 || to < 0 || to >= state.pages.length) return;
    const [p] = state.pages.splice(i, 1); state.pages.splice(to, 0, p); save(); draw(); render();
  };
  const counts = ps => ({ pages: ps.length, boards: ps.reduce((n, p) => n + p.boards.length, 0), links: ps.reduce((n, p) => n + p.boards.reduce((m, b) => m + b.links.length, 0), 0) });
  async function remove(ps) {
    const left = state.pages.filter(p => !ps.includes(p));
    if (!left.length) return toast("At least one page has to stay.");
    if (!left.some(p => !p.hidden)) return toast("At least one page has to stay visible.");
    const n = counts(ps), names = ps.slice(0, 5).map(p => "“" + p.name + "”").join(", ") + (ps.length > 5 ? " …" : "");
    const ok = await ask(ps.length === 1 ? `Delete page ${names}?` : `Delete ${ps.length} pages?`, [], "Delete",
      `${ps.length > 1 ? names + " — " : ""}${n.boards} board${n.boards === 1 ? "" : "s"} and ${n.links} link${n.links === 1 ? "" : "s"} will be removed for good. This can't be undone.`);
    if (!ok) return;
    state.pages = left; ps.forEach(p => sel.delete(p.id));
    if (!state.pages.some(p => p.id === state.active)) state.active = (rootPage() || state.pages[0]).id;
    save(); draw(); render(); toRoot();
  }
  async function add() {
    const r = await ask("New page", [{ key: "name", label: "Name" }], "Create");
    if (!r || !r.name) return;
    const p = P(r.name); state.pages.push(p); save(); draw(); render();
    focusId = p.id; scrollTo(p.id);
  }
  function rename(p, nmEl, row) {
    row.draggable = false;
    const inp = h("input", { type: "text", className: "nmedit", value: p.name });
    nmEl.replaceWith(inp); inp.focus(); inp.select();
    let done = false;
    const fin = ok => { if (done) return; done = true; const v = inp.value.trim(); if (ok && v && v !== p.name) { p.name = v; save(); render(); } draw(); };
    inp.onclick = e => e.stopPropagation();
    inp.onkeydown = e => { e.stopPropagation(); if (e.key === "Enter") { e.preventDefault(); fin(true); } else if (e.key === "Escape") { e.preventDefault(); fin(false); } };
    inp.onblur = () => fin(true);
  }
  function syncBar() {
    delBtn.disabled = !sel.size; delBtn.textContent = sel.size ? `Delete (${sel.size})` : "Delete";
    allBox.checked = sel.size > 0 && sel.size === state.pages.length;
    allBox.indeterminate = sel.size > 0 && sel.size < state.pages.length;
    paused = !!hot || over; resetRoute();
  }
  function draw() {
    const keep = prev.scrollLeft;
    list.replaceChildren(); prev.replaceChildren();
    displayOrder(state.pages).forEach(p => {
      const i = state.pages.indexOf(p); let pill;
      prev.append(pill = h("span", { className: "pv" + (i === 0 ? " root" : "") + (p.hidden ? " hid" : "") + (sel.has(p.id) ? " sel" : ""), textContent: p.name }));
      pill.dataset.id = p.id;
    });
    prev.scrollLeft = keep;
    state.pages.forEach((p, i) => {
      const row = h("div", { className: "ordrow" + (i === 0 ? " root" : "") + (sel.has(p.id) ? " sel" : ""), draggable: true });
      const toggle = on => { on ? sel.add(p.id) : sel.delete(p.id); row.classList.toggle("sel", on);
        prev.querySelector(`.pv[data-id="${p.id}"]`)?.classList.toggle("sel", on); syncBar();
        if (!sel.size) toRoot(); };
      row.onclick = e => {                                       // click anywhere on the row to (de)select; shift = range
        if (e.target.closest("button, input")) return;
        if (e.shiftKey && lastClick != null) {
          const [x, y] = [Math.min(lastClick, i), Math.max(lastClick, i)];
          sel = new Set([...sel, ...state.pages.slice(x, y + 1).map(q => q.id)]); lastClick = i; draw(); return;
        }
        lastClick = i; toggle(!sel.has(p.id));
      };
      const nm = h("span", { className: "nm", textContent: p.name + (p.hidden ? "  (hidden)" : "") });
      nm.ondblclick = () => rename(p, nm, row);
      row.append(h("span", { className: "slot", textContent: slotLabel(i) }), nm,
        h("button", { className: "ico", textContent: "✎", title: "Rename", onclick: e => { e.stopPropagation(); rename(p, nm, row); } }),
        h("button", { className: "ico x", textContent: "✕", title: "Delete", onclick: e => { e.stopPropagation(); remove([p]); } }),
        h("span", { className: "grip", title: "Drag to reorder", innerHTML: svg('<path d="M5 8h14M5 12h14M5 16h14"/>') }));
      row.ondragstart = e => { dragId = p.id; e.dataTransfer.effectAllowed = "move"; e.dataTransfer.setData("text/plain", p.id); row.classList.add("dragging"); };
      row.ondragend = () => { dragId = null; row.classList.remove("dragging"); $$(".ordrow", list).forEach(r => r.classList.remove("over")); };
      row.onmouseenter = () => hl(p.id); row.onmouseleave = () => hl(null);
      row.ondragover = e => { if (dragId) { e.preventDefault(); row.classList.add("over"); } };
      row.ondragleave = () => row.classList.remove("over");
      row.ondrop = e => { e.preventDefault(); if (dragId && dragId !== p.id) move(dragId, i); };
      list.append(row);
      if (focusId === p.id) { focusId = null; row.scrollIntoView({ block: "nearest" }); }
    });
    syncBar();
  }
  /* the strip scrolls by itself (back and forth, resting on the root); a selection makes it travel to the selected page and, when cleared, back to the root */
  let raf = 0, dir = 1, paused = false, over = false, last = 0, holdUntil = 0, seq = 0, anim = null;
  const resetRoute = () => { seq = 0; anim = null; holdUntil = 0; };
  const centre = el => Math.max(0, Math.min(prev.scrollWidth - prev.clientWidth, el.offsetLeft - (prev.clientWidth - el.offsetWidth) / 2));
  const scrollTo = id => { const t = prev.querySelector(`.pv[data-id="${id}"]`); if (t) prev.scrollTo({ left: centre(t), behavior: "smooth" }); };
  const toRoot = () => { const r = prev.querySelector(".pv.root"); if (r) prev.scrollTo({ left: centre(r), behavior: "smooth" }); holdUntil = performance.now() + 1500; };
  const hl = id => { hot = id; prev.querySelectorAll(".pv").forEach(x => x.classList.toggle("hl", x.dataset.id === id)); paused = !!id || over; anim = null; if (id) scrollTo(id); };
  prev.onmouseenter = () => { over = true; paused = true; anim = null; }; prev.onmouseleave = () => { over = false; paused = !!hot; };
  const tick = ts => {
    const dt = Math.min(50, ts - last || 16); last = ts;
    const max = prev.scrollWidth - prev.clientWidth, rt = prev.querySelector(".pv.root");
    const mid = rt ? centre(rt) : max / 2;
    if (!paused && sel.size && max > 2) {                      // selection: slide from the selected page to the root and back, again and again
      if (!anim && ts > holdUntil) {
        const els = [...prev.querySelectorAll(".pv.sel")], tg = [];
        els.forEach(s => tg.push(s, rt));
        const to = centre(tg[seq++ % tg.length]), dist = Math.abs(to - prev.scrollLeft);
        anim = { from: prev.scrollLeft, to, t0: ts, dur: Math.max(500, dist / 0.45) };
      }
      if (anim) {
        const k = Math.min(1, (ts - anim.t0) / anim.dur), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
        prev.scrollLeft = anim.from + (anim.to - anim.from) * e;
        if (k >= 1) { anim = null; holdUntil = ts + 900; }
      }
    } else if (!paused && max > 2 && ts > holdUntil) {
      const before = prev.scrollLeft - mid;
      prev.scrollLeft += dir * 0.16 * dt;                      // ≈160 px/s
      if (before !== 0 && before * (prev.scrollLeft - mid) <= 0) holdUntil = ts + 1200;
      if (prev.scrollLeft >= max - 1) dir = -1; else if (prev.scrollLeft <= 1) dir = 1;
    }
    raf = requestAnimationFrame(tick);
  };
  dlg.onclose = () => cancelAnimationFrame(raf);
  allBox.onchange = () => { sel = allBox.checked ? new Set(state.pages.map(p => p.id)) : new Set(); draw(); if (sel.size) scrollTo(state.pages[state.pages.length - 1].id); else toRoot(); };
  delBtn.onclick = () => remove(state.pages.filter(p => sel.has(p.id)));
  $("#ordNew").onclick = add;
  draw();
  $("#ordDone").onclick = () => dlg.close();
  dlg.showModal();
  { const rt = prev.querySelector(".pv.root"); if (rt) prev.scrollLeft = centre(rt); }
  holdUntil = performance.now() + 1500;
  raf = requestAnimationFrame(tick);
}
