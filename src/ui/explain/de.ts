import type { Explanation } from "./table";

export const de: Explanation = {
    labels: {
        list: "Seiten der Erklärungen",
        facts: "Auf einen Blick",
        diagram: "In Bildern",
        how: "So funktioniert es",
        compare: "Im Vergleich",
        encoding: "Kodierung",
        uses: "Wo es verwendet wird",
        pitfalls: "Häufige Fehler",
        members: "Kodierungen dieser Familie",
        examples:
            "Das Beispiel unter jeder Kodierung ist der Beispieltext oben, kodiert mit den Standardeinstellungen. Kodierungen, die mit Bytes arbeiten, wandeln den Text zuerst in UTF-8-Bytes um. Zeichnung und Beispiele werden direkt auf dieser Seite berechnet.",
        bytes: "{size} Byte – hexadezimal angezeigt",
        useIt: "Im Tab „Kodieren“ anzeigen",
        kinds: {
            bytes: "Arbeitet mit Bytes",
            text: "Arbeitet mit Zeichen",
            compression: "Komprimierung",
        },
        drawing: {
            sample: "Beispieltext",
            bytes: "Bytes",
            bits: "Bits",
            groups: "{width}-Bit-Gruppen",
            value: "Wert",
            letter: "Zeichen",
            block: "Block {index} von {total}",
            skipped: "{count} dazwischen ausgelassen, genauso berechnet",
            filled: "Mit 0 aufgefüllte Bits",
            padding: "Padding-Zeichen",
            parts: {
                hrp: "Menschenlesbarer Teil",
                separator: "Trennzeichen",
                data: "Daten",
                checksum: "Prüfsumme",
                header: "Zeile begin",
                length: "Längenzeichen",
                end: "Schlusszeilen",
            },
            whole: "Ganze Eingabe – {count} Byte",
            first: "Erste 4 Byte",
            number: "Als eine Zahl (dezimal)",
            digits: "Ziffern zur Basis {base} und ihre Zeichen",
            char: "Zeichen",
            codepoint: "Codepoint",
            utf8: "UTF-8-Bytes",
            unchanged: "Zeichen, die keine Kodierung ändert",
            failed: "Nicht darstellbar",
            basic: "ASCII-Zeichen",
            others: "Andere Zeichen",
            delimiter: "Trennzeichen",
            tail: "Positionen und Werte der anderen Zeichen",
            prefix: "IDNA-Präfix",
            input: "Vor der Komprimierung",
            once: "Beispieltext einmal – {size} Byte",
            repeated: "Beispieltext {count}-mal wiederholt – {size} Byte",
            size: "{size} Byte",
            unsupported: "Dieser Browser unterstützt das nicht",
        },
    },
    overview: {
        title: "Was Kodierung ist",
        intro: [
            "Eine Kodierung schreibt Daten nach festen Regeln in einer anderen Form. Die Regeln sind öffentlich, also kann jeder sie zurückverwandeln (dekodieren). Sie verbirgt und schützt nichts – ein Passwort oder Token, das in Base64 umgewandelt wurde, ist nicht geschützt.",
            "Kodierung ist nötig, weil jeder Ort, den Daten durchlaufen, nur bestimmte Zeichen zulässt. Eine URL kann Leerzeichen und koreanische Zeichen nicht direkt aufnehmen, HTML liest < als Beginn eines Tags, und alte E-Mail transportiert nur 7-Bit-Zeichen. Eine Kodierung verpackt Daten so, dass sie solche Orte passieren können, und die Empfangsseite dekodiert sie, um die ursprünglichen Daten zurückzubekommen.",
        ],
        kindsTitle: "Drei Arten",
        kinds: {
            bytes: "Base64, Hexadezimal, URL-Kodierung und Quoted-Printable arbeiten mit Bytes. Eingegebener Text wird zuerst über einen Zeichensatz in Bytes umgewandelt, und diese Bytes werden kodiert. Ein anderer Zeichensatz ergibt also ein anderes Ergebnis – das koreanische Zeichen „안“ ist in UTF-8 drei Byte lang, EC 95 88, in EUC-KR zwei, BE C8. Auch das Ergebnis der Dekodierung sind Bytes, und es muss kein Text sein (ein Bild, komprimierte Daten).",
            text: "HTML-Entitäten, die Escape-Sequenzen von Programmiersprachen, Punycode und Codepoints arbeiten mit Zeichen. Sie schreiben Zeichen in anderer Form, ohne den Umweg über Bytes, daher spielt der Zeichensatz keine Rolle – „안“ (U+C548) lässt sich in HTML als &#xC548; oder &#50504; schreiben und in einem JSON-String als \\uC548.",
            compression:
                "gzip, deflate und Brotli verkleinern Bytes zu weniger Bytes. Das Ergebnis sind Bytes, kein Text; um es dorthin zu bringen, wo nur Text durchkommt, braucht es eine weitere Kodierung wie Base64.",
        },
        adviceTitle: "Was wofür",
        advice: {
            url: {
                title: "Text in einen Teil einer URL einfügen",
                text: "Text innerhalb einer URL, etwa ein Suchbegriff oder ein Parameterwert, braucht URL-Kodierung. Leerzeichen, koreanische Zeichen und Zeichen, die in einer URL eine Bedeutung haben, wie & = ? /, werden zu %XX.",
            },
            binary: {
                title: "Binärdaten dorthin bringen, wo nur Text durchkommt",
                text: "Für Binärdaten wie ein Bild oder einen Schlüssel in JSON, XML, E-Mail oder einer Konfigurationsdatei ist Base64 die übliche Wahl. Die Größe wächst auf etwa 4/3.",
            },
            address: {
                title: "Binärdaten in eine URL oder einen Dateinamen einfügen",
                text: "Base64URL verwendet - und _ statt + und / und passt so unverändert in URLs und Dateinamen. JWT verwendet diese Form.",
            },
            html: {
                title: "Text in HTML unverändert anzeigen",
                text: 'In HTML-Entitäten umgewandelt, erscheinen Zeichen wie < > & " als sie selbst, statt als Tags gelesen zu werden.',
            },
            code: {
                title: "Text in einen String in Code oder JSON einfügen",
                text: "Anführungszeichen, Backslashes und Zeilenumbrüche werden als Escape-Sequenzen der jeweiligen Sprache geschrieben. Die Regeln unterscheiden sich je nach Sprache etwas – daher die Sprache wählen, in der der Code geschrieben ist.",
            },
            people: {
                title: "Bytes lesen und vergleichen",
                text: "Hexadezimal schreibt jedes Byte als zwei Zeichen, leicht zu lesen und zu vergleichen. Ein Hex-Dump zeigt zusätzlich Offsets und Zeichen.",
            },
            size: {
                title: "Daten verkleinern",
                text: "Komprimierung wirkt am besten bei langen Daten mit vielen Wiederholungen. Kurzer Text kann durch den Header sogar wachsen. Das Ergebnis sind Bytes; um es als Text zu senden, geht es durch Base64.",
            },
        },
        notTitle: "Was keine Kodierung ist",
        not: [
            "Ein Hash (etwa SHA-256) erzeugt einen Fingerabdruck der Daten. Vom Fingerabdruck führt kein Weg zurück zu den Daten, also gibt es kein Dekodieren.",
            "Verschlüsselung verändert Daten so, dass nur jemand mit dem Schlüssel sie zurückverwandeln kann. Eine Kodierung kann jeder zurückverwandeln, ohne Schlüssel.",
        ],
    },
    families: {
        base64: {
            title: "Base64",
            text: {
                summary: [
                    "Base64 schreibt Bytes mit 64 Zeichen: A–Z, a–z, 0–9, + und /. So kommen beliebige Bytes dorthin, wo nur Text durchkommt – E-Mail, JSON, URLs –, und es ist die am weitesten verbreitete Byte-Kodierung. Der Standard ist RFC 4648.",
                    "64 ist 2⁶, also trägt jedes Zeichen genau 6 Bit. Drei Byte (24 Bit) werden zu vier Zeichen, die Größe wächst also auf etwa 4/3.",
                ],
                facts: [
                    { label: "Zeichen", value: "64 Zeichen A–Z · a–z · 0–9 · + · /, Padding =" },
                    { label: "Blöcke", value: "3 Byte (24 Bit) → 4 Zeichen" },
                    { label: "Größe", value: "n Byte → 4 × ⌈n ÷ 3⌉ Zeichen, etwa 1,33×" },
                    { label: "Standard", value: "RFC 4648 (2006)" },
                ],
                diagram:
                    "Der erste und der letzte 3-Byte-Block der UTF-8-Bytes des Beispieltexts. Die 24 Bit werden in vier Gruppen zu 6 Bit geteilt, und jeder Wert (0–63) wählt ein Zeichen. Ist der letzte Block kürzer als 3 Byte, werden 0-Bits ergänzt (schraffiert), um die Zeichen zu bilden, und = füllt auf vier auf.",
                how: [
                    {
                        title: "Je 3 Byte nehmen",
                        text: "Die Bytes vom Anfang an zu je drei (24 Bit) gruppieren.",
                    },
                    {
                        title: "In 6 Bit teilen",
                        text: "Die 24 Bit in vier Gruppen zu 6 teilen. Sechs Bit sind eine Zahl von 0–63.",
                    },
                    {
                        title: "In Zeichen umwandeln",
                        text: "0–25 werden zu A–Z, 26–51 zu a–z, 52–61 zu 0–9, 62 zu + und 63 zu /. Beispiel: foo ist 66 6F 6F → 011001 100110 111101 101111 → 25 · 38 · 61 · 47 → Zm9v.",
                    },
                    {
                        title: "Das Ende auffüllen",
                        text: "Ist der letzte Block 1 Byte lang, folgt == auf zwei Zeichen; sind es 2 Byte, folgt = auf drei – so entstehen vier Zeichen. f ist Zg==, fo ist Zm8=.",
                    },
                    {
                        title: "Zeilen umbrechen",
                        text: "E-Mail (MIME) hält Zeilen bei höchstens 76 Zeichen (RFC 2045), Zertifikats- und Schlüsseldateien (PEM) brechen alle 64 Zeichen um (RFC 7468). Das wählt die Option „Zeilenlänge“. Beim Dekodieren werden Zeilenumbrüche und Leerzeichen übersprungen.",
                    },
                ],
                compare: {
                    columns: ["Zeichen 62 · 63", "Padding =", "Davor"],
                    rows: {
                        base64: ["+ /", "Angefügt", "Nichts"],
                        base64url: ["- _", "Standardmäßig weggelassen", "Nichts"],
                        "data-uri": ["+ /", "Angefügt", "data:…;base64,"],
                        "basic-auth": ["+ /", "Angefügt", "Basic"],
                    },
                },
                uses: "E-Mail-Anhänge (MIME), Zertifikate und Schlüssel (PEM), direkt in HTML oder CSS eingebettete Bilder (data:-URIs), HTTP-Basic-Authentifizierung, JWT (Base64URL) sowie Binärdaten in JSON oder Konfigurationsdateien.",
                pitfalls: [
                    "Base64 ist keine Verschlüsselung. Benutzername und Passwort der Basic-Authentifizierung sind nur in Base64 geschrieben, also kann sie jeder lesen – nur über HTTPS senden.",
                    "Base64 und Base64URL unterscheiden sich nur in den Zeichen 62 und 63 (+ / und - _). In den Decoder der jeweils anderen Form gegeben, scheitert das Dekodieren an genau diesem Zeichen.",
                    "Das = am Ende ist Padding, damit die Länge aufgeht. Base64URL lässt es oft weg (JWT ebenso). Dieses Tool liest beides, mit und ohne =.",
                    "In Base64 umgewandelter Text hängt vom Zeichensatz ab. „안녕“ (koreanisch für „Hallo“) ist in UTF-8 7JWI64WV und in EUC-KR vsiz5w==. Sieht dekodierter Text verstümmelt aus, einen anderen Zeichensatz versuchen.",
                    "btoa() des Browsers wirft bei Zeichen außerhalb von Latin-1 (etwa koreanischen Zeichen) einen Fehler. Der Text muss zuerst in UTF-8-Bytes umgewandelt werden.",
                ],
                notes: {
                    base64: "Das Standardalphabet aus RFC 4648 §4. Fügt das Padding = an und lässt eine Zeilenlänge wählen (MIME 76 Zeichen, PEM 64).",
                    base64url:
                        "RFC 4648 §5. Verwendet - _ statt + /, damit es unverändert in URLs und Dateinamen passt. Padding wird standardmäßig weggelassen.",
                    "data-uri":
                        "RFC 2397. Bringt eine ganze Datei in eine URL, in der Form data:…;base64,…. Passt direkt in <img src> von HTML oder in CSS.",
                    "basic-auth":
                        "RFC 7617. Der HTTP-Authentifizierungs-Header, der user:password in Base64 schreibt. Wandelt den eingegebenen Text unverändert in Base64 um und setzt Basic davor.",
                },
            },
        },
        base32: {
            title: "Base32",
            text: {
                summary: [
                    "Base32 schreibt Bytes mit 32 Zeichen. Die Standardzeichen sind nur die Großbuchstaben A–Z und die Ziffern 2–7, daher übersteht es Orte, die Groß- und Kleinschreibung ignorieren, und lässt sich leichter vorlesen oder aufschreiben als Base64. Dafür trägt jedes Zeichen nur 5 Bit, und das Ergebnis ist etwa 1,6-mal so lang wie das Original.",
                    "RFC 4648 definiert das Standardalphabet (§6) und Base32hex (§7), das mit 0–9 beginnt, damit sortierte Ergebnisse die Reihenfolge der ursprünglichen Bytes behalten. Crockford Base32 und z-base-32, die leicht verwechselbare Zeichen weglassen, sind eigens für Menschen gemachte Varianten.",
                ],
                facts: [
                    { label: "Zeichen", value: "32 Zeichen A–Z · 2–7, Padding =" },
                    { label: "Blöcke", value: "5 Byte (40 Bit) → 8 Zeichen" },
                    { label: "Größe", value: "n Byte → 8 × ⌈n ÷ 5⌉ Zeichen, etwa 1,6×" },
                    { label: "Groß-/Kleinschreibung", value: "Wird beim Lesen ignoriert" },
                    { label: "Standard", value: "RFC 4648 §6 · §7 (2006)" },
                ],
                diagram:
                    "Der erste und der letzte 5-Byte-Block der Bytes des Beispieltexts. Die 40 Bit werden in acht Gruppen zu 5 geteilt, und jeder Wert (0–31) wählt ein Zeichen. Ist der letzte Block kürzer, werden 0-Bits ergänzt, um die Zeichen zu bilden, und = füllt auf acht auf.",
                how: [
                    {
                        title: "Je 5 Byte nehmen",
                        text: "40 ist die kleinste Zahl, die sowohl durch 8 als auch durch 5 teilbar ist, also ergeben 5 Byte genau acht Zeichen.",
                    },
                    {
                        title: "In 5 Bit teilen",
                        text: "Die 40 Bit in acht Gruppen zu 5 teilen. Fünf Bit sind eine Zahl von 0–31.",
                    },
                    {
                        title: "In Zeichen umwandeln",
                        text: "Der Standard schreibt 0–25 als A–Z und 26–31 als 2–7. Base32hex schreibt 0–9 als 0–9 und 10–31 als A–V.",
                    },
                    {
                        title: "Das Ende auffüllen",
                        text: "Ist der letzte Block 1, 2, 3 oder 4 Byte lang, folgen auf 2, 4, 5 oder 7 Zeichen 6, 4, 3 oder 1 = – so entstehen acht Zeichen. f ist MY======.",
                    },
                    {
                        title: "Beim Lesen",
                        text: "Groß- und Kleinbuchstaben gelten als gleich, Leerzeichen und Zeilenumbrüche werden übersprungen. Auch ohne = wird gelesen.",
                    },
                ],
                compare: {
                    columns: ["Zeichen", "Padding", "Unterschied"],
                    rows: {
                        base32: ["A–Z 2–7", "=", "Standard"],
                        base32hex: [
                            "0–9 A–V",
                            "=",
                            "Sortierte Ergebnisse behalten die Reihenfolge der ursprünglichen Bytes",
                        ],
                        "base32-crockford": [
                            "0–9 und A–Z ohne I L O U",
                            "Keins",
                            "Liest O als 0 und I, L als 1, überspringt -",
                        ],
                        zbase32: [
                            "Kleinbuchstaben und Ziffern ohne 0 l v 2",
                            "Keins",
                            "Umsortiert, sodass gut lesbare Zeichen dort stehen, wo sie am häufigsten vorkommen",
                        ],
                    },
                },
                uses: "Geheime Schlüssel für Apps zur Zwei-Faktor-Authentifizierung (OTP) – das Secret in einer otpauth://-URI ist Base32. NSEC3-Einträge in DNSSEC (Base32hex), Dateinamen, bei denen Groß- und Kleinschreibung ignoriert wird, Codes, die vorgelesen oder aufgeschrieben werden.",
                pitfalls: [
                    "Base32 und Base32hex haben verschiedene Alphabete und können einander nicht lesen. Dieselben Bytes werden zu 5SKY… und TIAO… (siehe die Beispiele unten).",
                    "OTP-Schlüssel werden ohne = geschrieben (das Key-URI-Format von Google Authenticator schreibt vor, es wegzulassen). Viele Apps zeigen sie in Vierergruppen – dieses Tool überspringt Leerzeichen und liest sie ohne =.",
                    "Dieses Tool fügt die Prüfzeichen von Crockford Base32 (* ~ $ = U) weder an, noch liest es sie.",
                    "z-base-32 verwendet nur Kleinbuchstaben. In Großbuchstaben geschrieben, lässt es sich nicht lesen.",
                ],
                notes: {
                    base32: "Das Standardalphabet aus RFC 4648 §6. Fügt das Padding = an, das sich mit „Padding (=)“ weglassen lässt.",
                    base32hex:
                        "RFC 4648 §7. Verwendet 0–9 und A–V, daher behalten sortierte Ergebnisse die Reihenfolge der ursprünglichen Bytes.",
                    "base32-crockford":
                        "Das Alphabet von Douglas Crockford. Lässt I L O U weg, liest O als 0 und I, L als 1 und überspringt Bindestriche (-). Kein Padding.",
                    zbase32:
                        "Ein Alphabet, das Zooko O'Whielacronx für Menschen leicht lesbar gemacht hat (2002). Lässt 0 l v 2 weg und wird in Kleinbuchstaben geschrieben. Kein Padding.",
                },
            },
        },
        radix: {
            title: "Base58 · Base62 · Base36",
            text: {
                summary: [
                    "Diese Familie liest alle Bytes als eine große Zahl und schreibt sie zur Basis 58, 62 oder 36. Anders als Base64 und Base32, die je 3 oder 5 Byte zerlegen, hat sie keine Blöcke und damit kein Padding, und das Ergebnis besteht nur aus Ziffern und Buchstaben – ein Doppelklick markiert alles, und es passt unverändert in URLs und Dateinamen.",
                    "Mit Base58 schreibt Bitcoin Adressen; es lässt + / und leicht verwechselbare Zeichen weg – 0 (Null), O (großes O), I (großes i), l (kleines L). Base58Check hängt einen 4-Byte-Prüfwert an, um Kopierfehler zu erkennen. Base62 und Base36 haben keinen Standard, daher kann die Reihenfolge ihrer Zeichen von Programm zu Programm abweichen.",
                ],
                facts: [
                    { label: "Einheit", value: "Die ganze Eingabe ist eine Zahl" },
                    { label: "Größe", value: "Base58 etwa 1,37× · Base62 etwa 1,34× · Base36 etwa 1,55×" },
                    {
                        label: "Führende Null-Bytes",
                        value: "Jedes wird zum ersten Zeichen des Alphabets (1 in Base58, 0 in Base62 und Base36)",
                    },
                    {
                        label: "Prüfwert",
                        value: "Nur Base58Check – die ersten 4 Byte von zweifach angewandtem SHA-256",
                    },
                    { label: "Standard", value: "Bitcoins Implementierung für Base58, keiner für Base62 und Base36" },
                ],
                diagram:
                    "Base58 des Beispieltexts: Alle Bytes als eine Zahl gelesen, immer wieder durch 58 geteilt und die Reste als Ziffern zur Basis 58 geschrieben. Der Wert jeder Ziffer (0–57) ist eine Position im Alphabet 123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz, und das Zeichen dort ist das Ergebnis – Wert 0 ist 1, Wert 57 ist z.",
                how: [
                    {
                        title: "Als eine Zahl lesen",
                        text: "Die Bytes als Ziffern zur Basis 256 behandeln und zu einer Zahl zusammenfügen. n Byte ergeben eine Zahl mit 8n Bit.",
                    },
                    {
                        title: "Die Basis wechseln",
                        text: "Diese Zahl wird immer wieder durch 58 (oder 62, 36) geteilt; die gesammelten Reste sind ihre Ziffern zu dieser Basis. Da die ganze Eingabe immer wieder geteilt wird, wächst die Zeit mit dem Quadrat der Länge – dieses Tool nimmt bis zu 8192 Byte an.",
                    },
                    {
                        title: "In Zeichen umwandeln",
                        text: "Jede Ziffer wird als das Zeichen an dieser Position im Alphabet geschrieben. Bitcoins Base58-Alphabet ist 1–9, dann Großbuchstaben ohne I und O, dann Kleinbuchstaben ohne l.",
                    },
                    {
                        title: "Führende Null-Bytes behalten",
                        text: "Beim Umwandeln in eine Zahl verschwinden führende Null-Bytes (so wie 007 und 7 dieselbe Zahl sind). Deshalb bekommt jedes führende Null-Byte ein eigenes erstes Zeichen des Alphabets – 00 00 61 62 63 ist in Base58 11ZiCa.",
                    },
                    {
                        title: "Den Prüfwert anhängen (Base58Check)",
                        text: "Die ersten 4 Byte von zweifach angewandtem SHA-256 an die Bytes anhängen und dann alles in Base58 schreiben. Beim Lesen wird der Prüfwert neu berechnet; stimmt er nicht, wird ein Prüfsummenfehler gemeldet.",
                    },
                ],
                compare: {
                    columns: ["Basis", "Alphabet", "Standard"],
                    rows: {
                        base58: [
                            "58",
                            "1–9 A–Z a–z ohne 0 O I l (unter „Alphabet“ auch die Reihenfolgen von Flickr und Ripple)",
                            "Bitcoin",
                        ],
                        base58check: ["58", "Wie Base58, mit einem 4-Byte-Prüfwert am Ende", "Bitcoin"],
                        base36: ["36", "0–9 a–z (auch in Großbuchstaben)", "Keiner"],
                        base62: ["62", "0–9 A–Z a–z", "Keiner"],
                        "base-custom": [
                            "Die Anzahl der angegebenen Zeichen",
                            "Ein eigenes – standardmäßig A–Z",
                            "Keiner",
                        ],
                    },
                },
                uses: "Ältere Bitcoin-Adressen sind Base58 mit einem Prüfwert aus zweifach angewandtem SHA-256 (wie BIP 173 sie beschreibt). Base62 und Base36 dienen für kurze IDs, Schlüssel und Kurzlinks, die nur aus Buchstaben und Ziffern bestehen dürfen.",
                pitfalls: [
                    "Derselbe Name mit anderem Alphabet ergibt ein anderes Ergebnis. Base58 gibt es mit den Alphabeten von Bitcoin, Flickr und Ripple, und Base62 und Base36 haben keinen Standard, daher kann ihre Reihenfolge von anderen Programmen abweichen.",
                    "Führende Null-Bytes eigens zu schreiben, ist die Regel von Bitcoin und der Bibliothek base-x. Ein Programm, das nur die Basis einer großen Zahl wechselt, verliert führende Null-Bytes.",
                    "Die Länge des Ergebnisses folgt nicht allein aus der Länge der Eingabe. Bei gleicher Anzahl Bytes kann eine kleinere Zahl ein Zeichen kürzer sein.",
                    "Groß- und Kleinbuchstaben unterscheiden sich, was Aufschreiben und Vorlesen erschwert. Das ist einer der Gründe, warum Bitcoin neue Adressen auf Bech32 umgestellt hat (BIP 173).",
                    "Für lange Daten eignet es sich nicht. Da die ganze Eingabe immer wieder geteilt wird, wird es mit dem Quadrat der Länge langsamer.",
                ],
                notes: {
                    base58: "Das Alphabet von Bitcoin. „Alphabet“ wählt das Alphabet von Flickr oder Ripple.",
                    base58check:
                        "Hängt die ersten 4 Byte von zweifach angewandtem SHA-256 an die Bytes an und schreibt sie in Base58. Es wird kein Versionsbyte hinzugefügt – der Prüfwert kommt an die Bytes genau so, wie sie eingegeben wurden.",
                    base36: "0–9 und a–z. „Groß-/Kleinschreibung“ schreibt es in Großbuchstaben; beim Lesen spielt die Schreibung keine Rolle.",
                    base62: "In der Reihenfolge 0–9, A–Z, a–z. Groß- und Kleinschreibung zählt.",
                    "base-custom":
                        "Das Alphabet wird selbst eingegeben. Seine Anzahl Zeichen ist die Basis – das Standardalphabet A–Z ergibt Basis 26.",
                },
            },
        },
        base85: {
            title: "Base85 · basE91 · Base45",
            text: {
                summary: [
                    "Diese Familie fasst Bytes zu Blöcken fester Größe zusammen, liest jeden Block als eine Zahl und schreibt ihn als einige Ziffern zur Basis 85, 91 oder 45. Vier Byte (2³² Werte) passen in fünf Ziffern zur Basis 85 (85⁵ Werte, mehr als 2³²), daher schreibt Base85 4 Byte als fünf Zeichen – 1,25×, weniger als die 1,33× von Base64.",
                    "Ascii85 stammt aus dem Programm btoa und wird in PostScript und PDF verwendet; Z85 ist die Form von ZeroMQ, deren Zeichen so geändert sind, dass sie in Strings im Code passen; und das Alphabet aus RFC 1924 ist das Base85, das git und Python verwenden. basE91 schreibt je 13 oder 14 Bit als zwei Ziffern zur Basis 91, um kleiner zu werden, und Base45 schreibt 2 Byte als drei der 45 Zeichen des alphanumerischen Modus von QR-Codes.",
                ],
                facts: [
                    {
                        label: "Blöcke",
                        value: "Ascii85 · Z85 · RFC 1924: 4 Byte → 5 Zeichen / Base45: 2 Byte → 3 Zeichen / basE91: 13 oder 14 Bit → 2 Zeichen",
                    },
                    { label: "Größe", value: "Base85 1,25× · basE91 1,14–1,23× · Base45 1,5×" },
                    {
                        label: "Ascii85-Zeichen",
                        value: "Von ! (33) bis u (117), vier Null-Bytes als z, umschlossen von <~ ~>",
                    },
                    {
                        label: "Standard",
                        value: "RFC 9285 für Base45, ZeroMQ RFC 32 für Z85, Implementierungen für den Rest",
                    },
                ],
                diagram:
                    "Ascii85 der ersten 4 Byte des Beispieltexts, gelesen als eine 32-Bit-Zahl und geschrieben als fünf Ziffern zur Basis 85. Ascii85 schreibt den Wert d einer Ziffer als das Zeichen mit dem Code 33 + d – Wert 76 ist m, Zeichencode 109. Die übrigen Bytes werden ebenso je 4 verarbeitet, und das Ganze wird von <~ und ~> umschlossen.",
                how: [
                    {
                        title: "Je 4 Byte nehmen",
                        text: "Die Bytes zu je vier gruppieren und jede Gruppe als Zahl von 0–4294967295 lesen.",
                    },
                    {
                        title: "Fünf Ziffern zur Basis 85",
                        text: "Diese Zahl viermal durch 85 teilen, um fünf Ziffern zu erhalten. 85⁵ ist größer als 2³², also können fünf Ziffern beliebige 4 Byte darstellen.",
                    },
                    {
                        title: "In Zeichen umwandeln",
                        text: "Ascii85 schreibt den Wert d als das Zeichen mit dem Code 33 + d (von ! bis u); Z85 und RFC 1924 verwenden eigene Alphabete. Ascii85 verkürzt 4 Null-Bytes zum einzelnen Zeichen z.",
                    },
                    {
                        title: "Der letzte Block",
                        text: "Ist er kürzer als 4 Byte, wird er für die Berechnung mit 0 aufgefüllt, und für k Byte werden nur k + 1 Zeichen geschrieben. Z85 macht das nicht und nimmt nur Vielfache von 4 Byte an.",
                    },
                    {
                        title: "Base45",
                        text: "2 Byte als Zahl von 0–65535 lesen und als drei Ziffern zur Basis 45 schreiben, niedrigste Ziffer zuerst. Ein einzelnes letztes Byte wird zu zwei Ziffern (RFC 9285 §4).",
                    },
                    {
                        title: "basE91",
                        text: "Bits sammeln; ist der 13-Bit-Wert größer als 88, 13 Bit nehmen, sonst 14, und sie als zwei Ziffern zur Basis 91 schreiben. Da die genommene Menge von den Daten abhängt, hängt auch die Länge des Ergebnisses von ihnen ab.",
                    },
                ],
                compare: {
                    columns: ["Blöcke", "Größe", "Merkmale"],
                    rows: {
                        ascii85: [
                            "4 Byte → 5 Zeichen",
                            "1,25×",
                            "Umschlossen von <~ ~>, vier Null-Bytes als z, verwendet \" ' \\ < > &",
                        ],
                        z85: [
                            "4 Byte → 5 Zeichen",
                            "1,25×",
                            "Keine Anführungszeichen oder Backslashes, nur Vielfache von 4 Byte",
                        ],
                        base85: ["4 Byte → 5 Zeichen", "1,25×", "Alphabet aus RFC 1924 (git, Python)"],
                        base91: ["13 oder 14 Bit → 2 Zeichen", "1,14–1,23×", "91 Zeichen, ohne - \\ '"],
                        base45: [
                            "2 Byte → 3 Zeichen",
                            "1,5×",
                            "Die 45 Zeichen des alphanumerischen QR-Modus (mit Leerzeichen)",
                        ],
                    },
                },
                uses: "Binärdaten in PDF und PostScript (Ascii85), Binär-Patches von git (Alphabet aus RFC 1924) und die QR-Codes des digitalen COVID-Zertifikats der EU (Base45 – die komprimierten Daten werden in Base45 geschrieben und in den QR-Code gesetzt).",
                pitfalls: [
                    "Der Name Base85 umfasst mehrere Formen. Ascii85, Z85 und RFC 1924 schreiben dieselben Bytes mit anderen Zeichen und können einander nicht lesen – auch die drei Beispiele unten unterscheiden sich alle.",
                    "Z85 nimmt nur Vielfache von 4 Byte an. Die Länge passend zu machen, ist Sache des Schreibenden (ZeroMQ RFC 32). Der Beispieltext ist 14 Byte lang, daher scheitert das Z85-Beispiel.",
                    "Zu den Zeichen von Ascii85 gehören \" ' \\ < > &, daher braucht es in JSON, XML oder einem String im Code eine weitere Runde Maskierung. Deshalb ist Z85 entstanden.",
                    "Base45-Ergebnisse können Leerzeichen und % enthalten (das Beispiel unten hat welche). Außerhalb von QR-Codes, und vor allem in URLs, passt es nicht.",
                    "Für basE91 gibt es keine offiziellen Testwerte und nur wenige Implementierungen. Vor dem Datenaustausch prüfen, ob das andere Programm es liest.",
                ],
                notes: {
                    ascii85:
                        "4 Byte als fünf Zeichen. 85 Zeichen von ! bis u, vier Null-Bytes als z. „In <~ ~> einschließen“ ausschalten, um es ohne die Markierungen zu schreiben.",
                    z85: "ZeroMQ RFC 32. Die Zeichen wurden so gewählt, dass sie in Anführungszeichen im Code passen. Kodiert nur Vielfache von 4 Byte.",
                    base85: "Schreibt je 4 Byte mit dem Alphabet aus RFC 1924 (0–9 A–Z a–z und 23 Symbole). Wie b85encode von Python. RFC 1924 selbst, veröffentlicht am 1. April 1996, ist eine Methode, eine IPv6-Adresse als 128-Bit-Zahl zu schreiben.",
                    base91: "basE91 von Joachim Henke. Verwendet 91 der 94 druckbaren ASCII-Zeichen und lässt - \\ ' weg.",
                    base45: "RFC 9285. Schreibt 2 Byte als drei der 45 Zeichen des alphanumerischen Modus von QR-Codes (0–9 A–Z Leerzeichen $ % * + - . / :).",
                },
            },
        },
        bech32: {
            title: "Bech32",
            text: {
                summary: [
                    "Bech32 wurde geschaffen, um die SegWit-Adressen von Bitcoin zu schreiben (die mit bc1 beginnen). Es besteht aus einem menschenlesbaren Teil (hrp), dem Trennzeichen 1, den Daten mit den Bytes in 5-Bit-Schritten und einer sechsstelligen Prüfsumme. Es mischt nie Groß- und Kleinschreibung und verwendet nur 32 Zeichen, ohne leicht verwechselbare, daher lässt es sich leicht aufschreiben, und die Prüfsumme erkennt Kopierfehler.",
                    "Bech32m ist eine Überarbeitung, die nur eine Konstante am Ende der Prüfsummenberechnung ändert (BIP 350). Bech32 hat eine Schwäche: Ist das letzte Zeichen p, besteht die Prüfsumme auch dann, wenn direkt davor q eingefügt oder gelöscht wird. Deshalb werden SegWit-Adressen ab Version 1 in Bech32m geschrieben.",
                ],
                facts: [
                    { label: "Aufbau", value: "Menschenlesbarer Teil + 1 + Daten + sechsstellige Prüfsumme" },
                    {
                        label: "Zeichen",
                        value: "qpzry9x8gf2tvdw0s3jn54khce6mua7l – 32 Zeichen, 0–9 a–z ohne 1 b i o",
                    },
                    { label: "Länge", value: "Insgesamt höchstens 90 Zeichen" },
                    { label: "Groß-/Kleinschreibung", value: "Alles klein oder alles groß – gemischt ist ungültig" },
                    { label: "Prüfsumme", value: "Erkennt immer bis zu vier falsche Zeichen" },
                    { label: "Standard", value: "BIP 173 · BIP 350" },
                ],
                diagram:
                    "Bech32 des Beispieltexts mit dem menschenlesbaren Teil „data“. Oben das Ergebnis in seinen Teilen; unten, wie der Datenteil aus den Bytes entsteht – die Bytes aneinandergereiht und alle 5 Bit geteilt, jeder Wert (0–31) als Zeichen des Bech32-Alphabets geschrieben. Die übrigen Bits werden mit 0 aufgefüllt, um ein weiteres Zeichen zu bilden, und es gibt kein Padding.",
                how: [
                    {
                        title: "Alle 5 Bit teilen",
                        text: "Die Bytes aneinanderreihen und vom Anfang an alle 5 Bit teilen. Die übrigen Bits werden mit 0 aufgefüllt. Die Bitreihenfolge ist dieselbe wie bei Base32; nur das Alphabet unterscheidet sich.",
                    },
                    {
                        title: "In Zeichen umwandeln",
                        text: "Die Werte 0–31 als das Zeichen an dieser Position in qpzry9x8gf2tvdw0s3jn54khce6mua7l schreiben. Wert 0 ist q.",
                    },
                    {
                        title: "Die Prüfsumme anhängen",
                        text: "Über den menschenlesbaren Teil und die Daten eine Prüfsumme mit einem BCH-Code berechnen und sechs Zeichen anhängen. Bech32m verknüpft am Ende per XOR mit der Konstante 0x2bc830a3 statt mit 1.",
                    },
                    {
                        title: "Den Anfang davorsetzen",
                        text: "Den menschenlesbaren Teil (bc oder tb bei Bitcoin) und das Trennzeichen 1 davorsetzen. Der menschenlesbare Teil kann selbst 1 enthalten, daher gilt beim Lesen die letzte 1 als Trennzeichen.",
                    },
                ],
                compare: {
                    columns: ["Prüfsummenkonstante", "Verwendung"],
                    rows: {
                        bech32: ["1", "SegWit-Adressen der Version 0 (bc1q…)"],
                        bech32m: ["0x2bc830a3", "SegWit-Adressen ab Version 1"],
                    },
                },
                uses: "SegWit-Adressen von Bitcoin. Dekodiert dieses Tool eine Bitcoin-Adresse, deren menschenlesbarer Teil bc, tb oder bcrt ist, zeigt es die Witness-Version gesondert an.",
                pitfalls: [
                    "Bech32 und Bech32m unterscheiden sich nur in der Prüfsumme. Bei gleichen Daten ändern sich nur die letzten sechs Zeichen (die beiden Ergebnisse in den Beispielen unten), und wird das eine als das andere gelesen, schlägt die Prüfsumme fehl.",
                    "Die Daten einer Bitcoin-Adresse sind nicht die Bytes, wie sie sind. Ihr erstes Zeichen ist die Witness-Version (0–16), danach folgt das Programm – dieses Tool erkennt diese Form und zeigt die Version gesondert an.",
                    "Gemischte Groß- und Kleinschreibung ist ungültig. Ganz in Großbuchstaben in einen QR-Code gesetzt, nutzt es den alphanumerischen Modus und wird kleiner.",
                    "Über insgesamt 90 Zeichen hinaus lässt es sich nicht schreiben. Mit dem menschenlesbaren Teil data können die Daten bis zu 49 Byte lang sein.",
                ],
                notes: {
                    bech32: "BIP 173. „Menschenlesbarer Teil“ ist anfangs data – für eine Bitcoin-Adresse ist es bc.",
                    bech32m: "BIP 350. Nur die Prüfsummenkonstante unterscheidet sich; der Rest ist wie bei Bech32.",
                },
            },
        },
        uu: {
            title: "uuencode · xxencode",
            text: {
                summary: [
                    "uuencode ist ein altes Verfahren, um Dateien per E-Mail oder über Usenet-Newsgroups zu versenden. Es wandelt Bytes in Zeichen um, die die Systeme unterwegs nicht beschädigen. Wie Base64 schreibt es 3 Byte als vier Zeichen zu 6 Bit, doch jedes Zeichen ist der Zeichencode des Werts plus 32, jede Zeile beginnt mit ihrer Anzahl Bytes, und das Ganze wird von einer Zeile begin und einer Zeile end umschlossen.",
                    "xxencode behält dieselbe Struktur und ändert nur die Zeichen, zu + - 0–9 A–Z a–z, damit sie über Systeme mit verschiedenen Zeichensätzen hinweg gleich bleiben, etwa ASCII und EBCDIC (IBM-Großrechner). Beide sind weitgehend dem Base64 von MIME gewichen.",
                ],
                facts: [
                    { label: "Blöcke", value: "3 Byte → 4 Zeichen" },
                    {
                        label: "Zeilen",
                        value: "Bis zu 45 Byte (60 Zeichen) pro Zeile, mit einem Längenzeichen davor",
                    },
                    {
                        label: "Zeichen",
                        value: "uuencode: der Zeichencode von Wert + 32 (Wert 0 ist `), xxencode: +-0–9A–Za–z",
                    },
                    { label: "Rahmen", value: "begin 644 Dateiname … ` … end" },
                    { label: "Standard", value: "POSIX für uuencode, keiner für xxencode" },
                ],
                diagram:
                    "Der Beispieltext in uuencode. Oben die Teile des Ergebnisses – die Zeile begin, das Längenzeichen mit der Anzahl Bytes der Zeile (32 + Bytes), die Daten, dann die Null-Byte-Zeile und die Zeile end. Unten, wie die Daten entstehen: 3 Byte werden in vier Gruppen zu 6 Bit geteilt, jede als das Zeichen geschrieben, dessen Code der Wert plus 32 ist. Ist der letzte Block kürzer, füllen Null-Bytes ihn auf und alle vier Zeichen werden geschrieben, und Wert 0 wird als ` statt als Leerzeichen geschrieben.",
                how: [
                    {
                        title: "Zeile begin",
                        text: "Mit einer Zeile beginnen, die begin, die Zugriffsrechte (644) und den Dateinamen enthält. „Zeilen begin und end“ ausschalten, um nur die Datenzeilen zu schreiben.",
                    },
                    {
                        title: "45 Byte pro Zeile",
                        text: "Die Bytes in Zeilen zu 45 teilen und jede Zeile mit dem Zeichen für ihre Anzahl Bytes plus 32 beginnen. 45 Byte ist M (77), daher beginnt in einer langen Datei jede Zeile mit M.",
                    },
                    {
                        title: "3 Byte als vier Zeichen",
                        text: "3 Byte in vier Gruppen zu 6 Bit teilen und jeden Wert (0–63) als das Zeichen mit dem Code Wert + 32 schreiben. POSIX erlaubt, Wert 0 (ein Leerzeichen) als ` zu schreiben, und dieses Tool schreibt `.",
                    },
                    {
                        title: "Schlusszeilen",
                        text: "Nach der letzten Datenzeile folgen eine Zeile mit null Bytes (ein einzelnes `) und die Zeile end.",
                    },
                    {
                        title: "xxencode",
                        text: "Dieselbe Struktur, mit dem Alphabet +-0123456789A–Za–z. Das Längenzeichen verwendet dasselbe Alphabet.",
                    },
                ],
                compare: {
                    columns: ["Zeichen für 0–63", "Längenzeichen einer 45-Byte-Zeile"],
                    rows: {
                        uuencode: ['Zeichencodes 32–95 (` ! " # … _), 0 als `', "M"],
                        xxencode: ["+ - 0–9 A–Z a–z", "h"],
                    },
                },
                uses: "Dateien, die über alte E-Mail und Usenet verschickt wurden. Das Base64 von MIME hat seinen Platz eingenommen, doch in alten Archiven und Unix-Werkzeugen begegnet es einem noch.",
                pitfalls: [
                    "Die Zeichen von uuencode umfassen viele Symbole, die auf Systemen, die Zeichensätze umwandeln (ASCII ↔ EBCDIC), beschädigt werden können. xxencode vermeidet das, indem es nur Buchstaben, Ziffern, + und - verwendet.",
                    "uuencode und Base64 teilen die Bits gleich, haben aber verschiedene Alphabete und können einander nicht lesen. Eine Zeile begin bedeutet uuencode oder xxencode.",
                    "POSIX kennt auch eine Base64-Form, die mit begin-base64 beginnt. Das uuencode dieses Tools schreibt nur die alte Form (begin … end).",
                ],
                notes: {
                    uuencode:
                        "Der historische Algorithmus von POSIX. Wert 0 wird als ` geschrieben. „Dateiname“ ändert den Namen in der Zeile begin.",
                    xxencode: "Die Struktur von uuencode mit dem Alphabet +-0–9A–Za–z. Es hat keinen Standard.",
                },
            },
        },
        numbers: {
            title: "Hexadezimal · Binär · Oktal · Dezimal",
            text: {
                summary: [
                    "Die einfachste Art, Bytes als Zahlen zu schreiben. Ein Byte ist eine Zahl von 0–255, braucht also zwei hexadezimale Ziffern, acht binäre, drei oktale oder eine bis drei dezimale. Eher eine Darstellung von Bytes als eine Kodierung – im Ergebnis lässt sich auf jedes Byte zeigen.",
                    "Hexadezimal (Base16 in RFC 4648) ist der De-facto-Standard, um Bytes zu schreiben. Ein Hex-Dump ist die Form von xxd und zeigt Offset, Hexadezimalwerte und Zeichen nebeneinander, 16 Byte pro Zeile.",
                ],
                facts: [
                    { label: "Hexadezimal", value: "2 Zeichen pro Byte (00–ff), 2×" },
                    { label: "Binär", value: "8 Zeichen pro Byte (00000000–11111111)" },
                    { label: "Oktal", value: "3 Zeichen pro Byte (000–377)" },
                    { label: "Dezimal", value: "1–3 Zeichen pro Byte (0–255)" },
                    { label: "Hex-Dump", value: "16 Byte pro Zeile – Offset · Hexadezimal · Zeichen" },
                ],
                diagram:
                    "Für jedes Zeichen des Beispieltexts seine UTF-8-Bytes, auf vier Arten geschrieben. Ein koreanisches Zeichen ist 3 Byte lang, lateinische Buchstaben und Symbole 1 Byte. Die zwei hexadezimalen Ziffern sind die ersten 4 Bit und die letzten 4 Bit des Bytes; binär schreibt die acht Bits, wie sie sind, und oktal je drei Bits (zwei für die erste Ziffer).",
                how: [
                    {
                        title: "Bytes als Zahlen",
                        text: "Ein Byte ist eine Zahl von 0–255. Nur die Basis, in der sie geschrieben wird, ändert sich.",
                    },
                    {
                        title: "Hexadezimal",
                        text: "Die ersten 4 Bit und die letzten 4 Bit werden je zu einem Zeichen 0–9 a–f. So zeigen zwei hexadezimale Ziffern die Bits auf einen Blick – e ist 1110 und c ist 1100, also ist ec 11101100.",
                    },
                    {
                        title: "Trennzeichen",
                        text: "„Trennzeichen“ wählt ein Leerzeichen, einen Doppelpunkt, 0x oder \\x. Beim Lesen wird jedes Trennzeichen akzeptiert.",
                    },
                    {
                        title: "Hex-Dump",
                        text: "Je 16 Byte ergeben eine Zeile aus Offset (acht hexadezimale Ziffern), den Hexadezimalwerten in Bytepaaren und den als Zeichen dargestellten Bytes. Bytes, die sich nicht als Zeichen darstellen lassen, werden als Punkt (.) geschrieben. Das Ergebnis entspricht Zeichen für Zeichen dem, was xxd schreibt.",
                    },
                ],
                compare: {
                    columns: ["Ein Byte", "„안“ (EC 95 88 in UTF-8)"],
                    rows: {
                        hex: ["2 Zeichen", "ec9588"],
                        hexdump: ["2 Zeichen, mit Offset und Zeichen in jeder Zeile", "ec95 88"],
                        binary: ["8 Zeichen", "11101100 10010101 10001000"],
                        octal: ["3 Zeichen", "354 225 210"],
                        decimal: ["1–3 Zeichen", "236 149 136"],
                    },
                },
                uses: "Werte aus Bytes schreiben, etwa Hashes und Schlüssel (hexadezimal), den Anfang einer Datei untersuchen (Hex-Dump), einzelne Bits sehen (binär).",
                pitfalls: [
                    "Hexadezimal „48“ ist ein Byte (H), nicht die Zahl 48. Als dezimales Byte ist dasselbe H 72.",
                    "Groß- und Kleinschreibung bedeutet in Hexadezimal nichts – EC und ec sind dasselbe Byte. „Groß-/Kleinschreibung“ zählt nur beim Schreiben.",
                    "In Hexadezimal umgewandelter Text hängt vom Zeichensatz ab. „안“ ist in UTF-8 ec 95 88 und in EUC-KR be c8.",
                    "Dezimale Bytes haben 1–3 Ziffern; mit „Trennzeichen“ auf „Ohne“ geschrieben, lassen sie sich nicht wieder trennen – so geschriebener Text kann nicht gelesen werden.",
                ],
                notes: {
                    hex: "Base16 aus RFC 4648 §8. „Groß-/Kleinschreibung“ und „Trennzeichen“ wählen (Leerzeichen, Doppelpunkt, 0x, \\x).",
                    hexdump: "Die Form von xxd. Liest auch, was hexdump -C, xxd -a und xxd -s schreiben.",
                    binary: "Acht Ziffern aus 0 und 1 für jedes Byte.",
                    octal: "Drei oktale Ziffern für jedes Byte (000–377).",
                    decimal: "Eine Zahl von 0–255 für jedes Byte. „Trennzeichen“ wählt ein Leerzeichen oder ein Komma.",
                },
            },
        },
        codepoints: {
            title: "Codepoints",
            text: {
                summary: [
                    "Unicode gibt jedem Zeichen der Welt eine Nummer. Diese Nummer ist der Codepoint, geschrieben als U+ und vier oder mehr hexadezimale Ziffern – „안“ ist U+C548 und 😀 ist U+1F600. Ein Codepoint ist die Nummer eines Zeichens, keine Bytes, daher spielt der Zeichensatz keine Rolle.",
                    "UTF-8 und UTF-16 sind Wege, diese Nummer als Bytes zu speichern. UTF-8 verwendet je nach Größe der Zahl 1–4 Byte; UTF-16 verwendet eine 2-Byte-Einheit (bis U+FFFF) oder zwei davon, ein sogenanntes Surrogatpaar. Die \\u-Escapes von JavaScript und Java schreiben UTF-16-Einheiten, daher wird 😀 zu zwei: \\uD83D\\uDE00.",
                ],
                facts: [
                    { label: "Bereich", value: "U+0000 – U+10FFFF" },
                    { label: "Schreibweise mit U+", value: "Hexadezimal in Großbuchstaben, vier oder mehr Ziffern" },
                    { label: "UTF-8", value: "1 Byte bis U+007F, 2 bis U+07FF, 3 bis U+FFFF, 4 darüber" },
                    { label: "UTF-16", value: "2 Byte bis U+FFFF, darüber ein 4-Byte-Surrogatpaar" },
                ],
                diagram:
                    "Für jedes Zeichen des Beispieltexts nebeneinander: Codepoint, UTF-8-Bytes, Codepoint in dezimal und JavaScript-Escape. Ein koreanisches Zeichen ist in UTF-8 3 Byte lang, als Codepoint aber eine Zahl. 😀 liegt jenseits von U+FFFF, ist in UTF-8 4 Byte lang und in JavaScript zwei Surrogate.",
                how: [
                    {
                        title: "Zeichen zu Zahlen",
                        text: "Die Nummer jedes Zeichens in der Unicode-Tabelle nachschlagen. „안“ ist die Nummer 50504, hexadezimal C548.",
                    },
                    {
                        title: "Schreibweise mit U+",
                        text: "Die Zahl hexadezimal schreiben, mit führenden Nullen auf vier Ziffern – ein Komma ist U+002C. „Groß-/Kleinschreibung“ kann Kleinbuchstaben wählen.",
                    },
                    {
                        title: "Dezimale Schreibweise",
                        text: "Dieselbe Zahl dezimal schreiben. Das &#50504; von HTML ist diese Zahl.",
                    },
                    {
                        title: "Trennzeichen",
                        text: "Zeichen werden durch Leerzeichen getrennt. Für dezimal lässt sich „Durch Kommas trennen“ wählen.",
                    },
                ],
                compare: {
                    columns: ["„안“", "„😀“", "Verwendung"],
                    rows: {
                        codepoints: ["U+C548", "U+1F600", "Unicode-Tabellen, Dokumente"],
                        "decimal-codepoints": ["50504", "128512", "Dezimale Referenzen in HTML, Programme"],
                    },
                },
                uses: "Herausfinden, was ein Zeichen ist – unsichtbare Zeichen erkennen (U+200B Leerzeichen ohne Breite, U+00A0 geschütztes Leerzeichen) oder ähnlich aussehende Zeichen unterscheiden. In einem Dokument genau auf ein Zeichen verweisen.",
                pitfalls: [
                    "Ein Codepoint und UTF-8-Bytes sind verschiedene Zahlen. „안“ ist U+C548, seine UTF-8-Bytes sind aber EC 95 88 – wer sie verwechselt und \\xC5\\x48 schreibt, erhält ein anderes Zeichen.",
                    "Die Stringlänge in JavaScript und Java zählt UTF-16-Einheiten. 😀 ist ein Zeichen, hat aber die Länge 2.",
                    "Was wie ein Zeichen aussieht, können mehrere Codepoints sein. „é“ kann das einzelne U+00E9 sein oder e, gefolgt vom kombinierenden Akzent U+0301.",
                ],
                notes: {
                    codepoints:
                        "Schreibt jedes Zeichen als U+XXXX. „Groß-/Kleinschreibung“ kann Kleinbuchstaben wählen.",
                    "decimal-codepoints":
                        "Dieselben Zahlen dezimal. „Durch Kommas trennen“ einschalten, um sie mit Kommas zu trennen.",
                },
            },
        },
        url: {
            title: "URL-Kodierung",
            text: {
                summary: [
                    "URL-Kodierung (Prozentkodierung) schreibt Zeichen, die nicht unverändert in eine URL passen, als % und zwei hexadezimale Ziffern. Der Text wird zuerst in Bytes umgewandelt, und jedes Byte wird zu einem %XX, so wird „안“ zu seinen drei UTF-8-Bytes, %EC%95%88.",
                    "Welche Zeichen unverändert bleiben, hängt vom Zweck ab. In einem Teil einer URL (einem Suchbegriff, einem Parameterwert) müssen selbst Zeichen geändert werden, die in einer URL eine Bedeutung haben, wie & = ? /; wird eine ganze URL behandelt, müssen diese Zeichen bleiben, damit die URL ihre Struktur behält. Die Werte, die HTML-Formulare senden, sind wieder eine andere Form, die ein Leerzeichen als + schreibt.",
                ],
                facts: [
                    { label: "Form", value: "%XX – drei Zeichen pro Byte, hexadezimal in Großbuchstaben" },
                    { label: "Immer unverändert", value: "A–Z a–z 0–9 - . _ ~ (in RFC 3986 nicht reserviert)" },
                    { label: "In URLs bedeutsam", value: ": / ? # [ ] @ ! $ & ' ( ) * + , ; =" },
                    { label: "Standard", value: "RFC 3986 (2005), für Formulare der URL-Standard von WHATWG" },
                ],
                diagram:
                    "Was drei URL-Kodierungen für jedes Zeichen des Beispieltexts schreiben. Alle drei ändern koreanische Zeichen und Leerzeichen, doch nur die Kodierung für ganze URLs behält = & / ?. Die Formular-Kodierung schreibt ein Leerzeichen als + statt als %20.",
                how: [
                    {
                        title: "In Bytes umwandeln",
                        text: "Der Text wird über den Zeichensatz (standardmäßig UTF-8) in Bytes umgewandelt. Für die URLs älterer Websites, die EUC-KR verwenden, den Zeichensatz ändern, um dasselbe Ergebnis zu erhalten.",
                    },
                    {
                        title: "Festlegen, was bleibt",
                        text: "Jede Kodierung hat eine Menge von Zeichen, die sie behält (Tabelle unten). Jedes andere Byte wird geändert.",
                    },
                    {
                        title: "%XX schreiben",
                        text: "Jedes zu ändernde Byte wird zu % und zwei hexadezimalen Ziffern in Großbuchstaben. Ein Leerzeichen ist %20, und % selbst ist %25.",
                    },
                    {
                        title: "Beim Lesen",
                        text: "%XX wird zurück in Bytes umgewandelt, und der Zeichensatz macht Text daraus. Ein %, auf das keine zwei hexadezimalen Ziffern folgen, wird als Fehler an dieser Stelle gemeldet – Browser lassen ein solches % unverändert.",
                    },
                ],
                compare: {
                    columns: ["Unverändert", "Leerzeichen", "& = ? /"],
                    rows: {
                        url: ["A–Z a–z 0–9 - _ . ! ~ * ' ( )", "%20", "Geändert"],
                        "url-reserved": ["Diese, dazu ; , / ? : @ & = + $ #", "%20", "Behalten"],
                        "url-all": ["Keine", "%20", "Geändert"],
                        form: ["A–Z a–z 0–9 * - . _", "+", "Geändert"],
                        query: [
                            "Wie Formular – ein Name und ein Wert pro Zeile",
                            "+",
                            "Nur das = zwischen Name und Wert bleibt",
                        ],
                        rfc8187: ["A–Z a–z 0–9 ! # $ & + - . ^ _ ` | ~", "%20", "Nur & bleibt"],
                        rfc2231: ["Wie RFC 8187", "%20", "Nur & bleibt"],
                    },
                },
                uses: "Suchbegriffe und Parameterwerte in URLs (URL-Kodierung), ganze URLs (die Form für ganze URLs), die Daten, die HTML-Formulare senden (Formular-Kodierung), sowie koreanische oder andere Nicht-ASCII-Namen heruntergeladener Dateien (filename*=UTF-8''… in HTTP-Headern, MIME-Parameter in E-Mails).",
                pitfalls: [
                    "Wird eine ganze URL mit „URL-Kodierung“ umgewandelt, ändern sich auch :// und /, und die URL geht kaputt. Umgekehrt lässt „ganze URL“ bei einem Parameterwert das & = im Wert stehen und schneidet ihn ab – das a=1&b=… des Beispieltexts ist so ein Fall.",
                    "+ bedeutet nur in Formularen ein Leerzeichen. Um ein echtes + an eine Stelle zu senden, die Formulare liest, es als %2B schreiben.",
                    "Doppeltes Kodieren macht aus % ein %25 (%20 → %2520). %25 in einem Ergebnis bedeutet, dass ein bereits kodierter Wert erneut kodiert wurde.",
                    "Ein anderer Zeichensatz ergibt ein anderes Ergebnis. „한글“ (koreanisch für „Hangul“) ist in UTF-8 %ED%95%9C%EA%B8%80 und in EUC-KR %C7%D1%B1%DB.",
                ],
                notes: {
                    url: "Wie encodeURIComponent von JavaScript. Für einen Teil einer URL – einen Suchbegriff, einen Parameterwert, ein Segment eines Pfads.",
                    "url-reserved":
                        "Wie encodeURI. Behält die Struktur der URL (: / ? # & =) und ändert nur Zeichen wie koreanische Zeichen und Leerzeichen.",
                    "url-all": "Jedes Byte als %XX, auch Buchstaben und Ziffern.",
                    form: "Die Form von HTML-Formularen (application/x-www-form-urlencoded). Schreibt ein Leerzeichen als +.",
                    query: "Schreibt jede Zeile, einen Namen und einen Wert, verbunden mit =, in Formular-Kodierung und verbindet die Zeilen mit &. Beim Dekodieren wird ein Query-String oder eine URL in Namen und Werte zerlegt, einer pro Zeile.",
                    rfc8187:
                        "Die Form, die in Parametern von HTTP-Headern (filename* in Content-Disposition und anderen) den Zeichensatz angibt, UTF-8''…. Ein „Sprach-Tag“ kann hinzugefügt werden.",
                    rfc2231:
                        "Die Parameterform von E-Mail-Headern (MIME). Wird mit *= nach dem „Parametername“ geschrieben.",
                },
            },
        },
        markup: {
            title: "HTML- und XML-Entitäten",
            text: {
                summary: [
                    "In HTML und XML beginnt < ein Tag und & eine Entität. Um solche Zeichen als sie selbst anzuzeigen, müssen sie mit Namen oder Nummer geschrieben werden, als &lt; oder &amp;. Das sind Zeichenreferenzen (Entitäten); sie arbeiten mit Zeichen, daher spielt der Zeichensatz keine Rolle.",
                    "HTML hat 2231 benannte Referenzen wie &copy;, XML nur fünf: &lt; &gt; &amp; &quot; &apos;. Zeichen ohne Namen werden in beiden per Nummer geschrieben – &#50504; (dezimal) oder &#xC548; (hexadezimal).",
                ],
                facts: [
                    { label: "Muss geändert werden", value: "Die fünf Zeichen < > & \" '" },
                    {
                        label: "Benannte Referenzen",
                        value: "2231 in HTML (einschließlich 106 alter Namen ohne ;), 5 in XML",
                    },
                    { label: "Numerische Referenzen", value: "&#…; (dezimal) · &#x…; (hexadezimal)" },
                    { label: "Standard", value: "WHATWG HTML · XML 1.0" },
                ],
                diagram:
                    "Der Beispieltext, geschrieben mit „Zu maskierende Zeichen“ auf „Auch Nicht-ASCII“ (standardmäßig ändern sich nur die fünf Sonderzeichen). Beide schreiben die Sonderzeichen mit denselben Namen und die koreanischen Zeichen als hexadezimale Zahlen. © hat in HTML einen Namen (&copy;) und wird damit geschrieben; XML hat keinen und schreibt eine Zahl.",
                how: [
                    {
                        title: "Festlegen, was sich ändert",
                        text: "Standardmäßig ändern sich nur die fünf < > & \" '. „Auch Nicht-ASCII“ ändert auch Zeichen außerhalb von ASCII, etwa koreanische Zeichen und Symbole, und „Alle Zeichen“ (HTML) ändert sogar lateinische Buchstaben.",
                    },
                    {
                        title: "Die Schreibweise wählen",
                        text: "HTML schreibt einen Namen (&amp;), wenn es einen gibt, und sonst eine hexadezimale Zahl. Mit „Schreibweise“ lässt sich nur dezimal oder nur hexadezimal festlegen. XML schreibt standardmäßig hexadezimale Zahlen.",
                    },
                    {
                        title: "Beim Lesen",
                        text: "HTML wird so gelesen, wie ein Browser Fließtext liest – die 2231 Namen, alte Namen ohne ; und die Ausnahmen für Zahlen (0 ist U+FFFD, 0x80–0x9F sind die Zeichen von Windows-1252). XML liest nur die fünf Namen und die Nummern der Zeichen, die XML erlaubt, und meldet den Rest als Fehler.",
                    },
                ],
                compare: {
                    columns: ["Benannte Referenzen", "Numerische Referenzen", "©"],
                    rows: {
                        html: ["2231 (&copy; &nbsp; …)", "&#169; · &#xA9;", "&copy;"],
                        xml: ["Fünf: &lt; &gt; &amp; &quot; &apos;", "&#169; · &#xA9;", "&#xA9;"],
                    },
                },
                uses: "Von Nutzern eingegebenen Text in HTML anzeigen (damit er nicht als Tags gelesen wird), Text in XML und RSS einfügen, Sonderzeichen in Dokumenten schreiben.",
                pitfalls: [
                    "Zeichen in Entitäten umzuwandeln, macht allein noch nicht jede Stelle sicher. Attributwerte müssen in Anführungszeichen stehen, und manche Stellen brauchen andere Regeln, etwa innerhalb von <script> oder ein javascript: in href.",
                    "Doppeltes Umwandeln ändert das & noch einmal (&amp;lt;), und &lt; erscheint unverändert auf dem Bildschirm.",
                    "Im Fließtext liest HTML auch alte Namen ohne ; – &copy=1 wird als ©=1 gelesen. Ein & im Text immer als &amp; zu schreiben, ist sicher.",
                    "XML kennt die Namen von HTML nicht (&nbsp; &copy;). Aus HTML übernommener Text scheitert genau dort, wenn er als XML gelesen wird.",
                ],
                notes: {
                    html: "Kennt die 2231 Namen von WHATWG HTML. „Zu maskierende Zeichen“ und „Schreibweise“ wählen (Name, dezimal, hexadezimal).",
                    xml: "Die fünf Namen von XML 1.0. „Zu maskierende Zeichen“ und „Schreibweise“ wählen (hexadezimal, dezimal).",
                },
            },
        },
        punycode: {
            title: "Punycode · internationalisierte Domainnamen",
            text: {
                summary: [
                    "Domainnamen durften ursprünglich nur Buchstaben, Ziffern und Bindestriche enthalten. Domains auf Koreanisch und in anderen Schriften funktionieren, weil jeder Teil zwischen den Punkten (ein Label) mit Punycode in einen ASCII-String umgewandelt wird und das Präfix xn-- bekommt – „한국어.kr“ ist in Wirklichkeit xn--3e0bk47br7k.kr.",
                    "Punycode (RFC 3492) kopiert zuerst die ASCII-Zeichen eines Texts unverändert und schreibt dann nach einem Bindestrich, wohin jedes andere Zeichen gehört und welches es ist, als Ziffern zur Basis 36 (a–z 0–9). Internationalisierte Domainnamen (IDNA) sind die Regel, die xn-- vor dieses Ergebnis setzt.",
                ],
                facts: [
                    {
                        label: "Zeichen des Ergebnisses",
                        value: "a–z 0–9 - (Basis 36: a–z sind 0–25, 0–9 sind 26–35)",
                    },
                    { label: "Trennzeichen", value: "Das letzte - nach den ASCII-Zeichen" },
                    { label: "Domainpräfix", value: "xn--" },
                    { label: "Labellänge", value: "Höchstens 63 Byte, einschließlich xn--" },
                    { label: "Standard", value: "RFC 3492 (2003) · RFC 5890 · 5891 (2010)" },
                ],
                diagram:
                    "Wie der Beispieltext zu Punycode und zu einem Domainnamen wird. Die ASCII-Zeichen bleiben unverändert und in ihrer Reihenfolge, gefolgt von einem Bindestrich. Für die anderen Zeichen wird, welcher Codepoint wohin gehört, als Differenzen berechnet und als Zahlen variabler Länge zur Basis 36 geschrieben. Ein Domainname bekommt xn-- davor.",
                how: [
                    {
                        title: "Die ASCII-Zeichen kopieren",
                        text: "Die ASCII-Zeichen des Texts unverändert und in ihrer Reihenfolge schreiben und, falls es welche gibt, danach - anfügen.",
                    },
                    {
                        title: "Positionen und Werte der übrigen",
                        text: "Die Nicht-ASCII-Zeichen nacheinander ab dem kleinsten Codepoint nehmen und „an welcher Position des bisherigen Texts es steht“ und „um wie viel der Codepoint gewachsen ist“ zu einer Zahl (einem Delta) zusammenfassen.",
                    },
                    {
                        title: "Basis 36 mit variabler Länge",
                        text: "Diese Zahl als Zahl variabler Länge zur Basis 36 schreiben. Jede Ziffer hat einen Schwellenwert, und eine Ziffer darunter beendet die Zahl, so folgen Zahlen ohne Trennzeichen aufeinander. Der Schwellenwert passt sich an die vorherigen Zahlen an (Bias).",
                    },
                    {
                        title: "xn-- anfügen (IDNA)",
                        text: "Ein Domainname wird Label für Label umgewandelt. Labels nur aus ASCII bleiben unverändert; die anderen werden in Kleinbuchstaben und NFC gebracht, in Punycode umgewandelt und erhalten xn--.",
                    },
                ],
                compare: {
                    columns: ["„한국어.kr“", "„Bücher.de“"],
                    rows: {
                        punycode: [".kr-lt8l948gbwt", "Bcher.de-65a"],
                        idna: ["xn--3e0bk47br7k.kr", "xn--bcher-kva.de"],
                    },
                },
                uses: "Nicht-ASCII-Domains, etwa koreanische oder japanische, in DNS, Zertifikaten und E-Mail-Adressen verwenden. Eine koreanische Domain, die in die Adressleiste eines Browsers eingegeben wird, wird für die Verbindung tatsächlich in die Form mit xn-- umgewandelt.",
                pitfalls: [
                    "Ein Punycode-Ergebnis allein ist keine Domain. Wird 한국어.kr als Ganzes mit „Punycode“ umgewandelt, gilt der Punkt als Teil eines Texts, und es entsteht ein falscher Wert (Tabelle oben) – für Domains „Internationalisierter Domainname“ verwenden.",
                    "Punycode behält die Groß- und Kleinschreibung (Bücher → Bcher-kva). Domains ignorieren sie, daher bringt IDNA sie vor der Umwandlung in Kleinbuchstaben.",
                    "Es gibt gefälschte Domains aus ähnlich aussehenden Zeichen (kyrillisches а statt lateinischem a). In der Form mit xn-- erscheinen sie als andere Domains.",
                    "Die IDNA dieses Tools macht nur NFC und Kleinbuchstaben. Den Rest der Abbildung nach UTS #46 (Zeichen voller Breite, Herausfiltern unzulässiger Zeichen) macht sie nicht, daher können seltene Namen von Browsern abweichen.",
                ],
                notes: {
                    punycode: "RFC 3492. Wandelt den ganzen Text als Einheit um und fügt kein xn-- an.",
                    idna: "Bringt jedes Label eines Domainnamens in NFC und Kleinbuchstaben, wandelt es in Punycode um und fügt xn-- an. Beim Lesen werden nur die Labels mit xn-- zurückverwandelt.",
                },
            },
        },
        escapes: {
            title: "Escape-Sequenzen",
            text: {
                summary: [
                    'Strings im Code stehen in Anführungszeichen. Deshalb lassen sich Anführungszeichen in einem String, der Backslash, mit dem Escapes beginnen, und Zeichen wie Zeilenumbrüche nicht unverändert schreiben; sie werden als Escape-Sequenzen geschrieben, die mit einem Backslash beginnen, etwa \\" \\\\ \\n. Die Sprachen unterscheiden sich etwas darin, was geändert werden muss und wie sie Zeichen wie koreanische schreiben.',
                    "JavaScript und Java schreiben Zeichen als UTF-16-Einheiten, \\uXXXX; Python schreibt Codepoints als \\uXXXX und \\UXXXXXXXX; C und Python-Bytes schreiben UTF-8-Bytes als \\xHH. Shell, SQL und CSV setzen Werte in Anführungszeichen, statt Backslashes zu verwenden.",
                ],
                facts: [
                    {
                        label: "Muss geändert werden",
                        value: "Die Anführungszeichen der Sprache, der Backslash und Steuerzeichen wie Zeilenumbrüche",
                    },
                    { label: "JSON", value: '" \\ und U+0000–U+001F immer (RFC 8259 §7)' },
                    {
                        label: "Koreanisch „안“",
                        value: "\\uC548 (JavaScript · Java) · \\uc548 (Python) · \\xec\\x95\\x88 (C) · \\c548 (CSS)",
                    },
                    {
                        label: "Jenseits von U+FFFF „😀“",
                        value: "\\uD83D\\uDE00 (Surrogatpaar) · \\U0001f600 (Python)",
                    },
                ],
                diagram:
                    "Wie drei Sprachen die Zeichen des Beispieltexts schreiben, die sich ändern. Anführungszeichen, Tab, Backslash und Zeilenumbruch bekommen in allen dreien dieselben kurzen Escapes, aber JSON lässt koreanische Zeichen unverändert, JavaScript schreibt UTF-16-Einheiten und C UTF-8-Bytes.",
                how: [
                    {
                        title: "Was geändert werden muss",
                        text: "Die Zeichen ändern, die in der jeweiligen Sprache einen String beenden oder ein Escape beginnen (Anführungszeichen, Backslash), sowie Steuerzeichen wie Zeilenumbrüche und Tabs.",
                    },
                    {
                        title: "Kurze Escapes",
                        text: "Häufige Steuerzeichen werden kurz geschrieben, etwa \\n (Zeilenumbruch), \\t (Tab) und \\r.",
                    },
                    {
                        title: "Zeichen außerhalb von ASCII",
                        text: "JSON lässt sie standardmäßig unverändert („Nicht-ASCII-Zeichen maskieren“ ändert das). JavaScript und Java schreiben \\uXXXX, Python \\uXXXX und \\UXXXXXXXX, CSS \\ und Hexadezimalziffern, gefolgt von einem Leerzeichen, und C und Python-Bytes \\xHH für jedes UTF-8-Byte.",
                    },
                    {
                        title: "Sprachen mit Anführungszeichen",
                        text: "Shell setzt Werte in einfache Anführungszeichen und schreibt ein ' darin als '\"'\"'; SQL schreibt ein ' in '…' als ''; CSV setzt bei Bedarf in \"…\" und schreibt ein \" darin als \"\".",
                    },
                ],
                compare: {
                    columns: ["„안“", "Zeilenumbruch", "„'“", "„😀“"],
                    rows: {
                        json: ["안", "\\n", "'", "😀"],
                        javascript: ["\\uC548", "\\n", "\\'", "\\uD83D\\uDE00"],
                        python: ["\\uc548", "\\n", "'", "\\U0001f600"],
                        "python-bytes": ["b'\\xec\\x95\\x88'", "b'\\n'", 'b"\'"', "b'\\xf0\\x9f\\x98\\x80'"],
                        java: ["\\uC548", "\\n", "\\'", "\\uD83D\\uDE00"],
                        properties: ["\\uC548", "Unverändert", "'", "\\uD83D\\uDE00"],
                        c: ["\\xec\\x95\\x88", "\\n", "'", "\\xf0\\x9f\\x98\\x80"],
                        css: ["\\c548 + Leerzeichen", "\\a + Leerzeichen", "'", "\\1f600 + Leerzeichen"],
                        "percent-u": ["%uC548", "%0A", "%27", "%uD83D%uDE00"],
                        regex: ["안", "Unverändert", "'", "😀"],
                        shell: ["'안'", "Unverändert in '…'", "''\"'\"''", "'😀'"],
                        sql: ["'안'", "Unverändert in '…'", "''''", "'😀'"],
                        csv: ["안", 'In "…" gesetzt', "'", "😀"],
                    },
                },
                uses: "JSON von Hand schreiben, Text in Code einfügen, Text wie \\uC548 in Logs lesen, Werte in Shell-Befehle oder SQL einsetzen.",
                pitfalls: [
                    "Die Regeln unterscheiden sich von Sprache zu Sprache, daher scheitern die Escapes einer anderen Sprache oder werden anders gelesen. \\U0001f600 von Python gibt es in JavaScript nicht, und \\' von JavaScript ist in JSON ein ungültiges Escape.",
                    "Java wandelt \\u-Escapes in Zeichen um, bevor der Code gelesen wird. Daher wird das Zeichenliteral '\\u000a' zu einem echten Zeilenumbruch und lässt sich nicht kompilieren (JLS §3.3) – einen Zeilenumbruch als \\n schreiben.",
                    'Das \\x von C liest so viele hexadezimale Ziffern, wie folgen. Ein B direkt nach \\xA ergibt das einzelne Byte \\xAB, daher den String teilen, wie in "\\xA" "B".',
                    "In JSON-Strings brauchen koreanische Zeichen keine Maskierung. \\uC548 und 안 sind dasselbe Zeichen.",
                    "Werte für Shell oder SQL zu maskieren, ist der letzte Ausweg. Wo möglich, in SQL Parameterbindung und in der Shell ein Argument-Array verwenden.",
                ],
                notes: {
                    json: 'RFC 8259. „Nicht-ASCII-Zeichen maskieren“ schreibt auch koreanische Zeichen als \\uXXXX, und „In Anführungszeichen setzen“ fügt " an beiden Enden an.',
                    javascript:
                        "ECMAScript-Strings. „Kurze Escapes“ schreibt \\xHH, und „Escapes mit geschweiften Klammern“ die Form \\u{1F600}.",
                    python: "Python-Strings (unicode_escape). Jenseits von U+FFFF \\U und acht Ziffern.",
                    "python-bytes": "Schreibt UTF-8-Bytes als b'…', wie repr(bytes).",
                    java: "Java- und C#-Strings. Nur das vierstellige \\uXXXX, daher schreibt es jenseits von U+FFFF zwei Surrogate.",
                    properties:
                        "Dateien für Java .properties (native2ascii). Ändert nur Zeichen außerhalb von ASCII zu \\uXXXX und lässt den Rest unverändert.",
                    c: "C- und C++-Strings. Schreibt UTF-8-Bytes als \\xHH (mit „Schreibweise“ oktal als \\ooo).",
                    css: "Das \\ mit Hexadezimalziffern von CSS (eine bis sechs Ziffern). Fügt ein Leerzeichen an, damit es nicht mit dem nächsten Zeichen verschmilzt.",
                    "percent-u":
                        "Wie escape() im alten JavaScript. Eine alte Funktion, die nur noch in einem Anhang des Standards steht (Annex B).",
                    regex: "Setzt \\ vor die Zeichen, die in regulären Ausdrücken eine Bedeutung haben, damit sie nur sich selbst treffen.",
                    shell: "Setzt in einfache Anführungszeichen der POSIX-Shell. Ein ' darin wird als '\"'\"' geschrieben.",
                    sql: "Das '…' von SQL. Ein ' darin wird als '' geschrieben. „In Anführungszeichen setzen“ ausschalten, um nur den Inhalt zu schreiben.",
                    csv: 'RFC 4180. Bei Komma, Anführungszeichen oder Zeilenumbruch wird in "…" gesetzt und " als "" geschrieben.',
                },
            },
        },
        mail: {
            title: "E-Mail-Kodierungen",
            text: {
                summary: [
                    "E-Mail wurde ursprünglich nur für 7-Bit-ASCII-Text gebaut. Um einen Nachrichtentext oder Betreff auf Koreanisch oder mit anderem Nicht-ASCII-Text zu senden, muss er daher in ASCII verpackt werden, und MIME hat festgelegt, wie – den Nachrichtentext in Base64 oder Quoted-Printable, Header wie den Betreff als Encoded-Words der Form =?UTF-8?B?…?=.",
                    "Quoted-Printable eignet sich für Text, der überwiegend Englisch ist. Es behält ASCII-Zeichen unverändert und schreibt nur die anderen Bytes als =XX, sodass Menschen es noch lesen können. UTF-7 ist ein altes Verfahren, Unicode-Zeichen in ASCII zu schreiben, und IMAP schreibt Postfachnamen mit einer Variante davon.",
                ],
                facts: [
                    {
                        label: "Quoted-Printable",
                        value: "=XX – drei Zeichen pro Byte, Zeilen mit höchstens 76 Zeichen, ein = am Zeilenende setzt die Zeile fort",
                    },
                    { label: "Encoded-Word", value: "=?…?B?…?= oder =?…?Q?…?= – jeweils höchstens 75 Zeichen" },
                    { label: "UTF-7", value: "Beginnt mit +, schreibt UTF-16 in Base64, endet mit -" },
                    {
                        label: "IMAP-UTF-7",
                        value: "Beginnt mit &, verwendet , statt des / von Base64 – & selbst ist &-",
                    },
                    { label: "Standard", value: "RFC 2045 · 2047 (1996) · RFC 2152 (1997) · RFC 3501 (2003)" },
                ],
                diagram:
                    "Wie Quoted-Printable und UTF-7 die Zeichen des Beispieltexts, die sich ändern, jeweils einzeln schreiben. QP schreibt =XX für jedes UTF-8-Byte und ändert = selbst zu =3D. UTF-7 wandelt Zeichen in UTF-16 um, schreibt sie in Base64 und umschließt sie mit + und -. Beim Umwandeln eines ganzen Texts werden aufeinanderfolgende Zeichen gemeinsam umschlossen, daher sind die Ergebnisse in den Beispielen unten kürzer.",
                how: [
                    {
                        title: "Quoted-Printable",
                        text: "ASCII-Zeichen von ! bis ~ bleiben unverändert, außer =; andere Bytes werden zu = und zwei hexadezimalen Ziffern in Großbuchstaben. Ein Leerzeichen oder Tab am Zeilenende wird zu =20 oder =09.",
                    },
                    {
                        title: "Zeilen umbrechen",
                        text: "Eine Zeile mit mehr als 76 Zeichen endet mit = und geht in der nächsten Zeile weiter (weicher Zeilenumbruch). Beim Lesen werden das = und dieser Zeilenumbruch entfernt. Die eigenen Zeilenumbrüche des Texts bleiben Zeilenumbrüche; „Binär“ einschalten, um auch sie als Bytes zu schreiben, etwa =0D=0A.",
                    },
                    {
                        title: "Encoded-Words (E-Mail-Betreffs)",
                        text: "Der Text wird als =?UTF-8?B?Base64?= oder =?UTF-8?Q?…?= geschrieben. Ein Wort mit mehr als 75 Zeichen wird in mehrere Wörter geteilt, ohne Zeichen zu zerteilen. Q ist wie QP, schreibt aber ein Leerzeichen als _.",
                    },
                    {
                        title: "UTF-7",
                        text: 'Buchstaben, Ziffern und einige Symbole bleiben unverändert; andere Zeichen werden in UTF-16 umgewandelt, in Base64 geschrieben und mit + und - umschlossen. + selbst ist +-. „Optionale Zeichen unverändert lassen“ ausschalten, um auch optionale Zeichen wie ! " # zu umschließen.',
                    },
                    {
                        title: "IMAP-UTF-7",
                        text: "Umschließt mit & statt + und verwendet , statt des / von Base64. & selbst ist &-.",
                    },
                ],
                compare: {
                    columns: ["„안녕하세요“", "Verwendung"],
                    rows: {
                        "quoted-printable": ["=EC=95=88=EB=85=95=ED=95=98=EC=84=B8=EC=9A=94", "E-Mail-Texte"],
                        "mime-header": [
                            "=?UTF-8?B?7JWI64WV7ZWY7IS47JqU?=",
                            "E-Mail-Header – Betreff, Name des Absenders",
                        ],
                        utf7: ["+xUixVdVYwTjGlA-", "Alte E-Mails"],
                        "imap-utf7": ["&xUixVdVYwTjGlA-", "IMAP-Postfachnamen"],
                    },
                },
                uses: "E-Mail-Texte (Quoted-Printable, Base64), Betreffs und Absendernamen (Encoded-Words), Namen von Anhängen („MIME-Parameter“ in der Familie URL-Kodierung) und Postfachnamen auf Koreanisch oder mit anderem Nicht-ASCII-Text auf IMAP-Servern (modifiziertes UTF-7 für IMAP).",
                pitfalls: [
                    "In Quoted-Printable beginnt = immer ein Escape. Ein = im Text muss als =3D geschrieben werden, und ein = am Zeilenende zeigt an, dass die Zeile weitergeht – es ist kein Zeichen.",
                    "Überwiegend koreanischer Text wächst in Quoted-Printable auf drei Zeichen pro Byte, länger als Base64 („안녕하세요“ in der Tabelle unten).",
                    "Encoded-Words werden nur in Headern verwendet. =?UTF-8?B?…?= im Nachrichtentext sind nur Zeichen.",
                    "UTF-7 schreibt denselben Text unterschiedlich, je nachdem, ob optionale Zeichen unverändert bleiben. Beim Vergleichen „Optionale Zeichen unverändert lassen“ gleich einstellen.",
                    "IMAP-UTF-7 und UTF-7 haben ähnliche Namen, können einander aber nicht lesen (& und +, , und /).",
                ],
                notes: {
                    "quoted-printable":
                        "RFC 2045 §6.7. „Binär“ einschalten, um auch Zeilenumbrüche als Bytes zu schreiben, etwa =0D=0A.",
                    "mime-header":
                        "RFC 2047. „Kodierung“ wählt B (Base64) oder Q (eine Form ähnlich Quoted-Printable).",
                    utf7: "RFC 2152. „Optionale Zeichen unverändert lassen“ ausschalten, um auch optionale Zeichen in Base64 zu umschließen.",
                    "imap-utf7": "Die Form für Postfachnamen aus RFC 3501 §5.1.3.",
                },
            },
        },
        compression: {
            title: "Komprimierung",
            text: {
                summary: [
                    "Komprimierung findet Wiederholungen in Bytes und verkleinert sie zu weniger Bytes. Das Ergebnis sind Bytes, kein Text, daher zeigt dieses Tool es hexadezimal an, und um es als Text zu senden, braucht es eine weitere Kodierung wie Base64 – im Tab „Kodieren“ lässt sich ein komprimiertes Ergebnis als Schritt behalten und weiter kodieren.",
                    "gzip, zlib (deflate) und Raw Deflate enthalten alle dieselben komprimierten Daten, DEFLATE (RFC 1951), und unterscheiden sich nur im Header und Trailer drumherum. Brotli (RFC 7932) ist ein eigenes Format mit einem fest eingebauten Wörterbuch.",
                ],
                facts: [
                    {
                        label: "gzip",
                        value: "10-Byte-Header + DEFLATE + CRC-32 und Originalgröße, 8 Byte (RFC 1952)",
                    },
                    { label: "zlib (deflate)", value: "2-Byte-Header + DEFLATE + Adler-32, 4 Byte (RFC 1950)" },
                    { label: "Raw Deflate", value: "Nur DEFLATE-Daten (RFC 1951)" },
                    {
                        label: "Brotli",
                        value: "RFC 7932 (2016) – Content-Encoding: br in HTTP, Schriften in WOFF 2.0",
                    },
                    { label: "Browser", value: "Brotli nur, wo der Browser es unterstützt" },
                ],
                diagram:
                    "Die Größen des Beispieltexts, einmal komprimiert und 50-mal wiederholt. Kurzer Text wächst durch Header und Trailer sogar (gzip fügt immer 18 Byte hinzu), während Text mit vielen Wiederholungen stark schrumpft. Formate, die dieser Browser nicht unterstützt, bleiben leer.",
                how: [
                    {
                        title: "Wiederholungen finden",
                        text: "Kommt eine schon gesehene Bytefolge erneut vor, wird sie als „so viele Bytes von so weit zurück kopieren“ geschrieben.",
                    },
                    {
                        title: "Kurze Codes für Häufiges",
                        text: "Häufige Bytes und Kopieranweisungen bekommen kurze Bitfolgen, seltene lange (Huffman-Kodierung).",
                    },
                    {
                        title: "Header und Trailer",
                        text: "gzip setzt 10 Byte, beginnend mit 1f 8b, davor und CRC-32 und die Originalgröße, 8 Byte, dahinter. zlib setzt 2 Byte davor und Adler-32, 4 Byte, dahinter; Raw Deflate fügt nichts hinzu. Die Größen des Beispieltexts von 34, 22 und 16 Byte sind genau dieser Unterschied.",
                    },
                    {
                        title: "Zurückwandeln",
                        text: "Sind die komprimierten Bytes beschädigt oder abgeschnitten oder folgen ihnen andere Bytes, wird ein Fehler gemeldet.",
                    },
                ],
                compare: {
                    columns: ["Davor", "Dahinter", "Verwendung"],
                    rows: {
                        gzip: ["10 Byte (1f 8b …)", "CRC-32 und Originalgröße, 8 Byte", ".gz-Dateien, gzip in HTTP"],
                        deflate: ["2 Byte", "Adler-32, 4 Byte", "deflate in HTTP, deflate in CompressionStream"],
                        "deflate-raw": ["Nichts", "Nichts", "In ZIP-Dateien, SAML-Anfragen"],
                        brotli: ["Nichts", "Nichts", "br in HTTP, Schriften in WOFF 2.0"],
                    },
                },
                uses: "Dokumente, die Webserver senden (Content-Encoding in HTTP), .gz- und .zip-Dateien sowie Werte wie SAML, die komprimiert werden und dann durch Base64 und URL-Kodierung gehen, um in einer URL mitzufahren.",
                pitfalls: [
                    "Kurze Daten wachsen beim Komprimieren – wie in der ersten Zeile der Zeichnung oben.",
                    "Der Name „deflate“ bedeutet zweierlei. Das deflate von HTTP und CompressionStream ist die Form mit zlib-Header, und Raw Deflate hat keinen Header. Sie können einander nicht lesen.",
                    "Komprimierte Bytes sind kein Text. Als Text kopiert, werden die Bytes beschädigt, daher gehen sie durch eine Kodierung wie Base64.",
                    "Brotli unterscheidet sich von Browser zu Browser. Wo dieser Browser es nicht unterstützt, meldet das Tool „Dieser Browser unterstützt das nicht“.",
                ],
                notes: {
                    gzip: "RFC 1952. Das Ergebnis beginnt mit 1f 8b.",
                    deflate: "Die zlib-Form aus RFC 1950 – dieselbe wie deflate in CompressionStream.",
                    "deflate-raw": "Nur die DEFLATE-Daten aus RFC 1951 – kein Header, kein Trailer.",
                    brotli: "RFC 7932. Funktioniert nur, wo der Browser es unterstützt.",
                },
            },
        },
    },
};
