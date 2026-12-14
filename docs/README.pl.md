<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="Ikona aplikacji"></p>

<h1 align="center">Koder/dekoder dla stron internetowych</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white">
  <img alt="Svelte 5" src="https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/pl/services/encoder-decoder/">Strona internetowa</a> · <a href="https://hobbyworker.me/pl/projects/encoder-decoder/">Blog</a> · <a href="mailto:support@hobbyworker.me">Kontakt</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <b>Polski</b> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

Komponent webowy, który koduje tekst lub plik wieloma kodowaniami naraz — na początek są to Base64, Base64URL, zapis
szesnastkowy, kodowanie URL, encje HTML i ciąg JavaScript, a po włączeniu dowolne z 61 — i dekoduje w drugą stronę:
wklej zakodowaną wartość, a narzędzie rozpozna, jakie to kodowanie, i pokaże oryginał. Wartość zakodowana wielokrotnie
jest dekodowana warstwa po warstwie, a każda warstwa to krok, do którego można wrócić. Wszystko odbywa się w
przeglądarce: tekst, plik i wyniki nigdy nie są nigdzie wysyłane.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="Koder/dekoder na karcie Koduj z wpisanym zdaniem i jego wynikami — Base64, Base64URL, zapis szesnastkowy, kodowanie URL, encje HTML i ciąg JavaScript — z których każdy ma przyciski opcji, kopiowania, pobierania i ponownego kodowania">
  </picture>
</p>

| Grupa                     | Kodowania                                                                                                                                                                                                                                                                     |
| ------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Base64 i pokrewne         | Base64 · Base64URL · Base32 · Base32hex · Crockford Base32 · z-base-32 · Base45 · Base58 · Base58Check · Base36 · Base62 · Ascii85 · Z85 · Base85 (RFC 1924) · basE91 · Bech32 · Bech32m · uuencode · xxencode · Własny alfabet                                               |
| Bajty jako liczby         | Zapis szesnastkowy · Zrzut szesnastkowy · Zapis binarny · Zapis ósemkowy · Bajty dziesiętnie · Punkty kodowe Unicode · Punkty kodowe dziesiętnie                                                                                                                              |
| Adresy URL i sieć         | Kodowanie URL · Kodowanie URL (cały adres) · Kodowanie URL (każdy znak) · Kodowanie formularzy · Ciąg zapytania · Encje HTML · Escapowanie XML · Punycode · Umiędzynarodowiona nazwa domeny · Data URI · Uwierzytelnianie HTTP Basic · Parametr nagłówka HTTP · Parametr MIME |
| Escapowanie ciągów znaków | Ciąg JSON · Ciąg JavaScript · Ciąg Python · Bajty Python · Ciąg Java i C# · Java .properties · Ciąg C · Escapowanie CSS · Escapowanie %u · Wyrażenie regularne · Cytowanie w powłoce · Ciąg SQL · Pole CSV                                                                    |
| E-mail                    | Quoted-Printable · Zakodowane słowo MIME · UTF-7 · Zmodyfikowany UTF-7 (IMAP)                                                                                                                                                                                                 |
| Kompresja                 | gzip · zlib (deflate) · Raw deflate · Brotli                                                                                                                                                                                                                                  |

- **Dekoduj** — wklej wartość, a każde kodowanie spróbuje ją odczytać. Wyniki są ułożone od najlepszego, a pierwszy ma
  oznaczenie **Najbardziej prawdopodobne**, gdy wartość ma cechy charakterystyczne tego kodowania, a to, co z niej
  wychodzi, wygląda na sensowną treść; identyczne wyniki są pokazywane jako jeden, a wyniki mało prawdopodobne,
  kodowania, które nic nie zmieniły, oraz kodowania, które nie odczytały wartości — wraz z informacją, co poszło nie
  tak — są zwinięte.
- **Zdekoduj wszystkie warstwy** — wartość zakodowana kilka razy (na przykład tekst w kodowaniu URL wewnątrz Base64)
  jest dekodowana do końca od razu po wprowadzeniu, maksymalnie przez 8 warstw. Każda warstwa to krok; naciśnij krok,
  aby zobaczyć jego wynik, i przechodź w przód i w tył. Gdy przełącznik jest wyłączony, dekodowana jest jedna warstwa
  naraz.
- **Kroki** — każdy wynik można wziąć jako następne dane wejściowe, zarówno przy kodowaniu, jak i przy dekodowaniu,
  więc łańcuch taki jak gzip, potem Base64, potem kodowanie URL buduje się krok po kroku.
- **Pliki i bajty** — zamiast tekstu można upuścić, wkleić lub wybrać plik o rozmiarze do 10 MB. Wynik dekodowania nie
  zawsze jest tekstem: bajty są pokazywane z rozmiarem, pierwszymi bajtami zapisanymi szesnastkowo i rodzajem pliku,
  którym są, obraz — z podglądem, a pobiera się je z rozszerzeniem właściwym dla tego rodzaju.
- **Zestawy znaków** — kodowanie działające na bajtach najpierw zamienia tekst na bajty, w UTF-8 albo w dowolnym z 30
  zestawów znaków (UTF-16, UTF-32, EUC-KR, Shift_JIS, GBK, Big5, windows-1252 i inne), na życzenie ze znacznikiem
  kolejności bajtów i końcami wierszy Windows. Zdekodowane bajty są odczytywane jako tekst w tym samym zestawie
  znaków.
- **Opcje** — większość kodowań ma własne: dopełnienie i długość wiersza w Base64, alfabet w Base58, separator i
  wielkość liter w zapisie szesnastkowym, to, które znaki obejmuje escapowanie, i tak dalej.
- **Przewodnik** — trzecia karta objaśnia kodowania, po jednej stronie na każdą rodzinę: fakty o niej, rysunek
  wykonany z próbki przez samo narzędzie, sposób działania, zastosowania i to, w czym łatwo się pomylić.

<p align="center"><img src="../.github/decode.png" width="720" alt="Karta Dekoduj z włączoną funkcją Zdekoduj wszystkie warstwy i wklejoną wartością Base64: kroki Dane wejściowe, Base64 i Kodowanie URL oraz wynik ostatniego kroku — zdanie, od którego wszystko się zaczęło"></p>

<p align="center"><img src="../.github/guide.png" width="720" alt="Karta Przewodnik otwarta na Base64: po lewej lista stron, a po prawej tabela faktów — 64 znaki, 3 bajty na 4 znaki, RFC 4648 — nad rysunkiem, na którym bajty i bity próbki są przegrupowane w grupy 6-bitowe i ich znaki"></p>

Każde kodowanie jest napisane tutaj w TypeScripcie, bez bibliotek, na podstawie swojej specyfikacji, i jest testowane
na wartościach testowych z samej specyfikacji oraz przez zdekodowanie tego, co zakodowało. Tylko kompresje pochodzą z
przeglądarki (`CompressionStream`), a nazwy encji HTML to tabela z HTML Standard.

Narzędzie jest dostępne w 22 językach — angielskim, koreańskim, japońskim, chińskim (uproszczonym i tradycyjnym),
niemieckim, hiszpańskim (Hiszpania i Ameryka Łacińska), francuskim, włoskim, portugalskim (Portugalia i Brazylia),
niderlandzkim, szwedzkim, polskim, rosyjskim, tureckim, arabskim, hindi, tajskim, indonezyjskim i wietnamskim — i
używa języka strony, na której się znajduje. W pozostałych językach wyświetla się po angielsku. Kolory odpowiadają
jasnemu lub ciemnemu ustawieniu urządzenia albo ustawieniu samej strony, jeśli strona je przekaże.

Kod źródłowy w tym repozytorium jest objęty licencją MIT. Ikona na górze jest pokazana wyłącznie poglądowo: nie
obejmuje jej licencja MIT, lecz CC BY-SA 4.0 ([`licenses/CC-BY-SA-4.0.txt`](../licenses/CC-BY-SA-4.0.txt)), i nie ma
jej w kompilacjach zbudowanych z tego repozytorium.

## Wypróbuj

Koder/dekoder działa na [hobbyworker.me](https://hobbyworker.me/pl/services/encoder-decoder/), we wszystkich 22
językach.

## Wymagania

- Aktualna przeglądarka: Chrome lub Edge 117 albo nowsze, Safari 16.4 albo nowsze, Firefox 114 albo nowszy.
- Brotli wymaga przeglądarki, której `CompressionStream` go obsługuje — w chwili pisania tego tekstu są to Firefox 147
  i Safari 18.4, ale nie Chrome ani Edge. Pozostałe trzy kompresje działają w każdej z wymienionych wyżej
  przeglądarek.
- Narzędzie z niczym się nie łączy: poza wczytaniem własnych plików nie wysyła żadnych żądań. Content Security Policy
  musi zezwalać na te pliki (`script-src 'self'`), na workera (`worker-src 'self'` albo `script-src`, jeśli nie
  ustawiono `worker-src`), na style, które element umieszcza we własnym shadow root (`style-src 'unsafe-inline'`),
  oraz — dla podglądu zdekodowanego obrazu — na `img-src blob:`.

## Budowanie

```sh
npm install
npm run dev     # strona demonstracyjna na porcie 5188, z przełącznikami języka, motywu i szerokości
npm test        # testy jednostkowe (Vitest)
npm run build   # dist/encoder-decoder.js, jego chunki i THIRD_PARTY_LICENSES.txt
```

Budowanie i testy sprawdzono z Node.js 24.

`dist/encoder-decoder.js` to moduł ES, który zawiera Svelte i po wczytaniu rejestruje `<encoder-decoder>`. Obok niego
leżą jego chunki, wczytywane w razie potrzeby: worker wykonujący konwersję (`encoder-decoder-worker-….js`), przewodnik
po angielsku (`encoder-decoder-en-….js`) oraz — dla każdego innego języka — jego teksty i jego przewodnik (dwa pliki o
nazwie `encoder-decoder-ko-….js`). Trzymaj je w jednym folderze i dołączaj do nich plik `THIRD_PARTY_LICENSES.txt`.

## Sposób użycia

1. **Koduj**, pierwsza karta: wpisz lub wklej tekst, a zakodowane wartości pojawiają się w trakcie pisania, po jednym
   wierszu na każde włączone kodowanie. Możesz też upuścić plik na pole tekstowe, wkleić go albo nacisnąć
   **Wybierz plik**: pole tekstowe zamienia się w kafelek pliku, a **Usuń plik** je przywraca. Tekst dłuższy niż
   50 000 znaków jest zbyt długi, by go wyświetlić: pole tekstowe zamienia się w kafelek z jego rozmiarem,
   konwertowany jest mimo to cały tekst, a **Wyczyść tekst** przywraca puste pole.
2. **Wybierz kodowania** otwiera listę wszystkich 61 kodowań, w sześciu grupach wymienionych wyżej; przy każdym jest
   przycisk otwierający jego stronę w przewodniku, a **Przywróć domyślne** ponownie włącza sześć początkowych. Ostatni
   wiersz wyników, **Włącz inne kodowania**, otwiera tę samą listę. Włączone kodowania są zapamiętywane na urządzeniu.
3. Każdy wynik ma przyciski: **Opcje** z ustawieniami samego kodowania, przycisk kopiowania, przycisk pobierania oraz
   **Zakoduj ten wynik ponownie**, który bierze wynik jako dane wejściowe następnego kroku. **Kopiuj wszystko**
   kopiuje wszystkie widoczne wyniki, po jednym w wierszu (`Base64: …`). Wynik dłuższy niż 20 000 znaków pokazuje
   tylko swój początek; kopiowanie i pobieranie dają całość.
4. **Zestaw znaków** określa, jak tekst jest zamieniany na bajty przed kodowaniem działającym na bajtach — początkowo
   jest to UTF-8. **Znacznik kolejności bajtów (BOM)** zapisuje przed tekstem znacznik zestawu znaków, a
   **Końce wierszy Windows (CRLF)** koduje końce wierszy jako CR LF. Znak, którego zestaw znaków nie może zapisać,
   jest wskazywany w wyniku, a nie zastępowany innym.
5. Gdy tekst na karcie Koduj wygląda na już zakodowany, pojawia się wiersz z informacją, na jakie kodowanie wygląda,
   oraz z przyciskiem **Zdekoduj**.
6. **Dekoduj**, druga karta: wklej zakodowaną wartość albo upuść plik. Wyniki pojawiają się od najlepszego, a pierwszy
   ma oznaczenie **Najbardziej prawdopodobne**; **Mało prawdopodobne wyniki**, **Kodowania, które nic nie zmieniły**
   oraz **Kodowania, które nie odczytały tej wartości** otwierają resztę, przy czym ostatnia lista podaje, co poszło
   nie tak — znak, którego kodowanie nie używa, i jego pozycję, sumę kontrolną, która się nie zgadza, nieprawidłowe
   dopełnienie. **Zestaw znaków** określa, jak zdekodowane bajty są odczytywane jako tekst.
7. **Zdekoduj wszystkie warstwy** dekoduje najbardziej prawdopodobny wynik raz za razem, aż żaden wynik nie będzie
   najbardziej prawdopodobny. Wykonane kroki są pokazane w rzędzie — **Dane wejściowe**, a potem każde kodowanie — a
   naciśnięcie kroku pokazuje jego wynik. Gdy przełącznik jest wyłączony, **Zdekoduj ten wynik ponownie** przy wyniku
   dekoduje jeszcze jedną warstwę. Przycisk obok przełącznika wyjaśnia, co ten przełącznik robi.
8. Wynik, który nie jest tekstem, ma oznaczenie **To nie jest tekst** oraz podany rozmiar, pierwsze bajty zapisane
   szesnastkowo i — gdy bajty są plikiem znanego rodzaju — ten rodzaj; obraz ma podgląd. Przycisk pobierania zapisuje
   bajty z rozszerzeniem właściwym dla tego rodzaju.
9. **Przewodnik**, trzecia karta, zawiera listę rodzin kodowań i objaśnienie rodziny wybranej z listy; na początku
   jest strona **Czym jest kodowanie**. Nazwa wyniku na pozostałych kartach otwiera jego stronę, a
   **Pokaż na karcie Koduj** na stronie włącza to kodowanie.

## Użycie na stronie

```html
<script type="module" src="encoder-decoder.js"></script>
<encoder-decoder></encoder-decoder>
```

Element nie ma własnych atrybutów.

- Język to `lang` elementu albo najbliższego przodka — zwykle `<html lang>` — i zmienia się razem z nim. Języka
  przeglądarki używa się tylko wtedy, gdy żaden element go nie deklaruje. Języki to `en` `ko` `ja` `zh-hans` `zh-hant`
  `id` `es` (Hiszpania) `es-419` (Ameryka Łacińska) `fr` `pt` (Portugalia) `pt-br` (Brazylia) `vi` `de` `it` `pl` `ru`
  `th` `ar` `nl` `sv` `tr` `hi`; znaczniki takie jak `zh-TW` czy `pt-BR` są odwzorowywane na odpowiedni język. W
  języku arabskim narzędzie ma układ od prawej do lewej, a bajty, cyfry i kod pozostają zapisane od lewej do prawej.
- Tryb jasny lub ciemny wynika z właściwości CSS `color-scheme`, domyślnie z ustawienia urządzenia. Aby element
  podążał za trybem ciemnym strony, nadaj mu własną wartość: `encoder-decoder { color-scheme: inherit; }` przejmuje
  ustawienie strony, albo `encoder-decoder { color-scheme: dark; }` na czas, gdy strona jest ciemna. Przeglądarki bez
  `light-dark()` (Chrome i Edge przed wersją 123, Firefox przed 120, Safari przed 17.5) pokazują jasne kolory.
- Element wypełnia szerokość, którą daje mu kontener, i zmienia swój układ, gdy jest ona mała.
- W `localStorage` przechowywany jest jeden wpis, `encoder-decoder:preferences`: włączone kodowania, ich opcje, zestaw
  znaków, znacznik kolejności bajtów, koniec wiersza, to, czy ostatnio używana była karta Koduj, czy Dekoduj, oraz
  ustawienie Zdekoduj wszystkie warstwy. Tekst, nazwa pliku i wyniki nigdy nie są przechowywane.
- Adres strony wskazuje, która karta jest otwarta: `?tab=encode`, `?tab=decode` albo `?tab=encodings` — przewodnik, a
  `&encoding=base64` — strona jednego kodowania, więc można podać link do strony przewodnika. Gdy nie ma `tab`,
  otwiera się ostatnio używana karta. Element zapisuje te dwa parametry za pomocą `history.replaceState`, a wszystkie
  pozostałe zostawia bez zmian. To, co zostało wpisane lub wklejone, nigdy nie trafia do adresu.
- To, co robi użytkownik, wychodzi na zewnątrz jako zdarzenie `encoder-decoder`, które bąbelkuje i jest composed. Jego
  `detail` zawiera rodzaje i liczby, nigdy tekst, nazwę pliku, wynik ani wartość wpisaną w opcji:

  | `detail.type` | Wysyłane                                                                                                                                                   | Pozostałe pola                                                                                                                                                                                                                         |
  | ------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | `convert`     | gdy pokazywane są wyniki — dla tekstu, gdy nie zmienia się przez 1,5 sekundy, dla pliku od razu; nigdy dwa razy z rzędu dla tych samych danych wejściowych | `direction` (`encode` `decode`), `method` (`text` `file`), `count` — liczba pokazanych wyników, `steps` — liczba kroków wykonanych wcześniej, `top` — przy dekodowaniu identyfikator najbardziej prawdopodobnego kodowania albo `none` |
  | `copy`        | gdy kopiowany jest wynik                                                                                                                                   | `direction`, `encoding` (identyfikator, na przykład `base64`, albo `all`, albo `step` dla wyniku kroku)                                                                                                                                |
  | `download`    | gdy wynik jest zapisywany jako plik                                                                                                                        | `direction`, `encoding`                                                                                                                                                                                                                |
  | `continue`    | gdy wynik jest brany jako dane wejściowe następnego kroku                                                                                                  | `direction`, `encoding`, `steps` — liczba kroków po tej operacji                                                                                                                                                                       |
  | `direction`   | gdy wybierana jest karta Koduj lub Dekoduj                                                                                                                 | `direction`                                                                                                                                                                                                                            |
  | `hint`        | gdy tekst na karcie Koduj, który wyglądał na zakodowany, zostaje zamiast tego zdekodowany                                                                  | `encoding`                                                                                                                                                                                                                             |
  | `encoding`    | gdy kodowanie jest włączane lub wyłączane                                                                                                                  | `encoding`, `action` (`on` `off`), `count` — liczba kodowań włączonych potem                                                                                                                                                           |
  | `option`      | gdy zmieniana jest opcja kodowania                                                                                                                         | `encoding`, `option`, `value` — dokonany wybór, `true` lub `false` dla przełącznika oraz `text` dla opcji, którą się wpisuje                                                                                                           |
  | `explain`     | gdy otwierana jest strona przewodnika                                                                                                                      | `encoding` (identyfikator albo `none` dla strony o kodowaniu w ogóle), `placement` (`tab` `list` `row` `picker`)                                                                                                                       |
  | `setting`     | gdy zmieniane jest ustawienie                                                                                                                              | `setting` (`charset` `bom` `line_ending` `unwrap`), `value` — identyfikator zestawu znaków, `true` lub `false` albo `lf` lub `crlf`                                                                                                    |

  `EVENT`, `TAG` i typ `CoderEvent` są eksportowane.

Własny build może dodać do narzędzia dwie części. `buttonRowItem()` zwraca komponent Svelte rysowany na końcu wiersza
pod polem tekstowym, a `footer()` — rysowany na samym dole; każdy otrzymuje aktualnie wyświetlany język
(`{ language }`) i znajduje się wewnątrz shadow root narzędzia, w jego kolorach:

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

`src/app/index.ts` niczego nie rejestruje, więc podklasa może przyjąć nazwę `encoder-decoder`. Kod źródłowy korzysta z
aliasów ścieżek ustawionych w `vite.config.ts` (`$domain`, `$data`, `$presentation`, `$ui`); build, który go
kompiluje, potrzebuje takich samych.

## Struktura

```
src/
├── domain/         kodowania i ich opcje, sposób kodowania i dekodowania każdego z nich (codecs/), zestawy znaków, rozpoznawanie kodowania wklejonej wartości, określanie rodzaju pliku (bez operacji wejścia-wyjścia)
├── data/           Web Worker wykonujący konwersję, kompresja i dekodery tekstu przeglądarki, pliki, localStorage, schowek, adres i język strony
├── presentation/   to, co rysuje interfejs: wyniki i ich stany, kroki, karty, strony i rysunki przewodnika, zdarzenia, język
├── ui/             interfejs (Svelte), jego teksty w 22 językach (words/), przewodnik w 22 językach (explain/), rysunki
└── app/            element <encoder-decoder> — index.ts to publiczne API i niczego nie rejestruje, main.ts to punkt wejścia bundla
tests/              Vitest — wartości testowe ze specyfikacji dla każdego kodowania, kodowanie i dekodowanie z powrotem, zestawy znaków, rozpoznawanie kodowania, teksty i przewodnik
scripts/            sprawdzenie, czy każdy import wskazuje do wewnątrz: ui → presentation → domain ← data
licenses/           nota dotycząca nazw encji z HTML Standard oraz licencja ikony na górze (CC BY-SA 4.0)
docs/               te pliki README
index.html          strona demonstracyjna
```

Tylko `ui` i `app` importują Svelte; pilnuje tego `npm run check`. Teksty i przewodnik w każdym języku mają te same
klucze i symbole zastępcze co angielskie, a każdy przetłumaczony przewodnik zachowuje liczby, kod i wyniki z
angielskiego; tego też pilnują kontrola typów i testy.

## Ograniczenia

- To są kodowania, a nie szyfrowanie: każdy może je zdekodować. Funkcji skrótu, podpisów i szyfrów tutaj nie ma,
  podobnie jak JSON Web Tokens — części tokenu można zdekodować jako Base64URL, ale nic nie jest weryfikowane.
- Pliku większego niż 10 MB nie można otworzyć, a odczytywany jest jeden plik naraz.
- Rozpoznawanie kodowania wklejonej wartości jest kwestią oceny: wiele wartości da się odczytać w kilku kodowaniach
  (`deadbeef` to zarówno zapis szesnastkowy, jak i Base64), dlatego wyniki są uszeregowane i pokazywane razem, a żaden
  nie jest podawany jako pewny.
- Funkcja Zdekoduj wszystkie warstwy podąża tylko za wynikiem, który jest najbardziej prawdopodobny, i zatrzymuje się
  po 8 warstwach.
- Tekst, który został zdekodowany w niewłaściwym zestawie znaków i tak zapisany, nie jest naprawiany; zestaw znaków
  trzeba wybrać samodzielnie.
- Brotli zależy od przeglądarki, jak opisano wyżej. Zstandard i inne kompresje nie są dostępne.
- Starsze zestawy znaków to te z WHATWG Encoding Standard; znak, którego dany zestaw nie może zapisać, powoduje błąd,
  a nie jest zastępowany innym.

## Licencja

MIT — zobacz [LICENSE](../LICENSE). Licencje Svelte i nazw encji z HTML Standard (CC BY 4.0) znajdują się w pliku
`THIRD_PARTY_LICENSES.txt`, tworzonym podczas budowania; nota dotycząca tych nazw jest też w
[`licenses/whatwg-html.txt`](../licenses/whatwg-html.txt).
Ikona na górze: CC BY-SA 4.0 — zobacz [licenses/CC-BY-SA-4.0.txt](../licenses/CC-BY-SA-4.0.txt).
