// 5. bölge: Aslan Yurdu. FOP sunumu 01f: kalıtım, override, overload, erişim hakları.
"use strict";
hazirla(4, { portre: "leona", yurt: "Aslan Yurdu'nun fethi", zafer: "Kraliçe Leona seni eşiti saydı. Aslan soyundan 10 savaşçı sancağına geçti." });
{
const HAYVAN = `class Hayvan {
    protected final String ad;
    protected int guc;

    Hayvan(String ad, int guc) {
        this.ad = ad;
        this.guc = guc;
    }

    String ses() {
        return "...";
    }

    int saldiri() {
        return guc;
    }
}
`;
ekle(4, [
  {
    id: "5a1", tur: "ana", ad: "Aslanın soyu", ozet: "extends ve super",
    hikaye: ["Aslan Yurdu'nda herkes bir soydan gelir. Yavru, atasından her şeyi alır, üstüne kendininkini ekler.", "Aynı kodu her canlı için baştan yazmak yerine ortak olanı ataya koyacağız."],
    dersler: [
      D("Bir sınıfı genişletmek", ["extends, bir sınıfın bütün niteliklerini ve metotlarını miras alır. Üst sınıfa yeni bir şey eklemeden alt sınıfa özel kısımları yazarsın.", "Her Atli bir Asker'dir. Bu cümle anlamlı değilse kalıtım da doğru değildir."], "class Asker {\n    int can = 10;\n}\n\nclass Atli extends Asker {\n    int hiz = 5;\n}\n\nAtli a = new Atli();\nint c = a.can;   // miras", "Vererbung, Subklasse", "Kalıtım, alt sınıf"),
      D("Önce ata doğar", ["Constructor'lar miras alınmaz. Alt sınıfın constructor'ı ilk satırda super(...) ile üst sınıfınkini çağırır.", "Yazmazsan Java parametresiz super() dener. Üst sınıfta öylesi yoksa kod derlenmez."], "class Asker {\n    int can;\n    Asker(int can) { this.can = can; }\n}\nclass Atli extends Asker {\n    int hiz;\n    Atli(int can, int hiz) {\n        super(can);\n        this.hiz = hiz;\n    }\n}\nAtli a = new Atli(12, 7);", "super-Konstruktor", "Üst sınıfın yapıcısı", { adimlar: [[11, { can: "?", hiz: "?" }, "new Atli çağrıldı."], [7, { can: 0, hiz: 0 }, "İlk iş super(12)."], [2, { can: 12, hiz: 0 }, "Asker kısmı kuruldu."], [8, { can: 12, hiz: 7 }, "Sonra Atli kendi niteliğini doldurdu."]] }),
      D("Zincir uzayabilir", ["Alt sınıfın da alt sınıfı olabilir. Java'da her sınıfın tam bir üst sınıfı vardır, sen yazmazsan bu Object olur."], "class Sovalye extends Atli {\n    Sovalye() {\n        super(20, 9);\n    }\n}", "Superklasse Object", "En üstteki sınıf"),
    ],
    soru: [S("class B extends A. A'nın yalnızca A(int x) constructor'ı var. B'nin constructor'ında super yazılmazsa?", ["x 0 olur", "Derlenmez"], 1, "Java super() arar, A'da parametresiz constructor yok."), S("Bir Java sınıfı kaç sınıfı doğrudan genişletebilir?", ["Bir", "İstediği kadar"], 0, "extends'ten sonra tek sınıf gelir.")],
    gorev: "Hayvan sınıfı verildi. Aslan sınıfını yaz: Hayvan'ı genişletsin, constructor'ı Aslan(String ad) olsun ve gücü 50 yapsın, ek niteliği int suru 1 ile başlasın. void yavrula(int n) sürüyü n artırsın. int suruGucu() güç çarpı sürüyü döndürsün.",
    baslangic: P("Yurt", "", "System.out.println(\"Aslan sınıfını yaz\");") + "\n" + HAYVAN + "\n// Aslan sınıfı buraya\n",
    cozum: P("Yurt", "", "Aslan a = new Aslan(\"Simba\");\na.yavrula(2);\nSystem.out.println(a.suruGucu());") + "\n" + HAYVAN + "\nclass Aslan extends Hayvan {\n    int suru = 1;\n\n    Aslan(String ad) {\n        super(ad, 50);\n    }\n\n    void yavrula(int n) {\n        suru += n;\n    }\n\n    int suruGucu() {\n        return guc * suru;\n    }\n}\n",
    kontrol: [kaynaktaYok("Aslan ad ya da guc niteliğini yeniden tanımlamıyor", /class\s+Aslan[\s\S]*\b(String\s+ad|int\s+guc)\s*;/)],
    test: T(`Aslan a = new Aslan("Simba"); dogru("Aslan bir Hayvan'dır", () -> (Object) a instanceof Hayvan); esit("ad", "Simba", () -> a.ad); esit("güç", 50, () -> a.guc); esit("suruGucu", 50, () -> a.suruGucu()); a.yavrula(2); esit("yavrula(2) sonrası", 150, () -> a.suruGucu()); a.guc = 10; esit("güç değişince", 30, () -> a.suruGucu());`),
    ipucu: ["Güç Aslan'ın parametresi değil. super'e sabit değer verebilirsin.", "Aslan(String ad) { super(ad, 50); }"],
  },
  {
    id: "5y1", tur: "yan", sonra: "5a1", ad: "Kurt sürüsü", ozet: "Üç kuşaklık soy", altin: 115,
    hikaye: ["Kuzeyin kurtları da soy ağacını çıkarmak istiyor. Alfa kurt, kurdun; kurt da hayvanın soyundan gelir."],
    tekrar: ["super(...) her zaman constructor'ın ilk satırıdır.", "Her sınıf yalnızca bir üstündekinin constructor'ını çağırır."],
    gorev: "Kurt(String ad, int guc) Hayvan'ı genişletsin ve boolean ac niteliği true başlasın. void ye(): ac false olur, güç 5 artar, ama kurt tokken hiçbir şey olmaz. Alfa(String ad) Kurt'u genişletsin: adının başına \"Alfa \" eklensin, gücü 40 olsun.",
    baslangic: P("Kuzey", "", "System.out.println(\"Kurt ve Alfa\");") + "\n" + HAYVAN + "\n",
    cozum: P("Kuzey", "", "Alfa a = new Alfa(\"Bora\");\nSystem.out.println(a.ad);") + "\n" + HAYVAN + "\nclass Kurt extends Hayvan {\n    boolean ac = true;\n\n    Kurt(String ad, int guc) {\n        super(ad, guc);\n    }\n\n    void ye() {\n        if (ac) {\n            ac = false;\n            guc += 5;\n        }\n    }\n}\n\nclass Alfa extends Kurt {\n    Alfa(String ad) {\n        super(\"Alfa \" + ad, 40);\n    }\n}\n",
    test: T(`Kurt k = new Kurt("Ay", 12); esit("kurt gücü", 12, () -> k.guc); k.ye(); esit("yedikten sonra", 17, () -> k.guc); k.ye(); esit("tokken ye", 17, () -> k.guc); Alfa a = new Alfa("Bora"); dogru("Alfa bir Kurt'tur", () -> (Object) a instanceof Kurt); esit("ad", "Alfa Bora", () -> a.ad); esit("güç", 40, () -> a.guc); a.ye(); esit("alfa da yer", 45, () -> a.guc);`),
    ipucu: ["Alfa'nın gövdesi tek satır olabilir.", "super(\"Alfa \" + ad, 40);"],
  },
  {
    id: "5a2", tur: "ana", ad: "Kendi kükreyişin", ozet: "override: miras kalanı değiştir",
    hikaye: ["Bütün hayvanlar ses çıkarır ama her biri kendi sesini. Atadan kalan metodu kendi hâline uyarlayacaksın."],
    dersler: [
      D("Aynı imza, yeni gövde", ["Alt sınıf, üsttekiyle aynı adı ve parametreleri taşıyan bir metot yazarsa miras kalan gövdenin yerine kendi gövdesi geçer.", "@Override yazmak zorunlu değildir ama yanlış imzayı derleyiciye yakalatır. Hep yaz."], "class Atli extends Asker {\n    @Override\n    int guc() {\n        return 8;\n    }\n}", "Überschreiben (override)", "Ezmek, yeniden yazmak"),
      D("Atanın yaptığını da kullan", ["super.metot() üst sınıfın gövdesini çalıştırır. Böylece ortak kısmı kopyalamadan üstüne eklersin."], "@Override\nint guc() {\n    return super.guc() + 3;\n}", "super-Aufruf", "Üst sınıfın metodu"),
      D("toString: kendini anlat", ["Object'ten gelen toString() nesneyi metne çevirir. println ve + bunu kendiliğinden çağırır.", "Ezmezsen Asker@1b6d3586 gibi bir şey görürsün. Object'in toString'i public olduğu için seninki de public olmalı."], "@Override\npublic String toString() {\n    return \"Asker(\" + can + \")\";\n}", "toString()", "Metin hâli"),
    ],
    soru: S("Alt sınıfta guc() yerine guc(int x) yazılırsa ve üstünde @Override varsa?", ["Derlenmez", "İki metot da ezilir"], 0, "İmza farklı, bu ezme değildir. @Override tam bunu yakalar."),
    gorev: "Hayvan sınıfını değiştirmeden iki alt sınıf yaz. Aslan(String ad, int guc): ses() \"Kükre\", saldiri() üst sınıfın saldırısının iki katı. Yarali(String ad, int guc): Aslan'ı genişletir, saldiri() Aslan'ınkinden 10 eksik ama en az 0. İkisi için toString(): ad, boşluk, saldırı; örneğin \"Simba 100\".",
    baslangic: P("Yurt", "", "System.out.println(\"Aslan ve Yarali\");") + "\n" + HAYVAN + "\n",
    cozum: P("Yurt", "", "System.out.println(new Aslan(\"Simba\", 50));") + "\n" + HAYVAN + "\nclass Aslan extends Hayvan {\n    Aslan(String ad, int guc) {\n        super(ad, guc);\n    }\n\n    @Override\n    String ses() {\n        return \"Kükre\";\n    }\n\n    @Override\n    int saldiri() {\n        return super.saldiri() * 2;\n    }\n\n    @Override\n    public String toString() {\n        return ad + \" \" + saldiri();\n    }\n}\n\nclass Yarali extends Aslan {\n    Yarali(String ad, int guc) {\n        super(ad, guc);\n    }\n\n    @Override\n    int saldiri() {\n        int s = super.saldiri() - 10;\n        return s < 0 ? 0 : s;\n    }\n}\n",
    kontrol: [kaynakta("super. ile üst sınıfın metodu kullanıldı", /super\s*\.\s*saldiri\s*\(/)],
    test: T(`Hayvan a = new Aslan("Simba", 50), y = new Yarali("Nala", 20), z = new Yarali("Zazu", 3); esit("ses", "Kükre", () -> a.ses()); esit("saldiri", 100, () -> a.saldiri()); esit("Yarali saldiri", 30, () -> y.saldiri()); esit("Yarali en az 0", 0, () -> z.saldiri()); esit("Yarali de kükrer", "Kükre", () -> y.ses()); esit("Aslan toString", "Simba 100", () -> a.toString()); esit("Yarali toString", "Nala 30", () -> y.toString()); a.guc = 7; esit("güç değişince", 14, () -> a.saldiri());`),
    ipucu: ["Yarali için toString yazmana gerek yok. Aslan'ın toString'i saldiri() çağırıyor, Java doğru olanı seçer.", "int s = super.saldiri() - 10; return s < 0 ? 0 : s;"],
    cirak: S("Aslan'ın toString'i Yarali'de neden doğru sayıyı yazdı?", ["Çünkü saldiri() çağrısı nesnenin gerçek sınıfına göre seçilir", "Çünkü toString kopyalandı ve değiştirildi"], 0, "Hangi gövdenin çalışacağına nesne karar verir. Buna dynamische Bindung denir."),
  },
  {
    id: "5y2", tur: "yan", sonra: "5a2", ad: "Kim konuştu?", ozet: "Hangi gövde çalışır?", altin: 115, tip: "oku",
    hikaye: ["Mağarada üç ses yankılanıyor. Kâhin yalnızca kodu gösterdi."],
    tekrar: ["Metodun gövdesini değişkenin tipi değil, nesnenin gerçek sınıfı seçer.", "super.m() her zaman bir üst sınıfın gövdesidir."],
    gorev: "Son satır ekrana ne yazar?",
    kod: `class A {
    String m() { return "A" + n(); }
    String n() { return "1"; }
}
class B extends A {
    String n() { return "2"; }
}
class C extends B {
    String m() { return "C" + super.m(); }
}

A x = new B();
A y = new C();
System.out.println(new A().m() + " " + x.m() + " " + y.m());`, tahmin: "A1 A2 CA2",
    ipucu: ["x.m() A'daki gövdeyi çalıştırır ama içindeki n(), nesne B olduğu için B'ninkidir.", "y.m(): önce C, sonra super.m() ile A'nın gövdesi, içinde yine B'nin n()'i."],
  },
  {
    id: "5a3", tur: "ana", ad: "Postun altındaki", ozet: "Statik tip, dinamik tip",
    hikaye: ["Kurt postuna bürünmüş bir aslan kapıda. Görünen tip başka, gerçek tip başka. Nöbetçiler ikisini ayırmayı öğrenmeli."],
    dersler: [
      D("İki tip vardır", ["Değişkenin yazılı tipi statik tiptir, derleyici ona bakar. Gösterdiği nesnenin sınıfı dinamik tiptir, çalışma anında ona bakılır.", "Statik tipte olmayan bir metodu çağıramazsın, nesnede olsa bile."], "Hayvan h = new Aslan(\"Simba\", 50);\nh.saldiri();     // olur, Aslan'ınki çalışır\n// h.yavrula(2); // derlenmez, Hayvan'da yok", "Statischer und dynamischer Typ", "Yazılı tip, gerçek tip"),
      D("instanceof: gerçekte ne?", ["instanceof, nesnenin o sınıftan ya da onun alt sınıfından olup olmadığını sorar. null için cevap hep false'tur.", "Sonuna isim yazarsan doğruysa hazır dönüştürülmüş bir değişken de elde edersin."], "if (h instanceof Aslan a) {\n    a.yavrula(2);\n}", "instanceof", "Şu türden mi"),
      D("Downcast tehlikelidir", ["(Aslan) h, derleyiciye \"bana güven, bu bir aslan\" demektir. Değilse program ClassCastException ile durur.", "Yukarı doğru dönüşüm, yani Aslan'dan Hayvan'a, kendiliğinden ve hep güvenlidir."], "Hayvan h = new Hayvan(\"Kedi\", 2);\nAslan a = (Aslan) h;   // çalışırken hata", "Downcast, ClassCastException", "Aşağı dönüşüm"),
    ],
    soru: S("Hayvan h = null; ise h instanceof Hayvan nedir?", ["true", "false", "NullPointerException"], 1, "null hiçbir sınıfın nesnesi değildir."),
    gorev: "İki metot yaz. toplamSaldiri(Hayvan[] d): hepsinin saldırısı, null'ları atla. buyut(Hayvan[] d): dizideki her Aslan'ın sürüsünü yavrula(1) ile büyütsün ve kaç aslan olduğunu döndürsün. Aslan'ın alt sınıfları da aslandır.",
    baslangic: P("Kapi", "// metotlar\n", "System.out.println(\"Burada dene\");") + "\n" + HAYVAN + "\nclass Aslan extends Hayvan {\n    int suru = 1;\n\n    Aslan(String ad, int guc) {\n        super(ad, guc);\n    }\n\n    void yavrula(int n) {\n        suru += n;\n    }\n\n    @Override\n    int saldiri() {\n        return guc * suru;\n    }\n}\n",
    cozum: P("Kapi", "static int toplamSaldiri(Hayvan[] d) {\n    int t = 0;\n    for (Hayvan h : d) {\n        if (h != null) {\n            t += h.saldiri();\n        }\n    }\n    return t;\n}\n\nstatic int buyut(Hayvan[] d) {\n    int n = 0;\n    for (Hayvan h : d) {\n        if (h instanceof Aslan a) {\n            a.yavrula(1);\n            n++;\n        }\n    }\n    return n;\n}", "Hayvan[] d = {new Aslan(\"Simba\", 5), null};\nSystem.out.println(buyut(d));") + "\n" + HAYVAN + "\nclass Aslan extends Hayvan {\n    int suru = 1;\n\n    Aslan(String ad, int guc) {\n        super(ad, guc);\n    }\n\n    void yavrula(int n) {\n        suru += n;\n    }\n\n    @Override\n    int saldiri() {\n        return guc * suru;\n    }\n}\n",
    test: T(`Hayvan[] d = {new Aslan("a", 10), new Hayvan("b", 3), null, new AkAslan()}; esit("toplam", 113, () -> Kapi.toplamSaldiri(d)); esit("aslan sayısı", 2, () -> Kapi.buyut(d)); esit("büyüdükten sonra", 223, () -> Kapi.toplamSaldiri(d)); esit("boş dizi", 0, () -> Kapi.buyut(new Hayvan[2]));`, `class AkAslan extends Aslan { AkAslan() { super("ak", 100); } }`),
    ipucu: ["toplamSaldiri için instanceof gerekmez, doğru gövdeyi Java seçer. buyut için gerekir.", "if (h instanceof Aslan a) { a.yavrula(1); n++; }  null için ayrıca sormana gerek yok."],
  },
  {
    id: "5y3", tur: "yan", sonra: "5a3", ad: "Av partisi", ozet: "Tip sorma, metodu ez", altin: 120,
    hikaye: ["Eski avcı defterinde her hayvan için bir if var. Yeni hayvan geldikçe defter büyüyor. Kraliyet arşivi bunu yenilemeni istiyor."],
    tekrar: ["Uzun bir instanceof zinciri çoğu zaman eksik bir override'ın işaretidir.", "Her sınıf kendi cevabını bilirse çağıran kod kısalır."],
    gorev: "ucret metodundaki zinciri kaldır: Hayvan'a int ucret() ekle ve sınıflarda ez. Hayvan 1, Ayi 8, Tilki 3 altın. toplam(Hayvan[] d) yalnızca ucret() çağırsın. instanceof kalmasın.",
    baslangic: P("Av", "static int toplam(Hayvan[] d) {\n    int t = 0;\n    for (Hayvan h : d) {\n        if (h instanceof Ayi) {\n            t += 8;\n        } else if (h instanceof Tilki) {\n            t += 3;\n        } else {\n            t += 1;\n        }\n    }\n    return t;\n}", "System.out.println(toplam(new Hayvan[] {new Ayi(), new Tilki(), new Hayvan()}));") + "\nclass Hayvan {\n}\n\nclass Ayi extends Hayvan {\n}\n\nclass Tilki extends Hayvan {\n}\n",
    cozum: P("Av", "static int toplam(Hayvan[] d) {\n    int t = 0;\n    for (Hayvan h : d) {\n        t += h.ucret();\n    }\n    return t;\n}", "System.out.println(toplam(new Hayvan[] {new Ayi(), new Tilki(), new Hayvan()}));") + "\nclass Hayvan {\n    int ucret() {\n        return 1;\n    }\n}\n\nclass Ayi extends Hayvan {\n    @Override\n    int ucret() {\n        return 8;\n    }\n}\n\nclass Tilki extends Hayvan {\n    @Override\n    int ucret() {\n        return 3;\n    }\n}\n",
    kontrol: [cikti(() => "12", "Çıktı aynı kaldı"), kaynaktaYok("instanceof kalmadı", /\binstanceof\b|getClass/)],
    test: T(`esit("yeni bir hayvan", 58, () -> Av.toplam(new Hayvan[] {new Ayi(), new Ejder()}));`, `class Ejder extends Hayvan { @Override int ucret() { return 50; } }`),
    ipucu: ["Üç sınıfın her birine tek satırlık bir ucret() yaz.", "Döngünün gövdesi: t += h.ucret();"],
  },
  {
    id: "5a4", tur: "ana", ad: "Aynı isim, başka iş", ozet: "Overload ile override farkı",
    hikaye: ["Kraliçe \"saldır\" deyince okçular başka, atlılar başka anlar. İsim aynı, verdiğin bilgi farklı."],
    dersler: [
      D("Overload: parametreler farklı", ["Aynı sınıfta aynı isimde birkaç metot olabilir, yeter ki parametre sayısı ya da tipleri farklı olsun. Yalnızca dönüş tipi farkı yetmez.", "Hangisinin çağrılacağını derleyici, yazdığın değerlerin statik tipine göre seçer."], "static int alan(int kenar) {\n    return kenar * kenar;\n}\nstatic int alan(int en, int boy) {\n    return en * boy;\n}", "Überladen (overload)", "Aşırı yükleme"),
      D("Override: parametreler aynı", ["Override iki sınıf arasındadır ve imza aynıdır. Gövdeyi çalışma anında nesne seçer.", "Sınavda ikisini karıştırmak çok kolaydır. Önce şunu sor: imza aynı mı?"], "Overload: aynı ad, farklı parametre, derleyici seçer\nOverride: aynı ad, aynı parametre, nesne seçer", "Signatur", "Ad ve parametre tipleri"),
      D("this(...): kardeş constructor", ["Constructor'lar da overload edilebilir. this(...) aynı sınıftaki başka bir constructor'ı çağırır ve ilk satırda durmalıdır."], "Kale(int kat, int kule) {\n    this.kat = kat;\n    this.kule = kule;\n}\nKale() {\n    this(1, 2);\n}", "this(...)", "Aynı sınıfın yapıcısı"),
    ],
    soru: S("Aynı sınıfta int f(int x) ve double f(int x) birlikte olabilir mi?", ["Evet, dönüş tipleri farklı", "Hayır, imzaları aynı"], 1, "Dönüş tipi imzaya dahil değildir."),
    gorev: "Mizrak sınıfını yaz. Constructor'lar: Mizrak(int boy, int sivrilik) ve Mizrak() (boy 2, sivrilik 5, this(...) ile). int vur(): boy çarpı sivrilik. int vur(int mesafe): mesafe boydan büyükse 0, değilse vur(). int vur(Mizrak rakip): vur() farkı, eksiyse 0.",
    baslangic: P("Talim", "", "System.out.println(\"Mizrak sınıfı\");") + "\nclass Mizrak {\n    \n}\n",
    cozum: P("Talim", "", "System.out.println(new Mizrak().vur());") + "\nclass Mizrak {\n    final int boy;\n    final int sivrilik;\n\n    Mizrak(int boy, int sivrilik) {\n        this.boy = boy;\n        this.sivrilik = sivrilik;\n    }\n\n    Mizrak() {\n        this(2, 5);\n    }\n\n    int vur() {\n        return boy * sivrilik;\n    }\n\n    int vur(int mesafe) {\n        return mesafe > boy ? 0 : vur();\n    }\n\n    int vur(Mizrak rakip) {\n        int fark = vur() - rakip.vur();\n        return fark < 0 ? 0 : fark;\n    }\n}\n",
    kontrol: [kaynakta("this(...) kullanıldı", /\bthis\s*\(/)],
    test: T(`Mizrak a = new Mizrak(), b = new Mizrak(3, 7); esit("vur()", 10, () -> a.vur()); esit("vur()", 21, () -> b.vur()); esit("vur(3), tam boy kadar", 21, () -> b.vur(3)); esit("vur(4)", 0, () -> b.vur(4)); esit("güçlü zayıfa", 11, () -> b.vur(a)); esit("zayıf güçlüye", 0, () -> a.vur(b));`),
    ipucu: ["Üç metodun da adı vur. Uzun olanlar kısa olanı çağırsın.", "int vur(int mesafe) { return mesafe > boy ? 0 : vur(); }"],
  },
  {
    id: "5y4", tur: "yan", sonra: "5a4", ad: "Ezilmeyen metot", ozet: "Casus imzayı değiştirmiş", altin: 120, casus: true,
    hikaye: ["Yavru aslan hâlâ miyavlıyor! Kod derleniyor, hata yok, ama ezilmesi gereken metotlar ezilmiyor."],
    tekrar: ["Harf farkı ya da fazladan parametre, ezme yerine yeni bir metot doğurur.", "@Override eklersen derleyici seninle birlikte arar."],
    gorev: "Yavru sınıfındaki metotların Kedi'dekileri gerçekten ezmesini sağla. Çıktı Kükre 9 olmalı. Kedi sınıfına ve main'e dokunma, @Override işaretlerini de ekle.",
    baslangic: P("Yuva", "", "Kedi k = new Yavru();\nSystem.out.println(k.ses() + \" \" + k.guc(3));") + "\nclass Kedi {\n    String ses() {\n        return \"Miyav\";\n    }\n\n    int guc(int yas) {\n        return yas;\n    }\n}\n\nclass Yavru extends Kedi {\n    String Ses() {\n        return \"Kükre\";\n    }\n\n    int guc(double yas) {\n        return (int) (yas * 3);\n    }\n}\n",
    cozum: P("Yuva", "", "Kedi k = new Yavru();\nSystem.out.println(k.ses() + \" \" + k.guc(3));") + "\nclass Kedi {\n    String ses() {\n        return \"Miyav\";\n    }\n\n    int guc(int yas) {\n        return yas;\n    }\n}\n\nclass Yavru extends Kedi {\n    @Override\n    String ses() {\n        return \"Kükre\";\n    }\n\n    @Override\n    int guc(int yas) {\n        return yas * 3;\n    }\n}\n",
    kontrol: [cikti(() => "Kükre 9"), { ad: "İki @Override var", ok: (c) => say(temiz(c.src), /@Override/g) >= 2 }],
    test: T(`Kedi k = new Yavru(); esit("ses", "Kükre", () -> k.ses()); esit("guc(5)", 15, () -> k.guc(5)); esit("Kedi değişmedi", "Miyav", () -> new Kedi().ses());`),
    ipucu: ["Önce @Override yaz ve çalıştır. Derleyici hangi imzanın tutmadığını söyleyecek.", "Ses küçük harfle, guc parametresi int olmalı."],
  },
  {
    id: "5a5", tur: "ana", ad: "Sarayın kapıları", ozet: "Erişim hakları ve Object",
    hikaye: ["Sarayda dört tür kapı var: herkese açık, aileye açık, aynı avluya açık ve yalnızca sahibine açık."],
    dersler: [
      D("Dört erişim düzeyi", ["Paket, birbirine ait sınıfların klasörüdür ve dosyanın başında package ile yazılır. Hiçbir şey yazmazsan erişim paket düzeyindedir.", "protected, aynı pakete ve başka paketteki alt sınıflara açıktır."], "public      // her yer\nprotected   // paket + alt sınıflar\n            // (boş) yalnızca paket\nprivate     // yalnızca bu sınıf", "Zugriffsrechte, Package", "Erişim hakları, paket"),
      D("final: son söz", ["final sınıf genişletilemez, final metot ezilemez, final değişken ikinci kez değer almaz.", "Ezilen metodun erişimi daraltılamaz. public bir metot alt sınıfta private olamaz."], "final class Taht { }\n\nclass Saray {\n    final int kapi() {\n        return 4;\n    }\n}", "final", "Son, değişmez"),
      D("equals: içerik aynı mı?", ["== iki okun aynı nesneyi gösterip göstermediğine bakar. İçeriği karşılaştırmak için Object'ten gelen equals ezilir.", "Parametresi Object olmalıdır, yoksa ezme değil overload olur. null ve başka türler için false dönmeli."], "@Override\npublic boolean equals(Object o) {\n    if (!(o instanceof Nokta n)) {\n        return false;\n    }\n    return x == n.x && y == n.y;\n}", "equals(Object)", "İçerik eşitliği"),
    ],
    soru: S("Başka paketteki, akraba olmayan bir sınıf protected bir niteliğe erişebilir mi?", ["Evet", "Hayır"], 1, "protected yalnızca aynı pakete ve alt sınıflara açıktır."),
    gorev: "Muhur sınıfını yaz: private final int no, private final String sahip, constructor Muhur(int no, String sahip). equals: no ve sahip aynıysa true. sahip hiç null olmaz. hashCode: 31 * no + sahip.hashCode(). toString: \"no:sahip\". Sınıf genişletilemesin.",
    baslangic: P("Saray", "", "System.out.println(\"Muhur sınıfı\");") + "\nclass Muhur {\n    \n}\n",
    cozum: P("Saray", "", "System.out.println(new Muhur(3, \"Leona\").equals(new Muhur(3, \"Leona\")));") + "\nfinal class Muhur {\n    private final int no;\n    private final String sahip;\n\n    Muhur(int no, String sahip) {\n        this.no = no;\n        this.sahip = sahip;\n    }\n\n    @Override\n    public boolean equals(Object o) {\n        if (!(o instanceof Muhur m)) {\n            return false;\n        }\n        return no == m.no && sahip.equals(m.sahip);\n    }\n\n    @Override\n    public int hashCode() {\n        return 31 * no + sahip.hashCode();\n    }\n\n    @Override\n    public String toString() {\n        return no + \":\" + sahip;\n    }\n}\n",
    kontrol: [kaynakta("Sınıf final", /final\s+(?:public\s+)?class\s+Muhur/), { ad: "Nitelikler private final", ok: (c) => [/int\s+no/, /String\s+sahip/].every((t) => new RegExp("(private\\s+final|final\\s+private)\\s+" + t.source + "\\b").test(temiz(c.src))) }],
    test: T(`Object a = new Muhur(3, new String("Leona")), b = new Muhur(3, new String("Leona")); esit("aynı içerik", true, () -> a.equals(b)); esit("başka no", false, () -> a.equals(new Muhur(4, "Leona"))); esit("başka sahip", false, () -> a.equals(new Muhur(3, "Ada"))); esit("null", false, () -> a.equals(null)); esit("başka tür", false, () -> a.equals("3:Leona")); esit("hashCode aynı", a.hashCode(), () -> b.hashCode()); esit("hashCode değeri", 93 + "Leona".hashCode(), () -> a.hashCode()); esit("toString", "3:Leona", () -> a.toString());`),
    ipucu: ["sahip için == yazma. String'ler de equals ile karşılaştırılır.", "if (!(o instanceof Muhur m)) return false; return no == m.no && sahip.equals(m.sahip);"],
  },
  {
    id: "5y5", tur: "yan", sonra: "5a5", ad: "Leona'nın sınavı", ozet: "Tipler ve overload bir arada", altin: 125, tip: "oku",
    hikaye: ["Kraliçe bizzat soruyor. Yazılı sınavın en sevdiği soru tipi bu."],
    tekrar: ["Overload'u derleyici statik tipe göre seçer.", "Override'ı çalışma anında nesne seçer."],
    gorev: "Son satır ekrana ne yazar?",
    kod: `class Dere { }
class Nehir extends Dere { }

class Kopru {
    String gec(Dere d) { return "dere"; }
    String gec(Nehir n) { return "nehir"; }
}
class TasKopru extends Kopru {
    @Override
    String gec(Dere d) { return "tas"; }
}

Dere d = new Nehir();
Nehir n = new Nehir();
Kopru k = new TasKopru();
System.out.println(k.gec(d) + " " + k.gec(n) + " " + new Kopru().gec(d));`, tahmin: "tas nehir dere",
    ipucu: ["Önce derleyici ol: d'nin statik tipi Dere, o yüzden gec(Dere) seçilir. Sonra nesneye bak: k bir TasKopru.", "gec(Nehir) hiçbir yerde ezilmedi, k.gec(n) Kopru'daki gövdeyi kullanır."],
  },
  {
    id: "5b", tur: "boss", ad: "Kraliçe Leona", ozet: "Aslan Yurdu'nu fethet",
    hikaye: ["Soyunu bilmeyen, ordusunu yönetemez. Bana hepsi aynı emri dinleyen ama her biri başka savaşan bir ordu göster!", "Ortak olanı üst sınıfa koy, farkları alt sınıflarda ez. Ordu sınıfı hiçbir yerde tür sormasın."],
    tekrar: ["1. Savasci: ad, can, vurus() ve hasarAl(int).", "2. Aslanli, Kalkanli ve Sifaci kendi farklarını ezer.", "3. Ordu türleri sormadan tur oynatır.", "4. Gizli denemede senin tanımadığın bir savaşçı da orduya katılacak."],
    gorev: "Savasci(String ad, int can): int getCan(), int vurus() 5, void hasarAl(int n) canı düşürür (en az 0), boolean ayakta(). Aslanli(ad, can): vurus 5 fazlası. Kalkanli(ad, can): hasarın yarısını alır (n / 2). Sifaci(ad, can): vurus 0, String toString \"ad(can)+\"; ötekilerde \"ad(can)\". Ordu(Savasci[] s): int toplamVurus() yalnızca ayaktakiler, void saldirilar(int n) ayaktaki herkes hasarAl(n) alır, String durum() toString'leri boşlukla birleştirir.",
    baslangic: P("Savas", "", "System.out.println(\"Sınıfları yaz, burada dene\");") + "\nclass Savasci {\n    \n}\n\nclass Ordu {\n    \n}\n",
    cozum: P("Savas", "", "Ordu o = new Ordu(new Savasci[] {new Aslanli(\"Leo\", 20), new Sifaci(\"Ela\", 10)});\no.saldirilar(6);\nSystem.out.println(o.durum());") + "\nclass Savasci {\n    private final String ad;\n    private int can;\n\n    Savasci(String ad, int can) {\n        this.ad = ad;\n        this.can = can;\n    }\n\n    int getCan() {\n        return can;\n    }\n\n    int vurus() {\n        return 5;\n    }\n\n    void hasarAl(int n) {\n        can -= n;\n        if (can < 0) {\n            can = 0;\n        }\n    }\n\n    boolean ayakta() {\n        return can > 0;\n    }\n\n    @Override\n    public String toString() {\n        return ad + \"(\" + can + \")\";\n    }\n}\n\nclass Aslanli extends Savasci {\n    Aslanli(String ad, int can) {\n        super(ad, can);\n    }\n\n    @Override\n    int vurus() {\n        return super.vurus() + 5;\n    }\n}\n\nclass Kalkanli extends Savasci {\n    Kalkanli(String ad, int can) {\n        super(ad, can);\n    }\n\n    @Override\n    void hasarAl(int n) {\n        super.hasarAl(n / 2);\n    }\n}\n\nclass Sifaci extends Savasci {\n    Sifaci(String ad, int can) {\n        super(ad, can);\n    }\n\n    @Override\n    int vurus() {\n        return 0;\n    }\n\n    @Override\n    public String toString() {\n        return super.toString() + \"+\";\n    }\n}\n\nclass Ordu {\n    private final Savasci[] s;\n\n    Ordu(Savasci[] s) {\n        this.s = s;\n    }\n\n    int toplamVurus() {\n        int t = 0;\n        for (Savasci x : s) {\n            if (x.ayakta()) {\n                t += x.vurus();\n            }\n        }\n        return t;\n    }\n\n    void saldirilar(int n) {\n        for (Savasci x : s) {\n            if (x.ayakta()) {\n                x.hasarAl(n);\n            }\n        }\n    }\n\n    String durum() {\n        String d = \"\";\n        for (int i = 0; i < s.length; i++) {\n            if (i > 0) {\n                d += \" \";\n            }\n            d += s[i];\n        }\n        return d;\n    }\n}\n",
    kontrol: [kaynakta("Savasci'nin canı private", /class\s+Savasci[\s\S]*private\s+int\s+can/), kaynakta("Üç alt sınıf var", /class\s+\w+\s+extends\s+Savasci[\s\S]*extends\s+Savasci[\s\S]*extends\s+Savasci/), kaynakta("Farklar @Override ile yazıldı", /@Override[\s\S]*@Override[\s\S]*@Override/), kaynaktaYok("Hiçbir yerde tür sorulmadı", /\binstanceof\b|getClass/)],
    test: T(`Savasci a = new Aslanli("Leo", 20), k = new Kalkanli("Taş", 20), s = new Sifaci("Ela", 6), n = new Savasci("Er", 7); Ordu o = new Ordu(new Savasci[] {a, k, s, n}); esit("toplamVurus", 20, () -> o.toplamVurus()); esit("durum", "Leo(20) Taş(20) Ela(6)+ Er(7)", () -> o.durum()); o.saldirilar(7); esit("7 hasar sonrası", "Leo(13) Taş(17) Ela(0)+ Er(0)", () -> o.durum()); esit("düşen vuramaz", 15, () -> o.toplamVurus()); esit("ayakta", false, () -> n.ayakta());
Hayalet h = new Hayalet(); Ordu p = new Ordu(new Savasci[] {h, a}); esit("tanımadığın savaşçı", 109, () -> p.toplamVurus()); p.saldirilar(50); esit("hayalet hasar almaz", "Hu(1) Leo(0)", () -> p.durum()); esit("tek kişilik", "Hu(1)", () -> new Ordu(new Savasci[] {h}).durum());`, `class Hayalet extends Savasci { Hayalet() { super("Hu", 1); } @Override int vurus() { return 99; } @Override void hasarAl(int n) { } }`),
    ipucu: ["Kalkanli'nın hasarAl'ı canı kendisi düşürmesin, super.hasarAl(n / 2) desin. can zaten private.", "Ordu'daki döngüler yalnızca ayakta(), vurus(), hasarAl ve toString kullanmalı."],
  },
], [
  ["5a1", "super(...) constructor'da nerede durmalı?", ["İlk satırda", "Son satırda", "Fark etmez"], 0, "Önce üst sınıfın kısmı kurulur."],
  ["5a2", "@Override ne işe yarar?", ["Metodu hızlandırır", "Yanlış imzayı derleyiciye yakalatır"], 1, "Üstte böyle bir metot yoksa kod derlenmez."],
  ["5a3", "Object o = new Hayvan(...); için dinamik tip nedir?", ["Object", "Hayvan"], 1, "Dinamik tip, new'den sonra yazan sınıftır."],
  ["5a4", "Overload'da hangi metodun çağrılacağı ne zaman belli olur?", ["Derlerken", "Çalışırken"], 0, "Derleyici statik tiplere bakar."],
  ["5a5", "equals metodunun parametre tipi ne olmalı ki Object'inkini ezsin?", ["Object", "Sınıfın kendisi"], 0, "Yoksa overload olur."],
]);
}
