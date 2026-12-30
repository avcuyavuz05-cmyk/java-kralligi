// 8. bölge: Aynalı Orman. FOP sunumları 04a - 04d: Racket, özyineleme, filter/map/fold, lambda.
"use strict";
hazirla(7, { portre: "lambda", yurt: "Aynalı Orman'ın fethi", zafer: "Büyücü Lambda aynasını sana bıraktı. İçinde kendini, onun içinde yine kendini görüyorsun." });
ekle(7, [
  {
    id: "8a1", tur: "ana", ad: "Tersten konuşan orman", ozet: "Racket: ifade, define, if", dil: "racket",
    hikaye: ["Aynalı Orman'da Java konuşulmaz. Burada işlem önce, sayılar sonra söylenir ve hiçbir şey değiştirilmez, yalnızca hesaplanır.", "Bu bölgede kodunu Racket ile yazacaksın. Kurulum gerekmez, oyun kendisi çalıştırır."],
    dersler: [
      D("Parantez bir çağrıdır", ["(işlem değer değer ...) biçiminde yazılır. İşlem her zaman en baştadır, bu yüzden öncelik kuralı yoktur, parantez her şeyi söyler.", "Racket'te bölme kesindir, kesir atılmaz: 3.5 ya da 1/3 gibi. Java'daki tam sayı bölmesi burada quotient'tir."], "(+ 3 4)            ; 7\n(* 2 (- 10 4))     ; 12\n(/ 7 2)            ; 3.5\n(/ 1 3)            ; 1/3\n(quotient 17 5)    ; 3\n(modulo 17 5)      ; 2", "Präfixnotation", "Önce işlem yazımı"),
      D("define: isim ver", ["Sabit ya da fonksiyon tanımlar. Fonksiyonun return'ü yoktur, gövdenin değeri sonuçtur.", "Atama ve döngü yok. Aynı girdi hep aynı sonucu verir."], "(define vergi 3)\n\n; number number -> number\n(define (alan en boy)\n  (* en boy))\n\n(alan 4 vergi)     ; 12", "Definition, Funktion", "Tanım, fonksiyon"),
      D("if de bir değerdir", ["(if koşul doğruysa yanlışsa) üç parça ister ve seçilen değeri verir. Java'daki ? : gibidir.", "Eşitlik sayılarda (= a b), genel olarak (equal? a b) ile sorulur. Doğru #true, yanlış #false yazılır."], "(define (buyuk a b)\n  (if (> a b) a b))\n\n(define (gece? saat)\n  (or (< saat 6) (>= saat 20)))", "Bedingter Ausdruck", "Koşullu ifade"),
    ],
    soru: [S("(- 10 (* 2 3)) kaç eder?", ["24", "4", "-4"], 1, "Önce içteki: 6. Sonra 10 - 6."), S("(+ 1 2 3) yazılabilir mi?", ["Evet, 6 eder", "Hayır, + iki değer ister"], 0, "+ ve * istediğin kadar değer alır.")],
    gorev: "Üç fonksiyon tanımla. (ucret altin gun): günlük altın çarpı gün, 7 günden uzunsa toplam yarıya iner. (mutlak-fark a b). (artik? yil): 4'e bölünür ama 100'e bölünmez, ya da 400'e bölünür.",
    baslangic: "; Orman Racket konuşur.\n(define (ucret altin gun)\n  0)\n\n(ucret 10 3)\n",
    cozum: "(define (ucret altin gun)\n  (if (> gun 7)\n      (/ (* altin gun) 2)\n      (* altin gun)))\n\n(define (mutlak-fark a b)\n  (if (> a b) (- a b) (- b a)))\n\n(define (artik? yil)\n  (or (and (= (modulo yil 4) 0)\n           (not (= (modulo yil 100) 0)))\n      (= (modulo yil 400) 0)))\n\n(ucret 10 3)\n",
    rtest: [["(ucret 10 3)", "30"], ["(ucret 10 7)", "70"], ["(ucret 10 8)", "40"], ["(ucret 5 9)", "45/2"], ["(mutlak-fark 3 8)", "5"], ["(mutlak-fark 8 3)", "5"], ["(mutlak-fark -2 -2)", "0"], ["(artik? 2028)", "#true"], ["(artik? 2027)", "#false"], ["(artik? 2100)", "#false"], ["(artik? 2000)", "#true"]],
    ipucu: ["İsimlerde tire ve soru işareti serbesttir. Kalan için (modulo yil 4).", "(define (artik? yil) (or (and (= (modulo yil 4) 0) (not (= (modulo yil 100) 0))) (= (modulo yil 400) 0)))"],
  },
  {
    id: "8y1", tur: "yan", sonra: "8a1", ad: "Aynadaki sayı", ozet: "İçten dışa hesapla", altin: 160, tip: "oku", dil: "racket",
    hikaye: ["Aynada bir ifade beliriyor. İçten dışa doğru sadeleştir."],
    tekrar: ["En içteki parantezden başla, onu değeriyle değiştir.", "Java'nın tersine tam sayı bölmesi kesin sonuç verir, 1 / 2 sıfır olmaz."],
    gorev: "Ekrana ne yazar?",
    kod: "(define (f x) (- (* x x) 1))\n(define (g x y) (if (< x y) (f x) (f (- x y))))\n\n(+ (g 3 5) (g 7 4) (/ 6 4))", tahmin: "17.5", tahminDe: ["35/2", "17,5"],
    ipucu: ["(g 3 5) = (f 3) = 8 ve (g 7 4) = (f 3) = 8.", "16 + 1.5. Kesir olarak yazarsan da olur."],
  },
  {
    id: "8a2", tur: "ana", ad: "Aynanın içindeki ayna", ozet: "Özyineleme ve cond", dil: "racket",
    hikaye: ["Döngü yoksa tekrar nasıl yapılır? Büyücü aynayı gösteriyor: her ayna, kendinden biraz küçük bir aynayı gösterir. En küçüğünde görüntü biter."],
    dersler: [
      D("Kendini çağıran fonksiyon", ["Özyinelemede iki şey şarttır. Durma koşulu: cevabı doğrudan bilinen en küçük durum. Küçültme: her çağrı ona yaklaşır.", "Biri eksikse sonsuza gider."], "(define (topla n)\n  (if (= n 0)\n      0\n      (+ n (topla (- n 1)))))\n\n(topla 3)", "Rekursion, Rekursionsanker", "Özyineleme, durma koşulu", { adimlar: [[5, { "bekleyen": "(topla 3)" }, "3 sıfır değil."], [3, { "bekleyen": "(+ 3 (topla 2))" }, "Toplama, içteki cevabı bekler."], [3, { "bekleyen": "(+ 3 (+ 2 (+ 1 (topla 0))))" }, "Her adımda bir küçük."], [2, { "bekleyen": "(+ 3 (+ 2 (+ 1 0)))" }, "Durma koşulu 0 verdi."], [5, { "sonuç": 6 }, "Bekleyenler geri dönerken toplandı."]] }),
      D("cond: çok kollu karar", ["Yukarıdan aşağı ilk doğru koşulun değeri seçilir. Köşeli parantez yuvarlakla aynıdır, yalnızca okumayı kolaylaştırır."], "(define (rutbe asker)\n  (cond\n    [(< asker 10) \"er\"]\n    [(< asker 50) \"onbasi\"]\n    [else \"komutan\"]))", "cond, else", "Çok kollu koşul"),
    ],
    soru: S("Özyinelemede durma koşulu hiç gerçekleşmezse?", ["0 döner", "Çağrılar bitmez, program hata verir"], 1, "Java'da bunun adı StackOverflowError'dır."),
    gorev: "Üç fonksiyon. (us x n): x'in n. kuvveti, n >= 0. (rakam-toplami n): rakamların toplamı. (ebob a b): Öklid yöntemi: b 0 ise a, değilse b ile a'nın b'ye bölümünden kalanın ebob'u.",
    baslangic: "(define (us x n)\n  0)\n\n(us 2 5)\n",
    cozum: "(define (us x n)\n  (if (= n 0)\n      1\n      (* x (us x (- n 1)))))\n\n(define (rakam-toplami n)\n  (if (< n 10)\n      n\n      (+ (modulo n 10)\n         (rakam-toplami (quotient n 10)))))\n\n(define (ebob a b)\n  (if (= b 0)\n      a\n      (ebob b (modulo a b))))\n\n(us 2 5)\n",
    rtest: [["(us 2 5)", "32"], ["(us 7 0)", "1"], ["(us -2 3)", "-8"], ["(us 1/2 2)", "1/4"], ["(rakam-toplami 0)", "0"], ["(rakam-toplami 2027)", "11"], ["(rakam-toplami 10)", "1"], ["(ebob 12 18)", "6"], ["(ebob 7 0)", "7"], ["(ebob 17 5)", "1"]],
    ipucu: ["Son rakam (modulo n 10), kalanı (quotient n 10).", "(define (us x n) (if (= n 0) 1 (* x (us x (- n 1)))))"],
    cirak: S("us'ta durma koşulu neden 0 değil de 1 döndürüyor?", ["Çarpmada etkisiz sayı 1, 0 olsaydı bütün sonuç 0 olurdu", "Racket 0 döndüremez"], 0, "x üzeri 0 zaten 1'dir."),
  },
  {
    id: "8a3", tur: "ana", ad: "Halkalı zincir", ozet: "Listeler: first, rest, cons", dil: "racket",
    hikaye: ["Ormanda diziler yok, zincirler var. Elinde yalnızca ilk halka ve geri kalan zincir bulunur. Şaşırtıcı ama yeter."],
    dersler: [
      D("Liste ya boştur ya da cons", ["empty boş liste. (cons x l) listenin başına ekler. (list 1 2 3) hepsini birden kurar.", "(first l) ilk eleman, (rest l) geri kalan listedir. İkisi de boş listede hata verir."], "(define l (list 4 7 9))\n(first l)         ; 4\n(rest l)          ; (list 7 9)\n(cons 1 l)        ; (list 1 4 7 9)\n(empty? (list))   ; #true", "Liste, first, rest", "Liste, ilk, geri kalan"),
      D("Liste kalıbı", ["Neredeyse her liste fonksiyonu aynı kalıptadır: boşsa hazır cevap, değilse ilk ile geri kalanın cevabını birleştir."], "(define (toplam l)\n  (cond\n    [(empty? l) 0]\n    [else (+ (first l)\n             (toplam (rest l)))]))", "Strukturelle Rekursion", "Yapıya göre özyineleme"),
      D("Yeni liste kurmak", ["Sonuç da listeyse 0 yerine empty, + yerine cons kullanırsın. Eski liste değişmez."], "(define (ikiye-katla l)\n  (if (empty? l)\n      empty\n      (cons (* 2 (first l))\n            (ikiye-katla (rest l)))))", "cons", "Başa ekleme"),
    ],
    soru: S("(rest (list 5)) nedir?", ["5", "empty", "hata"], 1, "Tek elemanlının geri kalanı boş listedir."),
    gorev: "Üç fonksiyon, hazır length, filter ya da append kullanmadan. (kac-tane x l): x'in listede kaç kez geçtiği (equal? ile). (araya-koy x l): sıralı artan listeye x'i yerine koyar. (sirala l): araya-koy ile sıralar.",
    baslangic: "(define (kac-tane x l)\n  0)\n\n(kac-tane 1 (list 1 2 1))\n",
    cozum: "(define (kac-tane x l)\n  (cond\n    [(empty? l) 0]\n    [(equal? x (first l)) (+ 1 (kac-tane x (rest l)))]\n    [else (kac-tane x (rest l))]))\n\n(define (araya-koy x l)\n  (cond\n    [(empty? l) (list x)]\n    [(<= x (first l)) (cons x l)]\n    [else (cons (first l) (araya-koy x (rest l)))]))\n\n(define (sirala l)\n  (if (empty? l)\n      empty\n      (araya-koy (first l) (sirala (rest l)))))\n\n(sirala (list 3 1 2))\n",
    kontrol: [{ ad: "length, filter, append, sort yok", ok: (c) => !/[([](length|filter|append|sort)\b/.test(c.src) }],
    rtest: [["(kac-tane 1 (list 1 2 1))", "2"], ["(kac-tane \"a\" (list \"b\" \"a\"))", "1"], ["(kac-tane 1 empty)", "0"], ["(araya-koy 3 (list 1 2 4))", "(list 1 2 3 4)"], ["(araya-koy 9 (list 1 2))", "(list 1 2 9)"], ["(araya-koy 0 (list 1))", "(list 0 1)"], ["(araya-koy 5 empty)", "(list 5)"], ["(sirala (list 3 1 2 1))", "(list 1 1 2 3)"], ["(sirala empty)", "empty"]],
    ipucu: ["araya-koy: x ilk elemandan küçük ya da eşitse yer bulundu, (cons x l).", "sirala: geri kalanı sırala, sonra ilk elemanı araya koy."],
  },
  {
    id: "8y2", tur: "yan", sonra: "8a3", ad: "Kırık ayna", ozet: "Casus durma koşulunu bozmuş", altin: 165, dil: "racket", casus: true,
    hikaye: ["Aynalardan biri sonsuza bakıyor, öteki son halkayı yutuyor. Üç hata var."],
    tekrar: ["Boş liste her zaman ilk sorulan durum olmalı.", "Her çağrı daha küçük bir şeyle yapılmalı."],
    gorev: "(en-buyuk l) dolu bir listenin en büyüğünü, (ters l) tersini, (cift-mi-hepsi l) bütün sayıların çift olup olmadığını vermeli; boş liste için doğru. Her fonksiyonda bir hata var.",
    baslangic: "(define (en-buyuk l)\n  (if (empty? (rest l))\n      (first l)\n      (max (first l) (en-buyuk l))))\n\n(define (ters l)\n  (if (empty? l)\n      empty\n      (append (list (ters (rest l))) (list (first l)))))\n\n(define (cift-mi-hepsi l)\n  (if (empty? l)\n      #false\n      (and (even? (first l)) (cift-mi-hepsi (rest l)))))\n\n(ters (list 1 2 3))\n",
    cozum: "(define (en-buyuk l)\n  (if (empty? (rest l))\n      (first l)\n      (max (first l) (en-buyuk (rest l)))))\n\n(define (ters l)\n  (if (empty? l)\n      empty\n      (append (ters (rest l)) (list (first l)))))\n\n(define (cift-mi-hepsi l)\n  (if (empty? l)\n      #true\n      (and (even? (first l)) (cift-mi-hepsi (rest l)))))\n\n(ters (list 1 2 3))\n",
    rtest: [["(en-buyuk (list 3 9 2))", "9"], ["(en-buyuk (list -4))", "-4"], ["(ters (list 1 2 3))", "(list 3 2 1)"], ["(ters empty)", "empty"], ["(cift-mi-hepsi (list 2 4))", "#true"], ["(cift-mi-hepsi (list 2 3))", "#false"], ["(cift-mi-hepsi empty)", "#true"]],
    ipucu: ["en-buyuk küçülmüyor. ters'te geri kalan zaten bir liste, bir daha list'e sarılmış.", "cift-mi-hepsi boşta #false derse and zinciri hep #false olur."],
  },
  {
    id: "8a4", tur: "ana", ad: "Üç büyülü elek", ozet: "filter, map, fold ve lambda", dil: "racket",
    hikaye: ["Büyücü, listelerde hep aynı üç işi yaptığını fark etmiş: ele, dönüştür, birleştir. Üçüne isim vermiş."],
    dersler: [
      D("lambda: isimsiz fonksiyon", ["Bir kez kullanılacak küçük fonksiyona isim aramak yerine yerinde yazarsın."], "(lambda (x) (* x x))\n\n((lambda (x) (* x x)) 5)     ; 25", "Lambda-Ausdruck", "İsimsiz fonksiyon"),
      D("filter ve map", ["filter koşulu tutanları bırakır. map her elemana fonksiyonu uygular, uzunluk değişmez."], "(filter (lambda (x) (> x 10)) (list 4 15 22))\n; (list 15 22)\n\n(map (lambda (x) (+ x 1)) (list 1 2 3))\n; (list 2 3 4)", "filter, map", "Ele, dönüştür"),
      D("foldr ve foldl: birleştir", ["İkisi de fonksiyonu (eleman, şimdiye kadarki sonuç) ile çağırır. foldr sağdan, foldl soldan başlar.", "Toplamada fark etmez. cons'ta eder: foldr listeyi aynen kurar, foldl ters çevirir."], "(foldr + 0 (list 1 2 3))         ; 6\n(foldr cons empty (list 1 2 3))  ; (list 1 2 3)\n(foldl cons empty (list 1 2 3))  ; (list 3 2 1)", "fold", "Katlama"),
    ],
    soru: S("(map (lambda (x) 0) (list 5 6 7)) nedir?", ["0", "(list 0 0 0)", "empty"], 1, "map her eleman için bir sonuç koyar."),
    gorev: "Özyineleme yazmadan, yalnızca filter, map, foldr ve foldl ile: (zenginler l esik): eşikten az olmayanlar. (vergi-toplami l): her sayının onda birinin toplamı, 100'den küçükler vergi vermez. (uzunluk l): foldr ile eleman sayısı. (birlestir a b): foldr ile iki listeyi uç uca ekler.",
    baslangic: "(define (zenginler l esik)\n  l)\n\n(zenginler (list 5 50) 10)\n",
    cozum: "(define (zenginler l esik)\n  (filter (lambda (x) (>= x esik)) l))\n\n(define (vergi-toplami l)\n  (foldr + 0 (map (lambda (x) (/ x 10)) (zenginler l 100))))\n\n(define (uzunluk l)\n  (foldr (lambda (x n) (+ n 1)) 0 l))\n\n(define (birlestir a b)\n  (foldr cons b a))\n\n(vergi-toplami (list 50 100 250))\n",
    kontrol: [{ ad: "Özyineleme, first, rest, length, append yok", ok: (c) => !/[([\s](first|rest|car|cdr|length|append|reverse|empty\?|cons\?|null\?|local|letrec)(?=[\s)\]])/.test(c.src) && !Racket.ozyineli(c.src) }],
    rtest: [["(zenginler (list 5 10 50) 10)", "(list 10 50)"], ["(zenginler empty 1)", "empty"], ["(vergi-toplami (list 50 100 250))", "35"], ["(vergi-toplami (list 99))", "0"], ["(vergi-toplami (list 105))", "21/2"], ["(uzunluk (list 7 7 7 7))", "4"], ["(uzunluk empty)", "0"], ["(birlestir (list 1 2) (list 3))", "(list 1 2 3)"], ["(birlestir empty (list 3))", "(list 3)"]],
    ipucu: ["uzunluk'ta lambda iki değer alır: eleman ve şimdiye kadarki sayı. Elemanı kullanmana gerek yok.", "birlestir: b hazır sonuç olsun, a'nın elemanlarını cons ile önüne ekle."],
  },
  {
    id: "8y3", tur: "yan", sonra: "8a4", ad: "Soldan mı sağdan mı?", ozet: "foldl ile foldr farkı", altin: 165, tip: "oku", dil: "racket",
    hikaye: ["İki ayna yan yana. Aynı listeyi birbirinin tersi yönden katlıyorlar."],
    tekrar: ["Fonksiyon (eleman, birikmiş) sırasıyla çağrılır.", "foldr en sağdaki elemandan başlar."],
    gorev: "İki satırı tek boşlukla ayırıp yaz.",
    kod: "(foldr - 0 (list 10 4 1))\n(foldl - 0 (list 10 4 1))", tahmin: "7 7",
    ipucu: ["foldr: (- 1 0) = 1, sonra (- 4 1) = 3, sonra (- 10 3).", "foldl: (- 10 0) = 10, sonra (- 4 10) = -6, sonra (- 1 -6)."],
  },
  {
    id: "8a5", tur: "ana", ad: "Büyü üreten büyü", ozet: "Fonksiyon döndüren fonksiyon, biriktirici", dil: "racket",
    hikaye: ["Büyücü artık sana büyü öğretmiyor, büyü yapan büyüyü öğretiyor."],
    dersler: [
      D("Fonksiyon da bir değerdir", ["Parametre olarak gelebilir, sonuç olarak dönebilir. Dönen lambda, kurulduğu yerdeki n'yi hatırlar. Buna closure denir."], "(define (ekleyici n)\n  (lambda (x) (+ x n)))\n\n(define uc-ekle (ekleyici 3))\n(uc-ekle 10)          ; 13\n((ekleyici 5) 1)      ; 6", "Funktion höherer Ordnung, Closure", "Üst düzey fonksiyon"),
      D("Biriktirici ile özyineleme", ["Ara sonucu fazladan bir parametrede taşırsan geri dönüşte bekleyen iş kalmaz. Yardımcı fonksiyon local ile içeride saklanabilir."], "(define (toplam l)\n  (local [(define (git k acc)\n            (if (empty? k)\n                acc\n                (git (rest k) (+ acc (first k)))))]\n    (git l 0)))", "Akkumulator, Endrekursion", "Biriktirici"),
    ],
    soru: S("(ekleyici 5) ifadesinin değeri nedir?", ["Bir sayı", "Bir fonksiyon"], 1, "Sayı almak için bir kez daha çağırman gerekir."),
    gorev: "(birlesim f g): x'e önce g'yi, sonra f'yi uygulayan fonksiyon. (n-kez f n): f'yi n kez uygulayan fonksiyon, n = 0 ise değeri olduğu gibi verir. (en-uzun-seri l): art arda gelen aynı elemanların en uzun serisinin boyu, boş listede 0; biriktirici kullan.",
    baslangic: "(define (birlesim f g)\n  (lambda (x) x))\n\n((birlesim add1 sqr) 3)\n",
    cozum: "(define (birlesim f g)\n  (lambda (x) (f (g x))))\n\n(define (n-kez f n)\n  (if (= n 0)\n      (lambda (x) x)\n      (birlesim f (n-kez f (- n 1)))))\n\n(define (en-uzun-seri l)\n  (local [(define (git onceki k seri en)\n            (cond\n              [(empty? k) (max seri en)]\n              [(equal? onceki (first k)) (git onceki (rest k) (+ seri 1) en)]\n              [else (git (first k) (rest k) 1 (max seri en))]))]\n    (if (empty? l) 0 (git (first l) (rest l) 1 0))))\n\n((birlesim add1 sqr) 3)\n",
    rtest: [["((birlesim add1 sqr) 3)", "10"], ["((birlesim sqr add1) 3)", "16"], ["((n-kez (lambda (x) (* 2 x)) 5) 1)", "32"], ["((n-kez add1 0) 7)", "7"], ["((n-kez rest 2) (list 1 2 3))", "(list 3)"], ["(en-uzun-seri (list 1 1 2 2 2 3))", "3"], ["(en-uzun-seri (list 4 4 1))", "2"], ["(en-uzun-seri (list 1 4 4))", "2"], ["(en-uzun-seri (list 5))", "1"], ["(en-uzun-seri empty)", "0"]],
    ipucu: ["n-kez, birlesim'i kullanabilir: f'yi, n - 1 kez uygulanmışın üstüne uygula.", "en-uzun-seri için dört şey taşı: önceki eleman, kalan liste, şimdiki seri, en iyi seri. Liste bitince iki seriyi de karşılaştır."],
  },
  {
    id: "8y4", tur: "yan", sonra: "8a5", ad: "Kör ağaç", ozet: "İç içe listeler", altin: 170, dil: "racket",
    hikaye: ["Ormanın ağaçları listelerden oluşuyor. Dalın içinde dal, onun içinde yaprak."],
    tekrar: ["(list? x) eleman bir liste mi diye sorar.", "İç içe yapıda iki çağrı gerekir: biri ilk eleman, biri geri kalan için."],
    gorev: "Sayılardan ve iç içe listelerden oluşan ağaçlar için: (yaprak-toplami a): bütün sayıların toplamı. (derinlik a): sayının derinliği 0, listenin derinliği en derin elemanınınki artı 1, boş liste 1. (duzlestir a): bütün sayılar soldan sağa tek listede. a tek bir sayı da olabilir.",
    baslangic: "(define (yaprak-toplami a)\n  0)\n\n(yaprak-toplami (list 1 (list 2 3)))\n",
    cozum: "(define (yaprak-toplami a)\n  (if (list? a)\n      (foldr + 0 (map yaprak-toplami a))\n      a))\n\n(define (derinlik a)\n  (if (list? a)\n      (+ 1 (foldr max 0 (map derinlik a)))\n      0))\n\n(define (duzlestir a)\n  (if (list? a)\n      (foldr append empty (map duzlestir a))\n      (list a)))\n\n(yaprak-toplami (list 1 (list 2 3)))\n",
    rtest: [["(yaprak-toplami (list 1 (list 2 (list 3)) 4))", "10"], ["(yaprak-toplami 5)", "5"], ["(yaprak-toplami empty)", "0"], ["(derinlik 5)", "0"], ["(derinlik empty)", "1"], ["(derinlik (list 1 (list 2 (list 3)) 4))", "3"], ["(derinlik (list (list) 1))", "2"], ["(duzlestir (list 1 (list 2 (list 3)) 4))", "(list 1 2 3 4)"], ["(duzlestir 7)", "(list 7)"], ["(duzlestir (list empty (list empty)))", "empty"]],
    ipucu: ["map, fonksiyonun kendisini dallara uygulayabilir: (map yaprak-toplami a).", "Sonra dalların cevaplarını foldr ile birleştir: +, max ya da append."],
  },
  {
    id: "8a6", tur: "ana", ad: "Aynanın Java yüzü", ozet: "Java'da lambda",
    hikaye: ["Aynadan geri dönüyorsun, ama öğrendiklerin yanında. Java da lambda bilir, yalnızca bir maske ister."],
    dersler: [
      D("Functional interface", ["Tek soyut metodu olan interface'in yerine lambda yazılabilir. Lambda o metodun gövdesidir.", "6. bölgedeki küçük sınıfların çoğu tek satıra iner."], "interface Kosul {\n    boolean uyar(int x);\n}\n\nKosul buyuk = x -> x > 10;\nboolean b = buyuk.uyar(12);\nint esik = 5;\nKosul k = x -> {\n    int y = x * 2;\n    return y > esik;\n};", "Functional Interface", "Tek metotlu arayüz"),
      D("Hazır maskeler", ["java.util.function paketi sık gerekenleri hazır verir. Her birinin metot adı farklıdır."], "IntPredicate p = x -> x > 0;             // p.test(5)\nIntUnaryOperator u = x -> x + 1;         // u.applyAsInt(5)\nIntBinaryOperator b = (x, y) -> x * y;   // b.applyAsInt(2, 3)\nFunction<String, Integer> f = s -> s.length();   // f.apply(\"ab\")", "java.util.function", "Hazır arayüzler"),
      D("Yakalanan değişken", ["Lambda dışarıdaki yerel değişkeni okuyabilir ama o değişken bir daha değişmemelidir. Buna effectively final denir.", "Var olan metodu adıyla da verebilirsin: Math::abs."], "int n = 3;\nIntUnaryOperator ekle = x -> x + n;\n// n = 4;   olsaydı derlenmezdi\nIntUnaryOperator m = Math::abs;", "effectively final, Methodenreferenz", "Fiilen sabit, metot referansı"),
    ],
    soru: S("Hangi interface yerine lambda yazılabilir?", ["Tek soyut metodu olan", "Hiç metodu olmayan", "Hepsi"], 0, "Lambda hangi metodun gövdesi olduğunu bilmeli."),
    gorev: "Üç elek metodunu Java'da yaz. int[] ele(int[] d, IntPredicate p), int[] donustur(int[] d, IntUnaryOperator f), int katla(int[] d, int ilk, IntBinaryOperator f): soldan başlar, f(birikmiş, eleman). IntUnaryOperator nKez(IntUnaryOperator f, int n). Son olarak int vergi(int[] d): bu metotlarla, 100'den az olmayanların onda birlerinin (tam sayı bölmesi) toplamı. Stream kullanma.",
    baslangic: "import java.util.function.*;\n\n" + P("Ayna", "// metotlar\n", "System.out.println(\"Burada dene\");"),
    cozum: "import java.util.function.*;\n\n" + P("Ayna", "static int[] ele(int[] d, IntPredicate p) {\n    int n = 0;\n    for (int x : d) {\n        if (p.test(x)) {\n            n++;\n        }\n    }\n    int[] y = new int[n];\n    int i = 0;\n    for (int x : d) {\n        if (p.test(x)) {\n            y[i++] = x;\n        }\n    }\n    return y;\n}\n\nstatic int[] donustur(int[] d, IntUnaryOperator f) {\n    int[] y = new int[d.length];\n    for (int i = 0; i < d.length; i++) {\n        y[i] = f.applyAsInt(d[i]);\n    }\n    return y;\n}\n\nstatic int katla(int[] d, int ilk, IntBinaryOperator f) {\n    int acc = ilk;\n    for (int x : d) {\n        acc = f.applyAsInt(acc, x);\n    }\n    return acc;\n}\n\nstatic IntUnaryOperator nKez(IntUnaryOperator f, int n) {\n    return x -> {\n        int y = x;\n        for (int i = 0; i < n; i++) {\n            y = f.applyAsInt(y);\n        }\n        return y;\n    };\n}\n\nstatic int vergi(int[] d) {\n    return katla(donustur(ele(d, x -> x >= 100), x -> x / 10), 0, (a, b) -> a + b);\n}", "System.out.println(vergi(new int[] {50, 100, 259}));"),
    kontrol: [kaynakta("Lambda kullanıldı", /->/), kaynaktaYok("Stream yok", /[sS]tream/)],
    test: T(`int[] d = {4, 15, 22, 7}; esit("ele", new int[] {15, 22}, () -> Ayna.ele(d, x -> x > 10)); esit("hiçbiri", new int[0], () -> Ayna.ele(d, x -> false)); esit("donustur", new int[] {5, 16, 23, 8}, () -> Ayna.donustur(d, x -> x + 1)); esit("dizi değişmedi", new int[] {4, 15, 22, 7}, () -> d); esit("katla toplam", 48, () -> Ayna.katla(d, 0, (a, b) -> a + b)); esit("katla sırası", -48, () -> Ayna.katla(d, 0, (a, b) -> a - b)); esit("katla boş", 9, () -> Ayna.katla(new int[0], 9, (a, b) -> 0)); esit("nKez", 32, () -> Ayna.nKez(x -> x * 2, 5).applyAsInt(1)); esit("nKez 0", 7, () -> Ayna.nKez(x -> x * 2, 0).applyAsInt(7)); IntUnaryOperator f = Ayna.nKez(x -> x + 1, 3); f.applyAsInt(0); esit("ikinci kullanım", 13, () -> f.applyAsInt(10)); esit("vergi", 35, () -> Ayna.vergi(new int[] {50, 100, 259, 99}));`),
    ipucu: ["ele'de dizi boyunu önce saymalısın. nKez bir lambda döndürür, döngü lambda'nın içindedir.", "vergi: katla(donustur(ele(d, x -> x >= 100), x -> x / 10), 0, (a, b) -> a + b)"],
  },
  {
    id: "8y5", tur: "yan", sonra: "8a6", ad: "Taş kuleler", ozet: "Java'da özyineleme", altin: 175,
    hikaye: ["Üç taş direk, iç içe geçen halkalar. Keşişler yüzyıllardır taşıyor, sen kaç hamle süreceğini söyleyeceksin."],
    tekrar: ["Java'da da kural aynı: önce durma koşulu, sonra daha küçük soru.", "Kule problemi: üsttekileri yana taşı, büyüğü taşı, üsttekileri geri getir."],
    gorev: "Döngü yazmadan: String kule(int n, char a, char b, char c): n halkayı a'dan c'ye taşıyan hamleler, \"AC \" gibi, her hamlenin sonunda bir boşluk. long hamle(int n): hamle sayısı. int yol(int en, int boy): sol üstten sağ alta yalnızca sağa ve aşağı giderek kaç yol var (kare sayısı en x boy).",
    baslangic: P("Kuleler", "// metotlar\n", "System.out.println(\"Burada dene\");"),
    cozum: P("Kuleler", "static String kule(int n, char a, char b, char c) {\n    if (n == 0) {\n        return \"\";\n    }\n    return kule(n - 1, a, c, b) + a + c + \" \" + kule(n - 1, b, a, c);\n}\n\nstatic long hamle(int n) {\n    return n == 0 ? 0 : 2 * hamle(n - 1) + 1;\n}\n\nstatic int yol(int en, int boy) {\n    if (en == 1 || boy == 1) {\n        return 1;\n    }\n    return yol(en - 1, boy) + yol(en, boy - 1);\n}", "System.out.println(kule(3, 'A', 'B', 'C'));"),
    kontrol: [kaynaktaYok("Döngü yok", /\b(for|while)\b/)],
    test: T(`esit("0 halka", "", () -> Kuleler.kule(0, 'A', 'B', 'C')); esit("1 halka", "AC ", () -> Kuleler.kule(1, 'A', 'B', 'C')); esit("2 halka", "AB AC BC ", () -> Kuleler.kule(2, 'A', 'B', 'C')); esit("3 halka", "AC AB CB AC BA BC AC ", () -> Kuleler.kule(3, 'A', 'B', 'C')); esit("hamle 10", 1023L, () -> Kuleler.hamle(10)); esit("hamle 40", 1099511627775L, () -> Kuleler.hamle(40)); esit("yol 1x5", 1, () -> Kuleler.yol(1, 5)); esit("yol 3x3", 6, () -> Kuleler.yol(3, 3)); esit("yol 4x3", 10, () -> Kuleler.yol(4, 3));`),
    ipucu: ["Önce n - 1 halka a'dan b'ye, sonra büyük halka a'dan c'ye, sonra n - 1 halka b'den c'ye.", "hamle 40 için 2 * hamle(n - 1) + 1 yaz, iki kez çağırırsan asla bitmez."],
  },
  {
    id: "8a7", tur: "ana", ad: "Donmuş ifade", ozet: "Tek tırnak ve semboller", dil: "racket",
    hikaye: ["Büyücü, aynanın yüzüne bir büyü kazıdı ama büyü çalışmadı. Çünkü önüne küçük bir çizgi çekmişti: Bunu yapma, yalnızca bak."],
    dersler: [
      D("Tek tırnak: hesaplama, olduğu gibi al", ["(+ 1 2) hesaplanır ve 3 olur. '(+ 1 2) ise hesaplanmaz, üç elemanlı bir listedir: + sembolü, 1 ve 2.", "Sembol, metne benzeyen bir isimdir. 'x yazınca x'in değerine bakılmaz, sembolün kendisi gelir."], "(+ 1 2)              ; 3\n'(+ 1 2)             ; (list '+ 1 2)\n(first '(+ 1 2))     ; '+\n(rest '(+ 1 2))      ; (list 1 2)\n(second '(+ 1 2))    ; 1", "Quote, Symbol", "Alıntı, sembol"),
      D("Bu ne: sayı mı, sembol mü, liste mi?", ["number?, symbol? ve list? bir değerin türünü sorar. İfadelerle çalışırken cond'un ilk kolları hep bunlardır.", "Sembolleri equal? ile karşılaştır."], "(number? 5)              ; #true\n(symbol? 'x)             ; #true\n(list? '(* 2 x))         ; #true\n(equal? (first '(* 2 x)) '*)   ; #true", "number?, symbol?, list?", "Tür soruları"),
      D("Küçük hesap makinesi", ["Yalnız iki parçalı toplama bilen bir hesaplayıcı: sayıysa kendisi, listeyse parçaları hesaplayıp topla. Parçalar da ifade olabildiği için kendini çağırır."], "(define (topla-hesapla i)\n  (if (number? i)\n      i\n      (+ (topla-hesapla (second i))\n         (topla-hesapla (third i)))))\n\n(topla-hesapla '(+ 1 (+ 2 3)))    ; 6", "Ausdruck als Daten", "Veri olarak ifade"),
    ],
    soru: [S("'(* 2 3) değeri nedir?", ["6", "Üç elemanlı bir liste"], 1, "Tırnak hesaplamayı durdurur."), S("(symbol? (first '(+ 1 2))) nedir?", ["#true", "#false"], 0, "Listenin ilk elemanı + sembolü.")],
    gorev: "(islem-sayisi i): sayı ve sembolde 0, listede 1 artı parçalarının işlem sayısı. (gecer-mi? s i): s sembolü ifadenin herhangi bir yerinde geçiyor mu, işlem sembolleri de sayılır. (degistir s deger i): ifadedeki her s sembolünün yerine deger koyar, gerisi aynı kalır.",
    baslangic: "(define (islem-sayisi i)\n  0)\n\n(islem-sayisi '(+ 1 (* 2 x)))\n",
    cozum: "(define (islem-sayisi i)\n  (if (list? i)\n      (+ 1 (foldr + 0 (map islem-sayisi (rest i))))\n      0))\n\n(define (gecer-mi? s i)\n  (if (list? i)\n      (ormap (lambda (p) (gecer-mi? s p)) i)\n      (equal? s i)))\n\n(define (degistir s deger i)\n  (cond\n    [(list? i) (map (lambda (p) (degistir s deger p)) i)]\n    [(equal? s i) deger]\n    [else i]))\n\n(islem-sayisi '(+ 1 (* 2 x)))\n",
    rtest: [["(islem-sayisi '(+ 1 (* 2 x)))", "2"], ["(islem-sayisi 5)", "0"], ["(islem-sayisi 'x)", "0"], ["(islem-sayisi '(+ (* 1 2) (- 3 (* 4 5)) 6))", "4"], ["(gecer-mi? 'x '(+ 1 (* 2 x)))", "#true"], ["(gecer-mi? 'y '(+ 1 (* 2 x)))", "#false"], ["(gecer-mi? '* '(+ 1 (* 2 x)))", "#true"], ["(gecer-mi? 'x 'x)", "#true"], ["(degistir 'x 5 '(+ x (* 2 x)))", "'(+ 5 (* 2 5))"], ["(degistir 'x '(- y 1) '(+ x 1))", "'(+ (- y 1) 1)"], ["(degistir 'x 5 7)", "7"]],
    ipucu: ["Üçünde de ilk soru aynı: (list? i). Listeyse parçalar için kendini çağır, map bunu kısaltır.", "degistir: listeyse (map (lambda (p) (degistir s deger p)) i), s'ye eşitse deger, değilse i."],
  },
  {
    id: "8b", tur: "boss", ad: "Büyücü Lambda", ozet: "Aynalı Orman'ı fethet", dil: "racket",
    hikaye: ["Son aynada bir Racket ifadesi duruyor ve senden onu hesaplamanı değil, onu hesaplayan şeyi yazmanı istiyorum.", "Kendi dilini hesaplayan bir dil. Bundan sonra hiçbir parantez seni korkutamaz."],
    tekrar: ["1. İfade ya bir sayıdır, ya 'x gibi bir isim, ya da işlemle başlayan bir liste.", "2. Tek tırnak hesaplatmaz: '(+ 1 2) üç elemanlı bir listedir ve (first '(+ 1 2)) sembol olan '+ verir.", "3. Semboller (equal? s '+) ile karşılaştırılır. (symbol? x) sembol mü diye sorar.", "4. Defter ((list 'x 5) (list 'y 2)) gibi çiftlerden oluşur."],
    gorev: "(ara isim defter): defterdeki değer, önce yazılan kazanır, yoksa 0. (hesapla ifade defter): sayı kendisi, isim defterdeki değer, '(+ a b ...) ve '(* a b ...) istediği kadar parça alır, '(- a b) tam iki parça alır. Parçalar da ifade olabilir. (sadelestir ifade): iki parçalı * içinde 0 varsa 0, 1 varsa öteki parça; iki parçalı + içinde 0 varsa öteki parça; önce içtekiler sadeleşir, gerisi aynı kalır.",
    baslangic: "(define (ara isim defter)\n  0)\n\n(define (hesapla ifade defter)\n  0)\n\n(hesapla '(+ 1 (* 2 x)) (list (list 'x 5)))\n",
    cozum: `(define (ara isim defter)
  (cond
    [(empty? defter) 0]
    [(equal? isim (first (first defter))) (second (first defter))]
    [else (ara isim (rest defter))]))

(define (hesapla ifade defter)
  (cond
    [(number? ifade) ifade]
    [(symbol? ifade) (ara ifade defter)]
    [else
     (local [(define islem (first ifade))
             (define d (map (lambda (p) (hesapla p defter)) (rest ifade)))]
       (cond
         [(equal? islem '+) (foldr + 0 d)]
         [(equal? islem '*) (foldr * 1 d)]
         [else (- (first d) (second d))]))]))

(define (sade2 islem a b)
  (cond
    [(and (equal? islem '*) (or (equal? a 0) (equal? b 0))) 0]
    [(and (equal? islem '*) (equal? a 1)) b]
    [(and (equal? islem '*) (equal? b 1)) a]
    [(and (equal? islem '+) (equal? a 0)) b]
    [(and (equal? islem '+) (equal? b 0)) a]
    [else (list islem a b)]))

(define (sadelestir ifade)
  (if (list? ifade)
      (local [(define d (map sadelestir (rest ifade)))]
        (if (= (length d) 2)
            (sade2 (first ifade) (first d) (second d))
            (cons (first ifade) d)))
      ifade))

(hesapla '(+ 1 (* 2 x)) (list (list 'x 5)))
`,
    kontrol: [{ ad: "Üç fonksiyon tanımlı", ok: (c) => ["ara", "hesapla", "sadelestir"].every((f) => c.src.includes("(define (" + f + " ")) }],
    rtest: [["(ara 'y (list (list 'x 5) (list 'y 2)))", "2"], ["(ara 'z (list (list 'x 5)))", "0"], ["(ara 'x (list (list 'x 5) (list 'x 9)))", "5"], ["(hesapla 7 empty)", "7"], ["(hesapla 'x (list (list 'x 5)))", "5"], ["(hesapla '(+ 1 2 3 4) empty)", "10"], ["(hesapla '(*) empty)", "1"], ["(hesapla '(- 3 8) empty)", "-5"], ["(hesapla '(+ 1 (* 2 x) (- x y)) (list (list 'x 5) (list 'y 2)))", "14"], ["(sadelestir '(* x 1))", "'x"], ["(sadelestir '(* 0 (+ x 7)))", "0"], ["(sadelestir '(+ (* 0 x) y))", "'y"], ["(sadelestir '(+ x (* 1 (+ 0 3))))", "'(+ x 3)"], ["(sadelestir '(- x 0))", "'(- x 0)"], ["(sadelestir '(+ 0 x 2))", "'(+ 0 x 2)"], ["(sadelestir 5)", "5"]],
    ipucu: ["hesapla'da önce parçaları map ile hesapla, sonra işleme göre foldr ile birleştir.", "sadelestir önce (map sadelestir (rest ifade)) yapsın. Sonra yalnızca iki parça varsa kuralları dene, yoksa listeyi yeniden kur."],
  },
], [
  ["8a1", "(* (+ 1 2) 4) kaç eder?", ["9", "12"], 1, "Önce içteki 3, sonra 3 * 4."],
  ["8a2", "Özyinelemede mutlaka gereken iki şey?", ["Durma koşulu ve küçülen çağrı", "Döngü ve sayaç"], 0, "Biri eksikse bitmez."],
  ["8a3", "(cons 1 (list 2 3)) nedir?", ["(list 1 2 3)", "(list 2 3 1)"], 0, "cons başa ekler."],
  ["8a4", "Liste boyunu değiştirebilen hangisi?", ["map", "filter"], 1, "map her elemana bir sonuç koyar."],
  ["8a5", "Dönen lambda'nın dışarıdaki n'yi hatırlamasına ne denir?", ["Closure", "Cast"], 0, "Kurulduğu yerin değerlerini taşır."],
  ["8a7", "'(+ 1 2) nedir?", ["3", "Üç elemanlı bir liste"], 1, "Tırnak, ifadeyi hesaplatmaz."],
  ["8a6", "Java'da lambda'nın yakaladığı yerel değişken sonradan değişebilir mi?", ["Evet", "Hayır"], 1, "Effectively final olmalı."],
]);
