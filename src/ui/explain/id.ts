import type { Explanation } from "./table";

export const id: Explanation = {
    labels: {
        list: "Halaman panduan",
        facts: "Sekilas",
        diagram: "Dalam gambar",
        how: "Cara kerjanya",
        compare: "Perbandingan",
        encoding: "Pengodean",
        uses: "Tempat digunakan",
        pitfalls: "Mudah keliru",
        members: "Pengodean dalam keluarga ini",
        examples:
            "Contoh di bawah setiap pengodean adalah sampel di atas yang dienkode dengan pengaturan default. Pengodean yang bekerja pada byte terlebih dahulu mengubah teks menjadi byte UTF-8. Gambar dan contohnya dihitung langsung di halaman ini.",
        bytes: "{size} byte — ditampilkan dalam heksadesimal",
        useIt: "Tampilkan di tab Enkode",
        kinds: {
            bytes: "Bekerja pada byte",
            text: "Bekerja pada karakter",
            compression: "Kompresi",
        },
        drawing: {
            sample: "Sampel",
            bytes: "Byte",
            bits: "Bit",
            groups: "Kelompok {width} bit",
            value: "Nilai",
            letter: "Karakter",
            block: "Blok {index} dari {total}",
            skipped: "{count} blok di tengah, diproses dengan cara yang sama, tidak ditampilkan",
            filled: "Bit yang diisi 0",
            padding: "Karakter padding",
            parts: {
                hrp: "Bagian yang dapat dibaca manusia",
                separator: "Pemisah",
                data: "Data",
                checksum: "Checksum",
                header: "Baris begin",
                length: "Karakter panjang",
                end: "Baris penutup",
            },
            whole: "Seluruh {count} byte",
            first: "4 byte pertama",
            number: "Sebagai satu angka (desimal)",
            digits: "Digit dalam basis {base} dan karakternya",
            char: "Karakter",
            codepoint: "Titik kode",
            utf8: "Byte UTF-8",
            unchanged: "Karakter yang tidak diubah oleh pengodean mana pun",
            failed: "Tidak dapat ditulis",
            basic: "Karakter ASCII",
            others: "Karakter lain",
            delimiter: "Pembatas",
            tail: "Posisi dan nilai karakter lain",
            prefix: "Prefiks IDNA",
            input: "Sebelum kompresi",
            once: "Sampel sekali — {size} byte",
            repeated: "Sampel diulang {count} kali — {size} byte",
            size: "{size} byte",
            unsupported: "Browser ini tidak mendukungnya",
        },
    },
    overview: {
        title: "Apa itu pengodean",
        intro: [
            "Pengodean (encoding) menulis data dalam bentuk lain menurut aturan yang tetap. Aturannya terbuka, jadi siapa pun dapat mengembalikannya (mendekodenya). Pengodean tidak menyembunyikan atau melindungi apa pun — kata sandi atau token yang diubah menjadi Base64 tidak terlindungi.",
            "Pengodean diperlukan karena setiap tempat yang dilalui data hanya menerima karakter tertentu. URL tidak dapat memuat spasi atau huruf Korea apa adanya, HTML membaca < sebagai awal tag, dan email lama hanya membawa karakter 7 bit. Pengodean membungkus data agar dapat melewati tempat-tempat seperti itu, lalu pihak penerima mendekodenya untuk mendapatkan kembali data aslinya.",
        ],
        kindsTitle: "Tiga jenis",
        kinds: {
            bytes: "Base64, heksadesimal, pengodean URL, dan Quoted-Printable bekerja pada byte. Teks yang Anda masukkan diubah dulu menjadi byte dengan set karakter, lalu byte itulah yang dienkode. Jadi set karakter yang berbeda memberi hasil yang berbeda — huruf Korea “안” adalah tiga byte dalam UTF-8, EC 95 88, dan dua byte dalam EUC-KR, BE C8. Hasil dekode juga berupa byte, dan mungkin bukan teks (gambar, data terkompresi).",
            text: "Entitas HTML, escape string bahasa pemrograman, Punycode, dan titik kode bekerja pada karakter. Semuanya menulis karakter dalam bentuk lain tanpa melalui byte, jadi set karakter tidak berpengaruh — “안” (U+C548) dapat ditulis &#xC548; atau &#50504; di HTML, dan \\uC548 dalam string JSON.",
            compression:
                "gzip, deflate, dan Brotli memampatkan byte menjadi lebih sedikit byte. Hasilnya berupa byte, bukan teks, jadi untuk membawanya ke tempat yang hanya menerima teks, diperlukan satu pengodean lagi seperti Base64.",
        },
        adviceTitle: "Mana yang dipakai",
        advice: {
            url: {
                title: "Memasukkan teks ke satu bagian URL",
                text: "Teks yang masuk ke dalam URL, seperti kata pencarian atau nilai parameter, memakai pengodean URL. Spasi, huruf Korea, dan karakter yang punya arti dalam URL, seperti & = ? /, menjadi %XX.",
            },
            binary: {
                title: "Membawa data biner ke tempat yang hanya menerima teks",
                text: "Untuk memasukkan data biner seperti gambar atau kunci ke JSON, XML, email, atau file pengaturan, Base64 adalah pilihan yang umum. Ukurannya bertambah menjadi sekitar 4/3.",
            },
            address: {
                title: "Memasukkan data biner ke URL atau nama file",
                text: "Base64URL, yang memakai - dan _ sebagai pengganti + dan /, dapat masuk ke URL dan nama file apa adanya. JWT memakai bentuk ini.",
            },
            html: {
                title: "Menampilkan teks apa adanya di HTML",
                text: 'Karakter seperti < > & " yang diubah menjadi entitas HTML tampil sebagai dirinya sendiri, bukan dibaca sebagai tag.',
            },
            code: {
                title: "Memasukkan teks ke dalam string di kode atau JSON",
                text: "Tanda kutip, backslash, dan jeda baris ditulis sebagai escape bahasa tersebut. Aturannya sedikit berbeda antarbahasa, jadi pilih bahasa yang Anda pakai.",
            },
            people: {
                title: "Membaca dan membandingkan byte",
                text: "Heksadesimal menulis setiap byte sebagai dua karakter, sehingga mudah dibaca dan dibandingkan. Hex dump juga menampilkan offset dan karakternya di sampingnya.",
            },
            size: {
                title: "Membuat data lebih kecil",
                text: "Kompresi paling efektif untuk data panjang yang banyak pengulangannya. Teks pendek bahkan bisa membesar karena header. Hasilnya berupa byte, jadi untuk mengirimnya sebagai teks, hasilnya perlu melewati Base64.",
            },
        },
        notTitle: "Yang bukan pengodean",
        not: [
            "Hash (seperti SHA-256) membuat sidik jari dari data. Tidak ada jalan kembali dari sidik jari ke data, jadi tidak ada dekode.",
            "Enkripsi mengubah data sehingga hanya pemegang kunci yang dapat mengembalikannya. Pengodean dapat dikembalikan oleh siapa pun, tanpa kunci.",
        ],
    },
    families: {
        base64: {
            title: "Base64",
            text: {
                summary: [
                    "Base64 menulis byte dengan 64 karakter: A–Z, a–z, 0–9, + dan /. Dengan Base64, byte apa pun dapat dibawa ke tempat yang hanya menerima teks — email, JSON, URL — dan inilah pengodean byte yang paling banyak dipakai. Standarnya adalah RFC 4648.",
                    "64 adalah 2⁶, jadi setiap karakter membawa tepat 6 bit. Tiga byte (24 bit) menjadi empat karakter, sehingga ukurannya bertambah menjadi sekitar 4/3.",
                ],
                facts: [
                    { label: "Karakter", value: "64 karakter A–Z · a–z · 0–9 · + · /, padding =" },
                    { label: "Blok", value: "3 byte (24 bit) → 4 karakter" },
                    { label: "Ukuran", value: "n byte → 4 × ⌈n ÷ 3⌉ karakter, sekitar 1,33×" },
                    { label: "Standar", value: "RFC 4648 (2006)" },
                ],
                diagram:
                    "Blok pertama dan terakhir dari blok-blok 3 byte pada byte UTF-8 sampel. Ke-24 bit dipotong menjadi empat kelompok 6 bit, dan setiap nilai (0–63) memilih satu karakter. Jika blok terakhir kurang dari 3 byte, bit 0 ditambahkan (diarsir) untuk membentuk karakter, dan = mengisinya hingga empat.",
                how: [
                    {
                        title: "Ambil 3 byte sekaligus",
                        text: "Kelompokkan byte tiga demi tiga (24 bit) dari awal.",
                    },
                    {
                        title: "Potong per 6 bit",
                        text: "Potong 24 bit menjadi empat kelompok 6 bit. Enam bit adalah angka 0–63.",
                    },
                    {
                        title: "Ubah menjadi karakter",
                        text: "0–25 menjadi A–Z, 26–51 a–z, 52–61 0–9, 62 + dan 63 /. Contoh: foo adalah 66 6F 6F → 011001 100110 111101 101111 → 25 · 38 · 61 · 47 → Zm9v.",
                    },
                    {
                        title: "Isi bagian akhir",
                        text: "Jika blok terakhir 1 byte, == mengikuti dua karakter; jika 2 byte, = mengikuti tiga karakter, sehingga genap empat karakter. f adalah Zg==, fo adalah Zm8=.",
                    },
                    {
                        title: "Pisahkan baris",
                        text: "Email (MIME) menjaga baris paling banyak 76 karakter (RFC 2045), dan file sertifikat serta kunci (PEM) dipisah setiap 64 karakter (RFC 7468). Pengaturan “Panjang baris” memilih ini. Dekode melewati jeda baris dan spasi.",
                    },
                ],
                compare: {
                    columns: ["Karakter 62 · 63", "Padding =", "Di depan"],
                    rows: {
                        base64: ["+ /", "Ditambahkan", "Tidak ada"],
                        base64url: ["- _", "Dihilangkan secara default", "Tidak ada"],
                        "data-uri": ["+ /", "Ditambahkan", "data:…;base64,"],
                        "basic-auth": ["+ /", "Ditambahkan", "Basic"],
                    },
                },
                uses: "Lampiran email (MIME), sertifikat dan kunci (PEM), gambar yang dimasukkan langsung ke HTML atau CSS (data: URI), autentikasi HTTP Basic, JWT (Base64URL), serta data biner di dalam JSON atau file pengaturan.",
                pitfalls: [
                    "Base64 bukan enkripsi. Nama pengguna dan kata sandi autentikasi Basic hanya ditulis dalam Base64, jadi siapa pun dapat membacanya — kirim hanya melalui HTTPS.",
                    "Base64 dan Base64URL hanya berbeda pada karakter 62 dan 63 (+ / dan - _). Bentuk yang satu jika dimasukkan ke dekoder bentuk yang lain akan gagal di karakter itu.",
                    "Tanda = di akhir adalah padding agar panjangnya pas. Base64URL sering menghilangkannya (begitu pula JWT). Alat ini membacanya dengan atau tanpa =.",
                    "Teks yang diubah menjadi Base64 bergantung pada set karakter. “안녕” (bahasa Korea untuk “hai”) adalah 7JWI64WV dalam UTF-8 dan vsiz5w== dalam EUC-KR. Jika teks hasil dekode terlihat kacau, coba set karakter lain.",
                    "btoa() di browser menghasilkan error pada karakter di luar Latin-1 (seperti huruf Korea). Teks harus diubah dulu menjadi byte UTF-8.",
                ],
                notes: {
                    base64: "Alfabet standar RFC 4648 §4. Menambahkan padding =, dan Anda dapat memilih panjang baris (MIME 76 karakter, PEM 64).",
                    base64url:
                        "RFC 4648 §5. Memakai - _ sebagai pengganti + / sehingga dapat masuk ke URL dan nama file apa adanya. Padding dihilangkan secara default.",
                    "data-uri":
                        "RFC 2397. Memasukkan seluruh file ke dalam satu URL, dalam bentuk data:…;base64,…. Dapat langsung dipakai di <img src> HTML atau di CSS.",
                    "basic-auth":
                        "RFC 7617. Header autentikasi HTTP yang menulis user:password dalam Base64. Mengubah teks yang Anda masukkan menjadi Base64 apa adanya dan menaruh Basic di depannya.",
                },
            },
        },
        base32: {
            title: "Base32",
            text: {
                summary: [
                    "Base32 menulis byte dengan 32 karakter. Yang standar hanya memakai huruf besar A–Z dan angka 2–7, sehingga tetap utuh di tempat yang mengabaikan huruf besar/kecil, dan lebih mudah dibacakan atau ditulis tangan daripada Base64. Sebagai gantinya, setiap karakter hanya membawa 5 bit, sehingga hasilnya sekitar 1,6 kali panjang aslinya.",
                    "RFC 4648 mendefinisikan alfabet standar (§6) dan Base32hex (§7), yang dimulai dengan 0–9 agar hasil yang diurutkan tetap mengikuti urutan byte aslinya. Crockford Base32 dan z-base-32, yang membuang karakter yang mudah tertukar, adalah varian yang dibuat terpisah untuk manusia.",
                ],
                facts: [
                    { label: "Karakter", value: "32 karakter A–Z · 2–7, padding =" },
                    { label: "Blok", value: "5 byte (40 bit) → 8 karakter" },
                    { label: "Ukuran", value: "n byte → 8 × ⌈n ÷ 5⌉ karakter, sekitar 1,6×" },
                    { label: "Huruf besar/kecil", value: "Diabaikan saat membaca" },
                    { label: "Standar", value: "RFC 4648 §6 · §7 (2006)" },
                ],
                diagram:
                    "Blok pertama dan terakhir dari blok-blok 5 byte pada byte sampel. Ke-40 bit dipotong menjadi delapan kelompok 5 bit, dan setiap nilai (0–31) memilih satu karakter. Jika blok terakhir kurang, bit 0 ditambahkan untuk membentuk karakter, dan = mengisinya hingga delapan.",
                how: [
                    {
                        title: "Ambil 5 byte sekaligus",
                        text: "40 adalah bilangan terkecil yang habis dibagi 8 dan 5, jadi 5 byte menjadi tepat delapan karakter.",
                    },
                    {
                        title: "Potong per 5 bit",
                        text: "Potong 40 bit menjadi delapan kelompok 5 bit. Lima bit adalah angka 0–31.",
                    },
                    {
                        title: "Ubah menjadi karakter",
                        text: "Standarnya menulis 0–25 sebagai A–Z dan 26–31 sebagai 2–7. Base32hex menulis 0–9 sebagai 0–9 dan 10–31 sebagai A–V.",
                    },
                    {
                        title: "Isi bagian akhir",
                        text: "Jika blok terakhir 1, 2, 3, atau 4 byte, 6, 4, 3, atau 1 tanda = mengikuti 2, 4, 5, atau 7 karakter, sehingga genap delapan. f adalah MY======.",
                    },
                    {
                        title: "Saat membaca",
                        text: "Huruf besar dan huruf kecil dianggap sama, serta spasi dan jeda baris dilewati. Dapat dibaca tanpa = juga.",
                    },
                ],
                compare: {
                    columns: ["Karakter", "Padding", "Perbedaan"],
                    rows: {
                        base32: ["A–Z 2–7", "=", "Standar"],
                        base32hex: ["0–9 A–V", "=", "Hasil yang diurutkan tetap mengikuti urutan byte aslinya"],
                        "base32-crockford": [
                            "0–9 dan A–Z tanpa I L O U",
                            "Tidak ada",
                            "Membaca O sebagai 0 dan I, L sebagai 1, serta melewati -",
                        ],
                        zbase32: [
                            "Huruf kecil dan angka tanpa 0 l v 2",
                            "Tidak ada",
                            "Disusun ulang agar karakter yang mudah dibaca berada di posisi yang paling sering muncul",
                        ],
                    },
                },
                uses: "Kunci rahasia yang dimasukkan ke aplikasi autentikasi dua faktor (OTP) — secret dalam URI otpauth:// adalah Base32. Rekaman NSEC3 di DNSSEC (Base32hex), nama file di tempat yang mengabaikan huruf besar/kecil, serta kode yang dibacakan atau ditulis tangan.",
                pitfalls: [
                    "Base32 dan Base32hex memiliki alfabet yang berbeda dan tidak dapat saling membaca. Byte yang sama menjadi 5SKY… dan TIAO… (lihat contoh di bawah).",
                    "Kunci rahasia OTP ditulis tanpa = (format key URI Google Authenticator menyebutkan agar dihilangkan). Banyak aplikasi menampilkannya dalam kelompok empat — alat ini melewati spasi dan membacanya tanpa =.",
                    "Alat ini tidak menambahkan maupun membaca karakter pemeriksa Crockford Base32 (* ~ $ = U).",
                    "z-base-32 hanya memakai huruf kecil. Jika ditulis dengan huruf besar, tidak dapat dibaca.",
                ],
                notes: {
                    base32: "Alfabet standar RFC 4648 §6. Menambahkan padding =, yang dapat dihilangkan dengan “Padding (=)”.",
                    base32hex:
                        "RFC 4648 §7. Memakai 0–9 dan A–V, sehingga hasil yang diurutkan tetap mengikuti urutan byte aslinya.",
                    "base32-crockford":
                        "Alfabet Douglas Crockford. Tanpa I L O U; membaca O sebagai 0 dan I, L sebagai 1, serta melewati tanda hubung (-). Tanpa padding.",
                    zbase32:
                        "Alfabet yang dibuat Zooko O'Whielacronx agar mudah dibaca manusia (2002). Tanpa 0 l v 2 dan ditulis dengan huruf kecil. Tanpa padding.",
                },
            },
        },
        radix: {
            title: "Base58 · Base62 · Base36",
            text: {
                summary: [
                    "Keluarga ini membaca semua byte sebagai satu angka besar dan menuliskannya dalam basis 58, 62, atau 36. Berbeda dengan Base64 dan Base32 yang memotong 3 atau 5 byte sekaligus, keluarga ini tidak punya blok sehingga tidak ada padding, dan hasilnya hanya angka dan huruf — klik dua kali memilih semuanya, dan hasilnya dapat masuk ke URL dan nama file apa adanya.",
                    "Base58 dipakai Bitcoin untuk menulis alamat; Base58 membuang + / dan karakter yang mudah tertukar — 0 (nol), O (o besar), I (i besar), l (L kecil). Base58Check menambahkan nilai pemeriksa 4 byte di akhir untuk menangkap kesalahan salin. Base62 dan Base36 tidak punya standar, jadi urutan karakternya bisa berbeda antarprogram.",
                ],
                facts: [
                    { label: "Satuan", value: "Seluruh input adalah satu angka" },
                    { label: "Ukuran", value: "Base58 sekitar 1,37× · Base62 sekitar 1,34× · Base36 sekitar 1,55×" },
                    {
                        label: "Byte nol di depan",
                        value: "Masing-masing satu karakter pertama (1 di Base58, 0 di Base62 dan Base36)",
                    },
                    {
                        label: "Nilai pemeriksa",
                        value: "Hanya Base58Check — 4 byte pertama dari SHA-256 yang diterapkan dua kali",
                    },
                    { label: "Standar", value: "Implementasi Bitcoin untuk Base58, tidak ada untuk Base62 dan Base36" },
                ],
                diagram:
                    "Base58 dari sampel: semua byte dibaca sebagai satu angka, dibagi 58 berulang kali, dan sisanya ditulis sebagai digit dalam basis 58. Nilai setiap digit (0–57) adalah posisi dalam alfabet 123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz, dan karakter di posisi itulah hasilnya — nilai 0 adalah 1, nilai 57 adalah z.",
                how: [
                    {
                        title: "Baca sebagai satu angka",
                        text: "Anggap byte sebagai digit dalam basis 256 dan gabungkan menjadi satu angka. n byte membentuk angka 8n bit.",
                    },
                    {
                        title: "Ubah basisnya",
                        text: "Membagi angka itu dengan 58 (atau 62, 36) berulang kali dan mengumpulkan sisanya menghasilkan digitnya dalam basis tersebut. Karena seluruh input dibagi berulang-ulang, waktunya bertambah sebanding dengan kuadrat panjangnya — alat ini menerima hingga 8192 byte.",
                    },
                    {
                        title: "Ubah menjadi karakter",
                        text: "Setiap digit ditulis sebagai karakter di posisi itu dalam alfabet. Alfabet Base58 Bitcoin adalah 1–9, lalu huruf besar tanpa I dan O, lalu huruf kecil tanpa l.",
                    },
                    {
                        title: "Pertahankan byte nol di depan",
                        text: "Saat diubah menjadi angka, byte nol di depan menghilang (sama seperti 007 dan 7 adalah angka yang sama). Jadi setiap byte nol di depan mendapat karakter pertama alfabet sendiri — 00 00 61 62 63 adalah 11ZiCa dalam Base58.",
                    },
                    {
                        title: "Tambahkan nilai pemeriksa (Base58Check)",
                        text: "Tambahkan 4 byte pertama dari SHA-256 yang diterapkan dua kali di belakang byte, lalu tulis semuanya dalam Base58. Saat membaca, nilai itu dihitung ulang dan error checksum dilaporkan jika tidak cocok.",
                    },
                ],
                compare: {
                    columns: ["Basis", "Alfabet", "Standar"],
                    rows: {
                        base58: [
                            "58",
                            "1–9 A–Z a–z tanpa 0 O I l (urutan Flickr dan Ripple juga ada, di “Alfabet”)",
                            "Bitcoin",
                        ],
                        base58check: ["58", "Sama dengan Base58, dengan nilai pemeriksa 4 byte di akhir", "Bitcoin"],
                        base36: ["36", "0–9 a–z (juga ditulis dengan huruf besar)", "Tidak ada"],
                        base62: ["62", "0–9 A–Z a–z", "Tidak ada"],
                        "base-custom": [
                            "Jumlah karakter yang diberikan",
                            "Milik Anda sendiri — A–Z secara default",
                            "Tidak ada",
                        ],
                    },
                },
                uses: "Alamat Bitcoin yang lebih lama adalah Base58 dengan nilai pemeriksa dari SHA-256 yang diterapkan dua kali (sebagaimana dijelaskan BIP 173). Base62 dan Base36 dipakai untuk ID pendek, kunci, dan tautan pendek yang hanya boleh berisi huruf dan angka.",
                pitfalls: [
                    "Nama yang sama dengan alfabet berbeda memberi hasil yang berbeda. Base58 punya alfabet Bitcoin, Flickr, dan Ripple, sedangkan Base62 dan Base36 tidak punya standar, jadi urutannya bisa berbeda dari program lain.",
                    "Menulis byte nol di depan secara terpisah adalah aturan Bitcoin dan pustaka base-x. Program yang hanya mengubah basis angka besar akan kehilangan byte nol di depan.",
                    "Panjang hasil tidak hanya ditentukan oleh panjang input. Dengan jumlah byte yang sama, angka yang lebih kecil bisa satu karakter lebih pendek.",
                    "Huruf besar dan huruf kecil dibedakan, sehingga sulit ditulis tangan atau dibacakan. Itulah salah satu alasan Bitcoin memindahkan alamat baru ke Bech32 (BIP 173).",
                    "Tidak cocok untuk data panjang. Karena seluruh input dibagi berulang-ulang, prosesnya melambat sebanding dengan kuadrat panjangnya.",
                ],
                notes: {
                    base58: "Alfabet Bitcoin. “Alfabet” memilih alfabet Flickr atau Ripple.",
                    base58check:
                        "Menambahkan 4 byte pertama dari SHA-256 yang diterapkan dua kali di belakang byte dan menuliskannya dalam Base58. Tidak ada byte versi yang ditambahkan — nilai pemeriksa dipasang pada byte persis seperti yang diberikan.",
                    base36: "0–9 dan a–z. “Huruf besar/kecil” menuliskannya dengan huruf besar; saat membaca, huruf besar/kecil diabaikan.",
                    base62: "Dengan urutan 0–9, A–Z, a–z. Huruf besar/kecil dibedakan.",
                    "base-custom":
                        "Anda mengetik alfabetnya sendiri. Jumlah karakternya adalah basisnya — A–Z secara default adalah basis 26.",
                },
            },
        },
        base85: {
            title: "Base85 · basE91 · Base45",
            text: {
                summary: [
                    "Keluarga ini mengelompokkan byte menjadi blok berukuran tetap, membaca setiap blok sebagai satu angka, dan menuliskannya sebagai beberapa digit dalam basis 85, 91, atau 45. Empat byte (2³² nilai) muat dalam lima digit basis 85 (85⁵ nilai, lebih dari 2³²), jadi Base85 menulis 4 byte sebagai lima karakter — 1,25×, lebih kecil dari 1,33× milik Base64.",
                    "Ascii85 berasal dari program btoa dan dipakai di PostScript dan PDF; Z85 adalah bentuk milik ZeroMQ, dengan karakter yang diganti agar muat dalam string di kode; dan alfabet RFC 1924 adalah Base85 yang dipakai git dan Python. basE91 menulis 13 atau 14 bit sekaligus sebagai dua digit basis 91 agar lebih kecil, dan Base45 menulis 2 byte sebagai tiga dari 45 karakter mode alfanumerik kode QR.",
                ],
                facts: [
                    {
                        label: "Blok",
                        value: "Ascii85 · Z85 · RFC 1924: 4 byte → 5 karakter / Base45: 2 byte → 3 karakter / basE91: 13 atau 14 bit → 2 karakter",
                    },
                    { label: "Ukuran", value: "Base85 1,25× · basE91 1,14–1,23× · Base45 1,5×" },
                    {
                        label: "Karakter Ascii85",
                        value: "Dari ! (33) sampai u (117), empat byte nol sebagai z, diapit <~ ~>",
                    },
                    {
                        label: "Standar",
                        value: "RFC 9285 untuk Base45, ZeroMQ RFC 32 untuk Z85, implementasi untuk sisanya",
                    },
                ],
                diagram:
                    "Ascii85 dari 4 byte pertama sampel, dibaca sebagai satu angka 32 bit dan ditulis sebagai lima digit basis 85. Ascii85 menulis nilai digit d sebagai karakter dengan kode 33 + d — nilai 76 adalah m, kode karakter 109. Sisa byte diproses 4 byte sekaligus dengan cara yang sama, dan semuanya diapit <~ dan ~>.",
                how: [
                    {
                        title: "Ambil 4 byte sekaligus",
                        text: "Kelompokkan byte empat demi empat dan baca setiap kelompok sebagai angka 0–4294967295.",
                    },
                    {
                        title: "Lima digit basis 85",
                        text: "Bagi angka itu dengan 85 empat kali untuk mendapatkan lima digit. 85⁵ lebih besar dari 2³², jadi lima digit dapat menulis 4 byte apa pun.",
                    },
                    {
                        title: "Ubah menjadi karakter",
                        text: "Ascii85 menulis nilai d sebagai karakter dengan kode 33 + d (dari ! sampai u); Z85 dan RFC 1924 memakai alfabet sendiri. Ascii85 menyingkat 4 byte nol menjadi satu karakter z.",
                    },
                    {
                        title: "Blok terakhir",
                        text: "Jika kurang dari 4 byte, blok diisi 0 untuk perhitungan, dan untuk k byte hanya k + 1 karakter yang ditulis. Z85 tidak melakukan ini dan hanya menerima kelipatan 4 byte.",
                    },
                    {
                        title: "Base45",
                        text: "Baca 2 byte sebagai angka 0–65535 dan tulis sebagai tiga digit basis 45, digit terendah lebih dulu. Satu byte terakhir yang tersisa menjadi dua digit (RFC 9285 §4).",
                    },
                    {
                        title: "basE91",
                        text: "Kumpulkan bit; jika nilai 13 bit lebih besar dari 88, ambil 13 bit, jika tidak ambil 14, lalu tulis sebagai dua digit basis 91. Karena ukuran yang diambil bergantung pada data, panjang hasilnya juga bergantung pada data.",
                    },
                ],
                compare: {
                    columns: ["Blok", "Ukuran", "Ciri"],
                    rows: {
                        ascii85: [
                            "4 byte → 5 karakter",
                            "1,25×",
                            "Diapit <~ ~>, empat byte nol sebagai z, memakai \" ' \\ < > &",
                        ],
                        z85: [
                            "4 byte → 5 karakter",
                            "1,25×",
                            "Tanpa tanda kutip atau backslash, hanya kelipatan 4 byte",
                        ],
                        base85: ["4 byte → 5 karakter", "1,25×", "Alfabet RFC 1924 (git, Python)"],
                        base91: ["13 atau 14 bit → 2 karakter", "1,14–1,23×", "91 karakter, tanpa - \\ '"],
                        base45: ["2 byte → 3 karakter", "1,5×", "45 karakter mode alfanumerik QR (termasuk spasi)"],
                    },
                },
                uses: "Data biner di dalam PDF dan PostScript (Ascii85), patch biner git (alfabet RFC 1924), dan kode QR Sertifikat COVID Digital Uni Eropa (Base45 — data terkompresi ditulis dalam Base45 lalu dimasukkan ke kode QR).",
                pitfalls: [
                    "Nama Base85 mencakup beberapa bentuk. Ascii85, Z85, dan RFC 1924 menulis byte yang sama dengan karakter berbeda dan tidak dapat saling membaca — ketiga contoh di bawah juga berbeda.",
                    "Z85 hanya menerima kelipatan 4 byte. Menyesuaikan panjangnya adalah tugas penulis (ZeroMQ RFC 32). Sampelnya 14 byte, jadi contoh Z85 gagal.",
                    "Karakter Ascii85 mencakup \" ' \\ < > &, jadi memasukkannya ke JSON, XML, atau string di kode memerlukan satu putaran escape lagi. Karena itulah Z85 dibuat.",
                    "Hasil Base45 dapat berisi spasi dan % (contoh di bawah memilikinya). Di luar kode QR, terutama di URL, Base45 tidak cocok.",
                    "basE91 tidak punya nilai uji resmi dan implementasinya sedikit. Pastikan program di sisi lain dapat membacanya sebelum bertukar data.",
                ],
                notes: {
                    ascii85:
                        "4 byte sebagai lima karakter. 85 karakter dari ! sampai u, empat byte nol sebagai z. Matikan “Apit dengan <~ ~>” untuk menulisnya tanpa penanda.",
                    z85: "ZeroMQ RFC 32. Karakternya dipilih agar dapat masuk ke dalam tanda kutip di kode. Hanya mengenkode kelipatan 4 byte.",
                    base85: "Menulis 4 byte sekaligus dengan alfabet RFC 1924 (0–9 A–Z a–z dan 23 simbol). Sama dengan b85encode di Python. RFC 1924 sendiri, yang terbit pada 1 April 1996, adalah cara menulis satu alamat IPv6 sebagai angka 128 bit.",
                    base91: "basE91 karya Joachim Henke. Memakai 91 dari 94 karakter ASCII yang dapat dicetak, tanpa - \\ '.",
                    base45: "RFC 9285. Menulis 2 byte sebagai tiga dari 45 karakter mode alfanumerik kode QR (0–9 A–Z spasi $ % * + - . / :).",
                },
            },
        },
        bech32: {
            title: "Bech32",
            text: {
                summary: [
                    "Bech32 dibuat untuk menulis alamat SegWit Bitcoin (yang diawali bc1). Bech32 terdiri dari bagian yang dapat dibaca manusia (hrp), pemisah 1, data dengan byte yang ditulis 5 bit sekaligus, dan checksum enam karakter. Huruf besar dan kecil tidak pernah dicampur dan hanya 32 karakter yang dipakai, tanpa karakter yang mudah tertukar, sehingga mudah ditulis tangan, dan checksum menangkap kesalahan salin.",
                    "Bech32m adalah revisi yang hanya mengubah satu konstanta di akhir perhitungan checksum (BIP 350). Bech32 punya kelemahan: jika karakter terakhir adalah p, menyisipkan atau menghapus q tepat sebelumnya tetap lolos checksum. Karena itu alamat SegWit versi 1 ke atas ditulis dalam Bech32m.",
                ],
                facts: [
                    { label: "Bentuk", value: "Bagian yang dapat dibaca manusia + 1 + data + checksum enam karakter" },
                    {
                        label: "Karakter",
                        value: "qpzry9x8gf2tvdw0s3jn54khce6mua7l — 32 karakter, 0–9 a–z tanpa 1 b i o",
                    },
                    { label: "Panjang", value: "Paling banyak 90 karakter seluruhnya" },
                    { label: "Huruf besar/kecil", value: "Semua kecil atau semua besar — campuran tidak valid" },
                    { label: "Checksum", value: "Selalu mendeteksi hingga empat karakter yang salah" },
                    { label: "Standar", value: "BIP 173 · BIP 350" },
                ],
                diagram:
                    "Bech32 dari sampel, dengan bagian yang dapat dibaca manusia “data”. Di atas, hasilnya dalam bagian-bagiannya; di bawah, cara bagian data terbentuk dari byte — byte digabung dan dipotong setiap 5 bit, setiap nilai (0–31) ditulis sebagai karakter alfabet Bech32. Bit sisanya diisi 0 untuk membentuk satu karakter lagi, dan tidak ada padding.",
                how: [
                    {
                        title: "Potong setiap 5 bit",
                        text: "Gabungkan byte dan potong setiap 5 bit dari awal. Bit sisanya diisi 0. Urutan bitnya sama seperti Base32; hanya alfabetnya yang berbeda.",
                    },
                    {
                        title: "Ubah menjadi karakter",
                        text: "Tulis nilai 0–31 sebagai karakter di posisi itu dalam qpzry9x8gf2tvdw0s3jn54khce6mua7l. Nilai 0 adalah q.",
                    },
                    {
                        title: "Tambahkan checksum",
                        text: "Hitung checksum kode BCH atas bagian yang dapat dibaca manusia dan data, lalu tambahkan enam karakter. Bech32m melakukan XOR dengan konstanta akhir 0x2bc830a3, bukan 1.",
                    },
                    {
                        title: "Pasang bagian depan",
                        text: "Taruh bagian yang dapat dibaca manusia (bc atau tb untuk Bitcoin) dan pemisah 1 di depan. Bagian yang dapat dibaca manusia juga bisa berisi 1, jadi saat membaca, 1 yang terakhir dianggap sebagai pemisah.",
                    },
                ],
                compare: {
                    columns: ["Konstanta checksum", "Dipakai untuk"],
                    rows: {
                        bech32: ["1", "Alamat SegWit versi 0 (bc1q…)"],
                        bech32m: ["0x2bc830a3", "Alamat SegWit versi 1 ke atas"],
                    },
                },
                uses: "Alamat SegWit Bitcoin. Saat mendekode alamat Bitcoin yang bagian yang dapat dibaca manusianya bc, tb, atau bcrt, alat ini menampilkan versi witness secara terpisah.",
                pitfalls: [
                    "Bech32 dan Bech32m hanya berbeda pada checksum. Data yang sama hanya berubah pada enam karakter terakhirnya (dua hasil dalam contoh di bawah), dan membaca yang satu sebagai yang lain akan gagal di checksum.",
                    "Data alamat Bitcoin bukan byte apa adanya. Karakter pertamanya adalah versi witness (0–16) lalu diikuti program — alat ini mengenali bentuk itu dan menampilkan versinya secara terpisah.",
                    "Huruf besar/kecil yang bercampur tidak valid. Jika dimasukkan ke kode QR dalam huruf besar semua, Bech32 memakai mode alfanumerik dan menjadi lebih kecil.",
                    "Lebih dari 90 karakter seluruhnya tidak dapat ditulis. Dengan bagian yang dapat dibaca manusia data, datanya bisa sampai 49 byte.",
                ],
                notes: {
                    bech32: "BIP 173. “Bagian yang dapat dibaca manusia” secara default adalah data — untuk alamat Bitcoin, isinya bc.",
                    bech32m: "BIP 350. Hanya konstanta checksum yang berbeda; selebihnya sama dengan Bech32.",
                },
            },
        },
        uu: {
            title: "uuencode · xxencode",
            text: {
                summary: [
                    "uuencode adalah cara lama mengirim file lewat email atau newsgroup Usenet. Cara ini mengubah byte menjadi karakter yang tidak akan dirusak oleh sistem di sepanjang jalan. Seperti Base64, uuencode menulis 3 byte sebagai empat karakter 6 bit, tetapi setiap karakter adalah kode karakter dari nilainya ditambah 32, setiap baris diawali jumlah byte-nya, dan semuanya diapit baris begin dan baris end.",
                    "xxencode mempertahankan struktur yang sama dan hanya mengganti karakternya menjadi + - 0–9 A–Z a–z, agar tetap sama ketika melewati sistem dengan set karakter yang berbeda, seperti ASCII dan EBCDIC (mainframe IBM). Keduanya sebagian besar sudah digantikan oleh Base64 milik MIME.",
                ],
                facts: [
                    { label: "Blok", value: "3 byte → 4 karakter" },
                    {
                        label: "Baris",
                        value: "Hingga 45 byte (60 karakter) per baris, dengan karakter panjang di depan",
                    },
                    {
                        label: "Karakter",
                        value: "uuencode: kode karakter dari nilai + 32 (nilai 0 adalah `), xxencode: +-0–9A–Za–z",
                    },
                    { label: "Pengapit", value: "begin 644 nama … ` … end" },
                    { label: "Standar", value: "POSIX untuk uuencode, tidak ada untuk xxencode" },
                ],
                diagram:
                    "Sampel dalam uuencode. Di atas, bagian-bagian hasilnya — baris begin, karakter panjang yang menyatakan jumlah byte baris itu (32 + jumlah byte), data, lalu baris nol byte dan baris end. Di bawah, cara data terbentuk: 3 byte dipotong menjadi empat kelompok 6 bit, masing-masing ditulis sebagai karakter yang kodenya adalah nilainya ditambah 32. Jika blok terakhir kurang, byte nol mengisinya dan keempat karakter tetap ditulis, dan nilai 0 ditulis sebagai ` alih-alih spasi.",
                how: [
                    {
                        title: "Baris begin",
                        text: "Mulai dengan baris yang berisi begin, hak akses (644), dan nama file. Matikan “Baris begin dan end” untuk menulis baris data saja.",
                    },
                    {
                        title: "45 byte per baris",
                        text: "Potong byte menjadi baris berisi 45, dan awali setiap baris dengan karakter untuk jumlah byte-nya ditambah 32. 45 byte adalah M (77), jadi dalam file panjang setiap baris diawali M.",
                    },
                    {
                        title: "3 byte sebagai empat karakter",
                        text: "Potong 3 byte menjadi empat kelompok 6 bit dan tulis setiap nilai (0–63) sebagai karakter dengan kode nilai + 32. POSIX mengizinkan nilai 0 (spasi) ditulis sebagai `, dan alat ini menulis `.",
                    },
                    {
                        title: "Baris penutup",
                        text: "Setelah baris data terakhir, muncul baris nol byte (satu ` saja) dan baris end.",
                    },
                    {
                        title: "xxencode",
                        text: "Struktur yang sama, dengan alfabet +-0123456789A–Za–z. Karakter panjang memakai alfabet yang sama.",
                    },
                ],
                compare: {
                    columns: ["Karakter untuk 0–63", "Karakter panjang baris 45 byte"],
                    rows: {
                        uuencode: ['Kode karakter 32–95 (` ! " # … _), 0 sebagai `', "M"],
                        xxencode: ["+ - 0–9 A–Z a–z", "h"],
                    },
                },
                uses: "File yang dikirim lewat email dan Usenet lama. Base64 milik MIME sudah menggantikannya, tetapi Anda masih bisa menemuinya di arsip lama dan alat Unix.",
                pitfalls: [
                    "Karakter uuencode mencakup banyak simbol, yang bisa rusak saat melewati sistem yang mengonversi set karakter (ASCII ↔ EBCDIC). xxencode menghindarinya dengan hanya memakai huruf, angka, + dan -.",
                    "uuencode dan Base64 memotong bit dengan cara yang sama tetapi alfabetnya berbeda dan tidak dapat saling membaca. Baris begin berarti uuencode atau xxencode.",
                    "POSIX juga punya bentuk Base64 yang diawali begin-base64. uuencode di alat ini hanya menulis bentuk lama (begin … end).",
                ],
                notes: {
                    uuencode:
                        "Algoritme historis POSIX. Nilai 0 ditulis sebagai `. “Nama file” mengubah nama di baris begin.",
                    xxencode: "Struktur uuencode dengan alfabet +-0–9A–Za–z. Tidak punya standar.",
                },
            },
        },
        numbers: {
            title: "Heksadesimal · biner · oktal · desimal",
            text: {
                summary: [
                    "Cara paling sederhana untuk menulis byte sebagai angka. Satu byte adalah angka 0–255, jadi memerlukan dua digit heksadesimal, delapan digit biner, tiga digit oktal, atau satu sampai tiga digit desimal. Cara ini lebih merupakan notasi untuk menampilkan byte daripada pengodean, dan memungkinkan Anda menunjuk setiap byte dalam hasilnya.",
                    "Heksadesimal (Base16 di RFC 4648) adalah standar de facto untuk menulis byte. Hex dump adalah bentuk milik xxd, yang menampilkan offset, heksadesimal, dan karakter berdampingan, 16 byte per baris.",
                ],
                facts: [
                    { label: "Heksadesimal", value: "2 karakter per byte (00–ff), 2×" },
                    { label: "Biner", value: "8 karakter per byte (00000000–11111111)" },
                    { label: "Oktal", value: "3 karakter per byte (000–377)" },
                    { label: "Desimal", value: "1–3 karakter per byte (0–255)" },
                    { label: "Hex dump", value: "16 byte per baris — offset · heksadesimal · karakter" },
                ],
                diagram:
                    "Untuk setiap karakter sampel, byte UTF-8-nya ditulis dengan empat cara. Satu huruf Korea adalah 3 byte; huruf Latin dan simbol adalah 1 byte. Dua digit heksadesimal adalah 4 bit pertama dan 4 bit terakhir byte; biner menulis kedelapan bit apa adanya, dan oktal tiga bit sekaligus (dua untuk digit pertama).",
                how: [
                    {
                        title: "Byte sebagai angka",
                        text: "Satu byte adalah angka 0–255. Hanya basis penulisannya yang berubah.",
                    },
                    {
                        title: "Heksadesimal",
                        text: "4 bit pertama dan 4 bit terakhir masing-masing menjadi satu karakter 0–9 a–f. Jadi dua digit heksadesimal langsung memperlihatkan bitnya — e adalah 1110 dan c adalah 1100, jadi ec adalah 11101100.",
                    },
                    {
                        title: "Pemisah",
                        text: "“Pemisah” memilih spasi, titik dua, 0x, atau \\x. Saat membaca, pemisah apa pun diterima.",
                    },
                    {
                        title: "Hex dump",
                        text: "Setiap 16 byte membentuk satu baris berisi offset (delapan digit heksadesimal), heksadesimal berpasangan per dua byte, dan byte yang ditampilkan sebagai karakter. Byte yang tidak dapat ditampilkan sebagai karakter ditulis sebagai titik (.). Hasilnya sama persis dengan yang ditulis xxd, karakter demi karakter.",
                    },
                ],
                compare: {
                    columns: ["Satu byte", "“안” (EC 95 88 dalam UTF-8)"],
                    rows: {
                        hex: ["2 karakter", "ec9588"],
                        hexdump: ["2 karakter, dengan offset dan karakter di setiap baris", "ec95 88"],
                        binary: ["8 karakter", "11101100 10010101 10001000"],
                        octal: ["3 karakter", "354 225 210"],
                        decimal: ["1–3 karakter", "236 149 136"],
                    },
                },
                uses: "Menulis nilai yang terdiri dari byte, seperti hash dan kunci (heksadesimal), melihat bagian awal file (hex dump), melihat setiap bit (biner).",
                pitfalls: [
                    "Heksadesimal “48” adalah satu byte (H), bukan angka 48. Sebagai byte desimal, H yang sama adalah 72.",
                    "Huruf besar/kecil tidak berarti apa-apa dalam heksadesimal — EC dan ec adalah byte yang sama. “Huruf besar/kecil” hanya berpengaruh saat menulis.",
                    "Teks yang diubah menjadi heksadesimal bergantung pada set karakter. “안” adalah ec 95 88 dalam UTF-8 dan be c8 dalam EUC-KR.",
                    "Byte desimal memakai 1–3 digit, jadi jika ditulis dengan “Pemisah” disetel ke “Tidak ada”, byte itu tidak dapat dipisah lagi — teks yang ditulis seperti itu tidak dapat dibaca.",
                ],
                notes: {
                    hex: "Base16 dari RFC 4648 §8. Pilih “Huruf besar/kecil” dan “Pemisah” (spasi, titik dua, 0x, \\x).",
                    hexdump: "Bentuk milik xxd. Juga membaca hasil tulisan hexdump -C, xxd -a, dan xxd -s.",
                    binary: "Delapan digit 0 dan 1 untuk setiap byte.",
                    octal: "Tiga digit oktal untuk setiap byte (000–377).",
                    decimal: "Angka 0–255 untuk setiap byte. “Pemisah” memilih spasi atau koma.",
                },
            },
        },
        codepoints: {
            title: "Titik kode",
            text: {
                summary: [
                    "Unicode memberi nomor pada setiap karakter di dunia. Nomor itu adalah titik kode, ditulis sebagai U+ dan empat digit heksadesimal atau lebih — “안” adalah U+C548 dan 😀 adalah U+1F600. Titik kode adalah nomor karakter, bukan byte, jadi set karakter tidak berpengaruh.",
                    "UTF-8 dan UTF-16 adalah cara menyimpan nomor itu sebagai byte. UTF-8 memakai 1–4 byte bergantung pada besar angkanya; UTF-16 memakai satu unit 2 byte (hingga U+FFFF) atau dua unit, yang disebut pasangan surrogate. Escape \\u di JavaScript dan Java menulis unit UTF-16, jadi 😀 menjadi dua: \\uD83D\\uDE00.",
                ],
                facts: [
                    { label: "Rentang", value: "U+0000 – U+10FFFF" },
                    { label: "Notasi U+", value: "Heksadesimal huruf besar, empat digit atau lebih" },
                    { label: "UTF-8", value: "1 byte hingga U+007F, 2 hingga U+07FF, 3 hingga U+FFFF, 4 di atasnya" },
                    { label: "UTF-16", value: "2 byte hingga U+FFFF, pasangan surrogate 4 byte di atasnya" },
                ],
                diagram:
                    "Untuk setiap karakter sampel, titik kode, byte UTF-8, titik kode dalam desimal, dan escape JavaScript-nya berdampingan. Satu huruf Korea adalah 3 byte dalam UTF-8 tetapi satu angka sebagai titik kode. 😀, yang melampaui U+FFFF, adalah 4 byte dalam UTF-8 dan dua surrogate di JavaScript.",
                how: [
                    {
                        title: "Karakter menjadi angka",
                        text: "Cari nomor setiap karakter di tabel Unicode. “안” adalah nomor 50504, C548 dalam heksadesimal.",
                    },
                    {
                        title: "Notasi U+",
                        text: "Tulis angkanya dalam heksadesimal, dengan nol di depan hingga empat digit — koma adalah U+002C. “Huruf besar/kecil” dapat memilih huruf kecil.",
                    },
                    {
                        title: "Notasi desimal",
                        text: "Tulis angka yang sama dalam desimal. &#50504; di HTML adalah angka ini.",
                    },
                    {
                        title: "Pemisah",
                        text: "Karakter dipisahkan dengan spasi. Desimal dapat memilih “Pisahkan dengan koma”.",
                    },
                ],
                compare: {
                    columns: ["“안”", "“😀”", "Dipakai di"],
                    rows: {
                        codepoints: ["U+C548", "U+1F600", "Tabel Unicode, dokumen"],
                        "decimal-codepoints": ["50504", "128512", "Referensi desimal di HTML, program"],
                    },
                },
                uses: "Mencari tahu karakter apa sebenarnya — menemukan karakter tak terlihat (U+200B spasi lebar nol, U+00A0 spasi tak terputus) atau membedakan karakter yang mirip. Menunjuk karakter secara tepat dalam dokumen.",
                pitfalls: [
                    "Titik kode dan byte UTF-8 adalah angka yang berbeda. “안” adalah U+C548, tetapi byte UTF-8-nya EC 95 88 — mencampurkannya dan menulis \\xC5\\x48 menghasilkan karakter lain.",
                    "Panjang string di JavaScript dan Java menghitung unit UTF-16. 😀 adalah satu karakter tetapi panjangnya 2.",
                    "Yang tampak seperti satu karakter bisa terdiri dari beberapa titik kode. “é” bisa berupa U+00E9 tunggal, atau e yang diikuti aksen gabung U+0301.",
                ],
                notes: {
                    codepoints:
                        "Menulis setiap karakter sebagai U+XXXX. “Huruf besar/kecil” dapat memilih huruf kecil.",
                    "decimal-codepoints":
                        "Angka yang sama dalam desimal. Aktifkan “Pisahkan dengan koma” untuk memisahkannya dengan koma.",
                },
            },
        },
        url: {
            title: "Pengodean URL",
            text: {
                summary: [
                    "Pengodean URL (percent-encoding) menulis karakter yang tidak dapat masuk ke URL apa adanya sebagai % dan dua digit heksadesimal. Teks diubah dulu menjadi byte, dan setiap byte menjadi satu %XX, jadi “안” menjadi tiga byte UTF-8-nya, %EC%95%88.",
                    "Karakter mana yang dibiarkan apa adanya bergantung pada penggunaannya. Jika dimasukkan ke satu bagian URL (kata pencarian, nilai parameter), bahkan karakter yang punya arti dalam URL, seperti & = ? /, harus diubah; jika seluruh URL yang ditangani, karakter itu harus dibiarkan agar struktur URL tetap utuh. Nilai yang dikirim formulir HTML memakai bentuk lain lagi, yang menulis spasi sebagai +.",
                ],
                facts: [
                    { label: "Bentuk", value: "%XX — tiga karakter per byte, heksadesimal huruf besar" },
                    { label: "Selalu dibiarkan", value: "A–Z a–z 0–9 - . _ ~ (unreserved di RFC 3986)" },
                    { label: "Bermakna dalam URL", value: ": / ? # [ ] @ ! $ & ' ( ) * + , ; =" },
                    { label: "Standar", value: "RFC 3986 (2005), WHATWG URL Standard untuk formulir" },
                ],
                diagram:
                    "Apa yang ditulis tiga pengodean URL untuk setiap karakter sampel. Ketiganya mengubah huruf Korea dan spasi, tetapi hanya pengodean untuk seluruh URL yang membiarkan = & / ?. Pengodean formulir menulis spasi sebagai +, bukan %20.",
                how: [
                    {
                        title: "Ubah menjadi byte",
                        text: "Teks diubah menjadi byte dengan set karakter (UTF-8 secara default). Untuk URL situs lama yang memakai EUC-KR, ganti set karakternya agar hasilnya sama.",
                    },
                    {
                        title: "Pilih yang dibiarkan",
                        text: "Setiap pengodean punya kumpulan karakter yang dibiarkan (tabel di bawah). Byte lainnya diubah.",
                    },
                    {
                        title: "Tulis %XX",
                        text: "Setiap byte yang diubah menjadi % dan dua digit heksadesimal huruf besar. Spasi adalah %20, dan % sendiri adalah %25.",
                    },
                    {
                        title: "Saat membaca",
                        text: "%XX diubah kembali menjadi byte, dan set karakter menjadikannya teks. % yang tidak diikuti dua digit heksadesimal dilaporkan sebagai kegagalan di posisi itu — browser membiarkan % seperti itu apa adanya.",
                    },
                ],
                compare: {
                    columns: ["Dibiarkan apa adanya", "Spasi", "& = ? /"],
                    rows: {
                        url: ["A–Z a–z 0–9 - _ . ! ~ * ' ( )", "%20", "Diubah"],
                        "url-reserved": ["Karakter tadi, ditambah ; , / ? : @ & = + $ #", "%20", "Dibiarkan"],
                        "url-all": ["Tidak ada", "%20", "Diubah"],
                        form: ["A–Z a–z 0–9 * - . _", "+", "Diubah"],
                        query: [
                            "Sama dengan formulir — satu nama dan nilai per baris",
                            "+",
                            "Hanya = di antara nama dan nilai yang dibiarkan",
                        ],
                        rfc8187: ["A–Z a–z 0–9 ! # $ & + - . ^ _ ` | ~", "%20", "Hanya & yang dibiarkan"],
                        rfc2231: ["Sama dengan RFC 8187", "%20", "Hanya & yang dibiarkan"],
                    },
                },
                uses: "Kata pencarian dan nilai parameter dalam URL (pengodean URL), seluruh URL (bentuk seluruh URL), isi yang dikirim formulir HTML (pengodean formulir), serta nama file unduhan dalam bahasa Korea atau karakter non-ASCII lain (filename*=UTF-8''… di header HTTP, parameter MIME di email).",
                pitfalls: [
                    "Mengubah seluruh URL dengan “Pengodean URL” juga mengubah :// dan / sehingga URL rusak. Sebaliknya, mengubah nilai parameter dengan “seluruh URL” membiarkan & = di dalam nilai dan memotongnya — a=1&b=… pada sampel adalah contohnya.",
                    "+ berarti spasi hanya di formulir. Untuk mengirim karakter + yang sebenarnya ke tempat yang membaca formulir, tulis sebagai %2B.",
                    "Mengenkode dua kali mengubah % menjadi %25 (%20 → %2520). %25 dalam hasil berarti nilai yang sudah dienkode dienkode lagi.",
                    "Set karakter yang berbeda memberi hasil yang berbeda. “한글” (bahasa Korea untuk “Hangul”) adalah %ED%95%9C%EA%B8%80 dalam UTF-8 dan %C7%D1%B1%DB dalam EUC-KR.",
                ],
                notes: {
                    url: "Sama dengan encodeURIComponent di JavaScript. Untuk satu bagian URL — kata pencarian, nilai parameter, satu segmen path.",
                    "url-reserved":
                        "Sama dengan encodeURI. Mempertahankan struktur URL (: / ? # & =) dan hanya mengubah karakter seperti huruf Korea dan spasi.",
                    "url-all": "Setiap byte sebagai %XX, termasuk huruf dan angka.",
                    form: "Bentuk formulir HTML (application/x-www-form-urlencoded). Menulis spasi sebagai +.",
                    query: "Menulis setiap baris, berupa nama dan nilai yang digabung dengan =, dalam pengodean formulir dan menggabungkan baris-baris itu dengan &. Dekode memecah query string atau URL menjadi nama dan nilai, satu per baris.",
                    rfc8187:
                        "Bentuk yang menyatakan set karakter dalam parameter header HTTP (filename* di Content-Disposition dan lainnya), UTF-8''…. “Tag bahasa” dapat ditambahkan.",
                    rfc2231: "Bentuk parameter header email (MIME). Ditulis dengan *= setelah “Nama parameter”.",
                },
            },
        },
        markup: {
            title: "Entitas HTML · XML",
            text: {
                summary: [
                    "Di HTML dan XML, < mengawali tag dan & mengawali entitas. Jadi untuk menampilkan karakter seperti itu sebagai dirinya sendiri, karakter itu harus ditulis dengan nama atau nomor, seperti &lt; atau &amp;. Inilah referensi karakter (entitas); referensi ini bekerja pada karakter, jadi set karakter tidak berpengaruh.",
                    "HTML punya 2231 referensi bernama seperti &copy;, sedangkan XML hanya punya lima: &lt; &gt; &amp; &quot; &apos;. Karakter tanpa nama ditulis dengan nomor di keduanya — &#50504; (desimal) atau &#xC548; (heksadesimal).",
                ],
                facts: [
                    { label: "Wajib diubah", value: "Lima karakter < > & \" '" },
                    { label: "Referensi bernama", value: "2231 di HTML (termasuk 106 nama lama tanpa ;), 5 di XML" },
                    { label: "Referensi numerik", value: "&#…; (desimal) · &#x…; (heksadesimal)" },
                    { label: "Standar", value: "WHATWG HTML · XML 1.0" },
                ],
                diagram:
                    "Sampel yang ditulis dengan “Karakter yang di-escape” disetel ke “Juga non-ASCII” (secara default hanya lima karakter khusus yang diubah). Keduanya menulis karakter khusus dengan nama yang sama dan huruf Korea sebagai angka heksadesimal. © punya nama di HTML (&copy;) dan ditulis dengan nama itu; XML tidak punya dan menulis angka.",
                how: [
                    {
                        title: "Pilih yang diubah",
                        text: "Secara default hanya lima karakter < > & \" ' yang diubah. “Juga non-ASCII” juga mengubah karakter di luar ASCII, seperti huruf Korea dan simbol, dan “Semua karakter” (HTML) bahkan mengubah huruf Latin.",
                    },
                    {
                        title: "Pilih bentuknya",
                        text: "HTML menulis nama (&amp;) jika ada, dan angka heksadesimal jika tidak. “Bentuk” dapat membuatnya hanya memakai desimal atau hanya heksadesimal. XML menulis angka heksadesimal secara default.",
                    },
                    {
                        title: "Saat membaca",
                        text: "HTML dibaca seperti browser membaca isi halaman — 2231 nama, nama lama tanpa ;, dan pengecualian untuk angka (0 adalah U+FFFD, 0x80–0x9F adalah karakter Windows-1252). XML hanya membaca lima nama dan angka karakter yang diizinkan XML, dan melaporkan sisanya sebagai kegagalan.",
                    },
                ],
                compare: {
                    columns: ["Referensi bernama", "Referensi numerik", "©"],
                    rows: {
                        html: ["2231 (&copy; &nbsp; …)", "&#169; · &#xA9;", "&copy;"],
                        xml: ["Lima: &lt; &gt; &amp; &quot; &apos;", "&#169; · &#xA9;", "&#xA9;"],
                    },
                },
                uses: "Menampilkan teks yang dimasukkan orang di HTML (agar tidak dibaca sebagai tag), memasukkan teks ke XML dan RSS, menulis simbol khusus dalam dokumen.",
                pitfalls: [
                    "Mengubah karakter menjadi entitas saja tidak membuat semua tempat aman. Nilai atribut harus diberi tanda kutip, dan beberapa tempat memerlukan aturan lain, seperti di dalam <script> atau javascript: di href.",
                    "Mengubah dua kali mengubah & sekali lagi (&amp;lt;), dan &lt; tampil di layar apa adanya.",
                    "Di isi halaman, HTML juga membaca nama lama tanpa ; — &copy=1 dibaca sebagai ©=1. Selalu menulis & dalam teks sebagai &amp; itu aman.",
                    "XML tidak mengenal nama-nama HTML (&nbsp; &copy;). Teks yang dipindahkan dari HTML langsung gagal di situ saat dibaca sebagai XML.",
                ],
                notes: {
                    html: "Mengenal 2231 nama WHATWG HTML. Pilih “Karakter yang di-escape” dan “Bentuk” (nama, desimal, heksadesimal).",
                    xml: "Lima nama XML 1.0. Pilih “Karakter yang di-escape” dan “Bentuk” (heksadesimal, desimal).",
                },
            },
        },
        punycode: {
            title: "Punycode · nama domain internasional",
            text: {
                summary: [
                    "Nama domain awalnya hanya boleh memakai huruf, angka, dan tanda hubung. Domain dalam bahasa Korea dan aksara lain dapat berfungsi karena setiap bagian di antara titik (label) diubah menjadi string ASCII dengan Punycode dan diberi prefiks xn-- — “한국어.kr” sebenarnya adalah xn--3e0bk47br7k.kr.",
                    "Punycode (RFC 3492) pertama-tama menyalin karakter ASCII teks apa adanya, lalu menulis letak dan identitas setiap karakter lainnya sebagai digit basis 36 (a–z 0–9) setelah tanda hubung. Nama domain internasional (IDNA) adalah aturan yang menaruh xn-- di depan hasil itu.",
                ],
                facts: [
                    { label: "Karakter hasil", value: "a–z 0–9 - (basis 36: a–z adalah 0–25, 0–9 adalah 26–35)" },
                    { label: "Pembatas", value: "Tanda - terakhir setelah karakter ASCII" },
                    { label: "Prefiks domain", value: "xn--" },
                    { label: "Panjang label", value: "Paling banyak 63 byte, termasuk xn--" },
                    { label: "Standar", value: "RFC 3492 (2003) · RFC 5890 · 5891 (2010)" },
                ],
                diagram:
                    "Bagaimana sampel menjadi Punycode dan nama domain. Karakter ASCII tetap apa adanya, sesuai urutan, diikuti tanda hubung. Untuk karakter lain, titik kode mana yang masuk di posisi mana dihitung sebagai selisih dan ditulis sebagai angka panjang-variabel dalam basis 36. Nama domain mendapat xn-- di depannya.",
                how: [
                    {
                        title: "Salin karakter ASCII",
                        text: "Tulis karakter ASCII teks apa adanya, sesuai urutan, dan tambahkan - setelahnya jika ada.",
                    },
                    {
                        title: "Posisi dan nilai karakter lainnya",
                        text: "Ambil karakter non-ASCII satu per satu mulai dari titik kode terkecil, lalu gabungkan “di posisi mana dalam teks sejauh ini ia masuk” dan “seberapa besar titik kode bertambah” menjadi satu angka (delta).",
                    },
                    {
                        title: "Basis 36 panjang-variabel",
                        text: "Tulis angka itu sebagai angka panjang-variabel dalam basis 36. Setiap digit punya ambang batas, dan digit di bawahnya mengakhiri angka, sehingga angka-angka saling menyambung tanpa pembatas. Ambang batas menyesuaikan diri dengan angka-angka sebelumnya (bias).",
                    },
                    {
                        title: "Tambahkan xn-- (IDNA)",
                        text: "Nama domain dikonversi per label. Label yang hanya berisi ASCII dibiarkan apa adanya; label lainnya dibuat huruf kecil dan NFC, diubah menjadi Punycode, lalu diberi xn--.",
                    },
                ],
                compare: {
                    columns: ["“한국어.kr”", "“Bücher.de”"],
                    rows: {
                        punycode: [".kr-lt8l948gbwt", "Bcher.de-65a"],
                        idna: ["xn--3e0bk47br7k.kr", "xn--bcher-kva.de"],
                    },
                },
                uses: "Menangani domain non-ASCII, seperti domain bahasa Korea atau Jepang, di DNS, sertifikat, dan alamat email. Domain bahasa Korea yang diketik di bilah alamat browser sebenarnya diubah ke bentuk xn-- untuk terhubung.",
                pitfalls: [
                    "Hasil Punycode saja bukan domain. Mengubah 한국어.kr secara utuh dengan “Punycode” memperlakukan titik sebagai bagian dari satu teks dan memberi nilai yang salah (tabel di atas) — untuk domain, pakai “Nama domain internasional”.",
                    "Punycode mempertahankan huruf besar/kecil (Bücher → Bcher-kva). Domain mengabaikan huruf besar/kecil, jadi IDNA mengubahnya menjadi huruf kecil sebelum dikonversi.",
                    "Ada domain palsu yang dibuat dari karakter yang mirip (а Sirilik sebagai pengganti a Latin). Jika dilihat dalam bentuk xn--, domain itu tampak berbeda.",
                    "IDNA di alat ini hanya melakukan NFC dan huruf kecil. Sisa pemetaan UTS #46 (karakter lebar penuh, penyaringan karakter yang tidak diizinkan) tidak dilakukan, jadi nama yang jarang dapat berbeda dari browser.",
                ],
                notes: {
                    punycode: "RFC 3492. Mengonversi seluruh teks sebagai satu kesatuan dan tidak menambahkan xn--.",
                    idna: "Membuat setiap label nama domain menjadi NFC dan huruf kecil, mengubahnya menjadi Punycode, dan menambahkan xn--. Saat membaca, hanya label xn-- yang dikembalikan.",
                },
            },
        },
        escapes: {
            title: "Escape string",
            text: {
                summary: [
                    'String di dalam kode diapit tanda kutip. Jadi tanda kutip di dalam string, backslash yang mengawali escape, dan karakter seperti jeda baris tidak dapat ditulis apa adanya; semuanya ditulis sebagai escape yang diawali backslash, seperti \\" \\\\ \\n. Bahasa-bahasa sedikit berbeda dalam apa yang harus diubah dan cara menulis karakter seperti huruf Korea.',
                    "JavaScript dan Java menulis karakter sebagai unit UTF-16, \\uXXXX; Python menulis titik kode sebagai \\uXXXX dan \\UXXXXXXXX; C dan bytes Python menulis byte UTF-8 sebagai \\xHH. Shell, SQL, dan CSV mengapit dengan tanda kutip alih-alih memakai backslash.",
                ],
                facts: [
                    {
                        label: "Wajib diubah",
                        value: "Tanda kutip bahasa itu, backslash, dan karakter kontrol seperti jeda baris",
                    },
                    { label: "JSON", value: '" \\ dan U+0000–U+001F selalu (RFC 8259 §7)' },
                    {
                        label: "Huruf Korea “안”",
                        value: "\\uC548 (JavaScript · Java) · \\uc548 (Python) · \\xec\\x95\\x88 (C) · \\c548 (CSS)",
                    },
                    {
                        label: "Di atas U+FFFF “😀”",
                        value: "\\uD83D\\uDE00 (pasangan surrogate) · \\U0001f600 (Python)",
                    },
                ],
                diagram:
                    "Cara tiga bahasa menulis karakter sampel yang diubah. Tanda kutip, tab, backslash, dan jeda baris mendapat escape pendek yang sama di ketiganya, tetapi JSON membiarkan huruf Korea apa adanya, JavaScript menulis unit UTF-16, dan C menulis byte UTF-8.",
                how: [
                    {
                        title: "Yang wajib diubah",
                        text: "Ubah karakter yang mengakhiri string atau mengawali escape dalam bahasa itu (tanda kutip, backslash) dan karakter kontrol seperti jeda baris dan tab.",
                    },
                    {
                        title: "Escape pendek",
                        text: "Karakter kontrol yang umum ditulis pendek, seperti \\n (jeda baris), \\t (tab), dan \\r.",
                    },
                    {
                        title: "Karakter di luar ASCII",
                        text: "JSON membiarkannya apa adanya secara default (“Escape karakter non-ASCII” mengubahnya). JavaScript dan Java menulis \\uXXXX, Python \\uXXXX dan \\UXXXXXXXX, CSS \\ dan heksadesimal diikuti satu spasi, dan C serta bytes Python \\xHH untuk setiap byte UTF-8.",
                    },
                    {
                        title: "Bahasa yang mengapit dengan tanda kutip",
                        text: "Shell mengapit dengan tanda kutip tunggal dan menulis ' di dalamnya sebagai '\"'\"'; SQL menulis ' di dalam '…' sebagai ''; CSV mengapit dengan \"…\" bila perlu dan menulis \" di dalamnya sebagai \"\".",
                    },
                ],
                compare: {
                    columns: ["“안”", "Jeda baris", "“'”", "“😀”"],
                    rows: {
                        json: ["안", "\\n", "'", "😀"],
                        javascript: ["\\uC548", "\\n", "\\'", "\\uD83D\\uDE00"],
                        python: ["\\uc548", "\\n", "'", "\\U0001f600"],
                        "python-bytes": ["b'\\xec\\x95\\x88'", "b'\\n'", 'b"\'"', "b'\\xf0\\x9f\\x98\\x80'"],
                        java: ["\\uC548", "\\n", "\\'", "\\uD83D\\uDE00"],
                        properties: ["\\uC548", "Apa adanya", "'", "\\uD83D\\uDE00"],
                        c: ["\\xec\\x95\\x88", "\\n", "'", "\\xf0\\x9f\\x98\\x80"],
                        css: ["\\c548 + spasi", "\\a + spasi", "'", "\\1f600 + spasi"],
                        "percent-u": ["%uC548", "%0A", "%27", "%uD83D%uDE00"],
                        regex: ["안", "Apa adanya", "'", "😀"],
                        shell: ["'안'", "Apa adanya di dalam '…'", "''\"'\"''", "'😀'"],
                        sql: ["'안'", "Apa adanya di dalam '…'", "''''", "'😀'"],
                        csv: ["안", 'Diapit "…"', "'", "😀"],
                    },
                },
                uses: "Menulis JSON secara manual, menempelkan teks ke dalam kode, membaca teks seperti \\uC548 di log, memasukkan nilai ke perintah shell atau SQL.",
                pitfalls: [
                    "Aturannya berbeda antarbahasa, jadi escape dari bahasa lain gagal atau dibaca berbeda. \\U0001f600 milik Python tidak ada di JavaScript, dan \\' milik JavaScript adalah escape yang tidak valid di JSON.",
                    "Java mengubah escape \\u menjadi karakter sebelum membaca kode. Jadi literal karakter '\\u000a' menjadi jeda baris sungguhan dan gagal dikompilasi (JLS §3.3) — tulis jeda baris sebagai \\n.",
                    '\\x di C membaca semua digit heksadesimal yang mengikutinya. Menulis B tepat setelah \\xA menghasilkan satu byte \\xAB, jadi pisahkan string-nya, seperti "\\xA" "B".',
                    "Di dalam string JSON, huruf Korea tidak perlu di-escape. \\uC548 dan 안 adalah karakter yang sama.",
                    "Meng-escape nilai untuk shell atau SQL adalah jalan terakhir. Jika memungkinkan, pakai parameter binding di SQL dan array argumen di shell.",
                ],
                notes: {
                    json: 'RFC 8259. “Escape karakter non-ASCII” juga menulis huruf Korea sebagai \\uXXXX, dan “Apit dengan tanda kutip” menambahkan " di kedua ujungnya.',
                    javascript:
                        "String ECMAScript. “Escape pendek” menulis \\xHH, dan “Escape dengan kurung kurawal” menulis bentuk \\u{1F600}.",
                    python: "String Python (unicode_escape). Di atas U+FFFF, \\U dan delapan digit.",
                    "python-bytes": "Menulis byte UTF-8 sebagai b'…', seperti repr(bytes).",
                    java: "String Java dan C#. Hanya \\uXXXX empat digit, jadi di atas U+FFFF ditulis dua surrogate.",
                    properties:
                        "File .properties Java (native2ascii). Hanya mengubah karakter di luar ASCII menjadi \\uXXXX dan membiarkan sisanya apa adanya.",
                    c: "String C dan C++. Menulis byte UTF-8 sebagai \\xHH (sebagai oktal \\ooo dengan “Bentuk”).",
                    css: "\\ dan heksadesimal milik CSS (satu sampai enam digit). Menambahkan satu spasi agar tidak menyatu dengan karakter berikutnya.",
                    "percent-u":
                        "Sama dengan escape() di JavaScript lama. Fitur lama yang hanya tersisa di lampiran standar (Annex B).",
                    regex: "Menaruh \\ di depan karakter yang punya arti dalam ekspresi reguler, agar hanya cocok dengan dirinya sendiri.",
                    shell: "Mengapit dengan tanda kutip tunggal POSIX shell. ' di dalamnya ditulis sebagai '\"'\"'.",
                    sql: "'…' milik SQL. ' di dalamnya ditulis sebagai ''. Matikan “Apit dengan tanda kutip” untuk menulis isinya saja.",
                    csv: 'RFC 4180. Jika ada koma, tanda kutip, atau jeda baris, nilai diapit "…" dan " ditulis sebagai "".',
                },
            },
        },
        mail: {
            title: "Pengodean email",
            text: {
                summary: [
                    "Email awalnya dibuat hanya untuk membawa teks ASCII 7 bit. Jadi untuk mengirim isi atau subjek dalam bahasa Korea atau teks non-ASCII lain, teks itu harus dibungkus dalam ASCII, dan MIME menetapkan caranya — isi dalam Base64 atau Quoted-Printable, header seperti subjek sebagai encoded-word berbentuk =?UTF-8?B?…?=.",
                    "Quoted-Printable cocok untuk teks yang sebagian besar berbahasa Inggris. Bentuk ini membiarkan karakter ASCII apa adanya dan hanya menulis byte lain sebagai =XX, sehingga orang masih dapat membacanya. UTF-7 adalah cara lama menulis karakter Unicode dalam ASCII, dan IMAP menulis nama kotak surat dengan variannya.",
                ],
                facts: [
                    {
                        label: "Quoted-Printable",
                        value: "=XX — tiga karakter per byte, baris paling banyak 76 karakter, = di akhir baris melanjutkannya",
                    },
                    {
                        label: "Encoded-word",
                        value: "=?…?B?…?= atau =?…?Q?…?= — masing-masing paling banyak 75 karakter",
                    },
                    { label: "UTF-7", value: "Diawali +, menulis UTF-16 dalam Base64, diakhiri -" },
                    {
                        label: "IMAP UTF-7",
                        value: "Diawali &, memakai , sebagai pengganti / dari Base64 — & sendiri adalah &-",
                    },
                    { label: "Standar", value: "RFC 2045 · 2047 (1996) · RFC 2152 (1997) · RFC 3501 (2003)" },
                ],
                diagram:
                    "Cara Quoted-Printable dan UTF-7 masing-masing menulis karakter sampel yang diubah, satu per satu. QP menulis =XX untuk setiap byte UTF-8 dan mengubah = sendiri menjadi =3D. UTF-7 mengubah karakter menjadi UTF-16, menuliskannya dalam Base64, dan mengapitnya dengan + dan -. Mengonversi seluruh teks mengapit karakter yang berurutan sekaligus, jadi hasil dalam contoh di bawah lebih pendek.",
                how: [
                    {
                        title: "Quoted-Printable",
                        text: "Karakter ASCII dari ! sampai ~ dibiarkan apa adanya, kecuali =; byte lain menjadi = dan dua digit heksadesimal huruf besar. Spasi atau tab di akhir baris menjadi =20 atau =09.",
                    },
                    {
                        title: "Pisahkan baris",
                        text: "Baris yang lebih panjang dari 76 karakter diakhiri = dan dilanjutkan di baris berikutnya (soft line break). Saat membaca, = dan jeda baris itu dihapus. Jeda baris milik teks itu sendiri tetap menjadi jeda baris; aktifkan “Biner” untuk menuliskannya juga sebagai byte, seperti =0D=0A.",
                    },
                    {
                        title: "Encoded-word (subjek email)",
                        text: "Teks ditulis sebagai =?UTF-8?B?Base64?= atau =?UTF-8?Q?…?=. Kata yang lebih panjang dari 75 karakter dipecah menjadi beberapa kata tanpa memotong karakter. Q mirip QP tetapi menulis spasi sebagai _.",
                    },
                    {
                        title: "UTF-7",
                        text: 'Huruf, angka, dan beberapa simbol dibiarkan apa adanya; karakter lain diubah menjadi UTF-16, ditulis dalam Base64, dan diapit + dan -. + sendiri adalah +-. Matikan “Biarkan karakter opsional apa adanya” untuk ikut mengapit karakter opsional seperti ! " #.',
                    },
                    {
                        title: "IMAP UTF-7",
                        text: "Mengapit dengan & alih-alih + dan memakai , sebagai pengganti / dari Base64. & sendiri adalah &-.",
                    },
                ],
                compare: {
                    columns: ["“안녕하세요”", "Dipakai di"],
                    rows: {
                        "quoted-printable": ["=EC=95=88=EB=85=95=ED=95=98=EC=84=B8=EC=9A=94", "Isi email"],
                        "mime-header": ["=?UTF-8?B?7JWI64WV7ZWY7IS47JqU?=", "Header email — subjek, nama pengirim"],
                        utf7: ["+xUixVdVYwTjGlA-", "Email lama"],
                        "imap-utf7": ["&xUixVdVYwTjGlA-", "Nama kotak surat IMAP"],
                    },
                },
                uses: "Isi email (Quoted-Printable, Base64), subjek dan nama pengirim (encoded-word), nama lampiran (“Parameter MIME” di keluarga pengodean URL), serta nama kotak surat dalam bahasa Korea atau teks non-ASCII lain di server IMAP (UTF-7 termodifikasi IMAP).",
                pitfalls: [
                    "Di Quoted-Printable, = selalu mengawali escape. Tanda = dalam teks harus ditulis sebagai =3D, dan = di akhir baris menandakan baris itu berlanjut — bukan karakter.",
                    "Teks yang sebagian besar berbahasa Korea membengkak menjadi tiga karakter per byte di Quoted-Printable, lebih panjang dari Base64 (“안녕하세요” pada tabel di bawah).",
                    "Encoded-word hanya dipakai di header. =?UTF-8?B?…?= di dalam isi hanyalah karakter biasa.",
                    "UTF-7 menulis teks yang sama secara berbeda tergantung apakah karakter opsional dibiarkan apa adanya. Saat membandingkan, samakan “Biarkan karakter opsional apa adanya”.",
                    "IMAP UTF-7 dan UTF-7 punya nama yang mirip tetapi tidak dapat saling membaca (& dan +, , dan /).",
                ],
                notes: {
                    "quoted-printable":
                        "RFC 2045 §6.7. Aktifkan “Biner” untuk menulis jeda baris juga sebagai byte, seperti =0D=0A.",
                    "mime-header":
                        "RFC 2047. “Pengodean” memilih B (Base64) atau Q (bentuk yang mirip Quoted-Printable).",
                    utf7: "RFC 2152. Matikan “Biarkan karakter opsional apa adanya” untuk ikut mengapit karakter opsional dalam Base64.",
                    "imap-utf7": "Bentuk nama kotak surat dari RFC 3501 §5.1.3.",
                },
            },
        },
        compression: {
            title: "Kompresi",
            text: {
                summary: [
                    "Kompresi mencari pengulangan dalam byte dan memampatkannya menjadi lebih sedikit byte. Hasilnya berupa byte, bukan teks, jadi alat ini menampilkannya dalam heksadesimal, dan untuk mengirimnya sebagai teks diperlukan satu pengodean lagi seperti Base64 — di tab Enkode, hasil kompresi dapat disimpan sebagai langkah lalu dienkode lebih lanjut.",
                    "gzip, zlib (deflate), dan raw deflate semuanya berisi data terkompresi yang sama, DEFLATE (RFC 1951), dan hanya berbeda pada header dan trailer yang mengapitnya. Brotli (RFC 7932) adalah format tersendiri dengan kamus tetap yang sudah tertanam.",
                ],
                facts: [
                    { label: "gzip", value: "Header 10 byte + DEFLATE + CRC-32 dan ukuran asli, 8 byte (RFC 1952)" },
                    { label: "zlib (deflate)", value: "Header 2 byte + DEFLATE + Adler-32, 4 byte (RFC 1950)" },
                    { label: "raw deflate", value: "Hanya data DEFLATE (RFC 1951)" },
                    { label: "Brotli", value: "RFC 7932 (2016) — Content-Encoding: br di HTTP, font WOFF 2.0" },
                    { label: "Browser", value: "Brotli hanya jika browser mendukungnya" },
                ],
                diagram:
                    "Ukuran sampel setelah dikompresi sekali, dan setelah diulang 50 kali. Teks pendek bahkan membesar karena header dan trailer (gzip selalu menambah 18 byte), sedangkan teks yang banyak pengulangannya menyusut jauh. Format yang tidak didukung browser ini dibiarkan kosong.",
                how: [
                    {
                        title: "Cari pengulangan",
                        text: "Jika rangkaian byte yang pernah muncul datang lagi, rangkaian itu ditulis sebagai “salin sekian byte dari sekian byte ke belakang”.",
                    },
                    {
                        title: "Kode pendek untuk yang umum",
                        text: "Byte dan instruksi salin yang umum mendapat rangkaian bit pendek, yang jarang mendapat rangkaian bit panjang (pengodean Huffman).",
                    },
                    {
                        title: "Header dan trailer",
                        text: "gzip menaruh 10 byte yang diawali 1f 8b di depan, serta CRC-32 dan ukuran asli, 8 byte, di belakang. zlib menambahkan 2 byte di depan dan Adler-32, 4 byte, di belakang; raw deflate tidak menambahkan apa-apa. Ukuran sampel 34, 22, dan 16 byte persis menunjukkan perbedaan ini.",
                    },
                    {
                        title: "Mengembalikan",
                        text: "Jika byte terkompresi rusak atau terpotong, atau diikuti byte lain, kegagalan dilaporkan.",
                    },
                ],
                compare: {
                    columns: ["Di depan", "Di belakang", "Dipakai di"],
                    rows: {
                        gzip: ["10 byte (1f 8b …)", "CRC-32 dan ukuran asli, 8 byte", "File .gz, gzip di HTTP"],
                        deflate: ["2 byte", "Adler-32, 4 byte", "deflate di HTTP, deflate di CompressionStream"],
                        "deflate-raw": ["Tidak ada", "Tidak ada", "Di dalam file ZIP, permintaan SAML"],
                        brotli: ["Tidak ada", "Tidak ada", "br di HTTP, font WOFF 2.0"],
                    },
                },
                uses: "Dokumen yang dikirim server web (Content-Encoding di HTTP), file .gz dan .zip, serta nilai seperti SAML yang dikompresi, lalu melewati Base64 dan pengodean URL agar dapat dibawa dalam URL.",
                pitfalls: [
                    "Data pendek membesar saat dikompresi — seperti pada baris pertama gambar di atas.",
                    "Nama “deflate” punya dua arti. deflate di HTTP dan CompressionStream adalah bentuk dengan header zlib, sedangkan raw deflate tidak punya header. Keduanya tidak dapat saling membaca.",
                    "Byte terkompresi bukan teks. Jika disalin sebagai teks, byte-nya rusak, jadi byte itu harus melewati pengodean seperti Base64.",
                    "Brotli berbeda dari browser ke browser. Jika browser ini tidak mendukungnya, alat ini menampilkan “Browser ini tidak mendukungnya”.",
                ],
                notes: {
                    gzip: "RFC 1952. Hasilnya diawali 1f 8b.",
                    deflate: "Bentuk zlib dari RFC 1950 — sama dengan deflate di CompressionStream.",
                    "deflate-raw": "Hanya data DEFLATE dari RFC 1951 — tanpa header, tanpa trailer.",
                    brotli: "RFC 7932. Hanya berfungsi jika browser mendukungnya.",
                },
            },
        },
    },
};
