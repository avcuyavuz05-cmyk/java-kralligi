// 6. bölge: Bin Maske. FOP sunumları 01g ve 02: interface, soyut sınıflar, grafik örneği.
"use strict";
hazirla(5, { portre: "duses", yurt: "Bin Maske'nin fethi", zafer: "Düşes maskesini çıkardı ve gülümsedi. Casus ağı artık senin krallığın için çalışıyor." });
{
const SEKIL = `abstract class Sekil {
    protected final char boya;

    Sekil(char boya) {
        this.boya = boya;
    }

    abstract int en();

    abstract int boy();

    // satir. satır ve sutun. sütundaki nokta şeklin içinde mi?
    abstract boolean dolu(int satir, int sutun);
}
`;
const PLAN = `interface Plan {
    // tur 1'den başlar. Dönen sayı: o tur saldıracak asker, 0 ile asker arasında
    int kacAsker(int tur, int asker, int dusman);
}
`;
const MEYDAN = `
class Meydan {
    // Her tur: gönderdiğin n asker n düşman düşürür. Sonra kalan düşmanların yarısı kadar asker kaybedersin.
    // Göndermediğin her 10 asker için o tur 1 yeni asker gelir.
    static String oyna(Plan p, int asker, int dusman, int turlar) {
        for (int tur = 1; tur <= turlar; tur++) {
            int n = p.kacAsker(tur, asker, dusman);
            if (n < 0 || n > asker) {
                return "GECERSIZ";
            }
            int gelen = (asker - n) / 10;
            dusman -= n;
            if (dusman <= 0) {
                return "ZAFER " + tur;
            }
            asker = asker - n / 2 - (n > 0 ? dusman / 2 : 0) + gelen;
            if (asker <= 0) {
                return "YENILGI " + tur;
            }
        }
        return "SURE DOLDU";
    }
}
`;
ekle(5, [
  {
    id: "6a1", tur: "ana", ad: "Maskenin sözü", ozet: "interface ve implements",
    hikaye: ["Bin Maske'de kimse yüzünü göstermez. Maske yalnızca ne yapabileceğini söyler, kim olduğunu değil.", "Düşes'in casuslarına bir sözleşme yazacağız. İmzalayan herkes aynı emirleri anlayacak."],
    dersler: [
      D("Sözleşme: yalnızca imzalar", ["interface, bir sınıfın hangi metotları sunacağını söyler. Nasıl yapacağını söylemez, bu yüzden metotlar gövdesizdir ve noktalı virgülle biter.", "Bu metotlar yazmasan da public ve abstract'tır."], "interface Tasiyici {\n    int kapasite();\n    void yukle(int kilo);\n}", "Interface", "Arayüz, sözleşme"),
      D("Sözü tutmak", ["implements diyen sınıf bütün metotları public olarak yazmak zorundadır. Biri eksikse derlenmez.", "Bir sınıf tek sınıfı genişletir ama birçok interface'i birden uygulayabilir."], "class Esek implements Tasiyici, Satilik {\n    private int yuk;\n    @Override\n    public int kapasite() { return 80; }\n    @Override\n    public void yukle(int kilo) { yuk += kilo; }\n    @Override\n    public int fiyat() { return 30; }\n}", "implements", "Uygulamak"),
      D("Maske de bir tiptir", ["Değişkenin tipi interface olabilir. O zaman yalnızca sözleşmedeki metotları görürsün.", "new Tasiyici() yazılamaz, çünkü ortada gövde yoktur."], "Tasiyici t = new Esek();\nt.yukle(20);\n// t.fiyat();   derlenmez, sözleşmede yok", "Statischer Typ", "Yazılı tip"),
    ],
    soru: [S("Sınıf interface metodunu public yazmazsa?", ["Derlenmez", "Metot gizli çalışır"], 0, "Interface metotları public'tir, erişim daraltılamaz."), S("class A extends B implements C, D geçerli mi?", ["Evet", "Hayır"], 0, "Tek üst sınıf, istediğin kadar interface.")],
    gorev: "Casus interface'ini yaz: String kod() ve boolean sizabilir(int nobetci). Golge(String ad): kod \"G-\" + ad, en çok 3 nöbetçi varsa sızar. Tuccar(int altin): kod \"T-\" + altin, nöbetçi başına 10 altını yetiyorsa sızar. İkisi de Casus olsun.",
    baslangic: P("Maske", "", "System.out.println(\"Casus, Golge, Tuccar\");") + "\ninterface Casus {\n    \n}\n",
    cozum: P("Maske", "", "Casus c = new Golge(\"Ay\");\nSystem.out.println(c.kod());") + "\ninterface Casus {\n    String kod();\n\n    boolean sizabilir(int nobetci);\n}\n\nclass Golge implements Casus {\n    private final String ad;\n\n    Golge(String ad) {\n        this.ad = ad;\n    }\n\n    @Override\n    public String kod() {\n        return \"G-\" + ad;\n    }\n\n    @Override\n    public boolean sizabilir(int nobetci) {\n        return nobetci <= 3;\n    }\n}\n\nclass Tuccar implements Casus {\n    private final int altin;\n\n    Tuccar(int altin) {\n        this.altin = altin;\n    }\n\n    @Override\n    public String kod() {\n        return \"T-\" + altin;\n    }\n\n    @Override\n    public boolean sizabilir(int nobetci) {\n        return nobetci * 10 <= altin;\n    }\n}\n",
    test: T(`Casus g = new Golge("Ay"), t = new Tuccar(45); esit("Golge kod", "G-Ay", () -> g.kod()); esit("Tuccar kod", "T-45", () -> t.kod()); esit("Golge 3 nöbetçi", true, () -> g.sizabilir(3)); esit("Golge 4 nöbetçi", false, () -> g.sizabilir(4)); esit("Tuccar 4 nöbetçi", true, () -> t.sizabilir(4)); esit("Tuccar 5 nöbetçi", false, () -> t.sizabilir(5)); esit("tam yeten altın", true, () -> new Tuccar(50).sizabilir(5)); Casus yeni = new Casus() { public String kod() { return "x"; } public boolean sizabilir(int n) { return true; } }; esit("sözleşme yalnızca iki metot", "x", () -> yeni.kod());`),
    ipucu: ["Sınıflardaki iki metodun başına da public yaz.", "class Golge implements Casus { ... @Override public String kod() { return \"G-\" + ad; } ... }"],
  },
  {
    id: "6y1", tur: "yan", sonra: "6a1", ad: "İki yüzlü elçi", ozet: "İki interface, bir sınıf", altin: 130,
    hikaye: ["Elçi hem mektup taşır hem hasar alır. İki ayrı sözleşmeye imza atması gerek."],
    tekrar: ["Birden çok interface virgülle ayrılır.", "Aynı nesne, hangi maskeyle bakıldığına göre farklı metotlar gösterir."],
    gorev: "Elci sınıfı Mektupcu ve Hedef'i uygulasın. Constructor Elci(int can). al(String m) mektubu saklar, en çok 3 mektup taşır, fazlası kaybolur. teslim() mektupları geliş sırasıyla virgülle birleştirip döndürür ve çantayı boşaltır; boşsa \"\". vur(int n) canı düşürür (en az 0). Canı 0 olunca çanta da boşalır ve yeni mektup alınmaz.",
    baslangic: P("Yol", "", "System.out.println(\"Elci sınıfını yaz\");") + "\ninterface Mektupcu {\n    void al(String m);\n\n    String teslim();\n}\n\ninterface Hedef {\n    void vur(int n);\n\n    int can();\n}\n",
    cozum: P("Yol", "", "Elci e = new Elci(5);\ne.al(\"a\");\nSystem.out.println(e.teslim());") + "\ninterface Mektupcu {\n    void al(String m);\n\n    String teslim();\n}\n\ninterface Hedef {\n    void vur(int n);\n\n    int can();\n}\n\nclass Elci implements Mektupcu, Hedef {\n    private int can;\n    private int sayi = 0;\n    private String canta = \"\";\n\n    Elci(int can) {\n        this.can = can;\n    }\n\n    @Override\n    public void al(String m) {\n        if (sayi < 3 && can > 0) {\n            canta += (sayi > 0 ? \",\" : \"\") + m;\n            sayi++;\n        }\n    }\n\n    @Override\n    public String teslim() {\n        String c = canta;\n        canta = \"\";\n        sayi = 0;\n        return c;\n    }\n\n    @Override\n    public void vur(int n) {\n        can = n >= can ? 0 : can - n;\n        if (can == 0) {\n            teslim();\n        }\n    }\n\n    @Override\n    public int can() {\n        return can;\n    }\n}\n",
    test: T(`Elci e = new Elci(5); Mektupcu m = e; Hedef h = e; esit("boş çanta", "", () -> m.teslim()); m.al("a"); m.al("b"); m.al("c"); m.al("d"); esit("en çok 3 mektup", "a,b,c", () -> m.teslim()); esit("teslimden sonra boş", "", () -> m.teslim()); m.al("e"); esit("yeniden alır", "e", () -> m.teslim()); m.al("f"); h.vur(2); esit("can", 3, () -> h.can()); esit("yaralı ama mektup durur", "f", () -> m.teslim()); m.al("g"); h.vur(9); esit("can en az 0", 0, () -> h.can()); esit("düşünce çanta boş", "", () -> m.teslim()); m.al("h"); esit("düşen elçi mektup almaz", "", () -> m.teslim());`),
    ipucu: ["Mektup sayısını ayrı bir int'te tut. Üç kutuluk bir String dizisi de olur.", "vur içinde can 0 olduysa teslim() çağırıp sonucu kullanmayabilirsin, çanta boşalır."],
  },
  {
    id: "6a2", tur: "ana", ad: "Emri elden ver", ozet: "Interface parametre olunca",
    hikaye: ["Düşes savaşın ortasında stratejisini değiştirebiliyor. Çünkü stratejisi bir metot değil, eline aldığı bir nesne."],
    dersler: [
      D("Davranışı parametre yap", ["Parametresi interface olan bir metot, o sözleşmeyi imzalayan her nesneyle çalışır. Hangisinin geleceğini bilmesine gerek yoktur.", "Böylece bir döngüyü bir kez yazar, içindeki kararı dışarıdan alırsın."], "interface Kosul {\n    boolean uyar(int x);\n}\n\nstatic int kacTane(int[] d, Kosul k) {\n    int n = 0;\n    for (int x : d) {\n        if (k.uyar(x)) {\n            n++;\n        }\n    }\n    return n;\n}", "Interface als Parametertyp", "Parametre olarak arayüz"),
      D("Nesnenin hafızası olabilir", ["Karar veren nesne nitelik taşıyabilir. Aynı sınıftan farklı eşiklerle birçok nesne kurarsın."], "class Buyuk implements Kosul {\n    private final int esik;\n    Buyuk(int esik) { this.esik = esik; }\n    @Override\n    public boolean uyar(int x) { return x > esik; }\n}\n\nint n = kacTane(d, new Buyuk(10));", "Objekt mit Zustand", "Durumu olan nesne"),
    ],
    soru: S("kacTane'ye yeni bir koşul eklemek için kacTane'yi değiştirmek gerekir mi?", ["Hayır, yeni bir sınıf yeter", "Evet, bir if eklenir"], 0, "Tasarımın asıl kazancı budur."),
    gorev: "Donusum interface'i: int uygula(int x). static int[] hepsine(int[] d, Donusum f): yeni dizi döndürür, eskisini bozmaz. Arti(int n) n ekler. Sinirla(int alt, int ust) değeri aralığa çeker. Zincir(Donusum a, Donusum b) önce a'yı, sonra b'yi uygular ve kendisi de bir Donusum'dür.",
    baslangic: P("Emir", "// hepsine metodu\n", "System.out.println(\"Burada dene\");") + "\ninterface Donusum {\n    int uygula(int x);\n}\n",
    cozum: P("Emir", "static int[] hepsine(int[] d, Donusum f) {\n    int[] y = new int[d.length];\n    for (int i = 0; i < d.length; i++) {\n        y[i] = f.uygula(d[i]);\n    }\n    return y;\n}", "int[] y = hepsine(new int[] {1, 9}, new Zincir(new Arti(2), new Sinirla(0, 5)));\nSystem.out.println(y[0] + \" \" + y[1]);") + "\ninterface Donusum {\n    int uygula(int x);\n}\n\nclass Arti implements Donusum {\n    private final int n;\n\n    Arti(int n) {\n        this.n = n;\n    }\n\n    @Override\n    public int uygula(int x) {\n        return x + n;\n    }\n}\n\nclass Sinirla implements Donusum {\n    private final int alt;\n    private final int ust;\n\n    Sinirla(int alt, int ust) {\n        this.alt = alt;\n        this.ust = ust;\n    }\n\n    @Override\n    public int uygula(int x) {\n        if (x < alt) {\n            return alt;\n        }\n        return x > ust ? ust : x;\n    }\n}\n\nclass Zincir implements Donusum {\n    private final Donusum a;\n    private final Donusum b;\n\n    Zincir(Donusum a, Donusum b) {\n        this.a = a;\n        this.b = b;\n    }\n\n    @Override\n    public int uygula(int x) {\n        return b.uygula(a.uygula(x));\n    }\n}\n",
    test: T(`int[] d = {1, 5, 9}; esit("Arti(2)", new int[] {3, 7, 11}, () -> Emir.hepsine(d, new Arti(2))); esit("eski dizi aynı", new int[] {1, 5, 9}, () -> d); esit("Sinirla(5, 8)", new int[] {5, 5, 8}, () -> Emir.hepsine(d, new Sinirla(5, 8))); esit("önce Arti, sonra Sinirla", 5, () -> new Zincir(new Arti(9), new Sinirla(0, 5)).uygula(1)); esit("önce Sinirla, sonra Arti", 14, () -> new Zincir(new Sinirla(5, 8), new Arti(9)).uygula(1)); esit("zincirin zinciri", 6, () -> new Zincir(new Zincir(new Arti(1), new Arti(2)), new Arti(3)).uygula(0)); esit("senin bilmediğin dönüşüm", new int[] {-1, -5, -9}, () -> Emir.hepsine(d, x -> -x)); esit("boş dizi", 0, () -> Emir.hepsine(new int[0], new Arti(1)).length);`),
    ipucu: ["Zincir'in iki niteliği var, ikisinin de tipi Donusum.", "Zincir'de: return b.uygula(a.uygula(x));"],
    cirak: S("hepsine metodu Zincir diye bir sınıf olduğunu biliyor mu?", ["Hayır, yalnızca uygula metodunu bilir", "Evet, instanceof ile bakar"], 0, "Bu yüzden sonradan yazılan sınıflarla da çalışır."),
  },
  {
    id: "6y2", tur: "yan", sonra: "6a2", ad: "Maskeli balo", ozet: "Statik tip mi, nesne mi?", altin: 130, tip: "oku",
    hikaye: ["Baloda herkes maskeli. Kim konuşuyor, kim yalnızca dinliyor?"],
    tekrar: ["Interface tipli değişkende de gövdeyi nesne seçer.", "Alt sınıf, üst sınıfın imzaladığı sözleşmeyi miras alır."],
    gorev: "Ekrana ne yazar?",
    kod: `interface Maske { int no(); }
class Kedi implements Maske {
    int n = 1;
    public int no() { return n++; }
}
class Kaplan extends Kedi {
    public int no() { return super.no() * 10; }
}

Maske a = new Kedi();
Maske b = new Kaplan();
Maske c = b;
System.out.println(a.no() + " " + b.no() + " " + c.no() + " " + a.no());`, tahmin: "1 10 20 2",
    ipucu: ["n++ önce eski değeri verir, sonra artırır. c ile b aynı nesneyi gösterir.", "b.no() 1 * 10. Ardından c.no() aynı nesnede n = 2 bulur: 20."],
  },
  {
    id: "6a3", tur: "ana", ad: "Yarım heykel", ozet: "abstract sınıf",
    hikaye: ["Heykeltıraş yarım heykeller satıyor. Gövde hazır, yüzü alan yapıyor. Tamamlanmadan meydana dikilemez."],
    dersler: [
      D("Yarısı hazır sınıf", ["abstract sınıfın bazı metotları gövdesiz olabilir. Kendisinden nesne kurulamaz, alt sınıf eksikleri tamamlar.", "Interface'ten farkı, nitelik, constructor ve hazır gövde taşıyabilmesidir."], "abstract class Kule {\n    protected final int kat;\n    Kule(int kat) { this.kat = kat; }\n\n    abstract int katGucu();\n\n    int guc() {\n        return kat * katGucu();\n    }\n}", "Abstrakte Klasse", "Soyut sınıf"),
      D("İskelet hazır, adım eksik", ["guc() henüz yazılmamış katGucu()'yu çağırıyor. Bu serbesttir, çünkü nesne ancak tamamlanmış bir alt sınıftan kurulur."], "class OkKulesi extends Kule {\n    OkKulesi(int kat) { super(kat); }\n    @Override\n    int katGucu() { return 4; }\n}\n\nKule k = new OkKulesi(3);\nint g = k.guc();", "Abstrakte Methode", "Gövdesiz metot", { adimlar: [[6, { k: "new OkKulesi(3)", g: "?" }, "Nesne kuruldu, kat 3."], [7, { "kat": 3, g: "?" }, "guc() üst sınıfta, orası çalışır."], [3, { "katGucu()": 4 }, "İçindeki katGucu() alt sınıftan gelir."], [7, { g: 12 }, "3 * 4 = 12."]] }),
      D("Hangisini seçmeli?", ["Ortak nitelik ve kod varsa abstract sınıf, yalnızca bir yetenek tarif ediyorsan interface.", "Bir sınıf tek sınıfı genişletebildiği için yetenekleri interface'e koymak daha esnektir."], "abstract class Asker { ... }   // nedir?\ninterface Yuzebilir { ... }     // ne yapabilir?", "Klasse oder Interface", "Sınıf mı arayüz mü"),
    ],
    soru: S("Alt sınıf abstract metotlardan birini yazmazsa?", ["Alt sınıf da abstract olmak zorundadır", "Metot boş çalışır"], 0, "Yoksa derlenmez."),
    gorev: "abstract class Kusatma yaz: protected final int duvar, constructor Kusatma(int duvar), abstract int gunlukHasar(int gun) (gün 1'den başlar) ve int kacGun(): duvar 0'a inene kadar geçen gün; 100 günde inmezse -1. Mancinik(duvar): her gün 10. Tunel(duvar): ilk 3 gün 0, sonra 25. Ates(duvar): 16, 8, 4, 2, 1, 0, 0...",
    baslangic: P("Kusat", "", "System.out.println(\"Kusatma ve üç alt sınıf\");") + "\nabstract class Kusatma {\n    \n}\n",
    cozum: P("Kusat", "", "System.out.println(new Tunel(50).kacGun());") + "\nabstract class Kusatma {\n    protected final int duvar;\n\n    Kusatma(int duvar) {\n        this.duvar = duvar;\n    }\n\n    abstract int gunlukHasar(int gun);\n\n    int kacGun() {\n        int kalan = duvar;\n        for (int gun = 1; gun <= 100; gun++) {\n            kalan -= gunlukHasar(gun);\n            if (kalan <= 0) {\n                return gun;\n            }\n        }\n        return -1;\n    }\n}\n\nclass Mancinik extends Kusatma {\n    Mancinik(int duvar) {\n        super(duvar);\n    }\n\n    @Override\n    int gunlukHasar(int gun) {\n        return 10;\n    }\n}\n\nclass Tunel extends Kusatma {\n    Tunel(int duvar) {\n        super(duvar);\n    }\n\n    @Override\n    int gunlukHasar(int gun) {\n        return gun <= 3 ? 0 : 25;\n    }\n}\n\nclass Ates extends Kusatma {\n    Ates(int duvar) {\n        super(duvar);\n    }\n\n    @Override\n    int gunlukHasar(int gun) {\n        int h = 16;\n        for (int i = 1; i < gun; i++) {\n            h /= 2;\n        }\n        return h;\n    }\n}\n",
    kontrol: [kaynakta("Kusatma abstract", /abstract\s+class\s+Kusatma/), { ad: "kacGun yalnızca bir kez yazıldı", ok: (c) => say(temiz(c.src), /int\s+kacGun\s*\(/g) === 1 }],
    test: T(`esit("Mancinik 30", 3, () -> new Mancinik(30).kacGun()); esit("Mancinik 31", 4, () -> new Mancinik(31).kacGun()); esit("Mancinik 1000", 100, () -> new Mancinik(1000).kacGun()); esit("Mancinik 1001", -1, () -> new Mancinik(1001).kacGun()); esit("Tunel 50", 5, () -> new Tunel(50).kacGun()); esit("Tunel 1", 4, () -> new Tunel(1).kacGun()); esit("Ates 24", 2, () -> new Ates(24).kacGun()); esit("Ates 31", 5, () -> new Ates(31).kacGun()); esit("Ates 32", -1, () -> new Ates(32).kacGun()); Kusatma k = new Sel(); esit("tanımadığın kuşatma", 4, () -> k.kacGun());`, `class Sel extends Kusatma { Sel() { super(10); } @Override int gunlukHasar(int g) { return g; } }`),
    ipucu: ["kacGun üst sınıfta bir kez yazılır ve gunlukHasar(gun) çağırır. duvar final olduğu için kalanı ayrı değişkende tut.", "Ates: h 16 ile başlasın, gun - 1 kez ikiye böl."],
  },
  {
    id: "6y3", tur: "yan", sonra: "6a3", ad: "Düşes'in ressamı", ozet: "Şekil sınıflarıyla çizim", altin: 135,
    hikaye: ["Derste şekiller bir çizim yüzeyine çiziliyordu. Burada tuval harflerden oluşuyor, fikir aynı."],
    tekrar: ["Üst sınıf nasıl çizileceğini bilir, alt sınıf hangi noktaların dolu olduğunu.", "Köşegen üstündeki noktalarda satır ve sütun eşittir."],
    gorev: "Sekil'e String ciz() ekle: her satırda dolu nokta için boya, değilse nokta (.); satırlar \\n ile ayrılır, sonda \\n yok. Dikdortgen(char boya, int en, int boy): hepsi dolu. Cerceve(boya, en, boy): Dikdortgen'i genişletir, yalnızca kenarlar dolu. Ucgen(char boya, int boy): 0. satırda 1, son satırda boy kadar dolu, sola yaslı.",
    baslangic: P("Ressam", "", "System.out.println(\"Şekilleri burada çiz\");") + "\n" + SEKIL,
    cozum: P("Ressam", "", "System.out.println(new Cerceve('#', 6, 4).ciz());\nSystem.out.println(new Ucgen('*', 4).ciz());") + "\n" + SEKIL.replace(/\}\n$/, `
    String ciz() {
        String s = "";
        for (int i = 0; i < boy(); i++) {
            if (i > 0) {
                s += "\\n";
            }
            for (int j = 0; j < en(); j++) {
                s += dolu(i, j) ? boya : '.';
            }
        }
        return s;
    }
}
`) + "\nclass Dikdortgen extends Sekil {\n    private final int en;\n    private final int boy;\n\n    Dikdortgen(char boya, int en, int boy) {\n        super(boya);\n        this.en = en;\n        this.boy = boy;\n    }\n\n    @Override\n    int en() {\n        return en;\n    }\n\n    @Override\n    int boy() {\n        return boy;\n    }\n\n    @Override\n    boolean dolu(int satir, int sutun) {\n        return true;\n    }\n}\n\nclass Cerceve extends Dikdortgen {\n    Cerceve(char boya, int en, int boy) {\n        super(boya, en, boy);\n    }\n\n    @Override\n    boolean dolu(int satir, int sutun) {\n        return satir == 0 || sutun == 0 || satir == boy() - 1 || sutun == en() - 1;\n    }\n}\n\nclass Ucgen extends Sekil {\n    private final int boy;\n\n    Ucgen(char boya, int boy) {\n        super(boya);\n        this.boy = boy;\n    }\n\n    @Override\n    int en() {\n        return boy;\n    }\n\n    @Override\n    int boy() {\n        return boy;\n    }\n\n    @Override\n    boolean dolu(int satir, int sutun) {\n        return sutun <= satir;\n    }\n}\n",
    test: T(`esit("Dikdortgen 3x2", "ooo\\nooo", () -> new Dikdortgen('o', 3, 2).ciz()); esit("Cerceve 4x3", "####\\n#..#\\n####", () -> new Cerceve('#', 4, 3).ciz()); esit("Cerceve 1x1", "#", () -> new Cerceve('#', 1, 1).ciz()); esit("Ucgen 3", "*..\\n**.\\n***", () -> new Ucgen('*', 3).ciz()); dogru("Cerceve bir Dikdortgen'dir", () -> (Object) new Cerceve('#', 2, 2) instanceof Dikdortgen); Sekil t = new Dama(); esit("tanımadığın şekil", "x.\\n.x", () -> t.ciz());`, `class Dama extends Sekil { Dama() { super('x'); } int en() { return 2; } int boy() { return 2; } boolean dolu(int a, int b) { return (a + b) % 2 == 0; } }`),
    ipucu: ["ciz() yalnızca en(), boy(), dolu ve boya kullanır, hiçbir alt sınıfı bilmez.", "Üçgende dolu olma koşulu: sutun <= satir."],
  },
  {
    id: "6a4", tur: "ana", ad: "Sözleşmeye ek madde", ozet: "default, static ve interface extends",
    hikaye: ["Sözleşmeyi yüz casus imzaladı. Şimdi yeni bir madde eklersen yüzü birden bozulur. Neyse ki hazır gövdeli madde yazılabiliyor."],
    dersler: [
      D("default: hazır gövde", ["default metot interface içinde gövdesiyle durur. Uygulayan sınıf isterse ezer, istemezse hazırını kullanır.", "Gövde yalnızca sözleşmedeki öteki metotlara dayanabilir, çünkü interface'in nesne niteliği yoktur."], "interface Tasiyici {\n    int kapasite();\n\n    default int sefer(int yuk) {\n        return (yuk + kapasite() - 1) / kapasite();\n    }\n}", "default-Methode", "Hazır gövdeli metot"),
      D("this: kendini başkasına ver", ["this, metodu çalıştıran nesnenin kendisidir. Onu parametre olarak başka bir nesneye verebilirsin. default metotta bile çalışır.", "Böylece bir metot, kendisini içine alan yeni bir nesne kurup döndürebilir. Asıl nesne değişmez."], "interface Tasiyici {\n    int kapasite();\n\n    default Tasiyici yanina(Tasiyici t) {\n        return new Kervan(this, t);\n    }\n}\nclass Kervan implements Tasiyici {\n    private final Tasiyici a, b;\n    Kervan(Tasiyici a, Tasiyici b) { this.a = a; this.b = b; }\n    public int kapasite() { return a.kapasite() + b.kapasite(); }\n}", "this als Argument", "Nesnenin kendisi"),
      D("Yukarı yuvarlayan bölme", ["(a + b - 1) / b, a / b'yi yukarı yuvarlar. 80 kiloluk eşekle 81 kilo iki sefer ister."], "(80 + 79) / 80  ->  1\n(81 + 79) / 80  ->  2", "Aufrunden", "Yukarı yuvarlama"),
      D("Interface interface'i genişletir", ["Bir interface başkalarını extends ile genişletebilir, hem de birden fazlasını. Uygulayan sınıf hepsinin sözünü tutar.", "Interface'teki değişkenler otomatik olarak public static final, yani sabittir."], "interface Binek extends Tasiyici, Satilik {\n    int HIZ_SINIRI = 60;\n    int hiz();\n}", "Interface-Vererbung, Konstante", "Arayüz kalıtımı, sabit"),
    ],
    soru: S("default metodu uygulayan sınıf yazmazsa ne olur?", ["Derlenmez", "Interface'teki gövde kullanılır"], 1, "Zaten bunun için var."),
    gorev: "Kasa interface'i: int bakiye(), void koy(int n), boolean al(int n). default boolean aktar(Kasa hedef, int n): al başarılıysa hedefe koyar ve true. FaizliKasa Kasa'yı genişletsin: int FAIZ = 10, default void yilSonu(): bakiyenin yüzde FAIZ'ini koyar. Banka(int ilk) FaizliKasa'yı uygulasın; al, n bakiyeden büyük ya da n <= 0 ise false. koy'da n <= 0 yok sayılır.",
    baslangic: P("Hazine", "", "System.out.println(\"Kasa, FaizliKasa, Banka\");") + "\ninterface Kasa {\n    int bakiye();\n\n    void koy(int n);\n\n    boolean al(int n);\n}\n",
    cozum: P("Hazine", "", "Banka b = new Banka(100);\nb.yilSonu();\nSystem.out.println(b.bakiye());") + "\ninterface Kasa {\n    int bakiye();\n\n    void koy(int n);\n\n    boolean al(int n);\n\n    default boolean aktar(Kasa hedef, int n) {\n        if (al(n)) {\n            hedef.koy(n);\n            return true;\n        }\n        return false;\n    }\n}\n\ninterface FaizliKasa extends Kasa {\n    int FAIZ = 10;\n\n    default void yilSonu() {\n        koy(bakiye() * FAIZ / 100);\n    }\n}\n\nclass Banka implements FaizliKasa {\n    private int altin;\n\n    Banka(int ilk) {\n        altin = ilk;\n    }\n\n    @Override\n    public int bakiye() {\n        return altin;\n    }\n\n    @Override\n    public void koy(int n) {\n        if (n > 0) {\n            altin += n;\n        }\n    }\n\n    @Override\n    public boolean al(int n) {\n        if (n <= 0 || n > altin) {\n            return false;\n        }\n        altin -= n;\n        return true;\n    }\n}\n",
    test: T(`Banka b = new Banka(105), c = new Banka(0); dogru("Banka bir Kasa'dır", () -> (Object) b instanceof Kasa); esit("aktar", true, () -> b.aktar(c, 5)); esit("gönderen", 100, () -> b.bakiye()); esit("alan", 5, () -> c.bakiye()); esit("yetmeyen aktarma", false, () -> c.aktar(b, 6)); esit("hiçbir şey değişmedi", 100, () -> b.bakiye()); b.yilSonu(); esit("faiz", 110, () -> b.bakiye()); b.koy(-20); esit("eksi koyma", 110, () -> b.bakiye()); esit("eksi alma", false, () -> b.al(-5)); esit("tamamını alma", true, () -> b.al(110)); esit("FAIZ sabiti", 10, () -> FaizliKasa.FAIZ); Cuval q = new Cuval(); esit("başka bir kasa da aktarır", true, () -> q.aktar(c, 3)); esit("ona koyuldu", 8, () -> c.bakiye());`, `class Cuval implements Kasa { public int bakiye() { return 9; } public void koy(int n) { } public boolean al(int n) { return true; } }`),
    ipucu: ["aktar içinde if (al(n)) hem dener hem sonucu verir.", "default void yilSonu() { koy(bakiye() * FAIZ / 100); }"],
  },
  {
    id: "6y4", tur: "yan", sonra: "6a4", ad: "Sahte imza", ozet: "Casus sözleşmeyi bozmuş", altin: 135, casus: true,
    hikaye: ["Casus üç yerde kalem oynatmış. Nöbet listesi derlenmiyor, derlense de yanlış sayıyor."],
    tekrar: ["Interface metodunu uygulayan metot public olmalı.", "Soyut sınıftan nesne kurulmaz, tamamlanmış alt sınıftan kurulur."],
    gorev: "Üç hatayı düzelt. Çıktı 12 olmalı: 2 nöbetçi 3'er saat, 1 köpek 6 saat nöbet tutuyor. Interface'e ve dizideki eleman sayısına dokunma.",
    baslangic: `public class Nobet {\n    static int toplam(Nobetci[] d) {\n        int t = 0;\n        for (Nobetci n : d) {\n            t = n.saat();\n        }\n        return t;\n    }\n\n    public static void main(String[] args) {\n        Nobetci[] d = {new Insan(), new Insan(), new Canli()};\n        System.out.println(toplam(d));\n    }\n}\n\ninterface Nobetci {\n    int saat();\n}\n\nabstract class Canli implements Nobetci {\n}\n\nclass Insan extends Canli {\n    int saat() {\n        return 3;\n    }\n}\n\nclass Kopek extends Canli {\n    public int saat() {\n        return 6;\n    }\n}\n`,
    cozum: `public class Nobet {\n    static int toplam(Nobetci[] d) {\n        int t = 0;\n        for (Nobetci n : d) {\n            t += n.saat();\n        }\n        return t;\n    }\n\n    public static void main(String[] args) {\n        Nobetci[] d = {new Insan(), new Insan(), new Kopek()};\n        System.out.println(toplam(d));\n    }\n}\n\ninterface Nobetci {\n    int saat();\n}\n\nabstract class Canli implements Nobetci {\n}\n\nclass Insan extends Canli {\n    public int saat() {\n        return 3;\n    }\n}\n\nclass Kopek extends Canli {\n    public int saat() {\n        return 6;\n    }\n}\n`,
    kontrol: [cikti(() => "12"), kaynakta("Canli hâlâ abstract", /abstract\s+class\s+Canli/)],
    test: T(`esit("toplam", 15, () -> Nobet.toplam(new Nobetci[] {new Kopek(), new Insan(), new Kopek()})); esit("boş", 0, () -> Nobet.toplam(new Nobetci[0]));`),
    ipucu: ["Derleyicinin iki şikâyeti var: erişim ve new Canli(). Üçüncü hata döngüde.", "t = n.saat() her turda öncekini siler."],
  },
  {
    id: "6y5", tur: "yan", sonra: "6a4", ad: "Büyük savaş meclisi", ozet: "Stratejin bir sınıf olsun", altin: 150,
    hikaye: ["Meclis bu kez yalnız bir karar değil, bütün savaşı yönetecek bir plan istiyor. Planın altı meydan savaşında deneniyor."],
    tekrar: ["Meydan'ın kurallarını kodundaki yorumlardan oku. Beklemek asker getirir, saldırmak asker götürür.", "Tek hamlede bitirebiliyorsan bitir."],
    gorev: "BenimPlan sınıfı Plan'ı uygulasın. Altı savaşın hepsinde 12 tur içinde ZAFER kazanmalı. Asker sayın düşmana yetiyorsa bitir, yetmiyorsa en ucuz yolu bul. Meydan sınıfını değiştirme, istediğin planı main'de dene.",
    baslangic: P("Meclis", "", "System.out.println(Meydan.oyna(new BenimPlan(), 40, 45, 12));") + "\n" + PLAN + "\nclass BenimPlan implements Plan {\n    @Override\n    public int kacAsker(int tur, int asker, int dusman) {\n        return asker / 2;\n    }\n}\n" + MEYDAN,
    cozum: P("Meclis", "", "System.out.println(Meydan.oyna(new BenimPlan(), 40, 45, 12));") + "\n" + PLAN + "\nclass BenimPlan implements Plan {\n    @Override\n    public int kacAsker(int tur, int asker, int dusman) {\n        return asker >= dusman ? dusman : 0;\n    }\n}\n" + MEYDAN,
    test: T(`int[][] s = {{40, 45}, {100, 100}, {30, 50}, {90, 200}, {25, 24}, {60, 150}}; for (int[] x : s) { dogru(x[0] + " asker, " + x[1] + " düşman", () -> Meydan2.oyna(new BenimPlan(), x[0], x[1], 12).startsWith("ZAFER")); }`, MEYDAN.replace("class Meydan", "class Meydan2")),
    ipucu: ["Saldırmak kalan düşman yüzünden pahalı. 0 göndermek hiç asker kaybettirmez.", "asker >= dusman olana kadar 0 gönder, sonra dusman kadar gönder."],
  },
  {
    id: "6b", tur: "boss", ad: "Maskeli Düşes", ozet: "Bin Maske'yi fethet",
    hikaye: ["Bin maskem var, sen kaç tane tanıyorsun? Kapılarım büyülerle korunuyor ve büyüler iç içe geçiyor.", "Her büyüyü aynı sözleşmeyle konuştur, yoksa sonsuza dek maskelerin arasında kalırsın."],
    tekrar: ["1. Buyu sözleşmesi: int etki(int guc) ve hazır gövdeli bir metot.", "2. SureliBuyu yarım bir sınıf: kaç kullanımı kaldığını tutar, bitince etkisizdir.", "3. Tekrar bir büyüyü alıp n kez uygular, kendisi de büyüdür.", "4. Kapi bütün büyüleri sırayla uygular."],
    gorev: "interface Buyu: int etki(int guc); default Buyu sonra(Buyu b): önce bunu, sonra b'yi uygulayan yeni bir Buyu. abstract SureliBuyu(int hak): etki, hak varsa bir hak harcayıp abstract int guclu(int guc) sonucunu, yoksa guc'u döndürür; int kalan(). Ates(hak): güce 7 ekler. Buz(hak): gücü yarıya indirir. Tekrar(Buyu b, int n). Kapi(Buyu[] b): boolean acilir(int guc, int esik): büyülerden sırayla geçen güç eşikten az değilse true; null büyüler atlanır.",
    baslangic: P("Balo", "", "System.out.println(\"Burada dene\");") + "\ninterface Buyu {\n    \n}\n",
    cozum: P("Balo", "", "Buyu b = new Ates(2).sonra(new Buz(1));\nSystem.out.println(b.etki(3));") + "\ninterface Buyu {\n    int etki(int guc);\n\n    default Buyu sonra(Buyu b) {\n        return new Sirali(this, b);\n    }\n}\n\nclass Sirali implements Buyu {\n    private final Buyu a;\n    private final Buyu b;\n\n    Sirali(Buyu a, Buyu b) {\n        this.a = a;\n        this.b = b;\n    }\n\n    @Override\n    public int etki(int guc) {\n        return b.etki(a.etki(guc));\n    }\n}\n\nabstract class SureliBuyu implements Buyu {\n    private int hak;\n\n    SureliBuyu(int hak) {\n        this.hak = hak;\n    }\n\n    abstract int guclu(int guc);\n\n    int kalan() {\n        return hak;\n    }\n\n    @Override\n    public int etki(int guc) {\n        if (hak <= 0) {\n            return guc;\n        }\n        hak--;\n        return guclu(guc);\n    }\n}\n\nclass Ates extends SureliBuyu {\n    Ates(int hak) {\n        super(hak);\n    }\n\n    @Override\n    int guclu(int guc) {\n        return guc + 7;\n    }\n}\n\nclass Buz extends SureliBuyu {\n    Buz(int hak) {\n        super(hak);\n    }\n\n    @Override\n    int guclu(int guc) {\n        return guc / 2;\n    }\n}\n\nclass Tekrar implements Buyu {\n    private final Buyu b;\n    private final int n;\n\n    Tekrar(Buyu b, int n) {\n        this.b = b;\n        this.n = n;\n    }\n\n    @Override\n    public int etki(int guc) {\n        for (int i = 0; i < n; i++) {\n            guc = b.etki(guc);\n        }\n        return guc;\n    }\n}\n\nclass Kapi {\n    private final Buyu[] buyuler;\n\n    Kapi(Buyu[] b) {\n        buyuler = b;\n    }\n\n    boolean acilir(int guc, int esik) {\n        for (Buyu b : buyuler) {\n            if (b != null) {\n                guc = b.etki(guc);\n            }\n        }\n        return guc >= esik;\n    }\n}\n",
    kontrol: [kaynakta("SureliBuyu abstract", /abstract\s+class\s+SureliBuyu/), { ad: "Hak azaltma tek yerde", ok: (c) => { const p = temiz(c.src).split(/(?=\bclass\s+\w+)/), alt = p.filter((x) => /^class\s+\w+\s+extends\s+SureliBuyu/.test(x)); return alt.length >= 2 && !alt.some((x) => /--|-=/.test(x)); } }],
    test: T(`Ates a = new Ates(2); esit("Ates", 10, () -> a.etki(3)); esit("kalan", 1, () -> a.kalan()); a.etki(0); esit("hak bitince etkisiz", 3, () -> a.etki(3)); esit("kalan 0'da kalır", 0, () -> a.kalan()); esit("Buz", 4, () -> new Buz(1).etki(9)); esit("sonra: önce ateş, sonra buz", 5, () -> new Ates(1).sonra(new Buz(1)).etki(3)); esit("sonra: önce buz, sonra ateş", 8, () -> new Buz(1).sonra(new Ates(1)).etki(3)); esit("üçlü zincir", 14, () -> new Ates(1).sonra(new Buz(1)).sonra(new Iki()).etki(8)); esit("Tekrar 3, hak 2", 14, () -> new Tekrar(new Ates(2), 3).etki(0)); esit("Tekrar 0", 5, () -> new Tekrar(new Ates(2), 0).etki(5)); esit("Kapi tam eşik", true, () -> new Kapi(new Buyu[] {new Ates(1), null, new Buz(1)}).acilir(3, 5)); esit("Kapi eşik altı", false, () -> new Kapi(new Buyu[] {new Ates(1), new Buz(1)}).acilir(3, 6)); esit("tanımadığın büyü", 40, () -> new Tekrar(new Iki(), 3).etki(5));`, `class Iki implements Buyu { public int etki(int g) { return g * 2; } }`),
    ipucu: ["sonra() bir nesne döndürmeli. İki Buyu tutan küçük bir sınıf yaz, 6a2'deki Zincir gibi. default gövdede this kullanabilirsin.", "SureliBuyu.etki: if (hak <= 0) return guc; hak--; return guclu(guc);"],
  },
], [
  ["6a1", "Bir interface'ten new ile nesne kurulabilir mi?", ["Evet", "Hayır"], 1, "Gövdesiz metotları vardır, önce bir sınıf uygulamalı."],
  ["6a2", "Parametre tipi interface olunca kazanç nedir?", ["Kod hızlanır", "Metot yeni sınıflarla da değişmeden çalışır"], 1, "Metot yalnızca sözleşmeyi bilir."],
  ["6a3", "Abstract sınıfın constructor'ı olabilir mi?", ["Evet, alt sınıf super ile çağırır", "Hayır"], 0, "Nitelikleri kurmak için gerekir."],
  ["6a4", "Interface'te int X = 5; ne demektir?", ["Her nesnenin X'i var", "public static final bir sabit"], 1, "Interface nesne niteliği taşıyamaz."],
]);
}
