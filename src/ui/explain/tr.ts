import type { Explanation } from "./table";

export const tr: Explanation = {
    labels: {
        list: "Rehber sayfaları",
        facts: "Bir bakışta",
        diagram: "Şekillerle",
        how: "Nasıl çalışır",
        compare: "Karşılaştırma",
        encoding: "Kodlama",
        uses: "Nerede kullanılır",
        pitfalls: "Sık yapılan hatalar",
        members: "Bu ailedeki kodlamalar",
        examples:
            "Her kodlamanın altındaki örnek, yukarıdaki örnek metnin varsayılan ayarlarla kodlanmış hâlidir. Baytlar üzerinde çalışan kodlamalar metni önce UTF-8 baytlarına dönüştürür. Şekil de örnekler de doğrudan bu sayfada hesaplanır.",
        bytes: "{size} bayt — onaltılık olarak gösteriliyor",
        useIt: "“Kodla” sekmesinde göster",
        kinds: {
            bytes: "Baytlar üzerinde çalışır",
            text: "Karakterler üzerinde çalışır",
            compression: "Sıkıştırma",
        },
        drawing: {
            sample: "Örnek metin",
            bytes: "Baytlar",
            bits: "Bitler",
            groups: "{width} bitlik gruplar",
            value: "Değer",
            letter: "Karakter",
            block: "Blok {index}/{total}",
            skipped: "Aradaki {count} blok aynı şekilde işlendiği için gösterilmiyor",
            filled: "0 ile doldurulan bitler",
            padding: "Dolgu karakteri",
            parts: {
                hrp: "İnsan tarafından okunabilir kısım",
                separator: "Ayırıcı",
                data: "Veri",
                checksum: "Sağlama toplamı",
                header: "begin satırı",
                length: "Uzunluk karakteri",
                end: "Bitiş satırları",
            },
            whole: "{count} baytın tümü",
            first: "İlk 4 bayt",
            number: "Tek sayı olarak (ondalık)",
            digits: "{base} tabanında basamaklar ve karakterleri",
            char: "Karakter",
            codepoint: "Kod noktası",
            utf8: "UTF-8 baytları",
            unchanged: "Hiçbir kodlamanın değiştirmediği karakterler",
            failed: "Yazılamaz",
            basic: "ASCII karakterleri",
            others: "Diğer karakterler",
            delimiter: "Sınırlayıcı",
            tail: "Diğer karakterlerin konumları ve değerleri",
            prefix: "IDNA ön eki",
            input: "Sıkıştırmadan önce",
            once: "Örnek metin bir kez — {size} bayt",
            repeated: "Örnek metin {count} kez — {size} bayt",
            size: "{size} bayt",
            unsupported: "Bu tarayıcı bunu desteklemiyor",
        },
    },
    overview: {
        title: "Kodlama nedir",
        intro: [
            "Kodlama, veriyi belirli kurallara göre başka bir biçimde yazar. Kurallar herkese açıktır, bu yüzden herkes onu geri çevirebilir (çözebilir). Hiçbir şeyi gizlemez ve korumaz — Base64'e dönüştürülmüş bir parola veya token korunmuş olmaz.",
            "Kodlamaya ihtiyaç duyulur, çünkü verinin geçtiği her yer yalnızca belirli karakterlere izin verir. URL'ye boşluk veya Korece harfler olduğu gibi konamaz, HTML < işaretini bir etiketin başlangıcı olarak okur, eski e-posta ise yalnızca 7 bitlik karakterler taşır. Kodlama, veriyi bu tür yerlerden geçebilecek şekilde sarar; alan taraf onu çözerek orijinal veriyi geri alır.",
        ],
        kindsTitle: "Üç tür",
        kinds: {
            bytes: "Base64, onaltılık gösterim, URL kodlaması ve Quoted-Printable baytlar üzerinde çalışır. Girdiğiniz metin önce bir karakter kümesiyle bayta dönüştürülür ve bu baytlar kodlanır. Bu yüzden farklı bir karakter kümesi farklı bir sonuç verir — Korece “안” harfi UTF-8'de üç bayttır, EC 95 88; EUC-KR'de ise iki, BE C8. Çözmenin verdiği de baytlardır ve metin olmayabilir (bir görsel, sıkıştırılmış veri).",
            text: "HTML varlıkları, programlama dillerinin dize kaçışları, Punycode ve kod noktaları karakterler üzerinde çalışır. Karakterleri bayta geçmeden başka bir biçimde yazarlar, bu yüzden karakter kümesi önemli değildir — “안” (U+C548) HTML'de &#xC548; veya &#50504;, bir JSON dizesinde ise \\uC548 olarak yazılabilir.",
            compression:
                "gzip, deflate ve Brotli baytları daha az bayta sıkıştırır. Sonuç metin değil bayttır; bu yüzden onu yalnızca metnin geçebildiği bir yere taşımak için Base64 gibi bir kodlamadan daha geçirmek gerekir.",
        },
        adviceTitle: "Hangisini kullanmalı",
        advice: {
            url: {
                title: "Metni URL'nin bir parçasına koymak",
                text: "Arama terimi veya parametre değeri gibi URL'nin içine giren metin URL kodlamasıyla yazılır. Boşluklar, Korece harfler ve & = ? / gibi URL'de anlam taşıyan karakterler %XX olur.",
            },
            binary: {
                title: "Yalnızca metnin geçebildiği yerde ikili veri taşımak",
                text: "Görsel veya anahtar gibi ikili veriyi JSON'a, XML'e, e-postaya veya bir ayar dosyasına koymak için genellikle Base64 seçilir. Boyut yaklaşık 4/3 katına çıkar.",
            },
            address: {
                title: "İkili veriyi bir URL'ye veya dosya adına koymak",
                text: "+ ve / yerine - ve _ kullanan Base64URL, URL'lere ve dosya adlarına olduğu gibi girer. JWT bu biçimi kullanır.",
            },
            html: {
                title: "Metni HTML'de olduğu gibi göstermek",
                text: 'HTML varlıklarına dönüştürülen < > & " gibi karakterler etiket olarak okunmaz, kendileri olarak görünür.',
            },
            code: {
                title: "Metni koddaki veya JSON'daki bir dizenin içine koymak",
                text: "Tırnaklar, ters eğik çizgiler ve satır sonları o dilin kaçışlarıyla yazılır. Kurallar dilden dile biraz farklıdır, bu yüzden yazdığınız dili seçin.",
            },
            people: {
                title: "Baytları okumak ve karşılaştırmak",
                text: "Onaltılık gösterim her baytı iki karakterle yazar; okumak ve karşılaştırmak kolaydır. Hex dökümü yanında ofsetleri ve karakterleri de gösterir.",
            },
            size: {
                title: "Veriyi küçültmek",
                text: "Sıkıştırma en iyi, çok tekrar içeren uzun veride işe yarar. Kısa metin başlık yüzünden büyüyebilir bile. Sonuç bayttır; metin olarak göndermek için Base64'ten geçirilir.",
            },
        },
        notTitle: "Kodlama olmayanlar",
        not: [
            "Bir hash (örneğin SHA-256) verinin parmak izini çıkarır. Parmak izinden veriye geri dönüş yoktur, bu yüzden çözme de yoktur.",
            "Şifreleme, veriyi yalnızca anahtarı olan birinin geri çevirebileceği şekilde değiştirir. Kodlamayı ise herkes anahtar olmadan geri çevirebilir.",
        ],
    },
    families: {
        base64: {
            title: "Base64",
            text: {
                summary: [
                    "Base64 baytları 64 karakterle yazar: A–Z, a–z, 0–9, + ve /. Her türlü baytın yalnızca metnin geçebildiği yerlerde — e-posta, JSON, URL'ler — taşınmasını sağlar ve en yaygın kullanılan bayt kodlamasıdır. Standardı RFC 4648'dir.",
                    "64, 2⁶ eder; bu yüzden her karakter tam 6 bit taşır. Üç bayt (24 bit) dört karakter olur, böylece boyut yaklaşık 4/3 katına çıkar.",
                ],
                facts: [
                    { label: "Karakterler", value: "64 karakter A–Z · a–z · 0–9 · + · /, dolgu =" },
                    { label: "Bloklar", value: "3 bayt (24 bit) → 4 karakter" },
                    { label: "Boyut", value: "n bayt → 4 × ⌈n ÷ 3⌉ karakter, yaklaşık 1,33×" },
                    { label: "Standart", value: "RFC 4648 (2006)" },
                ],
                diagram:
                    "Örnek metnin UTF-8 baytlarındaki 3 baytlık blokların ilki ve sonuncusu. 24 bit 6'şar bitlik dört gruba bölünür ve her değer (0–63) bir karakter seçer. Son blok 3 bayttan kısaysa karakterleri oluşturmak için 0 bitleri eklenir (taralı) ve = ile dört karaktere tamamlanır.",
                how: [
                    {
                        title: "3'er bayt alınır",
                        text: "Baytlar baştan itibaren üçerli (24 bit) gruplanır.",
                    },
                    {
                        title: "6'şar bite bölünür",
                        text: "24 bit 6'şar bitlik dört gruba bölünür. Altı bit, 0–63 arası bir sayıdır.",
                    },
                    {
                        title: "Karakterlere dönüştürülür",
                        text: "0–25 A–Z, 26–51 a–z, 52–61 0–9, 62 + ve 63 / olur. Örnek: foo 66 6F 6F → 011001 100110 111101 101111 → 25 · 38 · 61 · 47 → Zm9v olur.",
                    },
                    {
                        title: "Sonu doldurulur",
                        text: "Son blok 1 baytsa iki karakterin ardından ==, 2 baytsa üç karakterin ardından = gelir ve dört karakter tamamlanır. f, Zg== olur; fo, Zm8= olur.",
                    },
                    {
                        title: "Satırlar bölünür",
                        text: "E-posta (MIME) satırları en fazla 76 karakterde tutar (RFC 2045), sertifika ve anahtar dosyaları (PEM) ise her 64 karakterde satır atlar (RFC 7468). Bunu “Satır uzunluğu” seçeneği belirler. Çözerken satır sonları ve boşluklar atlanır.",
                    },
                ],
                compare: {
                    columns: ["62 · 63. karakterler", "Dolgu =", "Önünde"],
                    rows: {
                        base64: ["+ /", "Eklenir", "Yok"],
                        base64url: ["- _", "Varsayılan olarak eklenmez", "Yok"],
                        "data-uri": ["+ /", "Eklenir", "data:…;base64,"],
                        "basic-auth": ["+ /", "Eklenir", "Basic"],
                    },
                },
                uses: "E-posta ekleri (MIME), sertifikalar ve anahtarlar (PEM), doğrudan HTML'ye veya CSS'e konan görseller (data: URI'leri), HTTP Basic kimlik doğrulaması, JWT (Base64URL) ve JSON ya da ayar dosyalarındaki ikili veriler.",
                pitfalls: [
                    "Base64 şifreleme değildir. Basic kimlik doğrulamasındaki kullanıcı adı ve parola yalnızca Base64 ile yazılır, yani herkes okuyabilir — bunları yalnızca HTTPS üzerinden gönderin.",
                    "Base64 ile Base64URL yalnızca 62. ve 63. karakterlerde farklıdır (+ / ve - _). Birinin değeri diğerinin çözücüsüne verilirse o karakterde hata verir.",
                    "Sondaki =, uzunluğu tutturan dolgudur. Base64URL çoğu zaman onu yazmaz (JWT de öyle). Bu araç = olsa da olmasa da okur.",
                    "Base64'e dönüştürülen metin karakter kümesine bağlıdır. “안녕” (Korece “merhaba”) UTF-8'de 7JWI64WV, EUC-KR'de vsiz5w== olur. Çözülen metin bozuk görünüyorsa başka bir karakter kümesi deneyin.",
                    "Tarayıcının btoa() işlevi Latin-1 dışındaki karakterlerde (Korece harfler gibi) hata verir. Metnin önce UTF-8 baytlarına dönüştürülmesi gerekir.",
                ],
                notes: {
                    base64: "RFC 4648 §4'ün standart alfabesi. = dolgusunu ekler ve satır uzunluğu seçmenizi sağlar (MIME 76 karakter, PEM 64).",
                    base64url:
                        "RFC 4648 §5. + / yerine - _ kullanır, böylece URL'lere ve dosya adlarına olduğu gibi girer. Dolgu varsayılan olarak eklenmez.",
                    "data-uri":
                        "RFC 2397. Bütün bir dosyayı data:…;base64,… biçiminde tek bir URL'ye koyar. Doğrudan HTML'deki <img src> değerine veya CSS'e girer.",
                    "basic-auth":
                        "RFC 7617. user:password değerini Base64 ile yazan HTTP kimlik doğrulama başlığı. Girdiğiniz metni olduğu gibi Base64'e dönüştürür ve önüne Basic koyar.",
                },
            },
        },
        base32: {
            title: "Base32",
            text: {
                summary: [
                    "Base32 baytları 32 karakterle yazar. Standart karakterler yalnızca A–Z büyük harfleri ve 2–7 rakamlarıdır; bu yüzden harf büyüklüğünü önemsemeyen yerlerden sağlam geçer ve sesli okumak ya da elle yazmak Base64'ten kolaydır. Karşılığında her karakter yalnızca 5 bit taşır, bu yüzden sonuç orijinalin yaklaşık 1,6 katı uzunluğundadır.",
                    "RFC 4648 standart alfabeyi (§6) ve sonuçlar sıralandığında orijinal baytların sırası korunsun diye 0–9 ile başlayan Base32hex'i (§7) tanımlar. Karıştırılması kolay karakterleri dışarıda bırakan Crockford Base32 ve z-base-32 ise insanlar için ayrıca yapılmış varyantlardır.",
                ],
                facts: [
                    { label: "Karakterler", value: "32 karakter A–Z · 2–7, dolgu =" },
                    { label: "Bloklar", value: "5 bayt (40 bit) → 8 karakter" },
                    { label: "Boyut", value: "n bayt → 8 × ⌈n ÷ 5⌉ karakter, yaklaşık 1,6×" },
                    { label: "Harf büyüklüğü", value: "Okurken önemsenmez" },
                    { label: "Standart", value: "RFC 4648 §6 · §7 (2006)" },
                ],
                diagram:
                    "Örnek metnin baytlarındaki 5 baytlık blokların ilki ve sonuncusu. 40 bit 5'er bitlik sekiz gruba bölünür ve her değer (0–31) bir karakter seçer. Son blok kısaysa karakterleri oluşturmak için 0 bitleri eklenir ve = ile sekiz karaktere tamamlanır.",
                how: [
                    {
                        title: "5'er bayt alınır",
                        text: "40, hem 8'in hem 5'in tam böldüğü en küçük sayıdır; bu yüzden 5 bayt tam sekiz karakter eder.",
                    },
                    {
                        title: "5'er bite bölünür",
                        text: "40 bit 5'er bitlik sekiz gruba bölünür. Beş bit, 0–31 arası bir sayıdır.",
                    },
                    {
                        title: "Karakterlere dönüştürülür",
                        text: "Standart alfabe 0–25'i A–Z, 26–31'i 2–7 olarak yazar. Base32hex 0–9'u 0–9, 10–31'i A–V olarak yazar.",
                    },
                    {
                        title: "Sonu doldurulur",
                        text: "Son blok 1, 2, 3 veya 4 baytsa 2, 4, 5 veya 7 karakterin ardından 6, 4, 3 veya 1 tane = gelir ve sekiz karakter tamamlanır. f, MY====== olur.",
                    },
                    {
                        title: "Okurken",
                        text: "Büyük ve küçük harfler aynı sayılır, boşluklar ve satır sonları atlanır. = olmadan da okunur.",
                    },
                ],
                compare: {
                    columns: ["Karakterler", "Dolgu", "Fark"],
                    rows: {
                        base32: ["A–Z 2–7", "=", "Standart"],
                        base32hex: ["0–9 A–V", "=", "Sıralanan sonuçlar orijinal baytların sırasını korur"],
                        "base32-crockford": [
                            "I L O U hariç 0–9 ve A–Z",
                            "Yok",
                            "O'yu 0, I ve L'yi 1 olarak okur, - işaretini atlar",
                        ],
                        zbase32: [
                            "0 l v 2 hariç küçük harfler ve rakamlar",
                            "Yok",
                            "Kolay okunan karakterler en sık geçen yerlere gelecek şekilde yeniden sıralanmış",
                        ],
                    },
                },
                uses: "İki adımlı doğrulama (OTP) uygulamalarına girilen gizli anahtarlar — otpauth:// URI'sindeki gizli anahtar Base32'dir. DNSSEC'teki NSEC3 kayıtları (Base32hex), harf büyüklüğünün önemsenmediği dosya adları, insanların sesli okuduğu veya elle yazdığı kodlar.",
                pitfalls: [
                    "Base32 ile Base32hex'in alfabeleri farklıdır ve birbirini okuyamaz. Aynı baytlar 5SKY… ve TIAO… olur (aşağıdaki örneklere bakın).",
                    "OTP gizli anahtarları = olmadan yazılır (Google Authenticator'ın key URI biçimi onun yazılmamasını söyler). Birçok uygulama bunları dörderli gruplar hâlinde gösterir — bu araç boşlukları atlar ve = olmadan okur.",
                    "Bu araç Crockford Base32'nin kontrol karakterlerini (* ~ $ = U) ne ekler ne de okur.",
                    "z-base-32 yalnızca küçük harf kullanır. Büyük harfle yazılırsa okunamaz.",
                ],
                notes: {
                    base32: "RFC 4648 §6'nın standart alfabesi. = dolgusunu ekler; “Dolgu (=)” seçeneğiyle kaldırılabilir.",
                    base32hex:
                        "RFC 4648 §7. 0–9 ve A–V kullanır, bu yüzden sıralanan sonuçlar orijinal baytların sırasını korur.",
                    "base32-crockford":
                        "Douglas Crockford'un alfabesi. I L O U'yu dışarıda bırakır; O'yu 0, I ve L'yi 1 olarak okur ve tireleri (-) atlar. Dolgu yoktur.",
                    zbase32:
                        "Zooko O'Whielacronx'un insanların kolay okuması için yaptığı alfabe (2002). 0 l v 2'yi dışarıda bırakır ve küçük harfle yazılır. Dolgu yoktur.",
                },
            },
        },
        radix: {
            title: "Base58 · Base62 · Base36",
            text: {
                summary: [
                    "Bu aile tüm baytları büyük tek bir sayı olarak okur ve onu 58, 62 veya 36 tabanında yazar. Baytları 3'er veya 5'er keserek işleyen Base64 ve Base32'den farklı olarak blokları, dolayısıyla dolgusu yoktur ve sonuç yalnızca rakam ve harflerden oluşur — çift tıklayınca tamamı seçilir, URL'lere ve dosya adlarına olduğu gibi girer.",
                    "Base58, Bitcoin'in adresleri yazmak için kullandığı kodlamadır; + / işaretlerini ve karıştırılması kolay karakterleri — 0 (sıfır), O (büyük o), I (büyük ı), l (küçük L) — dışarıda bırakır. Base58Check, kopyalama hatalarını yakalamak için sona 4 baytlık bir kontrol değeri ekler. Base62 ve Base36'nın standardı yoktur, bu yüzden karakterlerinin sırası programdan programa değişebilir.",
                ],
                facts: [
                    { label: "Birim", value: "Tüm girdi tek bir sayıdır" },
                    { label: "Boyut", value: "Base58 yaklaşık 1,37× · Base62 yaklaşık 1,34× · Base36 yaklaşık 1,55×" },
                    {
                        label: "Baştaki sıfır baytları",
                        value: "Her biri için bir ilk karakter (Base58'de 1, Base62 ve Base36'da 0)",
                    },
                    {
                        label: "Kontrol değeri",
                        value: "Yalnızca Base58Check — iki kez uygulanan SHA-256'nın ilk 4 baytı",
                    },
                    { label: "Standart", value: "Base58 için Bitcoin'in uygulaması, Base62 ve Base36 için yok" },
                ],
                diagram:
                    "Örnek metnin Base58 hâli: tüm baytları tek bir sayı olarak okunur, tekrar tekrar 58'e bölünür ve kalanlar 58 tabanında basamaklar olarak yazılır. Her basamağın değeri (0–57), 123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz alfabesindeki bir konumdur ve oradaki karakter sonuca girer — 0 değeri 1, 57 değeri z olur.",
                how: [
                    {
                        title: "Tek sayı olarak okunur",
                        text: "Baytlar 256 tabanında basamaklar gibi ele alınır ve tek bir sayıda birleştirilir. n bayt, 8n bitlik bir sayı eder.",
                    },
                    {
                        title: "Taban değiştirilir",
                        text: "Bu sayı tekrar tekrar 58'e (veya 62'ye, 36'ya) bölünüp kalanlar toplanınca o tabandaki basamaklar elde edilir. Tüm girdi defalarca bölündüğü için süre uzunluğun karesiyle artar — bu araç en fazla 8192 bayt alır.",
                    },
                    {
                        title: "Karakterlere dönüştürülür",
                        text: "Her basamak, alfabede o konumdaki karakterle yazılır. Bitcoin'in Base58 alfabesi 1–9, ardından I ve O hariç büyük harfler, ardından l hariç küçük harflerdir.",
                    },
                    {
                        title: "Baştaki sıfır baytları korunur",
                        text: "Sayıya dönüştürülünce baştaki sıfır baytları kaybolur (007 ile 7'nin aynı sayı olması gibi). Bu yüzden baştaki her sıfır baytı alfabenin ilk karakterini ayrıca alır — 00 00 61 62 63, Base58'de 11ZiCa olur.",
                    },
                    {
                        title: "Kontrol değeri eklenir (Base58Check)",
                        text: "Baytların sonuna iki kez uygulanan SHA-256'nın ilk 4 baytı eklenir, ardından hepsi Base58 ile yazılır. Okurken değer yeniden hesaplanır ve eşleşmezse sağlama toplamı hatası bildirilir.",
                    },
                ],
                compare: {
                    columns: ["Taban", "Alfabe", "Standart"],
                    rows: {
                        base58: [
                            "58",
                            "0 O I l hariç 1–9 A–Z a–z (Flickr ve Ripple sıraları da “Alfabe” seçeneğinde)",
                            "Bitcoin",
                        ],
                        base58check: ["58", "Base58 ile aynı, sonunda 4 baytlık kontrol değeri", "Bitcoin"],
                        base36: ["36", "0–9 a–z (büyük harfle de yazılır)", "Yok"],
                        base62: ["62", "0–9 A–Z a–z", "Yok"],
                        "base-custom": ["Verilen karakter sayısı", "Sizin alfabeniz — varsayılan A–Z", "Yok"],
                    },
                },
                uses: "Bitcoin'in eski adresleri, iki kez uygulanan SHA-256 ile hesaplanan bir kontrol değeriyle Base58'dir (BIP 173 onları böyle anlatır). Base62 ve Base36, yalnızca harf ve rakamdan oluşması gereken kısa kimlikler, anahtarlar ve kısa bağlantılar için kullanılır.",
                pitfalls: [
                    "Aynı ad farklı bir alfabeyle farklı sonuç verir. Base58'in Bitcoin, Flickr ve Ripple alfabeleri vardır; Base62 ve Base36'nın standardı olmadığından sıraları başka programlardan farklı olabilir.",
                    "Baştaki sıfır baytlarını ayrı yazmak, Bitcoin'in ve base-x kütüphanesinin kuralıdır. Yalnızca büyük bir sayının tabanını değiştiren bir program baştaki sıfır baytlarını kaybeder.",
                    "Sonucun uzunluğu yalnızca girdinin uzunluğundan çıkarılamaz. Aynı bayt sayısında daha küçük bir sayı bir karakter kısa olabilir.",
                    "Büyük ve küçük harfler farklıdır; bu da elle yazmayı veya sesli okumayı zorlaştırır. Bitcoin'in yeni adresleri Bech32'ye (BIP 173) taşımasının nedenlerinden biri budur.",
                    "Uzun veriye uygun değildir. Tüm girdi defalarca bölündüğü için uzunluğun karesiyle yavaşlar.",
                ],
                notes: {
                    base58: "Bitcoin'in alfabesi. “Alfabe” ile Flickr veya Ripple alfabesi seçilir.",
                    base58check:
                        "Baytların sonuna iki kez uygulanan SHA-256'nın ilk 4 baytını ekler ve Base58 ile yazar. Sürüm baytı eklenmez — kontrol değeri baytlara tam verildiği gibi eklenir.",
                    base36: "0–9 ve a–z. “Harf büyüklüğü” ile büyük harfle yazılır; okurken harf büyüklüğü önemsenmez.",
                    base62: "0–9, A–Z, a–z sırasıyla. Harf büyüklüğü önemlidir.",
                    "base-custom": "Alfabeyi siz yazarsınız. Karakter sayısı tabandır — varsayılan A–Z 26 tabanıdır.",
                },
            },
        },
        base85: {
            title: "Base85 · basE91 · Base45",
            text: {
                summary: [
                    "Bu aile baytları sabit boyutlu bloklara ayırır, her bloğu tek bir sayı olarak okur ve onu 85, 91 veya 45 tabanında birkaç basamakla yazar. Dört bayt (2³² değer) 85 tabanında beş basamağa sığar (85⁵ değer, 2³²'den fazla); bu yüzden Base85 4 baytı beş karakterle yazar — 1,25×, yani Base64'ün 1,33× oranından az.",
                    "Ascii85 btoa programından gelir ve PostScript ile PDF'te kullanılır; Z85, karakterleri koddaki dizelere sığacak şekilde değiştirilmiş ZeroMQ biçimidir; RFC 1924 alfabesi ise git ve Python'un kullandığı Base85'tir. basE91 daha küçük olmak için 13 veya 14 biti 91 tabanında iki basamakla yazar; Base45 ise 2 baytı QR kodlarının alfanümerik modundaki 45 karakterden üçüyle yazar.",
                ],
                facts: [
                    {
                        label: "Bloklar",
                        value: "Ascii85 · Z85 · RFC 1924: 4 bayt → 5 karakter / Base45: 2 bayt → 3 karakter / basE91: 13 veya 14 bit → 2 karakter",
                    },
                    { label: "Boyut", value: "Base85 1,25× · basE91 1,14–1,23× · Base45 1,5×" },
                    {
                        label: "Ascii85 karakterleri",
                        value: "! (33) ile u (117) arası, dört sıfır baytı z olarak, çevresinde <~ ~>",
                    },
                    {
                        label: "Standart",
                        value: "Base45 için RFC 9285, Z85 için ZeroMQ RFC 32, diğerleri için uygulamalar",
                    },
                ],
                diagram:
                    "Örnek metnin ilk 4 baytının Ascii85 hâli: 32 bitlik tek bir sayı olarak okunur ve 85 tabanında beş basamakla yazılır. Ascii85 bir basamağın d değerini 33 + d kodlu karakterle yazar — 76 değeri m'dir, karakter kodu 109. Baytların geri kalanı aynı şekilde 4'er 4'er işlenir ve tamamı <~ ile ~> arasına alınır.",
                how: [
                    {
                        title: "4'er bayt alınır",
                        text: "Baytlar dörderli gruplanır ve her grup 0–4294967295 arası bir sayı olarak okunur.",
                    },
                    {
                        title: "85 tabanında beş basamak",
                        text: "Bu sayı dört kez 85'e bölünerek beş basamak elde edilir. 85⁵, 2³²'den büyük olduğu için beş basamak her 4 baytı yazabilir.",
                    },
                    {
                        title: "Karakterlere dönüştürülür",
                        text: "Ascii85 d değerini 33 + d kodlu karakterle yazar (! ile u arası); Z85 ve RFC 1924 kendi alfabelerini kullanır. Ascii85, sıfırlardan oluşan 4 baytı tek bir z karakterine kısaltır.",
                    },
                    {
                        title: "Son blok",
                        text: "4 bayttan kısaysa hesaplama için 0 ile doldurulur ve k bayt için yalnızca k + 1 karakter yazılır. Z85 bunu yapmaz ve yalnızca 4 baytın katlarını alır.",
                    },
                    {
                        title: "Base45",
                        text: "2 bayt 0–65535 arası bir sayı olarak okunur ve en düşük basamak önce gelecek şekilde 45 tabanında üç basamakla yazılır. Sondaki tek bayt iki basamak olur (RFC 9285 §4).",
                    },
                    {
                        title: "basE91",
                        text: "Bitler biriktirilir; 13 bitlik değer 88'den büyükse 13 bit, değilse 14 bit alınır ve 91 tabanında iki basamakla yazılır. Alınan miktar veriye bağlı olduğundan sonucun uzunluğu da veriye bağlıdır.",
                    },
                ],
                compare: {
                    columns: ["Bloklar", "Boyut", "Özellikler"],
                    rows: {
                        ascii85: [
                            "4 bayt → 5 karakter",
                            "1,25×",
                            "<~ ~> içine alınır, dört sıfır baytı z olarak, \" ' \\ < > & kullanır",
                        ],
                        z85: [
                            "4 bayt → 5 karakter",
                            "1,25×",
                            "Tırnak ve ters eğik çizgi yok, yalnızca 4 baytın katları",
                        ],
                        base85: ["4 bayt → 5 karakter", "1,25×", "RFC 1924 alfabesi (git, Python)"],
                        base91: ["13 veya 14 bit → 2 karakter", "1,14–1,23×", "- \\ ' hariç 91 karakter"],
                        base45: ["2 bayt → 3 karakter", "1,5×", "QR alfanümerik modunun 45 karakteri (boşluk dahil)"],
                    },
                },
                uses: "PDF ve PostScript içindeki ikili veriler (Ascii85), git'in ikili yamaları (RFC 1924 alfabesi) ve AB Dijital COVID Sertifikası'nın QR kodları (Base45 — sıkıştırılmış veri Base45 ile yazılıp QR koda konur).",
                pitfalls: [
                    "Base85 adı birkaç biçimi kapsar. Ascii85, Z85 ve RFC 1924 aynı baytları farklı karakterlerle yazar ve birbirini okuyamaz — aşağıdaki üç örnek de birbirinden farklıdır.",
                    "Z85 yalnızca 4 baytın katlarını alır. Uzunluğu uydurmak yazan tarafın işidir (ZeroMQ RFC 32). Örnek metin 14 bayt olduğundan Z85 örneği başarısız olur.",
                    "Ascii85'in karakterleri arasında \" ' \\ < > & bulunduğundan onu JSON'a, XML'e veya koddaki bir dizeye koymak bir kaçış turu daha gerektirir. Z85 bu yüzden ortaya çıktı.",
                    "Base45 sonuçları boşluk ve % içerebilir (aşağıdaki örnekte var). QR kodların dışında, özellikle de URL'lerde uygun değildir.",
                    "basE91'in resmî test değerleri yoktur ve az sayıda uygulaması vardır. Veri alışverişinden önce diğer programın onu okuyabildiğini kontrol edin.",
                ],
                notes: {
                    ascii85:
                        "4 baytı beş karakterle yazar. ! ile u arasındaki 85 karakter, dört sıfır baytı z olarak. İşaretler olmadan yazmak için “<~ ~> içine al” seçeneğini kapatın.",
                    z85: "ZeroMQ RFC 32. Karakterleri koddaki tırnakların içine girecek şekilde seçilmiştir. Yalnızca 4 baytın katlarını kodlar.",
                    base85: "RFC 1924 alfabesiyle (0–9 A–Z a–z ve 23 sembol) 4'er bayt yazar. Python'un b85encode işleviyle aynıdır. 1 Nisan 1996'da yayımlanan RFC 1924'ün kendisi, bir IPv6 adresini 128 bitlik tek bir sayı olarak yazmanın bir yoludur.",
                    base91: "Joachim Henke'nin basE91'i. 94 yazdırılabilir ASCII karakterinden - \\ ' dışındaki 91 tanesini kullanır.",
                    base45: "RFC 9285. 2 baytı QR kodlarının alfanümerik modundaki 45 karakterden (0–9 A–Z boşluk $ % * + - . / :) üçüyle yazar.",
                },
            },
        },
        bech32: {
            title: "Bech32",
            text: {
                summary: [
                    "Bech32, Bitcoin'in SegWit adreslerini (bc1 ile başlayanlar) yazmak için yapıldı. İnsan tarafından okunabilir bir kısım (hrp), ayırıcı 1, baytların 5'er bitle yazıldığı veri ve altı karakterlik bir sağlama toplamından oluşur. Büyük ve küçük harfi asla karıştırmaz ve karıştırılması kolay olanlar hariç yalnızca 32 karakter kullanır; bu yüzden elle yazması kolaydır ve sağlama toplamı kopyalama hatalarını yakalar.",
                    "Bech32m, sağlama toplamı hesabının sonundaki tek bir sabiti değiştiren bir revizyondur (BIP 350). Bech32'nin bir zayıflığı vardır: son karakter p olduğunda hemen önüne q eklemek veya oradan q silmek sağlama toplamından yine de geçer. Bu yüzden sürüm 1 ve üstü SegWit adresleri Bech32m ile yazılır.",
                ],
                facts: [
                    {
                        label: "Yapı",
                        value: "İnsan tarafından okunabilir kısım + 1 + veri + altı karakterlik sağlama toplamı",
                    },
                    {
                        label: "Karakterler",
                        value: "qpzry9x8gf2tvdw0s3jn54khce6mua7l — 32 karakter, 1 b i o hariç 0–9 a–z",
                    },
                    { label: "Uzunluk", value: "Toplamda en fazla 90 karakter" },
                    { label: "Harf büyüklüğü", value: "Tümü küçük ya da tümü büyük — karışık olması geçersiz" },
                    { label: "Sağlama toplamı", value: "En fazla dört yanlış karakteri her zaman yakalar" },
                    { label: "Standart", value: "BIP 173 · BIP 350" },
                ],
                diagram:
                    "İnsan tarafından okunabilir kısmı “data” olan, örnek metnin Bech32 hâli. Üstte parçalarına ayrılmış sonuç; altta veri kısmının baytlardan nasıl çıktığı — baytlar birleştirilip 5'er bitte kesilir, her değer (0–31) Bech32 alfabesinden bir karakterle yazılır. Artan bitler bir karakter daha oluşturmak için 0 ile doldurulur ve dolgu yoktur.",
                how: [
                    {
                        title: "5'er bitte kesilir",
                        text: "Baytlar birleştirilir ve baştan itibaren 5'er bitte kesilir. Artan bitler 0 ile doldurulur. Bit sırası Base32'dekiyle aynıdır; yalnızca alfabe farklıdır.",
                    },
                    {
                        title: "Karakterlere dönüştürülür",
                        text: "0–31 değerleri, qpzry9x8gf2tvdw0s3jn54khce6mua7l içinde o konumdaki karakterle yazılır. 0 değeri q'dur.",
                    },
                    {
                        title: "Sağlama toplamı eklenir",
                        text: "İnsan tarafından okunabilir kısım ve veri üzerinden bir BCH kodu sağlama toplamı hesaplanır ve sona altı karakter eklenir. Bech32m sonda 1 yerine 0x2bc830a3 sabitiyle XOR uygular.",
                    },
                    {
                        title: "Önü eklenir",
                        text: "Öne insan tarafından okunabilir kısım (Bitcoin için bc veya tb) ve ayırıcı 1 konur. İnsan tarafından okunabilir kısım da 1 içerebileceği için okurken son 1 ayırıcı sayılır.",
                    },
                ],
                compare: {
                    columns: ["Sağlama toplamı sabiti", "Kullanıldığı yer"],
                    rows: {
                        bech32: ["1", "SegWit sürüm 0 adresleri (bc1q…)"],
                        bech32m: ["0x2bc830a3", "Sürüm 1 ve üstü SegWit adresleri"],
                    },
                },
                uses: "Bitcoin'in SegWit adresleri. İnsan tarafından okunabilir kısmı bc, tb veya bcrt olan bir Bitcoin adresini çözerken bu araç witness sürümünü ayrıca gösterir.",
                pitfalls: [
                    "Bech32 ile Bech32m yalnızca sağlama toplamında farklıdır. Aynı veride yalnızca son altı karakter değişir (aşağıdaki örneklerdeki iki sonuç) ve biri diğeri olarak okunursa sağlama toplamı tutmaz.",
                    "Bir Bitcoin adresinin verisi baytların kendisi değildir. İlk karakteri witness sürümüdür (0–16) ve ardından program gelir — bu araç bu biçimi tanır ve sürümü ayrıca gösterir.",
                    "Karışık büyük/küçük harf geçersizdir. Tamamı büyük harfle QR koda konursa alfanümerik mod kullanılır ve daha küçük olur.",
                    "Toplamda 90 karakteri aşarsa yazılamaz. İnsan tarafından okunabilir kısım data iken veri en fazla 49 bayt olabilir.",
                ],
                notes: {
                    bech32: "BIP 173. “İnsan tarafından okunabilir kısım” başlangıçta data'dır — bir Bitcoin adresi için bc'dir.",
                    bech32m: "BIP 350. Yalnızca sağlama toplamı sabiti farklıdır; gerisi Bech32 ile aynıdır.",
                },
            },
        },
        uu: {
            title: "uuencode · xxencode",
            text: {
                summary: [
                    "uuencode, dosyaları e-postayla veya Usenet haber grupları üzerinden göndermenin eski bir yoludur. Baytları, yol üzerindeki sistemlerin bozmayacağı karakterlere dönüştürür. Base64 gibi 3 baytı 6 bitlik dört karakterle yazar; ancak her karakter değerin 32 fazlasının karakter kodudur, her satır kendi bayt sayısıyla başlar ve tamamı bir begin satırı ile bir end satırı arasına alınır.",
                    "xxencode aynı yapıyı korur ve yalnızca karakterleri + - 0–9 A–Z a–z olarak değiştirir; böylece karakterler ASCII ve EBCDIC (IBM ana bilgisayarları) gibi farklı karakter kümelerine sahip sistemlerden geçerken aynı kalır. İkisi de büyük ölçüde yerini MIME'ın Base64'üne bırakmıştır.",
                ],
                facts: [
                    { label: "Bloklar", value: "3 bayt → 4 karakter" },
                    {
                        label: "Satırlar",
                        value: "Satır başına en fazla 45 bayt (60 karakter), önünde bir uzunluk karakteri",
                    },
                    {
                        label: "Karakterler",
                        value: "uuencode: kodu değer + 32 olan karakter (0 değeri `), xxencode: +-0–9A–Za–z",
                    },
                    { label: "Çevresi", value: "begin 644 ad … ` … end" },
                    { label: "Standart", value: "uuencode için POSIX, xxencode için yok" },
                ],
                diagram:
                    "Örnek metnin uuencode hâli. Üstte sonucun parçaları — begin satırı, satırın bayt sayısını veren uzunluk karakteri (32 + bayt sayısı), veri, ardından sıfır baytlık satır ve end satırı. Altta verinin nasıl oluştuğu: 3 bayt 6 bitlik dört gruba bölünür ve her biri, kodu değerin 32 fazlası olan karakterle yazılır. Son blok kısaysa sıfır baytlarıyla doldurulur ve dört karakterin tamamı yazılır; 0 değeri boşluk yerine ` olarak yazılır.",
                how: [
                    {
                        title: "begin satırı",
                        text: "begin, izinler (644) ve dosya adını içeren bir satırla başlanır. Yalnızca veri satırlarını yazmak için “begin ve end satırları” seçeneğini kapatın.",
                    },
                    {
                        title: "Satır başına 45 bayt",
                        text: "Baytlar 45'erli satırlara bölünür ve her satır, bayt sayısının 32 fazlası olan karakterle başlar. 45 bayt M (77) olduğundan uzun bir dosyada her satır M ile başlar.",
                    },
                    {
                        title: "3 bayt dört karakter olur",
                        text: "3 bayt 6 bitlik dört gruba bölünür ve her değer (0–63), kodu değer + 32 olan karakterle yazılır. POSIX 0 değerinin (boşluk) ` olarak yazılmasına izin verir; bu araç ` yazar.",
                    },
                    {
                        title: "Bitiş satırları",
                        text: "Son veri satırından sonra sıfır baytlık bir satır (tek bir `) ve end satırı gelir.",
                    },
                    {
                        title: "xxencode",
                        text: "Aynı yapı, +-0123456789A–Za–z alfabesiyle. Uzunluk karakteri de aynı alfabeyi kullanır.",
                    },
                ],
                compare: {
                    columns: ["0–63 için karakterler", "45 baytlık satırın uzunluk karakteri"],
                    rows: {
                        uuencode: ['Karakter kodları 32–95 (` ! " # … _), 0 için `', "M"],
                        xxencode: ["+ - 0–9 A–Z a–z", "h"],
                    },
                },
                uses: "Eski e-postalarda ve Usenet'te paylaşılan dosyalar. Yerini MIME'ın Base64'ü almıştır, ancak eski arşivlerde ve Unix araçlarında hâlâ karşınıza çıkabilir.",
                pitfalls: [
                    "uuencode karakterleri arasında çok sayıda sembol bulunur; bunlar karakter kümesi dönüştüren sistemlerden (ASCII ↔ EBCDIC) geçerken bozulabilir. xxencode yalnızca harf, rakam, + ve - kullanarak bunu önler.",
                    "uuencode ile Base64 bitleri aynı şekilde keser ama alfabeleri farklıdır ve birbirini okuyamaz. begin satırı uuencode veya xxencode demektir.",
                    "POSIX'te begin-base64 ile başlayan bir Base64 biçimi de vardır. Bu aracın uuencode'u yalnızca eski biçimi (begin … end) yazar.",
                ],
                notes: {
                    uuencode:
                        "POSIX'in tarihsel algoritması. 0 değeri ` olarak yazılır. “Dosya adı” begin satırındaki adı değiştirir.",
                    xxencode: "+-0–9A–Za–z alfabesiyle uuencode yapısı. Standardı yoktur.",
                },
            },
        },
        numbers: {
            title: "Onaltılık · ikili · sekizli · ondalık",
            text: {
                summary: [
                    "Baytları sayı olarak yazmanın en basit yolu. Bir bayt 0–255 arası bir sayıdır; bu yüzden iki onaltılık, sekiz ikili, üç sekizli veya bir ila üç ondalık basamak tutar. Bir kodlamadan çok baytları gösterme biçimidir; sonuçtaki her bayta tek tek işaret etmenizi sağlar.",
                    "Onaltılık gösterim (RFC 4648'de Base16), baytları yazmanın fiilî standardıdır. Hex dökümü xxd'nin biçimidir; satır başına 16 bayt olmak üzere ofseti, onaltılık değerleri ve karakterleri yan yana gösterir.",
                ],
                facts: [
                    { label: "Onaltılık", value: "Bayt başına 2 karakter (00–ff), 2×" },
                    { label: "İkili", value: "Bayt başına 8 karakter (00000000–11111111)" },
                    { label: "Sekizli", value: "Bayt başına 3 karakter (000–377)" },
                    { label: "Ondalık", value: "Bayt başına 1–3 karakter (0–255)" },
                    { label: "Hex dökümü", value: "Satır başına 16 bayt — ofset · onaltılık · karakterler" },
                ],
                diagram:
                    "Örnek metnin her karakteri için UTF-8 baytlarının dört şekilde yazılışı. Korece bir harf 3 bayt, Latin harfleri ve semboller 1 bayttır. İki onaltılık basamak baytın ilk 4 biti ve son 4 bitidir; ikili gösterim sekiz biti olduğu gibi, sekizli gösterim ise üçer bit (ilk basamak için iki) yazar.",
                how: [
                    {
                        title: "Sayı olarak baytlar",
                        text: "Bir bayt 0–255 arası bir sayıdır. Değişen yalnızca yazıldığı tabandır.",
                    },
                    {
                        title: "Onaltılık",
                        text: "İlk 4 bit ve son 4 bitin her biri 0–9 a–f arasında bir karakter olur. Bu yüzden iki onaltılık basamak bitleri bir bakışta gösterir — e 1110, c 1100 olduğundan ec 11101100'dür.",
                    },
                    {
                        title: "Ayırıcı",
                        text: "“Ayırıcı” boşluk, iki nokta üst üste, 0x veya \\x seçer. Okurken her ayırıcı kabul edilir.",
                    },
                    {
                        title: "Hex dökümü",
                        text: "Her 16 bayt bir satır oluşturur: ofset (sekiz onaltılık basamak), bayt çiftleri hâlinde onaltılık değerler ve karakter olarak gösterilen baytlar. Karakter olarak gösterilemeyen baytlar nokta (.) olarak yazılır. Çıktı, xxd'nin yazdığıyla karakteri karakterine aynıdır.",
                    },
                ],
                compare: {
                    columns: ["Bir bayt", "“안” (UTF-8'de EC 95 88)"],
                    rows: {
                        hex: ["2 karakter", "ec9588"],
                        hexdump: ["2 karakter, her satırda ofset ve karakterlerle", "ec95 88"],
                        binary: ["8 karakter", "11101100 10010101 10001000"],
                        octal: ["3 karakter", "354 225 210"],
                        decimal: ["1–3 karakter", "236 149 136"],
                    },
                },
                uses: "Hash ve anahtar gibi baytlardan oluşan değerleri yazmak (onaltılık), bir dosyanın başına bakmak (hex dökümü), her biti görmek (ikili).",
                pitfalls: [
                    "Onaltılık “48” bir bayttır (H), 48 sayısı değildir. Ondalık bayt olarak aynı H 72'dir.",
                    "Onaltılıkta harf büyüklüğünün anlamı yoktur — EC ile ec aynı bayttır. “Harf büyüklüğü” yalnızca yazarken önemlidir.",
                    "Onaltılığa dönüştürülen metin karakter kümesine bağlıdır. “안” UTF-8'de ec 95 88, EUC-KR'de be c8 olur.",
                    "Ondalık baytlar 1–3 basamak tuttuğu için “Ayırıcı” seçeneği “Yok” iken yazılırsa yeniden ayrılamaz — bu şekilde yazılmış metin okunamaz.",
                ],
                notes: {
                    hex: "RFC 4648 §8'in Base16'sı. “Harf büyüklüğü” ve “Ayırıcı” (boşluk, iki nokta üst üste, 0x, \\x) seçilebilir.",
                    hexdump: "xxd biçimi. hexdump -C, xxd -a ve xxd -s çıktılarını da okur.",
                    binary: "Her bayt için 0 ve 1'den oluşan sekiz basamak.",
                    octal: "Her bayt için üç sekizli basamak (000–377).",
                    decimal: "Her bayt için 0–255 arası bir sayı. “Ayırıcı” boşluk veya virgül seçer.",
                },
            },
        },
        codepoints: {
            title: "Kod noktaları",
            text: {
                summary: [
                    "Unicode dünyadaki her karaktere bir numara verir. Bu numara kod noktasıdır ve U+ ile dört veya daha fazla onaltılık basamak olarak yazılır — “안” U+C548, 😀 U+1F600'dür. Kod noktası bayt değil, karakterin numarasıdır; bu yüzden karakter kümesi önemli değildir.",
                    "UTF-8 ve UTF-16 bu numarayı bayt olarak saklamanın yollarıdır. UTF-8 numaranın büyüklüğüne göre 1–4 bayt kullanır; UTF-16 ise 2 baytlık bir birim (U+FFFF'e kadar) veya vekil çift (surrogate pair) denen iki birim kullanır. JavaScript ve Java'nın \\u kaçışları UTF-16 birimlerini yazar, bu yüzden 😀 iki kaçış olur: \\uD83D\\uDE00.",
                ],
                facts: [
                    { label: "Aralık", value: "U+0000 – U+10FFFF" },
                    { label: "U+ gösterimi", value: "Büyük harfli onaltılık, dört veya daha fazla basamak" },
                    { label: "UTF-8", value: "U+007F'e kadar 1 bayt, U+07FF'e kadar 2, U+FFFF'e kadar 3, ötesi 4" },
                    { label: "UTF-16", value: "U+FFFF'e kadar 2 bayt, ötesi 4 baytlık vekil çift" },
                ],
                diagram:
                    "Örnek metnin her karakteri için kod noktası, UTF-8 baytları, ondalık kod noktası ve JavaScript kaçışı yan yana. Korece bir harf UTF-8'de 3 bayttır ama kod noktası olarak tek bir sayıdır. U+FFFF'in ötesindeki 😀, UTF-8'de 4 bayt, JavaScript'te iki vekildir.",
                how: [
                    {
                        title: "Karakterden sayıya",
                        text: "Her karakterin Unicode tablosundaki numarası bulunur. “안” 50504 numaralıdır, onaltılıkta C548.",
                    },
                    {
                        title: "U+ gösterimi",
                        text: "Numara, dört basamağa kadar baştaki sıfırlarla onaltılık yazılır — virgül U+002C'dir. “Harf büyüklüğü” ile küçük harf seçilebilir.",
                    },
                    {
                        title: "Ondalık gösterim",
                        text: "Aynı numara ondalık yazılır. HTML'deki &#50504; bu numaradır.",
                    },
                    {
                        title: "Ayırıcı",
                        text: "Karakterler boşlukla ayrılır. Ondalıkta “Virgülle ayır” seçilebilir.",
                    },
                ],
                compare: {
                    columns: ["“안”", "“😀”", "Kullanıldığı yer"],
                    rows: {
                        codepoints: ["U+C548", "U+1F600", "Unicode tabloları, belgeler"],
                        "decimal-codepoints": ["50504", "128512", "HTML'de ondalık başvurular, programlar"],
                    },
                },
                uses: "Bir karakterin ne olduğunu bulmak — görünmez karakterleri (U+200B sıfır genişlikli boşluk, U+00A0 bölünmez boşluk) fark etmek veya birbirine benzeyen karakterleri ayırt etmek. Bir belgede bir karakteri tam olarak belirtmek.",
                pitfalls: [
                    "Kod noktası ile UTF-8 baytları farklı sayılardır. “안” U+C548'dir, ama UTF-8 baytları EC 95 88'dir — bunları karıştırıp \\xC5\\x48 yazmak başka bir karakter verir.",
                    "JavaScript ve Java'da dize uzunluğu UTF-16 birimlerini sayar. 😀 tek bir karakterdir ama uzunluğu 2'dir.",
                    "Tek karakter gibi görünen şey birkaç kod noktası olabilir. “é”, tek bir U+00E9 da olabilir, e ve ardından gelen birleşen vurgu işareti U+0301 de.",
                ],
                notes: {
                    codepoints: "Her karakteri U+XXXX olarak yazar. “Harf büyüklüğü” ile küçük harf seçilebilir.",
                    "decimal-codepoints":
                        "Aynı numaralar ondalık olarak. Virgülle ayırmak için “Virgülle ayır” seçeneğini açın.",
                },
            },
        },
        url: {
            title: "URL kodlaması",
            text: {
                summary: [
                    "URL kodlaması (yüzde kodlaması, percent-encoding), URL'ye olduğu gibi giremeyen karakterleri % ve iki onaltılık basamakla yazar. Metin önce bayta dönüştürülür ve her bayt bir %XX olur; böylece “안” üç UTF-8 baytı olarak %EC%95%88 olur.",
                    "Hangi karakterlerin olduğu gibi kalacağı kullanıma bağlıdır. URL'nin bir parçasına (arama terimi, parametre değeri) konulurken & = ? / gibi URL'de anlam taşıyan karakterler bile değişmelidir; bütün bir URL işlenirken ise URL'nin yapısı korunsun diye bu karakterler kalmalıdır. HTML formlarının gönderdiği değerler, boşluğu + olarak yazan başka bir biçimdir.",
                ],
                facts: [
                    { label: "Biçim", value: "%XX — bayt başına üç karakter, onaltılık büyük harfle" },
                    { label: "Her zaman korunan", value: "A–Z a–z 0–9 - . _ ~ (RFC 3986'da unreserved)" },
                    { label: "URL'de anlamı olan", value: ": / ? # [ ] @ ! $ & ' ( ) * + , ; =" },
                    { label: "Standart", value: "RFC 3986 (2005), formlar için WHATWG URL Standard" },
                ],
                diagram:
                    "Üç URL kodlamasının örnek metnin her karakteri için yazdıkları. Üçü de Korece harfleri ve boşlukları değiştirir, ama yalnızca bütün URL'ler için olan kodlama = & / ? işaretlerini korur. Form kodlaması boşluğu %20 yerine + olarak yazar.",
                how: [
                    {
                        title: "Bayta dönüştürülür",
                        text: "Metin karakter kümesiyle (varsayılan UTF-8) bayta dönüştürülür. EUC-KR kullanan eski sitelerin URL'leri için aynı sonucu almak üzere karakter kümesini değiştirin.",
                    },
                    {
                        title: "Kalacaklar seçilir",
                        text: "Her kodlamanın olduğu gibi bıraktığı karakterler bellidir (aşağıdaki tablo). Diğer tüm baytlar değişir.",
                    },
                    {
                        title: "%XX yazılır",
                        text: "Değişecek her bayt % ve iki büyük harfli onaltılık basamak olur. Boşluk %20, % işaretinin kendisi %25 olur.",
                    },
                    {
                        title: "Okurken",
                        text: "%XX yeniden bayta, karakter kümesiyle de metne dönüştürülür. Ardından iki onaltılık basamak gelmeyen bir % o noktada hata olarak bildirilir — tarayıcılar böyle bir % işaretini olduğu gibi bırakır.",
                    },
                ],
                compare: {
                    columns: ["Olduğu gibi kalan", "Boşluk", "& = ? /"],
                    rows: {
                        url: ["A–Z a–z 0–9 - _ . ! ~ * ' ( )", "%20", "Değişir"],
                        "url-reserved": ["Bunlar ve ; , / ? : @ & = + $ #", "%20", "Kalır"],
                        "url-all": ["Yok", "%20", "Değişir"],
                        form: ["A–Z a–z 0–9 * - . _", "+", "Değişir"],
                        query: [
                            "Form ile aynı — her satırda bir ad ve değer",
                            "+",
                            "Yalnızca ad ile değer arasındaki = kalır",
                        ],
                        rfc8187: ["A–Z a–z 0–9 ! # $ & + - . ^ _ ` | ~", "%20", "Yalnızca & kalır"],
                        rfc2231: ["RFC 8187 ile aynı", "%20", "Yalnızca & kalır"],
                    },
                },
                uses: "URL'lerdeki arama terimleri ve parametre değerleri (URL kodlaması), bütün URL'ler (tüm URL biçimi), HTML formlarının gönderdiği gövdeler (form kodlaması) ve indirilen dosyaların Korece veya ASCII dışı adları (HTTP başlıklarında filename*=UTF-8''…, e-postada MIME parametreleri).",
                pitfalls: [
                    "Bütün bir URL'yi “URL kodlaması” ile dönüştürmek :// ve / işaretlerini de değiştirir ve URL'yi bozar. Tersine, bir parametre değerini “tüm URL” ile dönüştürmek değerin içindeki & = işaretlerini bırakır ve değeri yarıda keser — örnek metindeki a=1&b=… böyle bir durumdur.",
                    "+ yalnızca formlarda boşluk anlamına gelir. Gerçekten + olan bir karakteri form okuyan bir yere göndermek için %2B olarak yazın.",
                    "İki kez kodlamak % işaretini %25 yapar (%20 → %2520). Sonuçta %25 görmek, zaten kodlanmış bir değerin yeniden kodlandığı anlamına gelir.",
                    "Farklı bir karakter kümesi farklı sonuç verir. “한글” (Korece “Hangıl”) UTF-8'de %ED%95%9C%EA%B8%80, EUC-KR'de %C7%D1%B1%DB olur.",
                ],
                notes: {
                    url: "JavaScript'in encodeURIComponent işleviyle aynıdır. URL'nin tek bir parçası için — arama terimi, parametre değeri, yolun bir bölümü.",
                    "url-reserved":
                        "encodeURI ile aynıdır. URL'nin yapısını (: / ? # & =) korur ve yalnızca Korece harfler ve boşluklar gibi karakterleri değiştirir.",
                    "url-all": "Harfler ve rakamlar dahil her bayt %XX olarak.",
                    form: "HTML formlarının biçimi (application/x-www-form-urlencoded). Boşluğu + olarak yazar.",
                    query: "= ile birleştirilmiş bir ad ve değerden oluşan her satırı form kodlamasıyla yazar ve satırları & ile birleştirir. Çözme, bir sorgu dizesini veya URL'yi her satıra bir tane olmak üzere adlara ve değerlere ayırır.",
                    rfc8187:
                        "HTTP başlık parametrelerinde (Content-Disposition'daki filename* ve diğerleri) karakter kümesini belirten biçim, UTF-8''…. Bir “Dil etiketi” eklenebilir.",
                    rfc2231:
                        "E-posta (MIME) başlıklarının parametre biçimi. “Parametre adı” seçeneğindeki adın ardından *= ile yazılır.",
                },
            },
        },
        markup: {
            title: "HTML · XML varlıkları",
            text: {
                summary: [
                    "HTML ve XML'de < bir etiketi, & bir varlığı başlatır. Bu yüzden bu tür karakterleri kendileri olarak göstermek için &lt; veya &amp; gibi adla ya da numarayla yazmak gerekir. Bunlar karakter başvurularıdır (varlıklar); karakterler üzerinde çalıştıkları için karakter kümesi önemli değildir.",
                    "HTML'de &copy; gibi 2231 adlandırılmış başvuru varken XML'de yalnızca beş tane vardır: &lt; &gt; &amp; &quot; &apos;. Adı olmayan karakterler ikisinde de numarayla yazılır — &#50504; (ondalık) veya &#xC548; (onaltılık).",
                ],
                facts: [
                    { label: "Değiştirilmesi gereken", value: "Beş karakter < > & \" '" },
                    {
                        label: "Adlandırılmış başvurular",
                        value: "HTML'de 2231 (; olmadan yazılan 106 eski ad dahil), XML'de 5",
                    },
                    { label: "Sayısal başvurular", value: "&#…; (ondalık) · &#x…; (onaltılık)" },
                    { label: "Standart", value: "WHATWG HTML · XML 1.0" },
                ],
                diagram:
                    "“Dönüştürülecek karakterler” seçeneği “ASCII dışı karakterler de” iken yazılmış örnek metin (varsayılan olarak yalnızca beş özel karakter değişir). İkisi de özel karakterleri aynı adlarla, Korece harfleri onaltılık numaralarla yazar. © karakterinin HTML'de adı vardır (&copy;) ve onunla yazılır; XML'de adı yoktur, numara yazılır.",
                how: [
                    {
                        title: "Değişecekler seçilir",
                        text: "Varsayılan olarak yalnızca beş karakter < > & \" ' değişir. “ASCII dışı karakterler de” Korece harfler ve semboller gibi ASCII dışındaki karakterleri de, “Her karakter” (HTML) ise Latin harflerini bile değiştirir.",
                    },
                    {
                        title: "Biçim seçilir",
                        text: "HTML, varsa bir ad (&amp;), yoksa onaltılık bir numara yazar. “Biçim” ile yalnızca ondalık veya yalnızca onaltılık kullanılabilir. XML varsayılan olarak onaltılık numaralar yazar.",
                    },
                    {
                        title: "Okurken",
                        text: "HTML, bir tarayıcının gövde metnini okuduğu gibi okunur — 2231 ad, ; işareti eksik eski adlar ve numaralar için istisnalar (0, U+FFFD'dir; 0x80–0x9F, Windows-1252 karakterleridir). XML yalnızca beş adı ve XML'in izin verdiği karakterlerin numaralarını okur, gerisini hata olarak bildirir.",
                    },
                ],
                compare: {
                    columns: ["Adlandırılmış başvurular", "Sayısal başvurular", "©"],
                    rows: {
                        html: ["2231 (&copy; &nbsp; …)", "&#169; · &#xA9;", "&copy;"],
                        xml: ["Beş: &lt; &gt; &amp; &quot; &apos;", "&#169; · &#xA9;", "&#xA9;"],
                    },
                },
                uses: "İnsanların girdiği metni HTML'de göstermek (etiket olarak okunmasın diye), XML ve RSS'e metin koymak, belgelerde özel semboller yazmak.",
                pitfalls: [
                    "Karakterleri varlıklara dönüştürmek tek başına her yeri güvenli yapmaz. Öznitelik değerleri tırnak içine alınmalıdır; <script> içi veya href içindeki bir javascript: gibi bazı yerler başka kurallar gerektirir.",
                    "İki kez dönüştürmek & işaretini bir kez daha değiştirir (&amp;lt;) ve ekranda &lt; olduğu gibi görünür.",
                    "Gövde metninde HTML, ; işareti eksik eski adları da okur — &copy=1, ©=1 olarak okunur. Metindeki & işaretini her zaman &amp; olarak yazmak güvenlidir.",
                    "XML, HTML'nin adlarını (&nbsp; &copy;) bilmez. HTML'den taşınan metin XML olarak okunduğunda tam orada hata verir.",
                ],
                notes: {
                    html: "WHATWG HTML'nin 2231 adını tanır. “Dönüştürülecek karakterler” ve “Biçim” (ad, ondalık, onaltılık) seçilebilir.",
                    xml: "XML 1.0'ın beş adı. “Dönüştürülecek karakterler” ve “Biçim” (onaltılık, ondalık) seçilebilir.",
                },
            },
        },
        punycode: {
            title: "Punycode · uluslararası alan adları",
            text: {
                summary: [
                    "Alan adlarında başlangıçta yalnızca harf, rakam ve tire kullanılabiliyordu. Korece ve diğer yazı sistemlerindeki alan adları, noktalar arasındaki her parça (etiket) Punycode ile ASCII bir dizeye dönüştürülüp xn-- ön ekini aldığı için çalışır — “한국어.kr” aslında xn--3e0bk47br7k.kr'dir.",
                    "Punycode (RFC 3492) önce metnin ASCII karakterlerini olduğu gibi kopyalar, sonra diğer her karakterin nereye girdiğini ve ne olduğunu bir tirenin ardından 36 tabanında (a–z 0–9) basamaklarla yazar. Uluslararası alan adları (IDNA), bu sonucun önüne xn-- koyan kuraldır.",
                ],
                facts: [
                    { label: "Sonucun karakterleri", value: "a–z 0–9 - (36 tabanı: a–z 0–25, 0–9 26–35)" },
                    { label: "Sınırlayıcı", value: "ASCII karakterlerinden sonraki son -" },
                    { label: "Alan adı ön eki", value: "xn--" },
                    { label: "Etiket uzunluğu", value: "xn-- dahil en fazla 63 bayt" },
                    { label: "Standart", value: "RFC 3492 (2003) · RFC 5890 · 5891 (2010)" },
                ],
                diagram:
                    "Örnek metnin Punycode'a ve alan adına dönüşümü. ASCII karakterleri sırayla olduğu gibi kalır ve ardından bir tire gelir. Diğer karakterler için hangi kod noktasının nereye girdiği farklar olarak hesaplanır ve 36 tabanında değişken uzunluklu sayılarla yazılır. Alan adının önüne xn-- gelir.",
                how: [
                    {
                        title: "ASCII karakterleri kopyalanır",
                        text: "Metnin ASCII karakterleri sırayla olduğu gibi yazılır; varsa ardından - eklenir.",
                    },
                    {
                        title: "Geri kalanların konumları ve değerleri",
                        text: "ASCII olmayan karakterler en küçük kod noktasından başlayarak birer birer alınır; “o ana kadarki metnin hangi konumuna girdiği” ve “kod noktasının ne kadar arttığı” tek bir sayıda (delta) birleştirilir.",
                    },
                    {
                        title: "Değişken uzunluklu 36 tabanı",
                        text: "Bu sayı 36 tabanında değişken uzunluklu bir sayı olarak yazılır. Her basamağın bir eşiği vardır ve eşiğin altındaki bir basamak sayıyı bitirir; böylece sayılar sınırlayıcı olmadan art arda gelir. Eşik önceki sayılara göre ayarlanır (bias).",
                    },
                    {
                        title: "xn-- eklenir (IDNA)",
                        text: "Bir alan adı etiket etiket dönüştürülür. Yalnızca ASCII içeren etiketler olduğu gibi kalır; diğerleri küçük harfe ve NFC'ye çevrilir, Punycode'a dönüştürülür ve xn-- alır.",
                    },
                ],
                compare: {
                    columns: ["“한국어.kr”", "“Bücher.de”"],
                    rows: {
                        punycode: [".kr-lt8l948gbwt", "Bcher.de-65a"],
                        idna: ["xn--3e0bk47br7k.kr", "xn--bcher-kva.de"],
                    },
                },
                uses: "Korece veya Japonca gibi ASCII dışı alan adlarının DNS'te, sertifikalarda ve e-posta adreslerinde işlenmesi. Tarayıcının adres çubuğuna yazılan Korece bir alan adı, bağlanmak için aslında xn-- biçimine dönüştürülür.",
                pitfalls: [
                    "Punycode sonucu tek başına bir alan adı değildir. 한국어.kr adresini bütün olarak “Punycode” ile dönüştürmek noktayı tek bir metnin parçası sayar ve yanlış bir değer verir (yukarıdaki tablo) — alan adları için “Uluslararası alan adı” kullanın.",
                    "Punycode büyük/küçük harfi korur (Bücher → Bcher-kva). Alan adlarında harf büyüklüğü önemsiz olduğundan IDNA dönüştürmeden önce küçük harfe çevirir.",
                    "Birbirine benzeyen karakterlerden yapılmış sahte alan adları vardır (Latin a yerine Kiril а). xn-- biçiminde bakıldığında farklı alan adları olarak görünürler.",
                    "Bu aracın IDNA'sı yalnızca NFC'ye ve küçük harfe çevirir. UTS #46 eşlemesinin geri kalanını (tam genişlikli karakterler, izin verilmeyen karakterlerin elenmesi) yapmaz, bu yüzden nadir adlar tarayıcılardan farklı çıkabilir.",
                ],
                notes: {
                    punycode: "RFC 3492. Tüm metni tek parça olarak dönüştürür ve xn-- eklemez.",
                    idna: "Bir alan adının her etiketini NFC'ye ve küçük harfe çevirir, Punycode'a dönüştürür ve xn-- ekler. Okurken yalnızca xn-- etiketlerini geri çevirir.",
                },
            },
        },
        escapes: {
            title: "Dize kaçış karakterleri",
            text: {
                summary: [
                    'Koddaki dizeler tırnak içine alınır. Bu yüzden dizenin içindeki tırnaklar, kaçışları başlatan ters eğik çizgi ve satır sonu gibi karakterler olduğu gibi yazılamaz; \\" \\\\ \\n gibi ters eğik çizgiyle başlayan kaçışlarla yazılır. Diller, neyin değişmesi gerektiği ve Korece harfler gibi karakterleri nasıl yazdıkları konusunda biraz farklıdır.',
                    "JavaScript ve Java karakterleri UTF-16 birimleri olarak \\uXXXX ile; Python kod noktalarını \\uXXXX ve \\UXXXXXXXX ile; C ve Python baytları UTF-8 baytlarını \\xHH ile yazar. Kabuk, SQL ve CSV ise ters eğik çizgi yerine tırnak içine alır.",
                ],
                facts: [
                    {
                        label: "Değiştirilmesi gereken",
                        value: "Dilin tırnakları, ters eğik çizgi ve satır sonu gibi denetim karakterleri",
                    },
                    { label: "JSON", value: '" \\ ve U+0000–U+001F her zaman (RFC 8259 §7)' },
                    {
                        label: "Korece “안”",
                        value: "\\uC548 (JavaScript · Java) · \\uc548 (Python) · \\xec\\x95\\x88 (C) · \\c548 (CSS)",
                    },
                    { label: "U+FFFF ötesi “😀”", value: "\\uD83D\\uDE00 (vekil çift) · \\U0001f600 (Python)" },
                ],
                diagram:
                    "Üç dilin örnek metnin değişen karakterlerini nasıl yazdığı. Tırnak, sekme, ters eğik çizgi ve satır sonu üçünde de aynı kısa kaçışları alır; ama JSON Korece harfleri olduğu gibi bırakır, JavaScript UTF-16 birimlerini, C ise UTF-8 baytlarını yazar.",
                how: [
                    {
                        title: "Değişmesi gerekenler",
                        text: "O dilde bir dizeyi bitiren veya bir kaçışı başlatan karakterler (tırnaklar, ters eğik çizgi) ile satır sonu ve sekme gibi denetim karakterleri değiştirilir.",
                    },
                    {
                        title: "Kısa kaçışlar",
                        text: "Yaygın denetim karakterleri \\n (satır sonu), \\t (sekme) ve \\r gibi kısa yazılır.",
                    },
                    {
                        title: "ASCII dışı karakterler",
                        text: "JSON bunları varsayılan olarak olduğu gibi bırakır (“ASCII dışı karakterleri kaçışla yaz” bunu değiştirir). JavaScript ve Java \\uXXXX, Python \\uXXXX ve \\UXXXXXXXX, CSS \\ ve ardından bir boşluk gelen onaltılık sayı, C ve Python baytları ise her UTF-8 baytı için \\xHH yazar.",
                    },
                    {
                        title: "Tırnak içine alan diller",
                        text: "Kabuk tek tırnak içine alır ve içerideki ' karakterini '\"'\"' olarak yazar; SQL '…' içindeki ' karakterini '' olarak yazar; CSV gerektiğinde \"…\" içine alır ve içerideki \" karakterini \"\" olarak yazar.",
                    },
                ],
                compare: {
                    columns: ["“안”", "Satır sonu", "“'”", "“😀”"],
                    rows: {
                        json: ["안", "\\n", "'", "😀"],
                        javascript: ["\\uC548", "\\n", "\\'", "\\uD83D\\uDE00"],
                        python: ["\\uc548", "\\n", "'", "\\U0001f600"],
                        "python-bytes": ["b'\\xec\\x95\\x88'", "b'\\n'", 'b"\'"', "b'\\xf0\\x9f\\x98\\x80'"],
                        java: ["\\uC548", "\\n", "\\'", "\\uD83D\\uDE00"],
                        properties: ["\\uC548", "Olduğu gibi", "'", "\\uD83D\\uDE00"],
                        c: ["\\xec\\x95\\x88", "\\n", "'", "\\xf0\\x9f\\x98\\x80"],
                        css: ["\\c548 + boşluk", "\\a + boşluk", "'", "\\1f600 + boşluk"],
                        "percent-u": ["%uC548", "%0A", "%27", "%uD83D%uDE00"],
                        regex: ["안", "Olduğu gibi", "'", "😀"],
                        shell: ["'안'", "'…' içinde olduğu gibi", "''\"'\"''", "'😀'"],
                        sql: ["'안'", "'…' içinde olduğu gibi", "''''", "'😀'"],
                        csv: ["안", '"…" içine alınır', "'", "😀"],
                    },
                },
                uses: "JSON'u elle yazmak, metni koda yapıştırmak, günlüklerdeki \\uC548 gibi metinleri okumak, değerleri kabuk komutlarına veya SQL'e koymak.",
                pitfalls: [
                    "Kurallar dilden dile değişir; bu yüzden başka bir dilin kaçışları hata verir veya farklı okunur. Python'un \\U0001f600 kaçışı JavaScript'te yoktur, JavaScript'in \\' kaçışı da JSON'da geçersizdir.",
                    "Java, kodu okumadan önce \\u kaçışlarını karakterlere çevirir. Bu yüzden '\\u000a' karakter değişmezi gerçek bir satır sonuna dönüşür ve derlenmez (JLS §3.3) — satır sonunu \\n olarak yazın.",
                    'C\'nin \\x kaçışı ardından gelen tüm onaltılık basamakları okur. \\xA kaçışının hemen ardından B yazmak tek bir bayt olan \\xAB\'yi oluşturur; bu yüzden dizeyi "\\xA" "B" şeklinde bölün.',
                    "JSON dizelerinde Korece harflerin kaçışla yazılması gerekmez. \\uC548 ile 안 aynı karakterdir.",
                    "Kabuk veya SQL için değerleri kaçışla yazmak son çaredir. Mümkünse SQL'de parametre bağlama, kabukta argüman dizisi kullanın.",
                ],
                notes: {
                    json: 'RFC 8259. “ASCII dışı karakterleri kaçışla yaz” Korece harfleri de \\uXXXX olarak yazar; “Tırnak içine al” iki uca " ekler.',
                    javascript:
                        "ECMAScript dizeleri. “Kısa kaçışlar” \\xHH, “Süslü parantezli kaçışlar” ise \\u{1F600} biçimini yazar.",
                    python: "Python dizeleri (unicode_escape). U+FFFF ötesinde \\U ve sekiz basamak.",
                    "python-bytes": "UTF-8 baytlarını repr(bytes) gibi b'…' olarak yazar.",
                    java: "Java ve C# dizeleri. Yalnızca dört basamaklı \\uXXXX vardır; bu yüzden U+FFFF ötesinde iki vekil yazar.",
                    properties:
                        "Java .properties dosyaları (native2ascii). Yalnızca ASCII dışı karakterleri \\uXXXX olarak yazar, gerisini olduğu gibi bırakır.",
                    c: "C ve C++ dizeleri. UTF-8 baytlarını \\xHH olarak yazar (“Biçim” ile sekizli \\ooo olarak).",
                    css: "CSS'in \\ ve onaltılık sayısı (bir ila altı basamak). Sonraki karakterle birleşmesin diye bir boşluk ekler.",
                    "percent-u":
                        "Eski JavaScript'in escape() işleviyle aynıdır. Yalnızca standardın bir ekinde (Annex B) kalmış eski bir özellik.",
                    regex: "Düzenli ifadelerde anlam taşıyan karakterlerin önüne \\ koyar; böylece yalnızca kendileriyle eşleşirler.",
                    shell: "POSIX kabuğunun tek tırnakları içine alır. İçerideki ' karakteri '\"'\"' olarak yazılır.",
                    sql: "SQL'in '…' biçimi. İçerideki ' karakteri '' olarak yazılır. Yalnızca içini yazmak için “Tırnak içine al” seçeneğini kapatın.",
                    csv: 'RFC 4180. Virgül, tırnak veya satır sonu varsa "…" içine alır ve " karakterini "" olarak yazar.',
                },
            },
        },
        mail: {
            title: "E-posta kodlamaları",
            text: {
                summary: [
                    "E-posta başlangıçta yalnızca 7 bitlik ASCII metin taşımak için tasarlandı. Bu yüzden Korece veya ASCII dışı başka bir metinle gövde ya da konu göndermek için metnin ASCII ile sarılması gerekir; MIME bunun yolunu tanımladı — gövde Base64 veya Quoted-Printable ile, konu gibi başlıklar ise =?UTF-8?B?…?= biçiminde kodlanmış sözcüklerle.",
                    "Quoted-Printable çoğunlukla İngilizce olan metne uygundur. ASCII karakterlerini olduğu gibi bırakır ve yalnızca diğer baytları =XX olarak yazar; böylece insanlar yine de okuyabilir. UTF-7, Unicode karakterlerini ASCII ile yazmanın eski bir yoludur; IMAP posta kutusu adlarını onun bir varyantıyla yazar.",
                ],
                facts: [
                    {
                        label: "Quoted-Printable",
                        value: "=XX — bayt başına üç karakter, satırlar en fazla 76 karakter, satır sonundaki = satırı sürdürür",
                    },
                    { label: "Kodlanmış sözcük", value: "=?…?B?…?= veya =?…?Q?…?= — her biri en fazla 75 karakter" },
                    { label: "UTF-7", value: "+ ile başlar, UTF-16'yı Base64 ile yazar, - ile biter" },
                    {
                        label: "IMAP UTF-7",
                        value: "& ile başlar, Base64'ün / karakteri yerine , kullanır — & işaretinin kendisi &-",
                    },
                    { label: "Standart", value: "RFC 2045 · 2047 (1996) · RFC 2152 (1997) · RFC 3501 (2003)" },
                ],
                diagram:
                    "Quoted-Printable ve UTF-7'nin örnek metnin değişen karakterlerini teker teker nasıl yazdığı. QP her UTF-8 baytı için =XX yazar ve = işaretinin kendisini =3D yapar. UTF-7 karakterleri UTF-16'ya çevirir, Base64 ile yazar ve + ile - arasına alır. Bütün bir metin dönüştürülürken art arda gelen karakterler bir arada alınır; bu yüzden aşağıdaki örneklerdeki sonuçlar daha kısadır.",
                how: [
                    {
                        title: "Quoted-Printable",
                        text: "! ile ~ arasındaki ASCII karakterleri = dışında olduğu gibi kalır; diğer baytlar = ve iki büyük harfli onaltılık basamak olur. Satır sonundaki boşluk veya sekme =20 ya da =09 olur.",
                    },
                    {
                        title: "Satırlar bölünür",
                        text: "76 karakterden uzun bir satır = ile biter ve sonraki satırda sürer (yumuşak satır sonu). Okurken = ve o satır sonu kaldırılır. Metnin kendi satır sonları satır sonu olarak kalır; bunları da =0D=0A gibi bayt olarak yazmak için “İkili” seçeneğini açın.",
                    },
                    {
                        title: "Kodlanmış sözcükler (e-posta konuları)",
                        text: "Metin =?UTF-8?B?Base64?= veya =?UTF-8?Q?…?= olarak yazılır. 75 karakterden uzun bir sözcük, karakterler bölünmeden birkaç sözcüğe ayrılır. Q, QP'ye benzer ama boşluğu _ olarak yazar.",
                    },
                    {
                        title: "UTF-7",
                        text: "Harfler, rakamlar ve bazı semboller olduğu gibi kalır; diğer karakterler UTF-16'ya çevrilir, Base64 ile yazılır ve + ile - arasına alınır. + işaretinin kendisi +- olur. ! \" # gibi isteğe bağlı karakterleri de içine almak için “İsteğe bağlı karakterleri olduğu gibi bırak” seçeneğini kapatın.",
                    },
                    {
                        title: "IMAP UTF-7",
                        text: "+ yerine & ile başlatıp - ile kapatır ve Base64'ün / karakteri yerine , kullanır. & işaretinin kendisi &- olur.",
                    },
                ],
                compare: {
                    columns: ["“안녕하세요”", "Kullanıldığı yer"],
                    rows: {
                        "quoted-printable": ["=EC=95=88=EB=85=95=ED=95=98=EC=84=B8=EC=9A=94", "E-posta gövdeleri"],
                        "mime-header": ["=?UTF-8?B?7JWI64WV7ZWY7IS47JqU?=", "E-posta başlıkları — konu, gönderen adı"],
                        utf7: ["+xUixVdVYwTjGlA-", "Eski e-posta"],
                        "imap-utf7": ["&xUixVdVYwTjGlA-", "IMAP posta kutusu adları"],
                    },
                },
                uses: "E-posta gövdeleri (Quoted-Printable, Base64), konular ve gönderen adları (kodlanmış sözcükler), ek adları (URL kodlaması ailesindeki “MIME parametresi”) ve IMAP sunucularındaki Korece veya ASCII dışı posta kutusu adları (IMAP değiştirilmiş UTF-7).",
                pitfalls: [
                    "Quoted-Printable'da = her zaman bir kaçış başlatır. Metindeki bir = işareti =3D olarak yazılmalıdır; satır sonundaki = ise satırın sürdüğünü gösterir — bir karakter değildir.",
                    "Çoğunlukla Korece olan metin Quoted-Printable'da bayt başına üç karaktere çıkar ve Base64'ten uzun olur (aşağıdaki tabloda “안녕하세요”).",
                    "Kodlanmış sözcükler yalnızca başlıklarda kullanılır. Gövdedeki =?UTF-8?B?…?= sadece karakterlerdir.",
                    "UTF-7 aynı metni, isteğe bağlı karakterlerin olduğu gibi kalıp kalmamasına göre farklı yazar. Karşılaştırırken “İsteğe bağlı karakterleri olduğu gibi bırak” seçeneğini aynı tutun.",
                    "IMAP UTF-7 ile UTF-7'nin adları benzer ama birbirini okuyamaz (& ve +, , ve /).",
                ],
                notes: {
                    "quoted-printable":
                        "RFC 2045 §6.7. Satır sonlarını da =0D=0A gibi bayt olarak yazmak için “İkili” seçeneğini açın.",
                    "mime-header": "RFC 2047. “Kodlama” B (Base64) veya Q (Quoted-Printable'a benzer bir biçim) seçer.",
                    utf7: "RFC 2152. İsteğe bağlı karakterleri de Base64 içine almak için “İsteğe bağlı karakterleri olduğu gibi bırak” seçeneğini kapatın.",
                    "imap-utf7": "RFC 3501 §5.1.3'teki posta kutusu adı biçimi.",
                },
            },
        },
        compression: {
            title: "Sıkıştırma",
            text: {
                summary: [
                    "Sıkıştırma baytlardaki tekrarları bulur ve onları daha az bayta indirir. Sonuç metin değil bayttır; bu yüzden bu araç onu onaltılık olarak gösterir ve metin olarak göndermek için Base64 gibi bir kodlamadan daha geçirilmesi gerekir — “Kodla” sekmesinde sıkıştırılmış bir sonuç bir adım olarak tutulup kodlanmaya devam edilebilir.",
                    "gzip, zlib (deflate) ve ham deflate aynı sıkıştırılmış veriyi, DEFLATE'i (RFC 1951) taşır ve yalnızca çevresindeki başlık ve sonlukta farklıdır. Brotli (RFC 7932), yerleşik sabit bir sözlüğe sahip ayrı bir biçimdir.",
                ],
                facts: [
                    {
                        label: "gzip",
                        value: "10 baytlık başlık + DEFLATE + CRC-32 ve orijinal boyut, 8 bayt (RFC 1952)",
                    },
                    { label: "zlib (deflate)", value: "2 baytlık başlık + DEFLATE + Adler-32, 4 bayt (RFC 1950)" },
                    { label: "Ham deflate", value: "Yalnızca DEFLATE verisi (RFC 1951)" },
                    { label: "Brotli", value: "RFC 7932 (2016) — HTTP'de Content-Encoding: br, WOFF 2.0 yazı tipleri" },
                    { label: "Tarayıcı", value: "Brotli yalnızca tarayıcının desteklediği yerde" },
                ],
                diagram:
                    "Örnek metnin bir kez ve 50 kez tekrarlanmış hâliyle sıkıştırılmış boyutları. Kısa metin başlık ve sonluk yüzünden büyür bile (gzip her zaman 18 bayt ekler), çok tekrar içeren metin ise çok küçülür. Bu tarayıcının desteklemediği biçimler boş kalır.",
                how: [
                    {
                        title: "Tekrarlar bulunur",
                        text: "Daha önce görülmüş bir bayt dizisi yeniden geldiğinde “şu kadar bayt geriden şu kadar bayt kopyala” olarak yazılır.",
                    },
                    {
                        title: "Yaygın olana kısa kodlar",
                        text: "Yaygın baytlar ve kopyalama komutları kısa, nadir olanlar uzun bit dizileri alır (Huffman kodlaması).",
                    },
                    {
                        title: "Başlık ve sonluk",
                        text: "gzip öne 1f 8b ile başlayan 10 bayt, arkaya CRC-32 ve orijinal boyuttan oluşan 8 bayt koyar. zlib öne 2 bayt, arkaya Adler-32'den oluşan 4 bayt ekler; ham deflate hiçbir şey eklemez. Örnek metnin 34, 22 ve 16 baytlık boyutları tam olarak bu farktan gelir.",
                    },
                    {
                        title: "Geri çevirme",
                        text: "Sıkıştırılmış baytlar bozuk ya da kesikse veya ardından başka baytlar geliyorsa hata bildirilir.",
                    },
                ],
                compare: {
                    columns: ["Önde", "Arkada", "Kullanıldığı yer"],
                    rows: {
                        gzip: ["10 bayt (1f 8b …)", "CRC-32 ve orijinal boyut, 8 bayt", ".gz dosyaları, HTTP'de gzip"],
                        deflate: ["2 bayt", "Adler-32, 4 bayt", "HTTP'de deflate, CompressionStream'de deflate"],
                        "deflate-raw": ["Yok", "Yok", "ZIP dosyalarının içi, SAML istekleri"],
                        brotli: ["Yok", "Yok", "HTTP'de br, WOFF 2.0 yazı tipleri"],
                    },
                },
                uses: "Web sunucularının gönderdiği belgeler (HTTP'de Content-Encoding), .gz ve .zip dosyaları ve SAML gibi sıkıştırılıp ardından Base64 ve URL kodlamasından geçirilerek URL'de taşınan değerler.",
                pitfalls: [
                    "Kısa veri sıkıştırılınca büyür — yukarıdaki şeklin ilk satırında olduğu gibi.",
                    "“deflate” adı iki şey anlamına gelir. HTTP'nin ve CompressionStream'in deflate'i zlib başlıklı biçimdir, ham deflate'in ise başlığı yoktur. Birbirlerini okuyamazlar.",
                    "Sıkıştırılmış baytlar metin değildir. Metin olarak kopyalanınca baytlar bozulur; bu yüzden Base64 gibi bir kodlamadan geçirilir.",
                    "Brotli desteği tarayıcıdan tarayıcıya değişir. Bu tarayıcının desteklemediği yerde araç “Bu tarayıcı bunu desteklemiyor” der.",
                ],
                notes: {
                    gzip: "RFC 1952. Sonuç 1f 8b ile başlar.",
                    deflate: "RFC 1950'nin zlib biçimi — CompressionStream'deki deflate ile aynıdır.",
                    "deflate-raw": "Yalnızca RFC 1951'in DEFLATE verisi — başlık da sonluk da yok.",
                    brotli: "RFC 7932. Yalnızca tarayıcının desteklediği yerde çalışır.",
                },
            },
        },
    },
};
