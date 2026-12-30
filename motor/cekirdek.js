// Java motorunun çekirdeği: kaynağı tarayıcıda derler, WebAssembly'ye çevirir.
// Derleyici: TeaVM ve OpenJDK javac (lisanslar LISANS.txt içinde).
const maskele = (src) => src.replace(/\/\*[\s\S]*?\*\/|\/\/.*|"""[\s\S]*?"""|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])+'/g, (x) => x.replace(/[^\n]/g, " "));
const jq = (s) => JSON.stringify(s).replace(/[\u0080-\uffff]/g, (c) => "\\u" + c.charCodeAt(0).toString(16).padStart(4, "0"));

// En dıştaki sınıfların adları ve gövdeleri
function siniflar(m) {
  const r = []; let d = 0, bas = 0, ad = "";
  for (let i = 0; i < m.length; i++) {
    if (m[i] === "{") { if (d++ === 0) { ad = (m.slice(bas, i).match(/\b(?:class|record|enum|interface)\s+([\p{L}_$][\p{L}\p{N}_$]*)/u) || [])[1]; bas = i + 1; } }
    else if (m[i] === "}" && --d === 0) { if (ad) r.push({ ad, govde: m.slice(bas, i) }); bas = i + 1; }
    else if (m[i] === ";" && d === 0) bas = i + 1;
  }
  return r;
}
// JUnit yansıma kullanır; burada @Test metotlarını çağıran kod kaynaktan üretilir.
function testler(src) {
  let k = "";
  for (const { ad, govde } of siniflar(maskele(src))) {
    let d = 0, duz = ""; for (const c of govde) { if (c === "{") d++; if (d === 0) duz += c; if (c === "}" && --d === 0) duz += ";"; }
    const m = [...duz.matchAll(/((?:@[\w.]+(?:\s*\([^)]*\))?\s*)+)((?:(?:public|protected|private|static|final)\s+)*)void\s+([\p{L}_$][\p{L}\p{N}_$]*)\s*\(\s*\)/gu)]
      .map((x) => ({ et: x[1], ozel: /private/.test(x[2]), ad: x[3] })).filter((x) => !x.ozel);
    const var_ = (t) => m.filter((x) => new RegExp(`@(?:[\\w.]+\\.)?${t}\\b`).test(x.et));
    const t = var_("Test").filter((x) => !/@(?:[\w.]+\.)?Disabled\b/.test(x.et)); if (!t.length) continue;
    const cagir = (l, o) => `() -> { ${l.map((x) => `${o}.${x.ad}();`).join(" ")} }`;
    k += `if (c == ${ad}.class) { int kotu = 0; ${var_("BeforeAll").map((x) => `${ad}.${x.ad}();`).join(" ")}\n`
      + t.map((x) => `{ ${ad} o = new ${ad}(); kotu += Sinav.tek(${jq(x.ad)}, anlat, ${cagir(var_("BeforeEach"), "o")}, () -> o.${x.ad}(), ${cagir(var_("AfterEach"), "o")}); }`).join("\n")
      + `\n${var_("AfterAll").map((x) => `${ad}.${x.ad}();`).join(" ")} return kotu; }\n`;
  }
  return k && `Sinav.testler = (c, anlat) -> { try { ${k} return -1; } catch (Exception | Error e) { throw e; } catch (Throwable t) { throw new Exception(t); } };`;
}

// TeaVM derleyicisi hata kodunu vermez. Oyunun Türkçe açıklamaları koda baktığı için kod mesajdan bulunur.
const KODLAR = [
  [/^cannot find symbol/, "cant.resolve"], [/^(?:'.+'|<.+>), .+ expected$/, "expected3"], [/^(?:'.+'|<.+>) or .+ expected$/, "expected2"], [/ expected$/, "expected"],
  [/^reached end of file while parsing/, "premature.eof"], [/^missing return statement/, "missing.ret.stmt"], [/is not abstract and does not override abstract method/, "does.not.override.abstract"],
  [/attempting to assign weaker access privileges/, "override.weaker.access"], [/^method does not override or implement/, "method.does.not.override.superclass"], [/^unreported exception/, "unreported.exception.need.to.catch.or.throw"],
  [/ has \S+ access in /, "report.access"], [/^non-static .* cannot be referenced from a static context/, "non-static.cant.be.ref"], [/^unreachable statement/, "unreachable.stmt"], [/^initializer must be able to complete/, "initializer.must.be.able.to.complete.normally"],
  [/ is abstract; cannot be instantiated/, "abstract.cant.be.instantiated"], [/^local variables referenced from/, "cant.ref.non.effectively.final.var"], [/does not cover all possible input values/, "not.exhaustive"],
  [/^invalid method declaration/, "invalid.meth.decl.ret.type.req"], [/^bad operand types? /, "operator.cant.be.applied"], [/^cannot assign a value to/, "cant.assign.val.to.var"], [/^integer number too large/, "int.number.too.large"],
  [/^incompatible types/, "prob.found.req"], [/^not a statement/, "not.stmt"], [/^illegal start of/, "illegal.start.of.expr"], [/cannot be applied to|^no suitable|^cannot infer type arguments/, "cant.apply.symbol"],
  [/might not have been (?:initialized|assigned)/, "var.might.not.have.been.initialized"], [/is already defined in/, "already.defined"], [/^unclosed string/, "unclosed.str.lit"], [/^unclosed comment/, "unclosed.comment"],
  [/^illegal character/, "illegal.char"], [/should be declared in a file named/, "class.public.should.be.in.file"],
];
export const kodBul = (m) => { const x = /weaker access/.test(m) ? "attempting to assign weaker access privileges" : m.split("\n")[0], k = KODLAR.find(([r]) => r.test(x)); return k ? "compiler.err." + k[1] : ""; };

// Kitaplık JSON'unu ([yol, base64] satırları) TeaVM'in beklediği gzip'li arşive çevirir.
export async function arsivle(liste) {
  const p = [], kod = new TextEncoder();
  for (const [yol, b64] of liste) {
    const ad = kod.encode(yol), s = atob(b64), v = new Uint8Array(2 + ad.length + 4 + s.length), g = new DataView(v.buffer);
    g.setUint16(0, ad.length); v.set(ad, 2); g.setUint32(2 + ad.length, s.length);
    for (let i = 0, k = 6 + ad.length; i < s.length; i++) v[k + i] = s.charCodeAt(i);
    p.push(v);
  }
  return new Int8Array(await new Response(new Blob(p).stream().pipeThrough(new CompressionStream("gzip"))).arrayBuffer());
}

export async function motorKur(load, parca, kaynaklar) {
  const c = (await load(parca.derleyici, { stackDeobfuscator: { enabled: false } })).exports.createCompiler();
  c.setSdk(parca.sdk); c.setTeaVMClasslib(parca.kitaplik);
  let teshis = [];
  c.onDiagnostic((d) => teshis.push({ tur: d.type, onem: d.severity, dosya: d.fileName || "", line: d.lineNumber, msg: d.message }));
  const derle = (dosyalar) => {
    teshis = []; c.clearSourceFiles(); c.clearOutputFiles();
    for (const [ad, s] of dosyalar) c.addSourceFile(ad, s);
    const ok = c.compile(); return { ok, hatalar: teshis.filter((d) => d.tur === "javac" && d.onem === "error") };
  };
  const m = derle(Object.entries(kaynaklar));
  if (!m.ok) throw new Error("Motor derlenemedi: " + JSON.stringify(m.hatalar));
  for (const ad of c.listOutputFiles()) c.addClassFile(ad, c.getOutputFile(ad));

  return async function hazirla({ code, world, ek, ana }) {
    const cls = (code.match(/public\s+class\s+([A-Za-z_$][\w$]*)/) || [])[1] || "Ferman", bas = ana || cls;
    const kaynak = [[cls + ".java", code]]; if (ek) kaynak.push(["EkKaynak.java", ek]);
    const r = derle(kaynak);
    if (!r.ok) return { compile: r.hatalar.map((d) => ({ line: d.line, code: kodBul(d.msg), msg: d.msg, ek: d.dosya.endsWith("EkKaynak.java") })) };
    const ilk = new Map(c.listOutputFiles().map((ad) => [ad, c.getOutputFile(ad)]));
    if (!ilk.has(bas + ".class")) return { out: "", err: `Error: Could not find or load main class ${bas}`, timeout: false, exit: 1, trace: "" };
    kaynak.push(["KrallikBaslat.java", `public class KrallikBaslat { public static void main(String[] a) {
      System.setProperty("krallik.dunya", ${jq(world)}); new java.io.File("/tmp").mkdirs();
      try { ${testler(code + "\n" + (ek || ""))} ${bas}.main(new String[0]); }
      catch (Throwable t) { System.out.flush(); KrallikBaslat.yaz(t, "Exception in thread \\"main\\" "); }
      }
      static void yaz(Throwable t, String on) {
        System.err.println("\\u0003" + on + t);
        for (StackTraceElement e : t.getStackTrace()) System.err.println("\\u0003\\tat " + e);
        if (t.getCause() != null && t.getCause() != t) yaz(t.getCause(), "Caused by: ");
      } }`]);
    const b = derle(kaynak);
    if (!b.ok) return { out: "", err: `Error: Main method not found in class ${bas}, please define the main method as:\n   public static void main(String[] args)`, timeout: false, exit: 1, trace: "", ic: b.hatalar };
    const w = await c.generateWebAssembly({ outputName: "app", mainClass: "KrallikBaslat", obfuscated: false, asyncEnabled: /\bThread\b|\bsynchronized\b|\bconcurrent\b/.test(code) });
    if (!w) return { eksik: teshis.filter((d) => d.tur === "teavm" && d.onem === "error").map((d) => d.msg) };
    return { wasm: c.getWebAssemblyOutputFile("app.wasm") };
  };
}

const hataMetni = (e) => /call stack|recursion/i.test(e.message) ? 'Exception in thread "main" java.lang.StackOverflowError\n' : `Exception in thread "main" ${e.message}\n`;
const SINIR = 20000;
// Derlenmiş programı yürütür. ara, çıktı geldikçe çağrılır.
export async function yurut(load, wasm, ek = {}) {
  let out = "", err = "", boy = 0;
  const m = await load(wasm, { stackDeobfuscator: ek.cozucu || { enabled: false }, installImports(o) {
    o.teavmConsole.putcharStdout = (c) => { if (++boy > 5e6) throw new Error("çıktı çok uzun"); if (out.length < SINIR) out += String.fromCharCode(c); };
    o.teavmConsole.putcharStderr = (c) => { err += String.fromCharCode(c); };
  } });
  let atti = null;
  try { await m.exports.main([]); } catch (e) { atti = e; }
  const sat = err.split("\n"), iz = sat.filter((x) => x[0] === "\u0002").map((x) => x.slice(1) + "\n").join("");
  const hata = sat.filter((x) => x[0] === "\u0003" && !/^.\tat (?:org\.teavm\.|KrallikBaslat)/.test(x)).map((x) => x.slice(1) + "\n").join("");
  return { out, err: hata + (atti ? hataMetni(atti) : ""), timeout: false, exit: hata || atti ? 1 : 0, trace: iz };
}
