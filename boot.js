// Runs before first paint: applies the cached theme so there is no flash.
try {
  const t = JSON.parse(localStorage.getItem("sp-theme") || "{}");
  const root = document.documentElement;
  root.dataset.mode = t.mode || "dark";
  if (t.accent) root.style.setProperty("--accent", t.accent);
} catch (e) {}
