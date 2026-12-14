import type { Explanation } from "./table";

export const pl: Explanation = {
    labels: {
        list: "Strony przewodnika",
        facts: "W skrócie",
        diagram: "Na rysunku",
        how: "Jak to działa",
        compare: "Porównanie",
        encoding: "Kodowanie",
        uses: "Gdzie się używa",
        pitfalls: "Łatwo się pomylić",
        members: "Kodowania z tej rodziny",
        examples:
            "Przykład pod każdym kodowaniem to powyższa próbka zakodowana z ustawieniami domyślnymi. Kodowania działające na bajtach najpierw zamieniają tekst na bajty UTF-8. Zarówno rysunek, jak i przykłady są obliczane bezpośrednio na tej stronie.",
        bytes: "{size} B — pokazane szesnastkowo",
        useIt: "Pokaż na karcie Koduj",
        kinds: {
            bytes: "Działa na bajtach",
            text: "Działa na znakach",
            compression: "Kompresja",
        },
        drawing: {
            sample: "Próbka",
            bytes: "Bajty",
            bits: "Bity",
            groups: "Grupy {width}-bitowe",
            value: "Wartość",
            letter: "Znak",
            block: "Blok {index} z {total}",
            skipped: "Pominięte bloki pośrodku, przetwarzane tak samo: {count}",
            filled: "Bity uzupełnione wartością 0",
            padding: "Znak dopełnienia",
            parts: {
                hrp: "Część czytelna dla człowieka",
                separator: "Separator",
                data: "Dane",
                checksum: "Suma kontrolna",
                header: "Wiersz begin",
                length: "Znak długości",
                end: "Wiersze końcowe",
            },
            whole: "Wszystkie bajty: {count}",
            first: "Pierwsze 4 bajty",
            number: "Jako jedna liczba (dziesiętnie)",
            digits: "Cyfry o podstawie {base} i ich znaki",
            char: "Znak",
            codepoint: "Punkt kodowy",
            utf8: "Bajty UTF-8",
            unchanged: "Znaki, których żadne kodowanie nie zmieniło",
            failed: "Nie da się zapisać",
            basic: "Znaki ASCII",
            others: "Pozostałe znaki",
            delimiter: "Ogranicznik",
            tail: "Pozycje i wartości pozostałych znaków",
            prefix: "Prefiks IDNA",
            input: "Przed kompresją",
            once: "Próbka raz — {size} B",
            repeated: "Próbka ×{count} — {size} B",
            size: "{size} B",
            unsupported: "Ta przeglądarka tego nie obsługuje",
        },
    },
    overview: {
        title: "Czym jest kodowanie",
        intro: [
            "Kodowanie zapisuje dane w innej postaci według ustalonych reguł. Reguły są jawne, więc każdy może je odwrócić (zdekodować). Kodowanie niczego nie ukrywa ani nie chroni — hasło lub token zamienione na Base64 nie są chronione.",
            "Kodowanie jest potrzebne, bo każde miejsce, przez które przechodzą dane, dopuszcza tylko określone znaki. W adresie URL nie można umieścić bez zmian spacji ani koreańskich znaków, HTML odczytuje < jako początek znacznika, a stara poczta e-mail przenosi tylko znaki 7-bitowe. Kodowanie opakowuje dane tak, by mogły przejść przez takie miejsca, a strona odbierająca dekoduje je i odzyskuje oryginalne dane.",
        ],
        kindsTitle: "Trzy rodzaje",
        kinds: {
            bytes: "Base64, zapis szesnastkowy, kodowanie URL i Quoted-Printable działają na bajtach. Wpisany tekst jest najpierw zamieniany na bajty według zestawu znaków, a potem te bajty są kodowane. Dlatego inny zestaw znaków daje inny wynik — koreański znak „안” to w UTF-8 trzy bajty, EC 95 88, a w EUC-KR dwa, BE C8. Wynik dekodowania to także bajty i nie musi to być tekst (obraz, skompresowane dane).",
            text: "Encje HTML, sekwencje ucieczki w ciągach znaków języków programowania, Punycode i punkty kodowe działają na znakach. Zapisują znaki w innej postaci bez przechodzenia przez bajty, więc zestaw znaków nie ma znaczenia — „안” (U+C548) można zapisać w HTML jako &#xC548; lub &#50504;, a w ciągu JSON jako \\uC548.",
            compression:
                "gzip, deflate i Brotli zmniejszają bajty do mniejszej liczby bajtów. Wynik to bajty, a nie tekst, więc aby przesłać go tam, gdzie przechodzi tylko tekst, potrzebne jest jeszcze jedno kodowanie, np. Base64.",
        },
        adviceTitle: "Czego użyć",
        advice: {
            url: {
                title: "Tekst w jednej części adresu URL",
                text: "Tekst umieszczany w adresie URL, np. wyszukiwana fraza lub wartość parametru, wymaga kodowania URL. Spacje, koreańskie znaki i znaki, które mają w URL znaczenie, takie jak & = ? /, stają się %XX.",
            },
            binary: {
                title: "Dane binarne tam, gdzie przechodzi tylko tekst",
                text: "Aby umieścić dane binarne, np. obraz lub klucz, w JSON, XML, e-mailu lub pliku ustawień, zwykle wybiera się Base64. Rozmiar rośnie mniej więcej do 4/3.",
            },
            address: {
                title: "Dane binarne w adresie URL lub nazwie pliku",
                text: "Base64URL, który zamiast + i / używa - i _, można bez zmian umieszczać w adresach URL i nazwach plików. Tej postaci używa JWT.",
            },
            html: {
                title: "Wyświetlanie tekstu w HTML bez zmian",
                text: 'Znaki takie jak < > & " zamienione na encje HTML wyświetlają się jako one same, zamiast być odczytywane jako znaczniki.',
            },
            code: {
                title: "Tekst w ciągu znaków w kodzie lub JSON",
                text: "Cudzysłowy, ukośniki odwrotne i końce wierszy zapisuje się jako sekwencje ucieczki danego języka. Reguły różnią się nieco między językami, więc wybierz ten, w którym piszesz.",
            },
            people: {
                title: "Odczytywanie i porównywanie bajtów",
                text: "Zapis szesnastkowy przedstawia każdy bajt jako dwa znaki, łatwe do odczytania i porównania. Zrzut szesnastkowy pokazuje obok także przesunięcia i znaki.",
            },
            size: {
                title: "Zmniejszanie danych",
                text: "Kompresja działa najlepiej na długich danych z wieloma powtórzeniami. Krótki tekst może nawet urosnąć z powodu nagłówka. Wynik to bajty, więc aby wysłać go jako tekst, przepuszcza się go przez Base64.",
            },
        },
        notTitle: "Co nie jest kodowaniem",
        not: [
            "Skrót (hash, np. SHA-256) tworzy odcisk danych. Z odcisku nie da się wrócić do danych, więc nie ma dekodowania.",
            "Szyfrowanie zmienia dane tak, że odwrócić je może tylko ktoś, kto ma klucz. Kodowanie może odwrócić każdy, bez klucza.",
        ],
    },
    families: {
        base64: {
            title: "Base64",
            text: {
                summary: [
                    "Base64 zapisuje bajty za pomocą 64 znaków: A–Z, a–z, 0–9, + i /. Pozwala przesłać dowolne bajty tam, gdzie przechodzi tylko tekst — w e-mailu, JSON, adresach URL — i jest najpowszechniej używanym kodowaniem bajtów. Jego standardem jest RFC 4648.",
                    "64 to 2⁶, więc każdy znak niesie dokładnie 6 bitów. Trzy bajty (24 bity) stają się czterema znakami, więc rozmiar rośnie mniej więcej do 4/3.",
                ],
                facts: [
                    { label: "Znaki", value: "64 znaki A–Z · a–z · 0–9 · + · /, dopełnienie =" },
                    { label: "Bloki", value: "3 bajty (24 bity) → 4 znaki" },
                    { label: "Rozmiar", value: "n bajtów → 4 × ⌈n ÷ 3⌉ znaków, około 1,33×" },
                    { label: "Standard", value: "RFC 4648 (2006)" },
                ],
                diagram:
                    "Pierwszy i ostatni 3-bajtowy blok bajtów UTF-8 próbki. 24 bity dzieli się na cztery grupy po 6, a każda wartość (0–63) wybiera znak. Gdy w ostatnim bloku brakuje do 3 bajtów, dopisuje się bity 0 (zakreskowane), by utworzyć znaki, a = dopełnia wynik do czterech.",
                how: [
                    {
                        title: "Bierz po 3 bajty",
                        text: "Grupuj bajty po trzy (24 bity) od początku.",
                    },
                    {
                        title: "Podziel na grupy po 6 bitów",
                        text: "Podziel 24 bity na cztery grupy po 6. Sześć bitów to liczba 0–63.",
                    },
                    {
                        title: "Zamień na znaki",
                        text: "0–25 to A–Z, 26–51 to a–z, 52–61 to 0–9, 62 to +, a 63 to /. Przykład: foo to 66 6F 6F → 011001 100110 111101 101111 → 25 · 38 · 61 · 47 → Zm9v.",
                    },
                    {
                        title: "Dopełnij koniec",
                        text: "Jeśli ostatni blok ma 1 bajt, po dwóch znakach następuje ==; jeśli 2 bajty, po trzech znakach następuje =, co daje cztery znaki. f to Zg==, fo to Zm8=.",
                    },
                    {
                        title: "Łam wiersze",
                        text: "E-mail (MIME) ogranicza wiersze do 76 znaków (RFC 2045), a pliki certyfikatów i kluczy (PEM) łamie się co 64 znaki (RFC 7468). Wybiera się to ustawieniem „Długość wiersza”. Dekodowanie pomija końce wierszy i spacje.",
                    },
                ],
                compare: {
                    columns: ["Znaki 62 · 63", "Dopełnienie =", "Na początku"],
                    rows: {
                        base64: ["+ /", "Dodawane", "Brak"],
                        base64url: ["- _", "Domyślnie pomijane", "Brak"],
                        "data-uri": ["+ /", "Dodawane", "data:…;base64,"],
                        "basic-auth": ["+ /", "Dodawane", "Basic"],
                    },
                },
                uses: "Załączniki e-mail (MIME), certyfikaty i klucze (PEM), obrazy osadzane bezpośrednio w HTML lub CSS (adresy data: URI), uwierzytelnianie HTTP Basic, JWT (Base64URL) oraz dane binarne w JSON lub plikach ustawień.",
                pitfalls: [
                    "Base64 to nie szyfrowanie. Nazwa użytkownika i hasło w uwierzytelnianiu Basic są tylko zapisane w Base64, więc każdy może je odczytać — wysyłaj je wyłącznie przez HTTPS.",
                    "Base64 i Base64URL różnią się tylko znakami 62 i 63 (+ / oraz - _). Jedna postać podana do dekodera drugiej zawodzi na tym znaku.",
                    "= na końcu to dopełnienie, dzięki któremu długość się zgadza. Base64URL często je pomija (JWT też). To narzędzie odczytuje dane z = i bez niego.",
                    "Tekst zamieniony na Base64 zależy od zestawu znaków. „안녕” (po koreańsku „cześć”) to 7JWI64WV w UTF-8 i vsiz5w== w EUC-KR. Jeśli zdekodowany tekst wygląda na zniekształcony, spróbuj innego zestawu znaków.",
                    "Funkcja przeglądarki btoa() zgłasza błąd dla znaków spoza Latin-1 (np. koreańskich). Tekst trzeba najpierw zamienić na bajty UTF-8.",
                ],
                notes: {
                    base64: "Standardowy alfabet z RFC 4648 §4. Dodaje dopełnienie = i pozwala wybrać długość wiersza (MIME 76 znaków, PEM 64).",
                    base64url:
                        "RFC 4648 §5. Zamiast + / używa - _, więc można go bez zmian umieszczać w adresach URL i nazwach plików. Dopełnienie jest domyślnie pomijane.",
                    "data-uri":
                        "RFC 2397. Umieszcza cały plik w jednym adresie URL, w postaci data:…;base64,…. Można go wstawić bezpośrednio do <img src> w HTML lub do CSS.",
                    "basic-auth":
                        "RFC 7617. Nagłówek uwierzytelniania HTTP, który zapisuje user:password w Base64. Zamienia wpisany tekst bez zmian na Base64 i dodaje Basic na początku.",
                },
            },
        },
        base32: {
            title: "Base32",
            text: {
                summary: [
                    "Base32 zapisuje bajty za pomocą 32 znaków. Standardowe to tylko wielkie litery A–Z i cyfry 2–7, więc przetrwa w miejscach, które nie rozróżniają wielkości liter, i łatwiej go przeczytać na głos lub przepisać niż Base64. W zamian każdy znak niesie tylko 5 bitów, więc wynik jest około 1,6 raza dłuższy od oryginału.",
                    "RFC 4648 definiuje alfabet standardowy (§6) i Base32hex (§7), który zaczyna się od 0–9, aby posortowane wyniki zachowywały kolejność oryginalnych bajtów. Crockford Base32 i z-base-32, które pomijają łatwe do pomylenia znaki, to warianty opracowane osobno z myślą o ludziach.",
                ],
                facts: [
                    { label: "Znaki", value: "32 znaki A–Z · 2–7, dopełnienie =" },
                    { label: "Bloki", value: "5 bajtów (40 bitów) → 8 znaków" },
                    { label: "Rozmiar", value: "n bajtów → 8 × ⌈n ÷ 5⌉ znaków, około 1,6×" },
                    { label: "Wielkość liter", value: "Ignorowana przy odczycie" },
                    { label: "Standard", value: "RFC 4648 §6 · §7 (2006)" },
                ],
                diagram:
                    "Pierwszy i ostatni 5-bajtowy blok bajtów próbki. 40 bitów dzieli się na osiem grup po 5, a każda wartość (0–31) wybiera znak. Gdy ostatni blok jest krótszy, dopisuje się bity 0, by utworzyć znaki, a = dopełnia wynik do ośmiu.",
                how: [
                    {
                        title: "Bierz po 5 bajtów",
                        text: "40 to najmniejsza liczba podzielna zarówno przez 8, jak i przez 5, więc 5 bajtów daje dokładnie osiem znaków.",
                    },
                    {
                        title: "Podziel na grupy po 5 bitów",
                        text: "Podziel 40 bitów na osiem grup po 5. Pięć bitów to liczba 0–31.",
                    },
                    {
                        title: "Zamień na znaki",
                        text: "Standard zapisuje 0–25 jako A–Z, a 26–31 jako 2–7. Base32hex zapisuje 0–9 jako 0–9, a 10–31 jako A–V.",
                    },
                    {
                        title: "Dopełnij koniec",
                        text: "Jeśli ostatni blok ma 1, 2, 3 lub 4 bajty, po 2, 4, 5 lub 7 znakach następuje odpowiednio 6, 4, 3 lub 1 znak =, co daje osiem. f to MY======.",
                    },
                    {
                        title: "Przy odczycie",
                        text: "Wielkie i małe litery są traktowane tak samo, a spacje i końce wierszy są pomijane. Odczyt działa także bez =.",
                    },
                ],
                compare: {
                    columns: ["Znaki", "Dopełnienie", "Różnica"],
                    rows: {
                        base32: ["A–Z 2–7", "=", "Standard"],
                        base32hex: ["0–9 A–V", "=", "Posortowane wyniki zachowują kolejność oryginalnych bajtów"],
                        "base32-crockford": [
                            "0–9 i A–Z bez I L O U",
                            "Brak",
                            "Odczytuje O jako 0, a I i L jako 1, pomija -",
                        ],
                        zbase32: [
                            "Małe litery i cyfry bez 0 l v 2",
                            "Brak",
                            "Ułożony tak, by łatwe do odczytania znaki trafiały tam, gdzie występują najczęściej",
                        ],
                    },
                },
                uses: "Tajne klucze wpisywane do aplikacji uwierzytelniania dwuskładnikowego (OTP) — sekret w URI otpauth:// to Base32. Rekordy NSEC3 w DNSSEC (Base32hex), nazwy plików tam, gdzie wielkość liter jest ignorowana, kody, które ludzie czytają na głos lub przepisują.",
                pitfalls: [
                    "Base32 i Base32hex mają różne alfabety i nie odczytają siebie nawzajem. Te same bajty dają 5SKY… i TIAO… (zob. przykłady poniżej).",
                    "Tajne klucze OTP zapisuje się bez = (format URI kluczy Google Authenticator każe je pomijać). Wiele aplikacji pokazuje je w grupach po cztery — to narzędzie pomija spacje i odczytuje je bez =.",
                    "To narzędzie ani nie dodaje, ani nie odczytuje znaków kontrolnych Crockford Base32 (* ~ $ = U).",
                    "z-base-32 używa tylko małych liter. Zapisanego wielkimi literami nie da się odczytać.",
                ],
                notes: {
                    base32: "Standardowy alfabet z RFC 4648 §6. Dodaje dopełnienie =, które można pominąć opcją „Dopełnienie (=)”.",
                    base32hex:
                        "RFC 4648 §7. Używa 0–9 i A–V, więc posortowane wyniki zachowują kolejność oryginalnych bajtów.",
                    "base32-crockford":
                        "Alfabet Douglasa Crockforda. Pomija I L O U; odczytuje O jako 0, a I i L jako 1, i pomija łączniki (-). Bez dopełnienia.",
                    zbase32:
                        "Alfabet, który Zooko O'Whielacronx ułożył z myślą o łatwym odczycie przez ludzi (2002). Pomija 0 l v 2 i używa małych liter. Bez dopełnienia.",
                },
            },
        },
        radix: {
            title: "Base58 · Base62 · Base36",
            text: {
                summary: [
                    "Ta rodzina odczytuje wszystkie bajty jako jedną dużą liczbę i zapisuje ją w systemie o podstawie 58, 62 lub 36. W odróżnieniu od Base64 i Base32, które dzielą dane po 3 lub 5 bajtów, nie ma bloków, a więc i dopełnienia, a wynik składa się wyłącznie z cyfr i liter — podwójne kliknięcie zaznacza go w całości i można go bez zmian umieścić w adresach URL i nazwach plików.",
                    "Base58 służy w Bitcoinie do zapisu adresów; pomija + / i łatwe do pomylenia znaki — 0 (zero), O (wielkie o), I (wielkie i), l (małe L). Base58Check dodaje na końcu 4-bajtową wartość kontrolną, która wychwytuje błędy przy przepisywaniu. Base62 i Base36 nie mają standardu, więc kolejność ich znaków może się różnić między programami.",
                ],
                facts: [
                    { label: "Jednostka", value: "Całe dane wejściowe to jedna liczba" },
                    { label: "Rozmiar", value: "Base58 około 1,37× · Base62 około 1,34× · Base36 około 1,55×" },
                    {
                        label: "Początkowe bajty zerowe",
                        value: "Każdy daje jeden pierwszy znak alfabetu (1 w Base58, 0 w Base62 i Base36)",
                    },
                    {
                        label: "Wartość kontrolna",
                        value: "Tylko Base58Check — pierwsze 4 bajty dwukrotnie zastosowanego SHA-256",
                    },
                    { label: "Standard", value: "Implementacja Bitcoina dla Base58, brak dla Base62 i Base36" },
                ],
                diagram:
                    "Base58 próbki: wszystkie jej bajty odczytane jako jedna liczba, dzielona raz za razem przez 58, a reszty zapisane jako cyfry o podstawie 58. Wartość każdej cyfry (0–57) to pozycja w alfabecie 123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz, a znak na tej pozycji jest wynikiem — wartość 0 to 1, wartość 57 to z.",
                how: [
                    {
                        title: "Odczytaj jako jedną liczbę",
                        text: "Potraktuj bajty jako cyfry o podstawie 256 i połącz je w jedną liczbę. n bajtów daje liczbę 8n-bitową.",
                    },
                    {
                        title: "Zmień podstawę",
                        text: "Dzieląc tę liczbę raz za razem przez 58 (lub 62, 36) i zbierając reszty, otrzymuje się jej cyfry w tej podstawie. Ponieważ całe dane są dzielone wielokrotnie, czas rośnie z kwadratem długości — to narzędzie przyjmuje do 8192 bajtów.",
                    },
                    {
                        title: "Zamień na znaki",
                        text: "Każdą cyfrę zapisuje się jako znak na tej pozycji alfabetu. Alfabet Base58 Bitcoina to 1–9, potem wielkie litery bez I i O, potem małe litery bez l.",
                    },
                    {
                        title: "Zachowaj początkowe bajty zerowe",
                        text: "Po zamianie na liczbę początkowe bajty zerowe znikają (tak jak 007 i 7 to ta sama liczba). Dlatego każdy początkowy bajt zerowy dostaje własny pierwszy znak alfabetu — 00 00 61 62 63 to w Base58 11ZiCa.",
                    },
                    {
                        title: "Dodaj wartość kontrolną (Base58Check)",
                        text: "Dopisz do bajtów pierwsze 4 bajty dwukrotnie zastosowanego SHA-256, a potem zapisz całość w Base58. Przy odczycie wartość jest obliczana ponownie, a jeśli się nie zgadza, zgłaszany jest błąd sumy kontrolnej.",
                    },
                ],
                compare: {
                    columns: ["Podstawa", "Alfabet", "Standard"],
                    rows: {
                        base58: [
                            "58",
                            "1–9 A–Z a–z bez 0 O I l (w „Alfabet” także kolejność Flickr i Ripple)",
                            "Bitcoin",
                        ],
                        base58check: ["58", "Jak Base58, z 4-bajtową wartością kontrolną na końcu", "Bitcoin"],
                        base36: ["36", "0–9 a–z (zapisywany także wielkimi literami)", "Brak"],
                        base62: ["62", "0–9 A–Z a–z", "Brak"],
                        "base-custom": ["Liczba podanych znaków", "Własny — domyślnie A–Z", "Brak"],
                    },
                },
                uses: "Starsze adresy Bitcoina to Base58 z wartością kontrolną z dwukrotnie zastosowanego SHA-256 (tak opisuje je BIP 173). Base62 i Base36 służą do krótkich identyfikatorów, kluczy i krótkich linków, które mogą zawierać tylko litery i cyfry.",
                pitfalls: [
                    "Ta sama nazwa z innym alfabetem daje inny wynik. Base58 ma alfabety Bitcoina, Flickra i Ripple, a Base62 i Base36 nie mają standardu, więc ich kolejność może różnić się od innych programów.",
                    "Osobne zapisywanie początkowych bajtów zerowych to reguła Bitcoina i biblioteki base-x. Program, który tylko zmienia podstawę dużej liczby, gubi początkowe bajty zerowe.",
                    "Długość wyniku nie wynika z samej długości danych wejściowych. Przy tej samej liczbie bajtów mniejsza liczba może dać wynik krótszy o jeden znak.",
                    "Wielkie i małe litery się różnią, co utrudnia przepisywanie i czytanie na głos. To jeden z powodów, dla których Bitcoin przeniósł nowe adresy na Bech32 (BIP 173).",
                    "Nie nadaje się do długich danych. Ponieważ całe dane są dzielone wielokrotnie, zwalnia proporcjonalnie do kwadratu długości.",
                ],
                notes: {
                    base58: "Alfabet Bitcoina. „Alfabet” pozwala wybrać alfabet Flickr lub Ripple.",
                    base58check:
                        "Dopisuje do bajtów pierwsze 4 bajty dwukrotnie zastosowanego SHA-256 i zapisuje je w Base58. Nie dodaje bajtu wersji — wartość kontrolna jest dopisywana do bajtów dokładnie w podanej postaci.",
                    base36: "0–9 i a–z. „Wielkość liter” pozwala zapisać go wielkimi literami; odczyt ignoruje wielkość liter.",
                    base62: "W kolejności 0–9, A–Z, a–z. Wielkość liter ma znaczenie.",
                    "base-custom":
                        "Alfabet wpisujesz sam. Liczba jego znaków to podstawa — domyślny A–Z daje podstawę 26.",
                },
            },
        },
        base85: {
            title: "Base85 · basE91 · Base45",
            text: {
                summary: [
                    "Ta rodzina grupuje bajty w bloki o stałym rozmiarze, odczytuje każdy blok jako liczbę i zapisuje ją jako kilka cyfr o podstawie 85, 91 lub 45. Cztery bajty (2³² wartości) mieszczą się w pięciu cyfrach o podstawie 85 (85⁵ wartości, więcej niż 2³²), więc Base85 zapisuje 4 bajty jako pięć znaków — 1,25×, mniej niż 1,33× w Base64.",
                    "Ascii85 pochodzi z programu btoa i jest używany w PostScripcie i PDF; Z85 to postać z ZeroMQ, ze znakami zmienionymi tak, by pasowały do ciągów znaków w kodzie; a alfabet z RFC 1924 to Base85, którego używają git i Python. basE91 zapisuje po 13 lub 14 bitów jako dwie cyfry o podstawie 91, by uzyskać mniejszy wynik, a Base45 zapisuje 2 bajty jako trzy z 45 znaków trybu alfanumerycznego kodów QR.",
                ],
                facts: [
                    {
                        label: "Bloki",
                        value: "Ascii85 · Z85 · RFC 1924: 4 bajty → 5 znaków / Base45: 2 bajty → 3 znaki / basE91: 13 lub 14 bitów → 2 znaki",
                    },
                    { label: "Rozmiar", value: "Base85 1,25× · basE91 1,14–1,23× · Base45 1,5×" },
                    {
                        label: "Znaki Ascii85",
                        value: "Od ! (33) do u (117), cztery bajty zerowe jako z, wokół <~ ~>",
                    },
                    {
                        label: "Standard",
                        value: "RFC 9285 dla Base45, ZeroMQ RFC 32 dla Z85, implementacje dla pozostałych",
                    },
                ],
                diagram:
                    "Ascii85 pierwszych 4 bajtów próbki, odczytanych jako jedna liczba 32-bitowa i zapisanych jako pięć cyfr o podstawie 85. Ascii85 zapisuje wartość cyfry d jako znak o kodzie 33 + d — wartość 76 to m, kod znaku 109. Pozostałe bajty przetwarza się tak samo po 4, a całość ujmuje się w <~ i ~>.",
                how: [
                    {
                        title: "Bierz po 4 bajty",
                        text: "Grupuj bajty po cztery i odczytuj każdą grupę jako liczbę 0–4294967295.",
                    },
                    {
                        title: "Pięć cyfr o podstawie 85",
                        text: "Podziel tę liczbę cztery razy przez 85, by otrzymać pięć cyfr. 85⁵ jest większe niż 2³², więc pięć cyfr wystarczy do zapisania dowolnych 4 bajtów.",
                    },
                    {
                        title: "Zamień na znaki",
                        text: "Ascii85 zapisuje wartość d jako znak o kodzie 33 + d (od ! do u); Z85 i RFC 1924 używają własnych alfabetów. Ascii85 skraca 4 bajty zerowe do jednego znaku z.",
                    },
                    {
                        title: "Ostatni blok",
                        text: "Gdy brakuje mu do 4 bajtów, na potrzeby obliczeń dopełnia się go wartością 0, a dla k bajtów zapisuje się tylko k + 1 znaków. Z85 tego nie robi i przyjmuje tylko wielokrotności 4 bajtów.",
                    },
                    {
                        title: "Base45",
                        text: "Odczytaj 2 bajty jako liczbę 0–65535 i zapisz ją jako trzy cyfry o podstawie 45, od najniższej. Ostatni pojedynczy bajt daje dwie cyfry (RFC 9285 §4).",
                    },
                    {
                        title: "basE91",
                        text: "Zbieraj bity; jeśli wartość 13-bitowa jest większa niż 88, weź 13 bitów, w przeciwnym razie 14, i zapisz je jako dwie cyfry o podstawie 91. Ponieważ liczba pobranych bitów zależy od danych, od danych zależy też długość wyniku.",
                    },
                ],
                compare: {
                    columns: ["Bloki", "Rozmiar", "Cechy"],
                    rows: {
                        ascii85: [
                            "4 bajty → 5 znaków",
                            "1,25×",
                            "Ujęty w <~ ~>, cztery bajty zerowe jako z, używa \" ' \\ < > &",
                        ],
                        z85: [
                            "4 bajty → 5 znaków",
                            "1,25×",
                            "Bez cudzysłowów i ukośników odwrotnych, tylko wielokrotności 4 bajtów",
                        ],
                        base85: ["4 bajty → 5 znaków", "1,25×", "Alfabet z RFC 1924 (git, Python)"],
                        base91: ["13 lub 14 bitów → 2 znaki", "1,14–1,23×", "91 znaków, bez - \\ '"],
                        base45: [
                            "2 bajty → 3 znaki",
                            "1,5×",
                            "45 znaków trybu alfanumerycznego QR (łącznie ze spacją)",
                        ],
                    },
                },
                uses: "Dane binarne w PDF i PostScripcie (Ascii85), binarne łatki gita (alfabet z RFC 1924) oraz kody QR unijnego cyfrowego zaświadczenia COVID (Base45 — skompresowane dane zapisuje się w Base45 i umieszcza w kodzie QR).",
                pitfalls: [
                    "Nazwa Base85 obejmuje kilka postaci. Ascii85, Z85 i RFC 1924 zapisują te same bajty innymi znakami i nie odczytają siebie nawzajem — trzy przykłady poniżej też się różnią.",
                    "Z85 przyjmuje tylko wielokrotności 4 bajtów. Dopasowanie długości należy do strony zapisującej (ZeroMQ RFC 32). Próbka ma 14 bajtów, więc przykład Z85 kończy się błędem.",
                    "Wśród znaków Ascii85 są \" ' \\ < > &, więc umieszczenie go w JSON, XML lub ciągu znaków w kodzie wymaga dodatkowego escapowania. Dlatego powstał Z85.",
                    "Wyniki Base45 mogą zawierać spacje i % (przykład poniżej je ma). Poza kodami QR, a zwłaszcza w adresach URL, się nie sprawdza.",
                    "basE91 nie ma oficjalnych wartości testowych i ma niewiele implementacji. Zanim wymienisz dane, sprawdź, czy drugi program je odczytuje.",
                ],
                notes: {
                    ascii85:
                        "4 bajty jako pięć znaków. 85 znaków od ! do u, cztery bajty zerowe jako z. Wyłącz „Otocz znakami <~ ~>”, aby zapisać go bez znaczników.",
                    z85: "ZeroMQ RFC 32. Znaki dobrano tak, by mieściły się w cudzysłowach w kodzie. Koduje tylko wielokrotności 4 bajtów.",
                    base85: "Zapisuje po 4 bajty alfabetem z RFC 1924 (0–9 A–Z a–z i 23 symbole). To samo co b85encode w Pythonie. Sam RFC 1924, opublikowany 1 kwietnia 1996, to sposób zapisu jednego adresu IPv6 jako liczby 128-bitowej.",
                    base91: "basE91 Joachima Henkego. Używa 91 z 94 drukowalnych znaków ASCII, pomijając - \\ '.",
                    base45: "RFC 9285. Zapisuje 2 bajty jako trzy z 45 znaków trybu alfanumerycznego kodów QR (0–9 A–Z spacja $ % * + - . / :).",
                },
            },
        },
        bech32: {
            title: "Bech32",
            text: {
                summary: [
                    "Bech32 powstał do zapisu adresów SegWit Bitcoina (zaczynających się od bc1). Składa się z części czytelnej dla człowieka (hrp), separatora 1, danych z bajtami zapisanymi po 5 bitów oraz sześcioznakowej sumy kontrolnej. Nigdy nie miesza wielkości liter i używa tylko 32 znaków, bez łatwych do pomylenia, więc łatwo go przepisać, a suma kontrolna wychwytuje błędy przy przepisywaniu.",
                    "Bech32m to poprawka, która zmienia tylko jedną stałą na końcu obliczania sumy kontrolnej (BIP 350). Bech32 ma słabość: gdy ostatnim znakiem jest p, wstawienie lub usunięcie q tuż przed nim nadal przechodzi sprawdzenie sumy kontrolnej. Dlatego adresy SegWit w wersji 1 i wyższych zapisuje się w Bech32m.",
                ],
                facts: [
                    {
                        label: "Budowa",
                        value: "Część czytelna dla człowieka + 1 + dane + sześcioznakowa suma kontrolna",
                    },
                    {
                        label: "Znaki",
                        value: "qpzry9x8gf2tvdw0s3jn54khce6mua7l — 32 znaki, 0–9 a–z bez 1 b i o",
                    },
                    { label: "Długość", value: "Łącznie najwyżej 90 znaków" },
                    { label: "Wielkość liter", value: "Same małe albo same wielkie — mieszane są nieprawidłowe" },
                    { label: "Suma kontrolna", value: "Zawsze wykrywa do czterech błędnych znaków" },
                    { label: "Standard", value: "BIP 173 · BIP 350" },
                ],
                diagram:
                    "Bech32 próbki z częścią czytelną dla człowieka „data”. U góry wynik podzielony na części; poniżej, jak część danych powstaje z bajtów — bajty łączy się i tnie co 5 bitów, a każdą wartość (0–31) zapisuje jako znak alfabetu Bech32. Pozostałe bity uzupełnia się bitami 0, by utworzyć jeszcze jeden znak, i nie ma dopełnienia.",
                how: [
                    {
                        title: "Tnij co 5 bitów",
                        text: "Połącz bajty i tnij je co 5 bitów od początku. Pozostałe bity uzupełnij bitami 0. Kolejność bitów jest taka sama jak w Base32; różni się tylko alfabet.",
                    },
                    {
                        title: "Zamień na znaki",
                        text: "Zapisz wartości 0–31 jako znak na tej pozycji w qpzry9x8gf2tvdw0s3jn54khce6mua7l. Wartość 0 to q.",
                    },
                    {
                        title: "Dodaj sumę kontrolną",
                        text: "Oblicz sumę kontrolną kodu BCH dla części czytelnej dla człowieka i danych i dopisz sześć znaków. Bech32m na koniec wykonuje XOR ze stałą 0x2bc830a3 zamiast 1.",
                    },
                    {
                        title: "Dodaj początek",
                        text: "Na początku umieść część czytelną dla człowieka (bc lub tb dla Bitcoina) i separator 1. Część czytelna dla człowieka też może zawierać 1, więc przy odczycie separatorem jest ostatnia 1.",
                    },
                ],
                compare: {
                    columns: ["Stała sumy kontrolnej", "Zastosowanie"],
                    rows: {
                        bech32: ["1", "Adresy SegWit w wersji 0 (bc1q…)"],
                        bech32m: ["0x2bc830a3", "Adresy SegWit w wersji 1 i wyższych"],
                    },
                },
                uses: "Adresy SegWit Bitcoina. Gdy to narzędzie dekoduje adres Bitcoina, którego część czytelna dla człowieka to bc, tb lub bcrt, osobno pokazuje wersję witness.",
                pitfalls: [
                    "Bech32 i Bech32m różnią się tylko sumą kontrolną. Te same dane różnią się tylko ostatnimi sześcioma znakami (dwa wyniki w przykładach poniżej), a odczytanie jednego jako drugiego daje błąd sumy kontrolnej.",
                    "Dane w adresie Bitcoina to nie bajty w niezmienionej postaci. Pierwszy znak to wersja witness (0–16), a po nim następuje program — to narzędzie rozpoznaje tę postać i osobno pokazuje wersję.",
                    "Mieszana wielkość liter jest nieprawidłowa. Zapisany w kodzie QR samymi wielkimi literami korzysta z trybu alfanumerycznego, więc kod jest mniejszy.",
                    "Powyżej 90 znaków łącznie nie da się go zapisać. Przy części czytelnej dla człowieka data dane mogą mieć najwyżej 49 bajtów.",
                ],
                notes: {
                    bech32: "BIP 173. „Część czytelna dla człowieka” ma domyślnie wartość data — dla adresu Bitcoina jest to bc.",
                    bech32m: "BIP 350. Różni się tylko stała sumy kontrolnej; reszta jest taka sama jak w Bech32.",
                },
            },
        },
        uu: {
            title: "uuencode · xxencode",
            text: {
                summary: [
                    "uuencode to dawny sposób przesyłania plików e-mailem lub przez grupy dyskusyjne Usenetu. Zamienia bajty na znaki, których systemy po drodze nie uszkodzą. Podobnie jak Base64 zapisuje 3 bajty jako cztery znaki po 6 bitów, ale każdy znak ma kod równy wartości plus 32, każdy wiersz zaczyna się od liczby swoich bajtów, a całość jest ujęta w wiersz begin i wiersz end.",
                    "xxencode zachowuje tę samą strukturę i zmienia tylko znaki, na + - 0–9 A–Z a–z, by pozostały takie same w systemach o różnych zestawach znaków, np. ASCII i EBCDIC (komputery mainframe IBM). Oba zostały w dużej mierze wyparte przez Base64 z MIME.",
                ],
                facts: [
                    { label: "Bloki", value: "3 bajty → 4 znaki" },
                    {
                        label: "Wiersze",
                        value: "Do 45 bajtów (60 znaków) w wierszu, na początku znak długości",
                    },
                    {
                        label: "Znaki",
                        value: "uuencode: znak o kodzie wartość + 32 (wartość 0 to `), xxencode: +-0–9A–Za–z",
                    },
                    { label: "Otoczenie", value: "begin 644 nazwa … ` … end" },
                    { label: "Standard", value: "POSIX dla uuencode, brak dla xxencode" },
                ],
                diagram:
                    "Próbka w uuencode. U góry części wyniku — wiersz begin, znak długości podający liczbę bajtów w wierszu (32 + liczba bajtów), dane, potem wiersz bez bajtów i wiersz end. Poniżej, jak powstają dane: 3 bajty tnie się na cztery grupy po 6 bitów, a każdą zapisuje jako znak o kodzie równym wartości plus 32. Gdy ostatni blok jest krótszy, dopełnia się go bajtami zerowymi i zapisuje wszystkie cztery znaki, a wartość 0 zapisuje się jako ` zamiast spacji.",
                how: [
                    {
                        title: "Wiersz begin",
                        text: "Zacznij od wiersza z begin, uprawnieniami (644) i nazwą pliku. Wyłącz „Wiersze begin i end”, aby zapisać tylko wiersze danych.",
                    },
                    {
                        title: "45 bajtów w wierszu",
                        text: "Podziel bajty na wiersze po 45 i zacznij każdy wiersz znakiem o kodzie równym liczbie jego bajtów plus 32. 45 bajtów to M (77), więc w długim pliku każdy wiersz zaczyna się od M.",
                    },
                    {
                        title: "3 bajty jako cztery znaki",
                        text: "Podziel 3 bajty na cztery grupy po 6 bitów i zapisz każdą wartość (0–63) jako znak o kodzie wartość + 32. POSIX pozwala zapisywać wartość 0 (spację) jako `, i to narzędzie zapisuje `.",
                    },
                    {
                        title: "Wiersze końcowe",
                        text: "Po ostatnim wierszu danych następuje wiersz bez bajtów (sam znak `) i wiersz end.",
                    },
                    {
                        title: "xxencode",
                        text: "Ta sama struktura z alfabetem +-0123456789A–Za–z. Znak długości używa tego samego alfabetu.",
                    },
                ],
                compare: {
                    columns: ["Znaki dla 0–63", "Znak długości wiersza 45-bajtowego"],
                    rows: {
                        uuencode: ['Kody znaków 32–95 (` ! " # … _), 0 jako `', "M"],
                        xxencode: ["+ - 0–9 A–Z a–z", "h"],
                    },
                },
                uses: "Pliki wysyłane dawną pocztą e-mail i przez Usenet. Zastąpił go Base64 z MIME, ale wciąż można go spotkać w starych archiwach i narzędziach uniksowych.",
                pitfalls: [
                    "Wśród znaków uuencode jest wiele symboli, które mogą zostać uszkodzone w systemach konwertujących zestawy znaków (ASCII ↔ EBCDIC). xxencode unika tego, używając tylko liter, cyfr, + i -.",
                    "uuencode i Base64 tną bity tak samo, ale mają różne alfabety i nie odczytają siebie nawzajem. Wiersz begin oznacza uuencode lub xxencode.",
                    "POSIX ma też postać Base64 zaczynającą się od begin-base64. uuencode w tym narzędziu zapisuje tylko starą postać (begin … end).",
                ],
                notes: {
                    uuencode:
                        "Historyczny algorytm z POSIX. Wartość 0 zapisuje się jako `. „Nazwa pliku” zmienia nazwę w wierszu begin.",
                    xxencode: "Struktura uuencode z alfabetem +-0–9A–Za–z. Nie ma standardu.",
                },
            },
        },
        numbers: {
            title: "Zapis szesnastkowy · binarny · ósemkowy · dziesiętny",
            text: {
                summary: [
                    "Najprostszy sposób zapisu bajtów jako liczb. Bajt to liczba 0–255, więc zajmuje dwie cyfry szesnastkowe, osiem cyfr binarnych, trzy cyfry ósemkowe albo od jednej do trzech cyfr dziesiętnych. To raczej sposób pokazywania bajtów niż kodowanie — pozwala wskazać każdy bajt w wyniku.",
                    "Zapis szesnastkowy (Base16 w RFC 4648) to de facto standard zapisu bajtów. Zrzut szesnastkowy to postać z xxd, pokazująca obok siebie przesunięcie, zapis szesnastkowy i znaki, po 16 bajtów w wierszu.",
                ],
                facts: [
                    { label: "Szesnastkowo", value: "2 znaki na bajt (00–ff), 2×" },
                    { label: "Binarnie", value: "8 znaków na bajt (00000000–11111111)" },
                    { label: "Ósemkowo", value: "3 znaki na bajt (000–377)" },
                    { label: "Dziesiętnie", value: "1–3 znaki na bajt (0–255)" },
                    {
                        label: "Zrzut szesnastkowy",
                        value: "16 bajtów w wierszu — przesunięcie · zapis szesnastkowy · znaki",
                    },
                ],
                diagram:
                    "Bajty UTF-8 każdego znaku próbki zapisane na cztery sposoby. Koreański znak to 3 bajty; litery łacińskie i symbole to 1 bajt. Dwie cyfry szesnastkowe to pierwsze 4 bity i ostatnie 4 bity bajtu; zapis binarny podaje osiem bitów bez zmian, a ósemkowy — po trzy bity (dwa w pierwszej cyfrze).",
                how: [
                    {
                        title: "Bajty jako liczby",
                        text: "Bajt to liczba 0–255. Zmienia się tylko podstawa, w której jest zapisany.",
                    },
                    {
                        title: "Zapis szesnastkowy",
                        text: "Pierwsze 4 bity i ostatnie 4 bity stają się każde jednym znakiem 0–9 a–f. Dzięki temu dwie cyfry szesnastkowe od razu pokazują bity — e to 1110, a c to 1100, więc ec to 11101100.",
                    },
                    {
                        title: "Separator",
                        text: "„Separator” pozwala wybrać spację, dwukropek, 0x lub \\x. Przy odczycie przyjmowany jest dowolny separator.",
                    },
                    {
                        title: "Zrzut szesnastkowy",
                        text: "Każde 16 bajtów tworzy wiersz z przesunięciem (osiem cyfr szesnastkowych), zapisem szesnastkowym w parach bajtów i bajtami pokazanymi jako znaki. Bajty, których nie da się pokazać jako znaki, zapisuje się jako kropkę (.). Wynik zgadza się znak w znak z tym, co zapisuje xxd.",
                    },
                ],
                compare: {
                    columns: ["Jeden bajt", "„안” (EC 95 88 w UTF-8)"],
                    rows: {
                        hex: ["2 znaki", "ec9588"],
                        hexdump: ["2 znaki, w każdym wierszu z przesunięciem i znakami", "ec95 88"],
                        binary: ["8 znaków", "11101100 10010101 10001000"],
                        octal: ["3 znaki", "354 225 210"],
                        decimal: ["1–3 znaki", "236 149 136"],
                    },
                },
                uses: "Zapis wartości złożonych z bajtów, takich jak skróty i klucze (zapis szesnastkowy), podgląd początku pliku (zrzut szesnastkowy), oglądanie pojedynczych bitów (zapis binarny).",
                pitfalls: [
                    "Szesnastkowe „48” to jeden bajt (H), a nie liczba 48. Jako bajt dziesiętny to samo H to 72.",
                    "W zapisie szesnastkowym wielkość liter nie ma znaczenia — EC i ec to ten sam bajt. „Wielkość liter” ma znaczenie tylko przy zapisie.",
                    "Tekst zamieniony na zapis szesnastkowy zależy od zestawu znaków. „안” to ec 95 88 w UTF-8 i be c8 w EUC-KR.",
                    "Bajty dziesiętne mają 1–3 cyfry, więc zapisane z opcją „Separator” ustawioną na „Brak” nie dadzą się z powrotem rozdzielić — tak zapisanego tekstu nie da się odczytać.",
                ],
                notes: {
                    hex: "Base16 z RFC 4648 §8. Wybierz „Wielkość liter” i „Separator” (spacja, dwukropek, 0x, \\x).",
                    hexdump: "Postać z xxd. Odczytuje też to, co zapisują hexdump -C, xxd -a i xxd -s.",
                    binary: "Osiem cyfr 0 i 1 dla każdego bajtu.",
                    octal: "Trzy cyfry ósemkowe dla każdego bajtu (000–377).",
                    decimal: "Liczba 0–255 dla każdego bajtu. „Separator” pozwala wybrać spację lub przecinek.",
                },
            },
        },
        codepoints: {
            title: "Punkty kodowe",
            text: {
                summary: [
                    "Unicode nadaje numer każdemu znakowi na świecie. Ten numer to punkt kodowy, zapisywany jako U+ i co najmniej cztery cyfry szesnastkowe — „안” to U+C548, a 😀 to U+1F600. Punkt kodowy to numer znaku, a nie bajty, więc zestaw znaków nie ma znaczenia.",
                    "UTF-8 i UTF-16 to sposoby przechowywania tego numeru jako bajtów. UTF-8 używa 1–4 bajtów zależnie od wielkości numeru; UTF-16 używa jednej jednostki 2-bajtowej (do U+FFFF) albo dwóch, zwanych parą zastępczą. Sekwencje \\u w JavaScripcie i Javie zapisują jednostki UTF-16, więc 😀 to dwie: \\uD83D\\uDE00.",
                ],
                facts: [
                    { label: "Zakres", value: "U+0000 – U+10FFFF" },
                    { label: "Zapis U+", value: "Wielkie litery szesnastkowe, co najmniej cztery cyfry" },
                    { label: "UTF-8", value: "1 bajt do U+007F, 2 do U+07FF, 3 do U+FFFF, 4 powyżej" },
                    { label: "UTF-16", value: "2 bajty do U+FFFF, powyżej 4-bajtowa para zastępcza" },
                ],
                diagram:
                    "Dla każdego znaku próbki obok siebie jego punkt kodowy, bajty UTF-8, punkt kodowy dziesiętnie i sekwencja ucieczki JavaScriptu. Koreański znak to w UTF-8 3 bajty, ale jako punkt kodowy jedna liczba. 😀, powyżej U+FFFF, to w UTF-8 4 bajty, a w JavaScripcie dwie jednostki zastępcze.",
                how: [
                    {
                        title: "Znaki na numery",
                        text: "Znajdź numer każdego znaku w tablicy Unicode. „안” ma numer 50504, szesnastkowo C548.",
                    },
                    {
                        title: "Zapis U+",
                        text: "Zapisz numer szesnastkowo, z zerami na początku do czterech cyfr — przecinek to U+002C. „Wielkość liter” pozwala wybrać małe litery.",
                    },
                    {
                        title: "Zapis dziesiętny",
                        text: "Zapisz ten sam numer dziesiętnie. &#50504; w HTML to właśnie ten numer.",
                    },
                    {
                        title: "Separator",
                        text: "Znaki są rozdzielone spacjami. Dla zapisu dziesiętnego można wybrać „Oddzielaj przecinkami”.",
                    },
                ],
                compare: {
                    columns: ["„안”", "„😀”", "Zastosowanie"],
                    rows: {
                        codepoints: ["U+C548", "U+1F600", "Tablice Unicode, dokumenty"],
                        "decimal-codepoints": ["50504", "128512", "Odwołania dziesiętne w HTML, programy"],
                    },
                },
                uses: "Sprawdzanie, czym jest dany znak — wykrywanie niewidocznych znaków (U+200B spacja o zerowej szerokości, U+00A0 spacja nierozdzielająca) albo odróżnianie podobnie wyglądających znaków. Precyzyjne wskazywanie znaku w dokumencie.",
                pitfalls: [
                    "Punkt kodowy i bajty UTF-8 to różne liczby. „안” to U+C548, ale jego bajty UTF-8 to EC 95 88 — pomylenie ich i zapisanie \\xC5\\x48 da inny znak.",
                    "Długość ciągu w JavaScripcie i Javie liczy jednostki UTF-16. 😀 to jeden znak, ale ma długość 2.",
                    "To, co wygląda na jeden znak, może składać się z kilku punktów kodowych. „é” może być pojedynczym U+00E9 albo e z następującym po nim akcentem łączącym U+0301.",
                ],
                notes: {
                    codepoints: "Zapisuje każdy znak jako U+XXXX. „Wielkość liter” pozwala wybrać małe litery.",
                    "decimal-codepoints":
                        "Te same numery dziesiętnie. Włącz „Oddzielaj przecinkami”, aby rozdzielić je przecinkami.",
                },
            },
        },
        url: {
            title: "Kodowanie URL",
            text: {
                summary: [
                    "Kodowanie URL (kodowanie procentowe) zapisuje znaki, których nie można umieścić w adresie URL bez zmian, jako % i dwie cyfry szesnastkowe. Tekst jest najpierw zamieniany na bajty, a każdy bajt staje się jednym %XX, więc „안” staje się swoimi trzema bajtami UTF-8: %EC%95%88.",
                    "To, które znaki zostają bez zmian, zależy od zastosowania. W jednej części adresu URL (wyszukiwana fraza, wartość parametru) trzeba zmienić nawet znaki mające w URL znaczenie, takie jak & = ? /; przy przetwarzaniu całego adresu URL te znaki muszą zostać, by adres zachował strukturę. Wartości wysyłane przez formularze HTML to jeszcze inna postać, w której spacja jest zapisywana jako +.",
                ],
                facts: [
                    { label: "Postać", value: "%XX — trzy znaki na bajt, wielkie litery szesnastkowe" },
                    { label: "Zawsze bez zmian", value: "A–Z a–z 0–9 - . _ ~ (znaki niezastrzeżone w RFC 3986)" },
                    { label: "Mające znaczenie w URL", value: ": / ? # [ ] @ ! $ & ' ( ) * + , ; =" },
                    { label: "Standard", value: "RFC 3986 (2005), dla formularzy WHATWG URL Standard" },
                ],
                diagram:
                    "Co trzy kodowania URL zapisują dla każdego znaku próbki. Wszystkie trzy zmieniają koreańskie znaki i spacje, ale tylko kodowanie całych adresów URL zachowuje = & / ?. Kodowanie formularzy zapisuje spację jako + zamiast %20.",
                how: [
                    {
                        title: "Zamień na bajty",
                        text: "Tekst jest zamieniany na bajty według zestawu znaków (domyślnie UTF-8). Dla adresów URL starszych witryn używających EUC-KR zmień zestaw znaków, by uzyskać ten sam wynik.",
                    },
                    {
                        title: "Wybierz, co zostaje",
                        text: "Każde kodowanie ma zestaw znaków, które pozostawia bez zmian (tabela poniżej). Każdy inny bajt jest zmieniany.",
                    },
                    {
                        title: "Zapisz %XX",
                        text: "Każdy zmieniany bajt staje się znakiem % i dwiema wielkimi cyframi szesnastkowymi. Spacja to %20, a sam % to %25.",
                    },
                    {
                        title: "Przy odczycie",
                        text: "%XX jest z powrotem zamieniane na bajty, a zestaw znaków robi z nich tekst. % bez dwóch cyfr szesnastkowych za nim jest zgłaszany jako błąd w tym miejscu — przeglądarki zostawiają taki % bez zmian.",
                    },
                ],
                compare: {
                    columns: ["Bez zmian", "Spacja", "& = ? /"],
                    rows: {
                        url: ["A–Z a–z 0–9 - _ . ! ~ * ' ( )", "%20", "Zmieniane"],
                        "url-reserved": ["Te oraz ; , / ? : @ & = + $ #", "%20", "Bez zmian"],
                        "url-all": ["Brak", "%20", "Zmieniane"],
                        form: ["A–Z a–z 0–9 * - . _", "+", "Zmieniane"],
                        query: [
                            "Jak w formularzach — w każdym wierszu jedna nazwa i wartość",
                            "+",
                            "Bez zmian tylko = między nazwą a wartością",
                        ],
                        rfc8187: ["A–Z a–z 0–9 ! # $ & + - . ^ _ ` | ~", "%20", "Bez zmian tylko &"],
                        rfc2231: ["Jak RFC 8187", "%20", "Bez zmian tylko &"],
                    },
                },
                uses: "Wyszukiwane frazy i wartości parametrów w adresach URL (kodowanie URL), całe adresy URL (postać dla całego adresu), treść wysyłana przez formularze HTML (kodowanie formularzy) oraz koreańskie i inne nazwy spoza ASCII pobieranych plików (filename*=UTF-8''… w nagłówkach HTTP, parametry MIME w e-mailach).",
                pitfalls: [
                    "Zamiana całego adresu URL przez „Kodowanie URL” zmienia też :// i /, co psuje adres. I odwrotnie: zamiana wartości parametru przez „cały adres” pozostawia & = w wartości i ją ucina — taki przypadek to a=1&b=… z próbki.",
                    "+ oznacza spację tylko w formularzach. Aby wysłać znak, który naprawdę był +, do miejsca odczytującego formularze, zapisz go jako %2B.",
                    "Podwójne kodowanie zamienia % na %25 (%20 → %2520). %25 w wyniku oznacza, że już zakodowaną wartość zakodowano ponownie.",
                    "Inny zestaw znaków daje inny wynik. „한글” (po koreańsku „hangul”) to %ED%95%9C%EA%B8%80 w UTF-8 i %C7%D1%B1%DB w EUC-KR.",
                ],
                notes: {
                    url: "To samo co encodeURIComponent w JavaScripcie. Dla jednej części adresu URL — wyszukiwanej frazy, wartości parametru, jednego segmentu ścieżki.",
                    "url-reserved":
                        "To samo co encodeURI. Zachowuje strukturę adresu URL (: / ? # & =) i zmienia tylko np. koreańskie znaki i spacje.",
                    "url-all": "Każdy bajt jako %XX, łącznie z literami i cyframi.",
                    form: "Postać formularzy HTML (application/x-www-form-urlencoded). Zapisuje spację jako +.",
                    query: "Zapisuje każdy wiersz — nazwę i wartość połączone znakiem = — w kodowaniu formularzy i łączy wiersze znakiem &. Dekodowanie dzieli ciąg zapytania lub adres URL na nazwy i wartości, po jednej parze w wierszu.",
                    rfc8187:
                        "Postać, która podaje zestaw znaków w parametrach nagłówków HTTP (m.in. filename* w Content-Disposition): UTF-8''…. Można dodać „Znacznik języka”.",
                    rfc2231:
                        "Postać parametrów w nagłówkach e-maili (MIME). Zapisywana z *= po wartości „Nazwa parametru”.",
                },
            },
        },
        markup: {
            title: "Encje HTML i XML",
            text: {
                summary: [
                    "W HTML i XML < rozpoczyna znacznik, a & rozpoczyna encję. Dlatego, aby pokazać takie znaki jako one same, trzeba je zapisać nazwą lub numerem, jako &lt; lub &amp;. Są to odwołania do znaków (encje); działają na znakach, więc zestaw znaków nie ma znaczenia.",
                    "HTML ma 2231 odwołań nazwanych, takich jak &copy;, a XML tylko pięć: &lt; &gt; &amp; &quot; &apos;. Znaki bez nazwy w obu zapisuje się numerem — &#50504; (dziesiętnie) lub &#xC548; (szesnastkowo).",
                ],
                facts: [
                    { label: "Trzeba zmienić", value: "Pięć znaków < > & \" '" },
                    { label: "Odwołania nazwane", value: "2231 w HTML (w tym 106 starych nazw bez ;), 5 w XML" },
                    { label: "Odwołania numeryczne", value: "&#…; (dziesiętnie) · &#x…; (szesnastkowo)" },
                    { label: "Standard", value: "WHATWG HTML · XML 1.0" },
                ],
                diagram:
                    "Próbka zapisana z opcją „Znaki do zamiany” ustawioną na „Także znaki spoza ASCII” (domyślnie zmienia się tylko pięć znaków specjalnych). Oba zapisują znaki specjalne tymi samymi nazwami, a koreańskie znaki jako numery szesnastkowe. © ma w HTML nazwę (&copy;) i jest nią zapisywany; XML jej nie ma i zapisuje numer.",
                how: [
                    {
                        title: "Wybierz, co zmienić",
                        text: "Domyślnie zmienia się tylko pięć znaków < > & \" '. „Także znaki spoza ASCII” zmienia też znaki spoza ASCII, np. koreańskie znaki i symbole, a „Każdy znak” (HTML) zmienia nawet litery łacińskie.",
                    },
                    {
                        title: "Wybierz postać",
                        text: "HTML zapisuje nazwę (&amp;), gdy ona istnieje, a w przeciwnym razie numer szesnastkowy. „Postać” pozwala używać tylko zapisu dziesiętnego lub tylko szesnastkowego. XML domyślnie zapisuje numery szesnastkowe.",
                    },
                    {
                        title: "Przy odczycie",
                        text: "HTML jest odczytywany tak, jak przeglądarka czyta tekst treści — 2231 nazw, stare nazwy bez ; i wyjątki dla numerów (0 to U+FFFD, 0x80–0x9F to znaki Windows-1252). XML odczytuje tylko pięć nazw i numery znaków dozwolonych w XML, a resztę zgłasza jako błędy.",
                    },
                ],
                compare: {
                    columns: ["Odwołania nazwane", "Odwołania numeryczne", "©"],
                    rows: {
                        html: ["2231 (&copy; &nbsp; …)", "&#169; · &#xA9;", "&copy;"],
                        xml: ["Pięć: &lt; &gt; &amp; &quot; &apos;", "&#169; · &#xA9;", "&#xA9;"],
                    },
                },
                uses: "Wyświetlanie w HTML tekstu wpisanego przez ludzi (by nie był odczytywany jako znaczniki), umieszczanie tekstu w XML i RSS, zapisywanie symboli specjalnych w dokumentach.",
                pitfalls: [
                    "Sama zamiana znaków na encje nie czyni każdego miejsca bezpiecznym. Wartości atrybutów muszą być w cudzysłowach, a niektóre miejsca wymagają innych reguł, np. wnętrze <script> albo javascript: w href.",
                    "Podwójna zamiana zmienia & jeszcze raz (&amp;lt;), a na ekranie pojawia się dosłownie &lt;.",
                    "W tekście treści HTML odczytuje też stare nazwy bez ; — &copy=1 jest odczytywane jako ©=1. Bezpiecznie jest zawsze zapisywać & w tekście jako &amp;.",
                    "XML nie zna nazw z HTML (&nbsp; &copy;). Tekst przeniesiony z HTML zawodzi właśnie w tym miejscu, gdy jest odczytywany jako XML.",
                ],
                notes: {
                    html: "Zna 2231 nazw z WHATWG HTML. Wybierz „Znaki do zamiany” i „Postać” (nazwa, dziesiętnie, szesnastkowo).",
                    xml: "Pięć nazw z XML 1.0. Wybierz „Znaki do zamiany” i „Postać” (szesnastkowo, dziesiętnie).",
                },
            },
        },
        punycode: {
            title: "Punycode · umiędzynarodowione nazwy domen",
            text: {
                summary: [
                    "Nazwy domen mogły pierwotnie zawierać tylko litery, cyfry i łączniki. Domeny po koreańsku i w innych pismach działają, bo każda część między kropkami (etykieta) jest zamieniana przez Punycode na ciąg ASCII i dostaje prefiks xn-- — „한국어.kr” to w rzeczywistości xn--3e0bk47br7k.kr.",
                    "Punycode (RFC 3492) najpierw kopiuje bez zmian znaki ASCII tekstu, a potem po łączniku zapisuje, gdzie trafia każdy inny znak i jaki to znak, jako cyfry o podstawie 36 (a–z 0–9). Umiędzynarodowione nazwy domen (IDNA) to reguła, która dodaje xn-- przed tym wynikiem.",
                ],
                facts: [
                    { label: "Znaki wyniku", value: "a–z 0–9 - (podstawa 36: a–z to 0–25, 0–9 to 26–35)" },
                    { label: "Ogranicznik", value: "Ostatni - po znakach ASCII" },
                    { label: "Prefiks domeny", value: "xn--" },
                    { label: "Długość etykiety", value: "Najwyżej 63 bajty, łącznie z xn--" },
                    { label: "Standard", value: "RFC 3492 (2003) · RFC 5890 · 5891 (2010)" },
                ],
                diagram:
                    "Jak próbka staje się Punycode i nazwą domeny. Znaki ASCII zostają bez zmian, w kolejności, a po nich następuje łącznik. Dla pozostałych znaków oblicza się w postaci różnic, który punkt kodowy trafia gdzie, i zapisuje to jako liczby o zmiennej długości i podstawie 36. Nazwa domeny dostaje na początku xn--.",
                how: [
                    {
                        title: "Skopiuj znaki ASCII",
                        text: "Zapisz znaki ASCII tekstu bez zmian, w kolejności, i dodaj po nich -, jeśli jakieś są.",
                    },
                    {
                        title: "Pozycje i wartości pozostałych",
                        text: "Biorąc znaki spoza ASCII po kolei od najmniejszego punktu kodowego, połącz „na której pozycji dotychczasowego tekstu trafia” i „o ile wzrósł punkt kodowy” w jedną liczbę (deltę).",
                    },
                    {
                        title: "Podstawa 36 o zmiennej długości",
                        text: "Zapisz tę liczbę jako liczbę o zmiennej długości i podstawie 36. Każda cyfra ma próg, a cyfra poniżej progu kończy liczbę, więc liczby następują po sobie bez ograniczników. Próg dostosowuje się do poprzednich liczb (bias).",
                    },
                    {
                        title: "Dodaj xn-- (IDNA)",
                        text: "Nazwę domeny konwertuje się etykieta po etykiecie. Etykiety zawierające tylko ASCII zostają bez zmian; pozostałe są zamieniane na małe litery i NFC, przekształcane w Punycode i dostają xn--.",
                    },
                ],
                compare: {
                    columns: ["„한국어.kr”", "„Bücher.de”"],
                    rows: {
                        punycode: [".kr-lt8l948gbwt", "Bcher.de-65a"],
                        idna: ["xn--3e0bk47br7k.kr", "xn--bcher-kva.de"],
                    },
                },
                uses: "Obsługa domen spoza ASCII, np. koreańskich czy japońskich, w DNS, certyfikatach i adresach e-mail. Koreańska domena wpisana w pasek adresu przeglądarki jest w rzeczywistości zamieniana na postać xn--, aby nawiązać połączenie.",
                pitfalls: [
                    "Sam wynik Punycode nie jest domeną. Zamiana całego 한국어.kr przez „Punycode” traktuje kropkę jako część jednego tekstu i daje błędną wartość (tabela powyżej) — dla domen użyj „Umiędzynarodowiona nazwa domeny”.",
                    "Punycode zachowuje wielkość liter (Bücher → Bcher-kva). Domeny ignorują wielkość liter, więc IDNA przed konwersją zamienia je na małe litery.",
                    "Istnieją fałszywe domeny złożone z podobnie wyglądających znaków (cyrylickie а zamiast łacińskiego a). W postaci xn-- widać, że to różne domeny.",
                    "IDNA w tym narzędziu wykonuje tylko NFC i zamianę na małe litery. Nie wykonuje reszty mapowania UTS #46 (znaki pełnej szerokości, odfiltrowanie niedozwolonych znaków), więc rzadkie nazwy mogą różnić się od wyników przeglądarek.",
                ],
                notes: {
                    punycode: "RFC 3492. Konwertuje cały tekst jako całość i nie dodaje xn--.",
                    idna: "Zamienia każdą etykietę nazwy domeny na NFC i małe litery, przekształca w Punycode i dodaje xn--. Przy odczycie przywraca tylko etykiety z xn--.",
                },
            },
        },
        escapes: {
            title: "Escapowanie ciągów znaków",
            text: {
                summary: [
                    'Ciągi znaków w kodzie ujmuje się w cudzysłowy. Dlatego cudzysłowów wewnątrz ciągu, ukośnika odwrotnego rozpoczynającego sekwencje ucieczki ani znaków takich jak koniec wiersza nie można zapisać bez zmian; zapisuje się je jako sekwencje ucieczki zaczynające się od ukośnika odwrotnego, np. \\" \\\\ \\n. Języki różnią się nieco tym, co trzeba zmieniać, i tym, jak zapisują znaki takie jak koreańskie.',
                    "JavaScript i Java zapisują znaki jako jednostki UTF-16, \\uXXXX; Python zapisuje punkty kodowe jako \\uXXXX i \\UXXXXXXXX; C i bajty Pythona zapisują bajty UTF-8 jako \\xHH. Powłoka, SQL i CSV zamiast ukośników odwrotnych ujmują tekst w cudzysłowy.",
                ],
                facts: [
                    {
                        label: "Trzeba zmienić",
                        value: "Cudzysłowy danego języka, ukośnik odwrotny i znaki sterujące, np. końce wierszy",
                    },
                    { label: "JSON", value: '" \\ i U+0000–U+001F zawsze (RFC 8259 §7)' },
                    {
                        label: "Koreańskie „안”",
                        value: "\\uC548 (JavaScript · Java) · \\uc548 (Python) · \\xec\\x95\\x88 (C) · \\c548 (CSS)",
                    },
                    { label: "Powyżej U+FFFF „😀”", value: "\\uD83D\\uDE00 (para zastępcza) · \\U0001f600 (Python)" },
                ],
                diagram:
                    "Jak trzy języki zapisują znaki próbki, które się zmieniają. Cudzysłów, tabulator, ukośnik odwrotny i koniec wiersza dostają we wszystkich trzech te same krótkie sekwencje, ale JSON zostawia koreańskie znaki bez zmian, JavaScript zapisuje jednostki UTF-16, a C bajty UTF-8.",
                how: [
                    {
                        title: "Co trzeba zmienić",
                        text: "Zmień znaki, które w danym języku kończą ciąg lub rozpoczynają sekwencję ucieczki (cudzysłowy, ukośnik odwrotny), oraz znaki sterujące, takie jak końce wierszy i tabulatory.",
                    },
                    {
                        title: "Krótkie sekwencje",
                        text: "Popularne znaki sterujące zapisuje się krótko, np. \\n (koniec wiersza), \\t (tabulator) i \\r.",
                    },
                    {
                        title: "Znaki spoza ASCII",
                        text: "JSON domyślnie zostawia je bez zmian (zmienia to „Escapuj znaki spoza ASCII”). JavaScript i Java zapisują \\uXXXX, Python \\uXXXX i \\UXXXXXXXX, CSS \\ i cyfry szesnastkowe z jedną spacją na końcu, a C i bajty Pythona \\xHH dla każdego bajtu UTF-8.",
                    },
                    {
                        title: "Języki, które ujmują w cudzysłowy",
                        text: "Powłoka ujmuje tekst w apostrofy i zapisuje ' wewnątrz jako '\"'\"'; SQL zapisuje ' wewnątrz '…' jako ''; CSV w razie potrzeby ujmuje pole w \"…\" i zapisuje \" wewnątrz jako \"\".",
                    },
                ],
                compare: {
                    columns: ["„안”", "Koniec wiersza", "„'”", "„😀”"],
                    rows: {
                        json: ["안", "\\n", "'", "😀"],
                        javascript: ["\\uC548", "\\n", "\\'", "\\uD83D\\uDE00"],
                        python: ["\\uc548", "\\n", "'", "\\U0001f600"],
                        "python-bytes": ["b'\\xec\\x95\\x88'", "b'\\n'", 'b"\'"', "b'\\xf0\\x9f\\x98\\x80'"],
                        java: ["\\uC548", "\\n", "\\'", "\\uD83D\\uDE00"],
                        properties: ["\\uC548", "Bez zmian", "'", "\\uD83D\\uDE00"],
                        c: ["\\xec\\x95\\x88", "\\n", "'", "\\xf0\\x9f\\x98\\x80"],
                        css: ["\\c548 + spacja", "\\a + spacja", "'", "\\1f600 + spacja"],
                        "percent-u": ["%uC548", "%0A", "%27", "%uD83D%uDE00"],
                        regex: ["안", "Bez zmian", "'", "😀"],
                        shell: ["'안'", "Bez zmian wewnątrz '…'", "''\"'\"''", "'😀'"],
                        sql: ["'안'", "Bez zmian wewnątrz '…'", "''''", "'😀'"],
                        csv: ["안", 'Ujęty w "…"', "'", "😀"],
                    },
                },
                uses: "Ręczne pisanie JSON, wklejanie tekstu do kodu, odczytywanie tekstu takiego jak \\uC548 w logach, wstawianie wartości do poleceń powłoki lub SQL.",
                pitfalls: [
                    "Reguły różnią się między językami, więc sekwencje z innego języka zawodzą lub są odczytywane inaczej. \\U0001f600 z Pythona nie istnieje w JavaScripcie, a \\' z JavaScriptu to w JSON nieprawidłowa sekwencja.",
                    "Java zamienia sekwencje \\u na znaki, zanim odczyta kod. Dlatego literał znakowy '\\u000a' staje się prawdziwym końcem wiersza i nie kompiluje się (JLS §3.3) — koniec wiersza zapisuj jako \\n.",
                    '\\x w C odczytuje tyle cyfr szesnastkowych, ile po nim następuje. Zapisanie B tuż po \\xA daje jeden bajt \\xAB, więc podziel ciąg, np. "\\xA" "B".',
                    "W ciągach JSON koreańskie znaki nie wymagają escapowania. \\uC548 i 안 to ten sam znak.",
                    "Escapowanie wartości dla powłoki lub SQL to ostateczność. Tam, gdzie się da, używaj w SQL wiązania parametrów, a w powłoce tablicy argumentów.",
                ],
                notes: {
                    json: 'RFC 8259. „Escapuj znaki spoza ASCII” zapisuje także koreańskie znaki jako \\uXXXX, a „Otaczaj cudzysłowami” dodaje " na obu końcach.',
                    javascript:
                        "Ciągi ECMAScript. „Krótkie sekwencje” zapisuje \\xHH, a „Sekwencje z nawiasami klamrowymi” — postać \\u{1F600}.",
                    python: "Ciągi Pythona (unicode_escape). Powyżej U+FFFF — \\U i osiem cyfr.",
                    "python-bytes": "Zapisuje bajty UTF-8 jako b'…', jak repr(bytes).",
                    java: "Ciągi Javy i C#. Tylko czterocyfrowe \\uXXXX, więc powyżej U+FFFF zapisuje dwie jednostki zastępcze.",
                    properties:
                        "Pliki Java .properties (native2ascii). Zamienia na \\uXXXX tylko znaki spoza ASCII, a resztę zostawia bez zmian.",
                    c: "Ciągi C i C++. Zapisuje bajty UTF-8 jako \\xHH (z opcją „Postać” ósemkowo jako \\ooo).",
                    css: "\\ i cyfry szesnastkowe w CSS (od jednej do sześciu cyfr). Dodaje jedną spację, by sekwencja nie zlała się z następnym znakiem.",
                    "percent-u":
                        "To samo co escape() w dawnym JavaScripcie. Stara funkcja, która została tylko w aneksie standardu (Annex B).",
                    regex: "Wstawia \\ przed znakami, które mają znaczenie w wyrażeniach regularnych, aby dopasowywały tylko same siebie.",
                    shell: "Ujmuje tekst w apostrofy powłoki POSIX. ' wewnątrz zapisuje jako '\"'\"'.",
                    sql: "'…' z SQL. ' wewnątrz zapisuje jako ''. Wyłącz „Otaczaj cudzysłowami”, aby zapisać tylko zawartość.",
                    csv: 'RFC 4180. Gdy pole zawiera przecinek, cudzysłów lub koniec wiersza, ujmuje je w "…" i zapisuje " jako "".',
                },
            },
        },
        mail: {
            title: "Kodowania poczty e-mail",
            text: {
                summary: [
                    "Poczta e-mail powstała z myślą o przesyłaniu wyłącznie 7-bitowego tekstu ASCII. Dlatego, aby wysłać treść lub temat po koreańsku albo w innym tekście spoza ASCII, trzeba go opakować w ASCII, a MIME określił, jak to zrobić — treść w Base64 lub Quoted-Printable, nagłówki takie jak temat jako słowa zakodowane w postaci =?UTF-8?B?…?=.",
                    "Quoted-Printable pasuje do tekstu w większości angielskiego. Zostawia znaki ASCII bez zmian i tylko pozostałe bajty zapisuje jako =XX, więc ludzie nadal mogą go czytać. UTF-7 to dawny sposób zapisu znaków Unicode w ASCII, a IMAP zapisuje nazwy skrzynek jego odmianą.",
                ],
                facts: [
                    {
                        label: "Quoted-Printable",
                        value: "=XX — trzy znaki na bajt, wiersze najwyżej 76-znakowe, = na końcu wiersza oznacza jego kontynuację",
                    },
                    { label: "Słowo zakodowane", value: "=?…?B?…?= lub =?…?Q?…?= — każde najwyżej 75 znaków" },
                    { label: "UTF-7", value: "Zaczyna się od +, zapisuje UTF-16 w Base64, kończy się -" },
                    { label: "IMAP UTF-7", value: "Zaczyna się od &, zamiast / z Base64 używa , — sam & to &-" },
                    { label: "Standard", value: "RFC 2045 · 2047 (1996) · RFC 2152 (1997) · RFC 3501 (2003)" },
                ],
                diagram:
                    "Jak Quoted-Printable i UTF-7 zapisują po kolei zmieniane znaki próbki. QP zapisuje =XX dla każdego bajtu UTF-8 i zmienia samo = na =3D. UTF-7 zamienia znaki na UTF-16, zapisuje je w Base64 i ujmuje w + i -. Przy konwersji całego tekstu kolejne znaki ujmuje się razem, więc wyniki w przykładach poniżej są krótsze.",
                how: [
                    {
                        title: "Quoted-Printable",
                        text: "Znaki ASCII od ! do ~ zostają bez zmian, z wyjątkiem =; pozostałe bajty stają się znakiem = i dwiema wielkimi cyframi szesnastkowymi. Spacja lub tabulator na końcu wiersza staje się =20 lub =09.",
                    },
                    {
                        title: "Łam wiersze",
                        text: "Wiersz dłuższy niż 76 znaków kończy się znakiem = i jest kontynuowany w następnym wierszu (miękki podział wiersza). Odczyt usuwa = i ten podział wiersza. Własne końce wierszy tekstu pozostają końcami wierszy; włącz „Binarnie”, aby także je zapisać jako bajty, np. =0D=0A.",
                    },
                    {
                        title: "Słowa zakodowane (tematy e-maili)",
                        text: "Tekst zapisuje się jako =?UTF-8?B?Base64?= lub =?UTF-8?Q?…?=. Słowo dłuższe niż 75 znaków dzieli się na kilka słów, nie dzieląc znaków. Q przypomina QP, ale zapisuje spację jako _.",
                    },
                    {
                        title: "UTF-7",
                        text: 'Litery, cyfry i niektóre symbole zostają bez zmian; pozostałe znaki są zamieniane na UTF-16, zapisywane w Base64 i ujmowane w + i -. Sam + to +-. Wyłącz „Zostawiaj znaki opcjonalne bez zmian”, aby ujmować także znaki opcjonalne, np. ! " #.',
                    },
                    {
                        title: "IMAP UTF-7",
                        text: "Ujmuje w & zamiast + i używa , zamiast / z Base64. Sam & to &-.",
                    },
                ],
                compare: {
                    columns: ["„안녕하세요”", "Zastosowanie"],
                    rows: {
                        "quoted-printable": ["=EC=95=88=EB=85=95=ED=95=98=EC=84=B8=EC=9A=94", "Treść e-maili"],
                        "mime-header": ["=?UTF-8?B?7JWI64WV7ZWY7IS47JqU?=", "Nagłówki e-maili — temat, nazwa nadawcy"],
                        utf7: ["+xUixVdVYwTjGlA-", "Dawna poczta e-mail"],
                        "imap-utf7": ["&xUixVdVYwTjGlA-", "Nazwy skrzynek IMAP"],
                    },
                },
                uses: "Treść e-maili (Quoted-Printable, Base64), tematy i nazwy nadawców (słowa zakodowane), nazwy załączników („Parametr MIME” w rodzinie kodowania URL) oraz nazwy skrzynek po koreańsku lub w innym tekście spoza ASCII na serwerach IMAP (zmodyfikowany UTF-7 dla IMAP).",
                pitfalls: [
                    "W Quoted-Printable = zawsze rozpoczyna sekwencję ucieczki. Znak = w tekście trzeba zapisać jako =3D, a = na końcu wiersza oznacza, że wiersz jest kontynuowany — nie jest znakiem.",
                    "Tekst w większości koreański rośnie w Quoted-Printable do trzech znaków na bajt, więc jest dłuższy niż w Base64 („안녕하세요” w tabeli poniżej).",
                    "Słów zakodowanych używa się tylko w nagłówkach. =?UTF-8?B?…?= w treści to zwykłe znaki.",
                    "UTF-7 zapisuje ten sam tekst różnie w zależności od tego, czy znaki opcjonalne zostają bez zmian. Przy porównywaniu ustaw tak samo „Zostawiaj znaki opcjonalne bez zmian”.",
                    "IMAP UTF-7 i UTF-7 mają podobne nazwy, ale nie odczytają siebie nawzajem (& i +, , i /).",
                ],
                notes: {
                    "quoted-printable":
                        "RFC 2045 §6.7. Włącz „Binarnie”, aby także końce wierszy zapisać jako bajty, np. =0D=0A.",
                    "mime-header":
                        "RFC 2047. „Kodowanie” pozwala wybrać B (Base64) lub Q (postać podobna do Quoted-Printable).",
                    utf7: "RFC 2152. Wyłącz „Zostawiaj znaki opcjonalne bez zmian”, aby także znaki opcjonalne ujmować w Base64.",
                    "imap-utf7": "Postać nazw skrzynek z RFC 3501 §5.1.3.",
                },
            },
        },
        compression: {
            title: "Kompresja",
            text: {
                summary: [
                    "Kompresja wyszukuje powtórzenia w bajtach i zmniejsza je do mniejszej liczby bajtów. Wynik to bajty, a nie tekst, więc to narzędzie pokazuje go szesnastkowo, a aby wysłać go jako tekst, potrzebne jest jeszcze jedno kodowanie, np. Base64 — na karcie Koduj skompresowany wynik można zachować jako krok i kodować dalej.",
                    "gzip, zlib (deflate) i raw deflate to te same skompresowane dane DEFLATE (RFC 1951), różniące się tylko otaczającym je nagłówkiem i stopką. Brotli (RFC 7932) to osobny format z wbudowanym stałym słownikiem.",
                ],
                facts: [
                    {
                        label: "gzip",
                        value: "10-bajtowy nagłówek + DEFLATE + CRC-32 i oryginalny rozmiar, 8 bajtów (RFC 1952)",
                    },
                    { label: "zlib (deflate)", value: "2-bajtowy nagłówek + DEFLATE + Adler-32, 4 bajty (RFC 1950)" },
                    { label: "raw deflate", value: "Tylko dane DEFLATE (RFC 1951)" },
                    { label: "Brotli", value: "RFC 7932 (2016) — Content-Encoding: br w HTTP, czcionki WOFF 2.0" },
                    { label: "Przeglądarka", value: "Brotli tylko tam, gdzie przeglądarka go obsługuje" },
                ],
                diagram:
                    "Rozmiary próbki skompresowanej raz i powtórzonej 50 razy. Krótki tekst nawet rośnie z powodu nagłówka i stopki (gzip zawsze dodaje 18 bajtów), a tekst z wieloma powtórzeniami bardzo się zmniejsza. Formaty, których ta przeglądarka nie obsługuje, są puste.",
                how: [
                    {
                        title: "Znajdź powtórzenia",
                        text: "Gdy ciąg bajtów, który już wystąpił, pojawia się ponownie, zapisuje się go jako „skopiuj tyle a tyle bajtów sprzed tylu a tylu bajtów”.",
                    },
                    {
                        title: "Krótkie kody dla częstych",
                        text: "Częste bajty i instrukcje kopiowania dostają krótkie ciągi bitów, rzadkie — długie (kodowanie Huffmana).",
                    },
                    {
                        title: "Nagłówek i stopka",
                        text: "gzip dodaje na początku 10 bajtów zaczynających się od 1f 8b, a na końcu CRC-32 i oryginalny rozmiar, 8 bajtów. zlib dodaje 2 bajty na początku i Adler-32, 4 bajty, na końcu; raw deflate nie dodaje nic. Rozmiary próbki — 34, 22 i 16 bajtów — różnią się właśnie o tyle.",
                    },
                    {
                        title: "Odwracanie",
                        text: "Jeśli skompresowane bajty są uszkodzone lub ucięte albo po nich następują inne bajty, zgłaszany jest błąd.",
                    },
                ],
                compare: {
                    columns: ["Na początku", "Na końcu", "Zastosowanie"],
                    rows: {
                        gzip: [
                            "10 bajtów (1f 8b …)",
                            "CRC-32 i oryginalny rozmiar, 8 bajtów",
                            "Pliki .gz, gzip w HTTP",
                        ],
                        deflate: ["2 bajty", "Adler-32, 4 bajty", "deflate w HTTP, deflate w CompressionStream"],
                        "deflate-raw": ["Brak", "Brak", "Wnętrze plików ZIP, żądania SAML"],
                        brotli: ["Brak", "Brak", "br w HTTP, czcionki WOFF 2.0"],
                    },
                },
                uses: "Dokumenty wysyłane przez serwery WWW (Content-Encoding w HTTP), pliki .gz i .zip oraz wartości takie jak SAML, które są kompresowane, a potem przechodzą przez Base64 i kodowanie URL, aby trafić do adresu URL.",
                pitfalls: [
                    "Krótkie dane po kompresji rosną — jak w pierwszym wierszu rysunku powyżej.",
                    "Nazwa „deflate” oznacza dwie rzeczy. deflate w HTTP i CompressionStream to postać z nagłówkiem zlib, a raw deflate nie ma nagłówka. Nie odczytają siebie nawzajem.",
                    "Skompresowane bajty to nie tekst. Skopiowane jako tekst ulegają uszkodzeniu, więc przepuszcza się je przez kodowanie takie jak Base64.",
                    "Obsługa Brotli różni się między przeglądarkami. Tam, gdzie ta przeglądarka go nie obsługuje, narzędzie pokazuje „Ta przeglądarka tego nie obsługuje”.",
                ],
                notes: {
                    gzip: "RFC 1952. Wynik zaczyna się od 1f 8b.",
                    deflate: "Postać zlib z RFC 1950 — taka sama jak deflate w CompressionStream.",
                    "deflate-raw": "Tylko dane DEFLATE z RFC 1951 — bez nagłówka i stopki.",
                    brotli: "RFC 7932. Działa tylko tam, gdzie przeglądarka go obsługuje.",
                },
            },
        },
    },
};
