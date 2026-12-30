// Ders ve görev içeriği. Sıra, FOP ders sunumlarının sırasını izler.
"use strict";

const BOLGELER = [
  { ad: "Meşe Köyü", ders: "01a", konu: "İlk adımlar", konular: ["Robot komutları", "Döngüler", "Değişken ve aritmetik", "Yazım kuralları"], bey: "Haydut Kargan", portre: "kargan", yurt: "Meşe Köyü'nün kurtuluşu", garnizon: 20, odul: 150, rutbe: "Muhafız", zafer: "Haydut Kargan kaçtı, haydutlardan 10'u ordunu görünce saf değiştirdi.", hazir: true },
  { ad: "Taşgeçit", ders: "01b", konu: "Java'nın temelleri", konular: ["İç içe döngüler", "if ve koşullar", "İlkel tipler", "Tip dönüşümü"], bey: "Gümrükçü Morva", portre: "morva", yurt: "Taşgeçit'in fethi", garnizon: 70, odul: 250, enazYan: 4, rutbe: "Çavuş", zafer: "Morva mührünü masaya bırakıp kaçtı. Gümrük muhafızlarından 10'u artık senin.", hazir: true },
  { ad: "Yelkenli Koy", ders: "01c, 01d", konu: "Diziler", konular: ["Örnek problem çözme", "Diziler", "null", "Dizi içinde dizi"], bey: "Kaptan Sirena", garnizon: 80, rutbe: "Teğmen" },
  { ad: "Demirdağ", ders: "01e", konu: "Sınıflar ve metotlar", konular: ["enum", "Nitelikler", "Metotlar", "Constructor"], bey: "Usta Örs", garnizon: 120, rutbe: "Usta" },
  { ad: "Aslan Yurdu", ders: "01f", konu: "Kalıtım", konular: ["Alt sınıflar", "Override ve overload", "Erişim hakları", "Paketler"], bey: "Kraliçe Leona", garnizon: 170, rutbe: "Şövalye" },
  { ad: "Bin Maske", ders: "01g, 02", konu: "Interface'ler", konular: ["Interface", "Strateji seçimi", "Soyut sınıflar", "Grafik örneği"], bey: "Maskeli Düşes", garnizon: 230, rutbe: "Komutan" },
  { ad: "Kütük Ovası", ders: "03a, 03b, 03c", konu: "Java'yı derinleştirme", konular: ["Referans ve nesne", "String", "record", "static ve switch"], bey: "Katip Lord", garnizon: 300, rutbe: "Baron" },
  { ad: "Aynalı Orman", ders: "04a - 04d", konu: "Fonksiyonel programlama", konular: ["Racket", "Özyineleme", "filter, map, fold", "Lambda"], bey: "Büyücü Lambda", garnizon: 380, rutbe: "Kont" },
  { ad: "Kırık Köprü", ders: "05", konu: "Hata yönetimi", konular: ["Exception", "try ve catch", "assert", "JUnit testleri"], bey: "Fırtına Beyi", garnizon: 470, rutbe: "Vezir" },
  { ad: "Kalıp Şehri", ders: "06", konu: "Generics", konular: ["Wrapper sınıfları", "Tip parametreleri", "Wildcard", "Comparator"], bey: "Dökümcü Tipa", garnizon: 570, rutbe: "Dük" },
  { ad: "Büyük Ambar", ders: "07", konu: "Collections", konular: ["List ve Map", "Iterator", "Sıralama", "Kendi LinkedList'in"], bey: "Tüccar Prens", garnizon: 680, rutbe: "Prens" },
  { ad: "Akarsu Tahtı", ders: "08", konu: "Streams ve dosyalar", konular: ["Optional", "Stream'ler", "Sonsuz stream", "Dosya okuma"], bey: "Yüce Kral Akış", garnizon: 800, rutbe: "Kral" },
];

const sablon = (govde, ad = "Ferman") => `import fopbot.*;
import static fopbot.Direction.*;

public class ${ad} {
    public static void main(String[] args) {
${govde}
    }
}
`;
const say = (src, re) => (src.match(re) || []).length;
const temiz = (src) => src.replace(/\/\*[\s\S]*?\*\//g, " ").replace(/\/\/.*$/gm, " ");
const satirlar = (s) => s.trim().split(/\r?\n/).map((x) => x.trim());
const son = (c, i = 0) => c.sim.robotlar[i];
const yerde = (c, x, y) => c.sim.altin[x + "," + y] || 0;
const hedefte = (x, y) => ({ ad: `Muhafız (${x}, ${y}) karesinde bitiriyor`, ok: (c) => !!son(c) && son(c).x === x && son(c).y === y, fark: (c) => son(c) ? `Muhafız (${son(c).x}, ${son(c).y}) karesinde bitti, hedef (${x}, ${y}).` : "Dünyada hiç muhafız yok." });
// Verilen başlangıç satırı değişmesin: muhafızı doğrudan hedefte yaratmak görevi geçmemeli.
function baslangicUygun(g, sim, v) {
  const m = (v?.src ? v.src(g.cozum) : g.cozum || "").match(/new Robot\((\d+), (\d+), (\w+), ([^)]*)\)/), r = sim.ilk[0];
  return !m || !/new Robot/.test(g.baslangic) || (!!r && r.x === +m[1] && r.y === +m[2] && r.yon === m[3] && (!/^\d+$/.test(m[4]) || r.altin === +m[4]));
}

/* Görev alanları:
   dunya  : sunucuya giden dünya tanımı ("6x4;c2,1,3;w3,1")
   varyant: gizli denemeler, kaynak ya da dünya değiştirilir
   kontrol: {ad, ok(c)}; c = {sim, out, src, d} */
const GOREVLER = [
  {
    id: "a1", tur: "ana", ad: "İlk emir", ozet: "Muhafızı köy kapısına yürüt",
    hikaye: ["Haydut Kargan köyün altınlarını çaldı. Elimizde tek bir demir muhafız kaldı, o da sadece Java ile yazılmış fermanları dinliyor.",
      "Ben Bilge Defne. Sana bu dili baştan öğreteceğim. İlk işimiz muhafızı köy kapısına götürmek."],
    dersler: [
      { b: "Program bir emir listesidir", p: ["Bilgisayar yazdığın emirleri yukarıdan aşağıya, tek tek uygular. Her emre Almanca derste Anweisung denir.", "Her emir noktalı virgülle biter. Bu işaret \"emir burada bitti\" demektir."], kod: "demir.move();\ndemir.move();", terim: ["Anweisung", "Emir, deyim"], demo: { d: "6x3", kod: "N0,1,RIGHT,0 M M" } },
      { b: "Muhafız nasıl çağrılır?", p: ["Bu satır yeni bir muhafız yaratır ve ona demir adını verir.", "Parantezdeki dört değer sırayla sütun, satır, baktığı yön ve kesesindeki altındır. Saymaya sıfırdan başlarız: en soldaki sütun 0, en alttaki satır 0."], kod: "Robot demir = new Robot(0, 1, RIGHT, 0);", terim: ["Objekt", "Nesne"], demo: { d: "6x3", kod: "N0,1,RIGHT,0" } },
      { b: "Emir vermek", p: ["Muhafızın adını, bir nokta ve komutu yazarsın. move() muhafızı baktığı yöne bir kare ilerletir.", "Büyük ve küçük harf önemlidir: move ile Move aynı şey değildir."], kod: "demir.move();", terim: ["Methode", "Metot, komut"], demo: { d: "6x3", kod: "N0,1,RIGHT,0 M" } },
      { b: "Fermanın kalıbı", p: ["Her program main adlı bölümden başlar. Kalıbın kalan parçalarını şimdilik ezberleme, hepsini ileride tek tek açacağız.", "Senin emirlerin main'in süslü parantezleri arasına girer."], kod: "public class Ferman {\n    public static void main(String[] args) {\n        // emirler buraya\n    }\n}", terim: ["Klasse", "Sınıf"] },
    ],
    soru: { s: "Muhafız (0, 1) karesinde ve sağa bakıyor. İki kez move() dersen nerede olur?", o: ["(0, 3)", "(2, 1)", "(1, 2)"], d: 1, n: "Sağa gitmek sütunu artırır, satır aynı kalır. 0 + 2 = 2, yani (2, 1)." },
    gorev: "Köy kapısı (3, 1) karesinde. Muhafızı oraya yürüt.",
    dunya: "6x3", hedef: [[3, 1]],
    baslangic: sablon("        World.setVisible(true);\n        Robot demir = new Robot(0, 1, RIGHT, 0);\n        // emirlerini buraya yaz\n        "),
    cozum: sablon("        World.setVisible(true);\n        Robot demir = new Robot(0, 1, RIGHT, 0);\n        demir.move();\n        demir.move();\n        demir.move();"),
    kontrol: [hedefte(3, 1), { ad: "Yolu yürüyerek gitti", ok: (c) => c.sim.sayac.M >= 3 }],
    ipucu: ["Kapı 3 kare sağda. Kaç kez move() demen gerekiyor?", "Aynı satırı alt alta üç kez yaz: demir.move();"],
  },
  {
    id: "y1", tur: "yan", sonra: "a1", ad: "İkinci muhafız", ozet: "Kuzey kapısına nöbetçi koy", altin: 30,
    hikaye: ["Demirci depoda paslı bir muhafız daha buldu. Kuzey kapısı boş, onu oraya gönderelim."],
    tekrar: ["new Robot(sütun, satır, yön, altın) yeni bir muhafız yaratır.", "Yönler: UP yukarı, RIGHT sağ, DOWN aşağı, LEFT sol."],
    tekrarKod: "Robot demir = new Robot(0, 1, RIGHT, 0);\ndemir.move();",
    gorev: "celik adında bir muhafız yarat. (4, 0) karesinde başlasın, yukarı baksın ve kesesinde 5 altın olsun. Sonra onu iki kare ilerlet.",
    dunya: "6x4", hedef: [[4, 2]],
    baslangic: sablon("        World.setVisible(true);\n        // celik muhafızını burada yarat\n        "),
    cozum: sablon("        World.setVisible(true);\n        Robot celik = new Robot(4, 0, UP, 5);\n        celik.move();\n        celik.move();"),
    kontrol: [{ ad: "celik (4, 0) karesinde, yukarı bakarak başlıyor", ok: (c) => { const r = c.sim.ilk[0]; return !!r && r.x === 4 && r.y === 0 && r.yon === "UP"; } }, { ad: "Kesesinde 5 altın var", ok: (c) => !!c.sim.ilk[0] && c.sim.ilk[0].altin === 5 }, hedefte(4, 2), { ad: "Adı celik", ok: (c) => /\bRobot\s+celik\b/.test(temiz(c.src)) }],
    ipucu: ["Derste gördüğün satırı örnek al, adı ve dört değeri değiştir.", "Robot celik = new Robot(4, 0, UP, 5);"],
  },
  {
    id: "a2", tur: "ana", ad: "Değirmen yolu", ozet: "Köşeyi dönmeyi öğren",
    hikaye: ["Değirmenci çığlık atıyor, haydutlar değirmene yaklaştı! Yol düz değil, köşeyi dönmen gerek."],
    dersler: [
      { b: "Sola dönmek", p: ["turnLeft() muhafızı olduğu yerde çeyrek tur sola döndürür. Kare değişmez, sadece yön değişir."], kod: "demir.turnLeft();", terim: ["Drehung", "Dönüş"], demo: { d: "5x4", kod: "N1,1,RIGHT,0 L L L L" } },
      { b: "Sıra önemlidir", p: ["Emirlerin sırası değişirse varılan yer de değişir. Önce dönüp sonra yürümek ile önce yürüyüp sonra dönmek farklıdır.", "Kod yazmadan önce yolu parmağınla izle."], kod: "demir.move();\ndemir.turnLeft();\ndemir.move();", terim: ["Programmablauf", "Programın akışı"], demo: { d: "5x4", kod: "N1,1,RIGHT,0 M L M" } },
    ],
    soru: { s: "Muhafız sağa bakıyor. Bir kez turnLeft() dersen nereye bakar?", o: ["Yukarı", "Aşağı", "Sola"], d: 0, n: "Sağa bakarken çeyrek tur sola dönmek yukarı bakmak demektir." },
    gorev: "Değirmen (3, 2) karesinde. Muhafız (0, 0) karesinden sağa bakarak başlıyor. Kayalara çarpmadan oraya git.",
    dunya: "5x4;w1,1;w2,1;w1,2;w2,2", hedef: [[3, 2]],
    baslangic: sablon("        World.setVisible(true);\n        Robot demir = new Robot(0, 0, RIGHT, 0);\n        // yolu burada tarif et\n        "),
    cozum: sablon("        World.setVisible(true);\n        Robot demir = new Robot(0, 0, RIGHT, 0);\n        demir.move();\n        demir.move();\n        demir.move();\n        demir.turnLeft();\n        demir.move();\n        demir.move();"),
    kontrol: [hedefte(3, 2), { ad: "Köşede döndü", ok: (c) => c.sim.sayac.L >= 1 }],
    ipucu: ["Önce 3 kare sağa git, sonra yukarı dön.", "Üç move(), bir turnLeft(), iki move()."],
  },
  {
    id: "y2", tur: "yan", sonra: "a2", ad: "Sağa dönüş hilesi", ozet: "turnRight yok, çaresini bul", altin: 30,
    hikaye: ["Kervan yolunda sağa dönmek lazım ama muhafız sadece sola dönebiliyor. Köyün çocukları buna çoktan çare bulmuş."],
    tekrar: ["turnLeft() çeyrek tur sola döner.", "Dört çeyrek bir tam tur eder. Peki üç çeyrek?"],
    tekrarKod: "demir.turnLeft();",
    gorev: "Muhafız (0, 3) karesinde sağa bakıyor. Kervan (2, 1) karesinde bekliyor. Önce sağa, sonra aşağı gidip ona ulaş.",
    dunya: "5x4;w0,2;w1,2;w3,3;w3,2", hedef: [[2, 1]],
    baslangic: sablon("        World.setVisible(true);\n        Robot demir = new Robot(0, 3, RIGHT, 0);\n        "),
    cozum: sablon("        World.setVisible(true);\n        Robot demir = new Robot(0, 3, RIGHT, 0);\n        demir.move();\n        demir.move();\n        demir.turnLeft();\n        demir.turnLeft();\n        demir.turnLeft();\n        demir.move();\n        demir.move();"),
    kontrol: [hedefte(2, 1), { ad: "Aşağı bakarak bitirdi", ok: (c) => !!son(c) && son(c).yon === "DOWN" }],
    ipucu: ["Üç kez sola dönmek, bir kez sağa dönmekle aynı yöne baktırır.", "İki move(), üç turnLeft(), iki move()."],
  },
  {
    id: "a3", tur: "ana", ad: "Çalınan kese", ozet: "Altın topla ve bırak",
    hikaye: ["Haydutlar kaçarken bir altın düşürmüş! Onu al ve köy sandığına koy."],
    dersler: [
      { b: "Yerden altın almak", p: ["pickCoin() muhafızın durduğu karedeki bir altını kesesine koyar.", "O karede altın yoksa program hata verip durur. Bu yüzden önce altının üstüne yürü."], kod: "demir.pickCoin();", terim: ["Münze", "Altın, madeni para"], demo: { d: "5x3;c2,1,1", kod: "N1,1,RIGHT,0 M K" } },
      { b: "Altın bırakmak", p: ["putCoin() keseden bir altın çıkarıp durduğu kareye koyar. Kese boşsa yine hata olur."], kod: "demir.putCoin();", terim: ["Laufzeitfehler", "Çalışma anı hatası"], demo: { d: "5x3", kod: "N1,1,RIGHT,2 P M P" } },
      { b: "Hata mesajından korkma", p: ["Program yanlış bir şey yaparsa Java durur ve nedenini yazar. Mesajda hatanın türü ve satır numarası bulunur.", "Çalıştır düğmesine istediğin kadar bas, denemenin cezası yok."], kod: "RuntimeException: Robotun kesesi boş, altın bırakamaz.", terim: ["Fehlermeldung", "Hata mesajı"] },
    ],
    soru: { s: "Kesede 1 altın var. putCoin() iki kez çağrılırsa ne olur?", o: ["İki altın bırakır", "İkincisinde program hata verir", "İkincisi görmezden gelinir"], d: 1, n: "İlk putCoin() keseyi boşaltır. İkincisinde bırakacak altın kalmaz ve program hatayla durur." },
    gorev: "Altın (2, 1) karesinde, köy sandığı (4, 1) karesinde. Altını al, sandığa götür ve oraya bırak.",
    dunya: "6x3;c2,1,1", hedef: [[4, 1]],
    baslangic: sablon("        World.setVisible(true);\n        Robot demir = new Robot(0, 1, RIGHT, 0);\n        "),
    cozum: sablon("        World.setVisible(true);\n        Robot demir = new Robot(0, 1, RIGHT, 0);\n        demir.move();\n        demir.move();\n        demir.pickCoin();\n        demir.move();\n        demir.move();\n        demir.putCoin();"),
    kontrol: [{ ad: "Altın yerden alındı", ok: (c) => c.sim.sayac.K >= 1 && yerde(c, 2, 1) === 0 }, { ad: "Altın sandıkta: (4, 1)", ok: (c) => yerde(c, 4, 1) === 1 }],
    cirak: { s: "Komutan, neden pickCoin() emrini en başta vermedin?", o: ["Çünkü pickCoin() sadece muhafızın durduğu karedeki altını alır", "Çünkü Java bir programda önce move() görmek ister"], d: 0, n: "Altın (2, 1) karesindeydi. Başta o karede olmadığımız için program hata verirdi." },
    ipucu: ["Altının üstüne kadar yürü, al, sandığa kadar yürü, bırak.", "move, move, pickCoin, move, move, putCoin."],
  },
  {
    id: "y3", tur: "yan", sonra: "a3", ad: "Kuyudaki altınlar", ozet: "Yol üstündeki üç altını topla", altin: 35,
    hikaye: ["Kuyunun yanındaki yola üç altın saçılmış. Yaşlı Hacer Nine toplayana pay verecek."],
    tekrar: ["pickCoin() sadece üstünde durduğun kareden altın alır.", "Her altın için önce yürü, sonra al."],
    tekrarKod: "demir.move();\ndemir.pickCoin();",
    gorev: "(1, 0), (2, 0) ve (3, 0) karelerinde birer altın var. Üçünü de topla ve (3, 0) karesinde dur.",
    dunya: "5x3;c1,0,1;c2,0,1;c3,0,1", hedef: [[3, 0]],
    baslangic: sablon("        World.setVisible(true);\n        Robot demir = new Robot(0, 0, RIGHT, 0);\n        "),
    cozum: sablon("        World.setVisible(true);\n        Robot demir = new Robot(0, 0, RIGHT, 0);\n        demir.move();\n        demir.pickCoin();\n        demir.move();\n        demir.pickCoin();\n        demir.move();\n        demir.pickCoin();"),
    kontrol: [{ ad: "Kesede 3 altın var", ok: (c) => !!son(c) && son(c).altin === 3 }, hedefte(3, 0)],
    ipucu: ["Aynı iki emir üç kez tekrar ediyor.", "move() ve pickCoin() ikilisini üç kez yaz."],
  },
  {
    id: "a4", tur: "ana", ad: "Surlarda devriye", ozet: "for döngüsüyle tekrarla",
    hikaye: ["Kuzey suru dokuz kare uzunluğunda. Dokuz kez aynı emri yazmak mı? Bir komutan tekrarı muhafıza bırakır."],
    dersler: [
      { b: "for döngüsü", p: ["for, süslü parantez içindeki emirleri istediğin kadar tekrarlar. Buradaki 5, kaç kez dönüleceğini söyler."], kod: "for (int i = 0; i < 5; i++) {\n    demir.move();\n}", terim: ["Schleife", "Döngü"], demo: { d: "8x3", kod: "N0,1,RIGHT,0 M M M M M" } },
      { b: "Parantezin üç parçası", p: ["int i = 0 sayacı sıfırdan başlatır.", "i < 5 her turdan önce sorulur. Cevap evet ise bir tur daha dönülür.", "i++ her turun sonunda sayacı bir artırır. Sayaç 0, 1, 2, 3, 4 olur ve bu tam beş turdur."], kod: "for (int i = 0; i < 5; i++)", terim: ["Fortsetzungsbedingung", "Devam koşulu"] },
      { b: "Döngüden sonra", p: ["Döngü bitince program süslü parantezin altından devam eder. Parantezin içindekiler tekrarlanır, dışındakiler bir kez çalışır."], kod: "for (int i = 0; i < 3; i++) {\n    demir.move();\n}\ndemir.turnLeft();", terim: ["Rumpf", "Döngünün gövdesi"], demo: { d: "8x3", kod: "N0,1,RIGHT,0 M M M L" } },
      { b: "IntelliJ'de hızlı yol", p: ["Boş bir satıra fori yazıp Tab'a basarsan IntelliJ döngünün kalıbını kendisi yazar. Bu oyunun editöründe de aynısı çalışır.", "Önce birkaç kez elle yaz. Yazılı sınavda kısayol yok."], kod: "fori  // sonra Tab'a bas", terim: ["Live Template", "Hazır kod kalıbı"] },
    ],
    soru: { s: "for (int i = 0; i < 4; i++) döngüsü kaç kez döner?", o: ["3", "4", "5"], d: 1, n: "Sayaç 0, 1, 2 ve 3 değerlerini alır. Bu dört tur eder." },
    parsomen: { g: "Bu ferman muhafızı 4 kare yürütüp sola döndürmeliydi.", satir: ["for (int i = 0; i < 4; i++) {", "    demir.move();", "}", "demir.turnLeft();"], sira: [2, 0, 3, 1] },
    gorev: "Muhafızı surun öbür ucuna, (9, 1) karesine yürüt. move() emrini kodunda en fazla iki kez yaz.",
    dunya: "10x3", hedef: [[9, 1]],
    baslangic: sablon("        World.setVisible(true);\n        Robot demir = new Robot(0, 1, RIGHT, 0);\n        "),
    cozum: sablon("        World.setVisible(true);\n        Robot demir = new Robot(0, 1, RIGHT, 0);\n        for (int i = 0; i < 9; i++) {\n            demir.move();\n        }"),
    kontrol: [hedefte(9, 1), { ad: "for döngüsü kullanıldı", ok: (c) => /\bfor\s*\(/.test(temiz(c.src)) }, { ad: "move() en fazla iki kez yazıldı", ok: (c) => say(temiz(c.src), /\.move\s*\(/g) <= 2 }],
    cirak: { s: "Sayaç sıfırdan başlıyor, 9'a da varmıyor. Nasıl oluyor da dokuz adım atıyoruz?", o: ["Java her döngüye gizlice bir tur ekler", "Sayaç 0'dan 8'e kadar dokuz ayrı değer alır"], d: 1, n: "0, 1, 2, 3, 4, 5, 6, 7, 8: tam dokuz değer, yani dokuz tur." },
    ipucu: ["0. sütundan 9. sütuna kaç adım var?", "for (int i = 0; i < 9; i++) { demir.move(); }"],
  },
  {
    id: "y4", tur: "yan", sonra: "a4", ad: "Meydan turu", ozet: "Meydanın çevresini dolaş", altin: 45,
    hikaye: ["Pazar kurulacak. Esnaf, muhafız meydanın çevresinde bir tur atmadan tezgâh açmıyor."],
    tekrar: ["Döngünün içine birden fazla emir yazabilirsin, hepsi her turda sırayla çalışır.", "Bir karenin dört kenarı var ve hepsi birbirinin aynı."],
    tekrarKod: "for (int i = 0; i < 4; i++) {\n    // bir kenarı yürü ve dön\n}",
    gorev: "Muhafız (1, 1) karesinde sağa bakıyor. Meydanın dört köşesinden, (4, 1), (4, 4) ve (1, 4) karelerinden geçip başladığı yere dönsün. move() emrini en fazla üç kez yaz.",
    dunya: "6x6;w2,2;w3,2;w2,3;w3,3", hedef: [[4, 1], [4, 4], [1, 4], [1, 1]],
    baslangic: sablon("        World.setVisible(true);\n        Robot demir = new Robot(1, 1, RIGHT, 0);\n        "),
    cozum: sablon("        World.setVisible(true);\n        Robot demir = new Robot(1, 1, RIGHT, 0);\n        for (int i = 0; i < 4; i++) {\n            demir.move();\n            demir.move();\n            demir.move();\n            demir.turnLeft();\n        }"),
    kontrol: [{ ad: "Dört köşeden geçti", ok: (c) => [[4, 1], [4, 4], [1, 4]].every(([x, y]) => c.sim.gezilen.has(x + "," + y)) }, hedefte(1, 1), { ad: "move() en fazla üç kez yazıldı", ok: (c) => say(temiz(c.src), /\.move\s*\(/g) <= 3 }],
    ipucu: ["Bir kenar: üç adım ve bir sola dönüş. Bunu dört kez tekrarla.", "Döngünün içine üç move() ve bir turnLeft() yaz."],
  },
  {
    id: "y8", tur: "yan", sonra: "a4", ad: "Casusun izi", ozet: "Bozulan döngüyü yakala", altin: 40, casus: true,
    hikaye: ["Dün çalışan nöbet kodu bugün muhafızı duvara çarptırıyor. Kargan'ın casusu tek bir karakterle oynamış. Çalıştır, hatayı oku, izi sür."],
    tekrar: ["i < 5 koşulu beş tur döner: 0, 1, 2, 3, 4.", "i <= 5 ise 5'i de sayar ve altı tur döner. Bu tek fazla tura derste Off-by-one hatası denir."],
    tekrarKod: "i < 5     // 5 tur\ni <= 5    // 6 tur",
    gorev: "Muhafız (5, 1) karesinde durmalı ama fazla yürüyor. Döngünün koşulundaki hatayı bul ve düzelt.",
    dunya: "6x3", hedef: [[5, 1]],
    baslangic: sablon("        World.setVisible(true);\n        Robot demir = new Robot(0, 1, RIGHT, 0);\n        for (int i = 0; i <= 5; i++) {\n            demir.move();\n        }"),
    cozum: sablon("        World.setVisible(true);\n        Robot demir = new Robot(0, 1, RIGHT, 0);\n        for (int i = 0; i < 5; i++) {\n            demir.move();\n        }"),
    kontrol: [hedefte(5, 1), { ad: "Program hatasız bitiyor", ok: (c) => !c.d.err }, { ad: "Döngü yerinde duruyor", ok: (c) => /\bfor\s*\(/.test(temiz(c.src)) && say(temiz(c.src), /\.move\s*\(/g) === 1 }],
    ipucu: ["Muhafız kaç adım atmalı, döngü kaç kez dönüyor?", "i <= 5 yerine i < 5 yaz."],
  },
  {
    id: "a5", tur: "ana", ad: "Bereket ekimi", ozet: "while ile kese boşalana kadar",
    hikaye: ["Tarlaya altın tohum ekeceğiz. Kesede kaç tane olduğunu kimse bilmiyor, o yüzden sayıyla değil koşulla çalışmalısın."],
    dersler: [
      { b: "while döngüsü", p: ["while, parantezdeki koşul doğru olduğu sürece döner. Kaç tur döneceğini önceden bilmen gerekmez."], kod: "while (demir.hasAnyCoins()) {\n    demir.putCoin();\n    demir.move();\n}", terim: ["while-Schleife", "Koşullu döngü"], demo: { d: "8x3", kod: "N0,1,RIGHT,3 P M P M P M" } },
      { b: "Soru soran komutlar", p: ["hasAnyCoins() muhafıza \"kesende altın var mı?\" diye sorar. Cevap ya true (doğru) ya da false (yanlış) olur."], kod: "demir.hasAnyCoins()", terim: ["boolean", "Doğru ya da yanlış"] },
      { b: "Bitmeyen döngü tuzağı", p: ["Koşul hiç yanlış olmazsa döngü sonsuza kadar döner. Her turda koşulu değiştiren bir şey olmalı. Burada o şey putCoin(), çünkü keseyi azaltır."], kod: "while (demir.hasAnyCoins()) {\n    demir.turnLeft(); // kese hiç azalmıyor!\n}", terim: ["Endlosschleife", "Sonsuz döngü"] },
    ],
    soru: { s: "Kesede 3 altın var. Döngünün her turunda bir putCoin() çalışıyor. Koşul toplam kaç kez sorulur?", o: ["3", "4", "2"], d: 1, n: "Üç turdan önce birer kez sorulur. Dördüncü soruda cevap false olur ve döngü biter." },
    parsomen: { g: "Bu ferman kesedeki altınların hepsini bulunduğu kareye bırakıp sonra bir adım atmalıydı.", satir: ["while (demir.hasAnyCoins()) {", "    demir.putCoin();", "}", "demir.move();"], sira: [3, 1, 0, 2] },
    gorev: "Muhafız (0, 1) karesinden başlayıp her kareye bir altın bıraksın, kesesi boşalınca dursun. Bilge Defne kodunu farklı altın sayılarıyla da deneyecek.",
    dunya: "10x3", hedef: [],
    baslangic: sablon("        World.setVisible(true);\n        Robot demir = new Robot(0, 1, RIGHT, 6);\n        "),
    cozum: sablon("        World.setVisible(true);\n        Robot demir = new Robot(0, 1, RIGHT, 6);\n        while (demir.hasAnyCoins()) {\n            demir.putCoin();\n            demir.move();\n        }"),
    varyant: [6, 4, 8].map((n) => ({ ad: n + " altınla", n, src: (s) => degistir(s, /(new\s+Robot\s*\(\s*0\s*,\s*1\s*,\s*(?:Direction\s*\.\s*)?RIGHT\s*,\s*)6(\s*\))/, `$1${n}$2`) })),
    kontrol: [{ ad: "Kese boşaldı", ok: (c) => !!son(c) && son(c).altin === 0 }, { ad: "Her kareye tam bir altın düştü", ok: (c) => { const n = c.v ? c.v.n : 6; for (let x = 0; x < 10; x++) if (yerde(c, x, 1) !== (x < n ? 1 : 0)) return false; return true; } }, { ad: "while döngüsü kullanıldı", ok: (c) => /\bwhile\s*\(/.test(temiz(c.src)) }],
    ipucu: ["Koşul: kesede hâlâ altın var mı? Her turda bir altın bırak ve bir adım at.", "while (demir.hasAnyCoins()) { demir.putCoin(); demir.move(); }"],
  },
  {
    id: "y5", tur: "yan", sonra: "a5", ad: "Sisli geçit", ozet: "Duvarı görmeden önce dur", altin: 45,
    hikaye: ["Geçidi sis bastı. Duvarın kaç adım ötede olduğunu göremiyoruz ama muhafız önünü yoklayabilir."],
    tekrar: ["isFrontClear() \"önüm boş mu?\" diye sorar. Cevabı true ya da false olur.", "while bu cevaba göre devam eder ya da durur."],
    tekrarKod: "while (koşul) {\n    // koşul doğruyken tekrarla\n}",
    gorev: "Muhafız duvara dayanana kadar yürüsün ve çarpmadan dursun. Geçidin uzunluğu her denemede değişecek.",
    dunya: "8x3", hedef: [],
    baslangic: sablon("        World.setVisible(true);\n        Robot demir = new Robot(0, 1, RIGHT, 0);\n        "),
    cozum: sablon("        World.setVisible(true);\n        Robot demir = new Robot(0, 1, RIGHT, 0);\n        while (demir.isFrontClear()) {\n            demir.move();\n        }"),
    varyant: [8, 5, 10].map((n) => ({ ad: n + " kare uzunlukta", dunya: n + "x3", n })),
    kontrol: [{ ad: "Son karede durdu", ok: (c) => { const n = c.v ? c.v.n : 8; return !!son(c) && son(c).x === n - 1 && son(c).y === 1; } }],
    ipucu: ["Koşul olarak demir.isFrontClear() kullan.", "while (demir.isFrontClear()) { demir.move(); }"],
  },
  {
    id: "a6", tur: "ana", ad: "Vergi defteri", ozet: "Değişkenler ve hesap",
    hikaye: ["Kargan'a karşı ordu kurmak para ister. Vergi defterini aç, hesabı bilgisayara yaptır."],
    dersler: [
      { b: "Değişken bir kutudur", p: ["int altin = 50; satırı altin adında bir kutu açar ve içine 50 koyar.", "int, kutuya sadece tam sayı gireceğini söyler."], kod: "int altin = 50;", terim: ["Variable", "Değişken"] },
      { b: "Kutunun içini değiştirmek", p: ["Eşittir işareti \"sağdakini hesapla, soldaki kutuya koy\" demektir. Matematikteki eşitlik gibi okuma.", "Aşağıda önce 50 + 10 hesaplanır, sonra 60 kutuya yazılır. int kelimesi sadece kutu ilk açılırken yazılır."], kod: "int altin = 50;\naltin = altin + 10;", terim: ["Zuweisung", "Atama"] },
      { b: "Dört işlem", p: ["+ toplar, - çıkarır, * çarpar, / böler. Çarpma ve bölme önce yapılır, matematikteki gibi.", "Sırayı değiştirmek için parantez kullan."], kod: "int a = 2 + 3 * 4;    // 14\nint b = (2 + 3) * 4;  // 20", terim: ["Arithmetische Operatoren", "Aritmetik işlemler"] },
      { b: "Sonucu göstermek", p: ["System.out.println(...) parantezin içindekini ekrana yazar.", "Tırnak içindeki metin olduğu gibi yazılır. Tırnaksız isim ise kutunun içindekini yazar."], kod: "System.out.println(altin);    // 60\nSystem.out.println(\"altin\");  // altin", terim: ["Ausgabe", "Çıktı"] },
      { b: "IntelliJ'de hızlı yol", p: ["Boş bir satıra sout yazıp Tab'a bas, System.out.println() satırı hazır gelir. Oyunda da dene."], kod: "sout  // sonra Tab'a bas", terim: ["Live Template", "Hazır kod kalıbı"] },
    ],
    soru: { s: "int x = 4; x = x * 2 + 1; satırlarından sonra x kaçtır?", o: ["12", "9", "8"], d: 1, n: "Önce çarpma: 4 * 2 = 8. Sonra toplama: 8 + 1 = 9. Sonuç x kutusuna yazılır." },
    gorev: "Her hane aynı vergiyi veriyor. Toplanan vergiden gideri çıkar ve kalanı ekrana yazdır. Verilen üç satırı değiştirme, değerler gizli denemelerde değişecek.",
    dunya: "", konsol: true,
    baslangic: `public class VergiDefteri {
    public static void main(String[] args) {
        int haneSayisi = 12;
        int vergi = 5;
        int gider = 20;
        // kalanı hesapla ve yazdır
        
    }
}
`,
    cozum: `public class VergiDefteri {
    public static void main(String[] args) {
        int haneSayisi = 12;
        int vergi = 5;
        int gider = 20;
        int kalan = haneSayisi * vergi - gider;
        System.out.println(kalan);
    }
}
`,
    varyant: [[12, 5, 20], [30, 4, 45], [7, 9, 13]].map(([h, v, g]) => ({ ad: `${h} hane, ${v} vergi, ${g} gider`, n: h * v - g, src: (s) => degistir(degistir(degistir(s, /(int\s+haneSayisi\s*=\s*)12\b/, `$1${h}`), /(int\s+vergi\s*=\s*)5\b/, `$1${v}`), /(int\s+gider\s*=\s*)20\b/, `$1${g}`) })),
    kontrol: [{ ad: "Ekrana yalnızca kalan altın yazıldı", ok: (c) => c.out.trim() === String(c.v ? c.v.n : 40) }],
    cirak: { s: "Neden vergiden önce hane sayısıyla çarptık da sonra gideri çıkardık? Parantez de koymadın.", o: ["Java işlemleri hep soldan sağa yapar", "Çarpma, çıkarmadan önce yapılır"], d: 1, n: "Çarpma ve bölme, toplama ve çıkarmadan önce gelir. Almancası: Punkt vor Strich." },
    ipucu: ["Önce hane sayısı ile vergiyi çarp, sonra gideri çıkar.", "int kalan = haneSayisi * vergi - gider; sonra kalan'ı println ile yazdır."],
  },
  {
    id: "y6", tur: "yan", sonra: "a6", ad: "Ekmek paylaşımı", ozet: "Bölme ve kalan", altin: 45,
    hikaye: ["Fırıncı ekmekleri ailelere eşit bölecek, artanı da kuşlara atacak. Ekmek bıçakla kesilmez, bizde uğursuzluktur."],
    tekrar: ["Tam sayıları bölünce sonuç da tam sayıdır, virgülden sonrası atılır: 17 / 5 sonucu 3 olur.", "% işareti bölmeden kalanı verir: 17 % 5 sonucu 2 olur."],
    tekrarKod: "System.out.println(17 / 5);  // 3\nSystem.out.println(17 % 5);  // 2",
    gorev: "İlk satıra aile başına düşen ekmeği, ikinci satıra artan ekmeği yazdır. Verilen iki satırı değiştirme.",
    dunya: "", konsol: true,
    baslangic: `public class Firin {
    public static void main(String[] args) {
        int ekmek = 47;
        int aile = 6;
        
    }
}
`,
    cozum: `public class Firin {
    public static void main(String[] args) {
        int ekmek = 47;
        int aile = 6;
        System.out.println(ekmek / aile);
        System.out.println(ekmek % aile);
    }
}
`,
    varyant: [[47, 6], [100, 9], [24, 8]].map(([e, a]) => ({ ad: `${e} ekmek, ${a} aile`, n: [Math.floor(e / a), e % a], src: (s) => degistir(degistir(s, /(int\s+ekmek\s*=\s*)47\b/, `$1${e}`), /(int\s+aile\s*=\s*)6\b/, `$1${a}`) })),
    kontrol: [{ ad: "Birinci satır: aile başına ekmek", ok: (c) => satirlar(c.out)[0] === String(c.v ? c.v.n[0] : 7) }, { ad: "İkinci satır: artan ekmek", ok: (c) => satirlar(c.out)[1] === String(c.v ? c.v.n[1] : 5) && satirlar(c.out).length === 2 }],
    ipucu: ["Bir println'de / kullan, diğerinde %.", "System.out.println(ekmek / aile); ve System.out.println(ekmek % aile);"],
  },
  {
    id: "y9", tur: "yan", sonra: "a6", ad: "Köy tabelası", ozet: "Köyün girişine sözünü yaz", altin: 30,
    hikaye: ["Marangoz yeni bir tabela astı ama üstü bomboş. Komutan, köyün girişinde ne yazsın? Yazdığın kod tabelada yaşayacak."],
    tekrar: ["println içine tırnaklı metin yazarsan metin olduğu gibi çıkar.", "Tırnağı açtığın gibi kapatmayı unutma."],
    tekrarKod: "System.out.println(\"Hoş geldin!\");",
    gorev: "Tabelada görünmesini istediğin tek satırlık bir söz yazdır. En fazla 22 karakter sığıyor.",
    dunya: "", konsol: true, tabela: true,
    baslangic: `public class Tabela {
    public static void main(String[] args) {
        
    }
}
`,
    cozum: `public class Tabela {
    public static void main(String[] args) {
        System.out.println("Meşe Köyü'ne hoş geldin");
    }
}
`.replace("'ne hoş geldin", " yaşasın"),
    kontrol: [{ ad: "Tek satır yazıldı", ok: (c) => c.out.trim() !== "" && satirlar(c.out).length === 1 }, { ad: "En fazla 22 karakter", ok: (c) => c.out.trim() !== "" && c.out.trim().length <= 22 }],
    ipucu: ["Tek bir System.out.println satırı yeter.", "System.out.println(\"Yaşasın köyümüz\"); gibi bir satır yaz."],
  },
  {
    id: "a7", tur: "ana", ad: "Bozuk ferman", ozet: "Hataları bul ve düzelt",
    hikaye: ["Kargan'ın casusu fermanımızı bozmuş! Muhafız tek kelimesini anlamıyor. Dört hatayı bul, saldırıdan önce son hazırlığımız bu."],
    dersler: [
      { b: "Java'nın kendi kelimeleri", p: ["int, for, while, new, class gibi kelimeler Java'ya aittir. Bunları kutuna ya da muhafızına isim olarak veremezsin."], kod: "int for = 3;    // olmaz\nint tur = 3;    // olur", terim: ["Schlüsselwort", "Anahtar kelime"] },
      { b: "İsim verme kuralları", p: ["İsimde harf, rakam, _ ve $ olabilir ama rakamla başlayamaz. Boşluk ve tire de olmaz.", "Java büyük ve küçük harfi ayırır: demir ile Demir iki farklı isimdir."], kod: "int 1kule = 4;  // olmaz\nint kule1 = 4;  // olur", terim: ["Identifier (Bezeichner)", "Tanımlayıcı, isim"] },
      { b: "Parantezler çift gezer", p: ["Açılan her ( ve { kapanmalı. İçteki önce, dıştaki sonra kapanır.", "Süslü parantezin içini dört boşluk içeriden yazarsan eksik olan hemen göze çarpar."], kod: "for (int i = 0; i < 2; i++) {\n    demir.move();\n}", terim: ["Klammerpaare", "Parantez çiftleri"] },
      { b: "Yorumlar ve boşluklar", p: ["// işaretinden satır sonuna kadar olan kısmı Java okumaz. Uzun notlar için /* ile */ arasını kullan.", "Fazladan boşluk ve boş satır programı değiştirmez, sadece okumayı kolaylaştırır."], kod: "// bu bir not\n/* bu da\n   uzun bir not */", terim: ["Kommentar, Whitespace", "Yorum, boşluk"] },
      { b: "Hatayı avlamak", p: ["Java derleme hatasında satır numarası verir. En üstteki hatadan başla, düzelt, yeniden çalıştır.", "IntelliJ aynı yerlerin altını kırmızı çizer. Üzerine gelince mesajı gösterir.", "Bir hata bazen altında birkaç sahte hata daha gösterir. Bir de şuna dikkat et: eksik noktalı virgülün suçu çoğu zaman bir önceki satırdadır."], kod: "Satır 6: ';' expected", terim: ["Compilerfehler", "Derleme hatası"] },
    ],
    soru: { s: "Hangisi geçerli bir değişken adıdır?", o: ["asker-sayisi", "3asker", "askerSayisi"], d: 2, n: "Tire çıkarma işareti sayılır, rakamla da isim başlamaz. askerSayisi kurallara uyar." },
    gorev: "Bu fermanda dört hata var. Düzelt ki muhafız (3, 0) karesine yürüsün.",
    dunya: "5x3", hedef: [[3, 0]],
    baslangic: sablon("        World.setVisible(true);\n        int 3adim = 3;\n        Robot demir = new Robot(0, 0, RIGHT, 0)\n        for (int i = 0; i < 3adim; i++ {\n            Demir.move();\n        }"),
    cozum: sablon("        World.setVisible(true);\n        int adim = 3;\n        Robot demir = new Robot(0, 0, RIGHT, 0);\n        for (int i = 0; i < adim; i++) {\n            demir.move();\n        }"),
    kontrol: [hedefte(3, 0), { ad: "Döngü yerinde duruyor", ok: (c) => /\bfor\s*\(/.test(temiz(c.src)) && say(temiz(c.src), /\.move\s*\(/g) === 1 }],
    ipucu: ["Bir isim hatası, bir eksik noktalı virgül, bir eksik parantez, bir de büyük harf hatası var.", "3adim yerine adim yaz (iki yerde), Robot satırının sonuna ; koy, i++ sonrasına ) ekle, Demir'i demir yap."],
  },
  {
    id: "y7", tur: "yan", sonra: "a7", ad: "Kâhinin sınavı", ozet: "Kodu çalıştırmadan oku", altin: 50, tip: "oku",
    hikaye: ["Tepedeki kâhin kod çalıştırmaz, okur. Sonucu bilirsen seni ödüllendirecek. Yazılı sınavda da tam olarak bu becerin gerekecek."],
    tekrar: ["Bir kâğıda sütun, satır, yön ve altın yaz. Her emirden sonra güncelle.", "Yönler sola dönünce şöyle değişir: UP, LEFT, DOWN, RIGHT, tekrar UP."],
    gorev: "Bu program bittiğinde muhafız nerede ve hangi yöne bakıyor?",
    dunya: "10x5", kod: `Robot k = new Robot(1, 2, UP, 2);
k.turnLeft();
k.turnLeft();
k.turnLeft();
for (int i = 0; i < 3; i++) {
    k.move();
}
while (k.hasAnyCoins()) {
    k.putCoin();
    k.move();
}
k.turnLeft();`,
    iz: "N1,2,UP,2 L L L M M M P M P M L", cevap: { x: 6, y: 2, yon: "UP" },
    ipucu: ["Üç sola dönüş muhafızı sağa baktırır. for döngüsü sütunu 3 artırır.", "while iki kez döner, çünkü kesede 2 altın var. Her turda bir adım atılır."],
  },
  {
    id: "b1", tur: "boss", ad: "Haydut Kargan", ozet: "Meşe Köyü'nü geri al",
    hikaye: ["Demek geldin, küçük komutan! Çaldığım altınları surun dibine dizdim. Alabiliyorsan al!",
      "Sakin ol komutan. Bugüne kadar öğrendiğin her şey bu savaşta var: döngüler, altın toplama ve hesap. Kargan'ın dört savunması var, her doğru adım birini yıkacak."],
    tekrar: ["1. Sur dibi: (1, 0) ile (5, 0) arasındaki beş altını topla.", "2. Tırmanış: yukarı dön ve (5, 3) karesine çık.", "3. Dağıtım: sola dön, kese boşalana kadar her kareye bir altın bırakıp ilerle.", "4. Rapor: kurtarılan altının toplam değerini ekrana yazdır."],
    gorev: "Dört adımı sırayla yap. for ve while döngülerini kullan. Raporda yalnızca sandik ile deger çarpımı yazsın.",
    dunya: "7x5;c1,0,1;c2,0,1;c3,0,1;c4,0,1;c5,0,1", hedef: [[5, 3]],
    baslangic: sablon("        World.setVisible(true);\n        int sandik = 5;\n        int deger = 12;\n        Robot demir = new Robot(0, 0, RIGHT, 0);\n        // 1. altınları topla\n\n        // 2. yukarı çık\n\n        // 3. altınları dağıt\n\n        // 4. raporu yazdır\n", "Savas"),
    cozum: sablon("        World.setVisible(true);\n        int sandik = 5;\n        int deger = 12;\n        Robot demir = new Robot(0, 0, RIGHT, 0);\n        // 1. altınları topla\n        for (int i = 0; i < 5; i++) {\n            demir.move();\n            demir.pickCoin();\n        }\n        // 2. yukarı çık\n        demir.turnLeft();\n        for (int i = 0; i < 3; i++) {\n            demir.move();\n        }\n        // 3. altınları dağıt\n        demir.turnLeft();\n        while (demir.hasAnyCoins()) {\n            demir.putCoin();\n            demir.move();\n        }\n        // 4. raporu yazdır\n        System.out.println(sandik * deger);", "Savas"),
    varyant: [12, 7, 30].map((n) => ({ ad: `altın başına ${n} değer`, n, src: (s) => degistir(s, /(int\s+deger\s*=\s*)12\b/, `$1${n}`) })),
    kontrol: [
      { ad: "Sur dibindeki beş altın toplandı", ok: (c) => c.sim.sayac.K === 5 && [1, 2, 3, 4, 5].every((x) => yerde(c, x, 0) === 0) && /\bfor\s*\(/.test(temiz(c.src)) },
      { ad: "Muhafız (5, 3) karesine tırmandı", ok: (c) => c.sim.gezilen.has("5,3") },
      { ad: "Altınlar 3. satıra while ile dağıtıldı", ok: (c) => [1, 2, 3, 4, 5].every((x) => yerde(c, x, 3) === 1) && !!son(c) && son(c).altin === 0 && /\bwhile\s*\(/.test(temiz(c.src)) },
      { ad: "Rapor doğru", ok: (c) => c.out.trim() === String(5 * (c.v ? c.v.n : 12)), fark: (c) => `Raporun: ${c.out.trim() || "boş"}. Yalnızca sandik ile deger çarpımı yazmalı.` },
    ],
    ipucu: ["Her adımı ayrı yaz ve her adımdan sonra Çalıştır'a bas. Altın toplama döngüsünde önce move(), sonra pickCoin() gelir.", "Dağıtım, Bereket ekimi görevindeki while döngüsünün aynısı. Rapor: System.out.println(sandik * deger);"],
  },
];

function degistir(s, re, y) { if (!re.test(s)) throw new Error("verilen-satir"); return s.replace(re, y); }

// javac hata kodlarının Türkçe açıklaması
function hataAcikla(h, satir = "") {
  const m = h.msg, k = h.code || "";
  if (/\bsystem\s*\./.test(satir)) return "System büyük S ile yazılır: System.out.println(...).";
  if (/=\s*Robot\s*\(/.test(satir)) return "new kelimesini unutmuş olabilirsin: new Robot(...).";
  const cip = satir.replace(/"(?:[^"\\]|\\.)*"/g, '""').replace(/\/\/.*$/, "");
  if (/\d,\d/.test(cip) && /=\s*\d+,\d+\s*;/.test(cip)) return "Java'da ondalık ayracı virgül değil nokta: 2.5";
  if (/\b(True|False|TRUE|FALSE)\b/.test(cip)) return "true ve false küçük harfle yazılır.";
  if (/\belse\s*\(/.test(cip)) return "else koşul almaz. Yeni bir koşul soracaksan else if (...) yaz.";
  if (/=>/.test(cip) && !/case/.test(cip)) return "Büyük eşit işareti >= diye yazılır, => değil.";
  if (/\bfloat\b.*=\s*\d+\.\d+\s*;/.test(cip)) return "float değerinin sonuna f konur: 2.5f. Ya da tipi double yap.";
  if (!m.startsWith("';'") && /'[^'\\]{2,}'/.test(cip)) return "Metin çift tırnakla yazılır. Tek tırnak yalnızca tek bir karakter içindir.";
  if (/[\w)]\s+x\s+[\w(]/.test(satir) && !/\bint\s+x\b/.test(satir)) return "Çarpma işareti x değil, * olmalı.";
  const bek = m.match(/^'?(.+?)'? expected/);
  if (k.endsWith("expected") && m.startsWith("';'")) return "Bu satırın ya da bir öncekinin sonunda noktalı virgül eksik.";
  if (k.endsWith("expected") && m.startsWith("')'")) return "Açtığın bir ( kapanmamış. Burada ) olmalı.";
  if (m.startsWith("')' or")) return "Açtığın bir ( kapanmamış. Burada ) olmalı.";
  if (k.endsWith("premature.eof")) return "Dosya bitti ama bir { kapanmadı. Süslü parantezleri say.";
  if (k.includes("missing.ret.stmt")) return "Metodun her yolunda return olmalı. Koşul tutmazsa ne dönecek?";
  if (k.includes("does.not.override.abstract")) return "Sınıf, söz verdiği bütün metotları yazmamış. Eksik metodu public olarak ekle.";
  if (k.includes("override.weaker.access")) return "Ezdiğin metot public olmalı, erişimini daraltamazsın.";
  if (k.includes("method.does.not.override")) return "@Override yazıyor ama üstte tam bu imzada bir metot yok. Adı ve parametreleri karşılaştır.";
  if (k.includes("unreported.exception")) return "Bu çağrı checked exception fırlatabilir. try/catch ile yakala ya da metoda throws ekle.";
  if (k.includes("report.access")) return "Bu üye private, dışarıdan erişilemez. Bir metot üzerinden ulaş.";
  if (k.includes("non-static.cant.be.ref")) return "static bir metottan nesneye ait bir şeye doğrudan erişemezsin. Önce bir nesne gerekir ya da üye static olmalı.";
  if (k.includes("unreachable") || k.includes("initializer.must")) return "Bu satıra hiçbir zaman gelinmez. Öncesinde return, throw ya da sonsuz döngü var.";
  if (k.includes("abstract.cant.be.instantiated")) return "Soyut sınıftan ya da interface'ten new ile nesne yaratılamaz.";
  if (k.includes("local.variables.referenced") || k.includes("cant.ref.non.effectively")) return "Lambda içinde kullandığın yerel değişken sonradan değişmemeli.";
  if (k.includes("not.exhaustive")) return "switch bütün durumları karşılamıyor. Eksik case'i ya da default'u ekle.";
  if (k.includes("invalid.meth.decl")) return "Metodun dönüş tipi eksik. Constructor ise adı sınıfla aynı olmalı.";
  if (k.includes("operator.cant.be.applied")) return "Bu işlem bu iki tip arasında yapılamaz.";
  if (k.includes("cant.assign.val")) return "Bu değişken final, yani sabit. İkinci kez değer verilemez.";
  if (k.includes("int.number.too.large")) return "Bu sayı int kutusuna sığmıyor. Tipi long yap ve sayının sonuna L yaz.";
  if (k.includes("prob.found.req") && /possible lossy/.test(m)) return "Büyük tipteki değer küçük kutuya kendiliğinden girmez. Kutunun tipini büyüt ya da değerin önüne (int) gibi bir dönüşüm yaz.";
  if (k.includes("incompatible.types") || (k.includes("prob.found.req") && /boolean/.test(m))) return "Burada true ya da false gerekiyordu, ya da tersi. Karşılaştırma için tek = değil == kullan.";
  if (k.includes("cant.resolve")) {
    const ad = (m.match(/symbol:\s+\w+\s+([^\s(]+)/) || [])[1];
    return `Java ${ad ? "\"" + ad + "\" adını" : "bu adı"} tanımıyor. Büyük küçük harfe ve yazıma bak. Değişkense önce tanımladığından emin ol.`;
  }
  if (k.endsWith("not.stmt")) return "Bu satır tam bir emir değil. Komutun sonunda () ve ; var mı? İsim rakamla mı başlıyor?";
  if (k.includes("illegal.start")) return "Java burada başka bir şey bekliyordu. Hemen öncesinde eksik ya da fazla bir parantez olabilir.";
  if (k.includes("prob.found.req")) return "Tipler uymuyor. Kutuya, tipine uymayan bir değer koymaya çalışıyorsun.";
  if (/cant.apply/.test(k) && /constructor/.test(m)) return "Constructor'a verdiğin değerler hiçbir constructor'a uymuyor. Üst sınıfın parametresiz constructor'ı yoksa ilk satırda super(...) çağırmalısın.";
  if (k.includes("cant.apply")) return "Parantez içindeki değerlerin sayısı, sırası ya da tipi bu komuta uymuyor.";
  if (k.includes("might.not.have.been.init")) return "Bu değişkene henüz değer vermedin. Kullanmadan önce bir değer ata.";
  if (k.includes("already.defined")) return "Bu isimde bir değişken zaten var. İkinci kez tanımlama, int kelimesini sil ya da başka isim ver.";
  if (k.includes("unclosed.str")) return "Metnin kapanış tırnağı eksik.";
  if (k.includes("unclosed.comment")) return "Açtığın yorum */ ile kapanmamış.";
  if (k.includes("illegal.char")) return "Java'nın tanımadığı bir karakter var. Kopyalanmış bir tırnak ya da Türkçe harf olabilir.";
  if (k.includes("class.public.should") ) return "Sınıf adı dosya adıyla uyuşmuyor. public class satırını değiştirme.";
  if (k.includes("expected4") || k.includes("expected3") || k.includes("expected2")) return "Burada beklenmeyen bir şey var. Muhtemelen fazladan bir } önceki bölümü erken kapattı.";
  if (bek) return `Java burada ${bek[1].replace(/[<>]/g, "")} bekliyordu. İsimlerin rakamla başlamadığından ve parantezlerin tam olduğundan emin ol.`;
  return "Java bu satırı anlamadı. Satırı dersteki örnekle karşılaştır.";
}
