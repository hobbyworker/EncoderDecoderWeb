import type { Explanation } from "./table";

export const nl: Explanation = {
    labels: {
        list: "Pagina's van Uitleg",
        facts: "In één oogopslag",
        diagram: "In beeld",
        how: "Zo werkt het",
        compare: "Naast elkaar",
        encoding: "Codering",
        uses: "Waar het wordt gebruikt",
        pitfalls: "Veelgemaakte fouten",
        members: "Coderingen in deze familie",
        examples:
            "Het voorbeeld onder elke codering is de voorbeeldtekst hierboven, gecodeerd met de standaardinstellingen. Coderingen die met bytes werken, zetten de tekst eerst om in UTF-8-bytes. De tekening en de voorbeelden worden allebei direct op deze pagina berekend.",
        bytes: "Bytes: {size} — getoond in hexadecimaal",
        useIt: "Tonen op het tabblad ‘Coderen’",
        kinds: {
            bytes: "Werkt met bytes",
            text: "Werkt met tekens",
            compression: "Compressie",
        },
        drawing: {
            sample: "Voorbeeldtekst",
            bytes: "Bytes",
            bits: "Bits",
            groups: "Groepen van {width} bits",
            value: "Waarde",
            letter: "Teken",
            block: "Blok {index} van {total}",
            skipped: "{count} ertussen weggelaten, op dezelfde manier berekend",
            filled: "Met 0 aangevulde bits",
            padding: "Opvulteken",
            parts: {
                hrp: "Menselijk leesbaar deel",
                separator: "Scheidingsteken",
                data: "Gegevens",
                checksum: "Controlesom",
                header: "Regel begin",
                length: "Lengteteken",
                end: "Slotregels",
            },
            whole: "Alle bytes ({count})",
            first: "Eerste 4 bytes",
            number: "Als één getal (decimaal)",
            digits: "Cijfers met grondtal {base} en hun tekens",
            char: "Teken",
            codepoint: "Codepunt",
            utf8: "UTF-8-bytes",
            unchanged: "Tekens die geen codering verandert",
            failed: "Niet te schrijven",
            basic: "ASCII-tekens",
            others: "Andere tekens",
            delimiter: "Scheidingsteken",
            tail: "Posities en waarden van de andere tekens",
            prefix: "IDNA-voorvoegsel",
            input: "Vóór compressie",
            once: "Voorbeeldtekst één keer — bytes: {size}",
            repeated: "Voorbeeldtekst {count} keer herhaald — bytes: {size}",
            size: "Bytes: {size}",
            unsupported: "Deze browser kan dit niet",
        },
    },
    overview: {
        title: "Wat codering is",
        intro: [
            "Een codering schrijft gegevens volgens vaste regels in een andere vorm. De regels zijn openbaar, dus iedereen kan het terugzetten (decoderen). Het verbergt en beschermt niets — een wachtwoord of token dat naar Base64 is omgezet, is niet beschermd.",
            "Codering is nodig omdat elke plek waar gegevens langskomen, alleen bepaalde tekens toelaat. Een URL kan geen spaties of Koreaanse tekens bevatten zoals ze zijn, HTML leest < als het begin van een tag, en oude e-mail vervoert alleen 7-bits tekens. Een codering verpakt gegevens zodat ze zulke plekken kunnen passeren, en de ontvangende kant decodeert ze om de oorspronkelijke gegevens terug te krijgen.",
        ],
        kindsTitle: "Drie soorten",
        kinds: {
            bytes: "Base64, hexadecimaal, URL-codering en Quoted-Printable werken met bytes. Tekst die je invoert, wordt eerst met een tekenset omgezet in bytes, en die bytes worden gecodeerd. Een andere tekenset geeft dus een ander resultaat — het Koreaanse teken ‘안’ is in UTF-8 drie bytes, EC 95 88, en in EUC-KR twee, BE C8. Wat decoderen oplevert, zijn ook bytes, en dat hoeft geen tekst te zijn (een afbeelding, gecomprimeerde gegevens).",
            text: "HTML-entiteiten, de escapereeksen van programmeertalen, Punycode en codepunten werken met tekens. Ze schrijven tekens in een andere vorm zonder via bytes te gaan, dus de tekenset maakt niet uit — ‘안’ (U+C548) kan in HTML worden geschreven als &#xC548; of &#50504;, en in een JSON-string als \\uC548.",
            compression:
                "gzip, deflate en Brotli maken van bytes minder bytes. Het resultaat is bytes, geen tekst, dus om het mee te nemen waar alleen tekst door kan, is er nog een codering nodig, zoals Base64.",
        },
        adviceTitle: "Wat te gebruiken",
        advice: {
            url: {
                title: "Tekst in één deel van een URL zetten",
                text: "Tekst die in een URL komt, zoals een zoekterm of een parameterwaarde, krijgt URL-codering. Spaties, Koreaanse tekens en tekens die in een URL iets betekenen, zoals & = ? /, worden %XX.",
            },
            binary: {
                title: "Binaire gegevens meenemen waar alleen tekst door kan",
                text: "Om binaire gegevens zoals een afbeelding of een sleutel in JSON, XML, e-mail of een configuratiebestand te zetten, is Base64 de gebruikelijke keuze. De grootte groeit tot ongeveer 4/3.",
            },
            address: {
                title: "Binaire gegevens in een URL of bestandsnaam zetten",
                text: "Base64URL, dat - en _ gebruikt in plaats van + en /, past zoals het is in URL's en bestandsnamen. JWT gebruikt deze vorm.",
            },
            html: {
                title: "Tekst in HTML tonen zoals hij is",
                text: 'Tekens zoals < > & " die zijn omgezet in HTML-entiteiten, verschijnen als zichzelf in plaats van als tags te worden gelezen.',
            },
            code: {
                title: "Tekst in een string in code of JSON zetten",
                text: "Aanhalingstekens, backslashes en regeleinden worden geschreven als de escapes van die taal. De regels verschillen een beetje per taal, dus kies de taal waarin je schrijft.",
            },
            people: {
                title: "Bytes lezen en vergelijken",
                text: "Hexadecimaal schrijft elke byte als twee tekens, makkelijk te lezen en te vergelijken. Een hexdump toont er ook offsets en tekens bij.",
            },
            size: {
                title: "Gegevens kleiner maken",
                text: "Compressie werkt het best bij lange gegevens met veel herhaling. Korte tekst kan door de header zelfs groeien. Het resultaat is bytes, dus om het als tekst te versturen, gaat het door Base64.",
            },
        },
        notTitle: "Wat geen codering is",
        not: [
            "Een hash (zoals SHA-256) maakt een vingerafdruk van gegevens. Vanaf de vingerafdruk is er geen weg terug naar de gegevens, dus er is geen decoderen.",
            "Versleuteling verandert gegevens zo dat alleen iemand met de sleutel ze kan terugzetten. Een codering kan iedereen terugzetten, zonder sleutel.",
        ],
    },
    families: {
        base64: {
            title: "Base64",
            text: {
                summary: [
                    "Base64 schrijft bytes met 64 tekens: A–Z, a–z, 0–9, + en /. Zo kunnen willekeurige bytes mee waar alleen tekst door kan — e-mail, JSON, URL's — en het is de meest gebruikte bytecodering. De standaard is RFC 4648.",
                    "64 is 2⁶, dus elk teken draagt precies 6 bits. Drie bytes (24 bits) worden vier tekens, dus de grootte groeit tot ongeveer 4/3.",
                ],
                facts: [
                    { label: "Tekens", value: "64 tekens A–Z · a–z · 0–9 · + · /, opvulling =" },
                    { label: "Blokken", value: "3 bytes (24 bits) → 4 tekens" },
                    { label: "Grootte", value: "n bytes → 4 × ⌈n ÷ 3⌉ tekens, ongeveer 1,33×" },
                    { label: "Standaard", value: "RFC 4648 (2006)" },
                ],
                diagram:
                    "Het eerste en het laatste blok van 3 bytes van de UTF-8-bytes van de voorbeeldtekst. De 24 bits worden in vier groepen van 6 verdeeld, en elke waarde (0–63) kiest een teken. Is het laatste blok korter dan 3 bytes, dan worden er 0-bits aangevuld (gearceerd) om de tekens te maken, en = vult aan tot vier.",
                how: [
                    {
                        title: "Neem telkens 3 bytes",
                        text: "Groepeer de bytes vanaf het begin per drie (24 bits).",
                    },
                    {
                        title: "Verdeel in 6 bits",
                        text: "Verdeel de 24 bits in vier groepen van 6. Zes bits zijn een getal van 0–63.",
                    },
                    {
                        title: "Zet om in tekens",
                        text: "0–25 worden A–Z, 26–51 a–z, 52–61 0–9, 62 + en 63 /. Voorbeeld: foo is 66 6F 6F → 011001 100110 111101 101111 → 25 · 38 · 61 · 47 → Zm9v.",
                    },
                    {
                        title: "Vul het einde aan",
                        text: "Is het laatste blok 1 byte, dan volgt == op twee tekens; is het 2 bytes, dan volgt = op drie, zodat er vier tekens zijn. f is Zg==, fo is Zm8=.",
                    },
                    {
                        title: "Breek regels af",
                        text: "E-mail (MIME) houdt regels op 76 tekens of minder (RFC 2045), en certificaat- en sleutelbestanden (PEM) breken elke 64 tekens af (RFC 7468). Dat kies je met ‘Regellengte’. Bij het decoderen worden regeleinden en spaties overgeslagen.",
                    },
                ],
                compare: {
                    columns: ["Tekens 62 · 63", "Opvulling =", "Ervoor"],
                    rows: {
                        base64: ["+ /", "Toegevoegd", "Niets"],
                        base64url: ["- _", "Standaard weggelaten", "Niets"],
                        "data-uri": ["+ /", "Toegevoegd", "data:…;base64,"],
                        "basic-auth": ["+ /", "Toegevoegd", "Basic"],
                    },
                },
                uses: "E-mailbijlagen (MIME), certificaten en sleutels (PEM), afbeeldingen die direct in HTML of CSS staan (data:-URI's), HTTP Basic-authenticatie, JWT (Base64URL), en binaire gegevens in JSON of configuratiebestanden.",
                pitfalls: [
                    "Base64 is geen versleuteling. De gebruikersnaam en het wachtwoord van Basic-authenticatie zijn alleen in Base64 geschreven, dus iedereen kan ze lezen — verstuur ze alleen via HTTPS.",
                    "Base64 en Base64URL verschillen alleen in de tekens 62 en 63 (+ / en - _). Geef je de ene vorm aan de decoder van de andere, dan mislukt die bij dat teken.",
                    "De = aan het einde is opvulling waardoor de lengte klopt. Base64URL laat die vaak weg (JWT ook). Deze tool leest het met of zonder =.",
                    "Tekst die naar Base64 is omgezet, hangt af van de tekenset. ‘안녕’ (Koreaans voor ‘hallo’) is 7JWI64WV in UTF-8 en vsiz5w== in EUC-KR. Ziet gedecodeerde tekst er onleesbaar uit, probeer dan een andere tekenset.",
                    "btoa() van de browser geeft een fout bij tekens buiten Latin-1 (zoals Koreaanse tekens). De tekst moet eerst worden omgezet in UTF-8-bytes.",
                ],
                notes: {
                    base64: "Het standaardalfabet van RFC 4648 §4. Voegt de opvulling = toe, en je kunt een regellengte kiezen (MIME 76 tekens, PEM 64).",
                    base64url:
                        "RFC 4648 §5. Gebruikt - _ in plaats van + /, zodat het zoals het is in URL's en bestandsnamen past. Opvulling wordt standaard weggelaten.",
                    "data-uri":
                        "RFC 2397. Zet een heel bestand in één URL, in de vorm data:…;base64,…. Past direct in <img src> van HTML of in CSS.",
                    "basic-auth":
                        "RFC 7617. De HTTP-authenticatieheader die user:password in Base64 schrijft. Zet de ingevoerde tekst zoals hij is om naar Base64 en zet Basic ervoor.",
                },
            },
        },
        base32: {
            title: "Base32",
            text: {
                summary: [
                    "Base32 schrijft bytes met 32 tekens. De standaardtekens zijn alleen de hoofdletters A–Z en de cijfers 2–7, dus het overleeft plekken die hoofdletters en kleine letters niet onderscheiden, en het is makkelijker voor te lezen of op te schrijven dan Base64. Daar staat tegenover dat elk teken maar 5 bits draagt, dus het resultaat is ongeveer 1,6 keer zo lang als het origineel.",
                    "RFC 4648 definieert het standaardalfabet (§6) en Base32hex (§7), dat begint met 0–9, zodat gesorteerde resultaten de volgorde van de oorspronkelijke bytes behouden. Crockford Base32 en z-base-32, die tekens weglaten die makkelijk te verwarren zijn, zijn varianten die apart voor mensen zijn gemaakt.",
                ],
                facts: [
                    { label: "Tekens", value: "32 tekens A–Z · 2–7, opvulling =" },
                    { label: "Blokken", value: "5 bytes (40 bits) → 8 tekens" },
                    { label: "Grootte", value: "n bytes → 8 × ⌈n ÷ 5⌉ tekens, ongeveer 1,6×" },
                    { label: "Hoofdlettergebruik", value: "Genegeerd bij het lezen" },
                    { label: "Standaard", value: "RFC 4648 §6 · §7 (2006)" },
                ],
                diagram:
                    "Het eerste en het laatste blok van 5 bytes van de bytes van de voorbeeldtekst. De 40 bits worden in acht groepen van 5 verdeeld, en elke waarde (0–31) kiest een teken. Is het laatste blok korter, dan worden er 0-bits aangevuld om de tekens te maken, en = vult aan tot acht.",
                how: [
                    {
                        title: "Neem telkens 5 bytes",
                        text: "40 is het kleinste getal dat zowel door 8 als door 5 deelbaar is, dus 5 bytes geven precies acht tekens.",
                    },
                    {
                        title: "Verdeel in 5 bits",
                        text: "Verdeel de 40 bits in acht groepen van 5. Vijf bits zijn een getal van 0–31.",
                    },
                    {
                        title: "Zet om in tekens",
                        text: "De standaard schrijft 0–25 als A–Z en 26–31 als 2–7. Base32hex schrijft 0–9 als 0–9 en 10–31 als A–V.",
                    },
                    {
                        title: "Vul het einde aan",
                        text: "Is het laatste blok 1, 2, 3 of 4 bytes, dan volgen op 2, 4, 5 of 7 tekens 6, 4, 3 of 1 =, zodat er acht zijn. f is MY======.",
                    },
                    {
                        title: "Bij het lezen",
                        text: "Hoofdletters en kleine letters zijn gelijk, en spaties en regeleinden worden overgeslagen. Het leest ook zonder =.",
                    },
                ],
                compare: {
                    columns: ["Tekens", "Opvulling", "Verschil"],
                    rows: {
                        base32: ["A–Z 2–7", "=", "Standaard"],
                        base32hex: [
                            "0–9 A–V",
                            "=",
                            "Gesorteerde resultaten behouden de volgorde van de oorspronkelijke bytes",
                        ],
                        "base32-crockford": [
                            "0–9 en A–Z zonder I L O U",
                            "Geen",
                            "Leest O als 0 en I, L als 1, en slaat - over",
                        ],
                        zbase32: [
                            "Kleine letters en cijfers zonder 0 l v 2",
                            "Geen",
                            "Herschikt zodat goed leesbare tekens staan waar ze het vaakst voorkomen",
                        ],
                    },
                },
                uses: "Geheime sleutels voor apps voor tweefactorauthenticatie (OTP) — het geheim in een otpauth://-URI is Base32. NSEC3-records in DNSSEC (Base32hex), bestandsnamen waarbij hoofdlettergebruik wordt genegeerd, codes die mensen voorlezen of opschrijven.",
                pitfalls: [
                    "Base32 en Base32hex hebben verschillende alfabetten en kunnen elkaar niet lezen. Dezelfde bytes worden 5SKY… en TIAO… (zie de voorbeelden hieronder).",
                    "OTP-sleutels worden zonder = geschreven (het key-URI-formaat van Google Authenticator schrijft voor dat het wordt weggelaten). Veel apps tonen ze in groepjes van vier — deze tool slaat spaties over en leest ze zonder =.",
                    "Deze tool voegt de controletekens van Crockford Base32 (* ~ $ = U) niet toe en leest ze ook niet.",
                    "z-base-32 gebruikt alleen kleine letters. In hoofdletters geschreven is het niet te lezen.",
                ],
                notes: {
                    base32: "Het standaardalfabet van RFC 4648 §6. Voegt de opvulling = toe, die je met ‘Opvulling (=)’ kunt weglaten.",
                    base32hex:
                        "RFC 4648 §7. Gebruikt 0–9 en A–V, dus gesorteerde resultaten behouden de volgorde van de oorspronkelijke bytes.",
                    "base32-crockford":
                        "Het alfabet van Douglas Crockford. Laat I L O U weg; leest O als 0 en I, L als 1, en slaat koppeltekens (-) over. Geen opvulling.",
                    zbase32:
                        "Een alfabet dat Zooko O'Whielacronx makkelijk leesbaar maakte voor mensen (2002). Laat 0 l v 2 weg en wordt in kleine letters geschreven. Geen opvulling.",
                },
            },
        },
        radix: {
            title: "Base58 · Base62 · Base36",
            text: {
                summary: [
                    "Deze familie leest alle bytes als één groot getal en schrijft dat met grondtal 58, 62 of 36. Anders dan Base64 en Base32, die per 3 of 5 bytes knippen, heeft ze geen blokken en dus geen opvulling, en het resultaat bestaat alleen uit cijfers en letters — een dubbelklik selecteert alles, en het past zoals het is in URL's en bestandsnamen.",
                    "Bitcoin gebruikt Base58 om adressen te schrijven; het laat + / weg en de tekens die makkelijk te verwarren zijn — 0 (nul), O (hoofdletter o), I (hoofdletter i), l (kleine L). Base58Check voegt aan het eind een controlewaarde van 4 bytes toe om kopieerfouten te vangen. Base62 en Base36 hebben geen standaard, dus de volgorde van hun tekens kan per programma verschillen.",
                ],
                facts: [
                    { label: "Eenheid", value: "De hele invoer is één getal" },
                    {
                        label: "Grootte",
                        value: "Base58 ongeveer 1,37× · Base62 ongeveer 1,34× · Base36 ongeveer 1,55×",
                    },
                    {
                        label: "Voorloopnulbytes",
                        value: "Elk wordt het eerste teken van het alfabet (1 in Base58, 0 in Base62 en Base36)",
                    },
                    {
                        label: "Controlewaarde",
                        value: "Alleen Base58Check — de eerste 4 bytes van twee keer toegepaste SHA-256",
                    },
                    {
                        label: "Standaard",
                        value: "De implementatie van Bitcoin voor Base58, geen voor Base62 en Base36",
                    },
                ],
                diagram:
                    "Base58 van de voorbeeldtekst: alle bytes gelezen als één getal, steeds opnieuw gedeeld door 58, en de resten geschreven als cijfers met grondtal 58. De waarde van elk cijfer (0–57) is een positie in het alfabet 123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz, en het teken daar is het resultaat — waarde 0 is 1, waarde 57 is z.",
                how: [
                    {
                        title: "Lees als één getal",
                        text: "Behandel de bytes als cijfers met grondtal 256 en voeg ze samen tot één getal. n bytes geven een getal van 8n bits.",
                    },
                    {
                        title: "Wissel van grondtal",
                        text: "Door dat getal steeds opnieuw door 58 (of 62, 36) te delen en de resten te verzamelen, krijg je de cijfers in dat grondtal. Omdat de hele invoer telkens opnieuw wordt gedeeld, groeit de tijd met het kwadraat van de lengte — deze tool neemt tot 8192 bytes.",
                    },
                    {
                        title: "Zet om in tekens",
                        text: "Elk cijfer wordt geschreven als het teken op die positie in het alfabet. Het Base58-alfabet van Bitcoin is 1–9, dan hoofdletters zonder I en O, dan kleine letters zonder l.",
                    },
                    {
                        title: "Behoud voorloopnulbytes",
                        text: "Bij het omzetten in een getal verdwijnen voorloopnulbytes (net zoals 007 en 7 hetzelfde getal zijn). Daarom krijgt elke voorloopnulbyte een eigen eerste teken van het alfabet — 00 00 61 62 63 is 11ZiCa in Base58.",
                    },
                    {
                        title: "Voeg de controlewaarde toe (Base58Check)",
                        text: "Voeg de eerste 4 bytes van twee keer toegepaste SHA-256 toe aan de bytes en schrijf het geheel in Base58. Bij het lezen wordt de controlewaarde opnieuw berekend; klopt die niet, dan wordt een fout in de controlesom gemeld.",
                    },
                ],
                compare: {
                    columns: ["Grondtal", "Alfabet", "Standaard"],
                    rows: {
                        base58: [
                            "58",
                            "1–9 A–Z a–z zonder 0 O I l (ook de volgordes van Flickr en Ripple, onder ‘Alfabet’)",
                            "Bitcoin",
                        ],
                        base58check: [
                            "58",
                            "Zelfde als Base58, met een controlewaarde van 4 bytes aan het eind",
                            "Bitcoin",
                        ],
                        base36: ["36", "0–9 a–z (ook in hoofdletters)", "Geen"],
                        base62: ["62", "0–9 A–Z a–z", "Geen"],
                        "base-custom": ["Het aantal opgegeven tekens", "Je eigen — standaard A–Z", "Geen"],
                    },
                },
                uses: "De oudere adressen van Bitcoin zijn Base58 met een controlewaarde van twee keer toegepaste SHA-256 (zoals BIP 173 ze beschrijft). Base62 en Base36 dienen voor korte ID's, sleutels en korte links die alleen uit letters en cijfers mogen bestaan.",
                pitfalls: [
                    "Dezelfde naam met een ander alfabet geeft een ander resultaat. Base58 heeft alfabetten van Bitcoin, Flickr en Ripple, en Base62 en Base36 hebben geen standaard, dus hun volgorde kan afwijken van andere programma's.",
                    "Voorloopnulbytes apart schrijven is de regel van Bitcoin en van de bibliotheek base-x. Een programma dat alleen het grondtal van een groot getal omzet, verliest voorloopnulbytes.",
                    "De lengte van het resultaat volgt niet alleen uit de lengte van de invoer. Bij hetzelfde aantal bytes kan een kleiner getal één teken korter zijn.",
                    "Hoofdletters en kleine letters verschillen, wat opschrijven of voorlezen lastig maakt. Dat is een van de redenen waarom Bitcoin nieuwe adressen naar Bech32 (BIP 173) heeft verplaatst.",
                    "Het is niet geschikt voor lange gegevens. Omdat de hele invoer telkens opnieuw wordt gedeeld, wordt het trager met het kwadraat van de lengte.",
                ],
                notes: {
                    base58: "Het alfabet van Bitcoin. ‘Alfabet’ kiest het alfabet van Flickr of van Ripple.",
                    base58check:
                        "Voegt de eerste 4 bytes van twee keer toegepaste SHA-256 toe aan de bytes en schrijft ze in Base58. Er wordt geen versiebyte toegevoegd — de controlewaarde komt achter de bytes precies zoals ze zijn opgegeven.",
                    base36: "0–9 en a–z. ‘Hoofdlettergebruik’ schrijft het in hoofdletters; bij het lezen maakt het niet uit.",
                    base62: "In de volgorde 0–9, A–Z, a–z. Hoofdletters en kleine letters verschillen.",
                    "base-custom":
                        "Je typt het alfabet zelf in. Het aantal tekens is het grondtal — het standaardalfabet A–Z geeft grondtal 26.",
                },
            },
        },
        base85: {
            title: "Base85 · basE91 · Base45",
            text: {
                summary: [
                    "Deze familie groepeert bytes in blokken van vaste grootte, leest elk blok als één getal en schrijft het als een paar cijfers met grondtal 85, 91 of 45. Vier bytes (2³² waarden) passen in vijf cijfers met grondtal 85 (85⁵ waarden, meer dan 2³²), dus Base85 schrijft 4 bytes als vijf tekens — 1,25×, minder dan de 1,33× van Base64.",
                    "Ascii85 komt uit het programma btoa en wordt gebruikt in PostScript en PDF; Z85 is de vorm van ZeroMQ, met tekens die zo zijn gekozen dat ze in strings in code passen; en het alfabet van RFC 1924 is de Base85 die git en Python gebruiken. basE91 schrijft telkens 13 of 14 bits als twee cijfers met grondtal 91 om kleiner te worden, en Base45 schrijft 2 bytes als drie van de 45 tekens van de alfanumerieke modus van QR-codes.",
                ],
                facts: [
                    {
                        label: "Blokken",
                        value: "Ascii85 · Z85 · RFC 1924: 4 bytes → 5 tekens / Base45: 2 bytes → 3 tekens / basE91: 13 of 14 bits → 2 tekens",
                    },
                    { label: "Grootte", value: "Base85 1,25× · basE91 1,14–1,23× · Base45 1,5×" },
                    {
                        label: "Tekens van Ascii85",
                        value: "Van ! (33) tot u (117), vier nulbytes als z, met <~ ~> eromheen",
                    },
                    {
                        label: "Standaard",
                        value: "RFC 9285 voor Base45, ZeroMQ RFC 32 voor Z85, implementaties voor de rest",
                    },
                ],
                diagram:
                    "Ascii85 van de eerste 4 bytes van de voorbeeldtekst, gelezen als één getal van 32 bits en geschreven als vijf cijfers met grondtal 85. Ascii85 schrijft de waarde d van een cijfer als het teken met code 33 + d — waarde 76 is m, tekencode 109. De rest van de bytes gaat op dezelfde manier per 4, en het geheel wordt omsloten door <~ en ~>.",
                how: [
                    {
                        title: "Neem telkens 4 bytes",
                        text: "Groepeer de bytes per vier en lees elke groep als een getal van 0–4294967295.",
                    },
                    {
                        title: "Vijf cijfers met grondtal 85",
                        text: "Deel dat getal vier keer door 85 om vijf cijfers te krijgen. 85⁵ is groter dan 2³², dus vijf cijfers kunnen elke 4 bytes schrijven.",
                    },
                    {
                        title: "Zet om in tekens",
                        text: "Ascii85 schrijft de waarde d als het teken met code 33 + d (van ! tot u); Z85 en RFC 1924 gebruiken eigen alfabetten. Ascii85 verkort 4 nulbytes tot het ene teken z.",
                    },
                    {
                        title: "Het laatste blok",
                        text: "Is het korter dan 4 bytes, dan wordt het voor de berekening aangevuld met 0, en voor k bytes worden alleen k + 1 tekens geschreven. Z85 doet dit niet en neemt alleen veelvouden van 4 bytes.",
                    },
                    {
                        title: "Base45",
                        text: "Lees 2 bytes als een getal van 0–65535 en schrijf het als drie cijfers met grondtal 45, het laagste cijfer eerst. Een losse laatste byte wordt twee cijfers (RFC 9285 §4).",
                    },
                    {
                        title: "basE91",
                        text: "Verzamel bits; is de waarde van 13 bits groter dan 88, neem dan 13 bits, anders 14, en schrijf ze als twee cijfers met grondtal 91. Omdat de genomen hoeveelheid van de gegevens afhangt, hangt ook de lengte van het resultaat ervan af.",
                    },
                ],
                compare: {
                    columns: ["Blokken", "Grootte", "Kenmerken"],
                    rows: {
                        ascii85: [
                            "4 bytes → 5 tekens",
                            "1,25×",
                            "Omsloten door <~ ~>, vier nulbytes als z, gebruikt \" ' \\ < > &",
                        ],
                        z85: [
                            "4 bytes → 5 tekens",
                            "1,25×",
                            "Geen aanhalingstekens of backslashes, alleen veelvouden van 4 bytes",
                        ],
                        base85: ["4 bytes → 5 tekens", "1,25×", "Alfabet van RFC 1924 (git, Python)"],
                        base91: ["13 of 14 bits → 2 tekens", "1,14–1,23×", "91 tekens, zonder - \\ '"],
                        base45: [
                            "2 bytes → 3 tekens",
                            "1,5×",
                            "De 45 tekens van de alfanumerieke QR-modus (spatie inbegrepen)",
                        ],
                    },
                },
                uses: "Binaire gegevens in PDF en PostScript (Ascii85), binaire patches van git (alfabet van RFC 1924), en de QR-codes van het digitale coronacertificaat van de EU (Base45 — de gecomprimeerde gegevens worden in Base45 geschreven en in de QR-code gezet).",
                pitfalls: [
                    "De naam Base85 omvat meerdere vormen. Ascii85, Z85 en RFC 1924 schrijven dezelfde bytes met andere tekens en kunnen elkaar niet lezen — ook de drie voorbeelden hieronder verschillen allemaal.",
                    "Z85 neemt alleen veelvouden van 4 bytes. De lengte passend maken is de taak van wie schrijft (ZeroMQ RFC 32). De voorbeeldtekst is 14 bytes, dus het voorbeeld van Z85 mislukt.",
                    "De tekens van Ascii85 omvatten \" ' \\ < > &, dus om het in JSON, XML of een string in code te zetten, is nog een ronde escapen nodig. Daarom is Z85 ontstaan.",
                    "Resultaten van Base45 kunnen spaties en % bevatten (het voorbeeld hieronder heeft ze). Buiten QR-codes, en vooral in URL's, past het niet.",
                    "Voor basE91 bestaan geen officiële testwaarden en weinig implementaties. Controleer of het andere programma het kan lezen voordat je gegevens uitwisselt.",
                ],
                notes: {
                    ascii85:
                        "4 bytes als vijf tekens. 85 tekens van ! tot u, vier nulbytes als z. Zet ‘Omsluiten met <~ ~>’ uit om het zonder de markeringen te schrijven.",
                    z85: "ZeroMQ RFC 32. De tekens zijn zo gekozen dat ze tussen aanhalingstekens in code passen. Codeert alleen veelvouden van 4 bytes.",
                    base85: "Schrijft telkens 4 bytes met het alfabet van RFC 1924 (0–9 A–Z a–z en 23 symbolen). Zelfde als b85encode van Python. RFC 1924 zelf, gepubliceerd op 1 april 1996, is een manier om één IPv6-adres als getal van 128 bits te schrijven.",
                    base91: "basE91 van Joachim Henke. Gebruikt 91 van de 94 afdrukbare ASCII-tekens en laat - \\ ' weg.",
                    base45: "RFC 9285. Schrijft 2 bytes als drie van de 45 tekens van de alfanumerieke modus van QR-codes (0–9 A–Z spatie $ % * + - . / :).",
                },
            },
        },
        bech32: {
            title: "Bech32",
            text: {
                summary: [
                    "Bech32 is gemaakt om de SegWit-adressen van Bitcoin te schrijven (die met bc1 beginnen). Het bestaat uit een menselijk leesbaar deel (hrp), het scheidingsteken 1, de gegevens met de bytes per 5 bits geschreven, en een controlesom van zes tekens. Het mengt nooit hoofdletters en kleine letters en gebruikt maar 32 tekens, zonder de tekens die makkelijk te verwarren zijn, dus het is makkelijk op te schrijven, en de controlesom vangt kopieerfouten.",
                    "Bech32m is een herziening die alleen één constante aan het eind van de berekening van de controlesom verandert (BIP 350). Bech32 heeft een zwakte: als het laatste teken p is, komt het invoegen of verwijderen van q vlak ervoor nog steeds door de controlesom. Daarom worden SegWit-adressen vanaf versie 1 in Bech32m geschreven.",
                ],
                facts: [
                    { label: "Opbouw", value: "Menselijk leesbaar deel + 1 + gegevens + controlesom van zes tekens" },
                    {
                        label: "Tekens",
                        value: "qpzry9x8gf2tvdw0s3jn54khce6mua7l — 32 tekens, 0–9 a–z zonder 1 b i o",
                    },
                    { label: "Lengte", value: "Hoogstens 90 tekens in totaal" },
                    { label: "Hoofdlettergebruik", value: "Alles klein of alles hoofdletters — gemengd is ongeldig" },
                    { label: "Controlesom", value: "Vindt altijd tot vier verkeerde tekens" },
                    { label: "Standaard", value: "BIP 173 · BIP 350" },
                ],
                diagram:
                    "Bech32 van de voorbeeldtekst, met het menselijk leesbare deel ‘data’. Boven het resultaat in zijn delen; onder hoe het gegevensdeel uit de bytes ontstaat — de bytes achter elkaar gezet en elke 5 bits geknipt, elke waarde (0–31) geschreven als een teken van het Bech32-alfabet. De overgebleven bits worden met 0 aangevuld om nog één teken te maken, en er is geen opvulling.",
                how: [
                    {
                        title: "Knip elke 5 bits",
                        text: "Zet de bytes achter elkaar en knip ze vanaf het begin elke 5 bits. De overgebleven bits worden met 0 aangevuld. De bitvolgorde is dezelfde als bij Base32; alleen het alfabet verschilt.",
                    },
                    {
                        title: "Zet om in tekens",
                        text: "Schrijf de waarden 0–31 als het teken op die positie in qpzry9x8gf2tvdw0s3jn54khce6mua7l. Waarde 0 is q.",
                    },
                    {
                        title: "Voeg de controlesom toe",
                        text: "Bereken een controlesom met een BCH-code over het menselijk leesbare deel en de gegevens, en voeg zes tekens toe. Bech32m past aan het eind een XOR toe met de constante 0x2bc830a3 in plaats van 1.",
                    },
                    {
                        title: "Zet het begin ervoor",
                        text: "Zet het menselijk leesbare deel (bc of tb voor Bitcoin) en het scheidingsteken 1 ervoor. Het menselijk leesbare deel kan zelf ook 1 bevatten, dus bij het lezen geldt de laatste 1 als scheidingsteken.",
                    },
                ],
                compare: {
                    columns: ["Constante van de controlesom", "Gebruik"],
                    rows: {
                        bech32: ["1", "SegWit-adressen van versie 0 (bc1q…)"],
                        bech32m: ["0x2bc830a3", "SegWit-adressen vanaf versie 1"],
                    },
                },
                uses: "De SegWit-adressen van Bitcoin. Als deze tool een Bitcoin-adres decodeert waarvan het menselijk leesbare deel bc, tb of bcrt is, toont hij de witnessversie apart.",
                pitfalls: [
                    "Bech32 en Bech32m verschillen alleen in de controlesom. Bij dezelfde gegevens veranderen alleen de laatste zes tekens (de twee resultaten in de voorbeelden hieronder), en wie het ene als het andere leest, krijgt een fout in de controlesom.",
                    "De gegevens van een Bitcoin-adres zijn niet de bytes zoals ze zijn. Het eerste teken is de witnessversie (0–16) en daarna volgt het programma — deze tool herkent die vorm en toont de versie apart.",
                    "Gemengde hoofdletters en kleine letters zijn ongeldig. Helemaal in hoofdletters in een QR-code gezet, gebruikt het de alfanumerieke modus en wordt het kleiner.",
                    "Boven de 90 tekens in totaal kan het niet worden geschreven. Met het menselijk leesbare deel data kunnen de gegevens tot 49 bytes zijn.",
                ],
                notes: {
                    bech32: "BIP 173. ‘Menselijk leesbaar deel’ begint als data — voor een Bitcoin-adres is het bc.",
                    bech32m:
                        "BIP 350. Alleen de constante van de controlesom verschilt; de rest is hetzelfde als Bech32.",
                },
            },
        },
        uu: {
            title: "uuencode · xxencode",
            text: {
                summary: [
                    "uuencode is een oude manier om bestanden per e-mail of via Usenet-nieuwsgroepen te versturen. Het zet bytes om in tekens die de systemen onderweg niet beschadigen. Net als Base64 schrijft het 3 bytes als vier tekens van 6 bits, maar elk teken is de tekencode van de waarde plus 32, elke regel begint met zijn aantal bytes, en het geheel wordt omsloten door een regel begin en een regel end.",
                    "xxencode behoudt dezelfde opbouw en verandert alleen de tekens, naar + - 0–9 A–Z a–z, zodat ze gelijk blijven op systemen met verschillende tekensets, zoals ASCII en EBCDIC (IBM-mainframes). Beide hebben grotendeels plaatsgemaakt voor de Base64 van MIME.",
                ],
                facts: [
                    { label: "Blokken", value: "3 bytes → 4 tekens" },
                    {
                        label: "Regels",
                        value: "Tot 45 bytes (60 tekens) per regel, met een lengteteken ervoor",
                    },
                    {
                        label: "Tekens",
                        value: "uuencode: de tekencode van waarde + 32 (waarde 0 is `), xxencode: +-0–9A–Za–z",
                    },
                    { label: "Eromheen", value: "begin 644 bestandsnaam … ` … end" },
                    { label: "Standaard", value: "POSIX voor uuencode, geen voor xxencode" },
                ],
                diagram:
                    "De voorbeeldtekst in uuencode. Boven de delen van het resultaat — de regel begin, het lengteteken met het aantal bytes van de regel (32 + bytes), de gegevens, dan de regel met nul bytes en de regel end. Onder hoe de gegevens ontstaan: 3 bytes worden in vier groepen van 6 bits verdeeld, die elk worden geschreven als het teken waarvan de code de waarde plus 32 is. Is het laatste blok korter, dan vullen nulbytes het aan en worden alle vier tekens geschreven, en waarde 0 wordt geschreven als ` in plaats van een spatie.",
                how: [
                    {
                        title: "Regel begin",
                        text: "Begin met een regel met begin, de rechten (644) en de bestandsnaam. Zet ‘Regels begin en end’ uit om alleen de gegevensregels te schrijven.",
                    },
                    {
                        title: "45 bytes per regel",
                        text: "Verdeel de bytes in regels van 45, en begin elke regel met het teken voor zijn aantal bytes plus 32. 45 bytes is M (77), dus in een lang bestand begint elke regel met M.",
                    },
                    {
                        title: "3 bytes als vier tekens",
                        text: "Verdeel 3 bytes in vier groepen van 6 bits en schrijf elke waarde (0–63) als het teken met code waarde + 32. POSIX staat toe dat waarde 0 (een spatie) als ` wordt geschreven, en deze tool schrijft `.",
                    },
                    {
                        title: "Slotregels",
                        text: "Na de laatste gegevensregel komen een regel met nul bytes (één `) en de regel end.",
                    },
                    {
                        title: "xxencode",
                        text: "Dezelfde opbouw, met het alfabet +-0123456789A–Za–z. Het lengteteken gebruikt hetzelfde alfabet.",
                    },
                ],
                compare: {
                    columns: ["Tekens voor 0–63", "Lengteteken van een regel van 45 bytes"],
                    rows: {
                        uuencode: ['Tekencodes 32–95 (` ! " # … _), 0 als `', "M"],
                        xxencode: ["+ - 0–9 A–Z a–z", "h"],
                    },
                },
                uses: "Bestanden die via oude e-mail en Usenet werden verstuurd. De Base64 van MIME heeft de plaats ervan ingenomen, maar in oude archieven en Unix-tools kom je het nog tegen.",
                pitfalls: [
                    "De tekens van uuencode bevatten veel symbolen, die beschadigd kunnen raken op systemen die tekensets omzetten (ASCII ↔ EBCDIC). xxencode voorkomt dat door alleen letters, cijfers, + en - te gebruiken.",
                    "uuencode en Base64 knippen de bits op dezelfde manier, maar hebben verschillende alfabetten en kunnen elkaar niet lezen. Een regel begin betekent uuencode of xxencode.",
                    "POSIX heeft ook een Base64-vorm die begint met begin-base64. De uuencode van deze tool schrijft alleen de oude vorm (begin … end).",
                ],
                notes: {
                    uuencode:
                        "Het historische algoritme van POSIX. Waarde 0 wordt geschreven als `. ‘Bestandsnaam’ verandert de naam op de regel begin.",
                    xxencode: "De opbouw van uuencode met het alfabet +-0–9A–Za–z. Het heeft geen standaard.",
                },
            },
        },
        numbers: {
            title: "Hexadecimaal · binair · octaal · decimaal",
            text: {
                summary: [
                    "De eenvoudigste manier om bytes als getallen te schrijven. Een byte is een getal van 0–255, dus er zijn twee hexadecimale cijfers nodig, acht binaire, drie octale of één tot drie decimale. Meer een notatie om bytes te tonen dan een codering: in het resultaat kun je elke byte aanwijzen.",
                    "Hexadecimaal (Base16 in RFC 4648) is de feitelijke standaard om bytes te schrijven. Een hexdump is de vorm van xxd, met de offset, het hexadecimaal en de tekens naast elkaar, 16 bytes per regel.",
                ],
                facts: [
                    { label: "Hexadecimaal", value: "2 tekens per byte (00–ff), 2×" },
                    { label: "Binair", value: "8 tekens per byte (00000000–11111111)" },
                    { label: "Octaal", value: "3 tekens per byte (000–377)" },
                    { label: "Decimaal", value: "1–3 tekens per byte (0–255)" },
                    { label: "Hexdump", value: "16 bytes per regel — offset · hexadecimaal · tekens" },
                ],
                diagram:
                    "Voor elk teken van de voorbeeldtekst de UTF-8-bytes, op vier manieren geschreven. Een Koreaans teken is 3 bytes; Latijnse letters en symbolen zijn 1 byte. De twee hexadecimale cijfers zijn de eerste 4 bits en de laatste 4 bits van de byte; binair schrijft de acht bits zoals ze zijn, en octaal per drie bits (twee voor het eerste cijfer).",
                how: [
                    {
                        title: "Bytes als getallen",
                        text: "Een byte is een getal van 0–255. Alleen het grondtal waarin het wordt geschreven, verandert.",
                    },
                    {
                        title: "Hexadecimaal",
                        text: "De eerste 4 bits en de laatste 4 bits worden elk één teken 0–9 a–f. Zo tonen twee hexadecimale cijfers de bits in één oogopslag — e is 1110 en c is 1100, dus ec is 11101100.",
                    },
                    {
                        title: "Scheidingsteken",
                        text: "‘Scheidingsteken’ kiest een spatie, een dubbele punt, 0x of \\x. Bij het lezen wordt elk scheidingsteken geaccepteerd.",
                    },
                    {
                        title: "Hexdump",
                        text: "Elke 16 bytes vormen een regel met de offset (acht hexadecimale cijfers), het hexadecimaal in paren van bytes, en de bytes getoond als tekens. Bytes die niet als teken te tonen zijn, worden geschreven als een punt (.). Het komt teken voor teken overeen met wat xxd schrijft.",
                    },
                ],
                compare: {
                    columns: ["Eén byte", "‘안’ (EC 95 88 in UTF-8)"],
                    rows: {
                        hex: ["2 tekens", "ec9588"],
                        hexdump: ["2 tekens, met de offset en tekens op elke regel", "ec95 88"],
                        binary: ["8 tekens", "11101100 10010101 10001000"],
                        octal: ["3 tekens", "354 225 210"],
                        decimal: ["1–3 tekens", "236 149 136"],
                    },
                },
                uses: "Waarden uit bytes schrijven, zoals hashes en sleutels (hexadecimaal), het begin van een bestand bekijken (hexdump), elke bit zien (binair).",
                pitfalls: [
                    "Hexadecimaal ‘48’ is één byte (H), niet het getal 48. Als decimale byte is dezelfde H 72.",
                    "In hexadecimaal maakt het verschil tussen hoofdletters en kleine letters niets uit — EC en ec zijn dezelfde byte. ‘Hoofdlettergebruik’ telt alleen bij het schrijven.",
                    "Tekst die naar hexadecimaal is omgezet, hangt af van de tekenset. ‘안’ is ec 95 88 in UTF-8 en be c8 in EUC-KR.",
                    "Decimale bytes hebben 1–3 cijfers, dus als ze zijn geschreven met ‘Scheidingsteken’ op ‘Geen’, zijn ze niet meer te scheiden — zo geschreven tekst kan niet worden gelezen.",
                ],
                notes: {
                    hex: "De Base16 van RFC 4648 §8. Kies ‘Hoofdlettergebruik’ en ‘Scheidingsteken’ (spatie, dubbele punt, 0x, \\x).",
                    hexdump: "De vorm van xxd. Leest ook wat hexdump -C, xxd -a en xxd -s schrijven.",
                    binary: "Acht cijfers 0 en 1 voor elke byte.",
                    octal: "Drie octale cijfers voor elke byte (000–377).",
                    decimal: "Een getal van 0–255 voor elke byte. ‘Scheidingsteken’ kiest een spatie of een komma.",
                },
            },
        },
        codepoints: {
            title: "Codepunten",
            text: {
                summary: [
                    "Unicode geeft elk teken ter wereld een nummer. Dat nummer is het codepunt, geschreven als U+ en vier of meer hexadecimale cijfers — ‘안’ is U+C548 en 😀 is U+1F600. Een codepunt is het nummer van een teken, geen bytes, dus de tekenset maakt niet uit.",
                    "UTF-8 en UTF-16 zijn manieren om dat nummer als bytes op te slaan. UTF-8 gebruikt 1–4 bytes, afhankelijk van de grootte van het getal; UTF-16 gebruikt één eenheid van 2 bytes (tot U+FFFF) of twee daarvan, een surrogaatpaar. De \\u-escapes van JavaScript en Java schrijven UTF-16-eenheden, dus 😀 wordt er twee: \\uD83D\\uDE00.",
                ],
                facts: [
                    { label: "Bereik", value: "U+0000 – U+10FFFF" },
                    { label: "Notatie met U+", value: "Hexadecimaal in hoofdletters, vier cijfers of meer" },
                    { label: "UTF-8", value: "1 byte tot U+007F, 2 tot U+07FF, 3 tot U+FFFF, 4 daarboven" },
                    { label: "UTF-16", value: "2 bytes tot U+FFFF, daarboven een surrogaatpaar van 4 bytes" },
                ],
                diagram:
                    "Voor elk teken van de voorbeeldtekst naast elkaar: codepunt, UTF-8-bytes, codepunt in decimaal en JavaScript-escape. Een Koreaans teken is 3 bytes in UTF-8, maar als codepunt één getal. 😀, voorbij U+FFFF, is 4 bytes in UTF-8 en twee surrogaten in JavaScript.",
                how: [
                    {
                        title: "Tekens naar getallen",
                        text: "Zoek het nummer van elk teken op in de Unicode-tabel. ‘안’ is nummer 50504, C548 in hexadecimaal.",
                    },
                    {
                        title: "Notatie met U+",
                        text: "Schrijf het getal hexadecimaal, met voorloopnullen tot vier cijfers — een komma is U+002C. ‘Hoofdlettergebruik’ kan kleine letters kiezen.",
                    },
                    {
                        title: "Decimale notatie",
                        text: "Schrijf hetzelfde getal decimaal. De &#50504; van HTML is dit getal.",
                    },
                    {
                        title: "Scheidingsteken",
                        text: "Tekens worden gescheiden door spaties. Voor decimaal kun je ‘Scheiden met komma's’ kiezen.",
                    },
                ],
                compare: {
                    columns: ["‘안’", "‘😀’", "Gebruik"],
                    rows: {
                        codepoints: ["U+C548", "U+1F600", "Unicode-tabellen, documenten"],
                        "decimal-codepoints": ["50504", "128512", "Decimale verwijzingen in HTML, programma's"],
                    },
                },
                uses: "Uitzoeken wat een teken is — onzichtbare tekens opsporen (U+200B spatie zonder breedte, U+00A0 harde spatie) of tekens die op elkaar lijken uit elkaar houden. Precies naar een teken verwijzen in een document.",
                pitfalls: [
                    "Een codepunt en UTF-8-bytes zijn verschillende getallen. ‘안’ is U+C548, maar de UTF-8-bytes zijn EC 95 88 — wie ze verwisselt en \\xC5\\x48 schrijft, krijgt een ander teken.",
                    "De stringlengte in JavaScript en Java telt UTF-16-eenheden. 😀 is één teken, maar heeft lengte 2.",
                    "Wat eruitziet als één teken, kunnen meerdere codepunten zijn. ‘é’ kan de enkele U+00E9 zijn, of e gevolgd door het combinerende accent U+0301.",
                ],
                notes: {
                    codepoints: "Schrijft elk teken als U+XXXX. ‘Hoofdlettergebruik’ kan kleine letters kiezen.",
                    "decimal-codepoints":
                        "Dezelfde getallen in decimaal. Zet ‘Scheiden met komma's’ aan om ze met komma's te scheiden.",
                },
            },
        },
        url: {
            title: "URL-codering",
            text: {
                summary: [
                    "URL-codering (procentcodering) schrijft tekens die niet zoals ze zijn in een URL passen, als % en twee hexadecimale cijfers. De tekst wordt eerst omgezet in bytes, en elke byte wordt één %XX, dus ‘안’ wordt zijn drie UTF-8-bytes, %EC%95%88.",
                    "Welke tekens blijven zoals ze zijn, hangt af van het gebruik. In één deel van een URL (een zoekterm, een parameterwaarde) moeten zelfs tekens die in een URL iets betekenen, zoals & = ? /, veranderen; als een hele URL wordt behandeld, moeten die tekens blijven, zodat de URL zijn structuur houdt. De waarden die HTML-formulieren versturen, zijn weer een andere vorm, die een spatie als + schrijft.",
                ],
                facts: [
                    { label: "Vorm", value: "%XX — drie tekens per byte, hexadecimaal in hoofdletters" },
                    { label: "Altijd behouden", value: "A–Z a–z 0–9 - . _ ~ (niet-gereserveerd in RFC 3986)" },
                    { label: "Betekenisvol in URL's", value: ": / ? # [ ] @ ! $ & ' ( ) * + , ; =" },
                    { label: "Standaard", value: "RFC 3986 (2005), de WHATWG URL Standard voor formulieren" },
                ],
                diagram:
                    "Wat drie URL-coderingen voor elk teken van de voorbeeldtekst schrijven. Alle drie veranderen Koreaanse tekens en spaties, maar alleen de codering voor hele URL's behoudt = & / ?. Formuliercodering schrijft een spatie als + in plaats van %20.",
                how: [
                    {
                        title: "Zet om in bytes",
                        text: "De tekst wordt met de tekenset (standaard UTF-8) omgezet in bytes. Voor de URL's van oudere sites die EUC-KR gebruiken, verander je de tekenset om hetzelfde resultaat te krijgen.",
                    },
                    {
                        title: "Kies wat blijft",
                        text: "Elke codering heeft een set tekens die ze behoudt (tabel hieronder). Elke andere byte verandert.",
                    },
                    {
                        title: "Schrijf %XX",
                        text: "Elke byte die verandert, wordt % en twee hexadecimale cijfers in hoofdletters. Een spatie is %20, en % zelf is %25.",
                    },
                    {
                        title: "Bij het lezen",
                        text: "%XX wordt teruggezet in bytes, en de tekenset maakt er tekst van. Een % zonder twee hexadecimale cijfers erna wordt op die plek als fout gemeld — browsers laten zo'n % staan zoals hij is.",
                    },
                ],
                compare: {
                    columns: ["Behouden", "Spatie", "& = ? /"],
                    rows: {
                        url: ["A–Z a–z 0–9 - _ . ! ~ * ' ( )", "%20", "Veranderd"],
                        "url-reserved": ["Die, plus ; , / ? : @ & = + $ #", "%20", "Behouden"],
                        "url-all": ["Geen", "%20", "Veranderd"],
                        form: ["A–Z a–z 0–9 * - . _", "+", "Veranderd"],
                        query: [
                            "Zelfde als formulier — één naam en waarde per regel",
                            "+",
                            "Alleen de = tussen naam en waarde behouden",
                        ],
                        rfc8187: ["A–Z a–z 0–9 ! # $ & + - . ^ _ ` | ~", "%20", "Alleen & behouden"],
                        rfc2231: ["Zelfde als RFC 8187", "%20", "Alleen & behouden"],
                    },
                },
                uses: "Zoektermen en parameterwaarden in URL's (URL-codering), hele URL's (de vorm voor hele URL's), wat HTML-formulieren versturen (formuliercodering), en Koreaanse of andere niet-ASCII-namen van gedownloade bestanden (filename*=UTF-8''… in HTTP-headers, MIME-parameters in e-mail).",
                pitfalls: [
                    "Een hele URL omzetten met ‘URL-codering’ verandert ook :// en / en maakt de URL kapot. Andersom laat ‘hele URL’ bij een parameterwaarde de & = in de waarde staan en kapt die af — de a=1&b=… van de voorbeeldtekst is zo'n geval.",
                    "+ betekent alleen in formulieren een spatie. Om een teken dat echt + was te versturen naar een plek die formulieren leest, schrijf je het als %2B.",
                    "Twee keer coderen maakt van % een %25 (%20 → %2520). %25 in een resultaat betekent dat een al gecodeerde waarde opnieuw is gecodeerd.",
                    "Een andere tekenset geeft een ander resultaat. ‘한글’ (Koreaans voor ‘Hangul’) is %ED%95%9C%EA%B8%80 in UTF-8 en %C7%D1%B1%DB in EUC-KR.",
                ],
                notes: {
                    url: "Zelfde als encodeURIComponent van JavaScript. Voor één deel van een URL — een zoekterm, een parameterwaarde, één segment van een pad.",
                    "url-reserved":
                        "Zelfde als encodeURI. Behoudt de structuur van de URL (: / ? # & =) en verandert alleen tekens zoals Koreaanse tekens en spaties.",
                    "url-all": "Elke byte als %XX, letters en cijfers inbegrepen.",
                    form: "De vorm van HTML-formulieren (application/x-www-form-urlencoded). Schrijft een spatie als +.",
                    query: "Schrijft elke regel, een naam en een waarde verbonden door =, in formuliercodering en verbindt de regels met &. Decoderen splitst een querystring of een URL in namen en waarden, één per regel.",
                    rfc8187:
                        "De vorm die in parameters van HTTP-headers (filename* in Content-Disposition en andere) de tekenset vermeldt, UTF-8''…. Er kan een ‘Taaltag’ worden toegevoegd.",
                    rfc2231: "De parametervorm van e-mailheaders (MIME). Geschreven met *= na de ‘Parameternaam’.",
                },
            },
        },
        markup: {
            title: "HTML- en XML-entiteiten",
            text: {
                summary: [
                    "In HTML en XML begint < een tag en & een entiteit. Om zulke tekens als zichzelf te tonen, moeten ze met een naam of een nummer worden geschreven, als &lt; of &amp;. Dit zijn tekenverwijzingen (entiteiten); ze werken met tekens, dus de tekenset maakt niet uit.",
                    "HTML heeft 2231 benoemde verwijzingen zoals &copy;, terwijl XML er maar vijf heeft: &lt; &gt; &amp; &quot; &apos;. Tekens zonder naam worden in beide met een nummer geschreven — &#50504; (decimaal) of &#xC548; (hexadecimaal).",
                ],
                facts: [
                    { label: "Moet veranderen", value: "De vijf tekens < > & \" '" },
                    {
                        label: "Benoemde verwijzingen",
                        value: "2231 in HTML (inclusief 106 oude namen zonder ;), 5 in XML",
                    },
                    { label: "Numerieke verwijzingen", value: "&#…; (decimaal) · &#x…; (hexadecimaal)" },
                    { label: "Standaard", value: "WHATWG HTML · XML 1.0" },
                ],
                diagram:
                    "De voorbeeldtekst geschreven met ‘Te escapen tekens’ op ‘Ook niet-ASCII’ (standaard veranderen alleen de vijf speciale tekens). Beide schrijven de speciale tekens met dezelfde namen en de Koreaanse tekens als hexadecimale getallen. © heeft in HTML een naam (&copy;) en wordt daarmee geschreven; XML heeft er geen en schrijft een getal.",
                how: [
                    {
                        title: "Kies wat verandert",
                        text: "Standaard veranderen alleen de vijf < > & \" '. ‘Ook niet-ASCII’ verandert ook tekens buiten ASCII, zoals Koreaanse tekens en symbolen, en ‘Alle tekens’ (HTML) verandert zelfs Latijnse letters.",
                    },
                    {
                        title: "Kies de vorm",
                        text: "HTML schrijft een naam (&amp;) als die er is, en anders een hexadecimaal getal. Met ‘Vorm’ kun je alleen decimaal of alleen hexadecimaal gebruiken. XML schrijft standaard hexadecimale getallen.",
                    },
                    {
                        title: "Bij het lezen",
                        text: "HTML wordt gelezen zoals een browser lopende tekst leest — de 2231 namen, oude namen zonder hun ; en de uitzonderingen voor getallen (0 is U+FFFD, 0x80–0x9F zijn de tekens van Windows-1252). XML leest alleen de vijf namen en de nummers van tekens die XML toestaat, en meldt de rest als fout.",
                    },
                ],
                compare: {
                    columns: ["Benoemde verwijzingen", "Numerieke verwijzingen", "©"],
                    rows: {
                        html: ["2231 (&copy; &nbsp; …)", "&#169; · &#xA9;", "&copy;"],
                        xml: ["Vijf: &lt; &gt; &amp; &quot; &apos;", "&#169; · &#xA9;", "&#xA9;"],
                    },
                },
                uses: "Tekst die mensen hebben ingevoerd tonen in HTML (zodat die niet als tags wordt gelezen), tekst in XML en RSS zetten, speciale symbolen in documenten schrijven.",
                pitfalls: [
                    "Tekens omzetten in entiteiten maakt nog niet elke plek veilig. Attribuutwaarden moeten tussen aanhalingstekens staan, en sommige plekken hebben andere regels nodig, zoals binnen <script> of een javascript: in href.",
                    "Twee keer omzetten verandert de & nog een keer (&amp;lt;), en &lt; verschijnt zo op het scherm.",
                    "In lopende tekst leest HTML ook oude namen zonder hun ; — &copy=1 wordt gelezen als ©=1. Een & in tekst altijd als &amp; schrijven is veilig.",
                    "XML kent de namen van HTML niet (&nbsp; &copy;). Tekst die uit HTML is overgenomen, mislukt precies daar als hij als XML wordt gelezen.",
                ],
                notes: {
                    html: "Kent de 2231 namen van WHATWG HTML. Kies ‘Te escapen tekens’ en ‘Vorm’ (naam, decimaal, hexadecimaal).",
                    xml: "De vijf namen van XML 1.0. Kies ‘Te escapen tekens’ en ‘Vorm’ (hexadecimaal, decimaal).",
                },
            },
        },
        punycode: {
            title: "Punycode · geïnternationaliseerde domeinnamen",
            text: {
                summary: [
                    "Domeinnamen konden oorspronkelijk alleen letters, cijfers en koppeltekens bevatten. Domeinen in het Koreaans en andere schriften werken doordat elk deel tussen de punten (een label) met Punycode wordt omgezet in een ASCII-string en het voorvoegsel xn-- krijgt — ‘한국어.kr’ is eigenlijk xn--3e0bk47br7k.kr.",
                    "Punycode (RFC 3492) kopieert eerst de ASCII-tekens van een tekst zoals ze zijn, en schrijft dan na een koppelteken waar elk ander teken komt en welk teken het is, als cijfers met grondtal 36 (a–z 0–9). Geïnternationaliseerde domeinnamen (IDNA) zijn de regel die xn-- vóór dat resultaat zet.",
                ],
                facts: [
                    {
                        label: "Tekens van het resultaat",
                        value: "a–z 0–9 - (grondtal 36: a–z zijn 0–25, 0–9 zijn 26–35)",
                    },
                    { label: "Scheidingsteken", value: "De laatste - na de ASCII-tekens" },
                    { label: "Domeinvoorvoegsel", value: "xn--" },
                    { label: "Labellengte", value: "Hoogstens 63 bytes, xn-- inbegrepen" },
                    { label: "Standaard", value: "RFC 3492 (2003) · RFC 5890 · 5891 (2010)" },
                ],
                diagram:
                    "Hoe de voorbeeldtekst Punycode en een domeinnaam wordt. De ASCII-tekens blijven zoals ze zijn, in volgorde, gevolgd door een koppelteken. Voor de andere tekens wordt berekend welk codepunt waar komt, als verschillen, en dat wordt geschreven als getallen van variabele lengte met grondtal 36. Een domeinnaam krijgt xn-- ervoor.",
                how: [
                    {
                        title: "Kopieer de ASCII-tekens",
                        text: "Schrijf de ASCII-tekens van de tekst zoals ze zijn, in volgorde, en zet er een - achter als die er zijn.",
                    },
                    {
                        title: "Posities en waarden van de rest",
                        text: "Neem de niet-ASCII-tekens één voor één vanaf het kleinste codepunt, en combineer ‘op welke positie van de tekst tot nu toe het komt’ en ‘hoeveel het codepunt is gegroeid’ tot één getal (een delta).",
                    },
                    {
                        title: "Variabele lengte met grondtal 36",
                        text: "Schrijf dat getal als getal van variabele lengte met grondtal 36. Elk cijfer heeft een drempel, en een cijfer daaronder beëindigt het getal, zodat getallen elkaar opvolgen zonder scheidingstekens. De drempel past zich aan de getallen ervoor aan (bias).",
                    },
                    {
                        title: "Voeg xn-- toe (IDNA)",
                        text: "Een domeinnaam wordt label voor label omgezet. Labels met alleen ASCII blijven zoals ze zijn; de andere worden in kleine letters en NFC gezet, omgezet in Punycode, en krijgen xn--.",
                    },
                ],
                compare: {
                    columns: ["‘한국어.kr’", "‘Bücher.de’"],
                    rows: {
                        punycode: [".kr-lt8l948gbwt", "Bcher.de-65a"],
                        idna: ["xn--3e0bk47br7k.kr", "xn--bcher-kva.de"],
                    },
                },
                uses: "Niet-ASCII-domeinen, zoals Koreaanse of Japanse, gebruiken in DNS, certificaten en e-mailadressen. Een Koreaans domein dat in de adresbalk van een browser wordt getypt, wordt voor de verbinding echt omgezet in de vorm met xn--.",
                pitfalls: [
                    "Een Punycode-resultaat alleen is geen domein. Wie 한국어.kr in zijn geheel omzet met ‘Punycode’, behandelt de punt als deel van één tekst en krijgt een verkeerde waarde (tabel hierboven) — gebruik voor domeinen ‘Geïnternationaliseerde domeinnaam’.",
                    "Punycode behoudt hoofdletters en kleine letters (Bücher → Bcher-kva). Domeinen negeren het verschil, dus IDNA zet ze vóór het omzetten in kleine letters.",
                    "Er zijn nepdomeinen van tekens die op elkaar lijken (Cyrillische а in plaats van Latijnse a). In de vorm met xn-- zie je dat het andere domeinen zijn.",
                    "De IDNA van deze tool doet alleen NFC en kleine letters. De rest van de toewijzing van UTS #46 (tekens van volle breedte, niet-toegestane tekens wegfilteren) doet hij niet, dus zeldzame namen kunnen afwijken van browsers.",
                ],
                notes: {
                    punycode: "RFC 3492. Zet de hele tekst als één geheel om en voegt geen xn-- toe.",
                    idna: "Zet elk label van een domeinnaam in NFC en kleine letters, zet het om in Punycode en voegt xn-- toe. Bij het lezen worden alleen de labels met xn-- teruggezet.",
                },
            },
        },
        escapes: {
            title: "Escapereeksen",
            text: {
                summary: [
                    'Strings in code staan tussen aanhalingstekens. Aanhalingstekens in een string, de backslash waarmee escapes beginnen, en tekens zoals regeleinden kun je daarom niet schrijven zoals ze zijn; ze worden geschreven als escapes die met een backslash beginnen, zoals \\" \\\\ \\n. Talen verschillen een beetje in wat er moet veranderen en hoe ze tekens zoals Koreaanse schrijven.',
                    "JavaScript en Java schrijven tekens als UTF-16-eenheden, \\uXXXX; Python schrijft codepunten als \\uXXXX en \\UXXXXXXXX; C en Python-bytes schrijven UTF-8-bytes als \\xHH. Shell, SQL en CSV zetten tussen aanhalingstekens in plaats van backslashes te gebruiken.",
                ],
                facts: [
                    {
                        label: "Moet veranderen",
                        value: "De aanhalingstekens van de taal, de backslash, en stuurtekens zoals regeleinden",
                    },
                    { label: "JSON", value: '" \\ en U+0000–U+001F altijd (RFC 8259 §7)' },
                    {
                        label: "Koreaans ‘안’",
                        value: "\\uC548 (JavaScript · Java) · \\uc548 (Python) · \\xec\\x95\\x88 (C) · \\c548 (CSS)",
                    },
                    {
                        label: "Voorbij U+FFFF ‘😀’",
                        value: "\\uD83D\\uDE00 (surrogaatpaar) · \\U0001f600 (Python)",
                    },
                ],
                diagram:
                    "Hoe drie talen de tekens van de voorbeeldtekst schrijven die veranderen. Aanhalingstekens, tab, backslash en regeleinde krijgen in alle drie dezelfde korte escapes, maar JSON laat Koreaanse tekens zoals ze zijn, JavaScript schrijft UTF-16-eenheden en C schrijft UTF-8-bytes.",
                how: [
                    {
                        title: "Wat moet veranderen",
                        text: "Verander de tekens die in die taal een string beëindigen of een escape beginnen (aanhalingstekens, backslash), en stuurtekens zoals regeleinden en tabs.",
                    },
                    {
                        title: "Korte escapes",
                        text: "Veelvoorkomende stuurtekens worden kort geschreven, zoals \\n (regeleinde), \\t (tab) en \\r.",
                    },
                    {
                        title: "Tekens buiten ASCII",
                        text: "JSON laat ze standaard zoals ze zijn (‘Niet-ASCII-tekens escapen’ verandert dat). JavaScript en Java schrijven \\uXXXX, Python \\uXXXX en \\UXXXXXXXX, CSS \\ en hexadecimaal gevolgd door één spatie, en C en Python-bytes \\xHH voor elke UTF-8-byte.",
                    },
                    {
                        title: "Talen die tussen aanhalingstekens zetten",
                        text: "Shell zet tussen enkele aanhalingstekens en schrijft een ' daarbinnen als '\"'\"'; SQL schrijft een ' binnen '…' als ''; CSV zet zo nodig tussen \"…\" en schrijft een \" daarbinnen als \"\".",
                    },
                ],
                compare: {
                    columns: ["‘안’", "Regeleinde", "‘'’", "‘😀’"],
                    rows: {
                        json: ["안", "\\n", "'", "😀"],
                        javascript: ["\\uC548", "\\n", "\\'", "\\uD83D\\uDE00"],
                        python: ["\\uc548", "\\n", "'", "\\U0001f600"],
                        "python-bytes": ["b'\\xec\\x95\\x88'", "b'\\n'", 'b"\'"', "b'\\xf0\\x9f\\x98\\x80'"],
                        java: ["\\uC548", "\\n", "\\'", "\\uD83D\\uDE00"],
                        properties: ["\\uC548", "Ongewijzigd", "'", "\\uD83D\\uDE00"],
                        c: ["\\xec\\x95\\x88", "\\n", "'", "\\xf0\\x9f\\x98\\x80"],
                        css: ["\\c548 + spatie", "\\a + spatie", "'", "\\1f600 + spatie"],
                        "percent-u": ["%uC548", "%0A", "%27", "%uD83D%uDE00"],
                        regex: ["안", "Ongewijzigd", "'", "😀"],
                        shell: ["'안'", "Ongewijzigd binnen '…'", "''\"'\"''", "'😀'"],
                        sql: ["'안'", "Ongewijzigd binnen '…'", "''''", "'😀'"],
                        csv: ["안", 'Tussen "…"', "'", "😀"],
                    },
                },
                uses: "JSON met de hand schrijven, tekst in code plakken, tekst zoals \\uC548 in logs lezen, waarden in shellopdrachten of SQL zetten.",
                pitfalls: [
                    "De regels verschillen per taal, dus de escapes van een andere taal mislukken of worden anders gelezen. \\U0001f600 van Python bestaat niet in JavaScript, en \\' van JavaScript is een ongeldige escape in JSON.",
                    "Java zet \\u-escapes om in tekens voordat de code wordt gelezen. Daarom wordt de tekenliteral '\\u000a' een echt regeleinde en compileert de code niet (JLS §3.3) — schrijf een regeleinde als \\n.",
                    'De \\x van C leest zoveel hexadecimale cijfers als er volgen. Een B direct na \\xA geeft de ene byte \\xAB, dus splits de string, zoals in "\\xA" "B".',
                    "In JSON-strings hoeven Koreaanse tekens niet te worden geëscapet. \\uC548 en 안 zijn hetzelfde teken.",
                    "Waarden escapen voor shell of SQL is het laatste redmiddel. Gebruik waar het kan parameterbinding in SQL en een array met argumenten in shell.",
                ],
                notes: {
                    json: 'RFC 8259. ‘Niet-ASCII-tekens escapen’ schrijft ook Koreaanse tekens als \\uXXXX, en ‘Tussen aanhalingstekens zetten’ voegt " aan beide kanten toe.',
                    javascript:
                        "ECMAScript-strings. ‘Korte escapes’ schrijft \\xHH, en ‘Escapes met accolades’ de vorm \\u{1F600}.",
                    python: "Python-strings (unicode_escape). Voorbij U+FFFF \\U en acht cijfers.",
                    "python-bytes": "Schrijft UTF-8-bytes als b'…', zoals repr(bytes).",
                    java: "Java- en C#-strings. Alleen de viercijferige \\uXXXX, dus voorbij U+FFFF schrijft het twee surrogaten.",
                    properties:
                        "Java .properties-bestanden (native2ascii). Verandert alleen tekens buiten ASCII in \\uXXXX en laat de rest zoals het is.",
                    c: "C- en C++-strings. Schrijft UTF-8-bytes als \\xHH (als octaal \\ooo met ‘Vorm’).",
                    css: "De \\ en hexadecimaal van CSS (één tot zes cijfers). Voegt één spatie toe, zodat het niet samenvloeit met het volgende teken.",
                    "percent-u":
                        "Zelfde als escape() van het oude JavaScript. Een oude functie die alleen nog in een bijlage van de standaard staat (Annex B).",
                    regex: "Zet \\ voor de tekens die in reguliere expressies iets betekenen, zodat ze alleen zichzelf matchen.",
                    shell: "Zet tussen enkele aanhalingstekens van de POSIX-shell. Een ' daarbinnen wordt geschreven als '\"'\"'.",
                    sql: "De '…' van SQL. Een ' daarbinnen wordt geschreven als ''. Zet ‘Tussen aanhalingstekens zetten’ uit om alleen de binnenkant te schrijven.",
                    csv: 'RFC 4180. Bij een komma, een aanhalingsteken of een regeleinde zet het tussen "…" en schrijft het " als "".',
                },
            },
        },
        mail: {
            title: "E-mailcoderingen",
            text: {
                summary: [
                    "E-mail was oorspronkelijk gebouwd om alleen 7-bits ASCII-tekst te vervoeren. Om een berichttekst of onderwerp in het Koreaans of andere niet-ASCII-tekst te versturen, moet die daarom in ASCII worden verpakt, en MIME heeft vastgelegd hoe — de berichttekst in Base64 of Quoted-Printable, headers zoals het onderwerp als encoded-words van de vorm =?UTF-8?B?…?=.",
                    "Quoted-Printable is geschikt voor tekst die vooral Engels is. Het houdt ASCII-tekens zoals ze zijn en schrijft alleen de andere bytes als =XX, zodat mensen het nog kunnen lezen. UTF-7 is een oude manier om Unicode-tekens in ASCII te schrijven, en IMAP schrijft namen van mailboxen met een variant ervan.",
                ],
                facts: [
                    {
                        label: "Quoted-Printable",
                        value: "=XX — drie tekens per byte, regels van hoogstens 76 tekens, een = aan het eind van een regel zet die voort",
                    },
                    { label: "Encoded-word", value: "=?…?B?…?= of =?…?Q?…?= — elk hoogstens 75 tekens" },
                    { label: "UTF-7", value: "Begint met +, schrijft UTF-16 in Base64, eindigt met -" },
                    {
                        label: "IMAP-UTF-7",
                        value: "Begint met &, gebruikt , in plaats van de / van Base64 — & zelf is &-",
                    },
                    { label: "Standaard", value: "RFC 2045 · 2047 (1996) · RFC 2152 (1997) · RFC 3501 (2003)" },
                ],
                diagram:
                    "Hoe Quoted-Printable en UTF-7 elk de tekens van de voorbeeldtekst die veranderen één voor één schrijven. QP schrijft =XX voor elke UTF-8-byte en verandert = zelf in =3D. UTF-7 zet tekens om in UTF-16, schrijft ze in Base64 en omsluit ze met + en -. Bij het omzetten van een hele tekst worden opeenvolgende tekens samen omsloten, dus de resultaten in de voorbeelden hieronder zijn korter.",
                how: [
                    {
                        title: "Quoted-Printable",
                        text: "ASCII-tekens van ! tot ~ blijven zoals ze zijn, behalve =; andere bytes worden = en twee hexadecimale cijfers in hoofdletters. Een spatie of tab aan het eind van een regel wordt =20 of =09.",
                    },
                    {
                        title: "Breek regels af",
                        text: "Een regel langer dan 76 tekens eindigt met = en gaat verder op de volgende regel (een zacht regeleinde). Bij het lezen worden de = en dat regeleinde verwijderd. De eigen regeleinden van de tekst blijven regeleinden; zet ‘Binair’ aan om ook die als bytes te schrijven, zoals =0D=0A.",
                    },
                    {
                        title: "Encoded-words (e-mailonderwerpen)",
                        text: "De tekst wordt geschreven als =?UTF-8?B?Base64?= of =?UTF-8?Q?…?=. Een woord langer dan 75 tekens wordt gesplitst in meerdere woorden zonder tekens te splitsen. Q lijkt op QP, maar schrijft een spatie als _.",
                    },
                    {
                        title: "UTF-7",
                        text: 'Letters, cijfers en sommige symbolen blijven zoals ze zijn; andere tekens worden omgezet in UTF-16, in Base64 geschreven en omsloten door + en -. + zelf is +-. Zet ‘Optionele tekens laten zoals ze zijn’ uit om ook optionele tekens zoals ! " # te omsluiten.',
                    },
                    {
                        title: "IMAP-UTF-7",
                        text: "Omsluit met & in plaats van + en gebruikt , in plaats van de / van Base64. & zelf is &-.",
                    },
                ],
                compare: {
                    columns: ["‘안녕하세요’", "Gebruik"],
                    rows: {
                        "quoted-printable": [
                            "=EC=95=88=EB=85=95=ED=95=98=EC=84=B8=EC=9A=94",
                            "Berichtteksten van e-mail",
                        ],
                        "mime-header": [
                            "=?UTF-8?B?7JWI64WV7ZWY7IS47JqU?=",
                            "E-mailheaders — onderwerp, naam van de afzender",
                        ],
                        utf7: ["+xUixVdVYwTjGlA-", "Oude e-mail"],
                        "imap-utf7": ["&xUixVdVYwTjGlA-", "Namen van IMAP-mailboxen"],
                    },
                },
                uses: "Berichtteksten van e-mail (Quoted-Printable, Base64), onderwerpen en namen van afzenders (encoded-words), namen van bijlagen (‘MIME-parameter’ in de familie URL-codering), en namen van mailboxen in het Koreaans of andere niet-ASCII-tekst op IMAP-servers (aangepaste UTF-7 voor IMAP).",
                pitfalls: [
                    "In Quoted-Printable begint = altijd een escape. Een = in de tekst moet als =3D worden geschreven, en een = aan het eind van een regel geeft aan dat de regel doorloopt — het is geen teken.",
                    "Tekst die vooral Koreaans is, groeit in Quoted-Printable tot drie tekens per byte, langer dan Base64 (‘안녕하세요’ in de tabel hieronder).",
                    "Encoded-words worden alleen in headers gebruikt. =?UTF-8?B?…?= in een berichttekst is gewoon tekst.",
                    "UTF-7 schrijft dezelfde tekst anders, afhankelijk van of optionele tekens blijven zoals ze zijn. Zet bij het vergelijken ‘Optionele tekens laten zoals ze zijn’ aan beide kanten gelijk.",
                    "IMAP-UTF-7 en UTF-7 hebben vergelijkbare namen, maar kunnen elkaar niet lezen (& en +, , en /).",
                ],
                notes: {
                    "quoted-printable":
                        "RFC 2045 §6.7. Zet ‘Binair’ aan om ook regeleinden als bytes te schrijven, zoals =0D=0A.",
                    "mime-header": "RFC 2047. ‘Codering’ kiest B (Base64) of Q (een vorm zoals Quoted-Printable).",
                    utf7: "RFC 2152. Zet ‘Optionele tekens laten zoals ze zijn’ uit om ook optionele tekens in Base64 te omsluiten.",
                    "imap-utf7": "De vorm voor namen van mailboxen uit RFC 3501 §5.1.3.",
                },
            },
        },
        compression: {
            title: "Compressie",
            text: {
                summary: [
                    "Compressie zoekt herhaling in bytes en maakt er minder bytes van. Het resultaat is bytes, geen tekst, dus deze tool toont het in hexadecimaal, en om het als tekst te versturen is er nog een codering nodig, zoals Base64 — op het tabblad ‘Coderen’ kun je een gecomprimeerd resultaat als stap houden en verder coderen.",
                    "gzip, zlib (deflate) en raw deflate zijn allemaal dezelfde gecomprimeerde gegevens, DEFLATE (RFC 1951), en verschillen alleen in de header en trailer eromheen. Brotli (RFC 7932) is een apart formaat met een vast ingebouwd woordenboek.",
                ],
                facts: [
                    {
                        label: "gzip",
                        value: "Header van 10 bytes + DEFLATE + CRC-32 en oorspronkelijke grootte, 8 bytes (RFC 1952)",
                    },
                    {
                        label: "zlib (deflate)",
                        value: "Header van 2 bytes + DEFLATE + Adler-32, 4 bytes (RFC 1950)",
                    },
                    { label: "Raw deflate", value: "Alleen DEFLATE-gegevens (RFC 1951)" },
                    {
                        label: "Brotli",
                        value: "RFC 7932 (2016) — Content-Encoding: br in HTTP, lettertypen in WOFF 2.0",
                    },
                    { label: "Browser", value: "Brotli alleen waar de browser het kan" },
                ],
                diagram:
                    "De groottes van de voorbeeldtekst, één keer gecomprimeerd en 50 keer herhaald. Korte tekst groeit zelfs door de header en trailer (gzip voegt altijd 18 bytes toe), terwijl tekst met veel herhaling sterk krimpt. Formaten die deze browser niet kan, blijven leeg.",
                how: [
                    {
                        title: "Zoek herhaling",
                        text: "Als een reeks bytes die al eerder voorkwam opnieuw komt, wordt die geschreven als ‘kopieer zoveel bytes van zoveel bytes terug’.",
                    },
                    {
                        title: "Korte codes voor wat vaak voorkomt",
                        text: "Veelvoorkomende bytes en kopieerinstructies krijgen korte bitreeksen, zeldzame lange (Huffmancodering).",
                    },
                    {
                        title: "Header en trailer",
                        text: "gzip zet 10 bytes die beginnen met 1f 8b ervoor, en CRC-32 en de oorspronkelijke grootte, 8 bytes, erachter. zlib zet 2 bytes ervoor en Adler-32, 4 bytes, erachter; raw deflate voegt niets toe. De groottes van de voorbeeldtekst van 34, 22 en 16 bytes zijn precies dit verschil.",
                    },
                    {
                        title: "Terugzetten",
                        text: "Als de gecomprimeerde bytes beschadigd of afgekapt zijn, of als er andere bytes op volgen, wordt een fout gemeld.",
                    },
                ],
                compare: {
                    columns: ["Ervoor", "Erachter", "Gebruik"],
                    rows: {
                        gzip: [
                            "10 bytes (1f 8b …)",
                            "CRC-32 en oorspronkelijke grootte, 8 bytes",
                            ".gz-bestanden, gzip in HTTP",
                        ],
                        deflate: ["2 bytes", "Adler-32, 4 bytes", "deflate in HTTP, deflate in CompressionStream"],
                        "deflate-raw": ["Niets", "Niets", "In ZIP-bestanden, SAML-verzoeken"],
                        brotli: ["Niets", "Niets", "br in HTTP, lettertypen in WOFF 2.0"],
                    },
                },
                uses: "Documenten die webservers versturen (Content-Encoding in HTTP), .gz- en .zip-bestanden, en waarden zoals SAML die worden gecomprimeerd en daarna door Base64 en URL-codering gaan om in een URL mee te kunnen.",
                pitfalls: [
                    "Korte gegevens groeien bij compressie — zoals in de eerste regel van de tekening hierboven.",
                    "De naam ‘deflate’ betekent twee dingen. De deflate van HTTP en CompressionStream is de vorm met een zlib-header, en raw deflate heeft geen header. Ze kunnen elkaar niet lezen.",
                    "Gecomprimeerde bytes zijn geen tekst. Als tekst gekopieerd raken de bytes beschadigd, dus ze gaan door een codering zoals Base64.",
                    "Brotli verschilt per browser. Waar deze browser het niet kan, meldt de tool ‘Deze browser kan dit niet’.",
                ],
                notes: {
                    gzip: "RFC 1952. Het resultaat begint met 1f 8b.",
                    deflate: "De zlib-vorm uit RFC 1950 — hetzelfde als deflate in CompressionStream.",
                    "deflate-raw": "Alleen de DEFLATE-gegevens uit RFC 1951 — geen header, geen trailer.",
                    brotli: "RFC 7932. Werkt alleen waar de browser het kan.",
                },
            },
        },
    },
};
