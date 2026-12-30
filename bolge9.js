// 9. bölge: Kırık Köprü. FOP sunumu 05: exception, assert, JUnit.
"use strict";
hazirla(8, { enazYan: 3, portre: "firtina", yurt: "Kırık Köprü'nün fethi", zafer: "Fırtına Beyi geçidi açtı. Köprülerin artık fırtınada bile ayakta kalıyor." });
{
const JU = "import org.junit.jupiter.api.*;\nimport static org.junit.jupiter.api.Assertions.*;\n\n";
// Doğru sürümde oyuncunun testleri geçmeli, bozuk sürümlerin her birini en az bir test yakalamalı.
const dogruSurum = (test, sinif) => T(`        System.out.println("Doğru sürümde testlerin:"); int k = junit(${test}.class, true); if (k == -1) System.out.println("Hiç @Test bulunamadı.");`, sinif);
const mufettis = (test, dogru, bozuk) => [
  T(`int k = junit(${test}.class, false); dogru("En az bir @Test var", () -> k != -1); dogru("Testlerin doğru sürümde geçiyor", () -> k == 0);`, dogru),
  ...bozuk.map(([ad, sinif]) => T(`int k = junit(${test}.class, false); dogru(${JSON.stringify("Yakalanmalı: " + ad)}, () -> k > 0);`, sinif)),
];
const yuk = (sinir, toplam, hata) => `class Kopru {
    private final int sinir;
    private int yuk = 0;
    Kopru(int sinir) { this.sinir = sinir; }
    void bin(int kilo) {
        if (kilo <= 0) { throw new IllegalArgumentException("kilo"); }
        if (${sinir}) { throw new IllegalStateException("dolu"); }
        ${toplam}
    }
    void in(int kilo) {
        ${hata}
        yuk -= kilo;
    }
    int yuk() { return yuk; }
}
`;
const KOPRU = yuk("yuk + kilo > sinir", "yuk += kilo;", "if (kilo > yuk) { throw new IllegalArgumentException(\"kilo\"); }");
ekle(8, [
  {
    id: "9a1", tur: "ana", ad: "Kopan halat", ozet: "try, catch ve throw",
    hikaye: ["Kırık Köprü'de her adım tehlikeli. Halat kopunca iki seçenek var: herkes düşer ya da biri ipi yakalar.", "Hatalar saklanmaz. Fırlatılır ve hazır olan yakalar."],
    dersler: [
      D("throw: işi bırak", ["Bir metot işini yapamıyorsa exception fırlatır. throw'dan sonraki satırlar çalışmaz, metot orada biter.", "Exception da bir nesnedir, mesaj taşır."], "static int bol(int a, int b) {\n    if (b == 0) {\n        throw new IllegalArgumentException(\"b sıfır\");\n    }\n    return a / b;\n}", "Exception werfen", "İstisna fırlatmak"),
      D("try - catch: ipi yakala", ["try içinde bir exception olursa geri kalanı atlanır ve türü uyan ilk catch çalışır. Sonra program try'dan sonra devam eder.", "Hiç yakalanmazsa çağıran metoda, oradan main'e çıkar ve program durur."], "int s = 1;\ntry {\n    s = 2;\n    s = bol(6, 0);\n    s = 3;\n} catch (IllegalArgumentException e) {\n    s = s * 10;\n}\nString t = \"s=\" + s;", "try-catch, Exception fangen", "Yakalamak", { adimlar: [[2, { s: 2 }, "try başladı."], [3, { s: 2 }, "bol fırlattı, atama yapılmadı."], [6, { s: 20 }, "s = 3 atlandı, catch çalıştı."], [8, { s: 20, t: "s=20" }, "Program devam ediyor."]] }),
      D("Tanıdık istisnalar", ["Dizi dışına çıkmak, null'da metot çağırmak, sıfıra bölmek kendiliğinden fırlatır. Integer.parseInt sayı olmayan metinde NumberFormatException verir.", "Birkaç catch yazarken özel olan üstte durmalı. Üst sınıf her alt sınıfını yakalar."], "try {\n    int n = Integer.parseInt(\"12x\");\n} catch (NumberFormatException e) {\n    // sayı değil\n} catch (RuntimeException e) {\n    // geri kalan\n}", "NumberFormatException", "Sayı biçimi hatası"),
    ],
    soru: S("try içinde 2. satır fırlatırsa try'ın 3. satırı çalışır mı?", ["Evet, catch'ten sonra", "Hayır"], 1, "catch'ten sonra try'a geri dönülmez."),
    gorev: "static int oku(String s, int yedek): sayıya çevirir, olmazsa (null dahil) yedek. static int topla(String[] d): sayı olanların toplamı, bozuklar atlanır. static int sec(int[] d, int i): sınır dışında IllegalArgumentException, mesajı \"sira: \" + i; d null ise mesajı \"dizi yok\".",
    baslangic: P("Halat", "// metotlar\n", "System.out.println(\"Burada dene\");"),
    cozum: P("Halat", "static int oku(String s, int yedek) {\n    try {\n        return Integer.parseInt(s);\n    } catch (NumberFormatException e) {\n        return yedek;\n    }\n}\n\nstatic int topla(String[] d) {\n    int t = 0;\n    for (String s : d) {\n        t += oku(s, 0);\n    }\n    return t;\n}\n\nstatic int sec(int[] d, int i) {\n    if (d == null) {\n        throw new IllegalArgumentException(\"dizi yok\");\n    }\n    if (i < 0 || i >= d.length) {\n        throw new IllegalArgumentException(\"sira: \" + i);\n    }\n    return d[i];\n}", "System.out.println(topla(new String[] {\"4\", \"x\", \"6\"}));"),
    test: T(`esit("oku", 12, () -> Halat.oku("12", 0)); esit("oku bozuk", -1, () -> Halat.oku("12x", -1)); esit("oku null", 7, () -> Halat.oku(null, 7)); esit("oku eksi", -5, () -> Halat.oku("-5", 0)); esit("topla", 10, () -> Halat.topla(new String[] {"4", "x", "", "6", null})); esit("sec", 8, () -> Halat.sec(new int[] {7, 8}, 1)); firlat("sec çok büyük", IllegalArgumentException.class, "sira: 2", () -> Halat.sec(new int[] {7, 8}, 2)); firlat("sec eksi", IllegalArgumentException.class, "sira: -1", () -> Halat.sec(new int[] {7, 8}, -1)); firlat("sec null", IllegalArgumentException.class, "dizi yok", () -> Halat.sec(null, 0));`),
    ipucu: ["Integer.parseInt(null) da NumberFormatException fırlatır.", "topla, oku(s, 0) ile kurulabilir."],
  },
  {
    id: "9y1", tur: "yan", sonra: "9a1", ad: "Düşen kim?", ozet: "Akışı izle", altin: 180, tip: "oku",
    hikaye: ["Köprüden sesler geliyor. Hangi harfler duyuluyor, hangileri fırtınada kayboluyor?"],
    tekrar: ["Fırlatan satırdan sonra try'ın geri kalanı atlanır.", "Yakalanan istisna yukarı çıkmaz."],
    gorev: "Ekrana ne yazar?",
    kod: `static String gec(int n) {
    String s = "a";
    try {
        s += "b";
        int x = 10 / n;
        s += "c";
        int[] d = new int[2];
        d[x] = 1;
        s += "d";
    } catch (ArithmeticException e) {
        s += "e";
    } catch (RuntimeException e) {
        s += "f";
    }
    return s + "g";
}

System.out.println(gec(0) + " " + gec(5) + " " + gec(10));`, tahmin: "abeg abcfg abcdg",
    dene: { uye: `static String gec(int n) { String s = "a"; try { s += "b"; int x = 10 / n; s += "c"; int[] d = new int[2]; d[x] = 1; s += "d"; } catch (ArithmeticException e) { s += "e"; } catch (RuntimeException e) { s += "f"; } return s + "g"; }`, ana: `System.out.println(gec(0) + " " + gec(5) + " " + gec(10));` },
    ipucu: ["n = 0: bölme fırlatır. n = 5: x 2, iki kutulu dizide 2 numara yok.", "n = 10: x 1, her şey yolunda."],
  },
  {
    id: "9a2", tur: "ana", ad: "Söz verilen tehlike", ozet: "checked, throws ve kendi exception'ın",
    hikaye: ["Bazı tehlikeler önceden ilan edilir. Kapıda \"Fırtına çıkabilir\" yazıyorsa ya hazırlanırsın ya da uyarıyı sen de asarsın."],
    dersler: [
      D("İki tür istisna", ["RuntimeException ve alt sınıfları unchecked'dir, genellikle programcı hatasıdır, ilan gerekmez.", "Diğer Exception'lar checked'dir. Derleyici ya yakalamanı ya da throws ile ilan etmeni ister."], "static void ac(String ad) throws IOException {\n    throw new IOException(ad + \" yok\");\n}\n\nstatic void dene() {\n    try {\n        ac(\"kapi\");\n    } catch (IOException e) {\n        System.out.println(e.getMessage());\n    }\n}", "Checked, Unchecked, throws", "Denetlenen istisna"),
      D("Kendi istisnan", ["Exception'ı genişleten sınıf checked, RuntimeException'ı genişleten unchecked olur. Mesajı super'e verirsin, ek bilgi taşıyabilirsin."], "class FirtinaException extends Exception {\n    final int siddet;\n    FirtinaException(int siddet) {\n        super(\"şiddet \" + siddet);\n        this.siddet = siddet;\n    }\n}", "Eigene Exception-Klasse", "Kendi istisna sınıfın"),
      D("finally: ne olursa olsun", ["finally, istisna olsa da olmasa da, hatta try'da return olsa da çalışır. Açılanı kapatmak içindir."], "ipiBagla();\ntry {\n    gec();\n} finally {\n    ipiCoz();\n}", "finally", "Her durumda"),
    ],
    soru: S("Metot checked bir istisna fırlatabiliyor ama throws yazılmamış ve yakalanmamış. Ne olur?", ["Derlenmez", "Çalışırken uyarı verir"], 0, "Checked'in anlamı budur."),
    gorev: "YukException checked olsun: YukException(int fazla), mesajı \"fazla: \" + fazla, int fazla(). Gecit(int sinir): void gec(int kilo) throws YukException: sınır aşılırsa fazlalıkla fırlatır. Kapı her geçişten önce açılır, sonra ne olursa olsun kapanır: boolean acik(), int gecis() başarılı geçiş sayısı, int acilis() açılma sayısı. static int gonder(Gecit g, int[] yukler): geçemeyenlerin fazlalıklarının toplamı. kilo 0 ya da eksi ise kapı hiç açılmadan IllegalArgumentException.",
    baslangic: P("Sefer", "// gonder metodu\n", "System.out.println(\"Burada dene\");") + "\nclass Gecit {\n    \n}\n",
    cozum: P("Sefer", "static int gonder(Gecit g, int[] yukler) {\n    int t = 0;\n    for (int y : yukler) {\n        try {\n            g.gec(y);\n        } catch (YukException e) {\n            t += e.fazla();\n        }\n    }\n    return t;\n}", "System.out.println(gonder(new Gecit(10), new int[] {5, 12, 14}));") + "\nclass YukException extends Exception {\n    private final int fazla;\n\n    YukException(int fazla) {\n        super(\"fazla: \" + fazla);\n        this.fazla = fazla;\n    }\n\n    int fazla() {\n        return fazla;\n    }\n}\n\nclass Gecit {\n    private final int sinir;\n    private boolean acik = false;\n    private int gecis = 0;\n    private int acilis = 0;\n\n    Gecit(int sinir) {\n        this.sinir = sinir;\n    }\n\n    void gec(int kilo) throws YukException {\n        if (kilo <= 0) {\n            throw new IllegalArgumentException(\"kilo\");\n        }\n        acik = true;\n        acilis++;\n        try {\n            if (kilo > sinir) {\n                throw new YukException(kilo - sinir);\n            }\n            gecis++;\n        } finally {\n            acik = false;\n        }\n    }\n\n    boolean acik() {\n        return acik;\n    }\n\n    int gecis() {\n        return gecis;\n    }\n\n    int acilis() {\n        return acilis;\n    }\n}\n",
    kontrol: [kaynakta("finally kullanıldı", /\bfinally\b/), kaynakta("throws ilan edildi", /throws\s+YukException/)],
    test: T(`Gecit g = new Gecit(10); g.gec(10); esit("tam sınır geçer", 1, () -> g.gecis()); firlat("aşan yük", YukException.class, "fazla: 1", () -> g.gec(11)); esit("sonra kapı kapalı", false, () -> g.acik()); esit("başarısız sayılmaz", 1, () -> g.gecis()); esit("ama açılmıştı", 2, () -> g.acilis()); firlat("0 kilo", IllegalArgumentException.class, null, () -> g.gec(0)); esit("kapı açılmadı", 2, () -> g.acilis()); dogru("YukException checked", () -> !((Object) new YukException(1) instanceof RuntimeException)); esit("gonder", 6, () -> Sefer.gonder(new Gecit(10), new int[] {5, 12, 14, 10})); esit("gonder boş", 0, () -> Sefer.gonder(g, new int[0]));`),
    ipucu: ["Sıra: önce kilo denetimi, sonra kapıyı aç, sonra try - finally.", "extends Exception checked yapar. finally { acik = false; }"],
    cirak: S("acik = false satırını finally yerine metodun sonuna yazsam olmaz mı?", ["Olmaz, fırlatınca o satıra hiç gelinmez", "Olur, aynı şey"], 0, "finally tam bu yüzden var."),
  },
  {
    id: "9y2", tur: "yan", sonra: "9a2", ad: "Sessiz casus", ozet: "Yutulan hata", altin: 185, casus: true,
    hikaye: ["En kötü casus hatayı çıkaran değil, susturandır. Muhasebe defteri yanlış ama kimse alarm duymuyor."],
    tekrar: ["Boş catch hatayı yok eder. Yalnızca beklediğin türü yakala.", "finally içindeki return, fırlatılan istisnayı da yutar."],
    gorev: "ode(int kasa, int tutar): kalan altın. Tutar kasadan büyükse IllegalStateException (\"kasa boş\"), eksiyse IllegalArgumentException dışarı çıkmalı. toplam(String[] d) yalnızca sayı olmayanları atlamalı, d null ise NullPointerException çıkmalı. Casusun susturduklarını geri aç.",
    baslangic: P("Muhasebe", "static int ode(int kasa, int tutar) {\n    int kalan = kasa;\n    try {\n        if (tutar < 0) {\n            throw new IllegalArgumentException(\"tutar\");\n        }\n        if (tutar > kasa) {\n            throw new IllegalStateException(\"kasa boş\");\n        }\n        kalan = kasa - tutar;\n    } finally {\n        return kalan;\n    }\n}\n\nstatic int toplam(String[] d) {\n    int t = 0;\n    try {\n        for (String s : d) {\n            t += Integer.parseInt(s);\n        }\n    } catch (Exception e) {\n    }\n    return t;\n}", "System.out.println(toplam(new String[] {\"1\", \"x\", \"5\"}));"),
    cozum: P("Muhasebe", "static int ode(int kasa, int tutar) {\n    if (tutar < 0) {\n        throw new IllegalArgumentException(\"tutar\");\n    }\n    if (tutar > kasa) {\n        throw new IllegalStateException(\"kasa boş\");\n    }\n    return kasa - tutar;\n}\n\nstatic int toplam(String[] d) {\n    int t = 0;\n    for (String s : d) {\n        try {\n            t += Integer.parseInt(s);\n        } catch (NumberFormatException e) {\n            // sayı değil, atla\n        }\n    }\n    return t;\n}", "System.out.println(toplam(new String[] {\"1\", \"x\", \"5\"}));"),
    test: T(`esit("ode", 3, () -> Muhasebe.ode(10, 7)); esit("tamamı", 0, () -> Muhasebe.ode(7, 7)); firlat("kasa boş", IllegalStateException.class, "kasa boş", () -> Muhasebe.ode(5, 6)); firlat("eksi tutar", IllegalArgumentException.class, null, () -> Muhasebe.ode(5, -1)); esit("bozuktan sonrası da sayılır", 6, () -> Muhasebe.toplam(new String[] {"1", "x", "5"})); firlat("null dizi", NullPointerException.class, null, () -> Muhasebe.toplam(null));`),
    ipucu: ["try'ı döngünün içine al, yoksa ilk bozuk değer döngüyü bitirir.", "catch (NumberFormatException e). ode'de try'a hiç gerek yok."],
  },
  {
    id: "9a3", tur: "ana", ad: "Köprü muayenesi", ozet: "JUnit ile test yazmak",
    hikaye: ["Köprüyü geçmeden önce sallayıp bakmak gerekir. Fırtına Beyi sana Sur müfettişliği veriyor: kodu yazan değil, kıran olacaksın."],
    dersler: [
      D("@Test: küçük bir iddia", ["Her test metodu bir durumu kurar, çalıştırır ve sonucu iddia eder. İddia tutmazsa test kalır.", "assertEquals'ta önce beklenen, sonra gelen yazılır. IntelliJ'de metodun yanındaki yeşil okla çalıştırırsın."], "class BolTest {\n    @Test\n    void kalansiz() {\n        assertEquals(3, Hesap.bol(6, 2));\n    }\n}", "Unit-Test, Assertion", "Birim testi, iddia"),
      D("İstisnayı test etmek", ["assertThrows, kodun o türden bir istisna fırlatmasını bekler. Kod lambda olarak verilir, çünkü hemen değil test içinde çalışmalı."], "@Test\nvoid sifiraBolme() {\n    assertThrows(IllegalArgumentException.class,\n        () -> Hesap.bol(1, 0));\n}", "assertThrows", "Fırlatmasını beklemek"),
      D("İyi test sınıra bakar", ["Hatalar çoğunlukla sınırdadır: tam eşik, eşiğin bir fazlası, 0, boş, ilk ve son eleman.", "Her test kendi nesnesini kurar. @BeforeEach metodu her testten önce çalışır."], "Kopru k;\n\n@BeforeEach\nvoid kur() {\n    k = new Kopru(100);\n}\n\n@Test\nvoid tamSinirTasinir() {\n    k.bin(100);\n    assertEquals(100, k.yuk());\n}", "Randfall, @BeforeEach", "Sınır durumu"),
      D("assert anahtar sözcüğü", ["Java'nın kendi assert'i kodun içindeki bir varsayımı yazar. Yalnızca -ea ile çalıştırınca denetlenir, tutmazsa AssertionError verir.", "Kullanıcı girdisini denetlemek için değil, kendi mantığını denetlemek içindir."], "assert yuk >= 0 : \"yük eksi: \" + yuk;", "assert-Anweisung", "Varsayım denetimi"),
    ],
    soru: S("Sınırı 100 olan bir şeyi en iyi hangi değerler sınar?", ["10, 20, 30", "100 ve 101"], 1, "< ile <= karışıklığını yalnızca sınır yakalar."),
    gorev: "Kopru sınıfı bizde: Kopru(int sinir); bin(kilo) yükü artırır, kilo <= 0 ise IllegalArgumentException, sınır aşılırsa IllegalStateException ve yük değişmez; in(kilo) azaltır, köprüdekinden fazlaysa IllegalArgumentException; yuk(). Testlerin doğru köprüde geçmeli ve gizlice bozulmuş altı köprünün hepsini yakalamalı.",
    baslangic: JU + "public class KopruTest {\n    @Test\n    void binenYukEklenir() {\n        Kopru k = new Kopru(100);\n        k.bin(40);\n        assertEquals(40, k.yuk());\n    }\n}\n",
    cozum: JU + "public class KopruTest {\n    Kopru k;\n\n    @BeforeEach\n    void kur() {\n        k = new Kopru(100);\n    }\n\n    @Test\n    void yuklerToplanir() {\n        k.bin(40);\n        k.bin(60);\n        assertEquals(100, k.yuk());\n    }\n\n    @Test\n    void sinirAsilamaz() {\n        k.bin(60);\n        assertThrows(IllegalStateException.class, () -> k.bin(41));\n        assertEquals(60, k.yuk());\n    }\n\n    @Test\n    void sifirKiloOlmaz() {\n        assertThrows(IllegalArgumentException.class, () -> k.bin(0));\n    }\n\n    @Test\n    void inis() {\n        k.bin(50);\n        k.in(50);\n        assertEquals(0, k.yuk());\n        assertThrows(IllegalArgumentException.class, () -> k.in(1));\n    }\n}\n",
    ek: dogruSurum("KopruTest", KOPRU),
    test: mufettis("KopruTest", KOPRU, [
      ["tam sınırda taşımayan köprü", yuk("yuk + kilo >= sinir", "yuk += kilo;", "if (kilo > yuk) { throw new IllegalArgumentException(\"kilo\"); }")],
      ["yükleri toplamayan köprü", yuk("yuk + kilo > sinir", "yuk = kilo;", "if (kilo > yuk) { throw new IllegalArgumentException(\"kilo\"); }")],
      ["yalnızca yeni yüke bakan köprü", yuk("kilo > sinir", "yuk += kilo;", "if (kilo > yuk) { throw new IllegalArgumentException(\"kilo\"); }")],
      ["0 kiloyu kabul eden köprü", KOPRU.replace("kilo <= 0", "kilo < 0")],
      ["eksiye inen köprü", yuk("yuk + kilo > sinir", "yuk += kilo;", "")],
      ["reddettiği yükü yine de sayan köprü", KOPRU.replace("{ throw new IllegalStateException", "{ yuk += kilo; throw new IllegalStateException")],
    ]),
    ipucu: ["Sınırı iki parça yükle dene: 60 + 40 geçmeli, 60 + 41 geçmemeli. Reddedilince yuk() hâlâ 60 olmalı.", "assertThrows(IllegalStateException.class, () -> k.bin(41)); assertEquals(60, k.yuk());"],
  },
  {
    id: "9y3", tur: "yan", sonra: "9a3", ad: "Sur müfettişi", ozet: "Beş gedik, tek test sınıfı", altin: 195,
    hikaye: ["Beş ustaya aynı metot ısmarlandı. Biri dürüst, beşi değil. Kodlarını göremezsin, yalnızca deneyebilirsin."],
    tekrar: ["Metnin tarifini satır satır oku, her cümle için en az bir test yaz.", "Eşitlik, boş dizi, eksi sayılar, tek eleman: hepsini dene."],
    gorev: "Sur.enYuksek(int[] d) en büyük elemanın SIRASINI döndürür; eşitlikte ilk olanı; boş dizide -1; diziyi değiştirmez. SurTest sınıfını yaz. Doğru sürüm geçmeli, beş bozuk sürüm yakalanmalı.",
    baslangic: JU + "public class SurTest {\n    @Test\n    void ortadaki() {\n        assertEquals(1, Sur.enYuksek(new int[] {3, 9, 4}));\n    }\n}\n",
    cozum: JU + "public class SurTest {\n    @Test\n    void ortadaki() {\n        assertEquals(1, Sur.enYuksek(new int[] {3, 9, 4}));\n    }\n\n    @Test\n    void sonda() {\n        assertEquals(2, Sur.enYuksek(new int[] {3, 4, 9}));\n    }\n\n    @Test\n    void esitlikteIlk() {\n        assertEquals(1, Sur.enYuksek(new int[] {3, 9, 9}));\n    }\n\n    @Test\n    void eksiler() {\n        assertEquals(1, Sur.enYuksek(new int[] {-5, -2, -9}));\n    }\n\n    @Test\n    void bos() {\n        assertEquals(-1, Sur.enYuksek(new int[0]));\n    }\n\n    @Test\n    void diziDegismez() {\n        int[] d = {3, 9, 4};\n        Sur.enYuksek(d);\n        assertArrayEquals(new int[] {3, 9, 4}, d);\n    }\n}\n",
    ek: dogruSurum("SurTest", "class Sur { static int enYuksek(int[] d) { int e = -1; for (int i = 0; i < d.length; i++) if (e < 0 || d[i] > d[e]) e = i; return e; } }"),
    test: mufettis("SurTest", "class Sur { static int enYuksek(int[] d) { int e = -1; for (int i = 0; i < d.length; i++) if (e < 0 || d[i] > d[e]) e = i; return e; } }", [
      ["eşitlikte sonuncuyu veren", "class Sur { static int enYuksek(int[] d) { int e = -1; for (int i = 0; i < d.length; i++) if (e < 0 || d[i] >= d[e]) e = i; return e; } }"],
      ["son elemana bakmayan", "class Sur { static int enYuksek(int[] d) { int e = d.length == 0 ? -1 : 0; for (int i = 0; i < d.length - 1; i++) if (d[i] > d[e]) e = i; return e; } }"],
      ["eksi sayılarda şaşıran", "class Sur { static int enYuksek(int[] d) { int e = d.length == 0 ? -1 : 0, m = 0; for (int i = 0; i < d.length; i++) if (d[i] > m) { m = d[i]; e = i; } return e; } }"],
      ["boş dizide 0 veren", "class Sur { static int enYuksek(int[] d) { int e = 0; for (int i = 0; i < d.length; i++) if (d[i] > d[e]) e = i; return e; } }"],
      ["diziyi bozan", "class Sur { static int enYuksek(int[] d) { int e = -1; for (int i = 0; i < d.length; i++) if (e < 0 || d[i] > d[e]) e = i; if (e > 0) { d[0] = d[e]; } return e; } }"],
    ]),
    ipucu: ["Tariftte beş söz var: en büyük, sıra, eşitlikte ilk, boşta -1, dizi değişmez. Her biri bir test.", "assertArrayEquals(new int[] {3, 9, 4}, d); ile dizinin bozulmadığını göster. En büyük eksi sayıların olduğu diziyi ve son sırayı unutma."],
  },
  {
    id: "9a4", tur: "ana", ad: "İp üstünde zincir", ozet: "İstisnayı çevirmek, kaynak kapatmak",
    hikaye: ["Köprünün altındaki halat ekibi \"düğüm 7 gevşek\" der, komutan ise \"geçit kapalı\" duymak ister. Aynı kötü haber, farklı dil."],
    dersler: [
      D("Sebebi yanında taşı", ["Alt katmandan gelen istisnayı yakalayıp kendi türünle yeniden fırlatabilirsin. Asıl sebebi ikinci parametre olarak ver, yoksa iz kaybolur."], "try {\n    int n = Integer.parseInt(s);\n} catch (NumberFormatException e) {\n    throw new EmirException(\"sayı değil: \" + s, e);\n}\n\nclass EmirException extends RuntimeException {\n    EmirException(String m, Throwable sebep) {\n        super(m, sebep);\n    }\n}", "Exception Chaining, getCause()", "Sebep zinciri"),
      D("try-with-resources", ["AutoCloseable uygulayan nesneyi try'ın parantezinde açarsan Java onu blok bitince kendisi kapatır, istisna olsa bile. Birden çok kaynak ters sırayla kapanır."], "class Halat implements AutoCloseable {\n    @Override\n    public void close() {\n        System.out.println(\"çözüldü\");\n    }\n}\n\ntry (Halat h = new Halat()) {\n    System.out.println(\"geçiş\");\n}", "try-with-resources", "Kendini kapatan try"),
    ],
    soru: S("try (A a = new A(); B b = new B()) bloğu bitince önce hangisi kapanır?", ["a", "b"], 1, "Son açılan ilk kapanır."),
    gorev: "EmirException (unchecked): EmirException(String mesaj, Throwable sebep). Emir.coz(String s): \"ad:sayı\" biçimindeki emri sayıya çevirir. İki nokta tam bir tane değilse mesaj \"bicim\", sebep null; sayı bozuksa mesaj \"sayi\", sebep NumberFormatException; sayı eksiyse mesaj \"eksi\", sebep null. Nobet implements AutoCloseable: Nobet(StringBuilder defter, String ad) deftere \"+ad \" ekler, close \"-ad \" ekler ve istisna ilan etmez. Emir.yurut(StringBuilder defter, String[] emirler): her emir için try-with-resources ile Nobet açar (ad: emir metni), çözer ve sayıları toplar; EmirException'da deftere \"!mesaj \" yazıp sürer.",
    baslangic: P("Emir", "// coz ve yurut\n", "System.out.println(\"Burada dene\");") + "\n",
    cozum: P("Emir", "static int coz(String s) {\n    int i = s.indexOf(':');\n    if (i < 0 || s.indexOf(':', i + 1) >= 0) {\n        throw new EmirException(\"bicim\", null);\n    }\n    int n;\n    try {\n        n = Integer.parseInt(s.substring(i + 1));\n    } catch (NumberFormatException e) {\n        throw new EmirException(\"sayi\", e);\n    }\n    if (n < 0) {\n        throw new EmirException(\"eksi\", null);\n    }\n    return n;\n}\n\nstatic int yurut(StringBuilder defter, String[] emirler) {\n    int t = 0;\n    for (String s : emirler) {\n        try (Nobet n = new Nobet(defter, s)) {\n            t += coz(s);\n        } catch (EmirException e) {\n            defter.append(\"!\" + e.getMessage() + \" \");\n        }\n    }\n    return t;\n}", "StringBuilder d = new StringBuilder();\nSystem.out.println(yurut(d, new String[] {\"a:3\", \"b\"}) + \" \" + d);") + "\nclass EmirException extends RuntimeException {\n    EmirException(String mesaj, Throwable sebep) {\n        super(mesaj, sebep);\n    }\n}\n\nclass Nobet implements AutoCloseable {\n    private final StringBuilder defter;\n    private final String ad;\n\n    Nobet(StringBuilder defter, String ad) {\n        this.defter = defter;\n        this.ad = ad;\n        defter.append(\"+\" + ad + \" \");\n    }\n\n    @Override\n    public void close() {\n        defter.append(\"-\" + ad + \" \");\n    }\n}\n",
    kontrol: [kaynakta("try-with-resources var", /try\s*\(/)],
    test: T(`esit("coz", 12, () -> Emir.coz("ok:12")); esit("sıfır", 0, () -> Emir.coz(":0")); firlat("iki nokta yok", EmirException.class, "bicim", () -> Emir.coz("ok12")); firlat("iki tane", EmirException.class, "bicim", () -> Emir.coz("ok:1:2")); firlat("bozuk sayı", EmirException.class, "sayi", () -> Emir.coz("ok:x")); firlat("boş sayı", EmirException.class, "sayi", () -> Emir.coz("ok:")); firlat("eksi", EmirException.class, "eksi", () -> Emir.coz("ok:-1")); dogru("sebep taşınıyor", () -> { try { Emir.coz("ok:x"); return false; } catch (EmirException e) { return e.getCause() instanceof NumberFormatException; } }); StringBuilder d = new StringBuilder(); esit("yurut toplam", 7, () -> Emir.yurut(d, new String[] {"a:3", "b", "c:4"})); esit("defter", "+a:3 -a:3 +b -b !bicim +c:4 -c:4 ", () -> d.toString());`),
    ipucu: ["try-with-resources'ta catch, kaynak kapandıktan sonra çalışır. Defterde \"-b\" bu yüzden \"!bicim\"den önce.", "s.indexOf(':', i + 1) ikinci iki noktayı arar, yoksa -1."],
  },
  {
    id: "9y4", tur: "yan", sonra: "9a4", ad: "Son söz kimin?", ozet: "finally ve sıra", altin: 190, tip: "oku",
    hikaye: ["Köprüde üç kişi aynı anda bağırıyor. finally her zaman son sözü ister."],
    tekrar: ["finally, return'den sonra ama metot dönmeden önce çalışır.", "Yakalanmayan istisna finally'den sonra yukarı çıkar."],
    gorev: "Ekrana ne yazar?",
    kod: `static StringBuilder s = new StringBuilder();

static int f(int n) {
    try {
        s.append("t");
        if (n == 0) {
            throw new IllegalStateException();
        }
        return n;
    } finally {
        s.append("f");
    }
}

static int g(int n) {
    try {
        return f(n) + 1;
    } catch (IllegalStateException e) {
        s.append("c");
        return -1;
    }
}

int a = g(4);
int b = g(0);
System.out.println(s + " " + a + " " + b);`, tahmin: "tftfc 5 -1",
    dene: { uye: `static StringBuilder s = new StringBuilder(); static int f(int n) { try { s.append("t"); if (n == 0) { throw new IllegalStateException(); } return n; } finally { s.append("f"); } } static int g(int n) { try { return f(n) + 1; } catch (IllegalStateException e) { s.append("c"); return -1; } }`, ana: `int a = g(4); int b = g(0); System.out.println(s + " " + a + " " + b);` },
    ipucu: ["g(4): t, sonra finally f, dönen 4 + 1.", "g(0): t, fırlar ama önce f, sonra g'de c."],
  },
  {
    id: "9b", tur: "boss", ad: "Fırtına Beyi", ozet: "Kırık Köprü'yü fethet",
    hikaye: ["Her köprü güneşte ayakta durur. Bana fırtınada, yarım kalan işte, bozuk emirde ne yaptığını göster!", "Bir işlem ya bütünüyle olur ya da hiç olmamış gibi kalır. Yarım köprüden kimse geçemez."],
    tekrar: ["1. Kendi checked istisnan, sebep ve satır numarası taşır.", "2. Hazine: her işlem kuralını denetler.", "3. Toplu işlem: biri bozulursa hepsi geri alınır.", "4. Testler: kendi hazineni kendin sınarsın."],
    gorev: "IslemException (checked): IslemException(int satir, String mesaj, Throwable sebep), int satir(). Hazine(int altin): int altin(); void yap(String emir): \"+n\" ekler, \"-n\" çıkarır (n rakamlardan oluşur, + ya da - şart); biçim bozuksa IllegalArgumentException; altın yetmezse IllegalStateException, ikisinde de altın değişmez. void topluYap(String[] emirler) throws IslemException: sırayla yapar; biri fırlatırsa altın baştaki değere döner ve IslemException(1'den başlayan satır, sebebin mesajı, sebep) fırlar. HazineTest: en az 4 @Test, hepsi geçmeli ve topluYap'ı geri almayan bir hazineyi yakalamalı.",
    baslangic: JU + "class HazineTest {\n    @Test\n    void ekleme() {\n        Hazine h = new Hazine(10);\n        h.yap(\"+5\");\n        assertEquals(15, h.altin());\n    }\n}\n\nclass Hazine {\n    \n}\n",
    cozum: JU + "class HazineTest {\n    @Test\n    void ekleme() {\n        Hazine h = new Hazine(10);\n        h.yap(\"+5\");\n        assertEquals(15, h.altin());\n    }\n\n    @Test\n    void yetmeyenAltin() {\n        Hazine h = new Hazine(10);\n        assertThrows(IllegalStateException.class, () -> h.yap(\"-11\"));\n        assertEquals(10, h.altin());\n    }\n\n    @Test\n    void bozukEmir() {\n        assertThrows(IllegalArgumentException.class, () -> new Hazine(1).yap(\"5\"));\n    }\n\n    @Test\n    void topluGeriAlinir() {\n        Hazine h = new Hazine(10);\n        IslemException e = assertThrows(IslemException.class, () -> h.topluYap(new String[] {\"+5\", \"-20\"}));\n        assertEquals(2, e.satir());\n        assertEquals(10, h.altin());\n    }\n}\n\nclass IslemException extends Exception {\n    private final int satir;\n\n    IslemException(int satir, String mesaj, Throwable sebep) {\n        super(mesaj, sebep);\n        this.satir = satir;\n    }\n\n    int satir() {\n        return satir;\n    }\n}\n\nclass Hazine {\n    private int altin;\n\n    Hazine(int altin) {\n        this.altin = altin;\n    }\n\n    int altin() {\n        return altin;\n    }\n\n    private static int sayi(String emir) {\n        if (emir == null || emir.length() < 2) {\n            throw new IllegalArgumentException(\"bozuk emir\");\n        }\n        for (int i = 1; i < emir.length(); i++) {\n            if (emir.charAt(i) < '0' || emir.charAt(i) > '9') {\n                throw new IllegalArgumentException(\"bozuk emir\");\n            }\n        }\n        return Integer.parseInt(emir.substring(1));\n    }\n\n    void yap(String emir) {\n        int n = sayi(emir);\n        switch (emir.charAt(0)) {\n            case '+' -> altin += n;\n            case '-' -> {\n                if (n > altin) {\n                    throw new IllegalStateException(\"altın yetmez\");\n                }\n                altin -= n;\n            }\n            default -> throw new IllegalArgumentException(\"bozuk emir\");\n        }\n    }\n\n    void topluYap(String[] emirler) throws IslemException {\n        int eski = altin;\n        for (int i = 0; i < emirler.length; i++) {\n            try {\n                yap(emirler[i]);\n            } catch (IllegalArgumentException | IllegalStateException e) {\n                altin = eski;\n                throw new IslemException(i + 1, e.getMessage(), e);\n            }\n        }\n    }\n}\n",
    kontrol: [{ ad: "En az 4 @Test", ok: (c) => say(temiz(c.src), /@Test\b/g) >= 4 }, kaynakta("Testlerde topluYap deneniyor", /class\s+HazineTest[\s\S]*?topluYap/)],
    ek: T("        System.out.println(\"Testlerin:\"); if (junit(HazineTest.class, true) == -1) System.out.println(\"Hiç @Test bulunamadı.\");"),
    test: [T(`int k = junit(HazineTest.class, false); esit("kalan test sayısı", 0, () -> k); Hazine h = new Hazine(10); h.yap("-10"); esit("tamamı harcanır", 0, () -> h.altin()); firlat("yetmez", IllegalStateException.class, null, () -> h.yap("-1")); for (String b : new String[] {"5", "", "+", "+-3", "x3", "+3a"}) firlat("bozuk emir \\"" + b + "\\"", IllegalArgumentException.class, null, () -> h.yap(b)); esit("altın değişmedi", 0, () -> h.altin()); h.topluYap(new String[] {"+5", "-2"}); esit("toplu", 3, () -> h.altin()); try { h.topluYap(new String[] {"+5", "-1", "-20", "+1"}); dogru("toplu fırlatmalıydı", () -> false); } catch (IslemException e) { esit("satır", 3, () -> e.satir()); dogru("sebep", () -> e.getCause() instanceof IllegalStateException); esit("mesaj sebebinki", e.getCause().getMessage(), () -> e.getMessage()); } esit("hepsi geri alındı", 3, () -> h.altin()); try { h.topluYap(new String[] {"?"}); dogru("bozuk toplu fırlatmalıydı", () -> false); } catch (IslemException e) { esit("bozukta satır", 1, () -> e.satir()); } dogru("IslemException checked", () -> !RuntimeException.class.isAssignableFrom(IslemException.class));`), {
      degis: (s) => sinifDegis(s, "HazineTest", (x) => x.replace(/\bHazine\b/g, "BozukHazine")).replace(/\bfinal\s+((?:(?:public|static|strictfp)\s+)*class\s+Hazine\b)/, "$1").replace(/\bfinal\s+((?:(?:public|synchronized)\s+)*void\s+topluYap\b)/, "$1"),
      kaynak: T(`int k = junit(HazineTest.class, false); dogru("Testlerin yakalamalı: bozuk emirden sonra altını geri almayan hazine", () -> k > 0);`, `class BozukHazine extends Hazine {
    BozukHazine(int a) { super(a); }
    @Override public void topluYap(String[] e) throws IslemException { for (int i = 0; i < e.length; i++) { try { yap(e[i]); } catch (RuntimeException x) { throw new IslemException(i + 1, x.getMessage(), x); } } }
}`),
    }],
    ipucu: ["topluYap başında altını bir değişkende sakla. Geri almak onu yerine koymaktır.", "catch (IllegalArgumentException | IllegalStateException e) ikisini birden yakalar. yap'ta önce denetle, sonra altını değiştir."],
  },
], [
  ["9a1", "catch bloğundan sonra program nereden sürer?", ["try'ın kaldığı satırdan", "try-catch'ten sonraki satırdan"], 1, "try'a geri dönülmez."],
  ["9a2", "Hangisi checked'dir?", ["IOException", "NullPointerException"], 0, "RuntimeException'ın altında değildir."],
  ["9a2", "try içinde return varsa finally çalışır mı?", ["Evet", "Hayır"], 0, "Metot dönmeden hemen önce çalışır."],
  ["9a3", "assertEquals(a, b) içinde beklenen değer hangisi?", ["Birinci", "İkinci"], 0, "Hata mesajı buna göre yazılır."],
  ["9a4", "Yeni istisna fırlatırken eskisini niye verirsin?", ["Asıl sebep kaybolmasın diye", "Derleyici ister"], 0, "getCause() ile okunur."],
]);
}
