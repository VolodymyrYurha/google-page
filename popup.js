/* Toolbar popup: save the current tab to a page + board of the start page (like Chrome's "Bookmark added" dialog). */
const $ = s => document.querySelector(s);
const uid = () => Math.random().toString(36).slice(2, 9);
const NEW = "__new__";
let sp, tab, link, saveT;

const persist = () => chrome.storage.local.set({ sp });
const norm = u => { try { const x = new URL(u); return x.origin + x.pathname.replace(/\/$/, "") + x.search; } catch { return u; } };
const find = () => { for (const p of sp.pages) for (const b of p.boards) { const l = b.links.find(l => norm(l.url) === norm(tab.url)); if (l) return { p, b, l }; } return null; };
const detach = () => { for (const p of sp.pages) for (const b of p.boards) b.links = b.links.filter(l => l.id !== link.id); };
const curPage = () => sp.pages.find(p => p.id === $("#page").value);
const msg = t => { $("#main").hidden = true; const m = $("#msg"); m.hidden = false; m.textContent = t; };

function fillBoards(pg, sel) {
  const s = $("#board"); s.replaceChildren();
  pg.boards.forEach(b => s.append(new Option(b.title, b.id)));
  s.append(new Option("＋ New board…", NEW));
  s.value = sel && (sel === NEW || pg.boards.some(b => b.id === sel)) ? sel : (pg.boards[0] ? pg.boards[0].id : NEW);
  $("#nbWrap").hidden = s.value !== NEW;
}
async function place() {                                         // move the saved link to the chosen page/board
  const pg = curPage(); if (!pg) return;
  let b;
  if ($("#board").value === NEW) {
    const name = $("#nb").value.trim(); if (!name) return;      // wait for a name
    const ex = pg.boards.find(x => x.title === name);
    b = ex || { id: uid(), title: name, links: [] }; if (!ex) pg.boards.push(b);
  } else b = pg.boards.find(x => x.id === $("#board").value);
  if (!b) return;
  detach(); b.links.push(link);
  sp.settings = { ...sp.settings, lastTarget: { page: pg.id, board: b.id } };
  await persist();
  if ($("#board").value === NEW) { fillBoards(pg, b.id); }
}

(async () => {
  const [t] = await chrome.tabs.query({ active: true, currentWindow: true });
  tab = t;
  const r = await chrome.storage.local.get("sp");
  if (!r.sp || r.sp.v !== 2) return msg("Open a new tab once to set up the start page, then try again.");
  sp = r.sp;
  if (!tab || !/^https?:/i.test(tab.url || "")) return msg("This page can't be saved to the start page.");

  const old = find();
  let pageId, boardId;
  if (old) { link = old.l; pageId = old.p.id; boardId = old.b.id; $("#ttl").textContent = "Already on Start Page"; }
  else {
    const lt = sp.settings && sp.settings.lastTarget;
    const pg = sp.pages.find(p => !p.hidden) || sp.pages[0];       // root = priority #1
    pageId = pg.id;
    let b = pg.boards.find(x => lt && lt.page === pg.id && x.id === lt.board) || pg.boards[0];
    if (!b) { b = { id: uid(), title: "Saved", links: [] }; pg.boards.push(b); }
    boardId = b.id;
    link = { id: uid(), title: tab.title || new URL(tab.url).hostname, url: tab.url, desc: "" };
    b.links.push(link);
    sp.settings = { ...sp.settings, lastTarget: { page: pageId, board: boardId } };
    await persist();
  }

  $("#fav").src = `https://t3.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&size=64&url=${encodeURIComponent(tab.url)}`;
  $("#name").value = link.title;
  sp.pages.forEach((p, i) => $("#page").append(new Option((i === 0 ? "★ " : "") + p.name + (p.hidden ? " (hidden)" : ""), p.id)));   // priority order
  $("#page").value = pageId; fillBoards(curPage(), boardId);
  $("#main").hidden = false; $("#name").focus(); $("#name").select();

  $("#name").oninput = () => { link.title = $("#name").value; clearTimeout(saveT); saveT = setTimeout(persist, 250); };
  $("#page").onchange = () => { const pg = curPage(); const lt = sp.settings.lastTarget; fillBoards(pg, lt && lt.page === pg.id ? lt.board : null); place(); };
  $("#board").onchange = () => { $("#nbWrap").hidden = $("#board").value !== NEW; if ($("#board").value === NEW) $("#nb").focus(); else place(); };
  $("#nb").onkeydown = e => { if (e.key === "Enter") { e.preventDefault(); place().then(() => window.close()); } };
  $("#nb").onblur = place;
  $("#done").onclick = async () => { clearTimeout(saveT); link.title = $("#name").value || link.title; await place(); await persist(); window.close(); };
  $("#rm").onclick = async () => { detach(); await persist(); window.close(); };
  $("#x").onclick = () => window.close();
  addEventListener("keydown", e => { if (e.key === "Enter" && e.target.id === "name") $("#done").click(); });
})();
