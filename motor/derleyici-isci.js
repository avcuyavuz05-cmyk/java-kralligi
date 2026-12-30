// Derleyici işçisi: motoru indirir, oyuncunun kodunu WebAssembly'ye çevirir.
import { load } from "./compiler.wasm-runtime.js";
import { motorKur, arsivle } from "./cekirdek.js";
const adres = (f) => new URL(f, import.meta.url).href;
const BOY = { "compiler.wasm": 4858640, "compile-classlib-teavm.json": 1622938, "runtime-classlib-teavm.json": 12083837 };
const TOPLAM = Object.values(BOY).reduce((a, b) => a + b); let inen = 0;
async function indir(f) {
  const r = await fetch(adres(f)); if (!r.ok) throw new Error(f + " " + r.status);
  const p = []; let n = 0; const o = r.body.getReader();
  for (;;) { const { done, value } = await o.read(); if (done) break; p.push(value); n += value.length; inen += value.length; postMessage({ yuzde: Math.min(99, Math.round(inen / TOPLAM * 100)) }); }
  const b = new Uint8Array(n); let i = 0; for (const x of p) { b.set(x, i); i += x.length; } return new Int8Array(b.buffer);
}
const json = async (f) => { const r = await fetch(adres(f)); if (!r.ok) throw new Error(f + " " + r.status); return r.json(); };
const kur = (async () => {
  const [derleyici, sdk, kitaplik, java] = await Promise.all([...Object.keys(BOY).map(indir), json("oyun-java.json")]);
  const ac = (b) => arsivle(JSON.parse(new TextDecoder().decode(b)));
  const h = await motorKur(load, { derleyici, sdk: await ac(sdk), kitaplik: await ac(kitaplik) }, Object.fromEntries(java));
  // Isınma: ilk derleme yavaştır, oyuncu beklemesin
  await h({ code: "import fopbot.*;\npublic class Isin { public static void main(String[] a) { System.out.println(new Robot(0, 0).getX()); } }", world: "10x10" });
  postMessage({ hazir: true }); return h;
})();
kur.catch((e) => postMessage({ bozuk: String(e?.message || e) }));
onmessage = async ({ data: { no, is } }) => {
  try { const y = await (await kur)(is); postMessage({ no, y }, y.wasm ? [y.wasm.buffer] : []); }
  catch (e) { postMessage({ no, hata: String(e?.message || e) }); }
};
