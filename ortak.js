// 3. bölgeden itibaren görev dosyalarının ortak yardımcıları.
"use strict";
const GARNIZON = [20, 70, 130, 180, 230, 280, 330, 380, 430, 480, 530, 590];
function hazirla(i, x) { Object.assign(BOLGELER[i], { garnizon: GARNIZON[i], odul: 150 + 100 * i, enazYan: 4, hazir: true }, x); }
const D = (b, p, kod, de, tr, ek = {}) => ({ b, p: [].concat(p), kod, terim: [de, tr], ...ek });
const S = (s, o, d, n) => ({ s, o, d, n });
// Ana metotlu tek dosyalık program: P("Liman", "metotlar", "main gövdesi")
const girinti = (s, n) => s.split("\n").map((x) => (x.trim() ? " ".repeat(n) + x : x)).join("\n");
const P = (ad, uye, ana) => `public class ${ad} {\n${uye ? girinti(uye, 4) + "\n\n" : ""}    public static void main(String[] args) {\n${girinti(ana, 8)}\n    }\n}\n`;
// Gizli Java testi: gövde Deneme sınıfının main'i olur
const T = (govde, siniflar = "") => `import java.util.*;\nimport java.util.function.*;\nimport java.util.stream.*;\nimport java.io.*;\nimport java.nio.file.*;\n${siniflar}\nclass Deneme extends Sinav {\n    public static void main(String[] args) throws Exception {\n${govde}\n    }\n}\n`;
const kaynakta = (ad, re) => ({ ad, ok: (c) => re.test(temiz(c.src)) });
const kaynaktaYok = (ad, re) => ({ ad, ok: (c) => !re.test(temiz(c.src)) });
const diziKoy = (ad, tip, lit) => (s) => degistir(s, new RegExp(`(\\b${tip.replace(/[[\]]/g, "\\$&")}\\s+${ad}\\s*=\\s*)[^;]+;`), `$1${lit};`);
const zincir = (...f) => (s) => f.reduce((x, g) => g(x), s);
function ekle(bolge, gorevler, devriye) {
  GOREVLER.push(...gorevler.map((g) => ({ konsol: true, dunya: "", kontrol: [], ...g, bolge })));
  DEVRIYE.push(...devriye.map(([g, s, o, d, n]) => ({ g, s, o, d, n })));
}
// Yorumların, metinlerin ve karakterlerin içini boşlukla doldurur; uzunluk ve satırlar aynı kalır.
const maskele = (src) => src.replace(/\/\*[\s\S]*?\*\/|\/\/.*|"""[\s\S]*?"""|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])+'/g, (x) => x.replace(/[^\n]/g, " "));
// Bir sınıfın metnini (gövdesiyle birlikte) f ile değiştirir.
function sinifDegis(src, ad, f) {
  const m = maskele(src), i = m.search(new RegExp(`\\bclass\\s+${ad}\\b`)); if (i < 0) return src;
  let d = 0; for (let k = m.indexOf("{", i); k >= 0 && k < m.length; k++) { if (m[k] === "{") d++; if (m[k] === "}" && --d === 0) return src.slice(0, i) + f(src.slice(i, k + 1)) + src.slice(k + 1); }
  return src;
}
