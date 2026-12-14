<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="Uygulama simgesi"></p>

<h1 align="center">Web için Kodlayıcı/Kod Çözücü</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white">
  <img alt="Svelte 5" src="https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/tr/services/encoder-decoder/">Web sitesi</a> · <a href="https://hobbyworker.me/tr/projects/encoder-decoder/">Blog</a> · <a href="mailto:support@hobbyworker.me">İletişim</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <b>Türkçe</b> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

Bir metni veya dosyayı birçok kodlamayla aynı anda kodlayan (başlangıçta Base64, Base64URL, onaltılık gösterim, URL
kodlaması, HTML varlıkları ve JavaScript dizesi; açıldığında 61 kodlamadan herhangi biri) ve bunun tersini yaparak
kodlanmış değerleri çözen bir web bileşeni. Kodlanmış bir değer yapıştırın; araç bunun hangi kodlama olduğunu bulur ve
orijinal hâlini gösterir. Birkaç kez kodlanmış bir değer katman katman çözülür ve her katman, geri dönülebilecek bir
adım olur. Her şey tarayıcıda gerçekleşir: Metin, dosya ve sonuçlar hiçbir yere gönderilmez.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="Bir cümle yazılmış hâlde “Kodla” sekmesindeki Kodlayıcı/Kod Çözücü: cümlenin Base64, Base64URL, onaltılık gösterim, URL kodlaması, HTML varlıkları ve JavaScript dizesi sonuçları; her birinin yanında seçenekler, kopyalama, indirme ve yeniden kodlama düğmeleri">
  </picture>
</p>

| Grup                    | Kodlamalar                                                                                                                                                                                                                                                          |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Base64 ve benzerleri    | Base64 · Base64URL · Base32 · Base32hex · Crockford Base32 · z-base-32 · Base45 · Base58 · Base58Check · Base36 · Base62 · Ascii85 · Z85 · Base85 (RFC 1924) · basE91 · Bech32 · Bech32m · uuencode · xxencode · Özel alfabe                                        |
| Sayı olarak baytlar     | Onaltılık gösterim · Hex dökümü · İkili gösterim · Sekizli gösterim · Ondalık baytlar · Unicode kod noktaları · Ondalık kod noktaları                                                                                                                               |
| URL'ler ve web          | URL kodlaması · URL kodlaması (tüm URL) · URL kodlaması (her karakter) · Form kodlaması · Sorgu dizesi · HTML varlıkları · XML kaçışları · Punycode · Uluslararası alan adı · Data URI · HTTP Basic kimlik doğrulaması · HTTP başlık parametresi · MIME parametresi |
| Dize kaçış karakterleri | JSON dizesi · JavaScript dizesi · Python dizesi · Python baytları · Java ve C# dizesi · Java .properties · C dizesi · CSS kaçışları · %u kaçışları · Düzenli ifade · Kabuk tırnaklama · SQL dizesi · CSV alanı                                                      |
| E-posta                 | Quoted-Printable · MIME kodlanmış sözcük · UTF-7 · IMAP değiştirilmiş UTF-7                                                                                                                                                                                         |
| Sıkıştırma              | gzip · zlib (deflate) · Ham deflate · Brotli                                                                                                                                                                                                                        |

- **Çöz** — bir değer yapıştırın; her kodlama onu okumayı dener. Sonuçlar en iyiden başlayarak sıralanır; değer o
  kodlamanın izlerini taşıyorsa ve ortaya çıkan şey anlamlı bir içeriğe benziyorsa ilk sonuç **En olası** olarak
  işaretlenir. Aynı olan sonuçlar tek sonuç olarak gösterilir; düşük olasılıklı sonuçlar, hiçbir şeyi değiştirmeyen
  kodlamalar ve değeri okuyamayan kodlamalar (neyin yanlış gittiğiyle birlikte) ise katlanmış olarak durur.
- **Tüm katmanları çöz** — birkaç kez kodlanmış bir değer (örneğin Base64 içindeki URL kodlamalı bir metin) girilir
  girilmez sonuna kadar, en fazla 8 katman çözülür. Her katman bir adımdır; sonucunu görmek için bir adıma basın ve
  adımlar arasında ileri geri gidin. Anahtar kapalıyken her seferinde bir katman çözülür.
- **Adımlar** — kodlarken de çözerken de herhangi bir sonuç bir sonraki girdi olarak alınabilir; böylece gzip,
  ardından Base64, ardından URL kodlaması gibi bir zincir adım adım kurulur.
- **Dosyalar ve baytlar** — metin yerine 10 MB boyutuna kadar bir dosya bırakılabilir, yapıştırılabilir veya
  seçilebilir. Çözme sonucunda ortaya çıkan şey her zaman metin değildir: Baytlar boyutlarıyla, onaltılık olarak ilk
  baytlarıyla ve hangi tür dosya olduklarıyla, görseller ise bir önizlemeyle gösterilir; bunlar o türün uzantısıyla
  indirilir.
- **Karakter kümeleri** — baytlar üzerinde çalışan bir kodlama, metni önce baytlara dönüştürür: UTF-8 ile veya 30
  karakter kümesinden herhangi biriyle (UTF-16, UTF-32, EUC-KR, Shift_JIS, GBK, Big5, windows-1252 ve diğerleri),
  istenirse bayt sırası işareti ve Windows satır sonlarıyla. Çözülen baytlar aynı karakter kümesiyle metin olarak
  okunur.
- **Seçenekler** — kodlamaların çoğunun kendine özgü seçenekleri vardır: Base64'ün dolgusu ve satır uzunluğu,
  Base58'in alfabesi, onaltılık gösterimin ayırıcısı ve harf büyüklüğü, bir kaçışın hangi karakterleri etkilediği ve
  benzerleri.
- **Rehber** — üçüncü bir sekme, kodlamaları her aile için bir sayfa olacak şekilde açıklar: ailenin temel bilgileri,
  aracın bir örnek metinden kendisinin çizdiği bir şekil, nasıl çalıştığı, nerede kullanıldığı ve nerede kolayca hata
  yapıldığı.

<p align="center"><img src="../.github/decode.png" width="720" alt="“Tüm katmanları çöz” açıkken bir Base64 değeri yapıştırılmış “Çöz” sekmesi: Girdi, Base64 ve URL kodlaması adımları ile son adımın sonucu, yani başlangıçtaki cümle"></p>

<p align="center"><img src="../.github/guide.png" width="720" alt="Base64 sayfası açık olan “Rehber” sekmesi: solda sayfa listesi, sağda bir bilgi tablosu (64 karakter, 3 bayttan 4 karaktere, RFC 4648) ve onun altında bir örnek metnin baytlarının ve bitlerinin 6 bitlik gruplara ve bunların karakterlerine yeniden gruplanışını gösteren bir şekil"></p>

Her kodlama burada, kütüphane kullanılmadan, kendi belirtiminden yola çıkılarak TypeScript ile yazılmıştır; belirtimin
kendi test değerleriyle ve kodladığı şeyin geri çözülmesiyle sınanır. Yalnızca sıkıştırmalar tarayıcınındır
(`CompressionStream`); HTML varlıklarının adları ise HTML Standard'ın tablosundan alınmıştır.

Araç 22 dilde kullanılabilir: İngilizce, Korece, Japonca, Çince (Basitleştirilmiş ve Geleneksel), Almanca, İspanyolca
(İspanya ve Latin Amerika), Fransızca, İtalyanca, Portekizce (Portekiz ve Brezilya), Felemenkçe, İsveççe, Lehçe,
Rusça, Türkçe, Arapça, Hintçe, Tayca, Endonezce ve Vietnamca. Araç, içinde bulunduğu sayfanın dilini kullanır; diğer
dillerde İngilizce gösterilir. Renkleri cihazın açık veya koyu tema ayarına, sayfa kendi ayarını aktarıyorsa
sayfanınkine uyar.

Bu depodaki kaynak kod MIT lisanslıdır. En üstteki simge tanıtım amacıyla gösterilir: MIT lisansıyla değil
CC BY-SA 4.0 ile lisanslanmıştır ([`licenses/CC-BY-SA-4.0.txt`](../licenses/CC-BY-SA-4.0.txt)) ve bu depodan yapılan
derlemelerde bulunmaz.

## Deneyin

Kodlayıcı/Kod Çözücü, [hobbyworker.me](https://hobbyworker.me/tr/services/encoder-decoder/) adresinde 22 dilin tümünde
kullanılabilir.

## Gereksinimler

- Güncel bir tarayıcı: Chrome veya Edge 117 ve üzeri, Safari 16.4 ve üzeri, Firefox 114 ve üzeri.
- Brotli, `CompressionStream` özelliğinde Brotli bulunan bir tarayıcı gerektirir; bu yazının yazıldığı sırada bunlar
  Firefox 147 ve Safari 18.4'tür, Chrome ve Edge ise değildir. Diğer üç sıkıştırma yukarıdaki tarayıcıların hepsinde
  çalışır.
- Hiçbir yerle bağlantı kurulmaz: Araç, kendi dosyalarını yüklemek dışında hiçbir istek göndermez. Content Security
  Policy; bu dosyalara (`script-src 'self'`), worker'a (`worker-src 'self'`; `worker-src` tanımlı değilse
  `script-src`), öğenin kendi shadow root'una yerleştirdiği stillere (`style-src 'unsafe-inline'`) ve çözülen bir
  görselin önizlemesi için `img-src blob:` kaynağına izin vermelidir.

## Derleme

```sh
npm install
npm run dev     # 5188 numaralı portta demo sayfası; dil, tema ve genişlik seçicileriyle
npm test        # birim testleri (Vitest)
npm run build   # dist/encoder-decoder.js, chunk'ları ve THIRD_PARTY_LICENSES.txt
```

Derleme ve testler Node.js 24 ile doğrulanmıştır.

`dist/encoder-decoder.js`, Svelte'i içeren ve yüklendiğinde `<encoder-decoder>` öğesini kaydeden bir ES modülüdür.
Yanında, gerektiğinde yüklenen chunk'ları bulunur: dönüştürmeyi yapan worker (`encoder-decoder-worker-….js`),
İngilizce rehber (`encoder-decoder-en-….js`) ve diğer her dil için o dilin metinleri ile rehberi
(`encoder-decoder-ko-….js` adlı iki dosya). Bunları tek bir klasörde tutun ve `THIRD_PARTY_LICENSES.txt` dosyasını da
onlarla birlikte dağıtın.

## Kullanım

1. İlk sekme olan **Kodla**: Bir metin yazın veya yapıştırın; kodlanmış değerler siz yazdıkça, açık olan her kodlama
   için bir satır olacak şekilde görünür. Ya da metin kutusuna bir dosya bırakın, bir dosya yapıştırın veya
   **Dosya seç** düğmesine basın: Metin kutusu dosyanın kartına dönüşür, **Dosyayı kaldır** ise metin kutusunu geri
   getirir. 50.000 karakterden uzun bir metin gösterilemeyecek kadar uzundur: Metin kutusu, metnin boyutunu gösteren
   bir karta dönüşür; yine de metnin tamamı dönüştürülür ve **Metni temizle** boş metin kutusunu geri getirir.
2. **Kodlamaları seç**, 61 kodlamanın tümünün listesini yukarıdaki altı gruba ayrılmış olarak açar; her kodlamanın,
   rehberdeki sayfasını açan bir düğmesi vardır ve **Varsayılanlara sıfırla** ilk altı kodlamayı yeniden açık duruma
   getirir. Sonuçların son satırı olan **Diğer kodlamaları aç** da aynı listeyi açar. Açık olan kodlamalar cihazda
   hatırlanır.
3. Her sonucun düğmeleri vardır: kodlamanın kendi ayarları için **Seçenekler**, bir kopyalama düğmesi, bir indirme
   düğmesi ve sonucu bir sonraki adımın girdisi olarak alan **Bu sonucu yeniden kodla**. **Tümünü kopyala**,
   gösterilen bütün sonuçları her satıra bir tane olacak şekilde kopyalar (`Base64: …`). 20.000 karakterden uzun bir
   sonucun yalnızca başı gösterilir; kopyalama ve indirme ise tamamını verir.
4. **Karakter kümesi**, baytlar üzerinde çalışan bir kodlamadan önce metnin nasıl bayta dönüştürüleceğini belirler;
   başlangıçta UTF-8'dir. **Bayt sırası işareti (BOM)**, metnin önüne karakter kümesinin işaretini yazar;
   **Windows satır sonları (CRLF)** ise satır sonlarını CR LF olarak kodlar. Karakter kümesinin yazamadığı bir
   karakter başka bir karakterle değiştirilmez; hangi karakter olduğu sonuçta belirtilir.
5. “Kodla” sekmesindeki metin zaten kodlanmış gibi görünüyorsa bir satır, metnin hangi kodlamaya benzediğini söyler ve
   yanında **Çöz** düğmesi bulunur.
6. İkinci sekme olan **Çöz**: Kodlanmış bir değer yapıştırın veya bir dosya bırakın. Sonuçlar en iyiden başlayarak
   görünür ve ilki **En olası** olarak işaretlenir; **Düşük olasılıklı sonuçlar**,
   **Hiçbir şeyi değiştirmeyen kodlamalar** ve **Değeri okuyamayan kodlamalar** geri kalanını açar; sonuncusu neyin
   yanlış gittiğini de gösterir: kodlamanın kullanmadığı bir karakter ve konumu, eşleşmeyen bir sağlama toplamı,
   hatalı bir dolgu. **Karakter kümesi**, çözülen baytların nasıl metin olarak okunacağını belirler.
7. **Tüm katmanları çöz**, en olası sonuç kalmayana kadar en olası sonucu çözmeyi sürdürür. Atılan adımlar bir sıra
   hâlinde görünür (önce **Girdi**, ardından her kodlama); birine basıldığında o adımın sonucu gösterilir. Anahtar
   kapalıyken bir sonuçtaki **Bu sonucu yeniden çöz** bir katman daha çözer. Anahtarın yanındaki düğme, anahtarın ne
   yaptığını açıklar.
8. Metin olmayan bir sonuçta **Metin değil** yazar; yanında boyutu, onaltılık olarak ilk baytları ve baytlar bilinen
   bir dosya türündeyse bu tür gösterilir; görseller önizlenir. İndirme düğmesi baytları o türün uzantısıyla kaydeder.
9. Üçüncü sekme olan **Rehber**, kodlama ailelerini listeler ve listeden seçilen aileyi açıklar; ilk sırada
   **Kodlama nedir** yer alır. Diğer sekmelerde bir sonucun adı o kodlamanın sayfasını açar; bir sayfadaki
   **“Kodla” sekmesinde göster** ise o kodlamayı açık duruma getirir.

## Bir sayfada kullanım

```html
<script type="module" src="encoder-decoder.js"></script>
<encoder-decoder></encoder-decoder>
```

Öğenin kendine ait bir özniteliği yoktur.

- Dil, öğenin kendi `lang` özniteliğinden veya en yakın üst öğeninkinden (genellikle `<html lang>`) alınır ve onunla
  birlikte değişir. Tarayıcının dili yalnızca hiçbir öğe bir dil belirtmediğinde kullanılır. Diller şunlardır: `en`
  `ko` `ja` `zh-hans` `zh-hant` `id` `es` (İspanya) `es-419` (Latin Amerika) `fr` `pt` (Portekiz) `pt-br` (Brezilya)
  `vi` `de` `it` `pl` `ru` `th` `ar` `nl` `sv` `tr` `hi`; `zh-TW` veya `pt-BR` gibi etiketler bunlarla eşlenir.
  Arapçada araç sağdan sola düzenlenir; baytlar, rakamlar ve kod ise soldan sağa yazılı kalır.
- Açık veya koyu görünüm CSS `color-scheme` özelliğinden gelir; varsayılan olarak cihazın ayarıdır. Öğenin sayfanın
  koyu modunu izlemesi için ona bu özelliği verin: `encoder-decoder { color-scheme: inherit; }` sayfanınkini alır;
  sayfa koyuyken `encoder-decoder { color-scheme: dark; }` da kullanılabilir. `light-dark()` desteklemeyen tarayıcılar
  (123 öncesi Chrome ve Edge, 120 öncesi Firefox, 17.5 öncesi Safari) açık renkleri gösterir.
- Öğe, kapsayıcısının verdiği genişliği doldurur ve bu genişlik dar olduğunda kendini yeniden düzenler.
- `localStorage` tek bir kayıt tutar: `encoder-decoder:preferences`. İçinde açık olan kodlamalar, bunların
  seçenekleri, karakter kümesi, bayt sırası işareti, satır sonu, en son “Kodla” sekmesinin mi yoksa “Çöz” sekmesinin
  mi kullanıldığı ve “Tüm katmanları çöz” ayarı bulunur. Metin, dosyanın adı ve sonuçlar hiçbir zaman saklanmaz.
- Hangi sekmenin açık olduğu sayfanın adresinden anlaşılır: `?tab=encode`, `?tab=decode` veya rehber için
  `?tab=encodings`; `&encoding=base64` ise tek bir kodlamanın sayfasını gösterir; böylece rehberin bir sayfasına
  bağlantı verilebilir. `tab` yoksa en son kullanılan sekme açılır. Öğe bu iki parametreyi `history.replaceState` ile
  yazar ve diğer bütün parametreleri olduğu gibi bırakır. Yazılan veya yapıştırılan içerik hiçbir zaman adrese konmaz.
- Kullanıcının yaptıkları, yukarı doğru yayılan (bubbling) ve composed bir `encoder-decoder` olayıyla dışarı
  bildirilir. Olayın `detail` alanında türler ve sayılar bulunur; metin, dosya adı, sonuç veya bir seçeneğe yazılan
  değer asla bulunmaz:

  | `detail.type` | Ne zaman gönderilir                                                                                                                      | Diğer alanlar                                                                                                                                                                                  |
  | ------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | `convert`     | sonuçlar gösterildiğinde: metinde, metin 1.5 saniye boyunca aynı kaldığında; dosyada hemen; aynı girdi için art arda iki kez gönderilmez | `direction` (`encode` `decode`), `method` (`text` `file`), `count` — gösterilen sonuç sayısı, `steps` — öncesinde atılan adım sayısı, `top` — çözerken en olası kodlamanın kimliği veya `none` |
  | `copy`        | bir sonuç kopyalandığında                                                                                                                | `direction`, `encoding` (`base64` gibi bir kimlik, `all` veya bir adımın sonucu için `step`)                                                                                                   |
  | `download`    | bir sonuç dosya olarak kaydedildiğinde                                                                                                   | `direction`, `encoding`                                                                                                                                                                        |
  | `continue`    | bir sonuç bir sonraki adımın girdisi olarak alındığında                                                                                  | `direction`, `encoding`, `steps` — sonrasındaki adım sayısı                                                                                                                                    |
  | `direction`   | “Kodla” veya “Çöz” sekmesi seçildiğinde                                                                                                  | `direction`                                                                                                                                                                                    |
  | `hint`        | “Kodla” sekmesinde kodlanmış gibi görünen bir metin bunun yerine çözüldüğünde                                                            | `encoding`                                                                                                                                                                                     |
  | `encoding`    | bir kodlama açıldığında veya kapatıldığında                                                                                              | `encoding`, `action` (`on` `off`), `count` — sonrasında açık olan kodlama sayısı                                                                                                               |
  | `option`      | bir kodlamanın seçeneği değiştirildiğinde                                                                                                | `encoding`, `option`, `value` — yapılan seçim, bir anahtar için `true` veya `false`, yazılarak girilen bir seçenek için `text`                                                                 |
  | `explain`     | rehberin bir sayfası açıldığında                                                                                                         | `encoding` (bir kimlik veya genel olarak kodlamayı anlatan sayfa için `none`), `placement` (`tab` `list` `row` `picker`)                                                                       |
  | `setting`     | bir ayar değiştirildiğinde                                                                                                               | `setting` (`charset` `bom` `line_ending` `unwrap`), `value` — karakter kümesinin kimliği, `true` veya `false` ya da `lf` veya `crlf`                                                           |

  `EVENT`, `TAG` ve `CoderEvent` türü dışa aktarılır.

Kendi derlemesini yapan biri araca iki bölüm ekleyebilir. `buttonRowItem()`, metin kutusunun altındaki satırın sonuna
çizilen bir Svelte bileşeni; `footer()` ise en alta çizilen bir bileşen verir. Her birine o anda gösterilen dil
(`{ language }`) iletilir ve her biri aracın shadow root'unun içinde, aracın renkleriyle yer alır:

```ts
import { defineEncoderDecoder, EncoderDecoderElement } from "./src/app/index.ts";
import Footer from "./Footer.svelte";

class MyEncoderDecoder extends EncoderDecoderElement {
  protected footer() {
    return Footer;
  }
}
defineEncoderDecoder("encoder-decoder", MyEncoderDecoder);
```

`src/app/index.ts` hiçbir şey kaydetmez; bu yüzden alt sınıf `encoder-decoder` adını alabilir. Kaynak kod,
`vite.config.ts` içinde tanımlanan yol takma adlarıyla (`$domain`, `$data`, `$presentation`, `$ui`) yazılmıştır; onu
derleyen her derlemede de aynı takma adlar tanımlı olmalıdır.

## Yapı

```
src/
├── domain/         kodlamalar ve seçenekleri, her birinin nasıl kodladığı ve çözdüğü (codecs/), karakter kümeleri, yapıştırılan değerin kodlamasının bulunması, dosya türünün saptanması (girdi-çıktı yok)
├── data/           dönüştürmeyi yapan Web Worker, tarayıcının sıkıştırması ve metin çözücüleri, dosyalar, localStorage, pano, sayfanın adresi ve dili
├── presentation/   arayüzün çizdikleri: sonuçlar ve durumları, adımlar, sekmeler, rehberin sayfaları ve şekilleri, olaylar, dil
├── ui/             arayüz (Svelte), 22 dildeki metinleri (words/), 22 dildeki rehber (explain/), şekiller
└── app/            <encoder-decoder> öğesi: index.ts genel API'dir ve hiçbir şey kaydetmez, main.ts bundle'ın giriş noktasıdır
tests/              Vitest: her kodlama için belirtimlerin test değerleri, kodlama ve geri çözme, karakter kümeleri, kodlamanın bulunması, metinler ve rehber
scripts/            her import'un içe doğru yöneldiğinin denetimi: ui → presentation → domain ← data
licenses/           HTML Standard'ın varlık adlarına ilişkin bildirim ve en üstteki simgenin lisansı (CC BY-SA 4.0)
docs/               bu README dosyaları
index.html          demo sayfası
```

Yalnızca `ui` ile `app` Svelte'i içe aktarır; `npm run check` bunu denetler. Her dilin metinleri ve rehberi,
İngilizcedekilerle aynı anahtarlara ve yer tutuculara sahiptir; çevrilmiş her rehber de İngilizce rehberin sayılarını,
kodunu ve sonuçlarını korur. Bunu da tür denetleyicisi ile testler denetler.

## Sınırlamalar

- Bunlar kodlamadır, şifreleme değil: Herkes çözebilir. Hash değerleri, imzalar ve şifreler burada yoktur; JSON Web
  Token'lar da yoktur. Bir token'ın parçaları Base64URL olarak çözülebilir, ancak hiçbir şey doğrulanmaz.
- 10 MB boyutundan büyük bir dosya açılamaz ve her seferinde tek dosya okunur.
- Yapıştırılan bir değerin kodlamasını bulmak bir değerlendirmedir: Birçok değer birden fazla kodlamayla okunabilir
  (`deadbeef` hem onaltılık gösterimdir hem Base64), bu yüzden tek bir sonuç kesinmiş gibi sunulmaz; sonuçlar
  sıralanıp birlikte gösterilir.
- “Tüm katmanları çöz” yalnızca en olası olan bir sonucu izler ve 8 katmandan sonra durur.
- Yanlış karakter kümesiyle çözülüp o hâliyle kaydedilmiş bir metin onarılmaz; karakter kümesinin seçilmesi gerekir.
- Brotli, yukarıda belirtildiği gibi tarayıcıya bağlıdır. Zstandard ve diğer sıkıştırmalar sunulmaz.
- Eski karakter kümeleri, WHATWG Encoding Standard'da tanımlananlardır; bunlardan birinin yazamadığı bir karakter
  başka bir karakterle değiştirilmez, hata verir.

## Lisans

MIT — bkz. [LICENSE](../LICENSE). Derleme sırasında yazılan `THIRD_PARTY_LICENSES.txt` dosyasında Svelte'in ve HTML
Standard'ın varlık adlarının (CC BY 4.0) lisansları yer alır; varlık adlarının bildirimi ayrıca
[`licenses/whatwg-html.txt`](../licenses/whatwg-html.txt) dosyasında da bulunur.
En üstteki simge: CC BY-SA 4.0 — [licenses/CC-BY-SA-4.0.txt](../licenses/CC-BY-SA-4.0.txt) dosyasına bakın.
