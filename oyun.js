// Oyun akışı: kayıt, ekranlar, ders adımları, kod çalıştırma, ödül ve ceza.
"use strict";
const $ = (s, e = document) => e.querySelector(s);
const $$ = (s, e = document) => [...e.querySelectorAll(s)];
const G = (id) => GOREVLER.find((g) => g.id === id);
const HAZIR = BOLGELER.filter((b) => b.hazir).length;
const bolgesi = (g) => g.bolge || 0;
const ANA = BOLGELER.map((_, i) => GOREVLER.filter((g) => g.tur === "ana" && bolgesi(g) === i));
const BOSS = BOLGELER.map((_, i) => GOREVLER.find((g) => g.tur === "boss" && bolgesi(g) === i));
const FIYAT = { ipucu: 5 };
const askerFiyat = () => [10, 15, 20, 22, 24, 26, 38, 40, 42, 45, 48, 52][Math.min(K.fetih, HAZIR - 1)] - (K.bina.demirhane ? 5 : 0);
const ceza = (g) => { const y = 3 + 3 * Math.min(bolgesi(g), 5); return { yanlis: y, enCok: 3 * y }; };
const BINALAR = [
  { id: "ciftlik", ad: "Çiftlik", fiyat: 60, etki: "Oynadığın her gün 5 altın getirir" },
  { id: "kutuphane", ad: "Kütüphane", fiyat: 80, etki: "İkinci ipucu da ücretsiz olur" },
  { id: "kisla", ad: "Kışla", fiyat: 120, etki: "Her ana görevde 1 asker fazla katılır" },
  { id: "demirhane", ad: "Demirhane", fiyat: 180, bolge: 1, etki: "Asker almak 5 altın ucuzlar" },
  { id: "kule", ad: "Gözcü kulesi", fiyat: 140, bolge: 1, etki: "Sınır devriyesi iki kat altın getirir" },
  { id: "liman", ad: "Liman", fiyat: 260, bolge: 2, etki: "Oynadığın her gün 25 altın getirir" },
  { id: "hastane", ad: "Şifahane", fiyat: 320, bolge: 3, etki: "Boss savaşında yanlış saldırı asker yaralamaz" },
  { id: "okul", ad: "Okul", fiyat: 400, bolge: 5, etki: "İpucusuz toparlanınca 8 yerine 30 altın kazanırsın" },
  { id: "rasathane", ad: "Rasathane", fiyat: 500, bolge: 7, etki: "Yan görevler 30 altın fazla kazandırır" },
  { id: "saray", ad: "Saray", fiyat: 2500, bolge: 9, etki: "Ana görevler 2 asker fazla kazandırır" },
  { id: "anit", ad: "Altın anıt", fiyat: 4000, bolge: 11, etki: "Son tahtın önünde altından bir anıtın yükselir" },
];
const YENI = { v: 1, altin: 20, asker: 0, yarali: 0, bitti: {}, cozumler: [], taslak: {}, yanlis: {}, ceza: {}, ipucu: {}, bakti: {}, cirak: {}, not: {}, bina: {}, fetih: 0, savas: false, tabela: "", devriye: { son: "", kutu: {} }, gun: { son: "", seri: 0, koruma: "" }, gunluk: [], ses: true };
let K = structuredClone(YENI), ekran = "koy", acik = null, dunya = null, mesgul = false;

/* Kayıt */
let kayitSaati = null, kayitSirasi = Promise.resolve();
// Kayıtlar sırayla gider ki eski bir kayıt yenisinin üstüne yazılmasın.
const yaz = (hemen) => { kayitSaati = null; if (hemen) return gonderKayit(); return (kayitSirasi = kayitSirasi.then(gonderKayit)); };
const KAYIT = "java-kralligi";
let kayitUyari = false;
// Bu sürümde ilerleme oyuncunun kendi tarayıcısında durur.
const gonderKayit = async () => {
  try { localStorage.setItem(KAYIT, JSON.stringify(K)); }
  catch { if (!kayitUyari) bildir("Bu tarayıcı ilerlemeni saklamıyor. Çıkmadan önce Kod Kitabı'ndan yedek kodunu al.", "kotu"); kayitUyari = true; }
};
const kaydet = () => { clearTimeout(kayitSaati); kayitSaati = setTimeout(() => yaz(), 250); };
addEventListener("pagehide", () => { if (kayitSaati) yaz(true); });
const gunluge = (m) => K.gunluk.push({ t: new Date().toISOString(), m });
const bugun = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const tarihYaz = (t) => new Date(t).toLocaleDateString("tr-TR", { day: "numeric", month: "long" });

/* Ses */
let ac;
function ses(tur) {
  if (!K.ses) return;
  try {
    ac ||= new AudioContext();
    const n = { altin: [[880, 0], [1320, .06]], hata: [[170, 0], [120, .1]], tamam: [[523, 0], [659, .09], [784, .18], [1047, .27]], zafer: [[392, 0], [523, .14], [659, .28], [784, .42], [1047, .58]], tik: [[620, 0]] }[tur];
    for (const [f, t] of n) { const o = ac.createOscillator(), g = ac.createGain(), b = ac.currentTime + t; o.type = tur === "hata" ? "sawtooth" : "triangle"; o.frequency.value = f; g.gain.setValueAtTime(.0001, b); g.gain.exponentialRampToValueAtTime(tur === "tik" ? .04 : .1, b + .01); g.gain.exponentialRampToValueAtTime(.0001, b + .16); o.connect(g).connect(ac.destination); o.start(b); o.stop(b + .18); }
  } catch { /* ses yoksa sessiz devam */ }
}
let bs;
function bildir(m, tur = "") { const b = $("#bildirim"); b.textContent = m; b.className = "ac " + tur; clearTimeout(bs); bs = setTimeout(() => (b.className = ""), 4200); }

/* Gün serisi: haftada bir kaçan gün otomatik korunur */
function gunuIsle() {
  const d = bugun(); if (K.gun.son === d) return;
  const fark = K.gun.son ? Math.round((new Date(d) - new Date(K.gun.son)) / 864e5) : 0;
  const pzt = new Date(); pzt.setDate(pzt.getDate() - (pzt.getDay() + 6) % 7); const hafta = bugun(pzt);
  let ek = 0, m = "";
  if (fark === 1) K.gun.seri++;
  else if (fark === 2 && K.gun.koruma !== hafta) { K.gun.seri++; K.gun.koruma = hafta; m = "Dünü nöbetçiler korudu, serin sürüyor. "; }
  else K.gun.seri = 1;
  K.gun.son = d;
  if (K.gun.seri % 7 === 0) ek += 50; else if (K.gun.seri % 7 === 3) ek += 10;
  if (K.bina.ciftlik) ek += 5;
  if (K.bina.liman) ek += 25;
  ek += 5 * K.fetih;
  if (ek) { K.altin += ek; m += `Bugünün geliri: ${ek} altın.`; }
  if (m) setTimeout(() => bildir(m.trim(), "iyi"), 600);
  kaydet();
}

/* Görev durumu */
const bittiMi = (id) => !!K.bitti[id];
function acikMi(g) {
  if (g.tur === "yan") return bittiMi(g.sonra);
  if (g.tur === "boss") return ANA[bolgesi(g)].every((a) => bittiMi(a.id));
  const b = bolgesi(g), i = ANA[b].indexOf(g); return i ? bittiMi(ANA[b][i - 1].id) : b <= K.fetih;
}
let bak = 0; // köy ekranında gösterilen bölge
const guncel = () => Math.min(K.fetih, HAZIR - 1);
const siradaki = (b = guncel()) => ANA[b].find((g) => !bittiMi(g.id)) || (bittiMi(BOSS[b].id) ? null : BOSS[b]);
const yanSayisi = (b) => GOREVLER.filter((g) => g.tur === "yan" && bolgesi(g) === b && bittiMi(g.id)).length;
const eksik = (b) => { const x = BOLGELER[b], y = (x.enazYan || 0) - yanSayisi(b), m = []; if (K.asker < x.garnizon) m.push(`${x.garnizon - K.asker} asker`); if (y > 0) m.push(`${y} yan görev`); return m.join(" ve "); };
const rutbe = () => K.fetih ? BOLGELER[K.fetih - 1].rutbe : "Köylü";
const askerOdul = (b = 0) => 2 + Math.floor(b / 3) + (b === 2 ? 1 : 0) + (K.bina.kisla ? 1 : 0) + (K.bina.saray ? 2 : 0);

/* Üst çubuk */
function ust() {
  $("#ust").innerHTML = `<button class="marka" data-git="koy">Java Krallığı</button>
  <nav>${[["koy", "Köyüm"], ["harita", "Harita"], ["kitap", "Kod Kitabı"]].map(([e, a]) => `<button data-git="${e}" ${ekran === e ? 'aria-current="page"' : ""}>${a}</button>`).join("")}</nav>
  <div class="durum"><span class="rutbe">${rutbe()}</span>
  <span title="Altın">${IKON.altin}<b>${K.altin}</b><i>altın</i></span><span title="Asker">${IKON.asker}<b>${K.asker}</b><i>asker${K.yarali ? ` (${K.yarali} yaralı)` : ""}</i></span><span title="Üst üste oynanan gün">${IKON.seri}<b>${K.gun.seri}</b><i>gün</i></span>
  <button class="sesdugme" data-is="ses" aria-pressed="${K.ses}">${K.ses ? "Ses açık" : "Ses kapalı"}</button></div>`;
}
function git(e, id) {
  dunya?.dur(); dunya = null; ekran = e; $("#sayfa").className = "s-" + e; ust();
  ({ koy: koyCiz, harita: haritaCiz, kitap: kitapCiz, gorev: () => gorevAc(id) })[e]();
  scrollTo(0, 0); $("#sayfa").focus({ preventScroll: true });
}

/* Köy ekranı */
function koyCiz() {
  const b = bak, B = BOLGELER[b], s = siradaki(b), ordu = K.asker, g = B.garnizon, bizim = K.fetih > b, dv = devriyeHazir(), boss = BOSS[b];
  const dugum = (q) => { const a = acikMi(q), z = bittiMi(q.id); return `<button class="dugum ${q.tur} ${z ? "bitti" : a ? "acik" : "kilitli"} ${q === s ? "simdi" : ""}" ${a ? `data-gorev="${q.id}"` : "disabled"}><span class="im">${z ? IKON.tik : a ? "" : IKON.kilit}</span><strong>${q.ad}</strong><small>${q.ozet}</small>${q.tur === "yan" ? `<em title="${z ? "Günlük tekrar ödülü" : "Ödül"}">${IKON.altin}${z ? 10 : q.altin}</em>` : q.tur === "ana" ? `<em>${IKON.asker}${askerOdul(b)}</em>` : ""}</button>`; };
  $("#sayfa").innerHTML = `<section class="manzara">${b > 1 ? bolgeSahnesi(K, b) : b ? gecitSahnesi(K) : koySahnesi(K)}
    <div class="cagri">${s ? `<p>${s === boss ? `Hazırlık bitti. ${B.bey} surların arkasında bekliyor.` : s.hikaye[0]}</p><button class="ana-dugme" data-gorev="${s.id}">${s === boss ? "Savaşa git" : (s.id === "a1" ? "Maceraya başla" : "Devam et: " + s.ad)}</button>` : `<p>${B.ad} senin! ${B.bey} yenildi, sancağın kalenin tepesinde dalgalanıyor.</p>${b < guncel() ? `<button class="ana-dugme" data-bak="${b + 1}">${BOLGELER[b + 1].ad} seferine git</button>` : `<button class="ana-dugme" data-git="harita">Haritaya bak</button>`}`}</div></section>
  <div class="koyalt"><section class="yol">${guncel() ? `<div class="bolgesec">${BOLGELER.slice(0, guncel() + 1).map((x, i) => `<button data-bak="${i}" ${i === b ? 'aria-current="true"' : ""}>${x.ad}</button>`).join("")}</div>` : ""}<h1>${B.yurt}</h1><p class="aciklama">Ana görevler yeni konu öğretir ve asker kazandırır. Yan görevler aynı konuyu pekiştirir ve altın kazandırır.</p>
    <ol>${ANA[b].map((a) => `<li>${dugum(a)}<div class="yanlar">${GOREVLER.filter((y) => y.sonra === a.id).map(dugum).join("")}</div></li>`).join("")}<li class="bossli">${dugum(boss)}</li></ol></section>
  <aside class="dukkan">${dv.length ? `<div class="devriye"><h2>Sınır devriyesi</h2><p>Eski konulardan ${dv.length} kısa soru. Her doğru cevap ${devriyeAltin()} altın.</p><button data-is="devriye">Devriyeye çık</button></div>` : ""}<h2>Ordu</h2><p>${bizim ? "Burası senin toprağın." : `${B.bey} ${g} askerle bekliyor. Saldırmak için en az ${g} asker${B.enazYan ? ` ve bu bölgeden ${B.enazYan} yan görev (${Math.min(yanSayisi(b), B.enazYan)} / ${B.enazYan})` : ""} gerekiyor.`}</p>${bizim ? "" : `<div class="olcek" role="img" aria-label="${ordu} / ${g} asker"><i style="width:${Math.min(100, ordu / g * 100)}%"></i><b>${ordu} / ${g}</b></div>`}
    <button data-is="asker" ${K.altin < askerFiyat() ? "disabled" : ""}>Asker al<span>${IKON.altin}${askerFiyat()}</span></button>
    <h2>Binalar</h2>${BINALAR.filter((b) => (b.bolge || 0) <= K.fetih).map((b) => `<div class="bina"><strong>${b.ad}</strong><p>${b.etki}</p>${K.bina[b.id] ? `<span class="kuruldu">${IKON.tik}Kuruldu</span>` : `<button data-bina="${b.id}" ${K.altin < b.fiyat ? "disabled" : ""}>Kur<span>${IKON.altin}${b.fiyat}</span></button>`}</div>`).join("")}</aside></div>`;
}

/* Harita */
let secBolge = null;
function haritaCiz() {
  secBolge ??= Math.min(K.fetih, 11); const b = BOLGELER[secBolge], i = secBolge, bizim = i < K.fetih, sira = i === K.fetih;
  $("#sayfa").innerHTML = `<div class="haritaduzen"><div>${haritaSahnesi(K, i, sisli())}</div><aside class="bolgekart"><p class="kunye">${i + 1}. bölge, FOP sunumu ${b.ders}</p><h1>${b.ad}</h1><p>${b.konu}</p><ul>${b.konular.map((k) => `<li>${k}</li>`).join("")}</ul>
  <dl><dt>Hükmeden</dt><dd>${bizim ? "Sen" : b.bey}</dd><dt>Garnizon</dt><dd>${bizim ? "Senin askerlerin" : b.garnizon + " asker"}</dd><dt>Fethedince rütben</dt><dd>${b.rutbe}</dd></dl>
  ${bizim ? `<p class="durumyazi">Burası senin toprağın. Her gün 5 altın vergi getirir.${sisli().has(i) ? " Üstünde sis var: sınır devriyesinde bu bölgenin sorularını doğru cevaplayınca dağılır." : ""}</p>${b.hazir ? `<button data-bak="${i}">Bölgeyi aç</button>` : ""}` : sira && b.hazir ? `<button class="ana-dugme" data-gorev="${siradaki().id}">${siradaki().tur === "boss" ? "Savaşa git" : "Göreve devam et"}</button>` : `<p class="durumyazi">${sira ? "Sıradaki fetih burası. Bu bölüm henüz hazırlanıyor." : `Önce ${BOLGELER[i - 1].ad} fethedilmeli.`}</p>`}</aside></div>`;
}

/* Kod Kitabı */
let kitapAra = "";
function kitapCiz() {
  $("#sayfa").innerHTML = `<div class="kitap"><h1>Kod Kitabı</h1><p class="aciklama">Öğrendiğin konular, Almanca ders terimleri ve kabul edilen kodların burada birikir.</p><label class="ara">Kitapta ara<input id="ara" type="search" value="${kacis(kitapAra)}" placeholder="for, Schleife, altın"></label><div class="kitapduzen"><div id="konular"></div><aside><h2>IntelliJ kısayolları</h2><p class="kisa">Oyunun editöründe de çalışır.</p><dl class="tuslar">${[["sout, Tab", "println satırı yazar"], ["fori, Tab", "for döngüsü yazar"], ["Ctrl R", "Çalıştırır"], ["Ctrl /", "Satırı yoruma çevirir"], ["Ctrl D", "Satırı çoğaltır"]].map(([a, b]) => `<dt><kbd>${a}</kbd></dt><dd>${b}</dd>`).join("")}</dl><p class="kisa">Yalnızca IntelliJ'de:</p><dl class="tuslar">${[["⌥⌘L", "Kodu hizalar"], ["⌥Enter", "Hataya çözüm önerir"]].map(([a, b]) => `<dt><kbd>${a}</kbd></dt><dd>${b}</dd>`).join("")}</dl><h2>İlerlemeni taşı</h2><p class="kisa">İlerlemen yalnızca bu tarayıcıda durur. Başka bir cihazda sürdürmek için yedek kodunu al, orada yapıştır.</p><p class="yedek"><button data-is="yedekal">Yedek kodu al</button><button data-is="yedekyukle">Kod yapıştır</button></p><h2>Krallığın günlüğü</h2><ol class="gunluk">${K.gunluk.slice().reverse().map((x) => `<li><time>${tarihYaz(x.t)}</time>${kacis(x.m)}</li>`).join("") || "<li>Henüz bir olay yok. İlk görevini bitirince burası dolmaya başlar.</li>"}</ol></aside></div></div>`;
  kitapDoldur();
}
function kitapDoldur() {
  const q = kitapAra.toLocaleLowerCase("tr").trim();
  const h = GOREVLER.filter((g) => bittiMi(g.id)).filter((g) => !q || JSON.stringify([g.ad, g.dersler, g.tekrar, g.tekrarKod, K.not[g.id], K.cozumler.filter((c) => c.id === g.id).at(-1)?.kod]).toLocaleLowerCase("tr").includes(q)).map((g) => {
    const c = K.cozumler.filter((x) => x.id === g.id), s = c.at(-1);
    return `<details ${q ? "open" : ""}><summary><strong>${g.ad}</strong><span>${g.ozet}</span></summary>
    ${(g.dersler || []).map((d) => `<section><h3>${d.b}</h3><p class="terim"><b lang="de">${d.terim[0]}</b> ${d.terim[1]}</p>${d.p.map((p) => `<p>${kacis(p)}</p>`).join("")}<pre>${boya(d.kod)}</pre></section>`).join("")}
    ${g.tekrar && g.tur !== "boss" ? `<section>${g.tekrar.map((p) => `<p>${kacis(p)}</p>`).join("")}${g.tekrarKod ? `<pre>${boya(g.tekrarKod)}</pre>` : ""}</section>` : ""}
    ${K.not[g.id] ? `<section class="benim"><h3>Senin açıklaman</h3><p>${kacis(K.not[g.id])}</p></section>` : ""}
    ${s?.kod ? `<section><h3>Senin kodun, ${tarihYaz(s.t)}</h3><pre>${boya(s.kod)}</pre>${c.length > 1 && c[0].kod !== s.kod ? `<details><summary>İlk kabul edilen kodun</summary><pre>${boya(c[0].kod)}</pre></details>` : ""}</section>` : ""}</details>`;
  }).join("");
  $("#konular").innerHTML = h || `<p class="bos">${q ? "Bu aramaya uyan bir konu yok." : "Kitap şimdilik boş. İlk ana görevi bitirince ilk konu buraya yazılır."}</p>`;
}

/* Java renklendirme */
const racketMi = (s) => /^\s*[(;]/.test(s) && !/[{}]|;\s*$/m.test(s.replace(/;.*$/gm, ""));
const boyaRacket = (s) => kacis(s).replace(/&#39;|&(?:lt|gt|amp);|(;.*)|(&quot;.*?&quot;)|(?<=\()(define|lambda|cond|if|let|local|and|or|check-expect|check-within|check-error)(?=\s)|\b(else|empty)\b|(#true|#false)|(?<=[\s(])(-?\d+(?:[./]\d+)?)(?=[\s)\]])/g, (m, y, t, a, e, b, n) => !(y || t || a || e || b || n) ? m : `<span class="${y ? "yorum" : t ? "metin" : a || e || b ? "anahtar" : "sayi"}">${m}</span>`);
const boya = (s) => racketMi(s) ? boyaRacket(s) : boyaJava(s);
const boyaJava = (s) => kacis(s).replace(/(\/\/.*|\/\*[\s\S]*?(?:\*\/|$))|(&quot;.*?(?:&quot;|(?=\n)|$))|\b(import|static|public|class|void|new|for|while|if|else|int|double|boolean|true|false|return|package|long|char|byte|short|float|final|null|this|super|extends|implements|interface|abstract|enum|record|instanceof|private|protected|switch|case|default|break|continue|do|try|catch|finally|throw|throws|assert|var|yield)\b|\b(\d+)\b|\b([A-Z]\w*)\b/g, (m, y, t, a, n, c) => `<span class="${y ? "yorum" : t ? "metin" : a ? "anahtar" : n ? "sayi" : "tip"}">${m}</span>`);

/* Görev akışı */
function gorevAc(id) {
  const g = G(id);
  bak = bolgesi(g);
  if (g.tur === "boss" && !K.savas && !bittiMi(g.id)) {
    const e = eksik(bak);
    if (e) { git("koy"); bildir(`Saldırıdan önce ${e} daha gerekiyor. Yan görevler hem altın hem asker demek.`, "kotu"); return; }
    K.savas = true; kaydet();
  }
  const ad = [{ t: "hikaye", ad: "Hikâye" }];
  (g.dersler || []).forEach((d, i) => ad.push({ t: "ders", i, ad: "Ders" }));
  if (g.tekrar) ad.push({ t: "tekrar", ad: g.tur === "boss" ? "Savaş planı" : "Hatırla" });
  [g.soru || []].flat().forEach((q) => ad.push({ t: "soru", q, ad: "Küçük soru" }));
  if (g.parsomen) ad.push({ t: "parsomen", ad: "Yırtık parşömen" });
  ad.push({ t: g.tip === "oku" ? "oku" : "kod", ad: "Görev" });
  acik = { g, ad, n: bittiMi(id) || K.taslak[id] ? ad.length - 1 : 0, sahne: 0 };
  adimCiz();
}
function adimCiz() {
  dunya?.dur(); dunya = null;
  const { g, ad, n } = acik, a = ad[n], gruplar = [...new Set(ad.map((x) => x.ad))];
  $("#sayfa").innerHTML = `<div class="gorevust"><button data-git="koy">Köye dön</button><h1>${g.ad}</h1><ol class="adimlar">${gruplar.map((x) => { const ilk = ad.findIndex((y) => y.ad === x), simdi = x === a.ad; return `<li ${simdi ? 'aria-current="step"' : ""} class="${ilk < n && !simdi ? "gecti" : ""}">${ilk < n || bittiMi(g.id) ? `<button data-adim="${ilk}">${x}</button>` : `<span>${x}</span>`}</li>`; }).join("")}</ol></div><div id="adim" class="adim-${a.t}"></div>`;
  ({ hikaye: hikayeCiz, ders: dersCiz, tekrar: tekrarCiz, soru: soruCiz, parsomen: parsomenCiz, kod: kodCiz, oku: okuCiz })[a.t](g, a);
}
const ileri = () => { ses("tik"); acik.n++; adimCiz(); scrollTo(0, 0); };
const altlik = (m = "Devam", kapali = false) => `<div class="altlik">${acik.n ? '<button data-is="geri">Geri</button>' : ""}<button class="ana-dugme" data-is="ileri" ${kapali ? "disabled" : ""}>${m}</button></div>`;
const kisi = { defne: "Bilge Defne", ...Object.fromEntries(BOLGELER.filter((b) => b.portre).map((b) => [b.portre, b.bey])), koylu: "Köyden haber", cirak: "Çırak Can" };

function hikayeCiz(g) {
  $("#adim").innerHTML = `<div class="hikaye">${g.hikaye.map((h, i) => `<div class="konusma ${i % 2 && g.tur === "boss" ? "sag" : ""}"><div class="portre">${PORTRE[kimin(g, i)]}</div><blockquote><b>${kisi[kimin(g, i)]}</b><p>${h}</p></blockquote></div>`).join("")}</div>${altlik(g.dersler ? "Derse geç" : "Devam")}`;
}
function dersCiz(g, a) {
  const d = g.dersler[a.i];
  $("#adim").innerHTML = `<div class="ders ${d.demo || d.adimlar ? "" : "tek"}"><article><p class="kunye">Ders ${a.i + 1} / ${g.dersler.length}</p><h2>${d.b}</h2>${d.p.map((p) => `<p>${kacis(p)}</p>`).join("")}<pre>${d.adimlar ? d.kod.split("\n").map((x) => `<span class="izsatir">${boya(x) || " "}</span>`).join("") : boya(d.kod)}</pre><p class="terim">Derste adı: <b lang="de">${d.terim[0]}</b> <span>${d.terim[1]}</span></p></article>${d.demo ? `<figure><div id="dunya"></div><button data-is="demo">Tekrar göster</button></figure>` : d.adimlar ? `<figure class="izle"><div id="izle"></div></figure>` : ""}</div>${altlik(a.i + 1 < g.dersler.length ? "Anladım" : "Kendini dene")}`;
  if (d.demo) { dunya = new DunyaGorunumu($("#dunya"), d.demo.d); acik.demo = () => dunya.oynat(kisaIz(d.demo.kod), 650); acik.demo(); }
  if (d.adimlar) { acik.iz = 0; izleCiz(d); }
}
// Kodu satır satır yürütüp kutuların içini gösterir, IntelliJ'deki hata ayıklayıcı gibi.
function izleCiz(d) {
  const [sat, kutu, not] = d.adimlar[acik.iz], once = d.adimlar[acik.iz - 1]?.[1] || {};
  $$("#adim article pre .izsatir").forEach((x, i) => x.classList.toggle("simdiki", i === sat));
  $("#izle").innerHTML = `<div class="kutular">${Object.entries(kutu).map(([k, v]) => `<div class="kutu ${String(once[k]) !== String(v) ? "yeni" : ""}"><code>${kacis(k)}</code><b>${kacis(v)}</b></div>`).join("")}</div><p role="status">${kacis(not)}</p><div class="izdugme"><button data-is="izgeri" ${acik.iz ? "" : "disabled"}>Geri</button><span>${acik.iz + 1} / ${d.adimlar.length}</span><button data-is="izileri" ${acik.iz < d.adimlar.length - 1 ? "" : "disabled"}>İleri</button></div>`;
}
function tekrarCiz(g) {
  $("#adim").innerHTML = `<div class="ders tek"><article><h2>${g.tur === "boss" ? "Savaş planı" : "Kısaca hatırla"}</h2>${g.tekrar.map((p) => `<p>${kacis(p)}</p>`).join("")}${g.tekrarKod ? `<pre>${boya(g.tekrarKod)}</pre>` : ""}</article></div>${altlik(g.tur === "boss" ? "Savaşa gir" : "Göreve başla")}`;
}
function secenekli(q, tamam) {
  return `<div class="secenekler">${q.o.map((o, i) => `<button data-sec="${i}">${kacis(o)}</button>`).join("")}</div><p class="yanit" role="status"></p>${tamam || ""}`;
}
function soruCiz(g, a) {
  const q = a.q, sonuncu = acik.ad[acik.n + 1]?.t !== "soru";
  $("#adim").innerHTML = `<div class="ders tek"><article><h2>${kacis(q.s)}</h2>${secenekli(q)}</article></div>${altlik(g.parsomen || !sonuncu ? "Devam" : "Göreve başla", true)}`;
  acik.sec = (i, b) => { const d = i === q.d; b.className = d ? "dogru" : "yanlis"; $(".yanit").textContent = (d ? "Doğru. " : "Bu değil. ") + (d ? q.n : "Dersteki örneği düşün ve bir daha dene."); ses(d ? "altin" : "hata"); if (d) { $$("[data-sec]").forEach((x) => (x.disabled = true)); $('[data-is="ileri"]').disabled = false; } };
}
function parsomenCiz(g) {
  const p = g.parsomen; let dizi = [];
  const ciz = () => {
    const kalan = p.sira.filter((i) => !dizi.includes(i));
    $("#adim").innerHTML = `<div class="parsomen"><h2>Yırtık parşömen</h2><p>${p.g} Parçalara sırayla dokunup fermanı yeniden kur.</p><div class="ikili"><div><h3>Parçalar</h3>${kalan.map((i) => `<button class="parca" data-parca="${i}"><code>${boya(p.satir[i].trim())}</code></button>`).join("") || "<p>Hepsi yerleşti.</p>"}</div><div class="kagit"><h3>Ferman</h3>${dizi.map((i) => `<button class="parca" data-cikar="${i}" title="Geri çıkar"><code>${boya(p.satir[i])}</code></button>`).join("") || "<p>İlk satırı seç.</p>"}</div></div><p class="yanit" role="status"></p></div>${altlik("Göreve başla", true)}`;
    if (dizi.length === p.satir.length) {
      const d = dizi.every((x, i) => x === i); ses(d ? "tamam" : "hata");
      $(".yanit").textContent = d ? "Ferman onarıldı. Şimdi sıra sende, benzerini kendin yazacaksın." : "Sıra henüz doğru değil. Bir parçaya dokunup geri çıkar. Hangi emirler süslü parantezin içinde olmalı?";
      $('[data-is="ileri"]').disabled = !d;
    }
  };
  acik.parca = (i, ekle) => { dizi = ekle ? [...dizi, i] : dizi.filter((x) => x !== i); ses("tik"); ciz(); };
  ciz();
}

// Uzun görev tarifleri madde madde okunur; imza kısmı koyu yazılır.
function tarif(s) {
  const p = s.length < 170 ? [s] : s.split(/(?<=[^.\d]\.)\s+(?=\S)|(?<=\d\.)\s+(?=[A-ZÇĞİÖŞÜ(]|static |int |void )|(?<=;)\s+(?=(?:static |void |int |boolean |String |T |V |R |<R> |long |default |Integer |(?:Map|Optional|List|Set|Iterator)<))/);
  if (p.length < 2) return `<p>${kacis(s)}</p>`;
  return `<ul class="tarif">${p.map((x) => { const i = x.indexOf(": "), b = i > 0 && i < 110 && /[(<{]/.test(x.slice(0, i)); return `<li>${b ? `<b>${kacis(x.slice(0, i))}</b>${kacis(x.slice(i))}` : kacis(x)}</li>`; }).join("")}</ul>`;
}
/* Kod görevi */
function kodCiz(g) {
  const s = g.tur === "boss", bey = BOLGELER[bolgesi(g)];
  $("#adim").innerHTML = `<div class="tezgah ${g.konsol ? "konsollu" : ""}"><section class="brif">${s ? `<div class="dusman"><div class="portre">${PORTRE[bey.portre]}</div><div><b>${bey.bey}: savunma</b><div class="can">${g.kontrol.map(() => "<i></i>").join("")}</div></div></div>` : ""}<h2>Görevin</h2>${tarif(g.gorev)}<ul class="kontroller">${g.kontrol.map((k) => `<li><span></span>${kacis(k.ad)}</li>`).join("")}${g.varyant?.length > 1 || g.test || g.rtest ? `<li class="gizli"><span></span>Gizli denemeler</li>` : ""}</ul><div id="ipuclari"></div></section>
  <section class="yazi"><div class="editor"><pre class="satirno" aria-hidden="true"></pre><div class="alan"><pre class="renk" aria-hidden="true"></pre><textarea id="kod" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" wrap="off" aria-label="Java kodun"></textarea></div></div>
  <div class="tuslik" aria-label="Kod işaretleri">${["    ", "{}", "()", "[]", ";", '"', "=", "<", ">", "+", "-", "*", "/", "%", "&", "|", "!", ".", ",", "_", ":", "'"].map((x) => `<button data-is="tus" data-tus="${kacis(x)}" ${x.trim() ? "" : 'aria-label="Girinti"'}>${x.trim() ? kacis(x) : "Tab"}</button>`).join("")}</div>
  <div class="komutlar"><button data-is="calistir">Çalıştır</button><button class="ana-dugme" data-is="gonder">${s ? "Saldır" : "Gönder"}</button><button class="sade" data-is="sifirla">Kodu sıfırla</button></div></section>
  <section class="sonuc">${g.konsol ? "" : '<div id="dunya"></div>'}<div class="konsol"><h3>Çıktı</h3><pre id="cikti" role="status">Çalıştır'a basınca programının yazdıkları burada görünür. Denemenin cezası yok.</pre></div></section></div>`;
  const t = $("#kod"); t.value = K.taslak[g.id] ?? g.baslangic; editorKur(t);
  if (!g.konsol) dunya = new DunyaGorunumu($("#dunya"), g.dunya, g.hedef);
  ipucuCiz(g);
}
function ipucuCiz(g) {
  const u = K.ipucu[g.id] || 0, p = !K.bina.kutuphane && !bittiMi(g.id) ? FIYAT.ipucu : 0;
  $("#ipuclari").innerHTML = g.ipucu.slice(0, u).map((x, i) => `<p class="ipucu"><b>${i + 1}. ipucu</b>${kacis(x)}</p>`).join("")
    + (u === 0 ? `<button data-is="ipucu">İpucu al (ücretsiz)</button>` : u === 1 ? `<button data-is="ipucu" ${K.altin < p ? "disabled" : ""}>İkinci ipucu (${p ? p + " altın" : "ücretsiz"})</button>` : g.cozum ? `<button class="sade" data-is="cozum">${K.bakti[g.id] ? "Çözümü yeniden göster" : "Çözümü göster (ödülsüz)"}</button>` : "")
    + ((K.yanlis[g.id] || 0) >= 2 && !bittiMi(g.id) && (g.dersler || g.sonra) ? `<button class="sade" data-is="dersegit">Dersi yeniden oku</button>` : "");
}
function editorKur(t) {
  const no = $(".satirno"), r = $(".renk");
  const ciz = () => { r.innerHTML = boya(t.value) + "\n"; const n = t.value.split("\n").length; no.innerHTML = Array.from({ length: n }, (_, i) => `<span>${i + 1}</span>`).join("\n"); t.style.height = "auto"; t.style.height = t.scrollHeight + "px"; t.style.width = "100%"; t.style.width = Math.max(t.parentElement.clientWidth, t.scrollWidth) + "px"; };
  const ekle = (s) => { if (!document.execCommand("insertText", false, s)) t.setRangeText(s, t.selectionStart, t.selectionEnd, "end"); };
  t.addEventListener("input", () => { ciz(); K.taslak[acik.g.id] = t.value; kaydet(); });
  let kac = false;
  t.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { kac = true; return; }
    const mod = e.metaKey || e.ctrlKey, bas = t.value.lastIndexOf("\n", t.selectionStart - 1) + 1;
    const kisaltma = e.key === "Tab" && !e.shiftKey && t.selectionStart === t.selectionEnd && t.value.slice(bas, t.selectionStart).match(/^(\s*)(sout|fori)$/);
    // IntelliJ alışkanlıkları: sout ve fori kısaltmaları, yorum, satır çoğaltma, Ctrl+R
    if (kisaltma) {
      e.preventDefault(); const [, b, k] = kisaltma, i = t.selectionStart; t.setSelectionRange(i - k.length, i);
      ekle(k === "sout" ? "System.out.println();" : `for (int i = 0; i < ; i++) {\n${b}    \n${b}}`);
      const yer = i - k.length + (k === "sout" ? 19 : 20); t.setSelectionRange(yer, yer); return;
    }
    if (mod && (e.key === "/" || e.code === "Slash" || (e.key === "7" && e.shiftKey))) {
      e.preventDefault(); let son = t.value.indexOf("\n", t.selectionEnd); if (son < 0) son = t.value.length;
      const ss = t.value.slice(bas, son).split("\n"), hepsi = ss.filter((x) => x.trim()).every((x) => /^\s*\/\//.test(x));
      t.setSelectionRange(bas, son); ekle(ss.map((x) => hepsi ? x.replace(/^(\s*)\/\/ ?/, "$1") : x.trim() ? "// " + x : x).join("\n")); return;
    }
    if (mod && e.key.toLowerCase() === "d") { e.preventDefault(); let son = t.value.indexOf("\n", t.selectionStart); if (son < 0) son = t.value.length; const x = t.value.slice(bas, son); t.setSelectionRange(son, son); ekle("\n" + x); return; }
    if (e.ctrlKey && e.key.toLowerCase() === "r") { e.preventDefault(); calistir(false); return; }
    if (e.key === "Tab" && !e.shiftKey && !kac) { e.preventDefault(); ekle("    "); }
    else if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) { e.preventDefault(); calistir(false); }
    else if (e.key === "Enter" && !e.isComposing) { e.preventDefault(); const o = t.value.slice(0, t.selectionStart), s = o.slice(o.lastIndexOf("\n") + 1); ekle("\n" + s.match(/^\s*/)[0] + (/\{\s*$/.test(s) ? "    " : "")); }
    else if (e.key === "}" && t.selectionStart === t.selectionEnd) { const i = t.selectionStart, b = t.value.lastIndexOf("\n", i - 1) + 1; if (/^ {4,}$/.test(t.value.slice(b, i))) { e.preventDefault(); t.setSelectionRange(i - 4, i); ekle("}"); } }
    kac = false;
  });
  ciz();
}
const sunucu = (code, world, ek = "", ana = "") => Motor.calistir({ code, world: world || "10x10", ek, ana });
// Hata kütüphanenin içinde çıkabilir: oyuncunun dosyasındaki ilk satırı seç.
const hataSatiri = (d) => +([...(d.err || "").matchAll(/^\s*at (?!java\.|jdk\.|sun\.|java\.base|org\.junit|fopbot\.)(?:[\w.]+\/)?[^\n]*\((?!Robot\.|World\.|Sinav\.|EkKaynak\.|Assertions\.)[\w$]+\.java:(\d+)\)/gm)][0] || [])[1] || 0;
const HATA_TR = {
  "java.lang.ArithmeticException": "Sıfıra bölme olmaz. ",
  "java.lang.ArrayIndexOutOfBoundsException": "Dizide olmayan bir sıraya ulaşmaya çalıştın. Sıralar 0'dan başlar, sonuncusu length - 1. ",
  "java.lang.NullPointerException": "null olan bir şeyin metodunu ya da alanını kullandın. ",
  "java.lang.ClassCastException": "Nesne, çevirmek istediğin türden değil. ",
  "java.lang.StackOverflowError": "Metot kendini durmadan çağırıyor. Durma koşulunu kontrol et. ",
};
const calismaHatasi = (d) => {
  if (d.timeout) return "Program 6 saniyede bitmedi ve durduruldu. Döngünün koşulu hiç yanlış olmuyor olabilir.";
  const m = d.err.match(/Exception in thread "main" ([\w.$]+)(?:: (.*))?/), s = hataSatiri(d);
  return `${s ? s + ". satırda program durdu. " : "Program durdu. "}${m ? (HATA_TR[m[1]] || "") + (m[2] || m[1]) : d.err.trim().split("\n")[0]}`;
};
async function calistir(gonder) {
  if (mesgul) return; mesgul = true;
  const g = acik.g, src = $("#kod").value, c = $("#cikti"), dg = $$(".komutlar button"); dg.forEach((b) => (b.disabled = true));
  $$(".satirno span").forEach((x) => (x.className = "")); $$(".kontroller li").forEach((x) => (x.className = x.classList.contains("gizli") ? "gizli" : ""));
  c.className = ""; c.textContent = Motor.hazir() ? "Ferman okunuyor..." : "Java motoru hazırlanıyor. İlk seferde biraz sürer...";
  if (g.meclis) { try { await meclisKur(g, src, c, gonder); } catch { c.className = "kotu"; c.textContent = "Baskınlar oynatılamadı. Verilen biz, dusman ve sur satırlarını değiştirmediysen sayfayı yenileyip yeniden dene."; } finally { mesgul = false; dg.forEach((b) => (b.disabled = false)); } return; }
  const orada = () => acik?.g === g && c.isConnected;
  if (g.dil === "racket") { racketCalistir(g, src, c, gonder); mesgul = false; dg.forEach((b) => (b.disabled = false)); return; }
  try {
    const d = await sunucu(src, g.dunya, g.ek, g.ek ? "Deneme" : ""); if (!orada()) return;
    if (d.compile?.[0].ek) { c.className = "kotu"; c.textContent = ekHatasi(d.compile[0]); ses("hata"); return; }
    if (d.compile) {
      const h = d.compile[0], sat = $$(".satirno span")[h.line - 1]; if (sat) sat.className = "hatali";
      c.className = "kotu"; c.textContent = `${h.line}. satır: ${hataAcikla(h, src.split("\n")[h.line - 1])}\n\nJava'nın mesajı: ${h.msg.split("\n")[0]}${d.compile.length > 1 ? `\n${d.compile.length - 1} hata daha var. Önce bunu düzelt.` : ""}`;
      ses("hata"); if (gonder) bildir("Kod derlenmedi, o yüzden gönderilmedi. Ceza yok.", ""); return;
    }
    const iz = izOku(d.trace); if (dunya) { await dunya.oynat(iz); if (!orada()) return; }
    const durdu = d.timeout || d.exit !== 0; d.err = durdu ? (d.err || "Program durdu.") : "";
    c.textContent = d.out || (durdu ? "" : g.konsol ? "Program bir şey yazdırmadı." : "Program bitti.");
    if (durdu) { c.className = "kotu"; c.textContent += (d.out ? "\n" : "") + calismaHatasi(d); const n = hataSatiri(d); const s = $$(".satirno span")[n - 1]; if (s) s.className = "hatali"; ses("hata"); }
    const dene = (cx) => g.kontrol.map((k) => { try { return !!k.ok(cx); } catch { return false; } });
    const cx1 = { sim: benzet(iz, g.dunya), out: d.out, src, d, v: g.varyant?.[0] }, son1 = dene(cx1);
    const farki = (cx) => { for (const k of g.kontrol) { let o = false; try { o = !!k.ok(cx); } catch { /* yanlış say */ } if (!o) { try { if (k.fark) return k.fark(cx); } catch { /* genel mesaja düş */ } return `Tutmayan madde: ${k.ad}.`; } } return ""; };
    const bosGovde = !g.casus && src.split("\n").findIndex((x) => /^\s*(for|if|while)\s*\(.*\)\s*;\s*(\/\/.*)?$/.test(x)) + 1;
    const uyari = bosGovde ? `${bosGovde}. satır noktalı virgülle bitiyor. Bu yüzden döngünün ya da koşulun gövdesi boş kalıyor.` : "";
    if (!durdu && uyari && !son1.every(Boolean)) c.textContent += "\n" + uyari;
    $$(".kontroller li:not(.gizli)").forEach((x, i) => (x.className = son1[i] ? "evet" : "hayir"));
    if (g.tur === "boss") $$(".can i").forEach((x, i) => (x.className = son1[i] ? "yikildi" : ""));
    if (!gonder) return;
    const yerinde = baslangicUygun(g, cx1.sim, cx1.v);
    let tamam = !durdu && yerinde && son1.every(Boolean), neden = durdu ? "Program sonuna kadar çalışmadı." : !yerinde ? "Muhafız sana verilen kareden ve yönden başlamalı. Başlangıç satırını eski hâline getir." : uyari || farki(cx1) || "İşaretlenmeyen maddelere bak, kodunu düzelt ve yeniden dene.";
    if (tamam && g.varyant) for (const v of g.varyant.slice(1)) {
      let s2; try { s2 = v.src ? v.src(src) : src; } catch { tamam = false; neden = "Sana verilen satırları değiştirmişsin. Kodu sıfırlayıp o satırlara dokunmadan dene."; break; }
      const w = v.dunya || g.dunya, r = await sunucu(s2, w); if (!orada()) return;
      const cx = { sim: benzet(izOku(r.trace || ""), w), out: r.out || "", src, d: r, v };
      if (r.compile || r.timeout || r.exit || !dene(cx).every(Boolean)) { tamam = false; neden = `Gizli denemede takıldı: ${v.ad}. ${r.compile ? "" : r.timeout || r.exit ? "Program yarıda durdu." : farki(cx)}`; break; }
    }
    if (tamam && g.test) for (const t of [].concat(g.test)) {
      const r = await sunucu(t.degis ? t.degis(src) : src, g.dunya, t.kaynak || t, "Deneme"); if (!orada()) return; 
      const x = t.degis && r.compile ? "Testlerini bozuk bir sınıfla deneyemedim, kodun o hâliyle derlenmiyor. Sınıfını ve metotlarını final ya da sealed yapmadan dene." : sinavOku(r); if (x) { tamam = false; neden = x; break; }
    }
    const gz = $(".kontroller .gizli"); if (gz) gz.className = "gizli " + (tamam ? "evet" : son1.every(Boolean) ? "hayir" : "");
    if (tamam) basari(g, src, d.out); else { c.textContent += "\n\nSonuç: " + neden; basarisiz(g, neden); }
  } catch (e) { if (orada()) { c.className = "kotu"; c.textContent = e?.kullanici || "Java motoru çalışamadı. Sayfayı yenileyip yeniden dene, ilerlemen duruyor."; } }
  finally { mesgul = false; dg.forEach((b) => (b.disabled = false)); }
}

const ekHatasi = (h) => {
  const ad = (h.msg.match(/symbol:\s+(\w+\s+[^\n]+)/) || [])[1];
  return ad ? `Görevde istenen bir şey kodunda bulunamadı: ${ad.replace(/^method/, "metot").replace(/^class/, "sınıf").replace(/^variable/, "değişken").replace(/^constructor/, "constructor")}. Adını, parametrelerini ve static ya da private olup olmadığını kontrol et.`
    : `Gizli denemeler kodunla derlenemedi. İstenen imzaya bak: adlar, parametre tipleri, dönüş tipi. Java'nın mesajı: ${h.msg.split("\n")[0]}`;
};
// Gizli Java testlerinin ilk kırmızı satırını anlaşılır bir cümleye çevirir, hepsi geçtiyse boş döner.
function sinavOku(r) {
  if (r.compile) return ekHatasi(r.compile[0]);
  const s = (r.out || "").split("\n").filter((x) => x[0] === "\u0001").map((x) => x.split("\u0001"));
  const k = s.find((x) => x[1] === "-");
  if (k) return `${k[2]}: ${k[3]}.`;
  if (r.timeout) return "Gizli denemede program bitmedi. Sonsuz döngü olabilir.";
  if (r.exit || !s.length) return "Gizli denemede program yarıda durdu. " + (r.err || "").split("\n")[0];
  return "";
}
function racketCalistir(g, src, c, gonder) {
  const r = Racket.calistir(src, g.rtest), h = r.hata;
  if (h) { const s = $$(".satirno span")[h.satir - 1]; if (s) s.className = "hatali"; }
  c.className = h ? "kotu" : ""; c.textContent = (r.out || (h ? "" : "Tanımlar okundu, yazdırılacak bir şey yok.")) + (h ? `${r.out ? "\n" : ""}${h.satir}. satır: ${h.m}` : "");
  const son = g.kontrol.map((k) => { try { return !h && !!k.ok({ src: src.replace(/;.*$/gm, ""), out: r.out }); } catch { return false; } });
  $$(".kontroller li:not(.gizli)").forEach((x, i) => (x.className = son[i] ? "evet" : "hayir"));
  if (g.tur === "boss") $$(".can i").forEach((x, i) => (x.className = son[i] ? "yikildi" : ""));
  if (h) ses("hata"); if (!gonder) return;
  if (h && !r.out && /parantez|tırnağı/.test(h.m)) { bildir("Kod okunamadı, o yüzden gönderilmedi. Ceza yok.", ""); return; }
  const kirik = r.denemeler.find((x) => !x.ok), eksikK = g.kontrol.find((_, i) => !son[i]), neden = h ? h.m : kirik ? kirik.fark + "." : eksikK ? `Tutmayan madde: ${eksikK.ad}.` : "";
  const gz = $(".kontroller .gizli"); if (gz) gz.className = "gizli " + (neden ? kirik ? "hayir" : "" : "evet");
  if (neden) { c.textContent += "\n\nSonuç: " + neden; basarisiz(g, neden); } else basari(g, src, r.out);
}

/* Savaş meclisi: strateji kodu sekiz baskında oynanır */
async function meclisKur(g, src, c, gonder) {
  let puan = 0, gecerli = 0; const sat = [], li = $$(".kontroller li");
  for (const [i, [biz, dusman, sur]] of g.baskin.entries()) {
    const d = await sunucu(sayiKoy(["biz", "dusman", "sur"], [biz, dusman, sur])(src), "");
    if (acik?.g !== g || !c.isConnected) return;
    if (d.compile) { const h = d.compile[0], s = $$(".satirno span")[h.line - 1]; if (s) s.className = "hatali"; c.className = "kotu"; c.textContent = `${h.line}. satır: ${hataAcikla(h, src.split("\n")[h.line - 1])}`; ses("hata"); return; }
    const k = d.out.trim(), guc = sur ? dusman * 2 : dusman, ok = !d.exit && !d.timeout && ["SALDIR", "SAVUN", "CEKIL"].includes(k);
    const p = !ok ? 0 : k === "SALDIR" ? (biz > guc ? 3 : -3) : k === "SAVUN" ? (dusman <= biz * 2 ? 1 : -2) : 0;
    puan += p; gecerli += ok; sat.push(`${i + 1}. biz ${biz}, düşman ${dusman}${sur ? " sur arkasında" : ""}: ${ok ? `${k}, ${p > 0 ? "+" : ""}${p} puan` : "geçerli bir karar yok"}`);
    c.textContent = sat.join("\n"); ses(p > 0 ? "altin" : p < 0 ? "hata" : "tik");
  }
  c.textContent += `\n\nToplam: ${puan} puan`;
  const a = gecerli === g.baskin.length, b = puan >= g.puan; li[0].className = a ? "evet" : "hayir"; li[1].className = b ? "evet" : "hayir";
  if (gonder) a && b ? basari(g, src, "") : basarisiz(g, a ? `${puan} puan topladın, ${g.puan} gerekiyor. Puan kaybettiğin baskınlara bak.` : "Her baskında SALDIR, SAVUN ya da CEKIL yazdırmalısın.");
}

/* Sınır devriyesi: eski konular aralıklı olarak yeniden sorulur */
const ARALIK = [1, 2, 5, 12, 30];
const gunSonra = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return bugun(d); };
const devriyeAltin = () => K.bina.kule ? 10 : 5;
const devriyeAdaylari = () => DEVRIYE.map((q, i) => ({ q, i, k: K.devriye.kutu[i] })).filter((x) => bittiMi(x.q.g) && (!x.k || x.k.gun <= bugun()));
// Önce yanlış bilinenler, sonra hiç sorulmayanlar
const devriyeHazir = () => K.fetih < 1 || K.devriye.son === bugun() ? [] : devriyeAdaylari().sort((a, b) => (a.k ? a.k.n : .5) - (b.k ? b.k.n : .5) || (a.i * 7) % 19 - (b.i * 7) % 19).slice(0, 3);
const sisli = () => new Set(DEVRIYE.flatMap((q, i) => K.devriye.kutu[i]?.n === 0 ? [bolgesi(G(q.g))] : []));
function devriyeAc() {
  const sorular = devriyeHazir(); let n = 0, dogru = 0; if (!sorular.length) return;
  const sor = () => {
    const { q, i, k } = sorular[n]; let ilk = true;
    pencere(`<p class="kunye">Sınır devriyesi, ${n + 1} / ${sorular.length}</p><h2 id="pb">${kacis(q.s)}</h2>${secenekli(q)}<div class="altlik"><button data-git="koy">Bırak</button><button class="ana-dugme" data-is="devriyesonra" disabled>${n + 1 < sorular.length ? "Sonraki" : "Devriyeyi bitir"}</button></div>`);
    acik = { sec(j, b) {
      const d = j === q.d; b.className = d ? "dogru" : "yanlis"; ses(d ? "altin" : "hata");
      if (ilk) { const s = d ? Math.min((k?.n || 0) + 1, 4) : 0; K.devriye.kutu[i] = { n: s, gun: gunSonra(ARALIK[s]) }; if (d) { dogru++; K.altin += devriyeAltin(); } K.devriye.son = bugun(); kaydet(); ust(); }
      ilk = false; $("#kat .yanit").textContent = d ? "Doğru. " + q.n : "Bu değil, bir daha düşün. Bu soru yarın yeniden gelecek.";
      if (d) { $$("#kat [data-sec]").forEach((x) => (x.disabled = true)); $('[data-is="devriyesonra"]').disabled = false; $('[data-is="devriyesonra"]').focus(); }
    }, sonra() { if (++n < sorular.length) { kapat(); sor(); } else { gunluge(`Sınır devriyesi: ${sorular.length} sorudan ${dogru} doğru.`); kaydet(); kapat(); git("koy"); bildir(`Devriye döndü. ${dogru} doğru, ${dogru * devriyeAltin()} altın.`, "iyi"); } } };
  };
  sor();
}

/* Ceza ve ödül */
function basarisiz(g, neden) {
  ses("hata"); if (bittiMi(g.id)) { bildir(neden, "kotu"); return; }
  K.yanlis[g.id] = (K.yanlis[g.id] || 0) + 1; let m = "";
  if (g.tur === "boss") { if (K.asker > 1 && !K.bina.hastane) { K.asker--; K.yarali++; m = " 1 askerin yaralandı."; } }
  else { const z = ceza(g), c = Math.min(z.yanlis, z.enCok - (K.ceza[g.id] || 0), K.altin); if (c > 0) { K.altin -= c; K.ceza[g.id] = (K.ceza[g.id] || 0) + c; m = ` ${c} altın kaybettin.`; } }
  kaydet(); ust(); if ($("#ipuclari")) ipucuCiz(g); bildir(neden + m, "kotu");
}
function basari(g, kod, cikti) {
  $("#bildirim").className = "";
  const ilk = !bittiMi(g.id), y = K.yanlis[g.id] || 0, ip = K.ipucu[g.id] || 0, bakti = !!K.bakti[g.id], od = [];
  let al = 0, as = 0;
  if (!ilk && bakti && !K.bitti[g.id].telafi && bugun(new Date(K.bitti[g.id].t)) !== bugun()) {
    K.bitti[g.id].telafi = true; delete K.bakti[g.id]; od.push("Bu kez kendin çözdün: ödülün yarısı");
    if (g.tur === "ana") as = Math.ceil(askerOdul(bolgesi(g)) / 2); else al = Math.round((g.altin || BOLGELER[bolgesi(g)].odul) / 2);
  } else if (!ilk) { const d = bugun(); if (g.tur === "yan" && !bakti && K.bitti[g.id].tekrar !== d) { al = 10; K.bitti[g.id].tekrar = d; od.push("Günlük tekrar ödülü"); } }
  else {
    if (bakti) od.push("Çözüme baktığın için şimdilik ödül yok. Yarın ya da sonra kendin çözersen yarısını alırsın");
    else {
      if (g.tur === "yan") al = g.altin + (K.bina.rasathane ? 30 : 0); else if (g.tur === "ana") as = askerOdul(bolgesi(g)); else al = BOLGELER[bolgesi(g)].odul;
      if (y === 0 && ip < 2) { const b = g.tur === "yan" ? Math.round(g.altin / 2) : 10; al += b; od.push(`İlk gönderimde doğru: ${b} altın bonus`); }
      else if (ip === 0) { const t = K.bina.okul ? 30 : 8; al += t; od.push(`Pes etmedin, ipucusuz çözdün: ${t} altın`); }
    }
    K.bitti[g.id] = { t: new Date().toISOString(), deneme: y + 1 };
    gunluge(g.tur === "boss" ? `${BOLGELER[bolgesi(g)].bey} yenildi, ${BOLGELER[bolgesi(g)].ad} artık senin. Savaş ${y + 1} saldırı sürdü.` : y ? `"${g.ad}" görevi ${y + 1}. denemede kazanıldı. Zor kazanılan zafer daha çok hatırlanır.` : `"${g.ad}" görevi ilk denemede başarıldı.`);
    if (g.casus && K.yarali) { od.push(`${K.yarali} yaralı asker iyileşti`); K.asker += K.yarali; K.yarali = 0; }
    if (g.tur === "boss") { K.fetih = Math.max(K.fetih, bolgesi(g) + 1); K.asker += K.yarali + 10; K.yarali = 0; K.savas = false; secBolge = bolgesi(g); }
  }
  if (K.yarali && g.tur === "yan") { od.push(`${K.yarali} yaralı asker iyileşti`); K.asker += K.yarali; K.yarali = 0; }
  if (g.tabela) K.tabela = cikti.trim();
  if (kod) K.cozumler.push({ id: g.id, t: new Date().toISOString(), deneme: y + 1, surum: K.cozumler.filter((c) => c.id === g.id).length + 1, kod });
  K.altin += al; K.asker += as; kaydet(); ust(); ses(g.tur === "boss" && ilk ? "zafer" : "tamam");
  setTimeout(() => (g.tur === "boss" && ilk ? fetihPenceresi(g) : odulPenceresi(g, ilk, al, as, od)), 500);
}
// Yedek: metin ya da kayit.json içeriği. Yalnızca bilinen alanlar, beklenen tiplerle alınır.
const yedekYaz = (k) => "JK1." + btoa(unescape(encodeURIComponent(JSON.stringify(k))));
function yedekOku(m) {
  m = m.trim(); const k = JSON.parse(m[0] === "{" ? m : decodeURIComponent(escape(atob(m.replace(/^JK1\./, "").replace(/\s+/g, "")))));
  if (k?.v !== 1) throw 0; const y = structuredClone(YENI), tip = (x) => Array.isArray(x) ? "dizi" : typeof x;
  for (const a in YENI) if (a in k) { if (tip(k[a]) !== tip(YENI[a]) || k[a] === null) throw 0; y[a] = k[a]; }
  return y;
}
let odakGeri = null;
function pencere(h, sinif = "") {
  odakGeri = document.activeElement; $("#kat").innerHTML = `<div class="perde"><div class="pencere ${sinif}" role="dialog" aria-modal="true" aria-labelledby="pb">${h}</div></div>`;
  $("#sayfa").inert = $("#ust").inert = true; $("#kat .ana-dugme, #kat button")?.focus();
}
const kapat = () => { $("#kat").innerHTML = ""; $("#sayfa").inert = $("#ust").inert = false; odakGeri?.isConnected && odakGeri.focus(); };
const konfeti = () => `<div class="konfeti" aria-hidden="true">${Array.from({ length: 34 }, (_, i) => `<i style="left:${(i * 37) % 100}%;background:${["#f5b82e", "#c8303f", "#2f6fd0", "#4fae6a"][i % 4]};animation-delay:${(i * 13 % 17) / 20}s;animation-duration:${1.6 + (i * 7 % 10) / 8}s"></i>`).join("")}</div>`;
function odulPenceresi(g, ilk, al, as, od) {
  const s = siradaki(bolgesi(g)), yan = GOREVLER.find((y) => y.sonra === g.id && !bittiMi(y.id));
  acik.cirakAc = g.cirak && !K.cirak[g.id];
  pencere(`${konfeti()}<h2 id="pb">${ilk ? "Görev tamam!" : "Yine başardın"}</h2><p>${g.ad}</p><div class="kazanc">${as ? `<span>${IKON.asker}+${as} asker</span>` : ""}${al ? `<span>${IKON.altin}+${al} altın</span>` : ""}</div>${od.map((x) => `<p class="ek">${x}</p>`).join("")}
  <div class="altlik">${acik.cirakAc ? `<button class="ana-dugme" data-is="cirak">Çırağın sorusunu dinle</button>` : `<button data-git="koy">Köye dön</button>${yan ? `<button data-gorev="${yan.id}">Yan görev: ${yan.ad}</button>` : ""}${s && s !== g ? `<button class="ana-dugme" data-gorev="${s.id}">Sıradaki: ${s.ad}</button>` : ""}`}</div>`);
}
function cirakPenceresi() {
  const g = acik.g, q = g.cirak; kapat();
  pencere(`<div class="konusma"><div class="portre">${PORTRE.cirak}</div><blockquote><b>Çırak Can</b><p id="pb">${kacis(q.s)}</p></blockquote></div>${secenekli(q, `<div class="notum" hidden><label>İstersen kendi cümlenle Kod Kitabı'na yaz<textarea id="notum" rows="2" maxlength="300"></textarea></label><div class="altlik"><button class="ana-dugme" data-is="cirakbitti">Kaydet ve köye dön</button></div></div>`)}`);
  let ilk = true;
  acik.sec = (i, b) => { const d = i === q.d; b.className = d ? "dogru" : "yanlis"; ses(d ? "altin" : "hata"); $("#kat .yanit").textContent = d ? "Şimdi anladım! " + q.n + (ilk ? " Çırağa öğrettiğin için 5 altın." : "") : "Hmm, bu bana pek doğru gelmedi. Bir daha düşünür müsün?"; if (d) { if (ilk) K.altin += 5; K.cirak[g.id] = true; kaydet(); ust(); $$("#kat [data-sec]").forEach((x) => (x.disabled = true)); $(".notum").hidden = false; } ilk = false; };
}
function fetihPenceresi(g) {
  const i = bolgesi(g), b = BOLGELER[i];
  pencere(`${konfeti()}<h2 id="pb">${i === 11 ? "Bütün ada senin!" : b.ad + " senin!"}</h2><p>${b.zafer}</p><div class="fetihharita">${haritaSahnesi(K, i)}</div><div class="kazanc"><span>Yeni rütben: ${rutbe()}</span><span>${IKON.asker}+10 asker</span><span>${IKON.altin}+${b.odul} altın</span></div><div class="altlik"><button class="ana-dugme" data-git="harita">Haritayı aç</button></div>`, "genis");
}
function okuCiz(g) {
  if (g.tahmin) {
    $("#adim").innerHTML = `<div class="ders tek"><article><h2>${g.gorev}</h2><pre>${boya(g.kod)}</pre><form id="kahin"><label class="genis">Çıktı<input name="c" autocomplete="off" required></label><button class="ana-dugme">Cevabı ver</button></form><div id="ipuclari"></div></article></div>`;
    return ipucuCiz(g);
  }
  $("#adim").innerHTML = `<div class="ders"><article><h2>${g.gorev}</h2><pre>${boya(g.kod)}</pre><form id="kahin"><label>Sütun<input name="x" type="number" min="0" max="9" required></label><label>Satır<input name="y" type="number" min="0" max="9" required></label><label>Yön<select name="yon" required><option value="">Seç</option>${YONLER.map((y) => `<option value="${y}">${y}</option>`).join("")}</select></label><button class="ana-dugme">Cevabı ver</button></form><div id="ipuclari"></div></article><figure><div id="dunya"></div><figcaption>Cevabın doğru olunca kod burada canlanır.</figcaption></figure></div>`;
  dunya = new DunyaGorunumu($("#dunya"), g.dunya); ipucuCiz(g);
}

/* Olaylar */
addEventListener("submit", async (e) => {
  if (e.target.id !== "kahin") return; e.preventDefault(); const g = acik.g, f = new FormData(e.target), c = g.cevap;
  if (g.tahmin) { if (f.get("c").trim().replace(/\s+/g, " ") === g.tahmin || g.tahminDe?.includes(f.get("c").trim())) basari(g, "", ""); else basarisiz(g, "Kâhin başını salladı, cevap bu değil. Kâğıda adım adım yaz."); return; }
  if (+f.get("x") === c.x && +f.get("y") === c.y && f.get("yon") === c.yon) { const d = e.target.querySelector(".ana-dugme"); d.disabled = true; await dunya.oynat(kisaIz(g.iz), 420); if (acik?.g === g && d.isConnected) basari(g, "", ""); }
  else basarisiz(g, "Kâhin başını salladı, cevap bu değil. Kâğıda adım adım yaz.");
});
addEventListener("input", (e) => { if (e.target.id === "ara") { kitapAra = e.target.value; kitapDoldur(); } });
addEventListener("keydown", (e) => { if ((e.key === "Enter" || e.key === " ") && e.target.matches("[data-bolge],[data-is=tabela]")) { e.preventDefault(); e.target.dispatchEvent(new MouseEvent("click", { bubbles: true })); } });
addEventListener("click", (e) => {
  const b = e.target.closest("[data-git],[data-gorev],[data-is],[data-bina],[data-bolge],[data-adim],[data-sec],[data-parca],[data-cikar],[data-bak]"); if (!b || b.disabled) return;
  const v = b.dataset;
  if (v.bak) { kapat(); bak = +v.bak; return git("koy"); }
  if (v.git) { kapat(); return git(v.git); }
  if (v.gorev) { kapat(); return git("gorev", v.gorev); }
  if (v.bolge) { secBolge = +v.bolge; return haritaCiz(); }
  if (v.adim) { acik.n = +v.adim; return adimCiz(); }
  if (v.sec) return acik.sec(+v.sec, b);
  if (v.parca) return acik.parca(+v.parca, true);
  if (v.cikar) return acik.parca(+v.cikar, false);
  if (v.bina) { const x = BINALAR.find((y) => y.id === v.bina); if (K.altin < x.fiyat || K.bina[x.id]) return; K.altin -= x.fiyat; K.bina[x.id] = true; gunluge(`${x.ad} kuruldu.`); kaydet(); ses("tamam"); ust(); koyCiz(); return bildir(`${x.ad} kuruldu. ${x.etki}.`, "iyi"); }
  const g = acik?.g;
  ({
    ses() { K.ses = !K.ses; kaydet(); ust(); },
    asker() { const f = askerFiyat(); if (K.altin < f) return; K.altin -= f; K.asker++; kaydet(); ses("altin"); ust(); koyCiz(); $('[data-is="asker"]')?.focus({ preventScroll: true }); },
    ileri, geri() { acik.n--; adimCiz(); }, demo() { acik.demo(); },
    izileri() { acik.iz++; izleCiz(g.dersler[acik.ad[acik.n].i]); $('[data-is="izileri"]').focus(); }, izgeri() { acik.iz--; izleCiz(g.dersler[acik.ad[acik.n].i]); },
    devriye: devriyeAc, devriyesonra() { acik.sonra(); },
    dersegit() { const h = g.dersler ? g : G(g.sonra); git("gorev", h.id); acik.n = 1; adimCiz(); },
    calistir() { calistir(false); }, gonder() { calistir(true); },
    ipucu() { const u = K.ipucu[g.id] || 0; if (u === 1 && !K.bina.kutuphane && !bittiMi(g.id)) { if (K.altin < FIYAT.ipucu) return; K.altin -= FIYAT.ipucu; } K.ipucu[g.id] = u + 1; kaydet(); ust(); ipucuCiz(g); },
    cozum() { pencere(`<h2 id="pb">Örnek çözüm</h2>${bittiMi(g.id) || K.bakti[g.id] ? "" : "<p>Çözümü görürsen bu görev ödül vermez ama hikâye devam eder.</p>"}<div class="altlik"><button data-is="kapat">Vazgeç</button><button class="ana-dugme" data-is="cozumgor">Göster</button></div>`); },
    cozumgor() { if (!bittiMi(g.id)) K.bakti[g.id] = true; else if (K.bakti[g.id]) K.bitti[g.id].t = new Date().toISOString(); kaydet(); kapat(); pencere(`<h2 id="pb">Örnek çözüm</h2><pre>${boya(g.cozum)}</pre><p>Satır satır oku, sonra pencereyi kapatıp kendin yaz.</p><div class="altlik"><button class="ana-dugme" data-is="kapat">Kapat</button></div>`, "genis"); },
    sifirla() { pencere(`<h2 id="pb">Kodu sıfırla?</h2><p>Bu görevde yazdıkların silinir ve başlangıç kodu geri gelir.</p><div class="altlik"><button data-is="kapat">Vazgeç</button><button class="ana-dugme" data-is="sifirlaevet">Sıfırla</button></div>`); },
    sifirlaevet() { kapat(); delete K.taslak[g.id]; kaydet(); adimCiz(); },
    yedekal() {
      pencere(`<h2 id="pb">Yedek kodun</h2><p>Kodun tamamını kopyala, öbür cihazda Kod Kitabı'nda "Kod yapıştır"a bas.</p><textarea id="yedek" rows="5" readonly></textarea><div class="altlik"><button data-is="kapat">Kapat</button><button class="ana-dugme" data-is="yedekkopya">Kopyala</button></div>`);
      $("#yedek").value = yedekYaz(K);
    },
    async yedekkopya() { const t = $("#yedek"); t.select(); try { await navigator.clipboard.writeText(t.value); bildir("Kopyalandı.", "iyi"); } catch { bildir("Kod seçili duruyor, kopyalamayı kendin yap."); } },
    yedekyukle() { pencere(`<h2 id="pb">Yedek kodu yapıştır</h2><p>Bu cihazdaki ilerlemenin yerine koddaki ilerleme gelir.</p><textarea id="yedek" rows="5" aria-label="Yedek kodu"></textarea><p class="yanit" role="status"></p><div class="altlik"><button data-is="kapat">Vazgeç</button><button class="ana-dugme" data-is="yedekkur">İlerlemeyi yükle</button></div>`); },
    yedekkur() { let k; try { k = yedekOku($("#yedek").value); } catch { $("#kat .yanit").textContent = "Bu kod okunamadı. Başından sonuna kadar kopyaladığından emin ol."; return; } K = k; kaydet(); kapat(); bak = guncel(); git("koy"); bildir("İlerlemen yüklendi.", "iyi"); },
    tus() { const t = $("#kod"); t.focus(); const x = v.tus, i = t.selectionStart; if (!document.execCommand("insertText", false, x)) { t.setRangeText(x, i, t.selectionEnd, "end"); t.dispatchEvent(new Event("input")); } if (x.length === 2 && x.trim()) t.setSelectionRange(i + 1, i + 1); },
    kapat, cirak: cirakPenceresi,
    cirakbitti() { const n = $("#notum").value.trim(); if (n) K.not[g.id] = n; kaydet(); kapat(); git("koy"); },
    tabela() { const c = K.cozumler.filter((x) => x.id === "y9").at(-1); if (c) pencere(`<h2 id="pb">Bu tabelayı sen yazdın</h2><p>${tarihYaz(c.t)} tarihinden beri köyün girişinde duruyor.</p><pre>${boya(c.kod)}</pre><div class="altlik"><button data-gorev="y9">Yazıyı değiştir</button><button class="ana-dugme" data-is="kapat">Kapat</button></div>`, "genis"); },
  })[v.is]?.();
});
addEventListener("keydown", (e) => { if (e.key === "Escape" && $('#kat [data-is="kapat"]')) kapat(); else if (e.key === "Escape" && $('#kat [data-is="devriyesonra"]')) { kapat(); git("koy"); } });

(async () => {
  try { const k = JSON.parse(localStorage.getItem(KAYIT) || "null"); if (k) K = { ...structuredClone(YENI), ...k }; }
  catch { /* kayıt okunamıyorsa oyun baştan başlar */ }
  bak = guncel(); gunuIsle(); git("koy"); Motor.kur();
})();
