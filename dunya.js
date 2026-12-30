// Muhafızların yürüdüğü kareli dünya: benzetim ve canlandırma.
"use strict";
const ACI = { UP: -90, RIGHT: 0, DOWN: 90, LEFT: 180 };
const YONLER = ["UP", "RIGHT", "DOWN", "LEFT"];
const YON_TR = { UP: "yukarı", RIGHT: "sağa", DOWN: "aşağı", LEFT: "sola" };

function dunyaOku(d) {
  const r = { w: 10, h: 10, altin: {}, duvar: new Set() };
  for (const p of (d || "10x10").split(";")) {
    if (p[0] === "c") { const [x, y, n] = p.slice(1).split(","); r.altin[x + "," + y] = +n; }
    else if (p[0] === "w") r.duvar.add(p.slice(1));
    else { const [w, h] = p.split("x"); r.w = +w; r.h = +h; }
  }
  return r;
}
// Sunucudan gelen iz: "M 0 3 1 RIGHT 0" satırları
const izOku = (t) => t.split("\n").filter(Boolean).map((l) => { const [k, id, x, y, yon, altin] = l.trim().split(" "); return { k, id: +id, x: +x, y: +y, yon, altin: +altin }; });
// Derslerdeki kısa gösterim: "N0,1,RIGHT,0 M M L"
function kisaIz(s) {
  let r; const z = [];
  for (const o of s.split(" ")) {
    if (o[0] === "N") { const [x, y, yon, altin] = o.slice(1).split(","); r = { id: 0, x: +x, y: +y, yon, altin: +altin }; }
    else if (o === "M") { r = { ...r, x: r.x + (r.yon === "RIGHT") - (r.yon === "LEFT"), y: r.y + (r.yon === "UP") - (r.yon === "DOWN") }; }
    else if (o === "L") r = { ...r, yon: YONLER[(YONLER.indexOf(r.yon) + 3) % 4] };
    else if (o === "P") r = { ...r, altin: r.altin - 1 };
    else if (o === "K") r = { ...r, altin: r.altin + 1 };
    z.push({ ...r, k: o[0] });
  }
  return z;
}
function benzet(iz, d) {
  const w = dunyaOku(d), s = { robotlar: [], ilk: [], altin: { ...w.altin }, sayac: { N: 0, M: 0, L: 0, P: 0, K: 0, X: 0 }, gezilen: new Set() };
  for (const e of iz) {
    s.sayac[e.k]++;
    if (e.k === "N") s.ilk[e.id] = e;
    s.robotlar[e.id] = e;
    s.gezilen.add(e.x + "," + e.y);
    const a = e.x + "," + e.y;
    if (e.k === "P") s.altin[a] = (s.altin[a] || 0) + 1;
    if (e.k === "K") s.altin[a]--;
  }
  return s;
}

class DunyaGorunumu {
  constructor(el, d, hedef = []) {
    this.el = el; this.hedef = hedef; this.zaman = null; this.kur(d);
  }
  kur(d) {
    this.dur(); this.d = d; this.w = dunyaOku(d);
    const B = 60, { w, h, duvar } = this.w;
    let kare = "", kaya = "", bayrak = "";
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const X = x * B, Y = (h - 1 - y) * B;
      kare += `<rect x="${X}" y="${Y}" width="${B}" height="${B}" fill="${(x + y) % 2 ? "#86c46a" : "#92ce74"}"/>`;
      if ((x * 7 + y * 13) % 5 === 1 && !duvar.has(x + "," + y)) kare += `<path d="M${X + 12} ${Y + 46}q2-8 0-10m5 10q0-7 4-11" stroke="#5fa04b" stroke-width="2.5" fill="none" stroke-linecap="round"/>`;
      if (duvar.has(x + "," + y)) kaya += `<g transform="translate(${X} ${Y})"><path d="M8 50Q4 30 18 22q4-12 18-10 14 0 14 16 8 10 2 22Z" fill="#8d95ad" stroke="#1c2340" stroke-width="3" stroke-linejoin="round"/><path d="M18 26q8-6 14-6M36 36l8 4" stroke="#c4cadb" stroke-width="3" fill="none" stroke-linecap="round"/></g>`;
    }
    for (const [x, y] of this.hedef) bayrak += `<g transform="translate(${x * B} ${(h - 1 - y) * B})"><rect x="5" y="5" width="50" height="50" rx="8" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="7 6"/><path d="M46 52V14" stroke="#1c2340" stroke-width="3" stroke-linecap="round"/><path d="M46 14l-18 6 18 7Z" fill="#c8303f" stroke="#1c2340" stroke-width="2.5" stroke-linejoin="round"/></g>`;
    let num = "";
    for (let x = 0; x < w; x++) num += `<text x="${x * B + 30}" y="${h * B + 21}">${x}</text>`;
    for (let y = 0; y < h; y++) num += `<text x="-15" y="${(h - 1 - y) * B + 35}">${y}</text>`;
    this.el.innerHTML = `<svg class="dunya" viewBox="-30 -5 ${w * B + 38} ${h * B + 35}" role="img" aria-label="${w} sütun ve ${h} satırlık dünya"><g>${kare}</g><rect width="${w * B}" height="${h * B}" fill="none" stroke="#1c2340" stroke-width="4" rx="3"/>${bayrak}${kaya}<g class="altinlar"></g><g class="robotlar"></g><g class="numara">${num}</g></svg>`;
    this.B = B; this.altin = { ...this.w.altin }; this.rob = {}; this.altinCiz();
  }
  altinCiz() {
    const { h } = this.w, B = this.B; let s = "";
    for (const [k, n] of Object.entries(this.altin)) if (n > 0) {
      const [x, y] = k.split(",").map(Number);
      s += `<g transform="translate(${x * B + 17} ${(h - 1 - y) * B + 43})"><circle r="11" fill="#f5b82e" stroke="#1c2340" stroke-width="3"/><circle r="5.5" fill="none" stroke="#b97a10" stroke-width="2"/>${n > 1 ? `<text class="adet" x="17" y="6">${n}</text>` : ""}</g>`;
    }
    this.el.querySelector(".altinlar").innerHTML = s;
  }
  adim(e) {
    const B = this.B, h = this.w.h; let r = this.rob[e.id];
    if (!r) {
      const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
      g.setAttribute("class", "robot");
      g.innerHTML = `<g class="ok"><path d="M23 -7l10 7-10 7Z" fill="#fff" stroke="#1c2340" stroke-width="2.5" stroke-linejoin="round"/></g>${muhafizCiz(e.id)}<g class="kese"></g>`;
      this.el.querySelector(".robotlar").append(g);
      r = this.rob[e.id] = { g, aci: ACI[e.yon], ok: g.querySelector(".ok"), kese: g.querySelector(".kese") };
    } else if (e.k === "L") r.aci -= 90;
    r.g.style.transform = `translate(${e.x * B + 30}px, ${(h - 1 - e.y) * B + 30}px)`;
    r.ok.style.transform = `rotate(${r.aci}deg)`;
    r.kese.innerHTML = e.altin ? `<circle cx="17" cy="-17" r="10" fill="#f5b82e" stroke="#1c2340" stroke-width="2.5"/><text x="17" y="-12.5">${e.altin}</text>` : "";
    r.g.classList.toggle("carpti", e.k === "X");
    const a = e.x + "," + e.y;
    if (e.k === "P") { this.altin[a] = (this.altin[a] || 0) + 1; this.altinCiz(); ses("altin"); }
    if (e.k === "K") { this.altin[a]--; this.altinCiz(); ses("altin"); }
    if (e.k === "X") ses("hata");
  }
  oynat(iz, hiz = 330) {
    this.kur(this.d);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) hiz = Math.min(hiz, 60);
    const ms = Math.max(45, Math.min(hiz, 9000 / Math.max(1, iz.length)));
    this.el.style.setProperty("--adim", ms * 0.85 + "ms");
    return new Promise((bitti) => {
      let i = 0; this.bitir = bitti;
      const tik = () => { if (i >= iz.length || !this.el.isConnected) { this.zaman = null; return bitti(); } this.adim(iz[i++]); this.zaman = setTimeout(tik, ms); };
      tik();
    });
  }
  dur() { clearTimeout(this.zaman); this.zaman = null; if (this.bitir) { this.bitir(); this.bitir = null; } }
}
