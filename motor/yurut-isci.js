// Yürütme işçisi: tek bir programı çalıştırır. Sonsuz döngüde dışarıdan kapatılır.
import { load } from "./compiler.wasm-runtime.js";
import { yurut } from "./cekirdek.js";
Error.stackTraceLimit = 60;
const cozucu = { enabled: true, path: new URL("cozucu.wasm", import.meta.url).href, infoLocation: "embedded" };
onmessage = async ({ data }) => {
  postMessage({ basladi: true });
  try { postMessage({ y: await yurut(load, data, { cozucu }) }); } catch (e) { postMessage({ hata: String(e?.message || e) }); }
};
postMessage({ hazir: true });
