<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="Ikon aplikasi"></p>

<h1 align="center">Encoder/Decoder untuk web</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white">
  <img alt="Svelte 5" src="https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/id/services/encoder-decoder/">Situs web</a> · <a href="https://hobbyworker.me/id/projects/encoder-decoder/">Blog</a> · <a href="mailto:support@hobbyworker.me">Kontak</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <b>Bahasa Indonesia</b> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

Komponen web yang mengenkode teks atau file dengan banyak pengodean sekaligus — awalnya Base64, Base64URL,
heksadesimal, pengodean URL, entitas HTML, dan string JavaScript, dan yang mana pun dari 61 pengodean setelah
diaktifkan — dan mendekode ke arah sebaliknya: tempel nilai yang sudah dienkode, dan alat ini menemukan
pengodeannya lalu menampilkan nilai aslinya. Nilai yang dienkode berkali-kali didekode lapis demi lapis, dan
setiap lapisan menjadi langkah yang dapat dibuka kembali. Semuanya berlangsung di browser: teks, file, dan
hasilnya tidak pernah dikirim ke mana pun.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="Encoder/Decoder pada tab Enkode dengan sebuah kalimat yang sudah diketik: hasil Base64, Base64URL, heksadesimal, pengodean URL, entitas HTML, dan string JavaScript-nya, masing-masing dengan tombol opsi, salin, unduh, dan enkode lagi">
  </picture>
</p>

| Kelompok              | Pengodean                                                                                                                                                                                                                                                        |
| --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Base64 dan sejenisnya | Base64 · Base64URL · Base32 · Base32hex · Crockford Base32 · z-base-32 · Base45 · Base58 · Base58Check · Base36 · Base62 · Ascii85 · Z85 · Base85 (RFC 1924) · basE91 · Bech32 · Bech32m · uuencode · xxencode · Alfabet kustom                                  |
| Byte sebagai angka    | Heksadesimal · Hex dump · Biner · Oktal · Byte desimal · Titik kode Unicode · Titik kode desimal                                                                                                                                                                 |
| URL dan web           | Pengodean URL · Pengodean URL (seluruh URL) · Pengodean URL (semua karakter) · Pengodean formulir · Query string · Entitas HTML · Escape XML · Punycode · Nama domain internasional · Data URI · Autentikasi HTTP Basic · Parameter header HTTP · Parameter MIME |
| Escape string         | String JSON · String JavaScript · String Python · Bytes Python · String Java dan C# · Java .properties · String C · Escape CSS · Escape %u · Ekspresi reguler · Tanda kutip shell · String SQL · Field CSV                                                       |
| Email                 | Quoted-Printable · Encoded-word MIME · UTF-7 · UTF-7 termodifikasi IMAP                                                                                                                                                                                          |
| Kompresi              | gzip · zlib (deflate) · Deflate mentah · Brotli                                                                                                                                                                                                                  |

- **Dekode** — tempel sebuah nilai, dan setiap pengodean mencoba membacanya. Hasil-hasilnya diurutkan dari yang
  terbaik, dan yang pertama ditandai **Paling mungkin** jika nilai itu memiliki ciri-ciri pengodean tersebut dan
  keluarannya tampak bermakna; pengodean-pengodean yang memberi hasil yang sama ditampilkan sebagai satu hasil,
  sedangkan hasil yang kurang mungkin, pengodean yang tidak mengubah apa pun, dan pengodean yang tidak dapat
  membacanya — beserta apa yang salah — diciutkan.
- **Dekode semua lapisan** — nilai yang dienkode berkali-kali (misalnya teks yang dienkode dengan pengodean URL
  di dalam Base64) langsung didekode sampai habis begitu dimasukkan, hingga 8 lapisan. Setiap lapisan menjadi
  sebuah langkah; tekan sebuah langkah untuk melihat hasilnya, dan berpindahlah maju dan mundur di antara
  langkah-langkah itu. Jika sakelarnya nonaktif, satu lapisan didekode setiap kali.
- **Langkah** — hasil mana pun dapat dijadikan input berikutnya, untuk dienkode atau didekode, sehingga
  rangkaian seperti gzip, lalu Base64, lalu pengodean URL disusun langkah demi langkah.
- **File dan byte** — sebagai pengganti teks, file berukuran hingga 10 MB dapat diseret, ditempel, atau dipilih.
  Hasil dekode tidak selalu berupa teks: byte ditampilkan beserta ukurannya, byte awalnya dalam heksadesimal,
  dan jenis filenya, gambar ditampilkan dengan pratinjau, dan byte itu diunduh dengan ekstensi jenis file
  tersebut.
- **Set karakter** — pengodean yang bekerja pada byte terlebih dahulu mengubah teks menjadi byte, dalam UTF-8
  atau salah satu dari 30 set karakter (UTF-16, UTF-32, EUC-KR, Shift_JIS, GBK, Big5, windows-1252, dan
  lainnya), dengan penanda urutan byte dan akhir baris Windows jika diminta. Byte hasil dekode dibaca sebagai
  teks dalam set karakter yang sama.
- **Opsi** — sebagian besar pengodean memiliki opsinya sendiri: padding dan panjang baris Base64, alfabet
  Base58, pemisah dan huruf besar/kecil heksadesimal, karakter mana yang diubah oleh sebuah escape, dan
  sebagainya.
- **Panduan** — tab ketiga menjelaskan pengodean, satu halaman untuk tiap keluarga: fakta-faktanya, gambar yang
  dibuat alat ini sendiri dari sebuah sampel, cara kerjanya, tempat penggunaannya, dan hal-hal yang mudah
  keliru.

<p align="center"><img src="../.github/decode.png" width="720" alt="Tab Dekode dengan Dekode semua lapisan aktif dan sebuah nilai Base64 yang sudah ditempel: langkah Input, Base64, dan Pengodean URL, serta hasil langkah terakhir, yaitu kalimat semula"></p>

<p align="center"><img src="../.github/guide.png" width="720" alt="Tab Panduan yang terbuka pada Base64: daftar halaman di kiri, dan di kanan tabel fakta — 64 karakter, 3 byte menjadi 4 karakter, RFC 4648 — di atas gambar byte dan bit sebuah sampel yang dikelompokkan ulang menjadi kelompok 6 bit beserta karakternya"></p>

Setiap pengodean ditulis di sini dalam TypeScript, tanpa pustaka, berdasarkan spesifikasinya, dan diuji dengan
nilai uji dari spesifikasi itu sendiri serta dengan mendekode kembali apa yang telah dienkodenya. Hanya kompresi
yang memakai milik browser (`CompressionStream`), dan nama-nama entitas HTML berasal dari tabel HTML Standard.

Alat ini tersedia dalam 22 bahasa — Inggris, Korea, Jepang, Tionghoa (Sederhana dan Tradisional), Jerman,
Spanyol (Spanyol dan Amerika Latin), Prancis, Italia, Portugis (Portugal dan Brasil), Belanda, Swedia, Polandia,
Rusia, Turki, Arab, Hindi, Thai, Indonesia, dan Vietnam — dan mengikuti bahasa halaman tempatnya berada. Untuk
bahasa lain, alat ini tampil dalam bahasa Inggris. Warnanya mengikuti setelan terang atau gelap perangkat, atau
setelan halaman jika halaman meneruskannya.

Kode sumber di repositori ini berlisensi MIT. Ikon di bagian atas hanya ditampilkan sebagai gambaran: ikon itu
tidak dicakup lisensi MIT, melainkan berlisensi CC BY-SA 4.0
([`licenses/CC-BY-SA-4.0.txt`](../licenses/CC-BY-SA-4.0.txt)), dan tidak disertakan dalam hasil build dari
repositori ini.

## Coba

Encoder/Decoder dapat digunakan di [hobbyworker.me](https://hobbyworker.me/id/services/encoder-decoder/), dalam
ke-22 bahasa tersebut.

## Persyaratan

- Browser terkini: Chrome atau Edge 117 ke atas, Safari 16.4 ke atas, Firefox 114 ke atas.
- Brotli memerlukan browser yang `CompressionStream`-nya mendukung Brotli — saat tulisan ini dibuat, Firefox 147
  dan Safari 18.4, bukan Chrome atau Edge. Tiga kompresi lainnya berfungsi di semua browser di atas.
- Tidak ada yang dihubungi: alat ini tidak mengirim permintaan apa pun selain memuat file-filenya sendiri.
  Content Security Policy harus mengizinkan file-file itu (`script-src 'self'`), worker (`worker-src 'self'`,
  atau `script-src` jika `worker-src` tidak ditetapkan), gaya yang ditempatkan elemen di shadow root-nya sendiri
  (`style-src 'unsafe-inline'`), dan, untuk pratinjau gambar hasil dekode, `img-src blob:`.

## Build

```sh
npm install
npm run dev     # halaman demo di port 5188, dengan pengalih bahasa, tema, dan lebar
npm test        # pengujian unit (Vitest)
npm run build   # dist/encoder-decoder.js, chunk-nya, dan THIRD_PARTY_LICENSES.txt
```

Build dan pengujian telah diperiksa dengan Node.js 24.

`dist/encoder-decoder.js` adalah modul ES yang menyertakan Svelte dan mendaftarkan `<encoder-decoder>` saat
dimuat. Di sampingnya terdapat chunk-nya, yang dimuat saat diperlukan: worker yang melakukan konversi
(`encoder-decoder-worker-….js`), panduan dalam bahasa Inggris (`encoder-decoder-en-….js`), dan untuk tiap bahasa
lain teks antarmuka serta panduannya (dua file bernama `encoder-decoder-ko-….js`). Simpan semuanya dalam satu
folder, dan sertakan `THIRD_PARTY_LICENSES.txt` bersamanya saat didistribusikan.

## Cara menggunakan

1. **Enkode**, tab pertama: ketik atau tempel teks, dan nilai hasil enkode muncul selagi Anda mengetik, satu
   baris untuk tiap pengodean yang diaktifkan. Atau seret file ke kotak teks, tempel file, atau tekan
   **Pilih file**: kotak teks berubah menjadi kartu file tersebut, dan **Hapus file** mengembalikan kotak teks.
   Teks lebih dari 50.000 karakter terlalu panjang untuk ditampilkan: kotak teks berubah menjadi kartu berisi
   ukurannya, seluruh teks tetap dikonversi, dan **Hapus teks** mengembalikan kotak teks yang kosong.
2. **Pilih pengodean** membuka daftar ke-61 pengodean, dalam enam kelompok di atas; tiap pengodean memiliki
   tombol yang membuka halamannya di panduan, dan **Kembalikan ke default** mengaktifkan kembali enam pengodean
   awal. Baris terakhir daftar hasil, **Aktifkan pengodean lain**, membuka daftar yang sama. Pengodean yang
   diaktifkan diingat di perangkat.
3. Setiap hasil memiliki beberapa tombol: **Opsi** untuk setelan pengodean itu sendiri, tombol salin, tombol
   unduh, dan **Enkode hasil ini lagi**, yang menjadikan hasil itu input langkah berikutnya. **Salin semua**
   menyalin semua hasil yang ditampilkan, satu hasil per baris (`Base64: …`). Hasil lebih dari 20.000 karakter
   hanya ditampilkan bagian awalnya; menyalin dan mengunduh memberikan seluruhnya.
4. **Set karakter** menentukan cara teks diubah menjadi byte sebelum pengodean yang bekerja pada byte — awalnya
   UTF-8. **Penanda urutan byte (BOM)** menulis penanda set karakter itu di depan teks, dan
   **Akhir baris Windows (CRLF)** mengenkode jeda baris sebagai CR LF. Karakter yang tidak dapat ditulis oleh
   set karakter itu disebutkan dalam hasil, bukan diganti.
5. Jika teks di tab Enkode tampak sudah dienkode, sebuah baris menyebutkan pengodean mana yang tampaknya
   dipakai, disertai **Dekode**.
6. **Dekode**, tab kedua: tempel nilai yang sudah dienkode, atau seret file ke kotak teks. Hasil-hasilnya muncul
   dari yang terbaik, dan yang pertama ditandai **Paling mungkin**; **Hasil yang kurang mungkin**,
   **Pengodean yang tidak mengubah apa pun**, dan **Pengodean yang tidak dapat membacanya** membuka sisanya,
   yang terakhir beserta apa yang salah — karakter yang tidak digunakan pengodean itu dan posisinya, checksum
   yang tidak cocok, padding yang salah. **Set karakter** menentukan cara byte hasil dekode dibaca sebagai teks.
7. **Dekode semua lapisan** terus mendekode hasil yang paling mungkin sampai tidak ada lagi hasil yang paling
   mungkin. Langkah-langkah yang telah dilalui tampil berderet — **Input**, lalu tiap pengodean — dan menekan
   salah satunya menampilkan hasil langkah itu. Jika sakelarnya nonaktif, **Dekode hasil ini lagi** pada sebuah
   hasil mendekode satu lapisan lagi. Tombol di samping sakelar menjelaskan fungsi sakelar itu.
8. Hasil yang bukan teks diberi keterangan **Bukan teks**, beserta ukurannya, byte awalnya dalam heksadesimal,
   dan, jika byte itu merupakan jenis file yang dikenal, jenis filenya; gambar ditampilkan pratinjaunya. Tombol
   unduh menyimpan byte itu dengan ekstensi jenis file tersebut.
9. **Panduan**, tab ketiga, menampilkan daftar keluarga pengodean dan menjelaskan keluarga yang dipilih dari
   daftar itu; **Apa itu pengodean** berada paling awal. Nama sebuah hasil di tab lain membuka halamannya, dan
   **Tampilkan di tab Enkode** pada sebuah halaman mengaktifkan pengodean itu.

## Menggunakannya di halaman

```html
<script type="module" src="encoder-decoder.js"></script>
<encoder-decoder></encoder-decoder>
```

Elemen ini tidak memiliki atribut sendiri.

- Bahasanya adalah `lang` milik elemen atau milik leluhur terdekatnya — biasanya `<html lang>` — dan ikut
  berubah bersamanya. Bahasa browser hanya dipakai jika tidak ada elemen yang menyatakan bahasa. Bahasa yang
  tersedia adalah `en` `ko` `ja` `zh-hans` `zh-hant` `id` `es` (Spanyol) `es-419` (Amerika Latin) `fr` `pt`
  (Portugal) `pt-br` (Brasil) `vi` `de` `it` `pl` `ru` `th` `ar` `nl` `sv` `tr` `hi`; tag seperti `zh-TW` atau
  `pt-BR` dipetakan ke bahasa yang sesuai. Dalam bahasa Arab, alat ini ditata dari kanan ke kiri, sedangkan
  byte, angka, dan kode tetap dari kiri ke kanan.
- Terang atau gelap ditentukan oleh `color-scheme` CSS, yang secara default mengikuti setelan perangkat. Agar
  mengikuti mode gelap halaman, beri elemen itu `color-scheme`: `encoder-decoder { color-scheme: inherit; }`
  mengambil milik halaman, atau `encoder-decoder { color-scheme: dark; }` selama halaman dalam mode gelap.
  Browser tanpa `light-dark()` (Chrome dan Edge sebelum 123, Firefox sebelum 120, Safari sebelum 17.5)
  menampilkan warna terang.
- Elemen ini mengisi lebar yang diberikan wadahnya dan menata ulang dirinya saat lebar itu sempit.
- `localStorage` menyimpan satu item, `encoder-decoder:preferences`: pengodean yang diaktifkan, opsi-opsinya,
  set karakter, penanda urutan byte, akhir baris, apakah tab Enkode atau tab Dekode yang terakhir dipakai, dan
  Dekode semua lapisan. Teks, nama file, dan hasilnya tidak pernah disimpan.
- Alamat halaman menunjukkan tab mana yang terbuka: `?tab=encode`, `?tab=decode`, atau `?tab=encodings` untuk
  panduan, dengan `&encoding=base64` untuk halaman satu pengodean, sehingga sebuah halaman panduan dapat
  ditautkan. Tanpa `tab`, tab yang terakhir dipakai yang terbuka. Elemen ini menulis kedua parameter tersebut
  dengan `history.replaceState` dan membiarkan parameter lain apa adanya. Apa yang diketik atau ditempel tidak
  pernah dimasukkan ke alamat.
- Apa yang dilakukan pengguna dikirim keluar sebagai event `encoder-decoder` yang bubbling dan composed.
  `detail`-nya berisi jenis dan angka, tidak pernah teks, nama file, hasil, atau nilai yang diketik ke dalam
  sebuah opsi:

  | `detail.type` | Dikirim                                                                                                                                                              | Field lain                                                                                                                                                                                                                  |
  | ------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | `convert`     | saat hasil ditampilkan — untuk teks setelah teks itu tidak berubah selama 1.5 detik, untuk file seketika; tidak pernah dua kali berturut-turut untuk input yang sama | `direction` (`encode` `decode`), `method` (`text` `file`), `count` — jumlah hasil yang ditampilkan, `steps` — jumlah langkah yang dilalui sebelumnya, `top` — saat mendekode, id pengodean yang paling mungkin, atau `none` |
  | `copy`        | saat sebuah hasil disalin                                                                                                                                            | `direction`, `encoding` (id seperti `base64`, atau `all`, atau `step` untuk hasil sebuah langkah)                                                                                                                           |
  | `download`    | saat sebuah hasil disimpan sebagai file                                                                                                                              | `direction`, `encoding`                                                                                                                                                                                                     |
  | `continue`    | saat sebuah hasil dijadikan input langkah berikutnya                                                                                                                 | `direction`, `encoding`, `steps` — jumlah langkah yang ada sesudahnya                                                                                                                                                       |
  | `direction`   | saat tab Enkode atau tab Dekode dipilih                                                                                                                              | `direction`                                                                                                                                                                                                                 |
  | `hint`        | saat teks di tab Enkode yang tampak sudah dienkode justru didekode                                                                                                   | `encoding`                                                                                                                                                                                                                  |
  | `encoding`    | saat sebuah pengodean diaktifkan atau dinonaktifkan                                                                                                                  | `encoding`, `action` (`on` `off`), `count` — jumlah pengodean yang aktif sesudahnya                                                                                                                                         |
  | `option`      | saat opsi sebuah pengodean diubah                                                                                                                                    | `encoding`, `option`, `value` — pilihan yang diambil, `true` atau `false` untuk sakelar, dan `text` untuk opsi yang diketik                                                                                                 |
  | `explain`     | saat sebuah halaman panduan dibuka                                                                                                                                   | `encoding` (sebuah id, atau `none` untuk halaman tentang pengodean secara umum), `placement` (`tab` `list` `row` `picker`)                                                                                                  |
  | `setting`     | saat sebuah setelan diubah                                                                                                                                           | `setting` (`charset` `bom` `line_ending` `unwrap`), `value` — id set karakter, `true` atau `false`, atau `lf` atau `crlf`                                                                                                   |

  `EVENT`, `TAG`, dan tipe `CoderEvent` diekspor.

Build buatan sendiri dapat menambahkan dua bagian ke alat ini. `buttonRowItem()` mengembalikan komponen Svelte
yang digambar di ujung baris di bawah kotak teks, dan `footer()` komponen yang digambar di bagian paling bawah;
masing-masing menerima bahasa yang sedang ditampilkan (`{ language }`) dan berada di dalam shadow root alat ini,
dengan warna-warnanya:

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

`src/app/index.ts` tidak mendaftarkan apa pun, sehingga subkelas dapat memakai nama `encoder-decoder`. Kode
sumber ditulis dengan alias path yang ditetapkan di `vite.config.ts` (`$domain`, `$data`, `$presentation`,
`$ui`); build yang mengompilasinya memerlukan alias yang sama.

## Struktur

```
src/
├── domain/         pengodean dan opsi-opsinya, cara tiap pengodean mengenkode dan mendekode (codecs/), set karakter, pencarian pengodean dari nilai yang ditempel, pengenalan jenis file (tanpa input atau output)
├── data/           Web Worker yang melakukan konversi, kompresi dan dekoder teks milik browser, file, localStorage, clipboard, alamat dan bahasa halaman
├── presentation/   apa yang digambar antarmuka: hasil dan keadaannya, langkah, tab, halaman dan gambar panduan, event, bahasa
├── ui/             antarmuka (Svelte), teksnya dalam 22 bahasa (words/), panduan dalam 22 bahasa (explain/), gambar
└── app/            elemen <encoder-decoder> — index.ts adalah API publik dan tidak mendaftarkan apa pun, main.ts adalah titik masuk bundle
tests/              Vitest — nilai uji dari spesifikasi untuk setiap pengodean, mengenkode lalu mendekode kembali, set karakter, pencarian pengodean, teks antarmuka dan panduan
scripts/            pemeriksaan bahwa setiap import mengarah ke dalam: ui → presentation → domain ← data
licenses/           pemberitahuan untuk nama-nama entitas HTML Standard, serta lisensi ikon di bagian atas (CC BY-SA 4.0)
docs/               file-file README ini
index.html          halaman demo
```

Hanya `ui` dan `app` yang mengimpor Svelte; `npm run check` memastikannya. Teks antarmuka dan panduan tiap
bahasa memiliki kunci dan placeholder yang sama dengan bahasa Inggris, dan setiap panduan terjemahan
mempertahankan angka, kode, dan hasil dari panduan bahasa Inggris; pemeriksa tipe dan pengujian juga memastikan
hal itu.

## Batasan

- Ini adalah pengodean, bukan enkripsi: siapa pun dapat mendekodenya. Hash, tanda tangan, dan sandi tidak ada di
  sini, begitu pula JSON Web Token — bagian-bagian sebuah token dapat didekode sebagai Base64URL, tetapi tidak
  ada yang diverifikasi.
- File yang lebih besar dari 10 MB tidak dapat dibuka, dan hanya satu file yang dibaca pada satu waktu.
- Menemukan pengodean dari nilai yang ditempel adalah soal penilaian: banyak nilai dapat dibaca dalam beberapa
  pengodean (`deadbeef` adalah heksadesimal sekaligus Base64), sehingga hasil-hasilnya diurutkan dan ditampilkan
  bersama, bukan dipastikan satu saja.
- Dekode semua lapisan hanya mengikuti hasil yang paling mungkin, dan berhenti setelah 8 lapisan.
- Teks yang didekode dengan set karakter yang salah lalu disimpan begitu saja tidak diperbaiki; set karakternya
  harus dipilih sendiri.
- Brotli bergantung pada browser, seperti disebutkan di atas. Zstandard dan kompresi lain tidak disediakan.
- Set karakter lama adalah yang ada dalam WHATWG Encoding Standard; karakter yang tidak dapat ditulis oleh salah
  satunya menyebabkan kegagalan, bukan diganti.

## Lisensi

MIT — lihat [LICENSE](../LICENSE). Lisensi Svelte dan lisensi nama-nama entitas HTML Standard (CC BY 4.0) ada di
`THIRD_PARTY_LICENSES.txt`, yang ditulis oleh proses build; pemberitahuan untuk nama-nama entitas itu juga ada
di [`licenses/whatwg-html.txt`](../licenses/whatwg-html.txt).
Ikon di bagian atas: CC BY-SA 4.0 — lihat [licenses/CC-BY-SA-4.0.txt](../licenses/CC-BY-SA-4.0.txt).
