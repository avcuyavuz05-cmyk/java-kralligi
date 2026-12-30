// Java motoruyla oyun arasındaki köprü: Mac sürümündeki yerel sunucunun yerini tutar.
"use strict";
const Motor = (() => {
  const SURE = 6000, bekle = new Map(); let d = null, no = 0, hazir = false, yuzde = 0, bozuk = "", yedekte = null;
  const kullanici = (m) => Object.assign(new Error(m), { kullanici: m });
  const isci = (f) => new Worker(new URL("motor/" + f, document.baseURI), { type: "module" });
  // WebAssembly GC gerekir: Chrome 119, Firefox 120, Safari 18.2 ve sonrası
  const destek = () => { try { return WebAssembly.validate(new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 5, 1, 95, 1, 120, 0])); } catch { return false; } };
  const goster = () => { const b = document.querySelector("#motordurum"); if (b) { b.hidden = hazir && !bozuk; b.textContent = bozuk || yuzde < 99 ? `Java motoru iniyor: %${yuzde}` : "Java motoru hazırlanıyor"; } };
  function cok(m) { bozuk = m; for (const [, r] of bekle) r.red(kullanici(m)); bekle.clear(); d?.terminate(); d = null; goster(); }
  function kur() {
    if (d) return; bozuk = "";
    if (!destek()) return cok("Bu tarayıcı Java motorunu çalıştıramıyor. Telefonunu ya da tarayıcını güncelle: iPhone'da iOS 18.2, Android'de ve bilgisayarda güncel Chrome gerekir.");
    try { d = isci("derleyici-isci.js"); } catch { return cok("Java motoru başlatılamadı. Sayfayı yenileyip yeniden dene."); }
    d.onmessage = ({ data: m }) => {
      if (m.yuzde !== undefined) { yuzde = m.yuzde; return goster(); }
      if (m.hazir) { hazir = true; return goster(); }
      if (m.bozuk) { console.error(m.bozuk); return cok("Java motoru indirilemedi. Bağlantını kontrol edip yeniden dene."); }
      const r = bekle.get(m.no); bekle.delete(m.no); m.hata ? (console.error(m.hata), r?.red(new Error(m.hata))) : r?.coz(m.y);
    };
    d.onerror = (e) => { console.error(e.message); cok("Java motoru başlatılamadı. Sayfayı yenileyip yeniden dene."); };
    goster();
  }
  const derle = (is) => new Promise((coz, red) => { kur(); if (!d) return red(kullanici(bozuk)); bekle.set(++no, { coz, red }); d.postMessage({ no, is }); });
  const yurut = (wasm) => new Promise((coz, red) => {
    const w = yedekte || isci("yurut-isci.js"); yedekte = null; let s;
    const bit = (f, x) => { clearTimeout(s); w.terminate(); yedekte ||= isci("yurut-isci.js"); f(x); };
    w.onmessage = ({ data: m }) => { if (m.basladi) s = setTimeout(() => bit(coz, { out: "", err: "", timeout: true, exit: 137, trace: "" }), SURE); else if (m.y) bit(coz, m.y); else if (m.hata) bit(red, new Error(m.hata)); };
    w.onerror = (e) => bit(red, new Error(e.message)); w.postMessage(wasm, [wasm.buffer]);
  });
  return {
    kur, hazir: () => hazir,
    async calistir(is) {
      const y = await derle(is);
      if (y.eksik) { console.warn(y.eksik); throw kullanici("Kodun, linkle açılan sürümde bulunmayan bir Java kütüphanesi kullanıyor. Görevi dersteki sınıflarla çözmeyi dene."); }
      return y.wasm ? yurut(y.wasm) : y;
    },
  };
})();
