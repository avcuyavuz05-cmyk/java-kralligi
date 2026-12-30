// 4. bölge: Demirdağ. FOP sunumu 01e: enum, nitelikler, metotlar, constructor.
"use strict";
hazirla(3, { portre: "ors", yurt: "Demirdağ'ın fethi", zafer: "Usta Örs çekicini sana uzattı. Demirdağ'ın 10 zırhlı askeri orduna katıldı." });
ekle(3, [
  {
    id: "4a1", tur: "ana", ad: "Çekiç vuruşu", ozet: "Kendi metodunu yaz",
    hikaye: ["Demirciler aynı işi her gün baştan tarif etmez, işe bir isim verir. Sen de kendi komutlarını yaratacaksın."],
    dersler: [
      D("Metot, isim verilmiş iştir", ["Parantezin içine işin ihtiyaç duyduğu değerler, yani parametreler yazılır. Başındaki int, sonucun tipidir.", "return sonucu çağırana geri verir ve metodu o anda bitirir."], "static int alan(int en, int boy) {\n    return en * boy;\n}", "Methode, Parameter, Rückgabe", "Metot, parametre, dönüş"),
      D("Çağırınca ne olur?", ["Çağrıdaki değerler parametrelere kopyalanır, gövde çalışır, sonuç çağrının yerine geçer."], "int a = alan(3, 4);\nint b = alan(a, 2) + 1;", "Methodenaufruf", "Metot çağrısı", { adimlar: [[0, { en: 3, boy: 4 }, "3 ve 4 parametrelere kopyalandı."], [0, { a: 12 }, "return 12, çağrının yerine geçti."], [1, { a: 12, en: 12, boy: 2 }, "Bu kez ilk parametre a'nın değeri."], [1, { a: 12, b: 25 }, "24 döndü, 1 eklendi."]] }),
      D("Yazdırmak ile döndürmek", ["println insana gösterir, return programa verir. Döndürülmeyen sonuçla hesap yapamazsın.", "Hiçbir şey döndürmeyen metodun tipi void'dir."], "static void selamla(int kez) {\n    for (int i = 0; i < kez; i++) {\n        System.out.println(\"Selam\");\n    }\n}", "void", "Değer döndürmeyen"),
      D("Her yol bir return ister", ["Dönüş tipi int ise metot hangi yoldan giderse gitsin bir int döndürmeli. Yoksa kod derlenmez."], "static int isaret(int n) {\n    if (n < 0) {\n        return -1;\n    }\n    return 1;\n}", "Rückgabeanweisung", "Döndürme emri"),
    ],
    soru: [S("static int f(int x) { return x * 2; } için f(f(3)) kaçtır?", ["6", "9", "12"], 2, "f(3) = 6, sonra f(6) = 12."), S("return satırından sonra aynı bloktaki satır çalışır mı?", ["Evet", "Hayır"], 1, "return metodu bitirir. Java sonraki satır için derleme hatası bile verir.")],
    gorev: "İki metot yaz. enBuyuk(int a, int b, int c) üç sayının en büyüğünü döndürsün. kilicPuani(int celik, int ustalik) şunu hesaplasın: çelik ile ustalığın çarpımı, ama 100'ü aşarsa 100, eksiyse 0.",
    baslangic: P("Demirhane", "// metotlarını buraya yaz\n", "System.out.println(\"Metotları yazınca burada dene\");\n// System.out.println(enBuyuk(3, 9, 5));"),
    cozum: P("Demirhane", "static int enBuyuk(int a, int b, int c) {\n    int m = a;\n    if (b > m) {\n        m = b;\n    }\n    if (c > m) {\n        m = c;\n    }\n    return m;\n}\n\nstatic int kilicPuani(int celik, int ustalik) {\n    int p = celik * ustalik;\n    if (p > 100) {\n        return 100;\n    }\n    if (p < 0) {\n        return 0;\n    }\n    return p;\n}", "System.out.println(enBuyuk(3, 9, 5));\nSystem.out.println(kilicPuani(7, 8));"),
    test: T(`esit("enBuyuk(3, 9, 5)", 9, () -> Demirhane.enBuyuk(3, 9, 5)); esit("enBuyuk(9, 3, 5)", 9, () -> Demirhane.enBuyuk(9, 3, 5)); esit("enBuyuk(1, 2, 8)", 8, () -> Demirhane.enBuyuk(1, 2, 8)); esit("enBuyuk(-4, -2, -9)", -2, () -> Demirhane.enBuyuk(-4, -2, -9)); esit("enBuyuk(4, 4, 4)", 4, () -> Demirhane.enBuyuk(4, 4, 4));
esit("kilicPuani(7, 8)", 56, () -> Demirhane.kilicPuani(7, 8)); esit("kilicPuani(10, 10)", 100, () -> Demirhane.kilicPuani(10, 10)); esit("kilicPuani(11, 10)", 100, () -> Demirhane.kilicPuani(11, 10)); esit("kilicPuani(-1, 5)", 0, () -> Demirhane.kilicPuani(-1, 5)); esit("kilicPuani(0, 9)", 0, () -> Demirhane.kilicPuani(0, 9));`),
    ipucu: ["Metotlar main'in dışında ama sınıfın içinde durur ve static ile başlar.", "static int enBuyuk(int a, int b, int c) { int m = a; if (b > m) m = b; ... return m; }"],
    cirak: S("Sonucu println ile yazdırsam olmaz mıydı?", ["Olmazdı, başka bir hesap o sonucu kullanamazdı", "Olurdu, ikisi aynı şey"], 0, "Yazdırılan değer ekrana gider. return ise değeri çağıran koda verir."),
  },
  {
    id: "4y1", tur: "yan", sonra: "4a1", ad: "Saf maden", ozet: "Asal sayıyı tanı", altin: 100,
    hikaye: ["Saf maden bölünmez: yalnızca bire ve kendisine bölünür. Tüccarlar sahtesini satmaya çalışıyor."],
    tekrar: ["boolean döndüren metot bir soruya cevap verir.", "Bir karşı örnek bulunca hemen return false diyebilirsin."],
    gorev: "asalMi(int n) metodunu yaz: n asal ise true döndürsün. 1, 0 ve eksi sayılar asal değildir.",
    baslangic: P("Maden", "static boolean asalMi(int n) {\n    return false;\n}", "System.out.println(asalMi(7));"),
    cozum: P("Maden", "static boolean asalMi(int n) {\n    if (n < 2) {\n        return false;\n    }\n    for (int i = 2; i < n; i++) {\n        if (n % i == 0) {\n            return false;\n        }\n    }\n    return true;\n}", "System.out.println(asalMi(7));"),
    test: T(`for (int n : new int[] {2, 3, 7, 97}) { int k = n; esit("asalMi(" + k + ")", true, () -> Maden.asalMi(k)); } for (int n : new int[] {-3, 0, 1, 4, 9, 49, 100}) { int k = n; esit("asalMi(" + k + ")", false, () -> Maden.asalMi(k)); }`),
    ipucu: ["2'den n - 1'e kadar böleni ara. return true ancak döngü bitince gelebilir.", "if (n < 2) return false; for (int i = 2; i < n; i++) if (n % i == 0) return false; return true;"],
  },
  {
    id: "4a2", tur: "ana", ad: "Ocak düzeni", ozet: "Dizi alan, dizi veren metot",
    hikaye: ["Ustalar artık tek sayı değil, bütün tezgâhı elden ele geçiriyor. Bir metot işini başka metoda da yaptırabilir."],
    dersler: [
      D("Dizi parametresi", ["Dizi de parametre olabilir. Ama dikkat: kopyalanan şey dizinin kendisi değil, onu gösteren oktur.", "Bu yüzden metot dizinin içini değiştirirse dışarıdaki de değişir. int parametrede böyle bir şey olmaz."], "static void ikiKat(int[] d) {\n    for (int i = 0; i < d.length; i++) {\n        d[i] *= 2;\n    }\n}", "Referenzparameter", "Referans geçirmek"),
      D("Yerel değişken", ["Bir metodun içinde açılan değişkeni başka metot görmez ve metot bitince yok olur. Aynı isim iki metotta iki ayrı kutudur."], "static int topla(int[] d) {\n    int t = 0;      // yalnızca burada yaşar\n    for (int x : d) {\n        t += x;\n    }\n    return t;\n}", "Lokale Variable, Scope", "Yerel değişken, kapsam"),
      D("Metot metodu çağırır", ["Küçük metotlar yazıp büyüğünü onlardan kur. Her parça tek başına denenebilir."], "static double ortalama(int[] d) {\n    return (double) topla(d) / d.length;\n}", "Zerlegung", "Parçalara bölme"),
    ],
    soru: S("static void f(int x) { x = 5; } varken int a = 2; f(a); sonrası a kaçtır?", ["5", "2"], 1, "a'nın değeri kopyalandı. f yalnızca kendi kopyasını değiştirdi."),
    gorev: "Üç metot yaz. say(int[] d, int sinir): sinir'den büyük ya da eşit eleman sayısı. secilenler(int[] d, int sinir): bu elemanlardan oluşan yeni dizi, sıraları korunmuş. Gelen dizi değişmemeli. ortalama(int[] d): kesirli ortalama, boş dizide 0.0.",
    baslangic: P("Ocak", "// metotlar\n", "int[] d = {4, 9, 2, 7};\nSystem.out.println(\"Burada dene\");"),
    cozum: P("Ocak", "static int say(int[] d, int sinir) {\n    int n = 0;\n    for (int x : d) {\n        if (x >= sinir) {\n            n++;\n        }\n    }\n    return n;\n}\n\nstatic int[] secilenler(int[] d, int sinir) {\n    int[] s = new int[say(d, sinir)];\n    int yer = 0;\n    for (int x : d) {\n        if (x >= sinir) {\n            s[yer] = x;\n            yer++;\n        }\n    }\n    return s;\n}\n\nstatic double ortalama(int[] d) {\n    if (d.length == 0) {\n        return 0.0;\n    }\n    int t = 0;\n    for (int x : d) {\n        t += x;\n    }\n    return (double) t / d.length;\n}", "int[] d = {4, 9, 2, 7};\nSystem.out.println(say(d, 4));\nSystem.out.println(secilenler(d, 4).length);\nSystem.out.println(ortalama(d));"),
    test: T(`int[] d = {4, 9, 2, 7}; esit("say({4, 9, 2, 7}, 4)", 3, () -> Ocak.say(d, 4)); esit("say boş dizi", 0, () -> Ocak.say(new int[0], 1));
esit("secilenler({4, 9, 2, 7}, 4)", new int[] {4, 9, 7}, () -> Ocak.secilenler(d, 4)); esit("secilenler hiçbiri", new int[0], () -> Ocak.secilenler(d, 50)); esit("gelen dizi değişmedi", new int[] {4, 9, 2, 7}, () -> d);
esit("ortalama({4, 9, 2, 7})", 5.5, () -> Ocak.ortalama(d)); esit("ortalama boş dizi", 0.0, () -> Ocak.ortalama(new int[0]));`),
    ipucu: ["secilenler için yeni dizinin boyunu bilmen gerekir. Onu say zaten hesaplıyor.", "int[] s = new int[say(d, sinir)]; ve doldurulacak yeri tutan ayrı bir sayaç: int yer = 0;"],
  },
  {
    id: "4y2", tur: "yan", sonra: "4a2", ad: "Kopya mı, asıl mı?", ozet: "Parametreyi kâğıtta izle", altin: 105, tip: "oku",
    hikaye: ["Dağın kâhini örsün üstüne bir kod kazımış. Çalıştırmak yok."],
    tekrar: ["int parametre değerin kopyasıdır.", "Dizi parametresi aynı diziyi gösterir. Ama parametreye yeni bir dizi atamak dışarıyı etkilemez."],
    gorev: "main çalışınca ekrana ne yazar?",
    kod: `static void vur(int n, int[] d) {
    n = n + 10;
    d[0] = d[0] + n;
    d = new int[] {0, 0};
    d[1] = 99;
}

// main:
int n = 1;
int[] a = {5, 6};
vur(n, a);
System.out.println(n + " " + a[0] + " " + a[1]);`, tahmin: "1 16 6", dene: { uye: "static void vur(int n, int[] d) { n = n + 10; d[0] = d[0] + n; d = new int[] {0, 0}; d[1] = 99; }", ana: "int n = 1; int[] a = {5, 6}; vur(n, a); System.out.println(n + \" \" + a[0] + \" \" + a[1]);" },
    ipucu: ["n'nin kopyası 11 olur. d[0] hâlâ a[0]'ı gösteriyor.", "d = new ... satırından sonra d başka bir diziyi gösterir, a etkilenmez."],
  },
  {
    id: "4a3", tur: "ana", ad: "Kılıç kalıbı", ozet: "Sınıf, nitelik, constructor",
    hikaye: ["Bugüne kadar hazır Robot kalıbını kullandın. Şimdi kendi kalıbını dökeceksin: her kılıcın bir adı ve keskinliği olacak."],
    dersler: [
      D("Sınıf bir kalıptır", ["Sınıf, nesnelerin neye sahip olacağını söyler. Buradaki ad ve can, her askerin kendi nitelikleridir.", "Her nesne kendi niteliklerini taşır, birini değiştirmek öbürünü etkilemez."], "class Asker {\n    String ad;\n    int can;\n}", "Klasse, Attribut", "Sınıf, nitelik"),
      D("Constructor: doğum anı", ["Adı sınıfla aynıdır, dönüş tipi yoktur. new çağrıldığında çalışır ve nitelikleri doldurur.", "this, o anda yaratılan nesnenin kendisidir. this.can nitelik, can ise parametredir."], "Asker(String ad, int can) {\n    this.ad = ad;\n    this.can = can;\n}", "Konstruktor", "Yapıcı"),
      D("Nesne metodu", ["static olmayan metot bir nesne üzerinde çağrılır ve o nesnenin niteliklerine ulaşır."], "void yaralan(int n) {\n    can = can - n;\n}\n\n// başka yerde:\nAsker a = new Asker(\"Deniz\", 10);\na.yaralan(3);", "Objektmethode", "Nesne metodu", { adimlar: [[5, { a: "→ Asker", "ad": "Deniz", "can": 10 }, "new, constructor'ı çalıştırdı."], [6, { a: "→ Asker", "ad": "Deniz", "can": 7 }, "a'nın gösterdiği askerin canı azaldı."]] }),
    ],
    soru: S("Constructor'da this.can = can; yerine can = can; yazılırsa ne olur?", ["Aynı şey olur", "Parametre kendine atanır, nitelik 0 kalır", "Derlenmez"], 1, "Yakındaki isim parametredir. Niteliğe ulaşmak için this gerekir."),
    gorev: "Dosyanın sonundaki Kilic sınıfını tamamla. Nitelikleri: String ad, int keskinlik. Constructor sırası: ad, keskinlik. bile(int n) keskinliği n artırsın ama 100'ü geçmesin. dahaKeskin(Kilic o) bu kılıç o'dan kesin olarak daha keskinse true döndürsün.",
    baslangic: P("Kalip", "", "// Kilic k = new Kilic(\"Şafak\", 40);\n// k.bile(5);\n// System.out.println(k.keskinlik);\nSystem.out.println(\"Kilic sınıfını yazınca satırları aç\");") + "\nclass Kilic {\n    \n}\n",
    cozum: P("Kalip", "", "Kilic k = new Kilic(\"Şafak\", 40);\nk.bile(5);\nSystem.out.println(k.keskinlik);") + "\nclass Kilic {\n    String ad;\n    int keskinlik;\n\n    Kilic(String ad, int keskinlik) {\n        this.ad = ad;\n        this.keskinlik = keskinlik;\n    }\n\n    void bile(int n) {\n        keskinlik += n;\n        if (keskinlik > 100) {\n            keskinlik = 100;\n        }\n    }\n\n    boolean dahaKeskin(Kilic o) {\n        return keskinlik > o.keskinlik;\n    }\n}\n",
    test: T(`Kilic a = new Kilic("Şafak", 40), b = new Kilic("Gece", 45); esit("ad", "Şafak", () -> a.ad); esit("keskinlik", 40, () -> a.keskinlik); esit("dahaKeskin 40 ile 45", false, () -> a.dahaKeskin(b)); a.bile(5); esit("bile(5) sonrası", 45, () -> a.keskinlik); esit("eşitken dahaKeskin", false, () -> a.dahaKeskin(b)); a.bile(1); esit("46 ile 45", true, () -> a.dahaKeskin(b)); a.bile(54); esit("tam 100", 100, () -> a.keskinlik); a.bile(3); esit("100'ü geçmez", 100, () -> a.keskinlik); esit("öteki kılıç değişmedi", 45, () -> b.keskinlik);`),
    ipucu: ["Önce iki nitelik, sonra constructor, sonra iki metot. static yazma.", "boolean dahaKeskin(Kilic o) { return keskinlik > o.keskinlik; }"],
  },
  {
    id: "4y3", tur: "yan", sonra: "4a3", ad: "İsimsiz zırhlar", ozet: "Casus kalıba dokunmuş", altin: 105, casus: true,
    hikaye: ["Kalıptan çıkan bütün zırhlar isimsiz ve kalınlıkları sıfır! Üstelik hiç hata mesajı yok."],
    tekrar: ["Parametre ile nitelik aynı adı taşıyorsa yalın isim parametredir.", "Dönüş tipi yazılan şey constructor değil, sıradan bir metottur."],
    gorev: "Zirh sınıfındaki hataları düzelt. Program iki satır yazmalı: Kale ve 30.",
    baslangic: P("Zirhlar", "", "Zirh z = new Zirh(\"Kale\", 20);\nz.kalinlastir(10);\nSystem.out.println(z.ad);\nSystem.out.println(z.kalinlik);") + "\nclass Zirh {\n    String ad;\n    int kalinlik;\n\n    Zirh(String ad, int kalinlik) {\n        ad = ad;\n        kalinlik = kalinlik;\n    }\n\n    void kalinlastir(int kalinlik) {\n        kalinlik = this.kalinlik + kalinlik;\n    }\n}\n",
    cozum: P("Zirhlar", "", "Zirh z = new Zirh(\"Kale\", 20);\nz.kalinlastir(10);\nSystem.out.println(z.ad);\nSystem.out.println(z.kalinlik);") + "\nclass Zirh {\n    String ad;\n    int kalinlik;\n\n    Zirh(String ad, int kalinlik) {\n        this.ad = ad;\n        this.kalinlik = kalinlik;\n    }\n\n    void kalinlastir(int kalinlik) {\n        this.kalinlik = this.kalinlik + kalinlik;\n    }\n}\n",
    kontrol: [cikti(() => "Kale\n30")],
    test: T(`Zirh z = new Zirh("Ay", 3); esit("ad", "Ay", () -> z.ad); z.kalinlastir(4); esit("kalınlık", 7, () -> z.kalinlik);`),
    ipucu: ["Üç atamanın da sol tarafı parametreyi değiştiriyor.", "Sol tarafa this. ekle: this.ad = ad;"],
  },
  {
    id: "4a4", tur: "ana", ad: "Kilitli kese", ozet: "private ve kurallı erişim",
    hikaye: ["Usta Örs'ün kesesine herkes elini sokuyordu, bir sabah içinden eksi on altın çıktı. Artık keseye yalnızca kurallarla ulaşılacak."],
    dersler: [
      D("private: yalnızca sınıfın içi", ["private nitelik dışarıdan ne okunur ne değiştirilir. Böylece nesne kendi kuralını koruyabilir.", "Dışarıya izin verdiğin kadarını metotlarla açarsın."], "class Kapi {\n    private boolean acik;\n\n    boolean acikMi() {\n        return acik;\n    }\n}", "Kapselung", "Kapsülleme"),
      D("getter ve setter", ["Derste ve IntelliJ'de getAd, setAd gibi isimler görürsün. get değeri verir, set değeri kuralına uyarak değiştirir.", "IntelliJ'de ⌘N ile hazır üretilebilir."], "int getCan() {\n    return can;\n}\n\nvoid setCan(int can) {\n    if (can >= 0) {\n        this.can = can;\n    }\n}", "Getter, Setter", "Okuyucu, yazıcı"),
      D("Sonucu bildiren metot", ["İş yapılamayabilir. Metot boolean döndürerek olup olmadığını söyleyebilir. Yapılamadıysa nesne hiç değişmemeli."], "boolean ac(int anahtar) {\n    if (anahtar != sifre) {\n        return false;\n    }\n    acik = true;\n    return true;\n}", "Objektzustand", "Nesnenin durumu"),
    ],
    soru: S("private int altin; varken başka bir sınıfta k.altin = 5; yazılırsa?", ["Çalışırken hata verir", "Derlenmez", "Sorunsuz çalışır"], 1, "Erişim kuralını derleyici denetler."),
    gorev: "Kese sınıfını yaz. private int altin 0 ile başlasın. koy(int n): n artıysa ekler. boolean harca(int n): n artı ve kesede yeterli altın varsa düşer ve true, yoksa hiçbir şey değiştirmeden false. int getAltin(). boolean aktar(Kese hedef, int n): n altını bu keseden hedefe geçirir, olmazsa false.",
    baslangic: P("Hazine", "", "System.out.println(\"Kese sınıfını yaz ve burada dene\");") + "\nclass Kese {\n    \n}\n",
    cozum: P("Hazine", "", "Kese k = new Kese();\nk.koy(30);\nSystem.out.println(k.harca(40));\nSystem.out.println(k.getAltin());") + "\nclass Kese {\n    private int altin = 0;\n\n    void koy(int n) {\n        if (n > 0) {\n            altin += n;\n        }\n    }\n\n    boolean harca(int n) {\n        if (n <= 0 || n > altin) {\n            return false;\n        }\n        altin -= n;\n        return true;\n    }\n\n    int getAltin() {\n        return altin;\n    }\n\n    boolean aktar(Kese hedef, int n) {\n        if (!harca(n)) {\n            return false;\n        }\n        hedef.koy(n);\n        return true;\n    }\n}\n",
    kontrol: [kaynakta("altin niteliği private", /private\s+int\s+altin\b/)],
    test: T(`Kese a = new Kese(), b = new Kese(); esit("yeni kese", 0, () -> a.getAltin()); a.koy(30); a.koy(-5); esit("koy(30), koy(-5)", 30, () -> a.getAltin()); esit("harca(31)", false, () -> a.harca(31)); esit("harca(-1)", false, () -> a.harca(-1)); esit("harca(0)", false, () -> a.harca(0)); esit("değişmedi", 30, () -> a.getAltin()); esit("harca(10)", true, () -> a.harca(10)); esit("aktar(b, 25)", false, () -> a.aktar(b, 25)); esit("b değişmedi", 0, () -> b.getAltin()); esit("aktar(b, 20) tam hepsi", true, () -> a.aktar(b, 20)); esit("a boşaldı", 0, () -> a.getAltin()); esit("b doldu", 20, () -> b.getAltin());`),
    ipucu: ["aktar içinde kuralları yeniden yazma. harca zaten hepsini denetliyor.", "if (!harca(n)) return false; hedef.koy(n); return true;"],
  },
  {
    id: "4y4", tur: "yan", sonra: "4a4", ad: "Çatlayan kalkan", ozet: "Durumu değişen nesne", altin: 110,
    hikaye: ["Kalkanlar her darbede biraz yıpranıyor. Kırılan kalkan artık kimseyi korumaz."],
    tekrar: ["Nesnenin durumu nitelikleridir. Metotlar durumu kurala göre değiştirir.", "Bir niteliği eksiye düşürmemek de nesnenin sorumluluğudur."],
    gorev: "Kalkan sınıfını yaz. Constructor Kalkan(int dayanim). int darbe(int guc): kalkanın durduramadığı kısmı döndürür, dayanım darbe kadar azalır ama 0'ın altına inmez. boolean kirikMi(). void onar(): ilk dayanıma geri döner.",
    baslangic: P("Siper", "", "System.out.println(\"Burada dene\");") + "\nclass Kalkan {\n    \n}\n",
    cozum: P("Siper", "", "Kalkan k = new Kalkan(10);\nSystem.out.println(k.darbe(4));\nSystem.out.println(k.darbe(9));") + "\nclass Kalkan {\n    private final int ilk;\n    private int dayanim;\n\n    Kalkan(int dayanim) {\n        this.ilk = dayanim;\n        this.dayanim = dayanim;\n    }\n\n    int darbe(int guc) {\n        if (guc <= dayanim) {\n            dayanim -= guc;\n            return 0;\n        }\n        int gecen = guc - dayanim;\n        dayanim = 0;\n        return gecen;\n    }\n\n    boolean kirikMi() {\n        return dayanim == 0;\n    }\n\n    void onar() {\n        dayanim = ilk;\n    }\n}\n",
    test: T(`Kalkan k = new Kalkan(10); esit("darbe(4)", 0, () -> k.darbe(4)); esit("kırık mı", false, () -> k.kirikMi()); esit("6 dayanıma darbe(9)", 3, () -> k.darbe(9)); esit("kırıldı", true, () -> k.kirikMi()); esit("kırık kalkana darbe(5)", 5, () -> k.darbe(5)); k.onar(); esit("onarıldı", false, () -> k.kirikMi()); esit("tam dayanım kadar", 0, () -> k.darbe(10)); esit("yine kırık", true, () -> k.kirikMi());`),
    ipucu: ["onar için ilk dayanımı ayrı bir nitelikte saklamalısın.", "Darbe dayanımdan büyükse geçen kısım guc - dayanim, dayanım ise 0 olur."],
  },
  {
    id: "4a5", tur: "ana", ad: "Üç maden", ozet: "enum ile sabit seçenekler",
    hikaye: ["Depocu madenleri 1, 2, 3 diye yazmış. Kimse 2'nin ne olduğunu hatırlamıyor, biri de 7 yazmış!"],
    dersler: [
      D("Seçenekleri adıyla say", ["enum, değerleri baştan belli olan bir tiptir. Maden türünde bir kutuya bu üçünden ya da null'dan başkası giremez.", "Direction da böyle bir enum'du: UP, RIGHT, DOWN, LEFT."], "enum Maden { DEMIR, GUMUS, ALTIN }\n\nMaden m = Maden.GUMUS;", "Aufzählungstyp (enum)", "Sayılı tip"),
      D("Karşılaştırmak", ["Her enum sabitinden tek bir tane vardır, bu yüzden == ile karşılaştırılır."], "if (m == Maden.GUMUS) {\n    System.out.println(\"Parla\");\n}", "enum-Konstante", "enum sabiti"),
      D("Sıra ve liste", ["ordinal() sabitin sıra numarasını, values() bütün sabitlerin dizisini verir. name() adını metin olarak döndürür."], "Maden[] hepsi = Maden.values();\nint n = hepsi.length;              // 3\nint s = Maden.ALTIN.ordinal();     // 2\nMaden ilk = Maden.values()[0];     // DEMIR", "values(), ordinal()", "Değerler, sıra", { adimlar: [[0, { "hepsi[0]": "DEMIR", "hepsi[1]": "GUMUS", "hepsi[2]": "ALTIN" }, "Yazıldığı sırayla."], [1, { n: 3 }, ""], [2, { n: 3, s: 2 }, "Sıra 0'dan başlar."], [3, { n: 3, s: 2, ilk: "DEMIR" }, "Sıra numarasından sabite dönüş."]] }),
    ],
    soru: S("enum Mevsim { ILKBAHAR, YAZ, SONBAHAR, KIS } için Mevsim.values()[2] nedir?", ["YAZ", "SONBAHAR", "2"], 1, "Numaralar 0'dan başlar: 0 ILKBAHAR, 1 YAZ, 2 SONBAHAR."),
    gorev: "Maden enum'u verildi. deger(Maden m): DEMIR 1, GUMUS 5, ALTIN 20. toplamDeger(Maden[] d): hepsinin değeri, null olan yerler 0 sayılır. sayim(Maden[] d): her madenden kaç tane olduğunu enum sırasıyla tutan bir int dizisi.",
    baslangic: P("Depo", "// metotlar\n", "Maden[] d = {Maden.ALTIN, Maden.DEMIR, null};\nSystem.out.println(d.length);") + "\nenum Maden { DEMIR, GUMUS, ALTIN }\n",
    cozum: P("Depo", "static int deger(Maden m) {\n    if (m == Maden.DEMIR) {\n        return 1;\n    }\n    if (m == Maden.GUMUS) {\n        return 5;\n    }\n    return 20;\n}\n\nstatic int toplamDeger(Maden[] d) {\n    int t = 0;\n    for (Maden m : d) {\n        if (m != null) {\n            t += deger(m);\n        }\n    }\n    return t;\n}\n\nstatic int[] sayim(Maden[] d) {\n    int[] s = new int[Maden.values().length];\n    for (Maden m : d) {\n        if (m != null) {\n            s[m.ordinal()]++;\n        }\n    }\n    return s;\n}", "Maden[] d = {Maden.ALTIN, Maden.DEMIR, null};\nSystem.out.println(toplamDeger(d));") + "\nenum Maden { DEMIR, GUMUS, ALTIN }\n",
    test: T(`Maden A = Maden.ALTIN, G = Maden.GUMUS, D = Maden.DEMIR; esit("deger(DEMIR)", 1, () -> Depo.deger(D)); esit("deger(GUMUS)", 5, () -> Depo.deger(G)); esit("deger(ALTIN)", 20, () -> Depo.deger(A)); Maden[] d = {A, D, null, A, G}; esit("toplamDeger", 46, () -> Depo.toplamDeger(d)); esit("toplamDeger boş", 0, () -> Depo.toplamDeger(new Maden[2])); esit("sayim", new int[] {1, 1, 2}, () -> Depo.sayim(d)); esit("sayim boş", new int[] {0, 0, 0}, () -> Depo.sayim(new Maden[0]));`),
    ipucu: ["sayim için ordinal() doğrudan dizinin sıra numarası olabilir.", "int[] s = new int[Maden.values().length]; sonra null değilse s[m.ordinal()]++;"],
  },
  {
    id: "4y5", tur: "yan", sonra: "4a5", ad: "Dönen pusula", ozet: "Sıradaki sabite geç", altin: 110,
    hikaye: ["Maden tünelinde yön şaşırmak kolay. Pusulayı kendin yapacaksın: turnLeft'in içinde ne oluyormuş, göreceksin."],
    tekrar: ["values() dizisinden ordinal() ile sabite geri dönebilirsin.", "Sona gelince başa sarmak için % kullanılır. Java'da eksi sayının % sonucu eksi olabilir."],
    gorev: "sag(Yon y) saat yönünde bir sonraki yönü, sol(Yon y) saat yönünün tersindekini döndürsün. KUZEY'in sağı DOGU, solu BATI. if zinciri kurma, values() kullan.",
    baslangic: P("Pusula", "static Yon sag(Yon y) {\n    return y;\n}\n\nstatic Yon sol(Yon y) {\n    return y;\n}", "System.out.println(sag(Yon.KUZEY));\nSystem.out.println(sol(Yon.KUZEY));") + "\nenum Yon { KUZEY, DOGU, GUNEY, BATI }\n",
    cozum: P("Pusula", "static Yon sag(Yon y) {\n    return Yon.values()[(y.ordinal() + 1) % 4];\n}\n\nstatic Yon sol(Yon y) {\n    return Yon.values()[(y.ordinal() + 3) % 4];\n}", "System.out.println(sag(Yon.KUZEY));\nSystem.out.println(sol(Yon.KUZEY));") + "\nenum Yon { KUZEY, DOGU, GUNEY, BATI }\n",
    kontrol: [kaynakta("values() kullanıldı", /values\s*\(\)/)],
    test: T(`Yon[] h = Yon.values(); for (int i = 0; i < 4; i++) { int k = i; esit("sag(" + h[k] + ")", h[(k + 1) % 4], () -> Pusula.sag(h[k])); esit("sol(" + h[k] + ")", h[(k + 3) % 4], () -> Pusula.sol(h[k])); }`),
    ipucu: ["Sağ için sıraya 1 ekle ve 4'e göre kalan al. Sol, üç kez sağ demektir.", "Yon.values()[(y.ordinal() + 3) % 4]"],
  },
  {
    id: "4a6", tur: "ana", ad: "Silah deposu", ozet: "Nesneler birlikte çalışır",
    hikaye: ["Tek kılıç savaş kazandırmaz. Bir depo sınıfı onlarca kılıcı saklayacak, sayacak ve en iyisini bulacak."],
    dersler: [
      D("Nesnenin içinde nesneler", ["Bir sınıfın niteliği başka bir sınıfın dizisi olabilir. Depo kılıçları yapmaz, onların oklarını tutar.", "Dizi yarı dolu olabilir. Kaç yerin dolu olduğunu ayrı bir sayaç söyler."], "class Ahir {\n    private At[] yerler = new At[10];\n    private int adet = 0;\n}", "Objekte in Objekten", "Nesne içinde nesne"),
      D("Yarı dolu diziye eklemek", ["adet hem dolu yer sayısıdır hem de sıradaki boş yerin numarasıdır. Eklemeden önce yer kalıp kalmadığına bak."], "boolean ekle(At a) {\n    if (adet == yerler.length) {\n        return false;\n    }\n    yerler[adet] = a;\n    adet++;\n    return true;\n}", "Teilweise gefülltes Array", "Yarı dolu dizi", { adimlar: [[1, { adet: 0, "yerler.length": 2 }, "Yer var."], [4, { adet: 0, "yerler[0]": "→ At", "yerler[1]": "null" }, "Sıradaki boş yere kondu."], [5, { adet: 1, "yerler[0]": "→ At", "yerler[1]": "null" }, "Sayaç ilerledi."]] }),
      D("Bulunamayabilir", ["Aranan nesne yoksa null döndürmek yaygın bir yoldur. Bunu çağırana söylemek gerekir, yoksa NullPointerException'a düşer."], "At bul(String ad) {\n    for (int i = 0; i < adet; i++) {\n        if (yerler[i].ad.equals(ad)) {\n            return yerler[i];\n        }\n    }\n    return null;\n}", "Suche", "Arama"),
    ],
    soru: S("10 yerlik dizide adet 3 ise döngü nereye kadar gitmeli?", ["i < 10", "i < 3", "i <= 3"], 1, "3 numaralı yer ve sonrası null. Dolu olanlar 0, 1 ve 2."),
    gorev: "Depo sınıfını yaz. Constructor Depo(int kapasite). boolean ekle(Kilic k): doluysa ya da k null ise false. int adet(). Kilic enKeskin(): en keskin kılıç, eşitlikte ilk eklenen, depo boşsa null. int toplam(): keskinliklerin toplamı.",
    baslangic: P("Cephane", "", "Kilic a = new Kilic(\"Şafak\", 40);\nSystem.out.println(a.keskinlik);") + "\nclass Kilic {\n    final String ad;\n    final int keskinlik;\n\n    Kilic(String ad, int keskinlik) {\n        this.ad = ad;\n        this.keskinlik = keskinlik;\n    }\n}\n\nclass Depo {\n    \n}\n",
    cozum: P("Cephane", "", "Depo d = new Depo(2);\nd.ekle(new Kilic(\"Şafak\", 40));\nSystem.out.println(d.enKeskin().ad);") + "\nclass Kilic {\n    final String ad;\n    final int keskinlik;\n\n    Kilic(String ad, int keskinlik) {\n        this.ad = ad;\n        this.keskinlik = keskinlik;\n    }\n}\n\nclass Depo {\n    private final Kilic[] raf;\n    private int adet = 0;\n\n    Depo(int kapasite) {\n        raf = new Kilic[kapasite];\n    }\n\n    boolean ekle(Kilic k) {\n        if (k == null || adet == raf.length) {\n            return false;\n        }\n        raf[adet] = k;\n        adet++;\n        return true;\n    }\n\n    int adet() {\n        return adet;\n    }\n\n    Kilic enKeskin() {\n        Kilic en = null;\n        for (int i = 0; i < adet; i++) {\n            if (en == null || raf[i].keskinlik > en.keskinlik) {\n                en = raf[i];\n            }\n        }\n        return en;\n    }\n\n    int toplam() {\n        int t = 0;\n        for (int i = 0; i < adet; i++) {\n            t += raf[i].keskinlik;\n        }\n        return t;\n    }\n}\n",
    test: T(`Depo d = new Depo(3); esit("boş depoda enKeskin", null, () -> d.enKeskin()); esit("boş toplam", 0, () -> d.toplam()); Kilic a = new Kilic("A", 40), b = new Kilic("B", 70), c = new Kilic("C", 70), e = new Kilic("E", 99); esit("ekle null", false, () -> d.ekle(null)); esit("ekle A", true, () -> d.ekle(a)); esit("yarı doluyken en keskin", "A", () -> d.enKeskin().ad); d.ekle(b); esit("ekle C, son yer", true, () -> d.ekle(c)); esit("dolu depoya ekle", false, () -> d.ekle(e)); esit("adet", 3, () -> d.adet()); esit("eşitlikte ilk eklenen", "B", () -> d.enKeskin().ad); esit("toplam", 180, () -> d.toplam());`),
    ipucu: ["Bütün döngüler adet'e kadar gitmeli, dizinin boyuna kadar değil.", "enKeskin: Kilic en = null; if (en == null || raf[i].keskinlik > en.keskinlik) en = raf[i];"],
    cirak: S("raf dizisini neden private yaptın?", ["Dışarıdan biri diziye elle kılıç koyarsa adet yanlış kalır", "private diziler daha hızlıdır"], 0, "Dizi ile sayaç birlikte değişmeli. Bunu yalnızca Depo'nun kendi metotları garanti eder."),
  },
  {
    id: "4y6", tur: "yan", sonra: "4a6", ad: "Eski defterler", ozet: "Kraliyet arşivi: tekrarı yok et", altin: 115,
    hikaye: ["Arşivde senin çırak zamanından kalma bir defter bulundu. Çalışıyor ama aynı beş satır üç kez yazılmış. Bugünkü bilginle yenile."],
    tekrar: ["Aynı kodu kopyalıyorsan bir metot eksik demektir. Değişen kısım parametre olur.", "Yenilerken çıktının değişmemesi gerekir. Derste buna Refactoring denir."],
    gorev: "Çıktıyı değiştirmeden tekrarı kaldır: cubuk(int n) adında, n tane # içeren metni ekrana satır olarak yazan bir metot yaz ve onu kullan. Kodda tek bir for kalsın.",
    baslangic: P("Arsiv", "", "int demir = 3;\nint gumus = 5;\nint altin = 1;\nfor (int i = 0; i < demir; i++) {\n    System.out.print(\"#\");\n}\nSystem.out.println();\nfor (int i = 0; i < gumus; i++) {\n    System.out.print(\"#\");\n}\nSystem.out.println();\nfor (int i = 0; i < altin; i++) {\n    System.out.print(\"#\");\n}\nSystem.out.println();"),
    cozum: P("Arsiv", "static void cubuk(int n) {\n    for (int i = 0; i < n; i++) {\n        System.out.print(\"#\");\n    }\n    System.out.println();\n}", "int demir = 3;\nint gumus = 5;\nint altin = 1;\ncubuk(demir);\ncubuk(gumus);\ncubuk(altin);"),
    kontrol: [cikti(() => "###\n#####\n#", "Çıktı aynı kaldı"), { ad: "Tek döngü kaldı", ok: (c) => say(temiz(c.src), /\b(for|while)\b/g) === 1 }],
    test: T(`esit("cubuk(4)", "####", () -> cikti(() -> Arsiv.cubuk(4)));`),
    ipucu: ["Üç parçada değişen tek şey döngünün sınırı. O parametre olacak.", "static void cubuk(int n) { for (...) print(\"#\"); println(); }"],
  },
  {
    id: "4b", tur: "boss", ad: "Usta Örs", ozet: "Demirdağ'ı fethet",
    hikaye: ["Benim ordum dövme çelikten! Askerlerini tek tek saymayı bile beceremezsin.", "Kendi asker kalıbını dök, sonra onlardan bir birlik kur. Örs'ün dört savunması var, sırayla ilerle."],
    tekrar: ["1. Asker: ad, sınıf ve can. Canı eksiye düşmez.", "2. Saldırı gücü sınıfa göre değişir, canı biten asker vuramaz.", "3. Birlik: yarı dolu bir asker dizisi.", "4. Birlik saldırısı ve ayakta kalanların sayısı."],
    gorev: "enum Sinif verildi. Asker(String ad, Sinif sinif, int can): getCan(), hasar(int n) (n artıysa canı düşürür, en az 0), ayaktaMi(), guc() (OKCU 3, SOVALYE 5, MIZRAKLI 4, canı 0 ise 0). Birlik(int kapasite): boolean ekle(Asker a), int ayakta(), int saldiri() (güçlerin toplamı), Asker enSaglam() (canı en çok olan, eşitlikte ilk, boşsa null).",
    baslangic: P("Savas", "", "System.out.println(\"Asker ve Birlik sınıflarını yaz, burada dene\");") + "\nenum Sinif { OKCU, SOVALYE, MIZRAKLI }\n\nclass Asker {\n    \n}\n\nclass Birlik {\n    \n}\n",
    cozum: P("Savas", "", "Birlik b = new Birlik(5);\nb.ekle(new Asker(\"Can\", Sinif.OKCU, 10));\nSystem.out.println(b.saldiri());") + "\nenum Sinif { OKCU, SOVALYE, MIZRAKLI }\n\nclass Asker {\n    private final String ad;\n    private final Sinif sinif;\n    private int can;\n\n    Asker(String ad, Sinif sinif, int can) {\n        this.ad = ad;\n        this.sinif = sinif;\n        this.can = can;\n    }\n\n    int getCan() {\n        return can;\n    }\n\n    void hasar(int n) {\n        if (n > 0) {\n            can -= n;\n            if (can < 0) {\n                can = 0;\n            }\n        }\n    }\n\n    boolean ayaktaMi() {\n        return can > 0;\n    }\n\n    int guc() {\n        if (!ayaktaMi()) {\n            return 0;\n        }\n        if (sinif == Sinif.OKCU) {\n            return 3;\n        }\n        if (sinif == Sinif.SOVALYE) {\n            return 5;\n        }\n        return 4;\n    }\n}\n\nclass Birlik {\n    private final Asker[] sira;\n    private int adet = 0;\n\n    Birlik(int kapasite) {\n        sira = new Asker[kapasite];\n    }\n\n    boolean ekle(Asker a) {\n        if (a == null || adet == sira.length) {\n            return false;\n        }\n        sira[adet++] = a;\n        return true;\n    }\n\n    int ayakta() {\n        int n = 0;\n        for (int i = 0; i < adet; i++) {\n            if (sira[i].ayaktaMi()) {\n                n++;\n            }\n        }\n        return n;\n    }\n\n    int saldiri() {\n        int t = 0;\n        for (int i = 0; i < adet; i++) {\n            t += sira[i].guc();\n        }\n        return t;\n    }\n\n    Asker enSaglam() {\n        Asker en = null;\n        for (int i = 0; i < adet; i++) {\n            if (en == null || sira[i].getCan() > en.getCan()) {\n                en = sira[i];\n            }\n        }\n        return en;\n    }\n}\n",
    kontrol: [kaynakta("Asker sınıfı yazıldı", /class\s+Asker\s*\{[\s\S]*\bguc\s*\(/), kaynakta("Can private", /private\s+int\s+\w+/), kaynakta("Birlik askerleri dizide tutuyor", /Asker\s*\[\]/), kaynakta("Birlik saldırısı yazıldı", /int\s+saldiri\s*\(/)],
    test: T(`Asker o = new Asker("Oya", Sinif.OKCU, 10), s = new Asker("Su", Sinif.SOVALYE, 12), m = new Asker("Mert", Sinif.MIZRAKLI, 12); esit("okçu gücü", 3, () -> o.guc()); esit("şövalye gücü", 5, () -> s.guc()); esit("mızraklı gücü", 4, () -> m.guc());
Birlik b = new Birlik(3); esit("boş birlikte enSaglam", null, () -> b.enSaglam()); esit("boş saldırı", 0, () -> b.saldiri()); b.ekle(o); esit("yarı dolu saldırı", 3, () -> b.saldiri()); b.ekle(s); b.ekle(m); esit("dolu birliğe ekle", false, () -> b.ekle(o)); esit("saldırı", 12, () -> b.saldiri()); dogru("eşit canda ilk eklenen", () -> b.enSaglam() == s);
o.hasar(-5); esit("eksi hasar", 10, () -> o.getCan()); o.hasar(4); esit("hasar(4)", 6, () -> o.getCan()); o.hasar(6); esit("tam sıfır", 0, () -> o.getCan()); esit("ayakta mı", false, () -> o.ayaktaMi()); s.hasar(99); esit("sıfırın altına inmez", 0, () -> s.getCan()); esit("ayakta kalan", 1, () -> b.ayakta()); esit("düşenler vuramaz", 4, () -> b.saldiri());`),
    ipucu: ["Önce Asker'i bitir ve main'de dene. Birlik, Silah deposu görevindeki Depo'nun kardeşi.", "guc içinde ilk soru ayakta mı olsun. saldiri ise yalnızca guc() sonuçlarını toplar."],
  },
], [
  ["4a1", "void ne demektir?", ["Metot değer döndürmez", "Metodun parametresi yok"], 0, "Dönüş tipi yerine yazılır."],
  ["4a2", "Metot, aldığı dizinin 0. elemanını değiştirirse dışarıdaki dizi değişir mi?", ["Evet", "Hayır"], 0, "Kopyalanan referanstır, ikisi aynı diziyi gösterir."],
  ["4a3", "Constructor'ın dönüş tipi nedir?", ["void", "Sınıfın adı", "Yazılmaz"], 2, "Dönüş tipi yazarsan sıradan bir metot olur."],
  ["4a4", "private bir niteliğe aynı sınıfın metodu ulaşabilir mi?", ["Evet", "Hayır"], 0, "Yasak yalnızca sınıfın dışınadır."],
  ["4a5", "enum E { A, B, C } için E.C.ordinal() kaçtır?", ["3", "2"], 1, "Sıra 0'dan başlar."],
  ["4a6", "Yarı dolu dizide sıradaki boş yerin numarası nedir?", ["adet", "adet + 1", "length"], 0, "Dolu yerler 0'dan adet - 1'e kadardır."],
]);
