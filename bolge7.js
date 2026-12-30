// 7. bölge: Kütük Ovası. FOP sunumları 03a, 03b, 03c: referans ve nesne, String, static, switch, record.
"use strict";
hazirla(6, { portre: "katip", yurt: "Kütük Ovası'nın fethi", zafer: "Katip Lord mührünü sana uzattı. Artık bütün kütükler senin adına tutuluyor." });
ekle(6, [
  {
    id: "7a1", tur: "ana", ad: "Aynı kütük mü?", ozet: "Referans, == ve bellek",
    hikaye: ["Kütük Ovası'nda her şey deftere geçer. Kâtipler iki kaydı karıştırınca köyler birbirine girer.", "Aynı kayıt ile aynı görünen iki kayıt farklı şeylerdir."],
    dersler: [
      D("Ok ve kutu", ["Nesneler heap denen yerde durur. Değişken, nesnenin kendisini değil oraya giden oku tutar.", "== iki okun aynı yeri gösterip göstermediğine bakar."], "int[] a = {1, 2};\nint[] b = a;\nint[] c = {1, 2};\nboolean x = a == b;   // true\nboolean y = a == c;   // false", "Referenz, Heap", "Ok, yığın bellek"),
      D("Metoda ok da kopyalanır", ["Java parametreleri hep kopyalar. Nesnede kopyalanan oktur: metot nesneyi değiştirebilir ama çağıranın değişkenini başka nesneye çeviremez."], "static void dene(int[] d) {\n    d[0] = 9;\n    d = new int[] {5};\n}\n\nint[] k = {1};\ndene(k);\nint s = k[0];", "Call by value", "Değerle aktarma", { adimlar: [[6, { k: "{1}" }, "k diziyi gösterir."], [1, { k: "{9}", d: "k ile aynı" }, "d aynı diziyi gösterir, değişiklik ortaktır."], [2, { k: "{9}", d: "{5}" }, "d artık başka diziyi gösterir, k yerinde."], [7, { s: 9 }, "k hâlâ ilk dizide."]] }),
      D("Derin mi, sığ mı?", ["Sığ kopyada dış nesne yenidir, içindeki oklar aynıdır. Derin kopyada içtekiler de yenidir.", "Yalnızca int tutan bir dizide sığ kopya yeter. Dizilerin dizisinde yetmez."], "int[][] a = {{1}, {2}};\nint[][] b = {a[0], a[1]};\nb[0][0] = 7;\nint s = a[0][0];   // 7", "Flache und tiefe Kopie", "Sığ ve derin kopya"),
    ],
    soru: S("Metot içinde d = null; yazılırsa çağıranın değişkeni null olur mu?", ["Evet", "Hayır"], 1, "Yalnızca okun kopyası değişti."),
    gorev: "Üç metot yaz. ayniMi(int[][] a, int[][] b): içerik aynıysa true, aynı nesne olmaları gerekmez; biri null ise ancak ikisi de null iken true. derinKopya(int[][] a): hiçbir satırı paylaşmayan kopya, null satırlar null kalır. paylasilan(int[][] a, int[][] b): aynı sırada aynı nesneyi gösteren, null olmayan satır sayısı. Hazır Arrays ve clone kullanma.",
    baslangic: P("Kutuk", "// metotlar\n", "System.out.println(\"Burada dene\");"),
    cozum: P("Kutuk", "static boolean satirAyni(int[] a, int[] b) {\n    if (a == null || b == null) {\n        return a == b;\n    }\n    if (a.length != b.length) {\n        return false;\n    }\n    for (int i = 0; i < a.length; i++) {\n        if (a[i] != b[i]) {\n            return false;\n        }\n    }\n    return true;\n}\n\nstatic boolean ayniMi(int[][] a, int[][] b) {\n    if (a == null || b == null) {\n        return a == b;\n    }\n    if (a.length != b.length) {\n        return false;\n    }\n    for (int i = 0; i < a.length; i++) {\n        if (!satirAyni(a[i], b[i])) {\n            return false;\n        }\n    }\n    return true;\n}\n\nstatic int[][] derinKopya(int[][] a) {\n    int[][] y = new int[a.length][];\n    for (int i = 0; i < a.length; i++) {\n        if (a[i] != null) {\n            y[i] = new int[a[i].length];\n            for (int j = 0; j < a[i].length; j++) {\n                y[i][j] = a[i][j];\n            }\n        }\n    }\n    return y;\n}\n\nstatic int paylasilan(int[][] a, int[][] b) {\n    int n = 0;\n    for (int i = 0; i < a.length && i < b.length; i++) {\n        if (a[i] != null && a[i] == b[i]) {\n            n++;\n        }\n    }\n    return n;\n}", "int[][] a = {{1}, {2, 3}};\nSystem.out.println(ayniMi(a, derinKopya(a)));"),
    kontrol: [kaynaktaYok("Arrays ve clone yok", /\bArrays\b|\bclone\b/)],
    test: T(`int[][] a = {{1, 2}, null, {3}}; int[][] k = Kutuk.derinKopya(a); esit("kopyanın içeriği", new int[][] {{1, 2}, null, {3}}, () -> k); esit("ayniMi kopyayla", true, () -> Kutuk.ayniMi(a, k)); esit("paylaşılan satır yok", 0, () -> Kutuk.paylasilan(a, k)); k[0][0] = 9; esit("asıl dizi etkilenmedi", 1, () -> a[0][0]); esit("içerik farklı", false, () -> Kutuk.ayniMi(a, k)); esit("satır uzunluğu farklı", false, () -> Kutuk.ayniMi(new int[][] {{1}}, new int[][] {{1, 0}})); esit("satır sayısı farklı", false, () -> Kutuk.ayniMi(new int[][] {{1}}, new int[][] {{1}, {2}})); esit("null satır ile boş satır", false, () -> Kutuk.ayniMi(new int[][] {null}, new int[][] {{}})); esit("ikisi null", true, () -> Kutuk.ayniMi(null, null)); esit("biri null", false, () -> Kutuk.ayniMi(a, null)); esit("sığ kopya", 2, () -> Kutuk.paylasilan(a, new int[][] {a[0], a[1], a[2], a[0]}));`),
    ipucu: ["Önce tek satırı karşılaştıran bir yardımcı metot yaz. null'da a == b tam istediğin cevabı verir.", "new int[a.length][] satırları null olan bir dış dizi kurar, dolu satırları tek tek ekle."],
  },
  {
    id: "7y1", tur: "yan", sonra: "7a1", ad: "Üç ok, iki kutu", ozet: "Bellek resmi çiz", altin: 140, tip: "oku",
    hikaye: ["Kâtip oklarla dolu bir sayfa bırakmış. Kâğıda kutuları ve okları çizersen kolay, çizmezsen tuzak."],
    tekrar: ["Atama oku değiştirir, nesneyi kopyalamaz.", "Metodun parametresi okun kopyasıdır."],
    gorev: "Ekrana ne yazar?",
    kod: `class Kayit {
    int n;
    Kayit sonraki;
    Kayit(int n) { this.n = n; }
}

static void karistir(Kayit x, Kayit y) {
    x.sonraki = y;
    x = y;
    x.n = x.n + 10;
}

Kayit a = new Kayit(1);
Kayit b = new Kayit(2);
Kayit c = a;
karistir(a, b);
c.n = c.sonraki.n + 1;
System.out.println(a.n + " " + b.n + " " + (a == c) + " " + (c.sonraki == b));`, tahmin: "13 12 true true",
    dene: {
      uye: "static class Kayit { int n; Kayit sonraki; Kayit(int n) { this.n = n; } } static void karistir(Kayit x, Kayit y) { x.sonraki = y; x = y; x.n = x.n + 10; }",
      ana: "Kayit a = new Kayit(1); Kayit b = new Kayit(2); Kayit c = a; karistir(a, b); c.n = c.sonraki.n + 1; System.out.println(a.n + \" \" + b.n + \" \" + (a == c) + \" \" + (c.sonraki == b));",
    },
    ipucu: ["Metotta x = y dendikten sonra x artık b'yi gösterir, a yerinde kalır.", "b.n 12 olur. c ile a aynı nesne: n = 12 + 1."],
  },
  {
    id: "7a2", tur: "ana", ad: "Mühürlü yazılar", ozet: "String metotları",
    hikaye: ["Kütükteki yazılar taşa kazılıdır. Değiştiremezsin, ama yeni bir taşa yenisini kazıyabilirsin."],
    dersler: [
      D("String değişmez", ["Hiçbir String metodu eldeki yazıyı değiştirmez, hepsi yeni bir String döndürür. Sonucu bir yere koymazsan kaybolur."], "String s = \"kale\";\ns.toUpperCase();        // kayboldu\nString t = s.toUpperCase();   // \"KALE\"", "Unveränderlich (immutable)", "Değişmez"),
      D("Harflere bakmak", ["length() uzunluk, charAt(i) i. harf, substring(a, b) a dahil b hariç parça verir. indexOf yoksa -1 döndürür.", "Dizide length parantezsiz, String'de length() parantezlidir."], "\"kervan\".length()         // 6\n\"kervan\".charAt(0)        // 'k'\n\"kervan\".substring(1, 3)  // \"er\"\n\"kervan\".indexOf('v')     // 3", "charAt, substring", "Harf, parça"),
      D("equals, compareTo, StringBuilder", ["İçeriği equals karşılaştırır. compareTo alfabede önceyse eksi, aynıysa 0, sonraysa artı sayı verir.", "Döngüde uzun yazı kurarken StringBuilder kullan: append ile ekler, toString ile bitirirsin."], "StringBuilder b = new StringBuilder();\nfor (int i = 0; i < 3; i++) {\n    b.append(i).append('-');\n}\nString s = b.toString();   // \"0-1-2-\"", "StringBuilder", "Yazı kurucu"),
      D("Satırı parçalara böl", ["trim baştaki ve sondaki boşluğu atar. split bir ayraca göre böler ve String dizisi verir. Ayraç \"\\\\s+\" olursa art arda boşluklar tek sayılır.", "Integer.parseInt rakamlardan oluşan yazıyı int yapar. Rakam dışı bir şey varsa program hatayla durur."], "String[] p = \"  un   12 \".trim().split(\"\\\\s+\");\nString ad = p[0];                  // \"un\"\nint n = Integer.parseInt(p[1]);    // 12\nString[] d = \"a,b\".split(\",\");     // {\"a\", \"b\"}", "split, trim, parseInt", "Böl, kırp, sayıya çevir"),
    ],
    soru: S("String s = \"ab\"; s.concat(\"c\"); sonra s nedir?", ["\"abc\"", "\"ab\""], 1, "Yeni String üretildi ama saklanmadı."),
    gorev: "Üç metot yaz. tersi(String s). palindromMu(String s): boşlukları ve büyük küçük harfi yok sayarak tersi aynı mı; boş yazı palindromdur. sikistir(String s): art arda aynı harfleri sayıyla yaz, tekse sayı yazma: \"aaabcc\" → \"a3bc2\".",
    baslangic: P("Yazi", "// metotlar\n", "System.out.println(\"Burada dene\");"),
    cozum: P("Yazi", "static String tersi(String s) {\n    StringBuilder b = new StringBuilder();\n    for (int i = s.length() - 1; i >= 0; i--) {\n        b.append(s.charAt(i));\n    }\n    return b.toString();\n}\n\nstatic boolean palindromMu(String s) {\n    String t = s.replace(\" \", \"\").toLowerCase();\n    return t.equals(tersi(t));\n}\n\nstatic String sikistir(String s) {\n    StringBuilder b = new StringBuilder();\n    int i = 0;\n    while (i < s.length()) {\n        char c = s.charAt(i);\n        int n = 0;\n        while (i < s.length() && s.charAt(i) == c) {\n            n++;\n            i++;\n        }\n        b.append(c);\n        if (n > 1) {\n            b.append(n);\n        }\n    }\n    return b.toString();\n}", "System.out.println(sikistir(\"aaabcc\"));"),
    test: T(`esit("tersi", "elak", () -> Yazi.tersi("kale")); esit("tersi boş", "", () -> Yazi.tersi("")); esit("palindrom", true, () -> Yazi.palindromMu("Ey edip adanada pide ye")); esit("palindrom değil", false, () -> Yazi.palindromMu("kale")); esit("boş", true, () -> Yazi.palindromMu("  ")); esit("sikistir", "a3bc2", () -> Yazi.sikistir("aaabcc")); esit("tek harf", "x", () -> Yazi.sikistir("x")); esit("boş yazı", "", () -> Yazi.sikistir("")); esit("uzun dizi", "z12", () -> Yazi.sikistir("zzzzzzzzzzzz")); esit("aynı harf iki yerde", "a2ba", () -> Yazi.sikistir("aaba"));`),
    ipucu: ["palindromMu, tersi metodunu kullanabilir. Karşılaştırmada == değil equals.", "sikistir'de içteki while aynı harf sürdükçe i'yi ilerletip saysın, sınırı da kontrol etsin."],
    cirak: S("\"a\" + \"b\" == \"ab\" bazen true çıkıyor, yine de neden equals yazmalıyım?", ["Çünkü == yalnızca aynı nesneyi sorar, sonuç şansa kalır", "Çünkü == String'de derlenmez"], 0, "Java bazı sabit String'leri paylaşır. Çalışırken üretilenlerde == false verir."),
  },
  {
    id: "7y2", tur: "yan", sonra: "7a2", ad: "Gizli mektup", ozet: "char ile hesap", altin: 145,
    hikaye: ["Bir kervandan şifreli mektup çıktı. Harfler alfabede kaydırılmış."],
    tekrar: ["char aslında bir sayıdır: 'c' - 'a' 2 eder, (char) ('a' + 2) 'c' olur.", "% 26 ile sondan başa dönersin."],
    gorev: "sifrele(String s, int k): a-z harflerini k kadar ileri kaydırır (z'den sonra a), A-Z de aynı şekilde, başka işaretler değişmez. k eksi ya da 26'dan büyük olabilir. kir(String s): 26 anahtarı dener ve içinde \"kral\" geçen ilk çözümü döndürür, yoksa null.",
    baslangic: P("Sifre", "// metotlar\n", "System.out.println(\"Burada dene\");"),
    cozum: P("Sifre", "static char kaydir(char c, char ilk, int k) {\n    return (char) (ilk + ((c - ilk + k) % 26 + 26) % 26);\n}\n\nstatic String sifrele(String s, int k) {\n    StringBuilder b = new StringBuilder();\n    for (int i = 0; i < s.length(); i++) {\n        char c = s.charAt(i);\n        if (c >= 'a' && c <= 'z') {\n            c = kaydir(c, 'a', k);\n        } else if (c >= 'A' && c <= 'Z') {\n            c = kaydir(c, 'A', k);\n        }\n        b.append(c);\n    }\n    return b.toString();\n}\n\nstatic String kir(String s) {\n    for (int k = 0; k < 26; k++) {\n        String t = sifrele(s, k);\n        if (t.indexOf(\"kral\") >= 0) {\n            return t;\n        }\n    }\n    return null;\n}", "System.out.println(kir(sifrele(\"kral yarin geliyor\", 5)));"),
    test: T(`esit("ileri", "def", () -> Sifre.sifrele("abc", 3)); esit("başa dönme", "abC", () -> Sifre.sifrele("yzA", 2)); esit("işaretler", "b, b! 7", () -> Sifre.sifrele("a, a! 7", 1)); esit("eksi anahtar", "zab", () -> Sifre.sifrele("abc", -1)); esit("çok eksi", "zab", () -> Sifre.sifrele("abc", -53)); esit("büyük anahtar", "bcd", () -> Sifre.sifrele("abc", 27)); esit("kir", "yarin kral gelir", () -> Sifre.kir(Sifre.sifrele("yarin kral gelir", 11))); esit("kırılamayan", null, () -> Sifre.kir("xx"));`),
    ipucu: ["Eksi sayıda % eksi sonuç verir. ((x % 26) + 26) % 26 her zaman 0 - 25 arasıdır.", "(char) ('a' + ((c - 'a' + k) % 26 + 26) % 26)"],
  },
  {
    id: "7a3", tur: "ana", ad: "Ortak defter", ozet: "static: sınıfın malı",
    hikaye: ["Her vatandaşın kendi adı var ama nüfus defteri bir tane. Ortak olan şey kişiye değil, krallığa aittir."],
    dersler: [
      D("Nesnenin mi, sınıfın mı?", ["static nitelik sınıfa aittir ve tektir. Bütün nesneler aynı kutuyu görür.", "Sınıf adıyla yazılır: Vatandas.sayi. Böylece okuyan ortak olduğunu anlar."], "class Vatandas {\n    static int sayi = 0;\n    final int no;\n    Vatandas() {\n        sayi++;\n        no = sayi;\n    }\n}\nVatandas a = new Vatandas();\nVatandas b = new Vatandas();\nint n = Vatandas.sayi;", "Klassenattribut", "Sınıf niteliği", { adimlar: [[7, { "Vatandas.sayi": 0 }, "Henüz kimse yok."], [5, { "Vatandas.sayi": 1, "a.no": 1 }, "İlk vatandaş."], [5, { "Vatandas.sayi": 2, "a.no": 1, "b.no": 2 }, "Ortak sayaç arttı, a.no yerinde kaldı."], [9, { n: 2 }, "Sayaç sınıftan okunur."]] }),
      D("static metotta this yoktur", ["static metot nesnesiz çağrılır, bu yüzden nesnenin niteliklerine doğrudan erişemez. main de bu yüzden nesne metodunu nesnesiz çağıramaz."], "static int kacVatandas() {\n    return sayi;       // olur\n    // return no;      // hangi vatandaşın?\n}", "Klassenmethode", "Sınıf metodu"),
      D("Sabit ve gizli constructor", ["static final sabitler BÜYÜK_HARFLE yazılır. private constructor, nesne kurmayı yalnızca sınıfın kendisine bırakır. O zaman nesneyi static bir metot verir."], "class Taht {\n    static final int BASAMAK = 7;\n    private static Taht tek;\n    private Taht() { }\n    static Taht al() {\n        if (tek == null) {\n            tek = new Taht();\n        }\n        return tek;\n    }\n}", "Konstante, Fabrikmethode", "Sabit, üretici metot"),
    ],
    soru: S("static metottan static olmayan bir niteliğe doğrudan erişilirse?", ["Derlenmez", "0 okunur"], 0, "Ortada nesne yok."),
    gorev: "Tapu sınıfı: constructor private. static Tapu ver(String sahip): sahip null ya da boşsa null, değilse yeni tapu. no 1'den başlayıp her tapuda 1 artar; reddedilenler numara harcamaz. static final int SINIR = 5: SINIR kadar geçerli tapudan sonra ver null döndürür. void iptal(): tapuyu geçersiz yapar ve yer açar, iki kez iptal bir kez sayılır. static int gecerli(), int no(), String sahip().",
    baslangic: P("Nufus", "", "System.out.println(\"Tapu sınıfını yaz\");") + "\nclass Tapu {\n    \n}\n",
    cozum: P("Nufus", "", "System.out.println(Tapu.ver(\"Ada\").no());") + "\nclass Tapu {\n    static final int SINIR = 5;\n    private static int sonNo = 0;\n    private static int gecerli = 0;\n\n    private final int no;\n    private final String sahip;\n    private boolean iptal = false;\n\n    private Tapu(String sahip) {\n        this.sahip = sahip;\n        sonNo++;\n        no = sonNo;\n        gecerli++;\n    }\n\n    static Tapu ver(String sahip) {\n        if (sahip == null || sahip.equals(\"\") || gecerli >= SINIR) {\n            return null;\n        }\n        return new Tapu(sahip);\n    }\n\n    void iptal() {\n        if (!iptal) {\n            iptal = true;\n            gecerli--;\n        }\n    }\n\n    static int gecerli() {\n        return gecerli;\n    }\n\n    int no() {\n        return no;\n    }\n\n    String sahip() {\n        return sahip;\n    }\n}\n",
    kontrol: [kaynakta("Constructor private", /private\s+Tapu\s*\(/)],
    test: T(`esit("null sahip", null, () -> Tapu.ver(null)); esit("boş sahip", null, () -> Tapu.ver("")); Tapu a = Tapu.ver("Ada"), b = Tapu.ver("Bora"); esit("ilk no", 1, () -> a.no()); esit("ikinci no", 2, () -> b.no()); esit("sahip", "Bora", () -> b.sahip()); esit("gecerli", 2, () -> Tapu.gecerli()); Tapu.ver("c"); Tapu.ver("d"); esit("beşinci hâlâ olur", 5, () -> Tapu.ver("e").no()); esit("altıncı olmaz", null, () -> Tapu.ver("f")); a.iptal(); a.iptal(); esit("iki iptal bir sayılır", 4, () -> Tapu.gecerli()); esit("yer açıldı, numara sürüyor", 6, () -> Tapu.ver("g").no()); esit("SINIR", 5, () -> Tapu.SINIR);`),
    ipucu: ["İki static sayaç gerekiyor: son verilen numara ve geçerli tapu sayısı. İptal yalnızca ikincisini azaltır.", "İptal edildiğini nesnenin kendi boolean niteliğinde tut."],
  },
  {
    id: "7y3", tur: "yan", sonra: "7a3", ad: "Sayaç kaçakçısı", ozet: "Fazladan static bul", altin: 145, casus: true,
    hikaye: ["Casus bir static ekleyip bir static silmiş. Artık herkesin adı aynı, sayaç ise hep 1."],
    tekrar: ["Her nesnede farklı olması gereken şey static olmamalı.", "Hepsi için bir tane olması gereken şey static olmalı."],
    gorev: "Çıktı Ada 1, Bora 2, toplam 2 olmalı (üç satır). Yalnızca Koylu sınıfını düzelt.",
    baslangic: P("Koyler", "", "Koylu a = new Koylu(\"Ada\");\nKoylu b = new Koylu(\"Bora\");\nSystem.out.println(a.kart());\nSystem.out.println(b.kart());\nSystem.out.println(\"toplam \" + b.toplam());") + "\nclass Koylu {\n    private static String ad;\n    private int sayi = 0;\n    private final int no;\n\n    Koylu(String ad) {\n        this.ad = ad;\n        sayi++;\n        no = sayi;\n    }\n\n    String kart() {\n        return ad + \" \" + no;\n    }\n\n    int toplam() {\n        return sayi;\n    }\n}\n",
    cozum: P("Koyler", "", "Koylu a = new Koylu(\"Ada\");\nKoylu b = new Koylu(\"Bora\");\nSystem.out.println(a.kart());\nSystem.out.println(b.kart());\nSystem.out.println(\"toplam \" + b.toplam());") + "\nclass Koylu {\n    private String ad;\n    private static int sayi = 0;\n    private final int no;\n\n    Koylu(String ad) {\n        this.ad = ad;\n        sayi++;\n        no = sayi;\n    }\n\n    String kart() {\n        return ad + \" \" + no;\n    }\n\n    int toplam() {\n        return sayi;\n    }\n}\n",
    kontrol: [cikti(() => "Ada 1\nBora 2\ntoplam 2")],
    test: T(`Koylu a = new Koylu("x"), b = new Koylu("y"), c = new Koylu("z"); esit("ilk", "x 1", () -> a.kart()); esit("üçüncü", "z 3", () -> c.kart()); esit("herkes aynı toplamı görür", 3, () -> a.toplam());`),
    ipucu: ["Nitelikleri tek tek sor: her köylüde ayrı mı, köyde bir tane mi?", "ad kişiye ait, sayi ortak."],
  },
  {
    id: "7a4", tur: "ana", ad: "Hangi rafa?", ozet: "switch ve enum",
    hikaye: ["Her belge türüne göre bir rafa gider. Uzun if zincirleri kâtipleri yormuş."],
    dersler: [
      D("Klasik switch", ["Değere uyan case'ten başlar ve break görene kadar aşağı akar. break unutulursa alttaki case'ler de çalışır.", "Sınavda bu akış sık sorulur. default hiçbirine uymayanlar içindir."], "int n = 0;\nswitch (2) {\n    case 1:\n        n += 1;\n    case 2:\n        n += 10;\n    case 3:\n        n += 100;\n        break;\n    default:\n        n = -1;\n}", "switch, break, Fall-Through", "Aşağı akma", { adimlar: [[1, { n: 0 }, "Değer 2."], [5, { n: 10 }, "case 2'den başlar."], [7, { n: 110 }, "break yok, case 3'e aktı."], [8, { n: 110 }, "break, switch biter."]] }),
      D("Ok işaretli switch", ["case X -> yazımında akma yoktur. switch bir değer de üretebilir, o zaman bütün durumlar kapsanmalı ve sonuna ; konur.", "Birden çok değer virgülle yazılır. Blok gerekiyorsa değeri yield verir."], "int gun = switch (ay) {\n    case 2 -> 28;\n    case 4, 6, 9, 11 -> 30;\n    default -> 31;\n};", "switch-Ausdruck", "Değer üreten switch"),
      D("enum ile", ["case'lerde enum adını tek başına yazarsın: case KUZEY. Hepsi yazıldıysa değer üreten switch'te default gerekmez, yeni bir sabit eklenirse derleyici seni uyarır."], "int dx = switch (yon) {\n    case DOGU -> 1;\n    case BATI -> -1;\n    case KUZEY, GUNEY -> 0;\n};", "enum im switch", "switch'te enum"),
    ],
    soru: S("Klasik switch'te break yazılmazsa?", ["Sonraki case'in kodu da çalışır", "Derlenmez"], 0, "Buna Fall-Through denir."),
    gorev: "enum Belge { FERMAN, MEKTUP, SENET, HARITA } verildi. static int raf(Belge b): FERMAN 1, MEKTUP ve SENET 2, HARITA 3. static int gunler(int ay, int yil): ayın gün sayısı; geçersiz ayda 0; şubat artık yılda 29. Artık yıl: 4'e bölünür ama 100'e bölünmez, ya da 400'e bölünür. static int hesap(int a, char islem, int b): + - * /, bilinmeyen işlemde ve 0'a bölmede 0. Üçünde de switch kullan.",
    baslangic: P("Raf", "// metotlar\n", "System.out.println(\"Burada dene\");") + "\nenum Belge { FERMAN, MEKTUP, SENET, HARITA }\n",
    cozum: P("Raf", "static int raf(Belge b) {\n    return switch (b) {\n        case FERMAN -> 1;\n        case MEKTUP, SENET -> 2;\n        case HARITA -> 3;\n    };\n}\n\nstatic int gunler(int ay, int yil) {\n    boolean artik = yil % 4 == 0 && yil % 100 != 0 || yil % 400 == 0;\n    return switch (ay) {\n        case 2 -> artik ? 29 : 28;\n        case 4, 6, 9, 11 -> 30;\n        case 1, 3, 5, 7, 8, 10, 12 -> 31;\n        default -> 0;\n    };\n}\n\nstatic int hesap(int a, char islem, int b) {\n    return switch (islem) {\n        case '+' -> a + b;\n        case '-' -> a - b;\n        case '*' -> a * b;\n        case '/' -> b == 0 ? 0 : a / b;\n        default -> 0;\n    };\n}", "System.out.println(gunler(2, 2027));") + "\nenum Belge { FERMAN, MEKTUP, SENET, HARITA }\n",
    kontrol: [{ ad: "Üç switch var", ok: (c) => say(temiz(c.src), /\bswitch\b/g) >= 3 }],
    test: T(`esit("FERMAN", 1, () -> Raf.raf(Belge.FERMAN)); esit("SENET", 2, () -> Raf.raf(Belge.SENET)); esit("HARITA", 3, () -> Raf.raf(Belge.HARITA)); esit("nisan", 30, () -> Raf.gunler(4, 2027)); esit("aralık", 31, () -> Raf.gunler(12, 2027)); esit("13. ay", 0, () -> Raf.gunler(13, 2027)); esit("şubat 2028", 29, () -> Raf.gunler(2, 2028)); esit("şubat 2100", 28, () -> Raf.gunler(2, 2100)); esit("şubat 2000", 29, () -> Raf.gunler(2, 2000)); esit("7 - 9", -2, () -> Raf.hesap(7, '-', 9)); esit("7 / 2", 3, () -> Raf.hesap(7, '/', 2)); esit("7 / 0", 0, () -> Raf.hesap(7, '/', 0)); esit("bilinmeyen işlem", 0, () -> Raf.hesap(7, '?', 2));`),
    ipucu: ["Artık yılı önce bir boolean'a koy, switch'in içinde ? : ile kullan.", "case '/' -> b == 0 ? 0 : a / b;"],
  },
  {
    id: "7y4", tur: "yan", sonra: "7a4", ad: "Akan raflar", ozet: "break nerede?", altin: 145, tip: "oku",
    hikaye: ["Rafların arasına oluk açılmış, belgeler aşağı kayıyor. Hangi belge nerede durur?"],
    tekrar: ["Klasik switch break görene kadar akar.", "default ortada da olabilir, sırası akışı etkiler."],
    gorev: "Ekrana ne yazar?",
    kod: `String s = "";
for (int i = 1; i <= 4; i++) {
    switch (i) {
        case 1:
            s += "a";
        case 3:
            s += "b";
            break;
        default:
            s += "c";
        case 5:
            s += "d";
    }
}
System.out.println(s);`, tahmin: "abcdbcd",
    ipucu: ["i = 1: case 1'den girer, 3'e akar, break. i = 2 hiçbirine uymaz, default'a gider.", "Turlar: ab, cd, b, cd."],
  },
  {
    id: "7a5", tur: "ana", ad: "Kısa kayıt", ozet: "record",
    hikaye: ["Kâtip aynı constructor'ı, aynı equals'ı bin kez yazmaktan yoruldu. Java'nın bunun için kısa bir formu var."],
    dersler: [
      D("Tek satırlık sınıf", ["record, yalnızca veri taşıyan değişmez bir sınıftır. Constructor, equals, hashCode, toString ve her parça için okuma metodu hazır gelir.", "Okuma metodunun adı parçanın adıdır: k.x(), getX() değil."], "record Konum(int x, int y) { }\n\nKonum k = new Konum(2, 5);\nint a = k.x();\nboolean e = k.equals(new Konum(2, 5));   // true\nString s = k.toString();   // \"Konum[x=2, y=5]\"", "Record", "Kayıt sınıfı"),
      D("Kendi metotların", ["Record'a metot ekleyebilirsin. Parçalar final olduğu için değiştiren metot yeni bir record döndürür."], "record Konum(int x, int y) {\n    Konum git(int dx, int dy) {\n        return new Konum(x + dx, y + dy);\n    }\n}", "Unveränderlicher Wert", "Değişmez değer"),
      D("Constructor'da denetim", ["Parametresiz yazılan kısa constructor, değerler yerleşmeden önce çalışır. Parametreleri burada düzeltebilirsin."], "record Aralik(int alt, int ust) {\n    Aralik {\n        if (alt > ust) {\n            int t = alt;\n            alt = ust;\n            ust = t;\n        }\n    }\n}", "Kompakter Konstruktor", "Kısa yapıcı"),
    ],
    soru: S("record Konum(int x, int y) için k.x = 3; yazılabilir mi?", ["Evet", "Hayır, parçalar final"], 1, "Yeni bir Konum kurmalısın."),
    gorev: "record Kesir(int pay, int payda) yaz. Kısa constructor kesri sadeleştirsin: payı ve paydayı en büyük ortak bölenlerine bölsün. Onu Öklid bulur: b 0 olana kadar a ile b yerine b ile a % b koy, kalan a cevaptır. Payda hep artı olsun (payda 0 gelmeyecek). Metotlar: Kesir topla(Kesir b), Kesir carp(Kesir b), boolean kucuk(Kesir b), toString \"3/4\", payda 1 ise yalnızca \"3\".",
    baslangic: P("Matematik", "", "System.out.println(\"Kesir record'u\");") + "\n",
    cozum: P("Matematik", "", "System.out.println(new Kesir(1, 2).topla(new Kesir(1, 4)));") + "\nrecord Kesir(int pay, int payda) {\n    Kesir {\n        int a = pay < 0 ? -pay : pay;\n        int b = payda < 0 ? -payda : payda;\n        while (b != 0) {\n            int r = a % b;\n            a = b;\n            b = r;\n        }\n        if (payda < 0) {\n            a = -a;\n        }\n        pay /= a;\n        payda /= a;\n    }\n\n    Kesir topla(Kesir b) {\n        return new Kesir(pay * b.payda + b.pay * payda, payda * b.payda);\n    }\n\n    Kesir carp(Kesir b) {\n        return new Kesir(pay * b.pay, payda * b.payda);\n    }\n\n    boolean kucuk(Kesir b) {\n        return pay * b.payda < b.pay * payda;\n    }\n\n    @Override\n    public String toString() {\n        return payda == 1 ? \"\" + pay : pay + \"/\" + payda;\n    }\n}\n",
    kontrol: [kaynakta("Kesir bir record", /\brecord\s+Kesir\b/)],
    test: T(`esit("sadeleşme", "3/4", () -> new Kesir(6, 8).toString()); esit("eksi payda", "-1/2", () -> new Kesir(2, -4).toString()); esit("iki eksi", "1/2", () -> new Kesir(-2, -4).toString()); esit("tam sayı", "3", () -> new Kesir(6, 2).toString()); esit("sıfır", "0", () -> new Kesir(0, -5).toString()); esit("equals", true, () -> new Kesir(1, 2).equals(new Kesir(4, 8))); esit("topla", new Kesir(5, 6), () -> new Kesir(1, 2).topla(new Kesir(1, 3))); esit("carp", new Kesir(1, 3), () -> new Kesir(2, 3).carp(new Kesir(1, 2))); esit("kucuk", true, () -> new Kesir(-1, 2).kucuk(new Kesir(1, 3))); esit("eşitse küçük değil", false, () -> new Kesir(1, 2).kucuk(new Kesir(2, 4)));`),
    ipucu: ["Payı ve paydayı en büyük ortak bölenlerine böl. 12 ile 18 için: (12, 18), (18, 12), (12, 6), (6, 0), cevap 6.", "Bölen g eksi paydada -g alınırsa ikisini g'ye bölmek işareti de düzeltir."],
  },
  {
    id: "7y5", tur: "yan", sonra: "7a5", ad: "Tozlu arşiv", ozet: "Eski sınıfı record yap", altin: 150,
    hikaye: ["Kraliyet arşivinden 40 satırlık bir sınıf çıktı. Aynı işi birkaç satır yapabilir ve içinde gizli bir hata da var."],
    tekrar: ["record equals, hashCode ve toString'i hazır verir.", "Eski kodu yenilerken davranışını testle koru."],
    gorev: "Sikke sınıfını record Sikke(String metal, int deger) yap. Hazır gelen hiçbir şeyi elle yazma. toplam ve ayni metotları çalışmaya devam etsin; ayni, new String ile kurulmuş metallerde de doğru cevap vermeli. main'i yeni okuma metotlarına uyarla, çıktı değişmesin.",
    baslangic: P("Arsiv", "static int toplam(Sikke[] s) {\n    int t = 0;\n    for (Sikke x : s) {\n        t += x.getDeger();\n    }\n    return t;\n}\n\nstatic boolean ayni(Sikke a, Sikke b) {\n    return a.getMetal() == b.getMetal() && a.getDeger() == b.getDeger();\n}", "Sikke[] s = {new Sikke(\"altın\", 5), new Sikke(\"gümüş\", 2)};\nSystem.out.println(s[0].getMetal() + \" \" + toplam(s));") + "\nclass Sikke {\n    private final String metal;\n    private final int deger;\n\n    Sikke(String metal, int deger) {\n        this.metal = metal;\n        this.deger = deger;\n    }\n\n    String getMetal() {\n        return metal;\n    }\n\n    int getDeger() {\n        return deger;\n    }\n}\n",
    cozum: P("Arsiv", "static int toplam(Sikke[] s) {\n    int t = 0;\n    for (Sikke x : s) {\n        t += x.deger();\n    }\n    return t;\n}\n\nstatic boolean ayni(Sikke a, Sikke b) {\n    return a.equals(b);\n}", "Sikke[] s = {new Sikke(\"altın\", 5), new Sikke(\"gümüş\", 2)};\nSystem.out.println(s[0].metal() + \" \" + toplam(s));") + "\nrecord Sikke(String metal, int deger) {\n}\n",
    kontrol: [cikti(() => "altın 7", "Çıktı aynı kaldı"), kaynakta("Sikke bir record", /\brecord\s+Sikke\b/), kaynaktaYok("Hazır gelenler elle yazılmadı", /getMetal|getDeger|hashCode|boolean\s+equals/)],
    test: T(`Sikke a = new Sikke(new String("altın"), 5), b = new Sikke(new String("altın"), 5); esit("aynı içerik", true, () -> Arsiv.ayni(a, b)); esit("başka değer", false, () -> Arsiv.ayni(a, new Sikke("altın", 6))); esit("toplam", 10, () -> Arsiv.toplam(new Sikke[] {a, b}));`),
    ipucu: ["Gizli hata: String'ler == ile karşılaştırılmış.", "ayni tek satır olabilir: return a.equals(b);"],
  },
  {
    id: "7b", tur: "boss", ad: "Katip Lord", ozet: "Kütük Ovası'nı fethet",
    hikaye: ["Bu ovada söz uçar, yazı kalır. Bana dağınık satırlardan düzenli bir kütük çıkar!", "Satırlar bozuk, komutlar karışık. Bir kâtip hiçbir satırda şaşırmaz."],
    tekrar: ["1. Kayit record'u: ad ve altin.", "2. Kutuk sınıfı en çok 10 kayıt tutar.", "3. isle(String satir) komutu çözer: EKLE, SIL, VER, TOPLA.", "4. Geçersiz her satır için HATA döner, kütük değişmez."],
    gorev: "record Kayit(String ad, int altin). Kutuk sınıfı, String isle(String satir): \"EKLE ad altin\" yeni kayıt, ad varsa altınını artırır → \"ad=yeni altın\". \"SIL ad\" → \"silindi\". \"VER a b n\": a'dan b'ye n altın → \"tamam\". \"TOPLA\" → toplam altın. \"HATA\" durumları: yanlış sözcük sayısı, bilinmeyen komut, olmayan ad, yetmeyen altın, 10 dolu iken yeni ad, rakam dışı ya da boş sayı. Baştaki, sondaki ve aradaki fazla boşluklar sorun değil. String toString(): ekleme sırasıyla \"ad=altin\" virgülle.",
    baslangic: P("Divan", "", "Kutuk k = new Kutuk();\nSystem.out.println(k.isle(\"EKLE ada 5\"));") + "\nclass Kutuk {\n    // İpucu: \"a b\".split(\" \") {\"a\", \"b\"} dizisini, \" a \".trim() \"a\" verir.\n    // \"\\\\s+\" ile bölersen art arda boşluklar tek sayılır.\n    // Integer.parseInt(\"12\") 12 sayısını verir.\n\n    String isle(String satir) {\n        return \"HATA\";\n    }\n}\n",
    cozum: P("Divan", "", "Kutuk k = new Kutuk();\nSystem.out.println(k.isle(\"EKLE ada 5\"));") + `
record Kayit(String ad, int altin) {
}

class Kutuk {
    private final Kayit[] kayitlar = new Kayit[10];
    private int n = 0;

    private int bul(String ad) {
        for (int i = 0; i < n; i++) {
            if (kayitlar[i].ad().equals(ad)) {
                return i;
            }
        }
        return -1;
    }

    private void degis(int i, int fark) {
        kayitlar[i] = new Kayit(kayitlar[i].ad(), kayitlar[i].altin() + fark);
    }

    private static int sayi(String s) {
        for (int i = 0; i < s.length(); i++) {
            if (s.charAt(i) < '0' || s.charAt(i) > '9') {
                return -1;
            }
        }
        return Integer.parseInt(s);
    }

    String isle(String satir) {
        String[] p = satir.trim().split("\\\\s+");
        String anahtar = p[0] + p.length;
        return switch (anahtar) {
            case "EKLE3" -> isleEkle(p[1], sayi(p[2]));
            case "SIL2" -> sil(bul(p[1]));
            case "VER4" -> ver(bul(p[1]), bul(p[2]), sayi(p[3]));
            case "TOPLA1" -> "" + toplam();
            default -> "HATA";
        };
    }

    private String isleEkle(String ad, int altin) {
        int i = bul(ad);
        if (altin < 0 || i < 0 && n == kayitlar.length) {
            return "HATA";
        }
        if (i < 0) {
            i = n;
            kayitlar[n] = new Kayit(ad, altin);
            n++;
        } else {
            degis(i, altin);
        }
        return ad + "=" + kayitlar[i].altin();
    }

    private String sil(int i) {
        if (i < 0) {
            return "HATA";
        }
        for (int j = i; j < n - 1; j++) {
            kayitlar[j] = kayitlar[j + 1];
        }
        n--;
        return "silindi";
    }

    private String ver(int a, int b, int altin) {
        if (a < 0 || b < 0 || altin < 0 || kayitlar[a].altin() < altin) {
            return "HATA";
        }
        degis(a, -altin);
        degis(b, altin);
        return "tamam";
    }

    private int toplam() {
        int t = 0;
        for (int i = 0; i < n; i++) {
            t += kayitlar[i].altin();
        }
        return t;
    }

    @Override
    public String toString() {
        StringBuilder b = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) {
                b.append(',');
            }
            b.append(kayitlar[i].ad()).append('=').append(kayitlar[i].altin());
        }
        return b.toString();
    }
}
`,
    kontrol: [kaynakta("Kayit bir record", /\brecord\s+Kayit\b/), kaynakta("switch kullanıldı", /\bswitch\b/)],
    test: T(`Kutuk k = new Kutuk(); esit("boş TOPLA", "0", () -> k.isle("TOPLA")); esit("EKLE", "ada=5", () -> k.isle("EKLE ada 5")); esit("fazla boşluk", "bora=7", () -> k.isle("  EKLE   bora  7 ")); esit("üstüne ekleme", "ada=9", () -> k.isle("EKLE ada 4")); esit("VER", "tamam", () -> k.isle("VER ada bora 9")); esit("toString", "ada=0,bora=16", () -> k.toString()); esit("yetmeyen altın", "HATA", () -> k.isle("VER ada bora 1")); esit("kendine VER", "tamam", () -> k.isle("VER bora bora 3")); esit("olmayan ad", "HATA", () -> k.isle("VER bora cem 3")); esit("TOPLA", "16", () -> k.isle("TOPLA")); esit("bozuk sayı", "HATA", () -> k.isle("EKLE ada 5x")); esit("eksi sayı", "HATA", () -> k.isle("EKLE ada -5")); esit("eksik sözcük", "HATA", () -> k.isle("EKLE ada")); esit("fazla sözcük", "HATA", () -> k.isle("TOPLA ada")); esit("bilinmeyen komut", "HATA", () -> k.isle("YAK ada")); esit("boş satır", "HATA", () -> k.isle("   ")); esit("hatalar kütüğü bozmadı", "ada=0,bora=16", () -> k.toString()); esit("SIL", "silindi", () -> k.isle("SIL ada")); esit("SIL yok", "HATA", () -> k.isle("SIL ada")); esit("kalan", "bora=16", () -> k.toString()); for (int i = 1; i < 10; i++) k.isle("EKLE k" + i + " 1"); esit("on kayıttan sonra yeni ad", "HATA", () -> k.isle("EKLE yeni 1")); esit("ama var olan artar", "k9=2", () -> k.isle("EKLE k9 1")); k.isle("SIL k9"); esit("yer açılınca olur", "yeni=1", () -> k.isle("EKLE yeni 1"));`),
    ipucu: ["Yardımcı metotlar yaz: ada göre sıra numarası bulan (yoksa -1), rakam denetleyip sayıya çeviren (olmazsa -1). Record değişmez, altın değişince yenisini kur.", "satir.trim().split(\"\\\\s+\") parçaları verir. switch (p[0]) içinde önce p.length'e bak."],
  },
], [
  ["7a1", "İki dizi için a == b ne sorar?", ["İçerikleri aynı mı", "Aynı nesne mi"], 1, "İçerik için eleman eleman bakmak gerekir."],
  ["7a2", "\"kale\".substring(1, 3) nedir?", ["\"al\"", "\"ale\"", "\"ka\""], 0, "1 dahil, 3 hariç."],
  ["7a3", "Üç nesnesi olan sınıfta static bir niteliğin kaç kopyası vardır?", ["1", "3"], 0, "Sınıfa aittir."],
  ["7a4", "Oklu switch'te Fall-Through olur mu?", ["Evet", "Hayır"], 1, "Yalnızca uyan dal çalışır."],
  ["7a5", "record Konum(int x, int y) için x'i okuyan metot?", ["getX()", "x()"], 1, "Parçanın adıyla aynıdır."],
]);
