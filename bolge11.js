// 11. bölge: Büyük Ambar. FOP sunumu 07: List, Iterator, Set, Map, sıralama, kendi LinkedList'in.
"use strict";
hazirla(10, { enazYan: 3, portre: "tuccar", yurt: "Büyük Ambar'ın fethi", zafer: "Ambarın anahtarı elinde. Artık krallığında aranan her şey yerinde bulunuyor." });
{
const U = "import java.util.*;\n\n";
ekle(10, [
  {
    id: "11a1", tur: "ana", ad: "Uzayan raf", ozet: "List ve ArrayList",
    hikaye: ["Büyük Ambar'ın rafları dolunca uzuyor. Artık kaç kutu geleceğini önceden bilmen gerekmiyor."],
    dersler: [
      D("List: boyu değişen dizi", ["List bir interface, ArrayList onu dizi ile uygulayan sınıftır. Değişkene interface tipini yaz, sonra uygulamayı değiştirebilirsin.", "Listede length yok, size() var; köşeli parantez yok, get ve set var."], "List<String> l = new ArrayList<>();\nl.add(\"bal\");\nl.add(0, \"un\");      // başa ekle\nString s = l.get(1);  // \"bal\"\nl.set(1, \"yağ\");\nint n = l.size();     // 2", "List, ArrayList", "Liste"),
      D("remove iki yüzlüdür", ["remove(2) sıradaki elemanı siler. remove(Integer.valueOf(2)) değeri 2 olan ilk elemanı siler.", "contains ve indexOf equals ile arar."], "List<Integer> l = new ArrayList<>(List.of(5, 2, 9));\nl.remove(2);                   // 9 gitti\nl.remove(Integer.valueOf(2));  // 2 gitti", "remove(int) / remove(Object)", "Sıraya ya da değere göre silme"),
      D("List.of değişmez", ["List.of(...) hazır ama değiştirilemeyen bir liste verir, add UnsupportedOperationException fırlatır. Değiştireceksen new ArrayList<>(...) içine kopyala."], "List<Integer> sabit = List.of(1, 2);\nList<Integer> l = new ArrayList<>(sabit);\nl.add(3);", "Unveränderliche Liste", "Değişmez liste"),
    ],
    soru: S("List<Integer> l içinde 7, 1, 7 var. l.remove(1) sonrası?", ["7, 7", "7, 1"], 0, "int ile çağrılınca sıra numarasıdır."),
    gorev: "static List<Integer> tekler(List<Integer> l): tekrarları atar, ilk görülme sırası korunur (Set kullanmadan). static List<Integer> birlestir(List<Integer> a, List<Integer> b): iki sıralı listeyi sıralı tek listede birleştirir, sort kullanmadan. static void sil(List<Integer> l, int deger): l içindeki bütün deger'leri l'nin kendisinden siler, removeIf ve removeAll kullanmadan. İlk ikisi verilen listeleri değiştirmez.",
    baslangic: U + P("Raf", "// metotlar\n", "System.out.println(\"Burada dene\");"),
    cozum: U + P("Raf", "static List<Integer> tekler(List<Integer> l) {\n    List<Integer> y = new ArrayList<>();\n    for (Integer x : l) {\n        if (!y.contains(x)) {\n            y.add(x);\n        }\n    }\n    return y;\n}\n\nstatic List<Integer> birlestir(List<Integer> a, List<Integer> b) {\n    List<Integer> y = new ArrayList<>();\n    int i = 0;\n    int j = 0;\n    while (i < a.size() || j < b.size()) {\n        if (j == b.size() || i < a.size() && a.get(i) <= b.get(j)) {\n            y.add(a.get(i++));\n        } else {\n            y.add(b.get(j++));\n        }\n    }\n    return y;\n}\n\nstatic void sil(List<Integer> l, int deger) {\n    for (int i = l.size() - 1; i >= 0; i--) {\n        if (l.get(i) == deger) {\n            l.remove(i);\n        }\n    }\n}", "System.out.println(birlestir(List.of(1, 4), List.of(2, 3)));"),
    kontrol: [kaynaktaYok("Yasak kısayol yok", /\b(Set|HashSet|sort|sorted|removeIf|removeAll|distinct)\b/)],
    test: T(`esit("tekler", List.of(3, 1000, 2), () -> Raf.tekler(List.of(3, 1000, 3, 2, 1000))); esit("tekler boş", List.of(), () -> Raf.tekler(List.of())); esit("birlestir", List.of(1, 2, 3, 3, 4, 9), () -> Raf.birlestir(List.of(1, 3, 4), List.of(2, 3, 9))); esit("biri boş", List.of(5, 6), () -> Raf.birlestir(List.of(), List.of(5, 6))); esit("öteki boş", List.of(5, 6), () -> Raf.birlestir(List.of(5, 6), List.of())); List<Integer> l = new ArrayList<>(List.of(7, 7, 1, 7, 2, 7, 7)); Raf.sil(l, 7); esit("yan yana olanlar da silinir", List.of(1, 2), () -> l); List<Integer> m = new ArrayList<>(List.of(1000, 5)); Raf.sil(m, 1000); esit("büyük sayı", List.of(5), () -> m); Raf.sil(m, 0); esit("olmayan", List.of(5), () -> m);`),
    ipucu: ["Önden silersen sonraki eleman kayar ve atlanır. Sondan başa doğru sil.", "birlestir'de iki sayaç tut, hangisi küçükse onu ekle. Biri bitince ötekini boşalt."],
  },
  {
    id: "11y1", tur: "yan", sonra: "11a1", ad: "Kayan kutular", ozet: "Döngüde silmek", altin: 220, casus: true,
    hikaye: ["Casus çürük elmaları ayıklayan koda dokunmuş. Çürükler azalıyor ama bitmiyor."],
    tekrar: ["Öne doğru silerken eleman kayar, sayaç ilerleyince biri atlanır.", "remove'a Integer mi int mi verdiğine dikkat et."],
    gorev: "ayikla: 0 olanları l'den siler. ilkiniSil: değeri x olan İLK elemanı siler, yoksa liste değişmez. Verilen kod ikisinde de yanlış, düzelt.",
    baslangic: U + P("Elma", "static void ayikla(List<Integer> l) {\n    for (int i = 0; i < l.size(); i++) {\n        if (l.get(i) == 0) {\n            l.remove(i);\n        }\n    }\n}\n\nstatic void ilkiniSil(List<Integer> l, int x) {\n    l.remove(x);\n}", "List<Integer> l = new ArrayList<>(List.of(4, 0, 0, 3));\nayikla(l);\nilkiniSil(l, 3);\nSystem.out.println(l);"),
    cozum: U + P("Elma", "static void ayikla(List<Integer> l) {\n    for (int i = l.size() - 1; i >= 0; i--) {\n        if (l.get(i) == 0) {\n            l.remove(i);\n        }\n    }\n}\n\nstatic void ilkiniSil(List<Integer> l, int x) {\n    l.remove(Integer.valueOf(x));\n}", "List<Integer> l = new ArrayList<>(List.of(4, 0, 0, 3));\nayikla(l);\nilkiniSil(l, 3);\nSystem.out.println(l);"),
    kontrol: [cikti(() => "[4]")],
    test: T(`List<Integer> l = new ArrayList<>(List.of(0, 0, 0, 5, 0)); Elma.ayikla(l); esit("ayikla", List.of(5), () -> l); List<Integer> m = new ArrayList<>(List.of(1, 9, 1)); Elma.ilkiniSil(m, 1); esit("ilkiniSil", List.of(9, 1), () -> m); Elma.ilkiniSil(m, 7); esit("yoksa aynı", List.of(9, 1), () -> m);`),
    ipucu: ["Sondan başa silersen kayma sorun olmaz.", "l.remove(Integer.valueOf(x));"],
  },
  {
    id: "11a2", tur: "ana", ad: "Rafların gezgini", ozet: "Iterator ve Iterable",
    hikaye: ["Ambarcı her rafı kendi bildiği gibi gezer. Sen yalnızca iki soru sorarsın: Daha var mı? Sıradaki ne?"],
    dersler: [
      D("hasNext ve next", ["Iterator bir gezinin nerede olduğunu bilir. hasNext daha var mı der, next sıradakini verip ilerler, bitince NoSuchElementException fırlatır.", "Her elemanı bir kez iste, next'i iki kez çağırırsan iki eleman ilerlersin."], "Iterator<Integer> it = l.iterator();\nwhile (it.hasNext()) {\n    int x = it.next();\n    if (x < 0) {\n        it.remove();   // güvenli silme\n    }\n}", "Iterator", "Gezici"),
      D("for-each'in sırrı", ["for (T x : k) aslında k.iterator() ile çalışır. Sınıfın Iterable<T> uygularsa o da for-each'te gezilir.", "for-each içinde listeyi doğrudan değiştirirsen ConcurrentModificationException alırsın."], "class Sayim implements Iterable<Integer> {\n    @Override\n    public Iterator<Integer> iterator() {\n        return new Iterator<>() {\n            private int i = 0;\n            public boolean hasNext() { return i < 3; }\n            public Integer next() { return i++; }\n        };\n    }\n}", "Iterable, anonyme Klasse", "Gezilebilir, adsız sınıf"),
    ],
    soru: S("Aynı Iterable üzerinde iç içe iki for-each olursa?", ["Her biri kendi Iterator'ını alır", "İkisi aynı yeri paylaşır"], 0, "iterator() her çağrıda yeni bir gezici vermeli."),
    gorev: "class Aralik implements Iterable<Integer>: Aralik(int ilk, int son, int adim): ilk'ten başlar, son dahil değildir, adım eksi olabilir (o zaman aşağı iner), adım 0 ise IllegalArgumentException. Bitince next NoSuchElementException. static <T> Iterator<T> sirayla(Iterator<T> a, Iterator<T> b): birer birer dönüşümlü verir, biri bitince ötekini sürdürür. Elemanları listeye doldurma.",
    baslangic: U + P("Gezi", "// sirayla metodu\n", "System.out.println(\"Burada dene\");") + "\n",
    cozum: U + P("Gezi", "static <T> Iterator<T> sirayla(Iterator<T> a, Iterator<T> b) {\n    return new Iterator<>() {\n        private boolean aSirasi = true;\n\n        @Override\n        public boolean hasNext() {\n            return a.hasNext() || b.hasNext();\n        }\n\n        @Override\n        public T next() {\n            boolean simdiA = aSirasi ? a.hasNext() : !b.hasNext();\n            aSirasi = !simdiA;\n            return simdiA ? a.next() : b.next();\n        }\n    };\n}", "for (int x : new Aralik(0, 10, 3)) {\n    System.out.println(x);\n}") + "\nclass Aralik implements Iterable<Integer> {\n    private final int ilk;\n    private final int son;\n    private final int adim;\n\n    Aralik(int ilk, int son, int adim) {\n        if (adim == 0) {\n            throw new IllegalArgumentException(\"adim\");\n        }\n        this.ilk = ilk;\n        this.son = son;\n        this.adim = adim;\n    }\n\n    @Override\n    public Iterator<Integer> iterator() {\n        return new Iterator<>() {\n            private int i = ilk;\n\n            @Override\n            public boolean hasNext() {\n                return adim > 0 ? i < son : i > son;\n            }\n\n            @Override\n            public Integer next() {\n                if (!hasNext()) {\n                    throw new NoSuchElementException();\n                }\n                int x = i;\n                i += adim;\n                return x;\n            }\n        };\n    }\n}\n",
    kontrol: [kaynaktaYok("Listeye doldurulmadı", /\bArrayList\b|\bLinkedList\b/)],
    test: T(`esit("0..10, 3'er", "0 3 6 9 ", () -> yaz(new Aralik(0, 10, 3).iterator())); esit("son dahil değil", "0 3 6 ", () -> yaz(new Aralik(0, 9, 3).iterator())); esit("aşağı", "5 3 ", () -> yaz(new Aralik(5, 1, -2).iterator())); esit("boş", "", () -> yaz(new Aralik(5, 5, 1).iterator())); firlat("adım 0", IllegalArgumentException.class, null, () -> new Aralik(0, 5, 0)); firlat("bitince next", NoSuchElementException.class, null, () -> new Aralik(1, 1, 1).iterator().next()); Aralik r = new Aralik(0, 2, 1); int n = 0; for (int x : r) for (int y : r) n++; int m = n; esit("iç içe gezi", 4, () -> m); Iterator<Integer> it = r.iterator(); it.hasNext(); it.hasNext(); esit("hasNext ilerletmez", 0, () -> it.next()); esit("sirayla", "1 7 2 8 3 4 ", () -> yaz(Gezi.sirayla(List.of(1, 2, 3, 4).iterator(), List.of(7, 8).iterator()))); esit("sirayla, ikinci uzun", "1 7 8 9 ", () -> yaz(Gezi.sirayla(List.of(1).iterator(), List.of(7, 8, 9).iterator()))); esit("ilki boş", "7 8 ", () -> yaz(Gezi.sirayla(new ArrayList<Integer>().iterator(), List.of(7, 8).iterator())));
    }
    static String yaz(Iterator<Integer> it) { StringBuilder s = new StringBuilder(); while (it.hasNext()) s.append(it.next()).append(' '); return s.toString();`),
    ipucu: ["Gezicinin yeri iterator() içinde kurulan nesnede durmalı, Aralik'ta değil.", "sirayla: sıra a'daysa ve a bittiyse b'ye geç. Kim verdiyse sıra ötekine geçer."],
  },
  {
    id: "11y2", tur: "yan", sonra: "11a2", ad: "İki gezgin", ozet: "Iterator'ı izle", altin: 220, tip: "oku",
    hikaye: ["Aynı rafta iki gezgin var. Biri ötekinin nerede olduğunu bilmiyor."],
    tekrar: ["Her Iterator kendi yerini tutar.", "it.remove() son next ile gelen elemanı siler."],
    gorev: "İki satırı tek boşlukla ayırıp yaz.",
    kod: `List<String> l = new ArrayList<>(List.of("a", "b", "c", "d"));
Iterator<String> x = l.iterator();
String s = x.next();
Iterator<String> y = l.iterator();
s += y.next() + y.next() + x.next();
System.out.println(s);
x = l.iterator();
while (x.hasNext()) {
    x.next();
    x.remove();
    if (x.hasNext()) {
        x.next();
    }
}
System.out.println(l.size() + l.get(0));`, tahmin: "aabb 2b",
    ipucu: ["y baştan başlar: a, b. x ise kaldığı yerden: b.", "Döngü birini siler, birini atlar: a ve c gider."],
  },
  {
    id: "11a3", tur: "ana", ad: "Etiketli çekmeceler", ozet: "Map ve Set",
    hikaye: ["On bin çekmecenin hangisinde tarçın var? Sırayla açarsan akşam olur. Etikete bakarsan bir an."],
    dersler: [
      D("Map: anahtar ile değer", ["put koyar, aynı anahtarda eskisinin yerine geçer. get yoksa null verir. getOrDefault null ile uğraşmaktan kurtarır.", "keySet anahtarları, entrySet çiftleri gezdirir."], "Map<String, Integer> m = new HashMap<>();\nm.put(\"bal\", 3);\nm.put(\"bal\", m.getOrDefault(\"bal\", 0) + 1);\nfor (Map.Entry<String, Integer> e : m.entrySet()) {\n    System.out.println(e.getKey() + e.getValue());\n}", "Map, Schlüssel, Wert", "Eşleme, anahtar, değer"),
      D("Set: tekrarsız küme", ["add, eleman zaten varsa false döner ve bir şey değişmez. contains, HashSet'te listeye göre çok hızlıdır."], "Set<String> s = new HashSet<>();\nboolean a = s.add(\"un\");   // true\nboolean b = s.add(\"un\");   // false", "Set", "Küme"),
      D("Hash, Tree, Linked", ["HashMap sıra tanımaz. TreeMap anahtara göre sıralı tutar. LinkedHashMap ekleme sırasını korur. Kümelerde de aynı üçlü vardır.", "Hash kullananlar equals ve hashCode'a güvenir: ikisi birlikte ezilmeli. record bunu hazır yapar."], "Map<String, Integer> sirali = new TreeMap<>();\nMap<String, Integer> gelis = new LinkedHashMap<>();", "HashMap, TreeMap", "Hangi uygulama"),
    ],
    soru: S("equals ezilmiş ama hashCode ezilmemişse HashSet'te ne olur?", ["Eşit iki nesne ayrı ayrı durabilir", "Derlenmez"], 0, "Farklı çekmecelere düşer, hiç karşılaştırılmazlar."),
    gorev: "static Map<String, Integer> say(String yazi): boşlukla ayrılmış kelimelerin sayısı, küçük harfe çevrilmiş ve alfabe sıralı; boş yazıda boş. static String enCok(Map<String, Integer> m): en çok geçen, eşitlikte alfabede önce gelen, boşsa null. static Map<Integer, List<String>> uzunlugaGore(List<String> l): uzunluktan kelimelere, uzunluklar artan, kelimeler geliş sırasıyla. static Set<String> ortak(List<String> a, List<String> b): a'daki sırayla.",
    baslangic: U + P("Cekmece", "// metotlar\n", "System.out.println(\"Burada dene\");"),
    cozum: U + P("Cekmece", "static Map<String, Integer> say(String yazi) {\n    Map<String, Integer> m = new TreeMap<>();\n    for (String k : yazi.trim().toLowerCase().split(\"\\\\s+\")) {\n        if (!k.isEmpty()) {\n            m.put(k, m.getOrDefault(k, 0) + 1);\n        }\n    }\n    return m;\n}\n\nstatic String enCok(Map<String, Integer> m) {\n    String e = null;\n    for (String k : m.keySet()) {\n        if (e == null || m.get(k) > m.get(e) || m.get(k).equals(m.get(e)) && k.compareTo(e) < 0) {\n            e = k;\n        }\n    }\n    return e;\n}\n\nstatic Map<Integer, List<String>> uzunlugaGore(List<String> l) {\n    Map<Integer, List<String>> m = new TreeMap<>();\n    for (String s : l) {\n        if (!m.containsKey(s.length())) {\n            m.put(s.length(), new ArrayList<>());\n        }\n        m.get(s.length()).add(s);\n    }\n    return m;\n}\n\nstatic Set<String> ortak(List<String> a, List<String> b) {\n    Set<String> bb = new HashSet<>(b);\n    Set<String> y = new LinkedHashSet<>();\n    for (String s : a) {\n        if (bb.contains(s)) {\n            y.add(s);\n        }\n    }\n    return y;\n}", "System.out.println(say(\"un bal un\"));"),
    test: T(`esit("say", "{bal=1, un=3}", () -> Cekmece.say(" Un bal  un UN ").toString()); esit("say boş", "{}", () -> Cekmece.say("").toString()); Map<String, Integer> h = new HashMap<>(); h.put("zeytin", 1000); h.put("arpa", 1000); h.put("un", 5); esit("enCok eşitlik", "arpa", () -> Cekmece.enCok(h)); Map<String, Integer> h2 = new LinkedHashMap<>(); h2.put("arpa", 1000); h2.put("un", 5); h2.put("zeytin", 1000); esit("enCok eşitlik, başka sıra", "arpa", () -> Cekmece.enCok(h2)); Map<String, Integer> h3 = new LinkedHashMap<>(); h3.put("zeytin", 1000); h3.put("arpa", 1000); esit("enCok eşitlik, ters sıra", "arpa", () -> Cekmece.enCok(h3)); esit("enCok boş", null, () -> Cekmece.enCok(new HashMap<>())); esit("uzunluğa göre", "{2=[un, su], 3=[bal], 6=[zeytin]}", () -> Cekmece.uzunlugaGore(List.of("zeytin", "un", "bal", "su")).toString()); esit("ortak", "[un, bal]", () -> Cekmece.ortak(List.of("un", "tuz", "bal", "un"), List.of("bal", "un", "su")).toString()); esit("ortak yok", "[]", () -> Cekmece.ortak(List.of("a"), List.of()).toString());`),
    ipucu: ["Alfabe ya da artan sıra için TreeMap, geliş sırası için LinkedHashSet.", "Boş yazıyı split edince içinde boş bir String kalır, onu atla. Integer'ları == ile karşılaştırma."],
  },
  {
    id: "11y3", tur: "yan", sonra: "11a3", ad: "Tüccarın defteri", ozet: "İç içe Map", altin: 230,
    hikaye: ["Her şehirde her malın fiyatı başka. Tüccar en kârlı yolu soruyor."],
    tekrar: ["Map'in değeri de bir Map olabilir.", "computeIfAbsent, yoksa kurar ve hep değeri döndürür: m.computeIfAbsent(k, x -> new TreeMap<>())"],
    gorev: "class Pazar: void fiyat(String sehir, String mal, int altin) (yenisi eskisini ezer); Integer sor(String sehir, String mal) (yoksa null); String ucuz(String mal): en ucuz şehir, eşitlikte alfabede önce gelen, hiç yoksa null; int kar(String mal): en pahalı ile en ucuz şehir farkı, ikiden az şehirde 0; List<String> eksikler(String sehir): başka bir şehirde satılıp burada olmayan mallar, alfabe sırasıyla.",
    baslangic: U + P("Defter", "", "System.out.println(\"Pazar sınıfını yaz\");") + "\n",
    cozum: U + P("Defter", "", "Pazar p = new Pazar();\np.fiyat(\"Liman\", \"tuz\", 4);\nSystem.out.println(p.ucuz(\"tuz\"));") + "\nclass Pazar {\n    private final Map<String, Map<String, Integer>> m = new TreeMap<>();\n\n    void fiyat(String sehir, String mal, int altin) {\n        m.computeIfAbsent(sehir, x -> new TreeMap<>()).put(mal, altin);\n    }\n\n    Integer sor(String sehir, String mal) {\n        return m.containsKey(sehir) ? m.get(sehir).get(mal) : null;\n    }\n\n    String ucuz(String mal) {\n        String e = null;\n        for (String s : m.keySet()) {\n            Integer f = sor(s, mal);\n            if (f != null && (e == null || f < sor(e, mal))) {\n                e = s;\n            }\n        }\n        return e;\n    }\n\n    int kar(String mal) {\n        String u = ucuz(mal);\n        if (u == null) {\n            return 0;\n        }\n        int enCok = sor(u, mal);\n        for (String s : m.keySet()) {\n            Integer f = sor(s, mal);\n            if (f != null && f > enCok) {\n                enCok = f;\n            }\n        }\n        return enCok - sor(u, mal);\n    }\n\n    List<String> eksikler(String sehir) {\n        Set<String> hepsi = new TreeSet<>();\n        for (Map<String, Integer> x : m.values()) {\n            hepsi.addAll(x.keySet());\n        }\n        if (m.containsKey(sehir)) {\n            hepsi.removeAll(m.get(sehir).keySet());\n        }\n        return new ArrayList<>(hepsi);\n    }\n}\n",
    test: T(`Pazar p = new Pazar(); esit("boş pazar", null, () -> p.ucuz("tuz")); p.fiyat("Ova", "tuz", 900); p.fiyat("Liman", "tuz", 400); p.fiyat("Dağ", "tuz", 400); p.fiyat("Dağ", "bal", 7); p.fiyat("Ova", "un", 2); esit("sor", 900, () -> p.sor("Ova", "tuz")); esit("sor yok", null, () -> p.sor("Ova", "bal")); esit("sor şehir yok", null, () -> p.sor("Yok", "bal")); esit("ucuz, eşitlik", "Dağ", () -> p.ucuz("tuz")); esit("kar", 500, () -> p.kar("tuz")); esit("tek şehir kar", 0, () -> p.kar("bal")); esit("olmayan mal kar", 0, () -> p.kar("ipek")); esit("eksikler", List.of("bal", "un"), () -> p.eksikler("Liman")); esit("bilinmeyen şehirde hepsi eksik", List.of("bal", "tuz", "un"), () -> p.eksikler("Yok")); p.fiyat("Dağ", "tuz", 950); esit("yeni fiyat", "Liman", () -> p.ucuz("tuz")); esit("yeni kar", 550, () -> p.kar("tuz")); esit("eksik yok", List.of("un"), () -> p.eksikler("Dağ"));`),
    ipucu: ["Map<String, Map<String, Integer>>: şehirden (maldan fiyata).", "Dıştaki TreeMap olursa ilk bulduğun en ucuz, alfabede önce gelendir."],
  },
  {
    id: "11a4", tur: "ana", ad: "Ambarı dizmek", ozet: "Sıralama ve hız",
    hikaye: ["Yüz kutuyu dizmek kolay. Yüz bin kutuda yanlış yöntem bir ömür sürer."],
    dersler: [
      D("Hazır sıralama", ["l.sort(comparator) listeyi yerinde ve kararlı sıralar. null verirsen doğal sıra kullanılır."], "List<String> l = new ArrayList<>(List.of(\"un\", \"bal\"));\nl.sort(null);\nl.sort(Comparator.comparing(String::length).reversed());", "List.sort", "Listeyi sıralama"),
      D("Merge Sort: böl, sırala, birleştir", ["Listeyi ikiye böl, her yarıyı aynı yöntemle sırala, sonra iki sıralı yarıyı birleştir. Boyu 1 olan zaten sıralıdır."], "sirala [5, 2, 9, 1]\n  sirala [5, 2]  -> [2, 5]\n  sirala [9, 1]  -> [1, 9]\nbirleştir        -> [1, 2, 5, 9]", "Merge Sort", "Birleştirerek sıralama"),
      D("Yarıya bölerek ara", ["Sıralı listede ortaya bak. Aradığın küçükse sol, büyükse sağ yarıda sür. Bir milyon elemanda yaklaşık 20 adım yeter."], "int alt = 0;\nint ust = l.size() - 1;\nwhile (alt <= ust) {\n    int orta = (alt + ust) / 2;\n    // karşılaştır, alt ya da ust'u kaydır\n}", "Binäre Suche", "İkili arama"),
    ],
    soru: S("İkili arama hangi şartla çalışır?", ["Liste sıralı olmalı", "Eleman sayısı çift olmalı"], 0, "Yoksa hangi yarıya gideceğini bilemezsin."),
    gorev: "static <T> List<T> mergeSort(List<T> l, Comparator<? super T> c): yeni sıralı liste, kararlı, verilen listeyi değiştirmez, hazır sort yok. 100.000 elemanda da hızlı olmalı. static int bul(List<Integer> l, int x): sıralı listede x'in İLK sırası, yoksa -1. İkili arama kullan: liste kaç kez okunduğunu sayıyor.",
    baslangic: U + P("Dizi", "// metotlar\n", "System.out.println(\"Burada dene\");"),
    cozum: U + P("Dizi", "static <T> List<T> mergeSort(List<T> l, Comparator<? super T> c) {\n    if (l.size() <= 1) {\n        return new ArrayList<>(l);\n    }\n    int orta = l.size() / 2;\n    List<T> a = mergeSort(l.subList(0, orta), c);\n    List<T> b = mergeSort(l.subList(orta, l.size()), c);\n    List<T> y = new ArrayList<>();\n    int i = 0;\n    int j = 0;\n    while (i < a.size() || j < b.size()) {\n        if (j == b.size() || i < a.size() && c.compare(a.get(i), b.get(j)) <= 0) {\n            y.add(a.get(i++));\n        } else {\n            y.add(b.get(j++));\n        }\n    }\n    return y;\n}\n\nstatic int bul(List<Integer> l, int x) {\n    int alt = 0;\n    int ust = l.size() - 1;\n    int yer = -1;\n    while (alt <= ust) {\n        int orta = (alt + ust) / 2;\n        int y = l.get(orta);\n        if (y == x) {\n            yer = orta;\n        }\n        if (y >= x) {\n            ust = orta - 1;\n        } else {\n            alt = orta + 1;\n        }\n    }\n    return yer;\n}", "System.out.println(mergeSort(List.of(5, 2, 9, 1), Comparator.naturalOrder()));"),
    kontrol: [kaynaktaYok("Hazır sıralama ve arama yok", /\.\s*(sort|sorted|binarySearch|indexOf)\s*\(/)],
    test: T(`Comparator<Integer> c = Comparator.naturalOrder(); esit("mergeSort", List.of(1, 2, 5, 5, 9), () -> Dizi.mergeSort(List.of(5, 2, 9, 1, 5), c)); esit("boş", List.of(), () -> Dizi.mergeSort(new ArrayList<Integer>(), c)); esit("kararlı", List.of("un", "su", "bal", "tuz", "arpa"), () -> Dizi.mergeSort(List.of("un", "bal", "arpa", "su", "tuz"), Comparator.comparing(String::length))); Random r = new Random(1); List<Integer> b = new ArrayList<>(); for (int i = 0; i < 100000; i++) b.add(r.nextInt(1000000)); List<Integer> k = new ArrayList<>(b), s = new ArrayList<>(b); s.sort(null); esit("100.000 eleman", true, () -> Dizi.mergeSort(b, c).equals(s)); esit("asıl liste aynı", true, () -> b.equals(k)); int[] n = {0}; List<Integer> l = new AbstractList<>() { public Integer get(int i) { n[0]++; return i / 3 * 2; } public int size() { return 300000; } }; esit("ilk sıra", 150000, () -> Dizi.bul(l, 100000)); esit("yok", -1, () -> Dizi.bul(l, 100001)); esit("en baş", 0, () -> Dizi.bul(l, 0)); esit("en son", 299997, () -> Dizi.bul(l, 199998)); dogru("en çok 250 okuma", () -> n[0] <= 250); esit("boş listede", -1, () -> Dizi.bul(new ArrayList<>(), 1));`),
    ipucu: ["Bölmek için l.subList(0, orta) ve l.subList(orta, l.size()). Eşitlikte soldakini al, yoksa kararlı olmaz.", "bul: eşit bulunca yeri not et ama durma, sola doğru sür (ust = orta - 1)."],
    cirak: S("Aynı 100.000 kutuyu araya yerleştirerek dizsem neden çok yavaş olurdu?", ["Her kutu için binlercesini kaydırırım, iş n kare büyür", "Bellek yetmez"], 0, "Merge Sort yaklaşık n · log n adım ister."),
  },
  {
    id: "11a5", tur: "ana", ad: "Halka halka zincir", ozet: "Kendi LinkedList'in",
    hikaye: ["Ambarın en eski rafı bir zincirdir. Her halka yalnızca bir sonrakini bilir. Racket'teki listeyi Java'da kuracaksın."],
    dersler: [
      D("Düğüm ve baş", ["Her düğüm bir değer ile sonraki düğümün okunu tutar. Liste yalnızca ilk düğümü (head) bilir. null zincirin sonudur."], "class ListItem<T> {\n    T key;\n    ListItem<T> next;\n    ListItem(T key) { this.key = key; }\n}\n\nListItem<String> head = new ListItem<>(\"a\");\nhead.next = new ListItem<>(\"b\");", "ListItem, head, next", "Liste düğümü"),
      D("Zincirde yürümek", ["Bir ok başa koyulur ve her adımda next'e ilerler. head'i ilerletme, zincirin başını kaybedersin."], "int n = 0;\nfor (ListItem<T> p = head; p != null; p = p.next) {\n    n++;\n}", "Traversieren", "Zinciri gezmek"),
      D("Araya eklemek ve silmek", ["Silmek için bir ÖNCEKİ düğüme gerekirsin: önceki.next = önceki.next.next. Baştaki düğüm özel durumdur, önceki yoktur.", "Eklerken sıra önemli: önce yeni düğümün next'ini bağla, sonra öncekini."], "ListItem<T> y = new ListItem<>(x);\ny.next = p.next;\np.next = y;", "Einfügen, Entfernen", "Ekleme, silme"),
    ],
    soru: S("Önce p.next = y; sonra y.next = p.next; yazarsan?", ["Aynı sonuç", "y kendini gösterir, zincirin gerisi kaybolur"], 1, "p.next artık y'dir."),
    gorev: "class Zincir<T> implements Iterable<T> yaz, düğümlerle: void basa(T x), void sona(T x), T al(int i) (sınır dışı IndexOutOfBoundsException), boolean sil(T x) (equals ile ilk eşit olanı, null da olabilir), void ters() (yeni düğüm kurmadan yerinde çevirir), int boy(), iterator(). Hazır koleksiyon ve dizi yok.",
    baslangic: U + P("Halka", "", "System.out.println(\"Zincir<T> sınıfını yaz\");") + "\nclass ListItem<T> {\n    T key;\n    ListItem<T> next;\n\n    ListItem(T key) {\n        this.key = key;\n    }\n}\n",
    cozum: U + P("Halka", "", "Zincir<String> z = new Zincir<>();\nz.sona(\"a\");\nz.basa(\"b\");\nfor (String s : z) {\n    System.out.println(s);\n}") + `
class ListItem<T> {
    T key;
    ListItem<T> next;

    ListItem(T key) {
        this.key = key;
    }
}

class Zincir<T> implements Iterable<T> {
    private ListItem<T> head;
    private int n = 0;

    void basa(T x) {
        ListItem<T> y = new ListItem<>(x);
        y.next = head;
        head = y;
        n++;
    }

    void sona(T x) {
        if (head == null) {
            basa(x);
            return;
        }
        ListItem<T> p = head;
        while (p.next != null) {
            p = p.next;
        }
        p.next = new ListItem<>(x);
        n++;
    }

    T al(int i) {
        if (i < 0 || i >= n) {
            throw new IndexOutOfBoundsException("sira: " + i);
        }
        ListItem<T> p = head;
        for (int j = 0; j < i; j++) {
            p = p.next;
        }
        return p.key;
    }

    boolean sil(T x) {
        ListItem<T> once = null;
        for (ListItem<T> p = head; p != null; p = p.next) {
            if (Objects.equals(p.key, x)) {
                if (once == null) {
                    head = p.next;
                } else {
                    once.next = p.next;
                }
                n--;
                return true;
            }
            once = p;
        }
        return false;
    }

    void ters() {
        ListItem<T> yeni = null;
        while (head != null) {
            ListItem<T> sonra = head.next;
            head.next = yeni;
            yeni = head;
            head = sonra;
        }
        head = yeni;
    }

    int boy() {
        return n;
    }

    @Override
    public Iterator<T> iterator() {
        return new Iterator<>() {
            private ListItem<T> p = head;

            @Override
            public boolean hasNext() {
                return p != null;
            }

            @Override
            public T next() {
                if (p == null) {
                    throw new NoSuchElementException();
                }
                T x = p.key;
                p = p.next;
                return x;
            }
        };
    }
}
`,
    kontrol: [kaynaktaYok("Hazır koleksiyon ve dizi yok", /\b(ArrayList|LinkedList|ArrayDeque|Arrays)\b|new\s+\w+\s*\[/)],
    test: T(`Zincir<String> z = new Zincir<>(); esit("boş", "", () -> yaz(z)); esit("boşta sil", false, () -> z.sil("a")); z.ters(); z.sona("b"); z.basa("a"); z.sona("c"); z.sona("b"); esit("sıra", "a b c b ", () -> yaz(z)); esit("al", "c", () -> z.al(2)); firlat("al sınır", IndexOutOfBoundsException.class, null, () -> z.al(4)); firlat("al eksi", IndexOutOfBoundsException.class, null, () -> z.al(-1)); z.ters(); esit("ters", "b c b a ", () -> yaz(z)); esit("sil ilk eşit", true, () -> z.sil(new String("b"))); esit("sil sonrası", "c b a ", () -> yaz(z)); esit("sondakini sil", true, () -> z.sil("a")); z.sona("d"); esit("silinen sondan sonra ekleme", "c b d ", () -> yaz(z)); esit("boy", 3, () -> z.boy()); z.sona(null); esit("null silinir", true, () -> z.sil(null)); esit("yok", false, () -> z.sil("x")); firlat("bitince next", NoSuchElementException.class, null, () -> new Zincir<String>().iterator().next());
    }
    static String yaz(Iterable<String> l) { StringBuilder s = new StringBuilder(); for (String x : l) s.append(x).append(' '); return s.toString();`),
    ipucu: ["Kâğıda üç düğüm çiz. sil'de önceki düğümü ayrı bir değişkende taşı, baş için ayrı dal yaz.", "ters: baştan her düğümü çıkar, yeni zincirin başına tak. Çıkarmadan önce sonrakini sakla."],
  },
  {
    id: "11y4", tur: "yan", sonra: "11a5", ad: "Kopuk halka", ozet: "Zinciri onar", altin: 235, casus: true,
    hikaye: ["Casus zincirin üç metodunu karıştırmış. Bir metot yalnızca boş zincirde, biri yalnızca başta, biri hep bozuluyor."],
    tekrar: ["Üç durumu ayrı ayrı dene: boş zincir, ilk düğüm, son düğüm.", "p != null ile p.next != null farklı yerde durur."],
    gorev: "Verilen metotlar: ekleSirali(head, x) sıralı zincire x'i yerine koyup yeni başı döndürür; sonuncu(head) son düğümün değerini, boşta -1; sil(head, x) bütün x'leri çıkarıp yeni başı döndürür. Hatalarını düzelt.",
    baslangic: P("Onarim", "static Dugum ekleSirali(Dugum head, int x) {\n    Dugum y = new Dugum(x, null);\n    Dugum p = head;\n    while (p.next != null && p.next.key < x) {\n        p = p.next;\n    }\n    p.next = y;\n    y.next = p.next;\n    return head;\n}\n\nstatic int sonuncu(Dugum head) {\n    while (head.next != null) {\n        head = head.next;\n    }\n    return head.key;\n}\n\nstatic Dugum sil(Dugum head, int x) {\n    Dugum p = head;\n    while (p.next != null) {\n        if (p.next.key == x) {\n            p.next = p.next.next;\n        }\n        p = p.next;\n    }\n    return head;\n}\n\nstatic String yaz(Dugum p) {\n    String s = \"\";\n    for (; p != null; p = p.next) {\n        s += p.key + \" \";\n    }\n    return s;\n}", "System.out.println(yaz(new Dugum(1, new Dugum(3, null))));") + "\nclass Dugum {\n    int key;\n    Dugum next;\n\n    Dugum(int key, Dugum next) {\n        this.key = key;\n        this.next = next;\n    }\n}\n",
    cozum: P("Onarim", "static Dugum ekleSirali(Dugum head, int x) {\n    if (head == null || head.key >= x) {\n        return new Dugum(x, head);\n    }\n    Dugum p = head;\n    while (p.next != null && p.next.key < x) {\n        p = p.next;\n    }\n    p.next = new Dugum(x, p.next);\n    return head;\n}\n\nstatic int sonuncu(Dugum head) {\n    if (head == null) {\n        return -1;\n    }\n    while (head.next != null) {\n        head = head.next;\n    }\n    return head.key;\n}\n\nstatic Dugum sil(Dugum head, int x) {\n    while (head != null && head.key == x) {\n        head = head.next;\n    }\n    if (head == null) {\n        return null;\n    }\n    Dugum p = head;\n    while (p.next != null) {\n        if (p.next.key == x) {\n            p.next = p.next.next;\n        } else {\n            p = p.next;\n        }\n    }\n    return head;\n}\n\nstatic String yaz(Dugum p) {\n    String s = \"\";\n    for (; p != null; p = p.next) {\n        s += p.key + \" \";\n    }\n    return s;\n}", "System.out.println(yaz(new Dugum(1, new Dugum(3, null))));") + "\nclass Dugum {\n    int key;\n    Dugum next;\n\n    Dugum(int key, Dugum next) {\n        this.key = key;\n        this.next = next;\n    }\n}\n",
    test: T(`esit("ortaya", "1 2 3 ", () -> yaz(Onarim.ekleSirali(z(1, 3), 2))); esit("başa", "0 1 ", () -> yaz(Onarim.ekleSirali(z(1), 0))); esit("sona", "1 9 ", () -> yaz(Onarim.ekleSirali(z(1), 9))); esit("boşa", "4 ", () -> yaz(Onarim.ekleSirali(null, 4))); esit("sonuncu", 7, () -> Onarim.sonuncu(z(1, 7))); esit("sonuncu boş", -1, () -> Onarim.sonuncu(null)); esit("sil yan yana", "1 2 ", () -> yaz(Onarim.sil(z(1, 5, 5, 5, 2, 5), 5))); esit("sil baştakiler", "2 ", () -> yaz(Onarim.sil(z(5, 5, 2), 5))); esit("hepsi", "", () -> yaz(Onarim.sil(z(5, 5), 5))); esit("sil boş", "", () -> yaz(Onarim.sil(null, 5)));
    }
    static Dugum z(int... d) { Dugum p = null; for (int i = d.length - 1; i >= 0; i--) p = new Dugum(d[i], p); return p; }
    static String yaz(Dugum p) { String s = ""; for (int i = 0; p != null && i < 50; p = p.next, i++) s += p.key + " "; return s;`),
    ipucu: ["ekleSirali'de iki bağlama satırının sırası ters. Ayrıca boş ve baş durumu yok.", "sil'de silince ilerleme, yalnızca silmeyince ilerle. Baştaki x'leri önce ayrı bir while ile at."],
  },
  {
    id: "11b", tur: "boss", ad: "Tüccar Prens", ozet: "Büyük Ambar'ı fethet",
    hikaye: ["Bu ambarda yüz bin sandık var ve hepsi benim aklımda. Senin aklın bir programa sığar mı?", "Yer dar, istek çok. Uzun zamandır dokunulmayan sandık çöpe gider."],
    tekrar: ["1. Bellek<K, V>: en çok n çift tutar, uzun süredir dokunulmayanı atar.", "2. get de put da dokunmaktır.", "3. Hızlı bulmak için Map, sırayı hızlı değiştirmek için iki yönlü bağlı düğümler.", "4. Gezici en son dokunulandan başlar."],
    gorev: "class Bellek<K, V> implements Iterable<K>: Bellek(int yer) (yer < 1 ise IllegalArgumentException); V get(K k) (yoksa null, varsa dokunulmuş olur); void put(K k, V v) (yeni anahtar yer kalmadıysa en eski dokunulanı atar, var olan güncellenir ve dokunulmuş olur); boolean sil(K k); int boy(); iterator(): anahtarlar, en son dokunulan önce, gezmek dokunmak sayılmaz. HashMap kullanabilirsin, LinkedHashMap yasak. 200.000 işlem bir iki saniyede bitmeli.",
    baslangic: U + P("Ambar", "", "System.out.println(\"Bellek<K, V> sınıfını yaz\");") + "\nclass Bellek<K, V> {\n    \n}\n",
    cozum: U + P("Ambar", "", "Bellek<String, Integer> b = new Bellek<>(2);\nb.put(\"un\", 1);\nSystem.out.println(b.get(\"un\"));") + `
class Bellek<K, V> implements Iterable<K> {
    private static class Dugum<K, V> {
        final K k;
        V v;
        Dugum<K, V> once;
        Dugum<K, V> sonra;

        Dugum(K k, V v) {
            this.k = k;
            this.v = v;
        }
    }

    private final int yer;
    private final Map<K, Dugum<K, V>> m = new HashMap<>();
    private Dugum<K, V> bas;
    private Dugum<K, V> son;

    Bellek(int yer) {
        if (yer < 1) {
            throw new IllegalArgumentException("yer");
        }
        this.yer = yer;
    }

    private void cikar(Dugum<K, V> d) {
        if (d.once == null) {
            bas = d.sonra;
        } else {
            d.once.sonra = d.sonra;
        }
        if (d.sonra == null) {
            son = d.once;
        } else {
            d.sonra.once = d.once;
        }
        d.once = null;
        d.sonra = null;
    }

    private void basa(Dugum<K, V> d) {
        d.sonra = bas;
        if (bas == null) {
            son = d;
        } else {
            bas.once = d;
        }
        bas = d;
    }

    V get(K k) {
        Dugum<K, V> d = m.get(k);
        if (d == null) {
            return null;
        }
        cikar(d);
        basa(d);
        return d.v;
    }

    void put(K k, V v) {
        Dugum<K, V> d = m.get(k);
        if (d != null) {
            d.v = v;
            cikar(d);
        } else {
            if (m.size() == yer) {
                m.remove(son.k);
                cikar(son);
            }
            d = new Dugum<>(k, v);
            m.put(k, d);
        }
        basa(d);
    }

    boolean sil(K k) {
        Dugum<K, V> d = m.remove(k);
        if (d == null) {
            return false;
        }
        cikar(d);
        return true;
    }

    int boy() {
        return m.size();
    }

    @Override
    public Iterator<K> iterator() {
        return new Iterator<>() {
            private Dugum<K, V> p = bas;

            @Override
            public boolean hasNext() {
                return p != null;
            }

            @Override
            public K next() {
                if (p == null) {
                    throw new NoSuchElementException();
                }
                K k = p.k;
                p = p.sonra;
                return k;
            }
        };
    }
}
`,
    kontrol: [kaynakta("Bellek generic ve Iterable", /class\s+Bellek\s*<[^{]*>\s*implements\s+[^{]*Iterable/), kaynaktaYok("LinkedHashMap yok", /LinkedHash/)],
    test: T(`firlat("yer 0", IllegalArgumentException.class, null, () -> new Bellek<String, Integer>(0)); Bellek<String, Integer> b = new Bellek<>(3); esit("boş get", null, () -> b.get("x")); b.put("a", 1); b.put("b", 2); b.put("c", 3); esit("sıra", "cba", () -> yaz(b)); esit("get", 1, () -> b.get("a")); esit("get dokunur", "acb", () -> yaz(b)); esit("gezmek dokunmaz", "acb", () -> yaz(b)); b.put("d", 4); esit("en eski gitti", "dac", () -> yaz(b)); esit("b yok", null, () -> b.get("b")); b.put("c", 30); esit("güncelleme atmaz, dokunur", "cda", () -> yaz(b)); esit("yeni değer", 30, () -> b.get("c")); esit("ortadakini sil", true, () -> b.sil("d")); esit("sil yok", false, () -> b.sil("d")); esit("kalan", "ca", () -> yaz(b)); b.sil("a"); b.put("e", 5); b.put("f", 6); esit("silinen yer açar", "fec", () -> yaz(b)); esit("boy", 3, () -> b.boy()); Bellek<Integer, Integer> t = new Bellek<>(1); t.put(1, 1); t.put(2, 2); esit("yer 1", null, () -> t.get(1)); t.sil(2); t.put(3, 3); esit("boşalıp dolunca", 3, () -> t.get(3)); Bellek<Integer, Integer> g = new Bellek<>(50000); long s = System.nanoTime(); for (int i = 0; i < 200000; i++) { g.put(i, i); g.get(i / 2); } long ms = (System.nanoTime() - s) / 1000000; dogru("200.000 işlem 3 saniyeden kısa", () -> ms < 3000); esit("büyük boy", 50000, () -> g.boy());
    }
    static String yaz(Iterable<String> l) { StringBuilder s = new StringBuilder(); int n = 0; for (String x : l) { s.append(x); if (++n > 20) break; } return s.toString();`),
    ipucu: ["Düğümde anahtarı da tut ki en sondakini atarken Map'ten de silebilesin. Map<K, Dugum> düğümü hemen bulur.", "İki yardımcı yaz: cikar(dugum) ve basa(dugum). get ve put'un güncellemesi ikisini art arda çağırır."],
  },
], [
  ["11a1", "List<Integer> üzerinde remove(3) neyi siler?", ["Değeri 3 olanı", "3 numaralı sıradakini"], 1, "Değer için Integer.valueOf(3) ver."],
  ["11a2", "for-each içinde listeden l.remove çağrılırsa?", ["Genellikle ConcurrentModificationException", "Sorunsuz çalışır"], 0, "Iterator'ın kendi remove'u güvenlidir."],
  ["11a3", "Anahtarları sıralı tutan Map?", ["HashMap", "TreeMap", "LinkedHashMap"], 1, "LinkedHashMap ekleme sırasını tutar."],
  ["11a4", "1000 elemanlı sıralı listede ikili arama en çok kaç adım?", ["Yaklaşık 10", "Yaklaşık 500"], 0, "Her adımda yarıya iner, 2 üzeri 10 = 1024."],
  ["11a5", "Tek yönlü zincirde ortadan silmek için hangi düğüm gerekir?", ["Silinecek olandan önceki", "En sondaki"], 0, "Onun next'i değişir."],
]);
}
