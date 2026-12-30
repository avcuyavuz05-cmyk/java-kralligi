// Racket'in FOP dersinde kullanılan başlangıç dilinin küçük bir yorumlayıcısı.
"use strict";
const Racket = (() => {
  class Sembol { constructor(a) { this.a = a; } }
  class Hata extends Error { constructor(m, satir) { super(m); this.satir = satir; } }
  const BOS = null, cons = (a, b) => ({ bas: a, kuyruk: b }), cift = (x) => x !== null && typeof x === "object" && "bas" in x;
  const dizi = (l) => { const r = []; while (cift(l)) { r.push(l.bas); l = l.kuyruk; } return r; };
  const liste = (a) => a.reduceRight((k, b) => cons(b, k), BOS);
  const mut = (a) => (a < 0n ? -a : a), obeb = (a, b) => { while (b) [a, b] = [b, a % b]; return mut(a); };
  // Tam sayı bölmeleri Racket'te kesir verir, bu yüzden kesirler ayrı tutulur.
  class Kesir { constructor(p, q) { this.p = p; this.q = q; } }
  const kes = (p, q) => { if (!q) throw new Hata("/: sıfıra bölme"); if (q < 0) { p = -p; q = -q; } const g = obeb(p, q) || 1n; return q / g === 1n ? p / g : new Kesir(p / g, q / g); };
  class Ondalik { constructor(n) { this.n = n; } }
  const tamMi = (x) => typeof x === "bigint";
  const sayiMi = (x) => tamMi(x) || x instanceof Kesir || x instanceof Ondalik;
  const deger = (x) => tamMi(x) ? Number(x) : x instanceof Kesir ? Number(x.p) / Number(x.q) : x.n;
  // Sonlu ondalık açılımı olan kesirler, Racket'in ders dillerindeki gibi ondalık yazılır: 7/2 yerine 3.5
  const kesirYaz = (x) => { let q = x.q, n = 0; for (const b of [2n, 5n]) { let k = 0; while (q % b === 0n) { q /= b; k++; } n = Math.max(n, k); } if (q !== 1n) return `${x.p}/${x.q}`; const s = String(mut(x.p) * 10n ** BigInt(n) / x.q).padStart(n + 1, "0"); return (x.p < 0n ? "-" : "") + s.slice(0, -n) + "." + s.slice(-n); };
  const fark = (a, b) => { if (a instanceof Ondalik || b instanceof Ondalik) return deger(a) - deger(b); const [p, q] = pq(a), [r, s] = pq(b), d = p * s - r * q; return d < 0n ? -1 : d > 0n ? 1 : 0; };
  const pq = (x) => x instanceof Kesir ? [x.p, x.q] : [x, 1n];
  const yaz = (x, ic = false) => x === true ? "#true" : x === false ? "#false" : x === BOS ? "'()" : typeof x === "string" ? JSON.stringify(x) : x instanceof Kesir ? kesirYaz(x) : x instanceof Ondalik ? `#i${Number.isInteger(x.n) ? x.n + ".0" : x.n}` : x instanceof Sembol ? (ic ? "" : "'") + x.a : cift(x) ? `(list ${dizi(x).map((y) => yaz(y)).join(" ")})` : typeof x === "object" && x.yapi ? `(make-${x.yapi} ${x.d.map((y) => yaz(y)).join(" ")})` : typeof x === "object" && x.islev ? `(lambda (${x.p.join(" ")}) ...)` : typeof x === "function" ? x.ad : String(x);
  const esit = (a, b) => sayiMi(a) && sayiMi(b) ? fark(a, b) === 0 && (a instanceof Ondalik) === (b instanceof Ondalik) : yaz(a) === yaz(b) && !(a?.islev);

  const ATLA = {};
  function oku(s) {
    const t = []; let i = 0, sat = 1;
    while (i < s.length) {
      const c = s[i];
      if (c === "\n") { sat++; i++; } else if (/\s/.test(c)) i++;
      else if (c === "#" && s[i + 1] === "|") { let j = i + 2, d = 1; while (d && j < s.length) { if (s.startsWith("|#", j)) { d--; j += 2; } else if (s.startsWith("#|", j)) { d++; j += 2; } else j++; } if (d) throw new Hata("#| ile açılan yorum |# ile kapanmadı.", sat); sat += s.slice(i, j).split("\n").length - 1; i = j; }
      else if (c === "#" && s[i + 1] === ";") { t.push({ t: "#;", sat }); i += 2; }
      else if (s.startsWith("#lang", i)) { while (i < s.length && s[i] !== "\n") i++; }
      else if (c === ";") { while (i < s.length && s[i] !== "\n") i++; }
      else if ("()[]'".includes(c)) { t.push({ t: c === "[" ? "(" : c === "]" ? ")" : c, sat }); i++; }
      else if (c === "\"") { let j = i + 1, o = ""; while (j < s.length && s[j] !== "\"") { if (s[j] === "\\") j++; o += s[j++]; } if (j >= s.length) throw new Hata("Metnin kapanış tırnağı eksik.", sat); t.push({ m: o, sat }); i = j + 1; }
      else { let j = i; while (j < s.length && !/[\s()[\]";']/.test(s[j])) j++; t.push({ a: s.slice(i, j), sat }); i = j; }
    }
    let k = 0;
    const atom = (x) => { const a = x.a; if (/^#i[+-]?(\d+|\d*\.\d+|\d+\/\d+)$/.test(a)) return new Ondalik(deger(atom({ a: a.slice(2), sat: x.sat }))); if (/^[+-]?\d+$/.test(a)) return BigInt(a); if (/^[+-]?\d+\/\d+$/.test(a)) { const [p, q] = a.split("/").map(BigInt); return kes(p, q); } if (/^[+-]?\d*\.\d+$/.test(a)) { const [b, o] = a.replace(/^[+-]/, "").split("."); return kes(BigInt(b + o) * (a[0] === "-" ? -1n : 1n), 10n ** BigInt(o.length)); } if (/^#(t|true)$/.test(a)) return true; if (/^#(f|false)$/.test(a)) return false; const y = new Sembol(a); y.sat = x.sat; return y; };
    const ifade = () => {
      const x = t[k++]; if (!x) throw new Hata("Kod bitti ama bir parantez kapanmadı.", sat);
      if (x.t === "#;") { ifade(); return ATLA; }
      if (x.t === "'") return Object.assign([new Sembol("quote"), ifade()], { sat: x.sat });
      if (x.t === "(") { const l = []; l.sat = x.sat; while (true) { if (k >= t.length) throw new Hata(`${x.sat}. satırda açılan parantez kapanmadı.`, x.sat); if (t[k].t === ")") { k++; return l; } const y = ifade(); if (y !== ATLA) l.push(y); } }
      if (x.t === ")") throw new Hata("Fazladan bir ) var.", x.sat);
      return "m" in x ? { metin: x.m } : atom(x);
    };
    const r = []; while (k < t.length) { const y = ifade(); if (y !== ATLA) r.push(y); } return r;
  }

  const sayi = (ad, a) => a.forEach((x) => { if (!sayiMi(x)) throw new Hata(`${ad}: sayı bekliyordu, ${yaz(x)} geldi.`); });
  const say = (ad, a, n, m = n) => { if (a.length < n || a.length > m) throw new Hata(`${ad}: ${n === m ? n : n + " ya da daha çok"} değer bekliyordu, ${a.length} tane geldi.`); };
  const hesap = (ad, tam, ond) => (...a) => { sayi(ad, a); say(ad, a, 1, 99); if (a.some((x) => x instanceof Ondalik)) return new Ondalik(a.map(deger).reduce(ond)); if (a.length === 1) return ad === "-" ? tam(0n, a[0]) : ad === "/" ? tam(1n, a[0]) : a[0]; return a.reduce(tam); };
  const kars = (ad, f) => (...a) => { sayi(ad, a); say(ad, a, 2, 99); return a.every((x, i) => !i || f(fark(a[i - 1], x), 0)); };
  const tekL = (ad, f) => (...a) => { say(ad, a, 1); if (!cift(a[0])) throw new Hata(`${ad}: boş olmayan bir liste bekliyordu, ${yaz(a[0])} geldi.`); return f(a[0]); };
  const lis = (ad, l) => { if (l !== BOS && !cift(l)) throw new Hata(`${ad}: liste bekliyordu, ${yaz(l)} geldi.`); return dizi(l); };
  const tamS = (ad, f) => (...a) => { say(ad, a, 2); if (!a.every(tamMi)) throw new Hata(`${ad}: tam sayı bekliyordu.`); if (!a[1]) throw new Hata(`${ad}: sıfıra bölme`); return f(...a); };

  function calistir(kaynak, denemeler = []) {
    const cikti = []; let adim = 0, satir = 1, basla = Date.now();
    const G = new Map();
    const tanim = (ad, f) => { f.ad = ad; G.set(ad, f); };
    const uygula = (f, a) => {
      if (typeof f === "function") { if (f.length && a.length !== f.length) say(f.ad, a, f.length); return f(...a); }
      if (f?.islev) return hesapla(f.g, baglan(f, a));
      throw new Hata(`Parantezden sonra bir fonksiyon gelmeli, ${yaz(f)} geldi.`);
    };
    const baglan = (f, a) => { if (a.length !== f.p.length) throw new Hata(`${f.ad || "lambda"}: ${f.p.length} değer bekliyordu, ${a.length} tane geldi.`); const o = new Map(f.p.map((p, i) => [p, a[i]])); o.ust = f.o; return o; };
    const tamIste = (ad, x) => { if (!tamMi(x)) throw new Hata(`${ad}: tam sayı bekliyordu, ${yaz(x)} geldi.`); return x; };
    tanim("+", hesap("+", (a, b) => { const [p, q] = pq(a), [r, s] = pq(b); return kes(p * s + r * q, q * s); }, (a, b) => a + b)); G.set("+", Object.assign((...a) => a.length ? hesap("+", (x, y) => { const [p, q] = pq(x), [r, s] = pq(y); return kes(p * s + r * q, q * s); }, (x, y) => x + y)(...a) : 0n, { ad: "+" }));
    G.set("*", Object.assign((...a) => a.length ? hesap("*", (x, y) => { const [p, q] = pq(x), [r, s] = pq(y); return kes(p * r, q * s); }, (x, y) => x * y)(...a) : 1n, { ad: "*" }));
    tanim("-", hesap("-", (a, b) => { const [p, q] = pq(a), [r, s] = pq(b); return kes(p * s - r * q, q * s); }, (a, b) => a - b));
    tanim("/", hesap("/", (a, b) => { const [p, q] = pq(a), [r, s] = pq(b); return kes(p * s, q * r); }, (a, b) => a / b));
    for (const [ad, f] of [["=", (a, b) => a === b], ["<", (a, b) => a < b], [">", (a, b) => a > b], ["<=", (a, b) => a <= b], [">=", (a, b) => a >= b]]) tanim(ad, kars(ad, f));
    tanim("modulo", tamS("modulo", (a, b) => ((a % b) + b) % b)); tanim("remainder", tamS("remainder", (a, b) => a % b)); tanim("quotient", tamS("quotient", (a, b) => a / b));
    tanim("sqr", (x) => { sayi("sqr", [x]); return G.get("*")(x, x); }); tanim("sqrt", (x) => { sayi("sqrt", [x]); if (deger(x) < 0) throw new Hata("sqrt: bu oyunda eksi sayının karekökü yok."); const kok = (n) => { let r = BigInt(Math.floor(Math.sqrt(Number(n)))); while (r * r > n) r--; while ((r + 1n) * (r + 1n) <= n) r++; return r * r === n ? r : null; }; if (!(x instanceof Ondalik)) { const [p, q] = pq(x), a = kok(p), b = kok(q); if (a !== null && b !== null) return kes(a, b); } return new Ondalik(Math.sqrt(deger(x))); });
    tanim("abs", (x) => { sayi("abs", [x]); return deger(x) < 0 ? G.get("-")(x) : x; }); tanim("add1", (x) => G.get("+")(x, 1n)); tanim("sub1", (x) => G.get("-")(x, 1n));
    for (const [ad, f] of [["max", (a, b) => fark(a, b) >= 0 ? a : b], ["min", (a, b) => fark(a, b) <= 0 ? a : b]]) tanim(ad, (...a) => { sayi(ad, a); say(ad, a, 1, 99); return a.reduce(f); });
    tanim("not", (x) => { if (typeof x !== "boolean") throw new Hata("not: doğru ya da yanlış bekliyordu."); return !x; });
    for (const [ad, f] of [["even?", (x) => tamIste("even?", x) % 2n === 0n], ["odd?", (x) => tamIste("odd?", x) % 2n !== 0n], ["zero?", (x) => deger(x) === 0], ["positive?", (x) => deger(x) > 0], ["negative?", (x) => deger(x) < 0]]) tanim(ad, (x) => { sayi(ad, [x]); return f(x); });
    tanim("number?", sayiMi); tanim("integer?", (x) => tamMi(x) || (x instanceof Ondalik && Number.isInteger(x.n))); tanim("string?", (x) => typeof x === "string"); tanim("boolean?", (x) => typeof x === "boolean"); tanim("symbol?", (x) => x instanceof Sembol); tanim("list?", (x) => x === BOS || cift(x));
    tanim("empty?", (x) => x === BOS); tanim("null?", (x) => x === BOS); tanim("cons?", cift); tanim("equal?", esit); for (const [ad, tur, f] of [["symbol=?", "sembol", (x) => x instanceof Sembol], ["string=?", "metin", (x) => typeof x === "string"], ["boolean=?", "boolean", (x) => typeof x === "boolean"]]) tanim(ad, (...a) => { say(ad, a, 2, 99); a.forEach((x) => { if (!f(x)) throw new Hata(`${ad}: ${tur} bekliyordu, ${yaz(x)} geldi.`); }); return a.every((x) => esit(a[0], x)); });
    tanim("cons", (...a) => { say("cons", a, 2); if (a[1] !== BOS && !cift(a[1])) throw new Hata(`cons: ikinci değer liste olmalı, ${yaz(a[1])} geldi.`); return cons(...a); });
    tanim("list", (...a) => liste(a)); for (const n of ["first", "car"]) tanim(n, tekL(n, (l) => l.bas)); for (const n of ["rest", "cdr"]) tanim(n, tekL(n, (l) => l.kuyruk));
    tanim("second", (l) => { const d = lis("second", l); if (d.length < 2) throw new Hata("second: en az iki elemanlı liste gerekir."); return d[1]; });
    tanim("length", (l) => BigInt(lis("length", l).length)); tanim("reverse", (l) => liste(lis("reverse", l).reverse())); tanim("append", (...a) => liste(a.flatMap((l) => lis("append", l)))); tanim("member?", (x, l) => lis("member?", l).some((y) => esit(x, y)));
    tanim("list-ref", (l, i) => { const d = lis("list-ref", l); if (!tamMi(i) || !(Number(i) in d)) throw new Hata("list-ref: listede bu sıra yok."); return d[Number(i)]; });
    tanim("string-append", (...a) => { if (a.some((x) => typeof x !== "string")) throw new Hata("string-append: metin bekliyordu."); return a.join(""); }); tanim("string-length", (s) => { if (typeof s !== "string") throw new Hata("string-length: metin bekliyordu."); return BigInt(s.length); }); tanim("number->string", (x) => { sayi("number->string", [x]); return x instanceof Kesir ? `${x.p}/${x.q}` : yaz(x).replace(/^#i/, ""); });
    const mant = (ad, x) => { if (typeof x !== "boolean") throw new Hata(`${ad}: koşul doğru ya da yanlış olmalı, ${yaz(x)} geldi.`); return x; };
    tanim("filter", (f, l) => liste(lis("filter", l).filter((x) => mant("filter", uygula(f, [x])))));
    tanim("map", (...a) => { say("map", a, 2, 9); const [f, ...ls] = a; const d = ls.map((l) => lis("map", l)); if (d.some((x) => x.length !== d[0].length)) throw new Hata("map: listeler aynı uzunlukta olmalı."); return liste(d[0].map((_, i) => uygula(f, d.map((x) => x[i])))); });
    for (const ad of ["foldl", "foldr"]) tanim(ad, (...a) => { say(ad, a, 3, 9); const [f, b, ...ls] = a, d = ls.map((l) => lis(ad, l)); if (d.some((x) => x.length !== d[0].length)) throw new Hata(`${ad}: listeler aynı uzunlukta olmalı.`); let r = b; const n = d[0].length; for (let i = 0; i < n; i++) { const k = ad === "foldl" ? i : n - 1 - i; r = uygula(f, [...d.map((x) => x[k]), r]); } return r; });
    for (const [ad, i] of [["third", 2], ["fourth", 3]]) tanim(ad, (l) => { const d = lis(ad, l); if (d.length <= i) throw new Hata(`${ad}: en az ${i + 1} elemanlı liste gerekir.`); return d[i]; });
    tanim("expt", (x, n) => { sayi("expt", [x, n]); if (!tamMi(n) || x instanceof Ondalik) return new Ondalik(deger(x) ** deger(n)); if (mut(n) > 20000n) throw new Hata("expt: üs çok büyük."); const [p, q] = pq(x); return n < 0n ? kes(q ** -n, p ** -n) : kes(p ** n, q ** n); });
    const taban = (p, q) => { const r = p / q; return p % q !== 0n && p < 0n ? r - 1n : r; };
    for (const [ad, t, o] of [["floor", (p, q) => taban(p, q), Math.floor], ["ceiling", (p, q) => -taban(-p, q), Math.ceil], ["round", (p, q) => { const a = taban(2n * p + q, 2n * q); return (2n * p + q) % (2n * q) === 0n && a % 2n !== 0n ? a - 1n : a; }, (x) => { const r = Math.round(x); return Math.abs(x % 1) === 0.5 && r % 2 ? r - 1 : r; }]]) tanim(ad, (x) => { sayi(ad, [x]); return x instanceof Ondalik ? new Ondalik(o(x.n)) : t(...pq(x)); });
    tanim("exact->inexact", (x) => { sayi("exact->inexact", [x]); return new Ondalik(deger(x)); });
    tanim("member", (x, l) => lis("member", l).some((y) => esit(x, y))); tanim("remove", (x, l) => { const d = lis("remove", l), i = d.findIndex((y) => esit(x, y)); return liste(d.filter((_, k) => k !== i)); });
    for (const ad of ["assoc", "assq"]) tanim(ad, (x, l) => { for (const y of lis(ad, l)) { if (!cift(y)) throw new Hata(`${ad}: çiftlerden oluşan bir liste bekliyordu.`); if (esit(x, y.bas)) return y; } return false; });
    tanim("eq?", (a, b) => a === b || (a instanceof Sembol && b instanceof Sembol && a.a === b.a)); tanim("string<?", (a, b) => a < b);
    tanim("apply", (...a) => { say("apply", a, 2, 99); return uygula(a[0], [...a.slice(1, -1), ...lis("apply", a.at(-1))]); });
    tanim("sort", (l, f) => { const s = (d) => { if (d.length < 2) return d; const m = d.length >> 1, a = s(d.slice(0, m)), b = s(d.slice(m)), r = []; while (a.length && b.length) r.push(mant("sort", uygula(f, [b[0], a[0]])) ? b.shift() : a.shift()); return r.concat(a, b); }; return liste(s(lis("sort", l))); });
    for (const [ad, k] of [["argmax", 1], ["argmin", -1]]) tanim(ad, (f, l) => { const d = lis(ad, l); if (!d.length) throw new Hata(`${ad}: boş olmayan bir liste bekliyordu.`); let e = d[0], v = uygula(f, [e]); for (const x of d.slice(1)) { const w = uygula(f, [x]); if (fark(w, v) * k > 0) { e = x; v = w; } } return e; });
    tanim("range", (...a) => { say("range", a, 1, 3); if (!a.every(tamMi)) throw new Hata("range: tam sayı bekliyordu."); const [b, s, d] = a.length === 1 ? [0n, a[0], 1n] : [a[0], a[1], a[2] ?? 1n]; if (!d) throw new Hata("range: adım 0 olamaz."); const r = []; for (let x = b; d > 0n ? x < s : x > s; x += d) { if (r.length > 200000) throw new Hata("range: liste çok uzun."); r.push(x); } return liste(r); });
    tanim("andmap", (f, l) => lis("andmap", l).every((x) => uygula(f, [x]))); tanim("ormap", (f, l) => lis("ormap", l).some((x) => uygula(f, [x]))); tanim("build-list", (n, f) => liste(Array.from({ length: Number(tamIste("build-list", n)) }, (_, i) => uygula(f, [BigInt(i)]))));
    tanim("display", (x) => { cikti.push(typeof x === "string" ? x : yaz(x)); }); G.set("empty", BOS); G.set("null", BOS); G.set("true", true); G.set("false", false); G.set("pi", new Ondalik(Math.PI));
    const yerlesik = new Set(G.keys());
    const alinti = (x) => Array.isArray(x) ? liste(x.map(alinti)) : x && typeof x === "object" && "metin" in x ? x.metin : x;
    const ara = (ad, o) => { for (let c = o; c; c = c.ust) if (c.has(ad)) return c; return G.has(ad) ? G : null; };
    const islev = (p, g, o, ad) => { if (!p.every((x) => x instanceof Sembol)) throw new Hata("Parametreler isim olmalı."); if (new Set(p.map((x) => x.a)).size !== p.length) throw new Hata("Aynı parametre adı iki kez yazılmış."); return { islev: true, p: p.map((x) => x.a), g, o, ad }; };
    const tanimla = (x, o) => {
      const h = x[1]; let ad, d;
      if (Array.isArray(h)) { if (x.length !== 3) throw new Hata("define: gövde tek bir ifade olmalı."); ad = h[0]?.a; d = islev(h.slice(1), x[2], o === G ? null : o, ad); }
      else { if (!(h instanceof Sembol) || x.length !== 3) throw new Hata("define: (define isim değer) biçiminde yaz."); ad = h.a; if (o === G && yerlesik.has(ad)) throw new Hata(`${ad} Racket'te hazır var, başka isim ver.`); d = hesapla(x[2], o === G ? null : o); if (d?.islev && !d.ad) d.ad = ad; }
      if (o === G && G.has(ad)) throw new Hata(`${ad} zaten tanımlı.`);
      o.set(ad, d);
    };
    const yapiTanimla = (x) => {
      if (x.length !== 3 || !(x[1] instanceof Sembol) || !Array.isArray(x[2])) throw new Hata("define-struct: (define-struct isim (alan alan)) biçiminde yaz.");
      const ad = x[1].a, al = x[2].map((y) => y.a), koy = (n, f) => { if (G.has(n)) throw new Hata(`${n} zaten tanımlı.`); tanim(n, f); };
      koy("make-" + ad, (...a) => { say("make-" + ad, a, al.length); return { yapi: ad, d: a }; }); koy(ad + "?", (y) => y?.yapi === ad);
      al.forEach((n, i) => koy(`${ad}-${n}`, (y) => { if (y?.yapi !== ad) throw new Hata(`${ad}-${n}: bir ${ad} bekliyordu, ${yaz(y)} geldi.`); return y.d[i]; }));
    };
    // Kuyruk çağrıları döngüyle işlenir, uzun özyinelemeler yığını taşırmaz.
    function hesapla(x, o) {
      while (true) {
        if ((++adim & 4095) === 0 && Date.now() - basla > 3000) throw new Hata("Program çok uzun sürdü. Özyineleme hiç bitmiyor olabilir.");
        if (x instanceof Sembol) { satir = x.sat || satir; const c = ara(x.a, o); if (!c) throw new Hata(`${x.a}: bu isim tanımlı değil.`); return c.get(x.a); }
        if (!Array.isArray(x)) return x && typeof x === "object" && "metin" in x ? x.metin : x;
        satir = x.sat || satir; if (!x.length) throw new Hata("Boş parantez olmaz. Boş liste için empty yaz.");
        const h = x[0] instanceof Sembol && !(o && ara(x[0].a, o) !== G && ara(x[0].a, o)) ? x[0].a : null;
        if (h === "quote") return alinti(x[1]);
        if (h === "if") { if (x.length !== 4) throw new Hata("if üç parça ister: koşul, doğruysa, yanlışsa."); x = mant("if", hesapla(x[1], o)) ? x[2] : x[3]; continue; }
        if (h === "cond") { let b = null; for (const k of x.slice(1)) { if (Array.isArray(k) && k[0]?.a === "else" && k !== x[x.length - 1]) throw new Hata("cond: else kolu en sonda olmalı."); if (!Array.isArray(k) || k.length !== 2) throw new Hata("cond: her kol [koşul sonuç] biçiminde olmalı."); if (k[0] instanceof Sembol && k[0].a === "else" || mant("cond", hesapla(k[0], o))) { b = k; break; } } if (!b) throw new Hata("cond: hiçbir koşul doğru çıkmadı. else kolu ekle."); x = b[1]; continue; }
        if (h === "and" || h === "or") { if (x.length < 3) throw new Hata(`${h}: en az iki parça ister.`); let r = h === "and"; for (const y of x.slice(1)) { r = mant(h, hesapla(y, o)); if (r !== (h === "and")) break; } return r; }
        if (h === "lambda" || h === "λ") { if (!Array.isArray(x[1]) || x.length !== 3) throw new Hata("lambda: (lambda (x) gövde) biçiminde yaz."); return islev(x[1], x[2], o); }
        if (h === "let" || h === "let*" || h === "letrec") { if (x.length !== 3 || !Array.isArray(x[1]) || !x[1].every((y) => Array.isArray(y) && y.length === 2 && y[0] instanceof Sembol)) throw new Hata(`${h}: (${h} ([isim değer]) gövde) biçiminde yaz.`); const y = new Map(); y.ust = o; for (const [n, d] of x[1]) y.set(n.a, hesapla(d, h === "let" ? o : y)); x = x[2]; o = y; continue; }
        if (h === "local") { if (x.length !== 3 || !Array.isArray(x[1]) || !x[1].every((y) => Array.isArray(y) && y[0]?.a === "define")) throw new Hata("local: (local [(define ...)] gövde) biçiminde yaz."); const y = new Map(); y.ust = o; for (const d of x[1]) tanimla(d, y); x = x[2]; o = y; continue; }
        if (h === "define") throw new Hata("define yalnızca en dışta ya da local içinde olabilir.");
        const f = hesapla(x[0], o), a = x.slice(1).map((y) => hesapla(y, o)); satir = x.sat || satir;
        if (f?.islev) { o = baglan(f, a); x = f.g; continue; }
        return uygula(f, a);
      }
    }
    const kontrol = (x) => {
      const sar = (s) => { try { return hesapla(s, null); } catch (e) { if (e instanceof Hata) return e; throw e; } };
      const g = sar(x[1]), h = x[0].a;
      if (h === "check-error") return g instanceof Hata ? null : `check-error: hata bekleniyordu, ${yaz(g)} geldi.`;
      if (g instanceof Hata) return `${h}: ${g.message}`;
      const b = hesapla(x[2], null), ok = h === "check-within" ? Math.abs(deger(g) - deger(b)) <= deger(hesapla(x[3], null)) : esit(g, b);
      return ok ? null : `${h}: beklenen ${yaz(b)}, gelen ${yaz(g)}.`;
    };
    const sonuc = { out: "", hata: null, denemeler: [] };
    try {
      const sonra = [];
      for (const x of oku(kaynak)) {
        satir = x?.sat || satir; const h = Array.isArray(x) && x[0] instanceof Sembol ? x[0].a : null;
        if (h === "require") continue; if (h === "define") tanimla(x, G); else if (h === "define-struct") yapiTanimla(x); else if (/^check-/.test(h || "")) sonra.push(x); else { const d = hesapla(x, null); if (d !== undefined) cikti.push(yaz(d)); }
      }
      if (sonra.length) { const k = sonra.map((x) => { satir = x.sat; return kontrol(x); }); k.filter(Boolean).forEach((m) => cikti.push(m)); if (!k.some(Boolean)) cikti.push(`${sonra.length} check geçti.`); }
      for (const [ifade, bek] of denemeler) {
        basla = Date.now(); let g; try { g = hesapla(oku(ifade)[0], null); } catch (e) { sonuc.denemeler.push({ ok: false, fark: `${ifade} hata verdi: ${e instanceof RangeError ? "özyineleme çok derin" : e.message}` }); continue; }
        const b = hesapla(oku(bek)[0], null); sonuc.denemeler.push({ ok: esit(g, b), fark: `${ifade} için beklenen ${yaz(b)}, gelen ${yaz(g)}` });
      }
    } catch (e) { if (!(e instanceof Hata) && !(e instanceof RangeError)) throw e; sonuc.hata = { satir: e.satir || satir, m: e instanceof RangeError ? "Özyineleme çok derine indi. Önce durma koşulunu kontrol et. Koşul doğruysa bu oyunun sınırıdır: gerçek Racket daha derine inebilir." : e.message }; }
    sonuc.out = cikti.join("\n"); return sonuc;
  }
  // Kendi adını gövdesinde kullanan bir (define ...) var mı?
  const gecer = (x, ad) => Array.isArray(x) ? x.some((y) => gecer(y, ad)) : x instanceof Sembol && x.a === ad;
  function ozyineli(src) {
    let r; try { r = oku(src); } catch { return false; }
    return r.some((x) => { if (!Array.isArray(x) || x[0]?.a !== "define") return false; const b = Array.isArray(x[1]) ? x[1][0] : x[1]; return b instanceof Sembol && gecer(x.slice(2), b.a); });
  }
  return { calistir, ozyineli };
})();
