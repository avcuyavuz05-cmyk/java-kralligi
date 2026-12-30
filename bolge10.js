// 10. bölge: Kalıp Şehri. FOP sunumu 06: wrapper, generics, wildcard, Comparator.
"use strict";
hazirla(9, { enazYan: 3, portre: "tipa", yurt: "Kalıp Şehri'nin fethi", zafer: "Dökümcü Tipa'nın kalıpları senin atölyende. Artık bir kez yazıyor, her türle kullanıyorsun." });
ekle(9, [
  {
    id: "10a1", tur: "ana", ad: "Kutulanmış sayılar", ozet: "Wrapper sınıfları ve autoboxing",
    hikaye: ["Kalıp Şehri'nde her şey kalıba dökülür. Kalıplar yalnızca nesne kabul eder, çıplak sayıların önce kutuya girmesi gerek."],
    dersler: [
      D("int ve Integer", ["Her ilkel tipin bir nesne karşılığı vardır: int için Integer, double için Double, char için Character, boolean için Boolean.", "Java gerektiğinde kendiliğinden kutular ve kutudan çıkarır."], "Integer a = 5;      // boxing\nint b = a + 1;      // unboxing\nInteger yok = null; // olabilir\n// int c = yok;     NullPointerException", "Wrapper-Klasse, Boxing", "Sarmalayıcı sınıf"),
      D("Integer'ları == ile karşılaştırma", ["== iki kutunun aynı kutu olup olmadığına bakar. -128 ile 127 arası kutular paylaşılır, bu yüzden küçük sayılarda hata gizlenir.", "Her zaman equals kullan."], "Integer a = 1000;\nInteger b = 1000;\nboolean x = a == b;        // güvenilmez\nboolean y = a.equals(b);   // true", "equals statt ==", "== yerine equals"),
    ],
    soru: S("Integer x = null; int y = x; ne yapar?", ["y 0 olur", "NullPointerException fırlar", "Derlenmez"], 1, "Boş kutudan sayı çıkmaz."),
    gorev: "static int ayniSayi(Integer[] a, Integer[] b): aynı sırada eşit değer taşıyan yer sayısı; iki null da eşittir, fazla elemanlar sayılmaz. static Integer enKucuk(Integer[] d): null'ları atlayarak en küçük, hiç sayı yoksa null. static double ortalama(Integer[] d): null'lar hariç ortalama, sayı yoksa 0.",
    baslangic: P("Kutu", "// metotlar\n", "System.out.println(\"Burada dene\");"),
    cozum: P("Kutu", "static int ayniSayi(Integer[] a, Integer[] b) {\n    int n = 0;\n    for (int i = 0; i < a.length && i < b.length; i++) {\n        if (a[i] == null ? b[i] == null : a[i].equals(b[i])) {\n            n++;\n        }\n    }\n    return n;\n}\n\nstatic Integer enKucuk(Integer[] d) {\n    Integer e = null;\n    for (Integer x : d) {\n        if (x != null && (e == null || x < e)) {\n            e = x;\n        }\n    }\n    return e;\n}\n\nstatic double ortalama(Integer[] d) {\n    long t = 0;\n    int n = 0;\n    for (Integer x : d) {\n        if (x != null) {\n            t += x;\n            n++;\n        }\n    }\n    return n == 0 ? 0 : (double) t / n;\n}", "System.out.println(enKucuk(new Integer[] {3, null, 1}));"),
    test: T(`Integer[] a = {5, 1000, null, 7}, b = {5, 1000, null, 8, 9}; esit("ayniSayi, büyük sayılar da", 3, () -> Kutu.ayniSayi(a, b)); esit("null ile sayı eşit değil", 0, () -> Kutu.ayniSayi(new Integer[] {null, 0}, new Integer[] {0, null})); esit("enKucuk", -4, () -> Kutu.enKucuk(new Integer[] {null, 3, -4, null})); esit("0 da bir sayıdır", 0, () -> Kutu.enKucuk(new Integer[] {0, 5})); esit("hiç sayı yok", null, () -> Kutu.enKucuk(new Integer[] {null})); esit("ortalama", 2.5, () -> Kutu.ortalama(new Integer[] {2, null, 3})); esit("ortalama boş", 0.0, () -> Kutu.ortalama(new Integer[] {null}));`),
    ipucu: ["enKucuk için başlangıç değeri null olsun: e == null ise ilk sayıyı al.", "a[i] == null ? b[i] == null : a[i].equals(b[i])"],
  },
  {
    id: "10a2", tur: "ana", ad: "Boş kalıp", ozet: "Kendi generic sınıfın",
    hikaye: ["Dökümcü Tipa'nın kalıbında ad yazmaz, yalnızca bir T harfi vardır. Ne dökersen o olur."],
    dersler: [
      D("Tip parametresi", ["class Kutu<T> derken T, sonradan seçilecek bir tipin yer tutucusudur. Kullanan kişi seçer: Kutu<String>.", "Object kullansaydın her seferinde cast gerekir, hata da ancak çalışırken çıkardı."], "class Kutu<T> {\n    private T icerik;\n    void koy(T x) { icerik = x; }\n    T al() { return icerik; }\n}\n\nKutu<String> k = new Kutu<>();\nk.koy(\"harita\");\nString s = k.al();   // cast yok\n// k.koy(5);         derlenmez", "Generische Klasse, Typparameter", "Jenerik sınıf"),
      D("Birden çok harf, ilkel yok", ["Birden fazla parametre virgülle ayrılır. Tip yerine int yazılamaz, Integer yazılır.", "Sağ taraftaki boş <> tipi soldan alır."], "record Cift<A, B>(A ilk, B ikinci) { }\n\nCift<String, Integer> c = new Cift<>(\"ada\", 5);\nint n = c.ikinci();", "Diamond-Operator", "Boş açılı parantez"),
      D("T dizisi kurulamaz", ["new T[10] derlenmez, çünkü çalışma anında T bilinmez. Object dizisi kurup okurken (T) yazarsın. Derleyici uyarır ama dizi dışarı çıkmadıkça güvenlidir."], "private Object[] d = new Object[10];\n\n@SuppressWarnings(\"unchecked\")\nT al(int i) {\n    return (T) d[i];\n}", "Type Erasure", "Tip silinmesi"),
    ],
    soru: S("Kutu<int> yazılabilir mi?", ["Evet", "Hayır, Kutu<Integer> yazılır"], 1, "Tip parametresi yalnızca nesne tipi olabilir."),
    gorev: "class Yigin<T> yaz (son giren ilk çıkar): void koy(T x), T cek() (boşsa IllegalStateException), T bak() (üsttekini çıkarmadan verir, boşsa null), int boy(). İçeride dizi kullan, başta 4 yer olsun, dolunca iki katına çıksın. ArrayList kullanma. void bosaltIcine(Yigin<T> b): hepsini sırayla çekip b'ye koyar.",
    baslangic: P("Kalip", "", "System.out.println(\"Yigin<T> sınıfını yaz\");") + "\n",
    cozum: P("Kalip", "", "Yigin<String> y = new Yigin<>();\ny.koy(\"a\");\nSystem.out.println(y.cek());") + "\nclass Yigin<T> {\n    private Object[] d = new Object[4];\n    private int n = 0;\n\n    void koy(T x) {\n        if (n == d.length) {\n            Object[] y = new Object[2 * n];\n            for (int i = 0; i < n; i++) {\n                y[i] = d[i];\n            }\n            d = y;\n        }\n        d[n++] = x;\n    }\n\n    @SuppressWarnings(\"unchecked\")\n    T bak() {\n        return n == 0 ? null : (T) d[n - 1];\n    }\n\n    T cek() {\n        if (n == 0) {\n            throw new IllegalStateException(\"boş\");\n        }\n        T x = bak();\n        d[--n] = null;\n        return x;\n    }\n\n    int boy() {\n        return n;\n    }\n\n    void bosaltIcine(Yigin<T> b) {\n        while (n > 0) {\n            b.koy(cek());\n        }\n    }\n}\n",
    kontrol: [kaynakta("Yigin generic", /class\s+Yigin\s*<\s*[A-Z]\w*\s*>/), kaynaktaYok("Hazır koleksiyon yok", /\b(ArrayList|List|Deque|Stack|ArrayDeque)\b/)],
    test: T(`Yigin<String> y = new Yigin<>(); esit("boş bak", null, () -> y.bak()); firlat("boş cek", IllegalStateException.class, null, () -> y.cek()); y.koy("a"); y.koy("b"); esit("bak", "b", () -> y.bak()); esit("bak çıkarmaz", 2, () -> y.boy()); String s = y.cek(); esit("cek", "b", () -> s); esit("kalan", "a", () -> y.cek()); Yigin<Integer> z = new Yigin<>(); for (int i = 0; i < 100; i++) z.koy(i); esit("100 eleman", 100, () -> z.boy()); esit("en üstteki", 99, () -> z.cek()); Yigin<Integer> w = new Yigin<>(); z.bosaltIcine(w); esit("boşaldı", 0, () -> z.boy()); esit("ters döndü", 0, () -> { int x = w.cek(); return x; }); esit("öteki dolu", 98, () -> w.boy());`),
    ipucu: ["Koymadan önce n == d.length ise iki kat büyük diziye kopyala.", "cek: T x = bak(); d[--n] = null; return x;"],
  },
  {
    id: "10y1", tur: "yan", sonra: "10a2", ad: "Ham kalıp", ozet: "Casus cast'leri saklamış", altin: 200, casus: true,
    hikaye: ["Casus bütün kalıpları \"ham\" bırakmış. Kod derleniyor ama kasa açılınca içinden yanlış şey çıkıyor."],
    tekrar: ["Tip parametresini yazmazsan (raw type) derleyici denetimi bırakır.", "Doğru tipi yazınca hata derlenirken görünür."],
    gorev: "Sandik'ı generic yap, Object ve cast kullanma. main'de iki sandık olsun: altin (Integer) ve isim (String). Çıktı 12 Ada olmalı; casusun yanlış sandığa koyduğu değer yerine gitsin.",
    baslangic: P("Depo", "", "Sandik altin = new Sandik();\nSandik isim = new Sandik();\naltin.koy(\"Ada\");\nisim.koy(12);\nInteger n = (Integer) altin.al();\nString s = (String) isim.al();\nSystem.out.println(n + \" \" + s);") + "\nclass Sandik {\n    private Object x;\n\n    void koy(Object x) {\n        this.x = x;\n    }\n\n    Object al() {\n        return x;\n    }\n}\n",
    cozum: P("Depo", "", "Sandik<Integer> altin = new Sandik<>();\nSandik<String> isim = new Sandik<>();\naltin.koy(12);\nisim.koy(\"Ada\");\nInteger n = altin.al();\nString s = isim.al();\nSystem.out.println(n + \" \" + s);") + "\nclass Sandik<T> {\n    private T x;\n\n    void koy(T x) {\n        this.x = x;\n    }\n\n    T al() {\n        return x;\n    }\n}\n",
    kontrol: [cikti(() => "12 Ada"), kaynaktaYok("Object ve cast kalmadı", /\bObject\b|\((Integer|String)\)/), { ad: "İki sandığın da tipi yazılı", ok: (c) => /Sandik\s*<\s*Integer\s*>/.test(temiz(c.src)) && /Sandik\s*<\s*String\s*>/.test(temiz(c.src)) }],
    ipucu: ["Önce sınıfa <T> ekle, Object yerine T yaz.", "Sandik<Integer> altin = new Sandik<>(); Şimdi derleyici yanlış koymayı gösterir."],
  },
  {
    id: "10a3", tur: "ana", ad: "Kalıbın şartı", ozet: "Generic metot, extends ve Comparable",
    hikaye: ["Her kalıp her madeni kabul etmez. Dökümcü Tipa, kapıya bir şart yazdırıyor: yalnızca karşılaştırılabilenler girsin."],
    dersler: [
      D("Generic metot", ["Tip parametresi metoda da konabilir, dönüş tipinden önce yazılır. Çağırırken Java tipi kendisi bulur."], "static <T> T sonuncu(T[] d) {\n    return d[d.length - 1];\n}\n\nString s = sonuncu(new String[] {\"a\", \"b\"});", "Generische Methode", "Jenerik metot"),
      D("Şart koymak", ["<T extends Asker> yazarsan T yalnızca Asker ya da alt sınıfı olabilir, sen de Asker'in metotlarını kullanabilirsin.", "Burada extends interface için de yazılır. Birden çok şart & ile eklenir."], "static <T extends Asker> int toplamGuc(T[] d) {\n    int t = 0;\n    for (T x : d) {\n        t += x.guc();\n    }\n    return t;\n}", "Beschränkter Typparameter", "Sınırlı tip parametresi"),
      D("Comparable: doğal sıra", ["compareTo eksi verirse this önce, 0 ise eşit, artı ise sonra gelir. String ve Integer bunu hazır sunar.", "Kendi sınıfın Comparable<Sinif> uygularsa sıralanabilir olur. Çıkarma yerine Integer.compare taşmaya karşı güvenlidir."], "class Asker implements Comparable<Asker> {\n    int guc;\n    @Override\n    public int compareTo(Asker o) {\n        return Integer.compare(guc, o.guc);\n    }\n}", "Comparable, compareTo", "Karşılaştırılabilir"),
    ],
    soru: S("<T extends Comparable<T>> içinde a > b yazabilir miyim?", ["Evet", "Hayır, a.compareTo(b) > 0 yazılır"], 1, "> yalnızca sayılarda çalışır."),
    gorev: "static <T extends Comparable<T>> T enBuyuk(T[] d): boş dizide null, eşitlikte ilk. static <T extends Comparable<T>> boolean siraliMi(T[] d): azalmıyorsa true. static <T> void takas(T[] d, int i, int j). static <T extends Comparable<T>> void sirala(T[] d): diziyi yerinde küçükten büyüğe sıralar, Arrays.sort olmadan. Kale(String ad, int kat) Comparable<Kale> olsun: önce kat, eşitse ada göre; toString adı verir.",
    baslangic: P("Sart", "// metotlar\n", "System.out.println(\"Burada dene\");") + "\n",
    cozum: P("Sart", "static <T extends Comparable<T>> T enBuyuk(T[] d) {\n    T e = null;\n    for (T x : d) {\n        if (e == null || x.compareTo(e) > 0) {\n            e = x;\n        }\n    }\n    return e;\n}\n\nstatic <T extends Comparable<T>> boolean siraliMi(T[] d) {\n    for (int i = 1; i < d.length; i++) {\n        if (d[i - 1].compareTo(d[i]) > 0) {\n            return false;\n        }\n    }\n    return true;\n}\n\nstatic <T> void takas(T[] d, int i, int j) {\n    T t = d[i];\n    d[i] = d[j];\n    d[j] = t;\n}\n\nstatic <T extends Comparable<T>> void sirala(T[] d) {\n    for (int i = 0; i < d.length; i++) {\n        int k = i;\n        for (int j = i + 1; j < d.length; j++) {\n            if (d[j].compareTo(d[k]) < 0) {\n                k = j;\n            }\n        }\n        takas(d, i, k);\n    }\n}", "Integer[] d = {3, 1, 2};\nsirala(d);\nSystem.out.println(d[0]);") + "\nclass Kale implements Comparable<Kale> {\n    private final String ad;\n    private final int kat;\n\n    Kale(String ad, int kat) {\n        this.ad = ad;\n        this.kat = kat;\n    }\n\n    @Override\n    public int compareTo(Kale o) {\n        int c = Integer.compare(kat, o.kat);\n        return c != 0 ? c : ad.compareTo(o.ad);\n    }\n\n    @Override\n    public String toString() {\n        return ad;\n    }\n}\n",
    kontrol: [kaynaktaYok("Hazır sıralama yok", /\b(Arrays|Collections|List)\b/)],
    test: T(`esit("enBuyuk String", "kum", () -> Sart.enBuyuk(new String[] {"dağ", "kum", "ada"})); esit("enBuyuk boş", null, () -> Sart.enBuyuk(new Integer[0])); esit("sıralı", true, () -> Sart.siraliMi(new Integer[] {1, 1, 2})); esit("sırasız", false, () -> Sart.siraliMi(new Integer[] {1, 3, 2})); esit("tek", true, () -> Sart.siraliMi(new String[] {"a"})); Integer[] d = {5, -1, 1000, 3, 5}; Sart.sirala(d); esit("sirala", new Integer[] {-1, 3, 5, 5, 1000}, () -> d); Kale[] k = {new Kale("Ova", 3), new Kale("Dağ", 1), new Kale("Ada", 3)}; Sart.sirala(k); esit("kaleler", "[Dağ, Ada, Ova]", () -> Arrays.toString(k)); esit("en büyük kale", "Ova", () -> Sart.enBuyuk(k).toString()); Boolean[] t = {true, false}; Sart.takas(t, 0, 1); esit("takas her türle", new Boolean[] {false, true}, () -> t); Integer a = 1000, b = 1000; esit("eşitlikte ilk", true, () -> Sart.enBuyuk(new Integer[] {a, b}) == a); esit("taşma tuzağı", true, () -> new Kale("x", Integer.MIN_VALUE).compareTo(new Kale("y", 1)) < 0);`),
    ipucu: ["Bütün karşılaştırmalar compareTo'nun işaretiyle yapılır. sirala için en küçüğü bulup başa takas et.", "compareTo: int c = Integer.compare(kat, o.kat); return c != 0 ? c : ad.compareTo(o.ad);"],
    cirak: S("compareTo'da neden kat - o.kat yazmıyoruz?", ["Çok büyük ve eksi sayılarda taşar, işaret ters döner", "Derlenmez"], 0, "2. bölgedeki taşma burada da karşımıza çıkıyor."),
  },
  {
    id: "10y2", tur: "yan", sonra: "10a3", ad: "Hangisi derlenir?", ozet: "Generic tipler ve kalıtım", altin: 200, tip: "oku",
    hikaye: ["Dökümcü Tipa dört kalıbı masaya dizdi. Çalışan kodun çıktısını söyleyen çırak olur."],
    tekrar: ["Aynı metot farklı T'lerle çağrılabilir, T her çağrıda yeniden bulunur.", "Integer'da compareTo -1, 0 ya da 1 verir."],
    gorev: "Ekrana ne yazar?",
    kod: `static <T> String iki(T a, T b) {
    return a.equals(b) ? "E" : "F";
}
static <T extends Comparable<T>> T sec(T a, T b) {
    return a.compareTo(b) >= 0 ? a : b;
}

Integer x = 500, y = 500;
System.out.println(iki(x, y) + iki("a", 'a') + sec(3, 7) + sec("on", "iki") + Integer.valueOf(2).compareTo(9));`, tahmin: "EF7on-1",
    dene: { uye: `static <T> String iki(T a, T b) { return a.equals(b) ? "E" : "F"; } static <T extends Comparable<T>> T sec(T a, T b) { return a.compareTo(b) >= 0 ? a : b; }`, ana: `Integer x = 500, y = 500; System.out.println(iki(x, y) + iki("a", 'a') + sec(3, 7) + sec("on", "iki") + Integer.valueOf(2).compareTo(9));` },
    ipucu: ["\"a\" bir String, 'a' bir Character. equals farklı türlerde false.", "\"on\" alfabede \"iki\"den sonra gelir."],
  },
  {
    id: "10a4", tur: "ana", ad: "Soru işaretli sandık", ozet: "Wildcard: ? extends, ? super",
    hikaye: ["Elma sepeti meyve sepeti sayılmaz mı? Dökümcü Tipa gülüyor: Sayılsaydı biri içine armut koyardı."],
    dersler: [
      D("Kutu<Aslan> bir Kutu<Hayvan> değildir", ["Aslan bir Hayvan'dır ama sepetleri arasında böyle bir ilişki yoktur. Olsaydı aslan sepetine kedi konabilirdi."], "Kutu<Integer> i = new Kutu<>();\n// Kutu<Number> n = i;   derlenmez\nKutu<? extends Number> o = i;   // olur\nNumber x = o.al();              // okunur\n// o.koy(5);                    yazılamaz", "Invarianz", "Değişmezlik"),
      D("? extends: yalnızca oku", ["? extends Number, Number'ın bilinmeyen bir alt türüdür. Çıkan şey en az Number'dır, ama ne konabileceği bilinmez."], "static double topla(Kutu<? extends Number>[] d) {\n    double t = 0;\n    for (Kutu<? extends Number> k : d) {\n        t += k.al().doubleValue();\n    }\n    return t;\n}", "Upper Bound, Kovarianz", "Üst sınır"),
      D("? super: yalnızca yaz", ["? super Integer, Integer'ın bilinmeyen bir üst türüdür. İçine Integer konabilir, ama çıkan yalnızca Object olarak bilinir.", "Kural: veren extends, alan super (Producer Extends, Consumer Super)."], "static void doldur(Kutu<? super Integer> k) {\n    k.koy(5);\n}\ndoldur(new Kutu<Number>());\ndoldur(new Kutu<Object>());", "Lower Bound, PECS", "Alt sınır"),
    ],
    soru: S("Bir kutudan yalnızca değer okuyorsam hangisi?", ["? extends T", "? super T"], 0, "Veren taraf extends."),
    gorev: "Kutu<T> verildi. static double toplam(Kutu<? ...> a, Kutu<? ...> b): içindeki sayıların toplamı, Integer ve Double kutuları birlikte çalışmalı, boş kutu 0. static <T> void aktar(kaynak, hedef): kaynaktakini hedefe koyar, kaynağı boşaltır; Kutu<Integer>'dan Kutu<Number>'a çalışmalı; kaynak boşsa hedef değişmez. static <T extends Comparable<? super T>> boolean buyukMu(kaynak a, kaynak b): a'nın içindeki daha büyükse true, biri boşsa false.",
    baslangic: P("Sepet", "// metotlar\n", "System.out.println(\"Burada dene\");") + "\nclass Kutu<T> {\n    private T x;\n\n    Kutu(T x) {\n        this.x = x;\n    }\n\n    void koy(T x) {\n        this.x = x;\n    }\n\n    T al() {\n        return x;\n    }\n}\n",
    cozum: P("Sepet", "static double deger(Kutu<? extends Number> k) {\n    Number n = k.al();\n    return n == null ? 0 : n.doubleValue();\n}\n\nstatic double toplam(Kutu<? extends Number> a, Kutu<? extends Number> b) {\n    return deger(a) + deger(b);\n}\n\nstatic <T> void aktar(Kutu<? extends T> kaynak, Kutu<? super T> hedef) {\n    T x = kaynak.al();\n    if (x != null) {\n        hedef.koy(x);\n        kaynak.koy(null);\n    }\n}\n\nstatic <T extends Comparable<? super T>> boolean buyukMu(Kutu<? extends T> a, Kutu<? extends T> b) {\n    T x = a.al();\n    T y = b.al();\n    return x != null && y != null && x.compareTo(y) > 0;\n}", "System.out.println(toplam(new Kutu<>(3), new Kutu<>(0.5)));") + "\nclass Kutu<T> {\n    private T x;\n\n    Kutu(T x) {\n        this.x = x;\n    }\n\n    void koy(T x) {\n        this.x = x;\n    }\n\n    T al() {\n        return x;\n    }\n}\n",
    test: T(`Kutu<Integer> i = new Kutu<>(3); Kutu<Double> d = new Kutu<>(0.5); Kutu<Number> n = new Kutu<>(9); esit("toplam", 3.5, () -> Sepet.toplam(i, d)); esit("boş kutu", 3.0, () -> Sepet.toplam(i, new Kutu<Double>(null))); esit("buyukMu", true, () -> Sepet.buyukMu(i, new Kutu<Integer>(2))); esit("eşitse büyük değil", false, () -> Sepet.buyukMu(i, new Kutu<Integer>(3))); Sepet.aktar(i, n); esit("Integer, Number kutusunda", 3, () -> n.al()); esit("kaynak boş", null, () -> i.al()); Sepet.aktar(i, n); esit("boş kaynak hedefi silmez", 3, () -> n.al()); Kutu<Object> o = new Kutu<>("x"); Sepet.aktar(d, o); esit("Double, Object kutusunda", 0.5, () -> o.al()); esit("boşla karşılaştırma", false, () -> Sepet.buyukMu(d, new Kutu<Double>(1.0))); esit("Boşla karşılaştırma, ikinci", false, () -> Sepet.buyukMu(new Kutu<String>("a"), new Kutu<String>(null)));`),
    ipucu: ["Kaynak değer verir: ? extends. Hedef değer alır: ? super.", "static <T> void aktar(Kutu<? extends T> kaynak, Kutu<? super T> hedef). null her kutuya konabilir."],
  },
  {
    id: "10y3", tur: "yan", sonra: "10a4", ad: "Kalıpta çatlak", ozet: "Eski kodu generic yap", altin: 205,
    hikaye: ["Arşivden iki ikiz metot çıktı. Biri sayıları, öteki yazıları eliyor, gerisi harfi harfine aynı."],
    tekrar: ["Yalnızca tipi farklı iki metot, tek generic metottur.", "Kararı Predicate<? super T> olarak al ki daha genel bir koşul da verilebilsin.", "Aynı paketteki Consumer<T> değer alır, sonuç vermez: accept(x). Function<T, R> ise T'yi R'ye çevirir: apply(x)."],
    gorev: "import java.util.function.Predicate hazır. sayiBul ve yaziBul yerine tek static <T> int ilk(T[] d, Predicate<? super T> p) yaz: koşula uyan ilk sıra, yoksa -1. static <T> int kac(T[] d, Predicate<? super T> p): uyan sayısı. Eski iki metot kalmasın, main aynı çıktıyı versin.",
    baslangic: "import java.util.function.Predicate;\n\n" + P("Eski", "static int sayiBul(Integer[] d, int esik) {\n    for (int i = 0; i < d.length; i++) {\n        if (d[i] > esik) {\n            return i;\n        }\n    }\n    return -1;\n}\n\nstatic int yaziBul(String[] d, String bas) {\n    for (int i = 0; i < d.length; i++) {\n        if (d[i].startsWith(bas)) {\n            return i;\n        }\n    }\n    return -1;\n}", "System.out.println(sayiBul(new Integer[] {3, 12, 40}, 10));\nSystem.out.println(yaziBul(new String[] {\"ada\", \"ova\"}, \"k\"));"),
    cozum: "import java.util.function.Predicate;\n\n" + P("Eski", "static <T> int ilk(T[] d, Predicate<? super T> p) {\n    for (int i = 0; i < d.length; i++) {\n        if (p.test(d[i])) {\n            return i;\n        }\n    }\n    return -1;\n}\n\nstatic <T> int kac(T[] d, Predicate<? super T> p) {\n    int n = 0;\n    for (T x : d) {\n        if (p.test(x)) {\n            n++;\n        }\n    }\n    return n;\n}", "System.out.println(ilk(new Integer[] {3, 12, 40}, x -> x > 10));\nSystem.out.println(ilk(new String[] {\"ada\", \"ova\"}, s -> s.startsWith(\"k\")));"),
    kontrol: [cikti(() => "1\n-1", "Çıktı aynı kaldı"), kaynaktaYok("Eski metotlar silindi", /sayiBul|yaziBul/)],
    test: T(`Predicate<Object> bos = o -> o == null; esit("ilk, genel koşul", 1, () -> Eski.ilk(new String[] {"a", null}, bos)); esit("kac", 2, () -> Eski.kac(new Integer[] {1, 2, 3}, x -> x != 2)); esit("ilk sıra 0", 0, () -> Eski.ilk(new Integer[] {7}, x -> true)); esit("boş", 0, () -> Eski.kac(new Integer[0], x -> true));`),
    ipucu: ["Metodun başına static <T> int yaz, koşul için p.test(d[i]) çağır.", "main: ilk(new Integer[] {3, 12, 40}, x -> x > 10)"],
  },
  {
    id: "10a5", tur: "ana", ad: "Kim önce geçer?", ozet: "Comparator",
    hikaye: ["Kapıda kuyruk var. Dökümcü Tipa boya göre, tüccar altına göre, muhafız kıdeme göre dizmek istiyor. Doğal sıra tek, istekler çok."],
    dersler: [
      D("Sırayı dışarıdan ver", ["Comparator<T> iki nesneyi karşılaştıran ayrı bir nesnedir. Tek soyut metodu compare(a, b) olduğu için lambda ile yazılır."], "Comparator<Asker> guceGore =\n    (a, b) -> Integer.compare(a.guc(), b.guc());\nint c = guceGore.compare(x, y);", "Comparator", "Karşılaştırıcı"),
      D("Hazır kurucular", ["comparing hangi değere bakılacağını alır. reversed ters çevirir, thenComparing eşitliği bozar.", "Asker::ad, a -> a.ad() demenin kısa yoludur."], "Comparator<Asker> c =\n    Comparator.comparing(Asker::guc)\n        .reversed()\n        .thenComparing(Asker::ad);", "comparing, thenComparing", "Sıra zinciri"),
    ],
    soru: S("compare(a, b) artı döndürürse?", ["a sonra gelir", "a önce gelir"], 0, "Artı, a'nın büyük olduğunu söyler."),
    gorev: "record Yolcu(String ad, int altin, int kidem) verildi. static <T> void sirala(T[] d, Comparator<? super T> c): yerinde ve KARARLI (eşitler eski sırasında kalır) sıralar, hazır sort olmadan. static Comparator<Yolcu> zenginler(): altını çok olan önce, eşitse ada göre. static <T> Comparator<T> ters(Comparator<T> c): reversed kullanmadan. static <T> T birinci(T[] d, Comparator<? super T> c): sırada en öndeki, eşitlikte ilk, boşta null; diziyi değiştirmez.",
    baslangic: "import java.util.Comparator;\n\n" + P("Kuyruk", "// metotlar\n", "System.out.println(\"Burada dene\");") + "\nrecord Yolcu(String ad, int altin, int kidem) {\n}\n",
    cozum: "import java.util.Comparator;\n\n" + P("Kuyruk", "static <T> void sirala(T[] d, Comparator<? super T> c) {\n    for (int i = 1; i < d.length; i++) {\n        T x = d[i];\n        int j = i;\n        while (j > 0 && c.compare(d[j - 1], x) > 0) {\n            d[j] = d[j - 1];\n            j--;\n        }\n        d[j] = x;\n    }\n}\n\nstatic Comparator<Yolcu> zenginler() {\n    return Comparator.comparing(Yolcu::altin).reversed().thenComparing(Yolcu::ad);\n}\n\nstatic <T> Comparator<T> ters(Comparator<T> c) {\n    return (a, b) -> c.compare(b, a);\n}\n\nstatic <T> T birinci(T[] d, Comparator<? super T> c) {\n    T e = null;\n    for (int i = 0; i < d.length; i++) {\n        if (i == 0 || c.compare(d[i], e) < 0) {\n            e = d[i];\n        }\n    }\n    return e;\n}", "Yolcu[] y = {new Yolcu(\"Ada\", 5, 1), new Yolcu(\"Bora\", 9, 2)};\nsirala(y, zenginler());\nSystem.out.println(y[0].ad());") + "\nrecord Yolcu(String ad, int altin, int kidem) {\n}\n",
    kontrol: [kaynaktaYok("Hazır sort yok", /\bsort\b|\bsorted\b|\bArrays\b/)],
    test: T(`Yolcu a = new Yolcu("Ada", 5, 3), b = new Yolcu("Bora", 9, 1), c = new Yolcu("Cem", 5, 1), z = new Yolcu("Zeki", 9, 2); Yolcu[] d = {z, a, c, b}; Kuyruk.sirala(d, Kuyruk.zenginler()); esit("zenginler", new Yolcu[] {b, z, a, c}, () -> d); Yolcu[] e = {z, a, c, b}; Kuyruk.sirala(e, Comparator.comparing(Yolcu::altin)); esit("kararlı", new Yolcu[] {a, c, z, b}, () -> e); Yolcu[] f = {a, c, b, z}; Kuyruk.sirala(f, Kuyruk.ters(Comparator.comparing(Yolcu::altin))); esit("ters de kararlı", new Yolcu[] {b, z, a, c}, () -> f); Yolcu y1 = new Yolcu("B1", 9, 1), y2 = new Yolcu("B2", 9, 2), y3 = new Yolcu("Kis", 5, 3); Yolcu[] kr = {y1, y2, y3}; Kuyruk.sirala(kr, Comparator.comparing(Yolcu::altin)); esit("eşitlerin sırası korunur", new Yolcu[] {y3, y1, y2}, () -> kr); Yolcu[] g = {a, c, b}; esit("birinci", b, () -> Kuyruk.birinci(g, Kuyruk.zenginler())); esit("eşitlikte ilk", c, () -> Kuyruk.birinci(new Yolcu[] {c, b}, Comparator.comparing(Yolcu::kidem))); esit("dizi aynı", new Yolcu[] {a, c, b}, () -> g); esit("boş", null, () -> Kuyruk.birinci(new Yolcu[0], Kuyruk.zenginler())); Comparator<Object> metin = Comparator.comparing(Object::toString); Integer[] s = {10, 9, 2}; Kuyruk.sirala(s, metin); esit("daha genel Comparator", new Integer[] {10, 2, 9}, () -> s);`),
    ipucu: ["Kararlı sıralama için araya yerleştirme: her elemanı, kendinden kesin büyük olanların önüne kaydır. Eşitte dur.", "ters: return (a, b) -> c.compare(b, a);"],
  },
  {
    id: "10y4", tur: "yan", sonra: "10a5", ad: "Öncelik kapısı", ozet: "Comparator ile kuyruk", altin: 210,
    hikaye: ["Kapıya herkes aynı anda geliyor. En acil olan önce geçmeli, aynı aciliyettekiler geliş sırasıyla."],
    tekrar: ["Sırayı constructor'dan Comparator olarak alırsan aynı kuyruk her iş için kullanılır.", "En öndekini alınca kalanlar bir adım öne kayar."],
    gorev: "class Oncelik<T>: Oncelik(Comparator<? super T> c, int yer); boolean gir(T x): dolu ya da x null ise false; T cik(): sırada en öndeki, eşitlikte önce giren, boşsa null; int boy(). Hazır koleksiyon kullanma.",
    baslangic: "import java.util.Comparator;\n\n" + P("Kapi", "", "System.out.println(\"Oncelik<T> sınıfını yaz\");") + "\n",
    cozum: "import java.util.Comparator;\n\n" + P("Kapi", "", "Oncelik<Integer> o = new Oncelik<>(Comparator.naturalOrder(), 3);\no.gir(4);\no.gir(2);\nSystem.out.println(o.cik());") + "\nclass Oncelik<T> {\n    private final Comparator<? super T> c;\n    private final Object[] d;\n    private int n = 0;\n\n    Oncelik(Comparator<? super T> c, int yer) {\n        this.c = c;\n        d = new Object[yer];\n    }\n\n    @SuppressWarnings(\"unchecked\")\n    private T al(int i) {\n        return (T) d[i];\n    }\n\n    boolean gir(T x) {\n        if (x == null || n == d.length) {\n            return false;\n        }\n        d[n++] = x;\n        return true;\n    }\n\n    T cik() {\n        if (n == 0) {\n            return null;\n        }\n        int k = 0;\n        for (int i = 1; i < n; i++) {\n            if (c.compare(al(i), al(k)) < 0) {\n                k = i;\n            }\n        }\n        T x = al(k);\n        for (int i = k; i < n - 1; i++) {\n            d[i] = d[i + 1];\n        }\n        d[--n] = null;\n        return x;\n    }\n\n    int boy() {\n        return n;\n    }\n}\n",
    kontrol: [kaynaktaYok("Hazır koleksiyon yok", /\b(PriorityQueue|ArrayList|List|TreeMap|TreeSet|Arrays)\b/)],
    test: T(`Oncelik<String> o = new Oncelik<>(Comparator.comparing(String::length), 4); esit("boş", null, () -> o.cik()); esit("gir", true, () -> o.gir("kale")); esit("null girmez", false, () -> o.gir(null)); o.gir("at"); o.gir("ok"); o.gir("dağ"); esit("dolu", false, () -> o.gir("x")); esit("en kısa, önce giren", "at", () -> o.cik()); esit("eşitin ikincisi", "ok", () -> o.cik()); esit("yer açıldı", true, () -> o.gir("su")); esit("sonradan giren öne geçer", "su", () -> o.cik()); esit("sonra", "dağ", () -> o.cik()); esit("en son", "kale", () -> o.cik()); esit("boy", 0, () -> o.boy());`),
    ipucu: ["Elemanları geliş sırasıyla tut, çıkarken en öndekini ara. Böylece eşitlik kendiliğinden doğru olur.", "Çıkanın yerini doldururken sırayı bozma: sonrakileri birer kaydır."],
  },
  {
    id: "10b", tur: "boss", ad: "Dökümcü Tipa", ozet: "Kalıp Şehri'ni fethet",
    hikaye: ["Sana tek bir kalıp soracağım, ama içinden her şey çıkacak: yazı, sayı, asker, hatta başka bir kalıp.", "Sıralı bir ağaç kur. Küçükler sola, büyükler sağa. Türünü bilmeden, yalnızca sırasını bilerek."],
    tekrar: ["1. Ağacın her düğümünde bir değer, bir sol ve bir sağ düğüm var. Düğüm sınıfını Agac'ın içine private static class olarak yazabilirsin.", "2. Ekleme ve arama özyinelemeyle yürür.", "3. Sıra Comparator'dan gelir.", "4. gez her değeri sırayla bir Consumer'a verir, donustur yeni bir ağaç kurar."],
    gorev: "class Agac<T>: Agac(Comparator<? super T> c); boolean ekle(T x) (sırada eşit olan varsa false); boolean var(T x); int boy(); int yukseklik() (boş 0, tek düğüm 1); T enKucuk() (boşsa null); void gez(Consumer<? super T> is): küçükten büyüğe. <R> Agac<R> donustur(Function<? super T, ? extends R> f, Comparator<? super R> c): her değer sırayla çevrilip yeni ağaca eklenir. Hazır koleksiyon yok.",
    baslangic: "import java.util.Comparator;\nimport java.util.function.*;\n\n" + P("Sehir", "", "System.out.println(\"Agac<T> sınıfını yaz\");") + "\nclass Agac<T> {\n    \n}\n",
    cozum: "import java.util.Comparator;\nimport java.util.function.*;\n\n" + P("Sehir", "", "Agac<Integer> a = new Agac<>(Comparator.naturalOrder());\na.ekle(5);\na.ekle(2);\na.gez(x -> System.out.println(x));") + `
class Agac<T> {
    private static class Dugum<T> {
        final T deger;
        Dugum<T> sol;
        Dugum<T> sag;

        Dugum(T deger) {
            this.deger = deger;
        }
    }

    private final Comparator<? super T> c;
    private Dugum<T> kok;
    private int n = 0;

    Agac(Comparator<? super T> c) {
        this.c = c;
    }

    boolean ekle(T x) {
        int eski = n;
        kok = ekle(kok, x);
        return n > eski;
    }

    private Dugum<T> ekle(Dugum<T> d, T x) {
        if (d == null) {
            n++;
            return new Dugum<>(x);
        }
        int k = c.compare(x, d.deger);
        if (k < 0) {
            d.sol = ekle(d.sol, x);
        } else if (k > 0) {
            d.sag = ekle(d.sag, x);
        }
        return d;
    }

    boolean var(T x) {
        Dugum<T> d = kok;
        while (d != null) {
            int k = c.compare(x, d.deger);
            if (k == 0) {
                return true;
            }
            d = k < 0 ? d.sol : d.sag;
        }
        return false;
    }

    int boy() {
        return n;
    }

    int yukseklik() {
        return yukseklik(kok);
    }

    private int yukseklik(Dugum<T> d) {
        return d == null ? 0 : 1 + Math.max(yukseklik(d.sol), yukseklik(d.sag));
    }

    T enKucuk() {
        if (kok == null) {
            return null;
        }
        Dugum<T> d = kok;
        while (d.sol != null) {
            d = d.sol;
        }
        return d.deger;
    }

    void gez(Consumer<? super T> is) {
        gez(kok, is);
    }

    private void gez(Dugum<T> d, Consumer<? super T> is) {
        if (d != null) {
            gez(d.sol, is);
            is.accept(d.deger);
            gez(d.sag, is);
        }
    }

    <R> Agac<R> donustur(Function<? super T, ? extends R> f, Comparator<? super R> c) {
        Agac<R> y = new Agac<>(c);
        gez(x -> y.ekle(f.apply(x)));
        return y;
    }
}
`,
    kontrol: [kaynakta("Agac generic", /class\s+Agac\s*<[^{]*>/), kaynaktaYok("Hazır koleksiyon yok", /\b(TreeSet|TreeMap|ArrayList|List|Set|Map|Arrays)\b/)],
    test: T(`Agac<Integer> a = new Agac<>(Comparator.naturalOrder()); esit("boş yükseklik", 0, () -> a.yukseklik()); esit("boş enKucuk", null, () -> a.enKucuk()); esit("ekle", true, () -> a.ekle(500)); for (int x : new int[] {200, 800, 100, 300}) a.ekle(x); esit("tekrar eklenmez", false, () -> a.ekle(300)); esit("boy", 5, () -> a.boy()); esit("yükseklik", 3, () -> a.yukseklik()); esit("var", true, () -> a.var(100)); esit("yok", false, () -> a.var(250)); esit("enKucuk", 100, () -> a.enKucuk()); StringBuilder s = new StringBuilder(); a.gez(x -> s.append(x).append(' ')); esit("gez", "100 200 300 500 800 ", () -> s.toString()); Agac<String> t = a.donustur(x -> "k" + x / 300, Comparator.reverseOrder()); StringBuilder u = new StringBuilder(); t.gez(x -> u.append(x).append(' ')); esit("donustur", "k2 k1 k0 ", () -> u.toString()); esit("donustur boy", 3, () -> t.boy()); esit("eskisi aynı", 5, () -> a.boy()); Agac<String> uz = new Agac<>(Comparator.comparing(String::length)); uz.ekle("at"); esit("eşitlik Comparator'dan", false, () -> uz.ekle("ok")); esit("var da öyle", true, () -> uz.var("su")); Agac<Integer> z = new Agac<>(Comparator.naturalOrder()); for (int i = 0; i < 50; i++) z.ekle(i); esit("sıralı eklenince zincir", 50, () -> z.yukseklik());`),
    ipucu: ["Önce Dugum<T> sınıfını yaz: deger, sol, sag. Yükseklik: 1 + sol ve sağın büyüğü.", "gez: önce sol, sonra kendisi, sonra sağ. donustur, gez'e yeni ağaca ekleyen bir lambda verir."],
  },
], [
  ["10a1", "İki Integer nesnesini nasıl karşılaştırırsın?", ["==", "equals"], 1, "== kutuyu, equals değeri karşılaştırır."],
  ["10a2", "Generic sınıfın Object kullanmaya göre kazancı?", ["Hatalar derlenirken görünür", "Daha az bellek"], 0, "Cast da gerekmez."],
  ["10a3", "compareTo eksi döndürürse?", ["this önce gelir", "this sonra gelir"], 0, "Eksi, this küçük demektir."],
  ["10a4", "Kutu<Integer>, Kutu<Number> yerine verilebilir mi?", ["Evet", "Hayır"], 1, "Bunun için ? extends Number gerekir."],
  ["10a5", "Kararlı sıralama ne demektir?", ["Eşitler eski sırasını korur", "Her zaman aynı sürede biter"], 0, "Art arda iki ölçüte göre sıralamayı mümkün kılar."],
]);
