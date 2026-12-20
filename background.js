/* Toolbar icon: the outlined 2x2 grid, drawn in the accent colour chosen in the Style panel. */
const DEFAULT = "#1fe08a";

function draw(size, color) {
  const c = new OffscreenCanvas(size, size), g = c.getContext("2d");
  const pad = size * 0.12, gap = size * 0.12, w = (size - 2 * pad - gap) / 2, lw = Math.max(1.4, size * 0.055);
  g.strokeStyle = color; g.lineWidth = lw;
  for (let i = 0; i < 2; i++) for (let k = 0; k < 2; k++) {
    const x = pad + i * (w + gap) + lw / 2, y = pad + k * (w + gap) + lw / 2, s = w - lw;
    g.beginPath(); g.roundRect(x, y, s, s, size * 0.09); g.stroke();
  }
  return g.getImageData(0, 0, size, size);
}
async function apply() {
  const { accent } = await chrome.storage.local.get("accent");
  const col = /^#[0-9a-f]{6}$/i.test(accent || "") ? accent : DEFAULT;
  try { await chrome.action.setIcon({ imageData: { 16: draw(16, col), 24: draw(24, col), 32: draw(32, col), 48: draw(48, col) } }); } catch {}
}
chrome.runtime.onInstalled.addListener(apply);
chrome.runtime.onStartup.addListener(apply);
chrome.storage.onChanged.addListener((ch, area) => { if (area === "local" && ch.accent) apply(); });
apply();
