// 12. bölge: Akarsu Tahtı. FOP sunumu 08: Optional, stream'ler, dosyalar.
"use strict";
hazirla(11, { enazYan: 3, portre: "akis", yurt: "Akarsu Tahtı'nın fethi", zafer: "On iki ülke, tek sancak. Akarsu Tahtı senin. Köylü olarak girdiğin bu yoldan kral olarak çıkıyorsun." });
{
const U = "import java.util.*;\nimport java.util.function.*;\nimport java.util.stream.*;\n\n";
const F = "import java.io.*;\nimport java.nio.file.*;\nimport java.util.*;\nimport java.util.stream.*;\n\n";
const ASKER = "\nrecord Asker(String ad, String koy, int guc) {\n}\n";
const dongusuz = kaynaktaYok("Döngü yok", /\b(for|while)\b/);
ekle(11, [
  {
    id: "12a1", tur: "ana", ad: "Belki dolu kadeh", ozet: "Optional",
    hikaye: ["Akarsu Tahtı'nda \"yok\" demek ayıptır. Haberciler kapalı bir kadeh getirir: belki dolu, belki boş. Açmadan içemezsin."],
    dersler: [
      D("null yerine Optional", ["Optional<T> içinde ya bir değer vardır ya yoktur. Metodun dönüş tipi böyleyse okuyan, yokluğu düşünmek zorunda kalır.", "of null kabul etmez, ofNullable null'ı boşa çevirir."], "Optional<String> a = Optional.of(\"ada\");\nOptional<String> b = Optional.empty();\nOptional<String> c = Optional.ofNullable(m.get(\"x\"));", "Optional", "Belki değer"),
      D("Güvenli açmak", ["get boşta istisna fırlatır. orElse yedek verir, orElseThrow kendi istisnanı fırlatır, ifPresent yalnızca doluysa çalışır."], "String s = b.orElse(\"yok\");\nString t = b.orElseGet(() -> pahaliHesap());\na.ifPresent(x -> System.out.println(x));", "orElse, ifPresent", "Yoksa şunu ver"),
      D("Açmadan dönüştürmek", ["map doluysa içini çevirir, boşsa boş kalır. filter koşulu tutmayanı boşaltır.", "Çeviren fonksiyon zaten Optional döndürüyorsa map yerine flatMap kullan, yoksa iç içe iki kadeh olur."], "Optional<Integer> n = a.map(x -> x.length());\nOptional<String> u = a.filter(x -> x.length() > 5);\nOptional<Koy> k = bul(\"ada\").flatMap(x -> x.koy());", "map, flatMap", "Dönüştür"),
    ],
    soru: S("Optional.empty().map(x -> x + 1) nedir?", ["1", "Boş Optional", "İstisna"], 1, "Boşta fonksiyon hiç çalışmaz."),
    gorev: "Harita<String, String> kimin komutanı kim olduğunu tutuyor (ad → komutan). static Optional<String> komutan(Map<String, String> m, String ad). static Optional<String> ustKomutan(m, ad): komutanın komutanı. static String unvan(m, ad): komutanı varsa \"ad (KOMUTAN)\", komutan büyük harfle, yoksa \"ad (bağımsız)\". static Optional<Integer> sayi(String s): rakamlardan oluşan artı sayı ise, değilse boş (null da). if ve ? : yalnızca sayi içinde kullanılabilir.",
    baslangic: U + P("Kadeh", "// metotlar\n", "System.out.println(\"Burada dene\");"),
    cozum: U + P("Kadeh", "static Optional<String> komutan(Map<String, String> m, String ad) {\n    return Optional.ofNullable(m.get(ad));\n}\n\nstatic Optional<String> ustKomutan(Map<String, String> m, String ad) {\n    return komutan(m, ad).flatMap(k -> komutan(m, k));\n}\n\nstatic String unvan(Map<String, String> m, String ad) {\n    return ad + \" (\" + komutan(m, ad).map(k -> k.toUpperCase()).orElse(\"bağımsız\") + \")\";\n}\n\nstatic Optional<Integer> sayi(String s) {\n    try {\n        return Optional.of(Integer.parseInt(s)).filter(n -> n > 0 && Character.isDigit(s.charAt(0)));\n    } catch (NumberFormatException e) {\n        return Optional.empty();\n    }\n}", "System.out.println(unvan(Map.of(\"ada\", \"bora\"), \"ada\"));"),
    kontrol: [kaynaktaYok("get() ve isPresent() kullanılmadı", /\.\s*isPresent\s*\(|\.\s*get\s*\(\s*\)/), { ad: "if ve ? : yalnızca sayi içinde", ok: (c) => { const t = maskele(c.src), i = t.search(/Optional\s*<\s*Integer\s*>\s+sayi\s*\(/); let b = t.length, d = 0; if (i >= 0) for (let k = t.indexOf("{", i); k >= 0 && k < t.length; k++) { if (t[k] === "{") d++; if (t[k] === "}" && --d === 0) { b = k; break; } } return !/\bif\b|\?(?!\s*(?:super|extends)\b|\s*>)/.test(i < 0 ? t : t.slice(0, i) + t.slice(b)); } }],
    test: T(`Map<String, String> m = new HashMap<>(); m.put("ada", "bora"); m.put("bora", "cem"); esit("komutan", Optional.of("bora"), () -> Kadeh.komutan(m, "ada")); esit("komutan yok", Optional.empty(), () -> Kadeh.komutan(m, "cem")); esit("ustKomutan", Optional.of("cem"), () -> Kadeh.ustKomutan(m, "ada")); esit("üst yok", Optional.empty(), () -> Kadeh.ustKomutan(m, "bora")); esit("hiç yok", Optional.empty(), () -> Kadeh.ustKomutan(m, "x")); esit("unvan", "ada (BORA)", () -> Kadeh.unvan(m, "ada")); esit("bağımsız", "cem (bağımsız)", () -> Kadeh.unvan(m, "cem")); esit("sayi", Optional.of(42), () -> Kadeh.sayi("42")); esit("sıfır artı değil", Optional.empty(), () -> Kadeh.sayi("0")); esit("eksi", Optional.empty(), () -> Kadeh.sayi("-4")); esit("bozuk", Optional.empty(), () -> Kadeh.sayi("4x")); esit("boş", Optional.empty(), () -> Kadeh.sayi("")); esit("null", Optional.empty(), () -> Kadeh.sayi(null));`),
    ipucu: ["ustKomutan: komutan(m, ad).flatMap(k -> komutan(m, k)).", "sayi için try - catch kullanıp sonra filter(n -> n > 0) ile ele."],
  },
  {
    id: "12a2", tur: "ana", ad: "Akan nehir", ozet: "Stream: filter, map, topla",
    hikaye: ["Racket'teki üç elek burada bir nehre dönüşüyor. Su kaynaktan çıkar, eleklerden geçer, sonunda bir havuzda toplanır."],
    dersler: [
      D("Kaynak, ara adımlar, son adım", ["Stream bir veri akışıdır, listeyi değiştirmez. filter ve map ara adımdır, toList, count, forEach son adımdır.", "Son adım çağrılmadan hiçbir şey çalışmaz. Bir stream yalnızca bir kez tüketilir."], "List<String> r = l.stream()\n    .filter(a -> a.guc() > 5)\n    .map(a -> a.ad())\n    .toList();", "Stream, terminale Operation", "Akış, son işlem"),
      D("Sayı akışları", ["mapToInt bir IntStream verir. Orada sum, max, average hazırdır. max ve average Optional türünde döner, çünkü akış boş olabilir."], "int t = l.stream().mapToInt(Asker::guc).sum();\nint e = l.stream().mapToInt(Asker::guc).max().orElse(0);\nint k = IntStream.rangeClosed(1, 5).sum();   // 15", "IntStream", "Tam sayı akışı"),
      D("Sırala, kes, sor", ["sorted, distinct, limit, skip ara adımdır. anyMatch, allMatch, findFirst cevap bulunca akışı durdurur.", "Boş akışta allMatch true, anyMatch false verir."], "Optional<Asker> enGuclu = l.stream()\n    .max(Comparator.comparing(Asker::guc));\nboolean b = l.stream().allMatch(a -> a.guc() > 0);", "sorted, allMatch", "Sırala, hepsi mi"),
    ],
    soru: S("l.stream().filter(x -> x > 3); satırı tek başına ne yapar?", ["l'den küçükleri siler", "Hiçbir şey"], 1, "Son adım yok, akış başlamaz."),
    gorev: "record Asker(ad, koy, guc) verildi. Döngüsüz: static List<String> gucluler(List<Asker> l, int esik): gücü eşikten az olmayanların adları, güçlüden zayıfa, eşitse ada göre. static double ortalama(List<Asker> l): boşta 0. static Optional<String> enUzunAd(List<Asker> l): eşitlikte listede önce gelen. static List<String> koyler(List<Asker> l): tekrarsız, alfabetik. static int kareToplam(int n): 1² + ... + n².",
    baslangic: U + P("Nehir", "// metotlar\n", "System.out.println(\"Burada dene\");") + ASKER,
    cozum: U + P("Nehir", "static List<String> gucluler(List<Asker> l, int esik) {\n    return l.stream()\n        .filter(a -> a.guc() >= esik)\n        .sorted(Comparator.comparing(Asker::guc).reversed().thenComparing(Asker::ad))\n        .map(Asker::ad)\n        .toList();\n}\n\nstatic double ortalama(List<Asker> l) {\n    return l.stream().mapToInt(Asker::guc).average().orElse(0);\n}\n\nstatic Optional<String> enUzunAd(List<Asker> l) {\n    return l.stream().map(Asker::ad).reduce((a, b) -> b.length() > a.length() ? b : a);\n}\n\nstatic List<String> koyler(List<Asker> l) {\n    return l.stream().map(Asker::koy).distinct().sorted().toList();\n}\n\nstatic int kareToplam(int n) {\n    return IntStream.rangeClosed(1, n).map(x -> x * x).sum();\n}", "System.out.println(kareToplam(3));") + ASKER,
    kontrol: [dongusuz],
    test: T(`List<Asker> l = List.of(new Asker("Zeki", "Ova", 9), new Asker("Ada", "Dağ", 5), new Asker("Bora", "Ova", 9), new Asker("Cem", "Ada", 4)); esit("gucluler", List.of("Bora", "Zeki", "Ada"), () -> Nehir.gucluler(l, 5)); esit("kimse yok", List.of(), () -> Nehir.gucluler(l, 10)); esit("ortalama", 6.75, () -> Nehir.ortalama(l)); esit("ortalama boş", 0.0, () -> Nehir.ortalama(List.of())); esit("en uzun ad", Optional.of("Zeki"), () -> Nehir.enUzunAd(l)); esit("en uzun boş", Optional.empty(), () -> Nehir.enUzunAd(List.of())); esit("koyler", List.of("Ada", "Dağ", "Ova"), () -> Nehir.koyler(l)); esit("kareToplam", 55, () -> Nehir.kareToplam(5)); esit("kareToplam 0", 0, () -> Nehir.kareToplam(0));`),
    ipucu: ["Sıralama adları almadan önce olmalı, sonra güce bakamazsın.", "enUzunAd: max eşitlikte sonuncuyu verebilir. reduce((a, b) -> b.length() > a.length() ? b : a) ilkini tutar."],
    cirak: S("Önce map(Asker::ad) sonra güce göre sıralasam olur mu?", ["Olmaz, akışta artık yalnızca adlar var", "Olur, stream eskisini hatırlar"], 0, "Her adım yalnızca bir öncekinin çıktısını görür."),
  },
  {
    id: "12y1", tur: "yan", sonra: "12a2", ad: "Tembel nehir", ozet: "Hangi sırayla akar?", altin: 240, tip: "oku",
    hikaye: ["Nehir tembeldir. Gerekmeyen hiçbir damlayı akıtmaz."],
    tekrar: ["Her eleman bütün eleklerden geçer, sonra sıradaki eleman başlar.", "Cevap bulununca akış durur."],
    gorev: "Ekrana ne yazar?",
    kod: `StringBuilder s = new StringBuilder();
int r = List.of(1, 4, 6, 8).stream()
    .filter(x -> { s.append("f").append(x); return x % 2 == 0; })
    .map(x -> { s.append("m").append(x); return x * 10; })
    .filter(x -> x > 50)
    .findFirst()
    .orElse(0);
System.out.println(s + " " + r);`, tahmin: "f1f4m4f6m6 60",
    ipucu: ["1 ilk elekte kalır. 4 map'e geçer ama 40, son elekten geçemez.", "6 bütün eleklerden geçer, findFirst durur. 8'e hiç bakılmaz."],
  },
  {
    id: "12y2", tur: "yan", sonra: "12a2", ad: "Eski kanal", ozet: "Döngüyü stream yap", altin: 245,
    hikaye: ["Kraliyet arşivinin son dosyası: iç içe döngülerle kazılmış eski bir kanal. Su akıyor ama kimse nereye aktığını okuyamıyor."],
    tekrar: ["flatMap her elemandan bir akış alır ve hepsini tek akışa döker.", "Önce davranışı anla, sonra her if'i bir filter'a çevir."],
    gorev: "rapor metodunu döngüsüz, tek stream zinciriyle yeniden yaz. Davranışı aynı kalsın: bütün satırlardaki kelimelerden 3 harften uzun olanlar, küçük harfe çevrilmiş, tekrarsız, alfabetik, ilk 3'ü, aralarında \" < \".",
    baslangic: U + P("Kanal", "static String rapor(List<String> satirlar) {\n    List<String> k = new ArrayList<>();\n    for (String s : satirlar) {\n        for (String w : s.split(\" \")) {\n            if (w.length() > 3) {\n                String y = w.toLowerCase();\n                if (!k.contains(y)) {\n                    k.add(y);\n                }\n            }\n        }\n    }\n    Collections.sort(k);\n    String r = \"\";\n    for (int i = 0; i < k.size() && i < 3; i++) {\n        if (i > 0) {\n            r += \" < \";\n        }\n        r += k.get(i);\n    }\n    return r;\n}", "System.out.println(rapor(List.of(\"Nehir akar su durur\", \"nehir Taht bekler\")));"),
    cozum: U + P("Kanal", "static String rapor(List<String> satirlar) {\n    return satirlar.stream()\n        .flatMap(s -> Arrays.stream(s.split(\" \")))\n        .filter(w -> w.length() > 3)\n        .map(String::toLowerCase)\n        .distinct()\n        .sorted()\n        .limit(3)\n        .collect(Collectors.joining(\" < \"));\n}", "System.out.println(rapor(List.of(\"Nehir akar su durur\", \"nehir Taht bekler\")));"),
    kontrol: [cikti(() => "akar < bekler < durur", "Çıktı aynı kaldı"), dongusuz],
    test: T(`esit("boş", "", () -> Kanal.rapor(List.of())); esit("tek", "kale", () -> Kanal.rapor(List.of("Kale kale KALE su"))); esit("ilk 3", "aaaa < bbbb < cccc", () -> Kanal.rapor(List.of("dddd cccc", "bbbb aaaa")));`),
    ipucu: ["flatMap(s -> Arrays.stream(s.split(\" \"))) bütün kelimeleri tek akışa döker.", "Son adım: collect(Collectors.joining(\" < \"))"],
  },
  {
    id: "12a3", tur: "ana", ad: "Havuzlar", ozet: "collect ve gruplama",
    hikaye: ["Nehrin sonunda tek bir havuz yok. Suyu köylere, güce, renge göre ayrı havuzlara bölebilirsin."],
    dersler: [
      D("Collectors", ["collect akışı bir kapta toplar. joining yazıları birleştirir, toMap çiftlerden Map kurar. toMap aynı anahtarı iki kez görürse istisna fırlatır."], "String s = l.stream().map(Asker::ad)\n    .collect(Collectors.joining(\", \", \"[\", \"]\"));\nMap<String, Integer> m = l.stream()\n    .collect(Collectors.toMap(Asker::ad, Asker::guc));", "Collectors", "Toplayıcılar"),
      D("groupingBy", ["Elemanları bir anahtara göre listelere ayırır. İkinci parametre her grupla ne yapılacağını söyler. Sıralı Map istersen araya TreeMap::new koy."], "Map<String, List<Asker>> g = l.stream()\n    .collect(Collectors.groupingBy(Asker::koy));\nMap<String, Long> n = l.stream()\n    .collect(Collectors.groupingBy(\n        Asker::koy, TreeMap::new, Collectors.counting()));", "groupingBy", "Gruplama"),
      D("Her grupla ne yapılsın?", ["groupingBy'ın son parametresi grubu özetler: counting sayar, summingInt bir niteliği toplar, mapping önce dönüştürür.", "partitioningBy bir koşula göre ikiye ayırır. Sonuçta true ve false anahtarlarının ikisi de her zaman bulunur."], "Map<String, Integer> boy = l.stream()\n    .collect(Collectors.groupingBy(\n        Asker::koy, Collectors.summingInt(a -> a.ad().length())));\nMap<Boolean, List<Asker>> g = l.stream()\n    .collect(Collectors.partitioningBy(a -> a.guc() > 5));", "summingInt, partitioningBy", "Topla, ikiye ayır"),
      D("reduce: fold'un Java hâli", ["reduce(başlangıç, birleştir) hep aynı türde birleştirir. Başlangıç değeri etkisiz olmalı: toplamada 0, çarpmada 1."], "int t = Stream.of(1, 2, 3).reduce(0, (a, b) -> a + b);\nOptional<Integer> e = Stream.of(1, 2, 3).reduce(Integer::max);", "reduce", "İndirgeme"),
    ],
    soru: S("groupingBy(Asker::koy) sonucunda hiç askeri olmayan köy bulunur mu?", ["Evet, boş listeyle", "Hayır"], 1, "Gruplar yalnızca görülen anahtarlardan doğar."),
    gorev: "Döngüsüz: static Map<String, Integer> koyGucu(List<Asker> l): köy → toplam güç, köyler alfabetik. static Map<Boolean, Long> ayir(List<Asker> l, int esik): true → eşikten az olmayanların sayısı, false → ötekiler; ikisi de her zaman bulunur. static Optional<String> enGucluKoy(List<Asker> l): toplamı en yüksek, eşitlikte alfabede önce gelen. static Map<String, String> temsilci(List<Asker> l): köy → en güçlü askerinin adı, eşitlikte listede önce gelen, köyler alfabetik.",
    baslangic: U + P("Havuz", "// metotlar\n", "System.out.println(\"Burada dene\");") + ASKER,
    cozum: U + P("Havuz", "static Map<String, Integer> koyGucu(List<Asker> l) {\n    return l.stream().collect(Collectors.groupingBy(\n        Asker::koy, TreeMap::new, Collectors.summingInt(Asker::guc)));\n}\n\nstatic Map<Boolean, Long> ayir(List<Asker> l, int esik) {\n    return l.stream().collect(Collectors.partitioningBy(a -> a.guc() >= esik, Collectors.counting()));\n}\n\nstatic Optional<String> enGucluKoy(List<Asker> l) {\n    Map<String, Integer> m = koyGucu(l);\n    return m.keySet().stream().reduce((a, b) -> m.get(b) > m.get(a) ? b : a);\n}\n\nstatic Map<String, String> temsilci(List<Asker> l) {\n    return l.stream()\n        .collect(Collectors.toMap(Asker::koy, a -> a, (a, b) -> b.guc() > a.guc() ? b : a, TreeMap::new))\n        .entrySet().stream()\n        .collect(Collectors.toMap(e -> e.getKey(), e -> e.getValue().ad(), (a, b) -> a, TreeMap::new));\n}", "System.out.println(koyGucu(List.of(new Asker(\"Ada\", \"Ova\", 5))));") + ASKER,
    kontrol: [dongusuz],
    test: T(`List<Asker> l = List.of(new Asker("Zeki", "Ova", 900), new Asker("Ada", "Dağ", 1000), new Asker("Bora", "Ova", 100), new Asker("Cem", "Ada", 4), new Asker("Can", "Ada", 4)); esit("koyGucu", "{Ada=8, Dağ=1000, Ova=1000}", () -> Havuz.koyGucu(l).toString()); esit("ayir", Map.of(true, 3L, false, 2L), () -> Havuz.ayir(l, 100)); esit("ayir boş", Map.of(true, 0L, false, 0L), () -> Havuz.ayir(List.of(), 1)); esit("en güçlü, eşitlik", Optional.of("Dağ"), () -> Havuz.enGucluKoy(l)); esit("en güçlü boş", Optional.empty(), () -> Havuz.enGucluKoy(List.of())); esit("temsilci", "{Ada=Cem, Dağ=Ada, Ova=Zeki}", () -> Havuz.temsilci(l).toString());`),
    ipucu: ["Toplam güç: Collectors.summingInt(Asker::guc). İkiye ayırmak: Collectors.partitioningBy(koşul, Collectors.counting()).", "toMap'e üçüncü parametre olarak çakışmada kimin kalacağını verebilirsin: (a, b) -> b.guc() > a.guc() ? b : a, dördüncüsü TreeMap::new."],
  },
  {
    id: "12a4", tur: "ana", ad: "Sonu olmayan nehir", ozet: "iterate, generate, takeWhile",
    hikaye: ["Tahtın altından çıkan nehrin sonu yoktur. Bütününü içmeye kalkarsan boğulursun, bir testi doldurursan yaşarsın."],
    dersler: [
      D("Sonsuz akış", ["iterate(ilk, adım) bir öncekinden sonrakini üretir. generate her seferinde Supplier'ı çağırır.", "Tembel olduğu için sorun olmaz, yeter ki limit ya da takeWhile bir yerde durdursun."], "List<Integer> l = Stream.iterate(1, x -> x * 2)\n    .limit(5)\n    .toList();   // [1, 2, 4, 8, 16]", "Unendlicher Stream", "Sonsuz akış"),
      D("limit nereye konur?", ["filter'dan önceki limit kaynaktan alınanı, sonraki limit geçenleri sayar. sorted sonsuz akışta asla bitmez, çünkü hepsini görmek ister."], "IntStream.iterate(1, x -> x + 1)\n    .filter(x -> x % 7 == 0)\n    .limit(3)            // 7, 14, 21\n    .forEach(x -> System.out.println(x));", "takeWhile, limit", "Tuttuğu sürece al"),
      D("İki değer taşımak", ["Sonraki değer önceki ikiye bağlıysa akışta bir çift (record ya da dizi) taşı, sonunda map ile istediğini seç."], "record Cift(int a, int b) { }\nStream.iterate(new Cift(1, 3), c -> new Cift(c.b(), c.a() + c.b()))\n    .map(Cift::a)\n    .limit(4)\n    .toList();   // [1, 3, 4, 7]", "Zustand im Stream", "Akışta durum"),
    ],
    soru: S("Stream.iterate(1, x -> x + 1).filter(x -> x < 5).toList() ne yapar?", ["[1, 2, 3, 4] verir", "Hiç bitmez"], 1, "filter durdurmaz, yalnızca eler. takeWhile gerekir."),
    gorev: "Döngüsüz: static List<Integer> asallar(int n): ilk n asal sayı. static List<Long> fibonacci(long sinir): 0, 1, 1, 2, 3... sınırdan büyük olmayanlar (sinir >= 0). static int collatz(int x): x 1 olana kadar kaç adım (çiftse yarısı, tekse 3x + 1); x >= 1, ara değerler int'e sığmayabilir. static <T> Stream<T> dongu(List<T> l): listeyi başa sararak sonsuza dek verir, boş listede boş akış.",
    baslangic: U + P("Sonsuz", "// metotlar\n", "System.out.println(\"Burada dene\");"),
    cozum: U + P("Sonsuz", "static boolean asal(int x) {\n    return x > 1 && IntStream.rangeClosed(2, (int) Math.sqrt(x)).noneMatch(b -> x % b == 0);\n}\n\nstatic List<Integer> asallar(int n) {\n    return Stream.iterate(2, x -> x + 1).filter(x -> asal(x)).limit(n).toList();\n}\n\nstatic List<Long> fibonacci(long sinir) {\n    return Stream.iterate(new long[] {0, 1}, c -> new long[] {c[1], c[0] + c[1]})\n        .map(c -> c[0])\n        .takeWhile(x -> x <= sinir)\n        .toList();\n}\n\nstatic int collatz(int x) {\n    return (int) LongStream.iterate(x, y -> y % 2 == 0 ? y / 2 : 3 * y + 1)\n        .takeWhile(y -> y != 1)\n        .count();\n}\n\nstatic <T> Stream<T> dongu(List<T> l) {\n    return l.isEmpty() ? Stream.empty() : Stream.iterate(0, i -> (i + 1) % l.size()).map(i -> l.get(i));\n}", "System.out.println(asallar(5));"),
    kontrol: [dongusuz],
    test: T(`esit("asallar", List.of(2, 3, 5, 7, 11, 13), () -> Sonsuz.asallar(6)); esit("hiç asal", List.of(), () -> Sonsuz.asallar(0)); esit("1000. asal", 7919, () -> Sonsuz.asallar(1000).get(999)); esit("fibonacci 8", List.of(0L, 1L, 1L, 2L, 3L, 5L, 8L), () -> Sonsuz.fibonacci(8)); esit("fibonacci 0", List.of(0L), () -> Sonsuz.fibonacci(0)); esit("büyük fibonacci", 86267571272L, () -> Sonsuz.fibonacci(100000000000L).get(54)); esit("collatz 1", 0, () -> Sonsuz.collatz(1)); esit("collatz 6", 8, () -> Sonsuz.collatz(6)); esit("collatz 113383", 247, () -> Sonsuz.collatz(113383)); esit("dongu", List.of("a", "b", "a", "b", "a"), () -> Sonsuz.dongu(List.of("a", "b")).limit(5).toList()); esit("dongu boş", 0L, () -> Sonsuz.dongu(List.of()).count());`),
    ipucu: ["asal: 2'den kareköke kadar noneMatch ile böleni olmayanı ara. fibonacci: akışta iki sayı taşı.", "collatz için LongStream.iterate(...).takeWhile(y -> y != 1).count(). dongu: sıra numaralarını (i + 1) % l.size() ile döndür."],
  },
  {
    id: "12y3", tur: "yan", sonra: "12a4", ad: "Taşkın", ozet: "Casus bendi yıkmış", altin: 245, casus: true,
    hikaye: ["Casus nehrin bentlerini oynatmış. Biri hiç durmuyor, biri iki kez içilmek isteniyor, biri yanlış yerde kesiyor."],
    tekrar: ["Tüketilmiş stream ikinci kez kullanılamaz.", "sorted, sonsuz akıştan önce değil limit'ten sonra gelmeli."],
    gorev: "kucukKareler(sinir): sınırdan küçük kareler 1, 4, 9... ozet(List<Integer> l): \"en küçük-en büyük\", boşta \"yok\". ilkTekler(List<Integer> l, int n): listedeki ilk n TEK sayı, küçükten büyüğe. Üç hatayı düzelt.",
    baslangic: U + P("Bent", "static List<Integer> kucukKareler(int sinir) {\n    return Stream.iterate(1, x -> x + 1).map(x -> x * x).filter(x -> x < sinir).toList();\n}\n\nstatic String ozet(List<Integer> l) {\n    Stream<Integer> s = l.stream();\n    if (l.isEmpty()) {\n        return \"yok\";\n    }\n    return s.min(Comparator.naturalOrder()).get() + \"-\" + s.max(Comparator.naturalOrder()).get();\n}\n\nstatic List<Integer> ilkTekler(List<Integer> l, int n) {\n    return l.stream().sorted().limit(n).filter(x -> x % 2 == 1).toList();\n}", "System.out.println(ozet(List.of(4, 1, 9)));"),
    cozum: U + P("Bent", "static List<Integer> kucukKareler(int sinir) {\n    return Stream.iterate(1, x -> x + 1).map(x -> x * x).takeWhile(x -> x < sinir).toList();\n}\n\nstatic String ozet(List<Integer> l) {\n    if (l.isEmpty()) {\n        return \"yok\";\n    }\n    return l.stream().min(Comparator.naturalOrder()).get() + \"-\" + l.stream().max(Comparator.naturalOrder()).get();\n}\n\nstatic List<Integer> ilkTekler(List<Integer> l, int n) {\n    return l.stream().filter(x -> x % 2 != 0).limit(n).sorted().toList();\n}", "System.out.println(ozet(List.of(4, 1, 9)));"),
    kontrol: [cikti(() => "1-9")],
    test: T(`esit("kareler", List.of(1, 4, 9), () -> Bent.kucukKareler(16)); esit("hiç kare", List.of(), () -> Bent.kucukKareler(1)); esit("özet boş", "yok", () -> Bent.ozet(List.of())); esit("özet tek", "7-7", () -> Bent.ozet(List.of(7))); esit("ilk tekler", List.of(5, 9), () -> Bent.ilkTekler(List.of(2, 9, 4, 5, 1), 2)); esit("eksi tekler", List.of(-3), () -> Bent.ilkTekler(List.of(-3, 2), 5));`),
    ipucu: ["filter durdurmaz, takeWhile durdurur. Her soru için listeden yeni bir stream aç.", "İlk n tek: önce ele, sonra limit, en son sırala. Eksi sayılarda x % 2 -1 olabilir."],
  },
  {
    id: "12a5", tur: "ana", ad: "Suya yazılan defter", ozet: "Dosya okumak ve yazmak",
    hikaye: ["Program kapanınca bellektekiler uçar gider. Krallığın kalıcı olması için kayıtları dosyaya yazmalısın.", "Buradaki dosyalar oyunun kendi belleğinde açılır, cihazındaki dosyalara dokunmaz."],
    dersler: [
      D("Satır satır okumak", ["BufferedReader readLine ile bir satır verir, dosya bitince null döner. try-with-resources dosyayı kapatır.", "Dosya işlemleri IOException fırlatabilir, bu checked bir istisnadır."], "try (BufferedReader r = new BufferedReader(new FileReader(\"kayit.txt\"))) {\n    String s = r.readLine();\n    while (s != null) {\n        System.out.println(s);\n        s = r.readLine();\n    }\n}", "BufferedReader, FileReader", "Tamponlu okuyucu"),
      D("Yazmak", ["FileWriter var olan dosyayı siler ve baştan yazar. İkinci parametre true ise sonuna ekler. write satır sonunu kendisi koymaz."], "try (Writer w = new FileWriter(\"kayit.txt\")) {\n    w.write(\"Ada;5\\n\");\n}", "FileWriter", "Dosya yazıcı"),
      D("Kısa yol: Files", ["Files bütün işi tek satırda yapar. Files.lines bir stream verir ve kapatılması gerekir, yani try içinde açılır."], "Path p = Path.of(\"kayit.txt\");\nList<String> l = Files.readAllLines(p);\nFiles.write(p, List.of(\"Ada;5\", \"Bora;7\"));\ntry (Stream<String> s = Files.lines(p)) {\n    long n = s.count();\n}", "Files, Path", "Dosya yardımcıları"),
    ],
    soru: S("new FileWriter(\"kayit.txt\") var olan dosyaya ne yapar?", ["Sonuna ekler", "İçini boşaltıp baştan yazar"], 1, "Eklemek için ikinci parametre true olmalı."),
    gorev: "record Asker(String ad, int guc). static void kaydet(Path p, List<Asker> l) throws IOException: her satıra \"ad;guc\". static List<Asker> yukle(Path p) throws IOException: dosya yoksa boş liste; boş ve bozuk satırlar (tam iki parça değil, güç sayı değil) atlanır; satır başı ve sonu boşlukları önemsiz. static int ekle(Path p, Asker a) throws IOException: var olanları silmeden sona ekler, dosyadaki toplam geçerli asker sayısını döndürür. Path'i Path.of(\"kayit.txt\") ile dene.",
    baslangic: F + P("Defter", "// metotlar\n", "System.out.println(\"Burada dene\");") + "\nrecord Asker(String ad, int guc) {\n}\n",
    cozum: F + P("Defter", "static void kaydet(Path p, List<Asker> l) throws IOException {\n    Files.write(p, l.stream().map(a -> a.ad() + \";\" + a.guc()).toList());\n}\n\nstatic List<Asker> yukle(Path p) throws IOException {\n    List<Asker> l = new ArrayList<>();\n    if (!Files.exists(p)) {\n        return l;\n    }\n    for (String s : Files.readAllLines(p)) {\n        String[] d = s.trim().split(\";\", -1);\n        if (d.length == 2) {\n            try {\n                l.add(new Asker(d[0], Integer.parseInt(d[1])));\n            } catch (NumberFormatException e) {\n                // bozuk satır, atla\n            }\n        }\n    }\n    return l;\n}\n\nstatic int ekle(Path p, Asker a) throws IOException {\n    try (Writer w = new FileWriter(p.toFile(), true)) {\n        w.write(a.ad() + \";\" + a.guc() + \"\\n\");\n    }\n    return yukle(p).size();\n}", "System.out.println(\"tamam\");").replace("public static void main(String[] args) {", "public static void main(String[] args) throws IOException {") + "\nrecord Asker(String ad, int guc) {\n}\n",
    test: T(`Path p = Files.createTempDirectory("krallik").resolve("k.txt"); try { esit("dosya yok", List.of(), () -> Defter.yukle(p)); Asker a = new Asker("Ada", 5), b = new Asker("Bora", -7); Defter.kaydet(p, List.of(a, b)); esit("satırlar", List.of("Ada;5", "Bora;-7"), () -> Files.readAllLines(p)); esit("yukle", List.of(a, b), () -> Defter.yukle(p)); esit("ekle", 3, () -> Defter.ekle(p, new Asker("Cem", 1))); esit("eskiler duruyor", "Ada", () -> Defter.yukle(p).get(0).ad()); Defter.kaydet(p, List.of(b)); esit("kaydet baştan yazar", List.of(b), () -> Defter.yukle(p)); Files.write(p, List.of("", "  Ada;5  ", "x", "a;b;c", "Cem;beş", "Bora;-7", ";;")); esit("bozuk satırlar", List.of(a, b), () -> Defter.yukle(p)); Defter.kaydet(p, List.of()); esit("boş kayıt", List.of(), () -> Defter.yukle(p)); } finally { Files.deleteIfExists(p); Files.deleteIfExists(p.getParent()); }`),
    ipucu: ["Dosya var mı: Files.exists(p). Her satırı trim edip split(\";\") ile böl, parça sayısına bak.", "Sona eklemek: new FileWriter(p.toFile(), true). Satır sonunu kendin yaz."],
  },
  {
    id: "12y4", tur: "yan", sonra: "12a5", ad: "Son sınav provası", ozet: "Her bölgeden bir parça", altin: 260, tip: "oku",
    hikaye: ["Tahtın önünde son bir kâğıt duruyor. İçinde yolculuğunun her durağından bir iz var."],
    tekrar: ["Static ile dinamik tipi, static sayacı, finally'yi ve tembel akışı hatırla.", "Acele etme, her satırda değişkenleri kâğıda yaz."],
    gorev: "Ekrana ne yazar?",
    kod: `class A {
    static int n = 0;
    A() { n++; }
    int f(int x) { return x + n; }
}
class B extends A {
    int f(int x) { return super.f(x) * 2; }
}

A a = new B();
A b = new A();
int t = 0;
try {
    t = a.f(3);
    Object o = b;
    B c = (B) o;
    t += 100;
} catch (ClassCastException e) {
    t += b.f(1);
} finally {
    t++;
}
int u = Stream.iterate(t, x -> x / 2).takeWhile(x -> x > 1).mapToInt(x -> x).sum();
System.out.println(t + " " + u);`, tahmin: "14 24",
    dene: { uye: "static class A { static int n = 0; A() { n++; } int f(int x) { return x + n; } } static class B extends A { int f(int x) { return super.f(x) * 2; } }", ana: `A a = new B(); A b = new A(); int t = 0; try { t = a.f(3); Object o = b; B c = (B) o; t += 100; } catch (ClassCastException e) { t += b.f(1); } finally { t++; } int u = Stream.iterate(t, x -> x / 2).takeWhile(x -> x > 1).mapToInt(x -> x).sum(); System.out.println(t + " " + u);` },
    ipucu: ["İki nesne kuruldu, n = 2. a.f(3) = (3 + 2) * 2. Cast başarısız, b.f(1) = 3, finally bir ekler.", "t = 14. Akış: 14, 7, 3 (sonra 1 durdurur)."],
  },
  {
    id: "12b", tur: "boss", ad: "Yüce Kral Akış", ozet: "Son tahtı fethet",
    hikaye: ["Buraya kadar on bir krallık aştın. Benim sorum tek: Bütün bir ülkeyi ham satırlardan okuyup yönetebilir misin?", "Dosyadan gelen her satır bir haber. Bozuk olanı ayır, doğruyu akıt, sonunda tahtın hükmünü yaz."],
    tekrar: ["1. Haber: köy, tür (enum) ve miktar. Bozuk satır kendi istisnanı fırlatır.", "2. Okuma: bozuk satırlar sayılır ama iş durmaz.", "3. Raporlar: stream'ler ve gruplama.", "4. Hüküm: Optional ile en zengin köy, dosyaya yazılan özet."],
    gorev: "enum Tur { HASAT, VERGI, YAGMA }. record Haber(String koy, Tur tur, int miktar) ve static Haber coz(String satir) throws HaberException (checked): \"köy,TUR,miktar\"; parçalar trimlenir, tür küçük harfle de olabilir; köy boş, tür bilinmiyor, miktar sayı değil ya da < 0 ya da tam üç parça değilse HaberException(satir). int etki(): HASAT +miktar, ötekiler -miktar. class Taht: Taht(Path p) throws IOException dosyayı okur, boş satırlar atlanır; int bozuk(); Map<String, Integer> hazineler(): köy → etkiler toplamı, alfabetik; Optional<String> enZengin(): eşitlikte alfabede önce; Map<Tur, Integer> toplamlar(): her tür için miktar toplamı, hiç yoksa 0; void yaz(Path p) throws IOException: \"köy=hazine\" satırları, hazinesi çoktan aza, eşitse alfabetik, son satır \"bozuk=n\". İçinde döngü en çok bir kez.",
    baslangic: F + P("Son", "", "System.out.println(\"Tur, HaberException, Haber, Taht\");") + "\nenum Tur {\n    HASAT, VERGI, YAGMA\n}\n\nclass Taht {\n    \n}\n",
    cozum: F + P("Son", "", "System.out.println(\"tamam\");") + `
enum Tur {
    HASAT, VERGI, YAGMA
}

class HaberException extends Exception {
    HaberException(String satir) {
        super(satir);
    }
}

record Haber(String koy, Tur tur, int miktar) {
    static Haber coz(String satir) throws HaberException {
        String[] d = satir.split(",", -1);
        if (d.length != 3 || d[0].isBlank()) {
            throw new HaberException(satir);
        }
        try {
            int n = Integer.parseInt(d[2].trim());
            if (n < 0) {
                throw new HaberException(satir);
            }
            return new Haber(d[0].trim(), Tur.valueOf(d[1].trim().toUpperCase(Locale.ROOT)), n);
        } catch (IllegalArgumentException e) {
            throw new HaberException(satir);
        }
    }

    int etki() {
        return tur == Tur.HASAT ? miktar : -miktar;
    }
}

class Taht {
    private final List<Haber> haberler = new ArrayList<>();
    private int bozuk = 0;

    Taht(Path p) throws IOException {
        for (String s : Files.readAllLines(p)) {
            if (s.isBlank()) {
                continue;
            }
            try {
                haberler.add(Haber.coz(s));
            } catch (HaberException e) {
                bozuk++;
            }
        }
    }

    int bozuk() {
        return bozuk;
    }

    Map<String, Integer> hazineler() {
        return haberler.stream().collect(Collectors.groupingBy(
            Haber::koy, TreeMap::new, Collectors.summingInt(Haber::etki)));
    }

    private Stream<Map.Entry<String, Integer>> siraliKoyler() {
        return hazineler().entrySet().stream()
            .sorted((a, b) -> Integer.compare(b.getValue(), a.getValue()));
    }

    Optional<String> enZengin() {
        return siraliKoyler().map(e -> e.getKey()).findFirst();
    }

    Map<Tur, Integer> toplamlar() {
        return Arrays.stream(Tur.values()).collect(Collectors.toMap(t -> t,
            t -> haberler.stream().filter(h -> h.tur() == t).mapToInt(Haber::miktar).sum()));
    }

    void yaz(Path p) throws IOException {
        Stream<String> koyler = siraliKoyler().map(e -> e.getKey() + "=" + e.getValue());
        Files.write(p, Stream.concat(koyler, Stream.of("bozuk=" + bozuk)).toList());
    }
}
`,
    kontrol: [kaynakta("Haber bir record", /\brecord\s+Haber\b/), kaynakta("Stream kullanıldı", /\.\s*stream\s*\(/), { ad: "En çok bir döngü", ok: (c) => say(temiz(c.src), /\b(for|while)\b/g) <= 1 }],
    test: T(`Path d = Files.createTempDirectory("taht"), p = d.resolve("h.txt"), q = d.resolve("o.txt"); try { esit("coz", new Haber("Ova", Tur.VERGI, 5), () -> Haber.coz(" Ova , vergi, 5 ")); esit("etki hasat", 7, () -> new Haber("a", Tur.HASAT, 7).etki()); esit("etki yağma", -7, () -> new Haber("a", Tur.YAGMA, 7).etki()); for (String b : new String[] {"Ova,VERGI", "Ova,VERGI,5,6", ",VERGI,5", " ,VERGI,5", "Ova,DANS,5", "Ova,VERGI,x", "Ova,VERGI,-1", ""}) firlat("bozuk \\"" + b + "\\"", HaberException.class, b, () -> Haber.coz(b)); dogru("HaberException checked", () -> !RuntimeException.class.isAssignableFrom(HaberException.class));
Files.write(p, List.of("Ova,HASAT,900", "", "Liman,HASAT,1000", "Ova,yagma,200", "bozuk satır", "Dağ,HASAT,700", "   ", "Ada,VERGI,30", "Ada,VERGI,x", "Liman,YAGMA,300")); Taht t = new Taht(p); esit("bozuk", 2, () -> t.bozuk()); esit("hazineler", "{Ada=-30, Dağ=700, Liman=700, Ova=700}", () -> t.hazineler().toString()); esit("en zengin, eşitlik", Optional.of("Dağ"), () -> t.enZengin()); esit("toplamlar", Map.of(Tur.HASAT, 2600, Tur.VERGI, 30, Tur.YAGMA, 500), () -> t.toplamlar()); t.yaz(q); esit("özet dosyası", List.of("Dağ=700", "Liman=700", "Ova=700", "Ada=-30", "bozuk=2"), () -> Files.readAllLines(q)); Files.write(p, List.of()); Taht b = new Taht(p); esit("boş ülke", Optional.empty(), () -> b.enZengin()); esit("boş toplamlar", Map.of(Tur.HASAT, 0, Tur.VERGI, 0, Tur.YAGMA, 0), () -> b.toplamlar()); b.yaz(q); esit("boş özet", List.of("bozuk=0"), () -> Files.readAllLines(q)); firlat("dosya yok", IOException.class, null, () -> new Taht(d.resolve("yok"))); } finally { Files.deleteIfExists(p); Files.deleteIfExists(q); Files.deleteIfExists(d); }`),
    ipucu: ["Önce Haber.coz'u bitir. Tur.valueOf bilinmeyen adda IllegalArgumentException fırlatır, NumberFormatException da onun alt sınıfıdır, ikisini tek catch yakalar.", "TreeMap alfabetik gezdiği ve sorted kararlı olduğu için yalnızca hazineye göre ters sıralamak yeter. toplamlar'ı Tur.values() üzerinden kur."],
  },
], [
  ["12a1", "Optional döndüren bir fonksiyonu Optional üzerinde uygularken?", ["map", "flatMap"], 1, "map iç içe Optional üretir."],
  ["12a2", "Boş akışta allMatch ne verir?", ["true", "false"], 0, "Koşulu bozan eleman yok."],
  ["12a3", "groupingBy sonucu hangi türdür?", ["List", "Map"], 1, "Anahtardan gruba."],
  ["12a4", "Sonsuz akışı hangisi durdurur?", ["filter", "limit", "map"], 1, "filter elemeyi hiç bırakmaz."],
  ["12a5", "readLine dosya bitince ne döndürür?", ["Boş String", "null"], 1, "Boş satır \"\" verir, bitiş null."],
]);
}
