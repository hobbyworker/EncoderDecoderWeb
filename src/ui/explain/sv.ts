import type { Explanation } from "./table";

export const sv: Explanation = {
    labels: {
        list: "Guidesidor",
        facts: "I korthet",
        diagram: "I bilder",
        how: "Så fungerar det",
        compare: "Sida vid sida",
        encoding: "Kodning",
        uses: "Var det används",
        pitfalls: "Lätt att göra fel",
        members: "Kodningar i den här familjen",
        examples:
            "Exemplet under varje kodning är exempeltexten ovan, kodad med standardinställningarna. Kodningar som arbetar med byte gör först om texten till UTF-8-byte. Både bilden och exemplen räknas fram direkt på den här sidan.",
        bytes: "{size} byte — visas hexadecimalt",
        useIt: "Visa på fliken Koda",
        kinds: {
            bytes: "Arbetar med byte",
            text: "Arbetar med tecken",
            compression: "Komprimering",
        },
        drawing: {
            sample: "Exempeltext",
            bytes: "Byte",
            bits: "Bitar",
            groups: "{width}-bitarsgrupper",
            value: "Värde",
            letter: "Tecken",
            block: "Block {index} av {total}",
            skipped: "{count} block däremellan, gjorda på samma sätt, är utelämnade",
            filled: "Bitar fyllda med 0",
            padding: "Utfyllnadstecken",
            parts: {
                hrp: "Människoläsbar del",
                separator: "Avgränsare",
                data: "Data",
                checksum: "Kontrollsumma",
                header: "begin-rad",
                length: "Längdtecken",
                end: "Slutrader",
            },
            whole: "Hela indata, {count} byte",
            first: "De första 4 bytena",
            number: "Som ett tal (decimalt)",
            digits: "Siffror i bas {base} och deras tecken",
            char: "Tecken",
            codepoint: "Kodpunkt",
            utf8: "UTF-8-byte",
            unchanged: "Tecken som ingen kodning ändrade",
            failed: "Kan inte skrivas",
            basic: "ASCII-tecken",
            others: "Övriga tecken",
            delimiter: "Skiljetecken",
            tail: "Övriga teckens positioner och värden",
            prefix: "IDNA-prefix",
            input: "Före komprimering",
            once: "Exempeltexten en gång — {size} byte",
            repeated: "Exempeltexten ×{count} — {size} byte",
            size: "{size} byte",
            unsupported: "Den här webbläsaren klarar inte det",
        },
    },
    overview: {
        title: "Vad kodning är",
        intro: [
            "Kodning skriver data i en annan form enligt fasta regler. Reglerna är offentliga, så vem som helst kan vända tillbaka den (avkoda den). Den döljer och skyddar ingenting — ett lösenord eller en token som gjorts om till Base64 är inte skyddad.",
            "Kodning behövs eftersom varje ställe som data passerar bara tillåter vissa tecken. En URL kan inte innehålla mellanslag eller koreanska tecken som de är, HTML läser < som början på en tagg, och gammal e-post bär bara 7-bitarstecken. Kodning slår in data så att de kan passera sådana ställen, och mottagaren avkodar dem för att få tillbaka originaldata.",
        ],
        kindsTitle: "Tre slag",
        kinds: {
            bytes: "Base64, hexadecimalt, URL-kodning och Quoted-Printable arbetar med byte. Text du skriver in görs först om till byte med en teckenuppsättning, och de bytena kodas. En annan teckenuppsättning ger därför ett annat resultat — det koreanska tecknet ”안” är tre byte i UTF-8, EC 95 88, och två i EUC-KR, BE C8. Det avkodning ger är också byte och behöver inte vara text (en bild, komprimerade data).",
            text: "HTML-entiteter, programspråkens escape-sekvenser för strängar, Punycode och kodpunkter arbetar med tecken. De skriver tecken i en annan form utan att gå via byte, så teckenuppsättningen spelar ingen roll — ”안” (U+C548) kan skrivas &#xC548; eller &#50504; i HTML och \\uC548 i en JSON-sträng.",
            compression:
                "gzip, deflate och Brotli krymper byte till färre byte. Resultatet är byte, inte text, så för att bära det dit bara text går krävs ytterligare en kodning, till exempel Base64.",
        },
        adviceTitle: "Vilken kodning när",
        advice: {
            url: {
                title: "Text i en del av en URL",
                text: "Text som hamnar i en URL, till exempel en sökterm eller ett parametervärde, kräver URL-kodning. Mellanslag, koreanska tecken och tecken som betyder något i en URL, som & = ? /, blir %XX.",
            },
            binary: {
                title: "Binärdata där bara text går",
                text: "För att lägga binärdata som en bild eller en nyckel i JSON, XML, e-post eller en inställningsfil är Base64 det vanliga valet. Storleken växer till ungefär 4/3.",
            },
            address: {
                title: "Binärdata i en URL eller ett filnamn",
                text: "Base64URL, som använder - och _ i stället för + och /, går in i URL:er och filnamn som det är. JWT använder den formen.",
            },
            html: {
                title: "Visa text som den är i HTML",
                text: 'Tecken som < > & " visas som sig själva i stället för att läsas som taggar när de görs om till HTML-entiteter.',
            },
            code: {
                title: "Text i en sträng i kod eller JSON",
                text: "Citattecken, omvända snedstreck och radbrytningar skrivs som språkets escape-sekvenser. Reglerna skiljer sig lite mellan språken, så välj det språk du skriver i.",
            },
            people: {
                title: "Läsa och jämföra byte",
                text: "Hexadecimalt skriver varje byte som två tecken, lätta att läsa och jämföra. En hexdump visar dessutom offset och tecken bredvid.",
            },
            size: {
                title: "Göra data mindre",
                text: "Komprimering fungerar bäst på långa data med mycket upprepning. Kort text kan till och med växa på grund av huvudet. Resultatet är byte, så för att skicka det som text går det via Base64.",
            },
        },
        notTitle: "Vad som inte är kodning",
        not: [
            "En hash (till exempel SHA-256) gör ett fingeravtryck av data. Det finns ingen väg tillbaka från fingeravtrycket till data, så det finns ingen avkodning.",
            "Kryptering ändrar data så att bara den som har nyckeln kan vända tillbaka dem. Kodning kan vem som helst vända tillbaka, utan nyckel.",
        ],
    },
    families: {
        base64: {
            title: "Base64",
            text: {
                summary: [
                    "Base64 skriver byte med 64 tecken: A–Z, a–z, 0–9, + och /. Den låter vilka byte som helst färdas där bara text går — e-post, JSON, URL:er — och är den mest använda kodningen för byte. Standarden är RFC 4648.",
                    "64 är 2⁶, så varje tecken bär exakt 6 bitar. Tre byte (24 bitar) blir fyra tecken, så storleken växer till ungefär 4/3.",
                ],
                facts: [
                    { label: "Tecken", value: "64 tecken A–Z · a–z · 0–9 · + · /, utfyllnad =" },
                    { label: "Block", value: "3 byte (24 bitar) → 4 tecken" },
                    { label: "Storlek", value: "n byte → 4 × ⌈n ÷ 3⌉ tecken, ungefär 1,33×" },
                    { label: "Standard", value: "RFC 4648 (2006)" },
                ],
                diagram:
                    "Det första och det sista av 3-byteblocken i exempeltextens UTF-8-byte. De 24 bitarna delas i fyra grupper om 6, och varje värde (0–63) väljer ett tecken. När det sista blocket har färre än 3 byte fylls 0-bitar i (streckade) för att bilda tecknen, och = fyller ut till fyra.",
                how: [
                    {
                        title: "Ta 3 byte i taget",
                        text: "Gruppera bytena tre och tre (24 bitar) från början.",
                    },
                    {
                        title: "Dela i 6 bitar",
                        text: "Dela de 24 bitarna i fyra grupper om 6. Sex bitar är ett tal 0–63.",
                    },
                    {
                        title: "Gör om till tecken",
                        text: "0–25 blir A–Z, 26–51 a–z, 52–61 0–9, 62 + och 63 /. Exempel: foo är 66 6F 6F → 011001 100110 111101 101111 → 25 · 38 · 61 · 47 → Zm9v.",
                    },
                    {
                        title: "Fyll ut slutet",
                        text: "Är det sista blocket 1 byte följer == efter två tecken; är det 2 byte följer = efter tre, så att det blir fyra tecken. f är Zg==, fo är Zm8=.",
                    },
                    {
                        title: "Bryt rader",
                        text: "E-post (MIME) håller raderna till högst 76 tecken (RFC 2045), och certifikat- och nyckelfiler (PEM) bryts var 64:e tecken (RFC 7468). Inställningen ”Radlängd” väljer detta. Avkodning hoppar över radbrytningar och mellanslag.",
                    },
                ],
                compare: {
                    columns: ["Tecken 62 · 63", "Utfyllnad =", "Framför"],
                    rows: {
                        base64: ["+ /", "Läggs till", "Inget"],
                        base64url: ["- _", "Utelämnas som standard", "Inget"],
                        "data-uri": ["+ /", "Läggs till", "data:…;base64,"],
                        "basic-auth": ["+ /", "Läggs till", "Basic"],
                    },
                },
                uses: "E-postbilagor (MIME), certifikat och nycklar (PEM), bilder inbäddade direkt i HTML eller CSS (data:-URI:er), HTTP Basic-autentisering, JWT (Base64URL) och binärdata i JSON eller inställningsfiler.",
                pitfalls: [
                    "Base64 är inte kryptering. Användarnamn och lösenord i Basic-autentisering skrivs bara i Base64, så vem som helst kan läsa dem — skicka dem bara över HTTPS.",
                    "Base64 och Base64URL skiljer sig bara i tecken 62 och 63 (+ / och - _). Läggs den ena formen i den andras avkodare misslyckas det vid det tecknet.",
                    "= i slutet är utfyllnad som får längden att gå jämnt ut. Base64URL utelämnar den ofta (det gör JWT också). Det här verktyget läser den med eller utan =.",
                    "Text som görs om till Base64 beror på teckenuppsättningen. ”안녕” (koreanska för ”hej”) är 7JWI64WV i UTF-8 och vsiz5w== i EUC-KR. Ser avkodad text konstig ut, prova en annan teckenuppsättning.",
                    "Webbläsarens btoa() ger ett fel för tecken utanför Latin-1 (som koreanska tecken). Texten måste först göras om till UTF-8-byte.",
                ],
                notes: {
                    base64: "Standardalfabetet i RFC 4648 §4. Lägger till utfyllnaden =, och du kan välja radlängd (MIME 76 tecken, PEM 64).",
                    base64url:
                        "RFC 4648 §5. Använder - _ i stället för + / så att det går in i URL:er och filnamn som det är. Utfyllnad utelämnas som standard.",
                    "data-uri":
                        "RFC 2397. Lägger en hel fil i en enda URL, i formen data:…;base64,…. Går direkt in i HTML:s <img src> eller i CSS.",
                    "basic-auth":
                        "RFC 7617. HTTP-autentiseringshuvudet som skriver user:password i Base64. Gör om texten du skriver in till Base64 som den är och sätter Basic framför.",
                },
            },
        },
        base32: {
            title: "Base32",
            text: {
                summary: [
                    "Base32 skriver byte med 32 tecken. Standardtecknen är bara versalerna A–Z och siffrorna 2–7, så det klarar sig på ställen som inte skiljer på skiftläge, och det är lättare än Base64 att läsa upp eller skriva ned. I gengäld bär varje tecken bara 5 bitar, så resultatet blir ungefär 1,6 gånger så långt som originalet.",
                    "RFC 4648 definierar standardalfabetet (§6) och Base32hex (§7), som börjar med 0–9 så att sorterade resultat behåller ordningen hos de ursprungliga bytena. Crockford Base32 och z-base-32, som utelämnar tecken som är lätta att förväxla, är varianter som tagits fram separat för människor.",
                ],
                facts: [
                    { label: "Tecken", value: "32 tecken A–Z · 2–7, utfyllnad =" },
                    { label: "Block", value: "5 byte (40 bitar) → 8 tecken" },
                    { label: "Storlek", value: "n byte → 8 × ⌈n ÷ 5⌉ tecken, ungefär 1,6×" },
                    { label: "Skiftläge", value: "Ignoreras vid läsning" },
                    { label: "Standard", value: "RFC 4648 §6 · §7 (2006)" },
                ],
                diagram:
                    "Det första och det sista av 5-byteblocken i exempeltextens byte. De 40 bitarna delas i åtta grupper om 5, och varje värde (0–31) väljer ett tecken. När det sista blocket är kortare fylls 0-bitar i för att bilda tecknen, och = fyller ut till åtta.",
                how: [
                    {
                        title: "Ta 5 byte i taget",
                        text: "40 är det minsta tal som både 8 och 5 går jämnt upp i, så 5 byte blir exakt åtta tecken.",
                    },
                    {
                        title: "Dela i 5 bitar",
                        text: "Dela de 40 bitarna i åtta grupper om 5. Fem bitar är ett tal 0–31.",
                    },
                    {
                        title: "Gör om till tecken",
                        text: "Standarden skriver 0–25 som A–Z och 26–31 som 2–7. Base32hex skriver 0–9 som 0–9 och 10–31 som A–V.",
                    },
                    {
                        title: "Fyll ut slutet",
                        text: "Är det sista blocket 1, 2, 3 eller 4 byte följer 6, 4, 3 eller 1 = efter 2, 4, 5 eller 7 tecken, så att det blir åtta. f är MY======.",
                    },
                    {
                        title: "Vid läsning",
                        text: "Versaler och gemener räknas som samma, och mellanslag och radbrytningar hoppas över. Det läses också utan =.",
                    },
                ],
                compare: {
                    columns: ["Tecken", "Utfyllnad", "Skillnad"],
                    rows: {
                        base32: ["A–Z 2–7", "=", "Standard"],
                        base32hex: ["0–9 A–V", "=", "Sorterade resultat behåller ordningen hos de ursprungliga bytena"],
                        "base32-crockford": [
                            "0–9 och A–Z utom I L O U",
                            "Ingen",
                            "Läser O som 0 och I, L som 1 och hoppar över -",
                        ],
                        zbase32: [
                            "Gemener och siffror utom 0 l v 2",
                            "Ingen",
                            "Omordnat så att lättlästa tecken hamnar där de förekommer oftast",
                        ],
                    },
                },
                uses: "Hemliga nycklar i appar för tvåfaktorsautentisering (OTP) — hemligheten i en otpauth://-URI är Base32. NSEC3-poster i DNSSEC (Base32hex), filnamn där skiftläge ignoreras, koder som människor läser upp eller skriver ned.",
                pitfalls: [
                    "Base32 och Base32hex har olika alfabet och kan inte läsa varandra. Samma byte blir 5SKY… och TIAO… (se exemplen nedan).",
                    "Hemliga OTP-nycklar skrivs utan = (Google Authenticators format för nyckel-URI:er säger att det ska utelämnas). Många appar visar dem i grupper om fyra — det här verktyget hoppar över mellanslag och läser dem utan =.",
                    "Det här verktyget varken lägger till eller läser kontrolltecknen i Crockford Base32 (* ~ $ = U).",
                    "z-base-32 använder bara gemener. Skrivet med versaler kan det inte läsas.",
                ],
                notes: {
                    base32: "Standardalfabetet i RFC 4648 §6. Lägger till utfyllnaden =, som ”Utfyllnad (=)” kan utelämna.",
                    base32hex:
                        "RFC 4648 §7. Använder 0–9 och A–V, så sorterade resultat behåller ordningen hos de ursprungliga bytena.",
                    "base32-crockford":
                        "Douglas Crockfords alfabet. Utelämnar I L O U; läser O som 0 och I, L som 1 och hoppar över bindestreck (-). Ingen utfyllnad.",
                    zbase32:
                        "Ett alfabet som Zooko O'Whielacronx gjorde lättläst för människor (2002). Utelämnar 0 l v 2 och skrivs med gemener. Ingen utfyllnad.",
                },
            },
        },
        radix: {
            title: "Base58 · Base62 · Base36",
            text: {
                summary: [
                    "Den här familjen läser alla byte som ett enda stort tal och skriver det i bas 58, 62 eller 36. Till skillnad från Base64 och Base32, som delar upp 3 eller 5 byte i taget, har den inga block och därför ingen utfyllnad, och resultatet består bara av siffror och bokstäver — ett dubbelklick markerar allt, och det går in i URL:er och filnamn som det är.",
                    "Base58 är vad Bitcoin använder för att skriva adresser; det utelämnar + / och de tecken som är lätta att förväxla — 0 (noll), O (versalt o), I (versalt i), l (gement L). Base58Check lägger till ett kontrollvärde på 4 byte i slutet för att fånga kopieringsfel. Base62 och Base36 har ingen standard, så ordningen på tecknen kan skilja sig mellan program.",
                ],
                facts: [
                    { label: "Enhet", value: "Hela indata är ett tal" },
                    { label: "Storlek", value: "Base58 ungefär 1,37× · Base62 ungefär 1,34× · Base36 ungefär 1,55×" },
                    {
                        label: "Inledande nollbyte",
                        value: "Ett första tecken för varje (1 i Base58, 0 i Base62 och Base36)",
                    },
                    {
                        label: "Kontrollvärde",
                        value: "Bara Base58Check — de första 4 bytena av SHA-256 tillämpad två gånger",
                    },
                    { label: "Standard", value: "Bitcoins implementation för Base58, ingen för Base62 och Base36" },
                ],
                diagram:
                    "Base58 av exempeltexten: alla dess byte läses som ett tal, delas med 58 om och om igen, och resterna skrivs som siffror i bas 58. Varje siffras värde (0–57) är en position i alfabetet 123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz, och tecknet där är resultatet — värdet 0 är 1, värdet 57 är z.",
                how: [
                    {
                        title: "Läs som ett tal",
                        text: "Behandla bytena som siffror i bas 256 och sätt ihop dem till ett tal. n byte ger ett tal på 8n bitar.",
                    },
                    {
                        title: "Byt bas",
                        text: "Delar man talet med 58 (eller 62, 36) om och om igen och samlar resterna får man dess siffror i den basen. Eftersom hela indata delas om och om igen växer tiden med kvadraten på längden — det här verktyget tar upp till 8192 byte.",
                    },
                    {
                        title: "Gör om till tecken",
                        text: "Varje siffra skrivs som tecknet på den positionen i alfabetet. Bitcoins Base58-alfabet är 1–9, sedan versaler utom I och O, sedan gemener utom l.",
                    },
                    {
                        title: "Behåll inledande nollbyte",
                        text: "När bytena görs om till ett tal försvinner inledande nollbyte (precis som 007 och 7 är samma tal). Därför får varje inledande nollbyte ett eget första tecken ur alfabetet — 00 00 61 62 63 är 11ZiCa i Base58.",
                    },
                    {
                        title: "Lägg till kontrollvärdet (Base58Check)",
                        text: "Lägg de första 4 bytena av SHA-256 tillämpad två gånger efter bytena och skriv sedan alltihop i Base58. Vid läsning räknas värdet ut igen, och ett kontrollsummefel rapporteras om det inte stämmer.",
                    },
                ],
                compare: {
                    columns: ["Bas", "Alfabet", "Standard"],
                    rows: {
                        base58: [
                            "58",
                            "1–9 A–Z a–z utom 0 O I l (även Flickrs och Ripples ordning, under ”Alfabet”)",
                            "Bitcoin",
                        ],
                        base58check: ["58", "Samma som Base58, med ett kontrollvärde på 4 byte i slutet", "Bitcoin"],
                        base36: ["36", "0–9 a–z (skrivs också med versaler)", "Ingen"],
                        base62: ["62", "0–9 A–Z a–z", "Ingen"],
                        "base-custom": ["Antalet angivna tecken", "Ditt eget — A–Z som standard", "Ingen"],
                    },
                },
                uses: "Bitcoins äldre adresser är Base58 med ett kontrollvärde av SHA-256 tillämpad två gånger (som BIP 173 beskriver dem). Base62 och Base36 används för korta id:n, nycklar och korta länkar som bara får innehålla bokstäver och siffror.",
                pitfalls: [
                    "Samma namn med ett annat alfabet ger ett annat resultat. Base58 har alfabet från Bitcoin, Flickr och Ripple, och Base62 och Base36 har ingen standard, så deras ordning kan skilja sig från andra program.",
                    "Att skriva inledande nollbyte separat är regeln i Bitcoin och i biblioteket base-x. Ett program som bara byter bas på ett stort tal tappar inledande nollbyte.",
                    "Resultatets längd följer inte enbart av indatas längd. Med lika många byte kan ett mindre tal bli ett tecken kortare.",
                    "Versaler och gemener skiljer sig åt, vilket gör det svårt att skriva ned eller läsa upp. Det är ett av skälen till att Bitcoin flyttade nya adresser till Bech32 (BIP 173).",
                    "Det passar inte för långa data. Eftersom hela indata delas om och om igen blir det långsammare med kvadraten på längden.",
                ],
                notes: {
                    base58: "Bitcoins alfabet. ”Alfabet” väljer Flickrs eller Ripples alfabet.",
                    base58check:
                        "Lägger de första 4 bytena av SHA-256 tillämpad två gånger efter bytena och skriver dem i Base58. Ingen versionsbyte läggs till — kontrollvärdet läggs på bytena precis som de är angivna.",
                    base36: "0–9 och a–z. ”Skiftläge” skriver det med versaler; vid läsning ignoreras skiftläget.",
                    base62: "I ordningen 0–9, A–Z, a–z. Skiftläget spelar roll.",
                    "base-custom":
                        "Du skriver in alfabetet. Antalet tecken i det är basen — standardvärdet A–Z ger bas 26.",
                },
            },
        },
        base85: {
            title: "Base85 · basE91 · Base45",
            text: {
                summary: [
                    "Den här familjen grupperar byte i block av fast storlek, läser varje block som ett tal och skriver det som några siffror i bas 85, 91 eller 45. Fyra byte (2³² värden) ryms i fem siffror i bas 85 (85⁵ värden, fler än 2³²), så Base85 skriver 4 byte som fem tecken — 1,25×, mindre än 1,33× för Base64.",
                    "Ascii85 kommer från programmet btoa och används i PostScript och PDF; Z85 är ZeroMQ:s form, med tecken som ändrats för att passa i strängar i kod; och alfabetet i RFC 1924 är den Base85 som git och Python använder. basE91 skriver 13 eller 14 bitar i taget som två siffror i bas 91 för att bli mindre, och Base45 skriver 2 byte som tre av de 45 tecknen i QR-kodernas alfanumeriska läge.",
                ],
                facts: [
                    {
                        label: "Block",
                        value: "Ascii85 · Z85 · RFC 1924: 4 byte → 5 tecken / Base45: 2 byte → 3 tecken / basE91: 13 eller 14 bitar → 2 tecken",
                    },
                    { label: "Storlek", value: "Base85 1,25× · basE91 1,14–1,23× · Base45 1,5×" },
                    {
                        label: "Tecken i Ascii85",
                        value: "Från ! (33) till u (117), fyra nollbyte som z, <~ ~> runt om",
                    },
                    {
                        label: "Standard",
                        value: "RFC 9285 för Base45, ZeroMQ RFC 32 för Z85, implementationer för resten",
                    },
                ],
                diagram:
                    "Ascii85 av exempeltextens första 4 byte, lästa som ett 32-bitarstal och skrivna som fem siffror i bas 85. Ascii85 skriver en siffras värde d som tecknet med koden 33 + d — värdet 76 är m, teckenkod 109. Resten av bytena tas 4 i taget på samma sätt, och det hela omges av <~ och ~>.",
                how: [
                    {
                        title: "Ta 4 byte i taget",
                        text: "Gruppera bytena fyra och fyra och läs varje grupp som ett tal 0–4294967295.",
                    },
                    {
                        title: "Fem siffror i bas 85",
                        text: "Dela talet med 85 fyra gånger för att få fem siffror. 85⁵ är större än 2³², så fem siffror kan skriva vilka 4 byte som helst.",
                    },
                    {
                        title: "Gör om till tecken",
                        text: "Ascii85 skriver värdet d som tecknet med koden 33 + d (från ! till u); Z85 och RFC 1924 använder egna alfabet. Ascii85 kortar ned 4 nollbyte till det enda tecknet z.",
                    },
                    {
                        title: "Det sista blocket",
                        text: "När det har färre än 4 byte fylls det med 0 för beräkningen, och för k byte skrivs bara k + 1 tecken. Z85 gör inte så och tar bara multiplar av 4 byte.",
                    },
                    {
                        title: "Base45",
                        text: "Läs 2 byte som ett tal 0–65535 och skriv det som tre siffror i bas 45, lägsta siffran först. En sista ensam byte blir två siffror (RFC 9285 §4).",
                    },
                    {
                        title: "basE91",
                        text: "Samla bitar; är 13-bitarsvärdet större än 88, ta 13 bitar, annars 14, och skriv dem som två siffror i bas 91. Eftersom antalet bitar som tas beror på data gör även resultatets längd det.",
                    },
                ],
                compare: {
                    columns: ["Block", "Storlek", "Egenskaper"],
                    rows: {
                        ascii85: [
                            "4 byte → 5 tecken",
                            "1,25×",
                            "Omges av <~ ~>, fyra nollbyte som z, använder \" ' \\ < > &",
                        ],
                        z85: [
                            "4 byte → 5 tecken",
                            "1,25×",
                            "Inga citattecken eller omvända snedstreck, bara multiplar av 4 byte",
                        ],
                        base85: ["4 byte → 5 tecken", "1,25×", "Alfabetet i RFC 1924 (git, Python)"],
                        base91: ["13 eller 14 bitar → 2 tecken", "1,14–1,23×", "91 tecken, utom - \\ '"],
                        base45: [
                            "2 byte → 3 tecken",
                            "1,5×",
                            "De 45 tecknen i QR-kodernas alfanumeriska läge (mellanslag inräknat)",
                        ],
                    },
                },
                uses: "Binärdata i PDF och PostScript (Ascii85), gits binära patchar (alfabetet i RFC 1924) och QR-koderna i EU:s digitala covidintyg (Base45 — komprimerade data skrivs i Base45 och läggs i QR-koden).",
                pitfalls: [
                    "Namnet Base85 täcker flera former. Ascii85, Z85 och RFC 1924 skriver samma byte med olika tecken och kan inte läsa varandra — de tre exemplen nedan skiljer sig också alla åt.",
                    "Z85 tar bara multiplar av 4 byte. Att få längden att stämma är skrivarens uppgift (ZeroMQ RFC 32). Exempeltexten är 14 byte, så Z85-exemplet misslyckas.",
                    "Tecknen i Ascii85 omfattar \" ' \\ < > &, så att lägga det i JSON, XML eller en sträng i kod kräver ytterligare en omgång escape-sekvenser. Det är därför Z85 kom till.",
                    "Resultat i Base45 kan innehålla mellanslag och % (exemplet nedan har det). Utanför QR-koder, och framför allt i URL:er, passar det inte.",
                    "basE91 har inga officiella testvärden och få implementationer. Kontrollera att det andra programmet läser det innan du utbyter data.",
                ],
                notes: {
                    ascii85:
                        "4 byte som fem tecken. 85 tecken från ! till u, fyra nollbyte som z. Slå av ”Omge med <~ ~>” för att skriva det utan markörerna.",
                    z85: "ZeroMQ RFC 32. Tecknen valdes för att fungera inom citattecken i kod. Kodar bara multiplar av 4 byte.",
                    base85: "Skriver 4 byte i taget med alfabetet i RFC 1924 (0–9 A–Z a–z och 23 symboler). Samma som Pythons b85encode. RFC 1924 självt, publicerat den 1 april 1996, är ett sätt att skriva en IPv6-adress som ett 128-bitarstal.",
                    base91: "Joachim Henkes basE91. Använder 91 av de 94 skrivbara ASCII-tecknen och utelämnar - \\ '.",
                    base45: "RFC 9285. Skriver 2 byte som tre av de 45 tecknen i QR-kodernas alfanumeriska läge (0–9 A–Z mellanslag $ % * + - . / :).",
                },
            },
        },
        bech32: {
            title: "Bech32",
            text: {
                summary: [
                    "Bech32 togs fram för att skriva Bitcoins SegWit-adresser (de som börjar med bc1). Det består av en människoläsbar del (hrp), avgränsaren 1, data med bytena skrivna 5 bitar i taget och en kontrollsumma på sex tecken. Det blandar aldrig skiftläge och använder bara 32 tecken, utan de som är lätta att förväxla, så det är lätt att skriva ned, och kontrollsumman fångar kopieringsfel.",
                    "Bech32m är en revision som bara ändrar en konstant i slutet av kontrollsummeberäkningen (BIP 350). Bech32 har en svaghet: när det sista tecknet är p godkänns kontrollsumman även om ett q infogas eller tas bort just före det. Därför skrivs SegWit-adresser av version 1 och uppåt i Bech32m.",
                ],
                facts: [
                    { label: "Uppbyggnad", value: "Människoläsbar del + 1 + data + kontrollsumma på sex tecken" },
                    {
                        label: "Tecken",
                        value: "qpzry9x8gf2tvdw0s3jn54khce6mua7l — 32 tecken, 0–9 a–z utom 1 b i o",
                    },
                    { label: "Längd", value: "Högst 90 tecken totalt" },
                    { label: "Skiftläge", value: "Bara gemener eller bara versaler — blandat är ogiltigt" },
                    { label: "Kontrollsumma", value: "Upptäcker alltid upp till fyra felaktiga tecken" },
                    { label: "Standard", value: "BIP 173 · BIP 350" },
                ],
                diagram:
                    "Bech32 av exempeltexten, med den människoläsbara delen ”data”. Överst resultatet i sina delar; nedanför hur datadelen kommer från bytena — bytena sätts ihop och delas var 5:e bit, och varje värde (0–31) skrivs som ett tecken i Bech32-alfabetet. De överblivna bitarna fylls med 0 för att bilda ett tecken till, och det finns ingen utfyllnad.",
                how: [
                    {
                        title: "Dela var 5:e bit",
                        text: "Sätt ihop bytena och dela dem var 5:e bit från början. De överblivna bitarna fylls med 0. Bitordningen är densamma som i Base32; bara alfabetet skiljer sig.",
                    },
                    {
                        title: "Gör om till tecken",
                        text: "Skriv värdena 0–31 som tecknet på den positionen i qpzry9x8gf2tvdw0s3jn54khce6mua7l. Värdet 0 är q.",
                    },
                    {
                        title: "Lägg till kontrollsumman",
                        text: "Räkna ut en kontrollsumma med BCH-kod över den människoläsbara delen och data, och lägg till sex tecken. Bech32m gör XOR med slutkonstanten 0x2bc830a3 i stället för 1.",
                    },
                    {
                        title: "Lägg till början",
                        text: "Sätt den människoläsbara delen (bc eller tb för Bitcoin) och avgränsaren 1 först. Den människoläsbara delen kan också innehålla 1, så vid läsning tas den sista 1:an som avgränsare.",
                    },
                ],
                compare: {
                    columns: ["Kontrollsummekonstant", "Används för"],
                    rows: {
                        bech32: ["1", "SegWit-adresser av version 0 (bc1q…)"],
                        bech32m: ["0x2bc830a3", "SegWit-adresser av version 1 och uppåt"],
                    },
                },
                uses: "Bitcoins SegWit-adresser. När det här verktyget avkodar en Bitcoin-adress vars människoläsbara del är bc, tb eller bcrt visar det witness-versionen separat.",
                pitfalls: [
                    "Bech32 och Bech32m skiljer sig bara i kontrollsumman. Samma data ändras bara i de sista sex tecknen (de två resultaten i exemplen nedan), och läser man den ena som den andra stämmer inte kontrollsumman.",
                    "Data i en Bitcoin-adress är inte bytena som de är. Det första tecknet är witness-versionen (0–16) och programmet följer efter — det här verktyget känner igen den formen och visar versionen separat.",
                    "Blandat skiftläge är ogiltigt. Läggs det i en QR-kod med bara versaler används det alfanumeriska läget och koden blir mindre.",
                    "Över 90 tecken totalt kan det inte skrivas. Med den människoläsbara delen data kan data vara upp till 49 byte.",
                ],
                notes: {
                    bech32: "BIP 173. ”Människoläsbar del” är data från början — för en Bitcoin-adress är den bc.",
                    bech32m: "BIP 350. Bara kontrollsummekonstanten skiljer sig; resten är samma som Bech32.",
                },
            },
        },
        uu: {
            title: "uuencode · xxencode",
            text: {
                summary: [
                    "uuencode är ett gammalt sätt att skicka filer via e-post eller Usenets diskussionsgrupper. Det gör om byte till tecken som systemen på vägen inte skadar. Liksom Base64 skriver det 3 byte som fyra tecken om 6 bitar, men varje tecken är teckenkoden för värdet plus 32, varje rad börjar med sitt antal byte, och det hela omges av en begin-rad och en end-rad.",
                    "xxencode behåller samma struktur och ändrar bara tecknen, till + - 0–9 A–Z a–z, så att de förblir desamma genom system med olika teckenuppsättningar, som ASCII och EBCDIC (IBM-stordatorer). Båda har till stor del ersatts av MIME:s Base64.",
                ],
                facts: [
                    { label: "Block", value: "3 byte → 4 tecken" },
                    {
                        label: "Rader",
                        value: "Upp till 45 byte (60 tecken) per rad, med ett längdtecken först",
                    },
                    {
                        label: "Tecken",
                        value: "uuencode: teckenkoden för värde + 32 (värdet 0 är `), xxencode: +-0–9A–Za–z",
                    },
                    { label: "Runt om", value: "begin 644 namn … ` … end" },
                    { label: "Standard", value: "POSIX för uuencode, ingen för xxencode" },
                ],
                diagram:
                    "Exempeltexten i uuencode. Överst resultatets delar — begin-raden, längdtecknet som anger radens antal byte (32 + byte), data, sedan raden med noll byte och end-raden. Nedanför hur data kommer till: 3 byte delas i fyra grupper om 6 bitar, och var och en skrivs som tecknet vars kod är värdet plus 32. När det sista blocket är kort fylls det med nollbyte och alla fyra tecken skrivs, och värdet 0 skrivs som ` i stället för ett mellanslag.",
                how: [
                    {
                        title: "begin-rad",
                        text: "Börja med en rad med begin, behörigheterna (644) och filnamnet. Slå av ”Raderna begin och end” för att bara skriva dataraderna.",
                    },
                    {
                        title: "45 byte per rad",
                        text: "Dela bytena i rader om 45 och börja varje rad med tecknet för dess antal byte plus 32. 45 byte är M (77), så i en lång fil börjar varje rad med M.",
                    },
                    {
                        title: "3 byte som fyra tecken",
                        text: "Dela 3 byte i fyra grupper om 6 bitar och skriv varje värde (0–63) som tecknet med koden värde + 32. POSIX tillåter att värdet 0 (ett mellanslag) skrivs som `, och det här verktyget skriver `.",
                    },
                    {
                        title: "Slutrader",
                        text: "Efter den sista dataraden kommer en rad med noll byte (ett ensamt `) och end-raden.",
                    },
                    {
                        title: "xxencode",
                        text: "Samma struktur, med alfabetet +-0123456789A–Za–z. Längdtecknet använder samma alfabet.",
                    },
                ],
                compare: {
                    columns: ["Tecken för 0–63", "Längdtecken för en rad på 45 byte"],
                    rows: {
                        uuencode: ['Teckenkoder 32–95 (` ! " # … _), 0 som `', "M"],
                        xxencode: ["+ - 0–9 A–Z a–z", "h"],
                    },
                },
                uses: "Filer som skickades via gammal e-post och Usenet. MIME:s Base64 har tagit dess plats, men man kan fortfarande stöta på det i gamla arkiv och Unix-verktyg.",
                pitfalls: [
                    "Tecknen i uuencode omfattar många symboler, som kan skadas på vägen genom system som konverterar teckenuppsättningar (ASCII ↔ EBCDIC). xxencode undviker detta genom att bara använda bokstäver, siffror, + och -.",
                    "uuencode och Base64 delar upp bitarna på samma sätt men har olika alfabet och kan inte läsa varandra. En begin-rad betyder uuencode eller xxencode.",
                    "POSIX har också en Base64-form som börjar med begin-base64. Det här verktygets uuencode skriver bara den gamla formen (begin … end).",
                ],
                notes: {
                    uuencode:
                        "Den historiska algoritmen i POSIX. Värdet 0 skrivs som `. ”Filnamn” ändrar namnet på begin-raden.",
                    xxencode: "uuencodes struktur med alfabetet +-0–9A–Za–z. Det har ingen standard.",
                },
            },
        },
        numbers: {
            title: "Hexadecimalt · binärt · oktalt · decimalt",
            text: {
                summary: [
                    "Det enklaste sättet att skriva byte som tal. En byte är ett tal 0–255, så den kräver två hexadecimala siffror, åtta binära siffror, tre oktala siffror eller en till tre decimala siffror. Det är mer ett skrivsätt för att visa byte än en kodning, och med det kan du peka ut varje byte i resultatet.",
                    "Hexadecimalt (Base16 i RFC 4648) är de facto-standarden för att skriva byte. En hexdump är formen från xxd, som visar offset, hexadecimalt och tecken sida vid sida, 16 byte per rad.",
                ],
                facts: [
                    { label: "Hexadecimalt", value: "2 tecken per byte (00–ff), 2×" },
                    { label: "Binärt", value: "8 tecken per byte (00000000–11111111)" },
                    { label: "Oktalt", value: "3 tecken per byte (000–377)" },
                    { label: "Decimalt", value: "1–3 tecken per byte (0–255)" },
                    { label: "Hexdump", value: "16 byte per rad — offset · hexadecimalt · tecken" },
                ],
                diagram:
                    "För varje tecken i exempeltexten dess UTF-8-byte skrivna på fyra sätt. Ett koreanskt tecken är 3 byte; latinska bokstäver och symboler är 1 byte. De två hexadecimala siffrorna är bytens första 4 bitar och sista 4 bitar; binärt skriver de åtta bitarna som de är, och oktalt tre bitar i taget (två för första siffran).",
                how: [
                    {
                        title: "Byte som tal",
                        text: "En byte är ett tal 0–255. Det enda som ändras är basen den skrivs i.",
                    },
                    {
                        title: "Hexadecimalt",
                        text: "De första 4 bitarna och de sista 4 bitarna blir vardera ett tecken 0–9 a–f. Därför visar två hexadecimala siffror bitarna med en blick — e är 1110 och c är 1100, så ec är 11101100.",
                    },
                    {
                        title: "Avgränsare",
                        text: "”Avgränsare” väljer ett mellanslag, ett kolon, 0x eller \\x. Vid läsning godtas vilken avgränsare som helst.",
                    },
                    {
                        title: "Hexdump",
                        text: "16 byte i taget blir en rad med offset (åtta hexadecimala siffror), hexadecimalt i par av byte och bytena visade som tecken. Byte som inte kan visas som tecken skrivs som en punkt (.). Det stämmer tecken för tecken med vad xxd skriver.",
                    },
                ],
                compare: {
                    columns: ["En byte", "”안” (EC 95 88 i UTF-8)"],
                    rows: {
                        hex: ["2 tecken", "ec9588"],
                        hexdump: ["2 tecken, med offset och tecken på varje rad", "ec95 88"],
                        binary: ["8 tecken", "11101100 10010101 10001000"],
                        octal: ["3 tecken", "354 225 210"],
                        decimal: ["1–3 tecken", "236 149 136"],
                    },
                },
                uses: "Att skriva värden som består av byte, som hashvärden och nycklar (hexadecimalt), att titta på början av en fil (hexdump), att se varje bit (binärt).",
                pitfalls: [
                    "Hexadecimalt ”48” är en byte (H), inte talet 48. Som decimal byte är samma H 72.",
                    "Skiftläge betyder ingenting i hexadecimalt — EC och ec är samma byte. ”Skiftläge” spelar bara roll vid skrivning.",
                    "Text som görs om till hexadecimalt beror på teckenuppsättningen. ”안” är ec 95 88 i UTF-8 och be c8 i EUC-KR.",
                    "Decimala byte tar 1–3 siffror, så skrivna med ”Avgränsare” satt till ”Ingen” kan de inte delas upp igen — text som skrivits så kan inte läsas.",
                ],
                notes: {
                    hex: "Base16 i RFC 4648 §8. Välj ”Skiftläge” och ”Avgränsare” (mellanslag, kolon, 0x, \\x).",
                    hexdump: "Formen från xxd. Läser också det som hexdump -C, xxd -a och xxd -s skriver.",
                    binary: "Åtta siffror 0 och 1 för varje byte.",
                    octal: "Tre oktala siffror för varje byte (000–377).",
                    decimal: "Ett tal 0–255 för varje byte. ”Avgränsare” väljer mellanslag eller kommatecken.",
                },
            },
        },
        codepoints: {
            title: "Kodpunkter",
            text: {
                summary: [
                    "Unicode ger varje tecken i världen ett nummer. Det numret är kodpunkten, skriven som U+ och fyra eller fler hexadecimala siffror — ”안” är U+C548 och 😀 är U+1F600. En kodpunkt är ett teckens nummer, inte byte, så teckenuppsättningen spelar ingen roll.",
                    "UTF-8 och UTF-16 är sätt att lagra det numret som byte. UTF-8 använder 1–4 byte beroende på hur stort numret är; UTF-16 använder en enhet på 2 byte (upp till U+FFFF) eller två sådana, ett så kallat surrogatpar. JavaScripts och Javas \\u-escape-sekvenser skriver UTF-16-enheter, så 😀 blir två: \\uD83D\\uDE00.",
                ],
                facts: [
                    { label: "Intervall", value: "U+0000 – U+10FFFF" },
                    { label: "U+-notation", value: "Hexadecimalt med versaler, fyra siffror eller fler" },
                    {
                        label: "UTF-8",
                        value: "1 byte upp till U+007F, 2 upp till U+07FF, 3 upp till U+FFFF, 4 därutöver",
                    },
                    { label: "UTF-16", value: "2 byte upp till U+FFFF, ett surrogatpar på 4 byte därutöver" },
                ],
                diagram:
                    "För varje tecken i exempeltexten visas dess kodpunkt, UTF-8-byte, kodpunkt decimalt och JavaScript-escape sida vid sida. Ett koreanskt tecken är 3 byte i UTF-8 men ett enda nummer som kodpunkt. 😀, bortom U+FFFF, är 4 byte i UTF-8 och två surrogat i JavaScript.",
                how: [
                    {
                        title: "Tecken till nummer",
                        text: "Leta upp varje teckens nummer i Unicode-tabellen. ”안” är nummer 50504, C548 hexadecimalt.",
                    },
                    {
                        title: "U+-notation",
                        text: "Skriv numret hexadecimalt, med inledande nollor upp till fyra siffror — ett kommatecken är U+002C. ”Skiftläge” kan välja gemener.",
                    },
                    {
                        title: "Decimal notation",
                        text: "Skriv samma nummer decimalt. &#50504; i HTML är det här numret.",
                    },
                    {
                        title: "Avgränsare",
                        text: "Tecknen avgränsas med mellanslag. Decimalt kan välja ”Avgränsa med kommatecken”.",
                    },
                ],
                compare: {
                    columns: ["”안”", "”😀”", "Används i"],
                    rows: {
                        codepoints: ["U+C548", "U+1F600", "Unicode-tabeller, dokument"],
                        "decimal-codepoints": ["50504", "128512", "Decimala referenser i HTML, program"],
                    },
                },
                uses: "Att ta reda på vad ett tecken är — hitta osynliga tecken (U+200B blanksteg med noll bredd, U+00A0 hårt blanksteg) eller skilja tecken som ser likadana ut åt. Att peka ut ett tecken exakt i ett dokument.",
                pitfalls: [
                    "En kodpunkt och UTF-8-byte är olika tal. ”안” är U+C548, men dess UTF-8-byte är EC 95 88 — blandar man ihop dem och skriver \\xC5\\x48 får man ett annat tecken.",
                    "Stränglängd i JavaScript och Java räknar UTF-16-enheter. 😀 är ett tecken men har längden 2.",
                    "Det som ser ut som ett tecken kan vara flera kodpunkter. ”é” kan vara ensamt U+00E9, eller e följt av det kombinerande accenttecknet U+0301.",
                ],
                notes: {
                    codepoints: "Skriver varje tecken som U+XXXX. ”Skiftläge” kan välja gemener.",
                    "decimal-codepoints":
                        "Samma nummer decimalt. Slå på ”Avgränsa med kommatecken” för att avgränsa dem med kommatecken.",
                },
            },
        },
        url: {
            title: "URL-kodning",
            text: {
                summary: [
                    "URL-kodning (procentkodning) skriver tecken som inte kan stå i en URL som de är som % och två hexadecimala siffror. Texten görs först om till byte, och varje byte blir en %XX, så ”안” blir sina tre UTF-8-byte, %EC%95%88.",
                    "Vilka tecken som får stå kvar beror på användningen. I en del av en URL (en sökterm, ett parametervärde) måste även tecken som betyder något i en URL, som & = ? /, ändras; när en hel URL hanteras måste de tecknen stå kvar så att URL:en behåller sin struktur. Värdena som HTML-formulär skickar är ännu en form, som skriver ett mellanslag som +.",
                ],
                facts: [
                    { label: "Form", value: "%XX — tre tecken per byte, hexadecimalt med versaler" },
                    { label: "Behålls alltid", value: "A–Z a–z 0–9 - . _ ~ (oreserverade i RFC 3986)" },
                    { label: "Betydelsefulla i URL:er", value: ": / ? # [ ] @ ! $ & ' ( ) * + , ; =" },
                    { label: "Standard", value: "RFC 3986 (2005), WHATWG URL Standard för formulär" },
                ],
                diagram:
                    "Vad tre URL-kodningar skriver för varje tecken i exempeltexten. Alla tre ändrar koreanska tecken och mellanslag, men bara kodningen för hela URL:er behåller = & / ?. Formulärkodning skriver ett mellanslag som + i stället för %20.",
                how: [
                    {
                        title: "Gör om till byte",
                        text: "Texten görs om till byte med teckenuppsättningen (UTF-8 som standard). För URL:er på äldre webbplatser som använder EUC-KR, byt teckenuppsättning för att få samma resultat.",
                    },
                    {
                        title: "Välj vad som står kvar",
                        text: "Varje kodning har en uppsättning tecken som den behåller (tabellen nedan). Alla andra byte ändras.",
                    },
                    {
                        title: "Skriv %XX",
                        text: "Varje byte som ska ändras blir % och två hexadecimala siffror med versaler. Ett mellanslag är %20, och % självt är %25.",
                    },
                    {
                        title: "Vid läsning",
                        text: "%XX görs om till byte igen, och teckenuppsättningen gör text av dem. Ett % som inte följs av två hexadecimala siffror rapporteras som ett fel på den platsen — webbläsare lämnar ett sådant % som det är.",
                    },
                ],
                compare: {
                    columns: ["Behålls som de är", "Mellanslag", "& = ? /"],
                    rows: {
                        url: ["A–Z a–z 0–9 - _ . ! ~ * ' ( )", "%20", "Ändras"],
                        "url-reserved": ["Dessa, plus ; , / ? : @ & = + $ #", "%20", "Behålls"],
                        "url-all": ["Inga", "%20", "Ändras"],
                        form: ["A–Z a–z 0–9 * - . _", "+", "Ändras"],
                        query: [
                            "Samma som formulär — ett namn och ett värde på varje rad",
                            "+",
                            "Bara = mellan namn och värde behålls",
                        ],
                        rfc8187: ["A–Z a–z 0–9 ! # $ & + - . ^ _ ` | ~", "%20", "Bara & behålls"],
                        rfc2231: ["Samma som RFC 8187", "%20", "Bara & behålls"],
                    },
                },
                uses: "Söktermer och parametervärden i URL:er (URL-kodning), hela URL:er (formen för hela URL:er), innehållet som HTML-formulär skickar (formulärkodning) och koreanska eller andra namn utanför ASCII på nedladdade filer (filename*=UTF-8''… i HTTP-huvuden, MIME-parametrar i e-post).",
                pitfalls: [
                    "Görs en hel URL om med ”URL-kodning” ändras även :// och /, och URL:en går sönder. Omvänt, görs ett parametervärde om med ”hela URL:en” blir & = i värdet kvar och klipper av det — exempeltextens a=1&b=… är ett sådant fall.",
                    "+ betyder mellanslag bara i formulär. För att skicka ett tecken som verkligen var + till ett ställe som läser formulär, skriv det som %2B.",
                    "Kodas något två gånger blir % till %25 (%20 → %2520). %25 i ett resultat betyder att ett redan kodat värde kodades igen.",
                    "En annan teckenuppsättning ger ett annat resultat. ”한글” (koreanska för ”hangul”) är %ED%95%9C%EA%B8%80 i UTF-8 och %C7%D1%B1%DB i EUC-KR.",
                ],
                notes: {
                    url: "Samma som JavaScripts encodeURIComponent. För en del av en URL — en sökterm, ett parametervärde, ett segment av en sökväg.",
                    "url-reserved":
                        "Samma som encodeURI. Behåller URL:ens struktur (: / ? # & =) och ändrar bara tecken som koreanska tecken och mellanslag.",
                    "url-all": "Varje byte som %XX, bokstäver och siffror inräknade.",
                    form: "Formen för HTML-formulär (application/x-www-form-urlencoded). Skriver ett mellanslag som +.",
                    query: "Skriver varje rad, ett namn och ett värde förenade med =, med formulärkodning och förenar raderna med &. Avkodning delar upp en frågesträng eller en URL i namn och värden, ett par per rad.",
                    rfc8187:
                        "Formen som anger teckenuppsättningen i parametrar i HTTP-huvuden (filename* i Content-Disposition med flera), UTF-8''…. En ”Språktagg” kan läggas till.",
                    rfc2231: "Parameterformen i e-posthuvuden (MIME). Skrivs med *= efter ”Parameternamn”.",
                },
            },
        },
        markup: {
            title: "HTML- och XML-entiteter",
            text: {
                summary: [
                    "I HTML och XML inleder < en tagg och & en entitet. För att visa sådana tecken som sig själva måste de därför skrivas med namn eller nummer, som &lt; eller &amp;. Dessa är teckenreferenser (entiteter); de arbetar med tecken, så teckenuppsättningen spelar ingen roll.",
                    "HTML har 2231 namngivna referenser som &copy;, medan XML bara har fem: &lt; &gt; &amp; &quot; &apos;. Tecken utan namn skrivs med nummer i båda — &#50504; (decimalt) eller &#xC548; (hexadecimalt).",
                ],
                facts: [
                    { label: "Måste ändras", value: "De fem tecknen < > & \" '" },
                    { label: "Namngivna referenser", value: "2231 i HTML (106 gamla namn utan ; inräknade), 5 i XML" },
                    { label: "Numeriska referenser", value: "&#…; (decimalt) · &#x…; (hexadecimalt)" },
                    { label: "Standard", value: "WHATWG HTML · XML 1.0" },
                ],
                diagram:
                    "Exempeltexten skriven med ”Tecken att escapa” satt till ”Även utanför ASCII” (som standard ändras bara de fem specialtecknen). Båda skriver specialtecknen med samma namn och de koreanska tecknen som hexadecimala nummer. © har ett namn i HTML (&copy;) och skrivs med det; XML har inget och skriver ett nummer.",
                how: [
                    {
                        title: "Välj vad som ändras",
                        text: "Som standard ändras bara de fem < > & \" '. ”Även utanför ASCII” ändrar också tecken utanför ASCII, som koreanska tecken och symboler, och ”Alla tecken” (HTML) ändrar till och med latinska bokstäver.",
                    },
                    {
                        title: "Välj form",
                        text: "HTML skriver ett namn (&amp;) när det finns ett och annars ett hexadecimalt nummer. ”Form” kan få det att bara använda decimalt eller bara hexadecimalt. XML skriver hexadecimala nummer som standard.",
                    },
                    {
                        title: "Vid läsning",
                        text: "HTML läses så som en webbläsare läser brödtext — de 2231 namnen, gamla namn som saknar ;, och undantagen för nummer (0 är U+FFFD, 0x80–0x9F är tecknen i Windows-1252). XML läser bara de fem namnen och numren för tecken som XML tillåter, och rapporterar resten som fel.",
                    },
                ],
                compare: {
                    columns: ["Namngivna referenser", "Numeriska referenser", "©"],
                    rows: {
                        html: ["2231 (&copy; &nbsp; …)", "&#169; · &#xA9;", "&copy;"],
                        xml: ["Fem: &lt; &gt; &amp; &quot; &apos;", "&#169; · &#xA9;", "&#xA9;"],
                    },
                },
                uses: "Att visa text som människor skrivit in i HTML (så att den inte läses som taggar), att lägga text i XML och RSS, att skriva specialsymboler i dokument.",
                pitfalls: [
                    "Att göra om tecken till entiteter gör inte ensamt varje ställe säkert. Attributvärden måste stå inom citattecken, och vissa ställen kräver andra regler, som inuti <script> eller ett javascript: i href.",
                    "Görs ändringen två gånger ändras & en gång till (&amp;lt;), och &lt; syns på skärmen som det är.",
                    "I brödtext läser HTML också gamla namn som saknar ; — &copy=1 läses som ©=1. Att alltid skriva ett & i text som &amp; är säkert.",
                    "XML känner inte till HTML:s namn (&nbsp; &copy;). Text som flyttats från HTML misslyckas just där när den läses som XML.",
                ],
                notes: {
                    html: "Känner till de 2231 namnen i WHATWG HTML. Välj ”Tecken att escapa” och ”Form” (namn, decimalt, hexadecimalt).",
                    xml: "De fem namnen i XML 1.0. Välj ”Tecken att escapa” och ”Form” (hexadecimalt, decimalt).",
                },
            },
        },
        punycode: {
            title: "Punycode · internationaliserade domännamn",
            text: {
                summary: [
                    "Domännamn kunde ursprungligen bara innehålla bokstäver, siffror och bindestreck. Domäner på koreanska och andra skriftsystem fungerar eftersom varje del mellan punkterna (en etikett) görs om till en ASCII-sträng med Punycode och får prefixet xn-- — ”한국어.kr” är egentligen xn--3e0bk47br7k.kr.",
                    "Punycode (RFC 3492) kopierar först textens ASCII-tecken som de är och skriver sedan, efter ett bindestreck, var varje annat tecken hamnar och vilket det är som siffror i bas 36 (a–z 0–9). Internationaliserade domännamn (IDNA) är regeln som sätter xn-- före det resultatet.",
                ],
                facts: [
                    { label: "Tecken i resultatet", value: "a–z 0–9 - (bas 36: a–z är 0–25, 0–9 är 26–35)" },
                    { label: "Skiljetecken", value: "Det sista - efter ASCII-tecknen" },
                    { label: "Domänprefix", value: "xn--" },
                    { label: "Etikettlängd", value: "Högst 63 byte, xn-- inräknat" },
                    { label: "Standard", value: "RFC 3492 (2003) · RFC 5890 · 5891 (2010)" },
                ],
                diagram:
                    "Hur exempeltexten blir Punycode och ett domännamn. ASCII-tecknen står kvar som de är, i ordning, följda av ett bindestreck. För övriga tecken räknas det ut som skillnader vilken kodpunkt som hamnar var, och det skrivs som tal med variabel längd i bas 36. Ett domännamn får xn-- först.",
                how: [
                    {
                        title: "Kopiera ASCII-tecknen",
                        text: "Skriv textens ASCII-tecken som de är, i ordning, och lägg till - efter dem om det finns några.",
                    },
                    {
                        title: "Positioner och värden för resten",
                        text: "Ta tecknen utanför ASCII ett i taget från den minsta kodpunkten och slå ihop ”på vilken position i texten hittills det hamnar” och ”hur mycket kodpunkten ökade” till ett tal (ett delta).",
                    },
                    {
                        title: "Bas 36 med variabel längd",
                        text: "Skriv talet som ett tal med variabel längd i bas 36. Varje siffra har ett tröskelvärde, och en siffra under det avslutar talet, så talen följer på varandra utan skiljetecken. Tröskelvärdet anpassar sig efter talen före (bias).",
                    },
                    {
                        title: "Lägg till xn-- (IDNA)",
                        text: "Ett domännamn konverteras etikett för etikett. Etiketter med bara ASCII står kvar som de är; de andra görs om till gemener och NFC, görs om till Punycode och får xn--.",
                    },
                ],
                compare: {
                    columns: ["”한국어.kr”", "”Bücher.de”"],
                    rows: {
                        punycode: [".kr-lt8l948gbwt", "Bcher.de-65a"],
                        idna: ["xn--3e0bk47br7k.kr", "xn--bcher-kva.de"],
                    },
                },
                uses: "Att hantera domäner utanför ASCII, som koreanska eller japanska, i DNS, certifikat och e-postadresser. En koreansk domän som skrivs i webbläsarens adressfält görs i själva verket om till formen xn-- för att ansluta.",
                pitfalls: [
                    "Ett Punycode-resultat ensamt är inte en domän. Görs 한국어.kr om i sin helhet med ”Punycode” behandlas punkten som en del av en enda text och ger ett felaktigt värde (tabellen ovan) — för domäner, använd ”Internationaliserat domännamn”.",
                    "Punycode behåller skiftläget (Bücher → Bcher-kva). Domäner ignorerar skiftläge, så IDNA gör om dem till gemener före konverteringen.",
                    "Det finns falska domäner gjorda av tecken som ser likadana ut (kyrilliskt а i stället för latinskt a). I formen xn-- syns de som olika domäner.",
                    "IDNA i det här verktyget gör bara NFC och gemener. Det gör inte resten av mappningen i UTS #46 (tecken med full bredd, bortfiltrering av otillåtna tecken), så ovanliga namn kan skilja sig från webbläsarnas.",
                ],
                notes: {
                    punycode: "RFC 3492. Konverterar hela texten som en enda och lägger inte till xn--.",
                    idna: "Gör varje etikett i ett domännamn till NFC och gemener, gör om den till Punycode och lägger till xn--. Vid läsning görs bara etiketterna med xn-- om.",
                },
            },
        },
        escapes: {
            title: "Escape-sekvenser",
            text: {
                summary: [
                    'Strängar i kod omges av citattecken. Därför kan citattecken inuti en sträng, det omvända snedstreck som inleder escape-sekvenser och tecken som radbrytningar inte skrivas som de är; de skrivs som escape-sekvenser som börjar med ett omvänt snedstreck, som \\" \\\\ \\n. Språken skiljer sig lite i vad som måste ändras och i hur de skriver tecken som koreanska tecken.',
                    "JavaScript och Java skriver tecken som UTF-16-enheter, \\uXXXX; Python skriver kodpunkter som \\uXXXX och \\UXXXXXXXX; C och Python-bytes skriver UTF-8-byte som \\xHH. Shell, SQL och CSV omger med citattecken i stället för att använda omvända snedstreck.",
                ],
                facts: [
                    {
                        label: "Måste ändras",
                        value: "Språkets citattecken, det omvända snedstrecket och kontrolltecken som radbrytningar",
                    },
                    { label: "JSON", value: '" \\ och U+0000–U+001F alltid (RFC 8259 §7)' },
                    {
                        label: "Koreanska ”안”",
                        value: "\\uC548 (JavaScript · Java) · \\uc548 (Python) · \\xec\\x95\\x88 (C) · \\c548 (CSS)",
                    },
                    { label: "Bortom U+FFFF ”😀”", value: "\\uD83D\\uDE00 (surrogatpar) · \\U0001f600 (Python)" },
                ],
                diagram:
                    "Hur tre språk skriver de tecken i exempeltexten som ändras. Citattecken, tabb, omvänt snedstreck och radbrytning får samma korta escape-sekvenser i alla tre, men JSON lämnar koreanska tecken som de är, JavaScript skriver UTF-16-enheter och C skriver UTF-8-byte.",
                how: [
                    {
                        title: "Vad som måste ändras",
                        text: "Ändra de tecken som avslutar en sträng eller inleder en escape-sekvens i språket (citattecken, omvänt snedstreck) och kontrolltecken som radbrytningar och tabbar.",
                    },
                    {
                        title: "Korta escape-sekvenser",
                        text: "Vanliga kontrolltecken skrivs kort, som \\n (radbrytning), \\t (tabb) och \\r.",
                    },
                    {
                        title: "Tecken utanför ASCII",
                        text: "JSON lämnar dem som de är som standard (”Escapa tecken utanför ASCII” ändrar det). JavaScript och Java skriver \\uXXXX, Python \\uXXXX och \\UXXXXXXXX, CSS \\ och hexadecimalt följt av ett mellanslag, och C och Python-bytes \\xHH för varje UTF-8-byte.",
                    },
                    {
                        title: "Språk som omger med citattecken",
                        text: "Shell omger med enkla citattecken och skriver ett ' inuti som '\"'\"'; SQL skriver ett ' inuti '…' som ''; CSV omger med \"…\" vid behov och skriver ett \" inuti som \"\".",
                    },
                ],
                compare: {
                    columns: ["”안”", "Radbrytning", "”'”", "”😀”"],
                    rows: {
                        json: ["안", "\\n", "'", "😀"],
                        javascript: ["\\uC548", "\\n", "\\'", "\\uD83D\\uDE00"],
                        python: ["\\uc548", "\\n", "'", "\\U0001f600"],
                        "python-bytes": ["b'\\xec\\x95\\x88'", "b'\\n'", 'b"\'"', "b'\\xf0\\x9f\\x98\\x80'"],
                        java: ["\\uC548", "\\n", "\\'", "\\uD83D\\uDE00"],
                        properties: ["\\uC548", "Som den är", "'", "\\uD83D\\uDE00"],
                        c: ["\\xec\\x95\\x88", "\\n", "'", "\\xf0\\x9f\\x98\\x80"],
                        css: ["\\c548 + mellanslag", "\\a + mellanslag", "'", "\\1f600 + mellanslag"],
                        "percent-u": ["%uC548", "%0A", "%27", "%uD83D%uDE00"],
                        regex: ["안", "Som den är", "'", "😀"],
                        shell: ["'안'", "Som den är inom '…'", "''\"'\"''", "'😀'"],
                        sql: ["'안'", "Som den är inom '…'", "''''", "'😀'"],
                        csv: ["안", 'Omges av "…"', "'", "😀"],
                    },
                },
                uses: "Att skriva JSON för hand, klistra in text i kod, läsa text som \\uC548 i loggar, lägga in värden i shell-kommandon eller SQL.",
                pitfalls: [
                    "Reglerna skiljer sig mellan språken, så ett annat språks escape-sekvenser misslyckas eller läses annorlunda. Pythons \\U0001f600 finns inte i JavaScript, och JavaScripts \\' är en ogiltig escape-sekvens i JSON.",
                    "Java gör om \\u-escape-sekvenser till tecken innan koden läses. Teckenliteralen '\\u000a' blir därför en riktig radbrytning och går inte att kompilera (JLS §3.3) — skriv en radbrytning som \\n.",
                    'C:s \\x läser så många hexadecimala siffror som följer. Skrivs B direkt efter \\xA blir det den enda byten \\xAB, så dela upp strängen, som i "\\xA" "B".',
                    "Inuti JSON-strängar behöver koreanska tecken ingen escape-sekvens. \\uC548 och 안 är samma tecken.",
                    "Att escapa värden för shell eller SQL är en sista utväg. Där det går, använd parameterbindning i SQL och en argumentlista i shell.",
                ],
                notes: {
                    json: 'RFC 8259. ”Escapa tecken utanför ASCII” skriver även koreanska tecken som \\uXXXX, och ”Omge med citattecken” lägger till " i båda ändar.',
                    javascript:
                        "ECMAScript-strängar. ”Korta escape-sekvenser” skriver \\xHH, och ”Escape-sekvenser med klammerparenteser” formen \\u{1F600}.",
                    python: "Python-strängar (unicode_escape). Bortom U+FFFF, \\U och åtta siffror.",
                    "python-bytes": "Skriver UTF-8-byte som b'…', som repr(bytes).",
                    java: "Java- och C#-strängar. Bara fyrsiffriga \\uXXXX, så bortom U+FFFF skrivs två surrogat.",
                    properties:
                        "Java .properties-filer (native2ascii). Ändrar bara tecken utanför ASCII till \\uXXXX och lämnar resten som de är.",
                    c: "C- och C++-strängar. Skriver UTF-8-byte som \\xHH (som oktalt \\ooo med ”Form”).",
                    css: "CSS:s \\ och hexadecimalt (en till sex siffror). Lägger till ett mellanslag så att det inte flyter ihop med nästa tecken.",
                    "percent-u":
                        "Samma som escape() i gammal JavaScript. En gammal funktion som bara finns kvar i en bilaga till standarden (Annex B).",
                    regex: "Sätter \\ före de tecken som betyder något i reguljära uttryck, så att de bara matchar sig själva.",
                    shell: "Omger med enkla citattecken enligt POSIX-shell. Ett ' inuti skrivs som '\"'\"'.",
                    sql: "SQL:s '…'. Ett ' inuti skrivs som ''. Slå av ”Omge med citattecken” för att bara skriva det som står inuti.",
                    csv: 'RFC 4180. Med kommatecken, citattecken eller radbrytning omges fältet av "…" och " skrivs som "".',
                },
            },
        },
        mail: {
            title: "E-postkodningar",
            text: {
                summary: [
                    "E-post byggdes från början för att bara bära 7-bitars ASCII-text. För att skicka en brödtext eller ett ämne på koreanska eller annan text utanför ASCII måste den därför slås in i ASCII, och MIME definierade hur — brödtexten i Base64 eller Quoted-Printable, huvuden som ämnet som kodade ord i formen =?UTF-8?B?…?=.",
                    "Quoted-Printable passar text som mest är på engelska. Det behåller ASCII-tecken som de är och skriver bara övriga byte som =XX, så att människor fortfarande kan läsa det. UTF-7 är ett gammalt sätt att skriva Unicode-tecken i ASCII, och IMAP skriver brevlådenamn med en variant av det.",
                ],
                facts: [
                    {
                        label: "Quoted-Printable",
                        value: "=XX — tre tecken per byte, rader på högst 76 tecken, ett = i slutet av en rad fortsätter den",
                    },
                    { label: "Kodat ord", value: "=?…?B?…?= eller =?…?Q?…?= — högst 75 tecken vardera" },
                    { label: "UTF-7", value: "Börjar med +, skriver UTF-16 i Base64, slutar med -" },
                    {
                        label: "IMAP UTF-7",
                        value: "Börjar med &, använder , i stället för / i Base64 — & självt är &-",
                    },
                    { label: "Standard", value: "RFC 2045 · 2047 (1996) · RFC 2152 (1997) · RFC 3501 (2003)" },
                ],
                diagram:
                    "Hur Quoted-Printable och UTF-7 var för sig skriver de tecken i exempeltexten som ändras, ett i taget. QP skriver =XX för varje UTF-8-byte och ändrar = självt till =3D. UTF-7 gör om tecken till UTF-16, skriver dem i Base64 och omger dem med + och -. När en hel text konverteras omges tecken i följd på en gång, så resultaten i exemplen nedan är kortare.",
                how: [
                    {
                        title: "Quoted-Printable",
                        text: "ASCII-tecken från ! till ~ står kvar som de är, utom =; övriga byte blir = och två hexadecimala siffror med versaler. Ett mellanslag eller en tabb i slutet av en rad blir =20 eller =09.",
                    },
                    {
                        title: "Bryt rader",
                        text: "En rad som är längre än 76 tecken slutar med = och fortsätter på nästa rad (en mjuk radbrytning). Vid läsning tas = och den radbrytningen bort. Textens egna radbrytningar förblir radbrytningar; slå på ”Binärt” för att även skriva dem som byte, som =0D=0A.",
                    },
                    {
                        title: "Kodade ord (e-postämnen)",
                        text: "Texten skrivs som =?UTF-8?B?Base64?= eller =?UTF-8?Q?…?=. Ett ord som är längre än 75 tecken delas upp i flera ord utan att tecken delas. Q liknar QP men skriver ett mellanslag som _.",
                    },
                    {
                        title: "UTF-7",
                        text: 'Bokstäver, siffror och vissa symboler står kvar som de är; övriga tecken görs om till UTF-16, skrivs i Base64 och omges av + och -. + självt är +-. Slå av ”Lämna valfria tecken som de är” för att även omge valfria tecken som ! " #.',
                    },
                    {
                        title: "IMAP UTF-7",
                        text: "Omger med & i stället för + och använder , i stället för / i Base64. & självt är &-.",
                    },
                ],
                compare: {
                    columns: ["”안녕하세요”", "Används i"],
                    rows: {
                        "quoted-printable": ["=EC=95=88=EB=85=95=ED=95=98=EC=84=B8=EC=9A=94", "E-postens brödtext"],
                        "mime-header": ["=?UTF-8?B?7JWI64WV7ZWY7IS47JqU?=", "E-posthuvuden — ämne, avsändarens namn"],
                        utf7: ["+xUixVdVYwTjGlA-", "Gammal e-post"],
                        "imap-utf7": ["&xUixVdVYwTjGlA-", "Brevlådenamn i IMAP"],
                    },
                },
                uses: "E-postens brödtext (Quoted-Printable, Base64), ämnen och avsändarnamn (kodade ord), namn på bilagor (”MIME-parameter” i familjen URL-kodning) och brevlådenamn på koreanska eller annan text utanför ASCII på IMAP-servrar (modifierad UTF-7 för IMAP).",
                pitfalls: [
                    "I Quoted-Printable inleder = alltid en escape-sekvens. Ett = i texten måste skrivas som =3D, och ett = i slutet av en rad markerar att raden fortsätter — det är inget tecken.",
                    "Text som mest är på koreanska växer till tre tecken per byte i Quoted-Printable, längre än Base64 (”안녕하세요” i tabellen nedan).",
                    "Kodade ord används bara i huvuden. =?UTF-8?B?…?= i en brödtext är bara tecken.",
                    "UTF-7 skriver samma text olika beroende på om valfria tecken står kvar som de är. När du jämför, ställ in ”Lämna valfria tecken som de är” likadant.",
                    "IMAP UTF-7 och UTF-7 har liknande namn men kan inte läsa varandra (& och +, , och /).",
                ],
                notes: {
                    "quoted-printable":
                        "RFC 2045 §6.7. Slå på ”Binärt” för att även skriva radbrytningar som byte, som =0D=0A.",
                    "mime-header":
                        "RFC 2047. ”Kodning” väljer B (Base64) eller Q (en form som liknar Quoted-Printable).",
                    utf7: "RFC 2152. Slå av ”Lämna valfria tecken som de är” för att även omge valfria tecken med Base64.",
                    "imap-utf7": "Formen för brevlådenamn i RFC 3501 §5.1.3.",
                },
            },
        },
        compression: {
            title: "Komprimering",
            text: {
                summary: [
                    "Komprimering hittar upprepningar i byte och krymper dem till färre byte. Resultatet är byte, inte text, så det här verktyget visar det hexadecimalt, och för att skicka det som text krävs ytterligare en kodning, till exempel Base64 — på fliken Koda kan ett komprimerat resultat behållas som ett steg och kodas vidare.",
                    "gzip, zlib (deflate) och raw deflate är alla samma komprimerade data, DEFLATE (RFC 1951), och skiljer sig bara i huvudet och avslutningen runt dem. Brotli (RFC 7932) är ett separat format med en inbyggd fast ordbok.",
                ],
                facts: [
                    { label: "gzip", value: "10 byte huvud + DEFLATE + CRC-32 och originalstorlek, 8 byte (RFC 1952)" },
                    { label: "zlib (deflate)", value: "2 byte huvud + DEFLATE + Adler-32, 4 byte (RFC 1950)" },
                    { label: "raw deflate", value: "Bara DEFLATE-data (RFC 1951)" },
                    { label: "Brotli", value: "RFC 7932 (2016) — Content-Encoding: br i HTTP, WOFF 2.0-typsnitt" },
                    { label: "Webbläsare", value: "Brotli bara där webbläsaren klarar det" },
                ],
                diagram:
                    "Storlekarna för exempeltexten komprimerad en gång och upprepad 50 gånger. Kort text växer till och med på grund av huvudet och avslutningen (gzip lägger alltid till 18 byte), medan text med mycket upprepning krymper mycket. Format som den här webbläsaren inte klarar är tomma.",
                how: [
                    {
                        title: "Hitta upprepningar",
                        text: "När en följd av byte som setts tidigare kommer igen skrivs den som ”kopiera så många byte från så många byte bakåt”.",
                    },
                    {
                        title: "Korta koder för det vanliga",
                        text: "Vanliga byte och kopieringsinstruktioner får korta bitsträngar, ovanliga får långa bitsträngar (Huffmankodning).",
                    },
                    {
                        title: "Huvud och avslutning",
                        text: "gzip sätter 10 byte som börjar med 1f 8b först, och CRC-32 och originalstorleken, 8 byte, sist. zlib lägger till 2 byte först och Adler-32, 4 byte, sist; raw deflate lägger inte till något. Exempeltextens storlekar på 34, 22 och 16 byte är exakt den skillnaden.",
                    },
                    {
                        title: "Vända tillbaka",
                        text: "Om de komprimerade bytena är skadade eller avkortade, eller om andra byte följer efter dem, rapporteras ett fel.",
                    },
                ],
                compare: {
                    columns: ["Först", "Sist", "Används i"],
                    rows: {
                        gzip: ["10 byte (1f 8b …)", "CRC-32 och originalstorlek, 8 byte", ".gz-filer, gzip i HTTP"],
                        deflate: ["2 byte", "Adler-32, 4 byte", "deflate i HTTP, deflate i CompressionStream"],
                        "deflate-raw": ["Inget", "Inget", "Inuti ZIP-filer, SAML-förfrågningar"],
                        brotli: ["Inget", "Inget", "br i HTTP, WOFF 2.0-typsnitt"],
                    },
                },
                uses: "Dokument som webbservrar skickar (Content-Encoding i HTTP), .gz- och .zip-filer, och värden som SAML som komprimeras och sedan går genom Base64 och URL-kodning för att färdas i en URL.",
                pitfalls: [
                    "Korta data växer när de komprimeras — som på första raden i bilden ovan.",
                    "Namnet ”deflate” betyder två saker. Deflate i HTTP och CompressionStream är formen med zlib-huvud, och raw deflate har inget huvud. De kan inte läsa varandra.",
                    "Komprimerade byte är inte text. Kopieras de som text skadas bytena, så de går via en kodning som Base64.",
                    "Brotli skiljer sig mellan webbläsare. Där den här webbläsaren inte klarar det säger verktyget ”Den här webbläsaren klarar inte det”.",
                ],
                notes: {
                    gzip: "RFC 1952. Resultatet börjar med 1f 8b.",
                    deflate: "zlib-formen i RFC 1950 — samma som deflate i CompressionStream.",
                    "deflate-raw": "Bara DEFLATE-data enligt RFC 1951 — inget huvud, ingen avslutning.",
                    brotli: "RFC 7932. Fungerar bara där webbläsaren klarar det.",
                },
            },
        },
    },
};
