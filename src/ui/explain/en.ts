import type { Explanation } from "./table";

export const en: Explanation = {
    labels: {
        list: "Guide pages",
        facts: "At a glance",
        diagram: "In pictures",
        how: "How it works",
        compare: "Side by side",
        encoding: "Encoding",
        uses: "Where it's used",
        pitfalls: "Easy to get wrong",
        members: "Encodings in this family",
        examples:
            "The example under each encoding is the sample above, encoded with the default settings. Encodings that work on bytes first turn the text into UTF-8 bytes. The drawing and the examples are both computed right on this page.",
        bytes: "{size} bytes — shown in hexadecimal",
        useIt: "Show in the Encode tab",
        kinds: {
            bytes: "Works on bytes",
            text: "Works on characters",
            compression: "Compression",
        },
        drawing: {
            sample: "Sample",
            bytes: "Bytes",
            bits: "Bits",
            groups: "{width}-bit groups",
            value: "Value",
            letter: "Character",
            block: "Block {index} of {total}",
            skipped: "{count} in between, done the same way, left out",
            filled: "Bits filled with 0",
            padding: "Padding character",
            parts: {
                hrp: "Human-readable part",
                separator: "Separator",
                data: "Data",
                checksum: "Checksum",
                header: "begin line",
                length: "Length character",
                end: "End lines",
            },
            whole: "All {count} bytes",
            first: "First 4 bytes",
            number: "As one number (decimal)",
            digits: "Digits in base {base} and their characters",
            char: "Character",
            codepoint: "Code point",
            utf8: "UTF-8 bytes",
            unchanged: "Characters no encoding changed",
            failed: "Can't be written",
            basic: "ASCII characters",
            others: "Other characters",
            delimiter: "Delimiter",
            tail: "Positions and values of the other characters",
            prefix: "IDNA prefix",
            input: "Before compression",
            once: "Sample once — {size} bytes",
            repeated: "Sample repeated {count} times — {size} bytes",
            size: "{size} bytes",
            unsupported: "This browser can't do it",
        },
    },
    overview: {
        title: "What encoding is",
        intro: [
            "Encoding writes data in another form by fixed rules. The rules are public, so anyone can turn it back (decode it). It hides and protects nothing — a password or a token turned into Base64 is not protected.",
            "Encoding is needed because every place data passes through allows only certain characters. A URL can't hold spaces or Korean letters as they are, HTML reads < as the start of a tag, and old email carries only 7-bit characters. Encoding wraps data so it can pass through such places, and the receiving side decodes it to get the original data back.",
        ],
        kindsTitle: "Three kinds",
        kinds: {
            bytes: "Base64, hexadecimal, URL encoding and Quoted-Printable work on bytes. Text you enter is first turned into bytes by a character set, and those bytes are encoded. So a different character set gives a different result — the Korean letter “안” is three bytes in UTF-8, EC 95 88, and two in EUC-KR, BE C8. What decoding gives is bytes too, and may not be text (an image, compressed data).",
            text: "HTML entities, the string escapes of programming languages, Punycode and code points work on characters. They write characters in another form without going through bytes, so the character set doesn't matter — “안” (U+C548) can be written &#xC548; or &#50504; in HTML, and \\uC548 in a JSON string.",
            compression:
                "gzip, deflate and Brotli shrink bytes into fewer bytes. The result is bytes, not text, so to carry it where only text goes, it takes one more encoding such as Base64.",
        },
        adviceTitle: "Which to use",
        advice: {
            url: {
                title: "Putting text into one part of a URL",
                text: "Text that goes inside a URL, such as a search term or a parameter value, takes URL encoding. Spaces, Korean letters and characters that mean something in a URL, such as & = ? /, become %XX.",
            },
            binary: {
                title: "Carrying binary where only text goes",
                text: "To put binary such as an image or a key into JSON, XML, email or a settings file, Base64 is the usual choice. The size grows to about 4/3.",
            },
            address: {
                title: "Putting binary into a URL or a file name",
                text: "Base64URL, which uses - and _ instead of + and /, goes into URLs and file names as it is. JWT uses this form.",
            },
            html: {
                title: "Showing text as it is in HTML",
                text: 'Characters such as < > & " turned into HTML entities show as themselves instead of being read as tags.',
            },
            code: {
                title: "Putting text inside a string in code or JSON",
                text: "Quotes, backslashes and line breaks are written as that language's escapes. The rules differ a little from language to language, so pick the one you write in.",
            },
            people: {
                title: "Reading and comparing bytes",
                text: "Hexadecimal writes each byte as two characters, easy to read and compare. A hex dump shows offsets and characters alongside.",
            },
            size: {
                title: "Making data smaller",
                text: "Compression works best on long data with a lot of repetition. Short text can even grow because of the header. The result is bytes, so to send it as text it goes through Base64.",
            },
        },
        notTitle: "What isn't encoding",
        not: [
            "A hash (such as SHA-256) makes a fingerprint of data. There is no way back from the fingerprint to the data, so there is no decoding.",
            "Encryption changes data so that only someone with the key can turn it back. Anyone can turn encoding back, without a key.",
        ],
    },
    families: {
        base64: {
            title: "Base64",
            text: {
                summary: [
                    "Base64 writes bytes with 64 characters: A–Z, a–z, 0–9, + and /. It lets any bytes ride where only text goes — email, JSON, URLs — and is the most widely used byte encoding. Its standard is RFC 4648.",
                    "64 is 2⁶, so each character carries exactly 6 bits. Three bytes (24 bits) become four characters, so the size grows to about 4/3.",
                ],
                facts: [
                    { label: "Characters", value: "64 characters A–Z · a–z · 0–9 · + · /, padding =" },
                    { label: "Blocks", value: "3 bytes (24 bits) → 4 characters" },
                    { label: "Size", value: "n bytes → 4 × ⌈n ÷ 3⌉ characters, about 1.33×" },
                    { label: "Standard", value: "RFC 4648 (2006)" },
                ],
                diagram:
                    "The first and the last of the 3-byte blocks of the sample's UTF-8 bytes. The 24 bits are cut into four groups of 6, and each value (0–63) picks a character. When the last block is short of 3 bytes, 0 bits are filled in (hatched) to make the characters, and = fills it up to four.",
                how: [
                    {
                        title: "Take 3 bytes at a time",
                        text: "Group the bytes three at a time (24 bits) from the start.",
                    },
                    {
                        title: "Cut into 6 bits",
                        text: "Cut the 24 bits into four groups of 6. Six bits are a number 0–63.",
                    },
                    {
                        title: "Turn into characters",
                        text: "0–25 become A–Z, 26–51 a–z, 52–61 0–9, 62 + and 63 /. Example: foo is 66 6F 6F → 011001 100110 111101 101111 → 25 · 38 · 61 · 47 → Zm9v.",
                    },
                    {
                        title: "Pad the end",
                        text: "If the last block is 1 byte, == follows two characters; if it is 2 bytes, = follows three, filling four characters. f is Zg==, fo is Zm8=.",
                    },
                    {
                        title: "Break lines",
                        text: "Email (MIME) keeps lines to 76 characters or fewer (RFC 2045), and certificate and key files (PEM) break every 64 characters (RFC 7468). The “Line length” setting picks this. Decoding skips line breaks and spaces.",
                    },
                ],
                compare: {
                    columns: ["Characters 62 · 63", "Padding =", "In front"],
                    rows: {
                        base64: ["+ /", "Added", "None"],
                        base64url: ["- _", "Left out by default", "None"],
                        "data-uri": ["+ /", "Added", "data:…;base64,"],
                        "basic-auth": ["+ /", "Added", "Basic"],
                    },
                },
                uses: "Email attachments (MIME), certificates and keys (PEM), images put straight into HTML or CSS (data: URIs), HTTP Basic authentication, JWT (Base64URL), and binary inside JSON or settings files.",
                pitfalls: [
                    "Base64 is not encryption. The user name and password of Basic authentication are only written in Base64, so anyone can read them — send them over HTTPS only.",
                    "Base64 and Base64URL differ only in characters 62 and 63 (+ / and - _). One form put into the other's decoder fails at that character.",
                    "The = at the end is padding that makes the length come out right. Base64URL often leaves it out (so does JWT). This tool reads it with or without =.",
                    "Text turned into Base64 depends on the character set. “안녕” (Korean for “hi”) is 7JWI64WV in UTF-8 and vsiz5w== in EUC-KR. If decoded text looks garbled, try another character set.",
                    "The browser's btoa() throws an error on characters outside Latin-1 (such as Korean letters). The text has to be turned into UTF-8 bytes first.",
                ],
                notes: {
                    base64: "The standard alphabet of RFC 4648 §4. Adds the padding =, and lets you pick a line length (MIME 76 characters, PEM 64).",
                    base64url:
                        "RFC 4648 §5. Uses - _ instead of + / so it goes into URLs and file names as it is. Padding is left out by default.",
                    "data-uri":
                        "RFC 2397. Puts a whole file into one URL, in the form data:…;base64,…. Goes straight into HTML's <img src> or into CSS.",
                    "basic-auth":
                        "RFC 7617. The HTTP authentication header that writes user:password in Base64. Turns the text you enter into Base64 as it is and puts Basic in front.",
                },
            },
        },
        base32: {
            title: "Base32",
            text: {
                summary: [
                    "Base32 writes bytes with 32 characters. The standard ones are only the capital letters A–Z and the digits 2–7, so it survives places that ignore letter case, and it is easier than Base64 to read out or write down. In exchange each character carries only 5 bits, so the result is about 1.6 times as long as the original.",
                    "RFC 4648 defines the standard alphabet (§6) and Base32hex (§7), which starts with 0–9 so that sorting the results keeps the order of the original bytes. Crockford Base32 and z-base-32, which leave out characters that are easy to confuse, are variants made separately for people.",
                ],
                facts: [
                    { label: "Characters", value: "32 characters A–Z · 2–7, padding =" },
                    { label: "Blocks", value: "5 bytes (40 bits) → 8 characters" },
                    { label: "Size", value: "n bytes → 8 × ⌈n ÷ 5⌉ characters, about 1.6×" },
                    { label: "Letter case", value: "Ignored when reading" },
                    { label: "Standard", value: "RFC 4648 §6 · §7 (2006)" },
                ],
                diagram:
                    "The first and the last of the 5-byte blocks of the sample's bytes. The 40 bits are cut into eight groups of 5, and each value (0–31) picks a character. When the last block is short, 0 bits are filled in to make the characters, and = fills it up to eight.",
                how: [
                    {
                        title: "Take 5 bytes at a time",
                        text: "40 is the smallest number that both 8 and 5 divide, so 5 bytes make exactly eight characters.",
                    },
                    {
                        title: "Cut into 5 bits",
                        text: "Cut the 40 bits into eight groups of 5. Five bits are a number 0–31.",
                    },
                    {
                        title: "Turn into characters",
                        text: "The standard writes 0–25 as A–Z and 26–31 as 2–7. Base32hex writes 0–9 as 0–9 and 10–31 as A–V.",
                    },
                    {
                        title: "Pad the end",
                        text: "If the last block is 1, 2, 3 or 4 bytes, 6, 4, 3 or 1 = follow 2, 4, 5 or 7 characters, filling eight. f is MY======.",
                    },
                    {
                        title: "When reading",
                        text: "Capital and small letters are the same, and spaces and line breaks are skipped. It reads without = too.",
                    },
                ],
                compare: {
                    columns: ["Characters", "Padding", "Difference"],
                    rows: {
                        base32: ["A–Z 2–7", "=", "Standard"],
                        base32hex: ["0–9 A–V", "=", "Sorted results keep the order of the original bytes"],
                        "base32-crockford": [
                            "0–9 and A–Z without I L O U",
                            "None",
                            "Reads O as 0 and I, L as 1, and skips -",
                        ],
                        zbase32: [
                            "Small letters and digits without 0 l v 2",
                            "None",
                            "Reordered so that easy-to-read characters come where they occur most",
                        ],
                    },
                },
                uses: "Secret keys put into two-factor authentication (OTP) apps — the secret in an otpauth:// URI is Base32. NSEC3 records in DNSSEC (Base32hex), file names where letter case is ignored, codes people read out or write down.",
                pitfalls: [
                    "Base32 and Base32hex have different alphabets and can't read each other. The same bytes become 5SKY… and TIAO… (see the examples below).",
                    "OTP secret keys are written without = (Google Authenticator's key URI format says to leave it out). Many apps show them in groups of four — this tool skips spaces and reads them without =.",
                    "This tool neither adds nor reads the check characters of Crockford Base32 (* ~ $ = U).",
                    "z-base-32 uses small letters only. Written in capitals, it can't be read.",
                ],
                notes: {
                    base32: "The standard alphabet of RFC 4648 §6. Adds the padding =, which “Padding (=)” can leave out.",
                    base32hex: "RFC 4648 §7. Uses 0–9 and A–V, so sorted results keep the order of the original bytes.",
                    "base32-crockford":
                        "Douglas Crockford's alphabet. Leaves out I L O U; reads O as 0 and I, L as 1, and skips hyphens (-). No padding.",
                    zbase32:
                        "An alphabet Zooko O'Whielacronx made easy for people to read (2002). Leaves out 0 l v 2 and is written in small letters. No padding.",
                },
            },
        },
        radix: {
            title: "Base58 · Base62 · Base36",
            text: {
                summary: [
                    "This family reads all the bytes as one big number and writes it in base 58, 62 or 36. Unlike Base64 and Base32, which cut 3 or 5 bytes at a time, it has no blocks and so no padding, and the result is only digits and letters — a double-click selects all of it, and it goes into URLs and file names as it is.",
                    "Base58 is what Bitcoin uses to write addresses; it leaves out + / and the characters that are easy to confuse — 0 (zero), O (capital o), I (capital i), l (small L). Base58Check adds a 4-byte check value at the end to catch copying mistakes. Base62 and Base36 have no standard, so the order of their characters can differ between programs.",
                ],
                facts: [
                    { label: "Unit", value: "The whole input is one number" },
                    { label: "Size", value: "Base58 about 1.37× · Base62 about 1.34× · Base36 about 1.55×" },
                    {
                        label: "Leading zero bytes",
                        value: "One first character each (1 in Base58, 0 in Base62 and Base36)",
                    },
                    { label: "Check value", value: "Base58Check only — the first 4 bytes of SHA-256 applied twice" },
                    { label: "Standard", value: "Bitcoin's implementation for Base58, none for Base62 and Base36" },
                ],
                diagram:
                    "Base58 of the sample: all its bytes read as one number, divided by 58 again and again, and the remainders written as digits in base 58. Each digit's value (0–57) is a position in the alphabet 123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz, and the character there is the result — value 0 is 1, value 57 is z.",
                how: [
                    {
                        title: "Read as one number",
                        text: "Treat the bytes as digits in base 256 and join them into one number. n bytes make a number of 8n bits.",
                    },
                    {
                        title: "Change the base",
                        text: "Dividing that number by 58 (or 62, 36) again and again and collecting the remainders gives its digits in that base. Since the whole input is divided over and over, the time grows with the square of the length — this tool takes up to 8192 bytes.",
                    },
                    {
                        title: "Turn into characters",
                        text: "Each digit is written as the character at that position in the alphabet. Bitcoin's Base58 alphabet is 1–9, then capital letters without I and O, then small letters without l.",
                    },
                    {
                        title: "Keep leading zero bytes",
                        text: "Turned into a number, leading zero bytes disappear (just as 007 and 7 are the same number). So each leading zero byte gets the alphabet's first character of its own — 00 00 61 62 63 is 11ZiCa in Base58.",
                    },
                    {
                        title: "Add the check value (Base58Check)",
                        text: "Append the first 4 bytes of SHA-256 applied twice to the bytes, then write it all in Base58. Reading computes it again and reports a checksum error if it doesn't match.",
                    },
                ],
                compare: {
                    columns: ["Base", "Alphabet", "Standard"],
                    rows: {
                        base58: [
                            "58",
                            "1–9 A–Z a–z without 0 O I l (Flickr and Ripple orders too, under “Alphabet”)",
                            "Bitcoin",
                        ],
                        base58check: ["58", "Same as Base58, with a 4-byte check value at the end", "Bitcoin"],
                        base36: ["36", "0–9 a–z (also written in capitals)", "None"],
                        base62: ["62", "0–9 A–Z a–z", "None"],
                        "base-custom": ["The number of characters given", "Your own — A–Z by default", "None"],
                    },
                },
                uses: "Bitcoin's older addresses are Base58 with a check value of SHA-256 applied twice (as BIP 173 describes them). Base62 and Base36 serve short IDs, keys and short links that must be only letters and digits.",
                pitfalls: [
                    "The same name with a different alphabet gives a different result. Base58 has Bitcoin, Flickr and Ripple alphabets, and Base62 and Base36 have no standard, so their order can differ from other programs.",
                    "Writing leading zero bytes separately is the rule of Bitcoin and of the base-x library. A program that only changes the base of a big number loses leading zero bytes.",
                    "The length of the result doesn't follow from the length of the input alone. With the same number of bytes, a smaller number can be one character shorter.",
                    "Capital and small letters differ, which makes it hard to write down or read out. That is one of the reasons Bitcoin moved new addresses to Bech32 (BIP 173).",
                    "It doesn't suit long data. Because the whole input is divided over and over, it slows down with the square of the length.",
                ],
                notes: {
                    base58: "Bitcoin's alphabet. “Alphabet” picks the Flickr or the Ripple alphabet.",
                    base58check:
                        "Appends the first 4 bytes of SHA-256 applied twice to the bytes and writes them in Base58. No version byte is added — the check value goes on the bytes exactly as given.",
                    base36: "0–9 and a–z. “Letter case” writes it in capitals; reading ignores case.",
                    base62: "In the order 0–9, A–Z, a–z. Letter case matters.",
                    "base-custom":
                        "You type in the alphabet. Its number of characters is the base — the default A–Z is base 26.",
                },
            },
        },
        base85: {
            title: "Base85 · basE91 · Base45",
            text: {
                summary: [
                    "This family groups bytes into blocks of a fixed size, reads each block as one number and writes it as a few digits in base 85, 91 or 45. Four bytes (2³² values) fit in five digits in base 85 (85⁵ values, more than 2³²), so Base85 writes 4 bytes as five characters — 1.25×, less than the 1.33× of Base64.",
                    "Ascii85 comes from the btoa program and is used in PostScript and PDF; Z85 is ZeroMQ's form, with characters changed to fit into strings in code; and the RFC 1924 alphabet is the Base85 that git and Python use. basE91 writes 13 or 14 bits at a time as two digits in base 91 to get smaller, and Base45 writes 2 bytes as three of the 45 characters of the alphanumeric mode of QR codes.",
                ],
                facts: [
                    {
                        label: "Blocks",
                        value: "Ascii85 · Z85 · RFC 1924: 4 bytes → 5 characters / Base45: 2 bytes → 3 characters / basE91: 13 or 14 bits → 2 characters",
                    },
                    { label: "Size", value: "Base85 1.25× · basE91 1.14–1.23× · Base45 1.5×" },
                    {
                        label: "Ascii85 characters",
                        value: "From ! (33) to u (117), four zero bytes as z, <~ ~> around it",
                    },
                    {
                        label: "Standard",
                        value: "RFC 9285 for Base45, ZeroMQ RFC 32 for Z85, implementations for the rest",
                    },
                ],
                diagram:
                    "Ascii85 of the sample's first 4 bytes, read as one 32-bit number and written as five digits in base 85. Ascii85 writes a digit's value d as the character with the code 33 + d — value 76 is m, character code 109. The rest of the bytes go 4 at a time the same way, and the whole is enclosed in <~ and ~>.",
                how: [
                    {
                        title: "Take 4 bytes at a time",
                        text: "Group the bytes four at a time and read each group as a number 0–4294967295.",
                    },
                    {
                        title: "Five digits in base 85",
                        text: "Divide that number by 85 four times to get five digits. 85⁵ is larger than 2³², so five digits can write any 4 bytes.",
                    },
                    {
                        title: "Turn into characters",
                        text: "Ascii85 writes the value d as the character with the code 33 + d (from ! to u); Z85 and RFC 1924 use alphabets of their own. Ascii85 shortens 4 bytes of zeros to the single character z.",
                    },
                    {
                        title: "The last block",
                        text: "When it is short of 4 bytes, it is filled with 0 for the computation, and for k bytes only k + 1 characters are written. Z85 doesn't do this and takes only multiples of 4 bytes.",
                    },
                    {
                        title: "Base45",
                        text: "Read 2 bytes as a number 0–65535 and write it as three digits in base 45, lowest digit first. A last single byte becomes two digits (RFC 9285 §4).",
                    },
                    {
                        title: "basE91",
                        text: "Collect bits; if the 13-bit value is greater than 88, take 13 bits, otherwise 14, and write them as two digits in base 91. Since the size taken depends on the data, so does the length of the result.",
                    },
                ],
                compare: {
                    columns: ["Blocks", "Size", "Features"],
                    rows: {
                        ascii85: [
                            "4 bytes → 5 characters",
                            "1.25×",
                            "Enclosed in <~ ~>, four zero bytes as z, uses \" ' \\ < > &",
                        ],
                        z85: ["4 bytes → 5 characters", "1.25×", "No quotes or backslashes, multiples of 4 bytes only"],
                        base85: ["4 bytes → 5 characters", "1.25×", "RFC 1924 alphabet (git, Python)"],
                        base91: ["13 or 14 bits → 2 characters", "1.14–1.23×", "91 characters, without - \\ '"],
                        base45: [
                            "2 bytes → 3 characters",
                            "1.5×",
                            "The 45 characters of the QR alphanumeric mode (space included)",
                        ],
                    },
                },
                uses: "Binary inside PDF and PostScript (Ascii85), git's binary patches (RFC 1924 alphabet), and the QR codes of the EU Digital COVID Certificate (Base45 — the compressed data is written in Base45 and put into the QR code).",
                pitfalls: [
                    "The name Base85 covers several forms. Ascii85, Z85 and RFC 1924 write the same bytes with different characters and can't read each other — the three examples below all differ too.",
                    "Z85 takes only multiples of 4 bytes. Making the length fit is the writer's job (ZeroMQ RFC 32). The sample is 14 bytes, so the Z85 example fails.",
                    "The characters of Ascii85 include \" ' \\ < > &, so putting it into JSON, XML or a string in code takes another round of escaping. That is why Z85 came about.",
                    "Base45 results can contain spaces and % (the example below has them). Outside QR codes, and in URLs above all, it doesn't fit.",
                    "basE91 has no official test values and few implementations. Check that the other program reads it before exchanging data.",
                ],
                notes: {
                    ascii85:
                        "4 bytes as five characters. 85 characters from ! to u, four zero bytes as z. Turn off “Enclose in <~ ~>” to write it without the markers.",
                    z85: "ZeroMQ RFC 32. Its characters were chosen to go inside quotes in code. Encodes multiples of 4 bytes only.",
                    base85: "Writes 4 bytes at a time with the RFC 1924 alphabet (0–9 A–Z a–z and 23 symbols). Same as Python's b85encode. RFC 1924 itself, published on 1 April 1996, is a way to write one IPv6 address as a 128-bit number.",
                    base91: "Joachim Henke's basE91. Uses 91 of the 94 printable ASCII characters, leaving out - \\ '.",
                    base45: "RFC 9285. Writes 2 bytes as three of the 45 characters of the alphanumeric mode of QR codes (0–9 A–Z space $ % * + - . / :).",
                },
            },
        },
        bech32: {
            title: "Bech32",
            text: {
                summary: [
                    "Bech32 was made to write Bitcoin's SegWit addresses (those starting with bc1). It is made of a human-readable part (hrp), the separator 1, the data with the bytes written 5 bits at a time, and a six-character checksum. It never mixes letter case and uses only 32 characters, without the ones that are easy to confuse, so it is easy to write down, and the checksum catches copying mistakes.",
                    "Bech32m is a revision that changes only one constant at the end of the checksum computation (BIP 350). Bech32 has a weakness: when the last character is p, inserting or deleting q just before it still passes the checksum. So SegWit addresses of version 1 and up are written in Bech32m.",
                ],
                facts: [
                    { label: "Shape", value: "Human-readable part + 1 + data + six-character checksum" },
                    {
                        label: "Characters",
                        value: "qpzry9x8gf2tvdw0s3jn54khce6mua7l — 32 characters, 0–9 a–z without 1 b i o",
                    },
                    { label: "Length", value: "90 characters at most in all" },
                    { label: "Letter case", value: "All small or all capital — mixed is invalid" },
                    { label: "Checksum", value: "Always detects up to four wrong characters" },
                    { label: "Standard", value: "BIP 173 · BIP 350" },
                ],
                diagram:
                    "Bech32 of the sample, with the human-readable part “data”. Above, the result in its pieces; below, how the data part comes from the bytes — the bytes joined and cut every 5 bits, each value (0–31) written as a character of the Bech32 alphabet. The leftover bits are filled with 0 to make one more character, and there is no padding.",
                how: [
                    {
                        title: "Cut every 5 bits",
                        text: "Join the bytes and cut them every 5 bits from the start. The leftover bits are filled with 0. The bit order is the same as in Base32; only the alphabet differs.",
                    },
                    {
                        title: "Turn into characters",
                        text: "Write the values 0–31 as the character at that position in qpzry9x8gf2tvdw0s3jn54khce6mua7l. Value 0 is q.",
                    },
                    {
                        title: "Add the checksum",
                        text: "Compute a BCH code checksum over the human-readable part and the data, and append six characters. Bech32m XORs a final constant of 0x2bc830a3 instead of 1.",
                    },
                    {
                        title: "Put the front on",
                        text: "Put the human-readable part (bc or tb for Bitcoin) and the separator 1 in front. The human-readable part can contain 1 too, so reading takes the last 1 as the separator.",
                    },
                ],
                compare: {
                    columns: ["Checksum constant", "Used for"],
                    rows: {
                        bech32: ["1", "SegWit version 0 addresses (bc1q…)"],
                        bech32m: ["0x2bc830a3", "SegWit addresses of version 1 and up"],
                    },
                },
                uses: "Bitcoin's SegWit addresses. When it decodes a Bitcoin address whose human-readable part is bc, tb or bcrt, this tool shows the witness version separately.",
                pitfalls: [
                    "Bech32 and Bech32m differ only in the checksum. The same data changes only in its last six characters (the two results in the examples below), and reading one as the other fails the checksum.",
                    "The data of a Bitcoin address isn't the bytes as they are. Its first character is the witness version (0–16) and the program follows — this tool recognizes that form and shows the version separately.",
                    "Mixed letter case is invalid. Put into a QR code all in capitals, it uses the alphanumeric mode and gets smaller.",
                    "Beyond 90 characters in all, it can't be written. With the human-readable part data, the data can be up to 49 bytes.",
                ],
                notes: {
                    bech32: "BIP 173. “Human-readable part” starts as data — for a Bitcoin address, it is bc.",
                    bech32m: "BIP 350. Only the checksum constant differs; the rest is the same as Bech32.",
                },
            },
        },
        uu: {
            title: "uuencode · xxencode",
            text: {
                summary: [
                    "uuencode is an old way of sending files by email or through Usenet newsgroups. It turns bytes into characters that the systems along the way won't damage. Like Base64 it writes 3 bytes as four characters of 6 bits, but each character is the character code of the value plus 32, each line starts with its number of bytes, and the whole is enclosed in a begin line and an end line.",
                    "xxencode keeps the same structure and changes only the characters, to + - 0–9 A–Z a–z, so they stay the same through systems with different character sets, such as ASCII and EBCDIC (IBM mainframes). Both have mostly given way to the Base64 of MIME.",
                ],
                facts: [
                    { label: "Blocks", value: "3 bytes → 4 characters" },
                    {
                        label: "Lines",
                        value: "Up to 45 bytes (60 characters) a line, with a length character in front",
                    },
                    {
                        label: "Characters",
                        value: "uuencode: the character code of value + 32 (value 0 is `), xxencode: +-0–9A–Za–z",
                    },
                    { label: "Around it", value: "begin 644 name … ` … end" },
                    { label: "Standard", value: "POSIX for uuencode, none for xxencode" },
                ],
                diagram:
                    "The sample in uuencode. Above, the pieces of the result — the begin line, the length character giving the line's number of bytes (32 + bytes), the data, then the zero-byte line and the end line. Below, how the data comes about: 3 bytes cut into four groups of 6 bits, each written as the character whose code is the value plus 32. When the last block is short, zero bytes fill it and all four characters are written, and value 0 is written as ` instead of a space.",
                how: [
                    {
                        title: "begin line",
                        text: "Start with a line giving begin, the permissions (644) and the file name. Turn off “begin and end lines” to write the data lines only.",
                    },
                    {
                        title: "45 bytes a line",
                        text: "Cut the bytes into lines of 45, and start each line with the character for its number of bytes plus 32. 45 bytes is M (77), so in a long file every line starts with M.",
                    },
                    {
                        title: "3 bytes as four characters",
                        text: "Cut 3 bytes into four groups of 6 bits and write each value (0–63) as the character with the code value + 32. POSIX allows value 0 (a space) to be written as `, and this tool writes `.",
                    },
                    {
                        title: "End lines",
                        text: "After the last data line come a line of zero bytes (a single `) and the end line.",
                    },
                    {
                        title: "xxencode",
                        text: "The same structure, with the alphabet +-0123456789A–Za–z. The length character uses the same alphabet.",
                    },
                ],
                compare: {
                    columns: ["Characters for 0–63", "Length character of a 45-byte line"],
                    rows: {
                        uuencode: ['Character codes 32–95 (` ! " # … _), 0 as `', "M"],
                        xxencode: ["+ - 0–9 A–Z a–z", "h"],
                    },
                },
                uses: "Files posted to old email and Usenet. The Base64 of MIME has taken its place, but you can still meet it in old archives and Unix tools.",
                pitfalls: [
                    "The characters of uuencode include many symbols, which can be damaged passing through systems that convert character sets (ASCII ↔ EBCDIC). xxencode avoids this by using only letters, digits, + and -.",
                    "uuencode and Base64 cut the bits the same way but have different alphabets and can't read each other. A begin line means uuencode or xxencode.",
                    "POSIX also has a Base64 form that starts with begin-base64. The uuencode of this tool writes only the old form (begin … end).",
                ],
                notes: {
                    uuencode:
                        "The historical algorithm of POSIX. Value 0 is written as `. “File name” changes the name on the begin line.",
                    xxencode: "The structure of uuencode with the alphabet +-0–9A–Za–z. It has no standard.",
                },
            },
        },
        numbers: {
            title: "Hexadecimal · binary · octal · decimal",
            text: {
                summary: [
                    "The simplest way to write bytes as numbers. A byte is a number 0–255, so it takes two hexadecimal digits, eight binary digits, three octal digits, or one to three decimal digits. More a notation for showing bytes than an encoding, it lets you point at each byte in the result.",
                    "Hexadecimal (Base16 in RFC 4648) is the de facto standard for writing bytes. A hex dump is the form of xxd, showing the offset, the hexadecimal and the characters side by side, 16 bytes a line.",
                ],
                facts: [
                    { label: "Hexadecimal", value: "2 characters a byte (00–ff), 2×" },
                    { label: "Binary", value: "8 characters a byte (00000000–11111111)" },
                    { label: "Octal", value: "3 characters a byte (000–377)" },
                    { label: "Decimal", value: "1–3 characters a byte (0–255)" },
                    { label: "Hex dump", value: "16 bytes a line — offset · hexadecimal · characters" },
                ],
                diagram:
                    "For each character of the sample, its UTF-8 bytes written four ways. A Korean letter is 3 bytes; Latin letters and symbols are 1 byte. The two hexadecimal digits are the byte's first 4 bits and last 4 bits; binary writes the eight bits as they are, and octal three bits at a time (two for the first digit).",
                how: [
                    {
                        title: "Bytes as numbers",
                        text: "A byte is a number 0–255. Only the base it is written in changes.",
                    },
                    {
                        title: "Hexadecimal",
                        text: "The first 4 bits and the last 4 bits each become one character 0–9 a–f. So two hexadecimal digits show the bits at a glance — e is 1110 and c is 1100, so ec is 11101100.",
                    },
                    {
                        title: "Separator",
                        text: "“Separator” picks a space, a colon, 0x or \\x. Reading takes any separator.",
                    },
                    {
                        title: "Hex dump",
                        text: "Every 16 bytes make a line of the offset (eight hexadecimal digits), the hexadecimal in pairs of bytes, and the bytes shown as characters. Bytes that can't be shown as characters are written as a dot (.). It matches what xxd writes, character for character.",
                    },
                ],
                compare: {
                    columns: ["One byte", "“안” (EC 95 88 in UTF-8)"],
                    rows: {
                        hex: ["2 characters", "ec9588"],
                        hexdump: ["2 characters, with the offset and characters on each line", "ec95 88"],
                        binary: ["8 characters", "11101100 10010101 10001000"],
                        octal: ["3 characters", "354 225 210"],
                        decimal: ["1–3 characters", "236 149 136"],
                    },
                },
                uses: "Writing values made of bytes, such as hashes and keys (hexadecimal), looking into the start of a file (hex dump), seeing each bit (binary).",
                pitfalls: [
                    "Hexadecimal “48” is one byte (H), not the number 48. As a decimal byte, the same H is 72.",
                    "Letter case means nothing in hexadecimal — EC and ec are the same byte. “Letter case” only matters when writing.",
                    "Text turned into hexadecimal depends on the character set. “안” is ec 95 88 in UTF-8 and be c8 in EUC-KR.",
                    "Decimal bytes take 1–3 digits, so written with “Separator” set to “None” they can't be split again — text written that way can't be read.",
                ],
                notes: {
                    hex: "The Base16 of RFC 4648 §8. Pick “Letter case” and “Separator” (space, colon, 0x, \\x).",
                    hexdump: "The form of xxd. Also reads what hexdump -C, xxd -a and xxd -s write.",
                    binary: "Eight digits of 0 and 1 for each byte.",
                    octal: "Three octal digits for each byte (000–377).",
                    decimal: "A number 0–255 for each byte. “Separator” picks a space or a comma.",
                },
            },
        },
        codepoints: {
            title: "Code points",
            text: {
                summary: [
                    "Unicode gives every character in the world a number. That number is the code point, written as U+ and four or more hexadecimal digits — “안” is U+C548 and 😀 is U+1F600. A code point is the number of a character, not bytes, so the character set doesn't matter.",
                    "UTF-8 and UTF-16 are ways of storing that number as bytes. UTF-8 uses 1–4 bytes depending on the size of the number; UTF-16 uses one 2-byte unit (up to U+FFFF) or two of them, called a surrogate pair. The \\u escapes of JavaScript and Java write UTF-16 units, so 😀 becomes two: \\uD83D\\uDE00.",
                ],
                facts: [
                    { label: "Range", value: "U+0000 – U+10FFFF" },
                    { label: "U+ notation", value: "Capital hexadecimal, four digits or more" },
                    { label: "UTF-8", value: "1 byte up to U+007F, 2 up to U+07FF, 3 up to U+FFFF, 4 above" },
                    { label: "UTF-16", value: "2 bytes up to U+FFFF, a 4-byte surrogate pair above" },
                ],
                diagram:
                    "For each character of the sample, its code point, UTF-8 bytes, code point in decimal and JavaScript escape side by side. A Korean letter is 3 bytes in UTF-8 but one number as a code point. 😀, beyond U+FFFF, is 4 bytes in UTF-8 and two surrogates in JavaScript.",
                how: [
                    {
                        title: "Characters to numbers",
                        text: "Find each character's number in the Unicode table. “안” is number 50504, C548 in hexadecimal.",
                    },
                    {
                        title: "U+ notation",
                        text: "Write the number in hexadecimal, with leading zeros up to four digits — a comma is U+002C. “Letter case” can pick small letters.",
                    },
                    {
                        title: "Decimal notation",
                        text: "Write the same number in decimal. The &#50504; of HTML is this number.",
                    },
                    {
                        title: "Separator",
                        text: "Characters are separated by spaces. Decimal can pick “Separate with commas”.",
                    },
                ],
                compare: {
                    columns: ["“안”", "“😀”", "Used in"],
                    rows: {
                        codepoints: ["U+C548", "U+1F600", "Unicode charts, documents"],
                        "decimal-codepoints": ["50504", "128512", "Decimal references in HTML, programs"],
                    },
                },
                uses: "Finding out what a character is — spotting invisible characters (U+200B zero-width space, U+00A0 no-break space) or telling look-alike characters apart. Pointing at a character exactly in a document.",
                pitfalls: [
                    "A code point and UTF-8 bytes are different numbers. “안” is U+C548, but its UTF-8 bytes are EC 95 88 — mixing them up and writing \\xC5\\x48 gives a different character.",
                    "String length in JavaScript and Java counts UTF-16 units. 😀 is one character but has length 2.",
                    "What looks like one character can be several code points. “é” can be the single U+00E9, or e followed by the combining accent U+0301.",
                ],
                notes: {
                    codepoints: "Writes each character as U+XXXX. “Letter case” can pick small letters.",
                    "decimal-codepoints":
                        "The same numbers in decimal. Turn on “Separate with commas” to separate them with commas.",
                },
            },
        },
        url: {
            title: "URL encoding",
            text: {
                summary: [
                    "URL encoding (percent-encoding) writes characters that can't go into a URL as they are as % and two hexadecimal digits. The text is first turned into bytes, and each byte becomes one %XX, so “안” becomes its three UTF-8 bytes, %EC%95%88.",
                    "Which characters stay as they are depends on the use. Put into one part of a URL (a search term, a parameter value), even characters that mean something in a URL, such as & = ? /, have to change; when a whole URL is handled, those characters must stay so the URL keeps its structure. The values HTML forms send are yet another form, which writes a space as +.",
                ],
                facts: [
                    { label: "Form", value: "%XX — three characters a byte, hexadecimal in capitals" },
                    { label: "Always kept", value: "A–Z a–z 0–9 - . _ ~ (unreserved in RFC 3986)" },
                    { label: "Meaningful in URLs", value: ": / ? # [ ] @ ! $ & ' ( ) * + , ; =" },
                    { label: "Standard", value: "RFC 3986 (2005), the WHATWG URL Standard for forms" },
                ],
                diagram:
                    "What three URL encodings write for each character of the sample. All three change Korean letters and spaces, but only the encoding for whole URLs keeps = & / ?. Form encoding writes a space as + instead of %20.",
                how: [
                    {
                        title: "Turn into bytes",
                        text: "The text is turned into bytes by the character set (UTF-8 by default). For the URLs of older sites that use EUC-KR, change the character set to get the same result.",
                    },
                    {
                        title: "Pick what stays",
                        text: "Each encoding has a set of characters it keeps (table below). Every other byte changes.",
                    },
                    {
                        title: "Write %XX",
                        text: "Each byte to change becomes % and two capital hexadecimal digits. A space is %20, and % itself is %25.",
                    },
                    {
                        title: "When reading",
                        text: "%XX is turned back into bytes, and the character set makes text of them. A % not followed by two hexadecimal digits is reported as a failure at that spot — browsers leave such a % as it is.",
                    },
                ],
                compare: {
                    columns: ["Kept as is", "Space", "& = ? /"],
                    rows: {
                        url: ["A–Z a–z 0–9 - _ . ! ~ * ' ( )", "%20", "Changed"],
                        "url-reserved": ["Those, plus ; , / ? : @ & = + $ #", "%20", "Kept"],
                        "url-all": ["None", "%20", "Changed"],
                        form: ["A–Z a–z 0–9 * - . _", "+", "Changed"],
                        query: [
                            "Same as form — one name and value on each line",
                            "+",
                            "Only the = between name and value kept",
                        ],
                        rfc8187: ["A–Z a–z 0–9 ! # $ & + - . ^ _ ` | ~", "%20", "Only & kept"],
                        rfc2231: ["Same as RFC 8187", "%20", "Only & kept"],
                    },
                },
                uses: "Search terms and parameter values in URLs (URL encoding), whole URLs (the whole-URL form), the bodies HTML forms send (form encoding), and Korean or other non-ASCII names of downloaded files (filename*=UTF-8''… in HTTP headers, MIME parameters in email).",
                pitfalls: [
                    "Turning a whole URL into “URL encoding” changes :// and / too and breaks the URL. The other way around, turning a parameter value into “whole URL” leaves the & = inside the value and cuts it short — the sample's a=1&b=… is such a case.",
                    "+ means a space only in forms. To send a character that really was + to a place that reads forms, write it as %2B.",
                    "Encoding twice turns % into %25 (%20 → %2520). %25 in a result means an already encoded value was encoded again.",
                    "A different character set gives a different result. “한글” (Korean for “Hangul”) is %ED%95%9C%EA%B8%80 in UTF-8 and %C7%D1%B1%DB in EUC-KR.",
                ],
                notes: {
                    url: "Same as JavaScript's encodeURIComponent. For one part of a URL — a search term, a parameter value, one segment of a path.",
                    "url-reserved":
                        "Same as encodeURI. Keeps the structure of the URL (: / ? # & =) and changes only characters such as Korean letters and spaces.",
                    "url-all": "Every byte as %XX, letters and digits included.",
                    form: "The form of HTML forms (application/x-www-form-urlencoded). Writes a space as +.",
                    query: "Writes each line, a name and a value joined by =, in form encoding and joins the lines with &. Decoding splits a query string or a URL into names and values, one per line.",
                    rfc8187:
                        "The form that states the character set in HTTP header parameters (filename* in Content-Disposition and others), UTF-8''…. A “Language tag” can be added.",
                    rfc2231: "The parameter form of email (MIME) headers. Written with *= after the “Parameter name”.",
                },
            },
        },
        markup: {
            title: "HTML · XML entities",
            text: {
                summary: [
                    "In HTML and XML, < starts a tag and & starts an entity. So to show such characters as themselves, they have to be written by name or by number, as &lt; or &amp;. These are character references (entities); they work on characters, so the character set doesn't matter.",
                    "HTML has 2231 named references such as &copy;, while XML has only five: &lt; &gt; &amp; &quot; &apos;. Characters without a name are written by number in both — &#50504; (decimal) or &#xC548; (hexadecimal).",
                ],
                facts: [
                    { label: "Must change", value: "The five characters < > & \" '" },
                    { label: "Named references", value: "2231 in HTML (106 old names without ; included), 5 in XML" },
                    { label: "Numeric references", value: "&#…; (decimal) · &#x…; (hexadecimal)" },
                    { label: "Standard", value: "WHATWG HTML · XML 1.0" },
                ],
                diagram:
                    "The sample written with “Characters to escape” set to “Also non-ASCII” (by default only the five special characters change). Both write the special characters with the same names and the Korean letters as hexadecimal numbers. © has a name in HTML (&copy;) and is written by it; XML has none and writes a number.",
                how: [
                    {
                        title: "Pick what to change",
                        text: "By default only the five < > & \" ' change. “Also non-ASCII” changes characters outside ASCII too, such as Korean letters and symbols, and “Every character” (HTML) changes even Latin letters.",
                    },
                    {
                        title: "Pick the form",
                        text: "HTML writes a name (&amp;) when there is one, and a hexadecimal number otherwise. “Form” can make it use only decimal or only hexadecimal. XML writes hexadecimal numbers by default.",
                    },
                    {
                        title: "When reading",
                        text: "HTML is read the way a browser reads body text — the 2231 names, old names missing their ;, and the exceptions for numbers (0 is U+FFFD, 0x80–0x9F are the characters of Windows-1252). XML reads only the five names and the numbers of characters XML allows, and reports the rest as failures.",
                    },
                ],
                compare: {
                    columns: ["Named references", "Numeric references", "©"],
                    rows: {
                        html: ["2231 (&copy; &nbsp; …)", "&#169; · &#xA9;", "&copy;"],
                        xml: ["Five: &lt; &gt; &amp; &quot; &apos;", "&#169; · &#xA9;", "&#xA9;"],
                    },
                },
                uses: "Showing text people entered in HTML (so it isn't read as tags), putting text into XML and RSS, writing special symbols in documents.",
                pitfalls: [
                    "Turning characters into entities alone doesn't make every place safe. Attribute values must be quoted, and some places need other rules, such as inside <script> or a javascript: in href.",
                    "Changing twice changes the & once more (&amp;lt;), and &lt; shows on the screen as it is.",
                    "In body text HTML also reads old names missing their ; — &copy=1 is read as ©=1. Always writing a & in text as &amp; is safe.",
                    "XML doesn't know the names of HTML (&nbsp; &copy;). Text moved from HTML fails right there when read as XML.",
                ],
                notes: {
                    html: "Knows the 2231 names of WHATWG HTML. Pick “Characters to escape” and “Form” (name, decimal, hexadecimal).",
                    xml: "The five names of XML 1.0. Pick “Characters to escape” and “Form” (hexadecimal, decimal).",
                },
            },
        },
        punycode: {
            title: "Punycode · internationalized domain names",
            text: {
                summary: [
                    "Domain names could originally use only letters, digits and hyphens. Domains in Korean and other scripts work because each part between the dots (a label) is turned into an ASCII string with Punycode and given the prefix xn-- — “한국어.kr” is really xn--3e0bk47br7k.kr.",
                    "Punycode (RFC 3492) first copies the ASCII characters of a text as they are, then writes where each other character goes and what it is as digits in base 36 (a–z 0–9) after a hyphen. Internationalized domain names (IDNA) are the rule that puts xn-- before that result.",
                ],
                facts: [
                    { label: "Characters of the result", value: "a–z 0–9 - (base 36: a–z are 0–25, 0–9 are 26–35)" },
                    { label: "Delimiter", value: "The last - after the ASCII characters" },
                    { label: "Domain prefix", value: "xn--" },
                    { label: "Label length", value: "63 bytes at most, xn-- included" },
                    { label: "Standard", value: "RFC 3492 (2003) · RFC 5890 · 5891 (2010)" },
                ],
                diagram:
                    "How the sample becomes Punycode and a domain name. The ASCII characters stay as they are, in order, followed by a hyphen. For the other characters, which code point goes where is computed as differences and written as variable-length numbers in base 36. A domain name gets xn-- in front.",
                how: [
                    {
                        title: "Copy the ASCII characters",
                        text: "Write the ASCII characters of the text as they are, in order, and add - after them if there are any.",
                    },
                    {
                        title: "Positions and values of the rest",
                        text: "Taking the non-ASCII characters one by one from the smallest code point, combine “at which position of the text so far it goes” and “how much the code point grew” into one number (a delta).",
                    },
                    {
                        title: "Variable-length base 36",
                        text: "Write that number as a variable-length number in base 36. Each digit has a threshold, and a digit below it ends the number, so numbers follow one another without delimiters. The threshold adapts to the numbers before it (bias).",
                    },
                    {
                        title: "Add xn-- (IDNA)",
                        text: "A domain name is converted label by label. Labels with only ASCII stay as they are; the others are made lowercase and NFC, turned into Punycode, and given xn--.",
                    },
                ],
                compare: {
                    columns: ["“한국어.kr”", "“Bücher.de”"],
                    rows: {
                        punycode: [".kr-lt8l948gbwt", "Bcher.de-65a"],
                        idna: ["xn--3e0bk47br7k.kr", "xn--bcher-kva.de"],
                    },
                },
                uses: "Handling non-ASCII domains, such as Korean or Japanese ones, in DNS, certificates and email addresses. A Korean domain typed into the address bar of a browser is really turned into the xn-- form to connect.",
                pitfalls: [
                    "A Punycode result alone isn't a domain. Turning 한국어.kr whole with “Punycode” treats the dot as part of one text and gives a wrong value (table above) — for domains, use “Internationalized domain name”.",
                    "Punycode keeps letter case (Bücher → Bcher-kva). Domains ignore case, so IDNA makes them lowercase before converting.",
                    "There are fake domains made of look-alike characters (Cyrillic а instead of Latin a). Seen in the xn-- form, they show as different domains.",
                    "The IDNA of this tool does only NFC and lowercase. It doesn't do the rest of the UTS #46 mapping (full-width characters, filtering out disallowed characters), so rare names can differ from browsers.",
                ],
                notes: {
                    punycode: "RFC 3492. Converts the whole text as one and adds no xn--.",
                    idna: "Makes each label of a domain name NFC and lowercase, turns it into Punycode and adds xn--. Reading turns back only the xn-- labels.",
                },
            },
        },
        escapes: {
            title: "String escapes",
            text: {
                summary: [
                    "Strings in code are enclosed in quotes. So quotes inside a string, the backslash that starts escapes, and characters such as line breaks can't be written as they are; they are written as escapes that start with a backslash, such as \\\" \\\\ \\n. Languages differ a little in what must change and in how they write characters such as Korean letters.",
                    "JavaScript and Java write characters as UTF-16 units, \\uXXXX; Python writes code points as \\uXXXX and \\UXXXXXXXX; C and Python bytes write UTF-8 bytes as \\xHH. Shell, SQL and CSV enclose in quotes instead of using backslashes.",
                ],
                facts: [
                    {
                        label: "Must change",
                        value: "The quotes of the language, the backslash, and control characters such as line breaks",
                    },
                    { label: "JSON", value: '" \\ and U+0000–U+001F always (RFC 8259 §7)' },
                    {
                        label: "Korean “안”",
                        value: "\\uC548 (JavaScript · Java) · \\uc548 (Python) · \\xec\\x95\\x88 (C) · \\c548 (CSS)",
                    },
                    { label: "Beyond U+FFFF “😀”", value: "\\uD83D\\uDE00 (surrogate pair) · \\U0001f600 (Python)" },
                ],
                diagram:
                    "How three languages write the characters of the sample that change. Quotes, tab, backslash and line break get the same short escapes in all three, but JSON leaves Korean letters as they are, JavaScript writes UTF-16 units, and C writes UTF-8 bytes.",
                how: [
                    {
                        title: "What must change",
                        text: "Change the characters that end a string or start an escape in that language (quotes, backslash) and control characters such as line breaks and tabs.",
                    },
                    {
                        title: "Short escapes",
                        text: "Common control characters are written short, such as \\n (line break), \\t (tab) and \\r.",
                    },
                    {
                        title: "Characters outside ASCII",
                        text: "JSON leaves them as they are by default (“Escape non-ASCII characters” changes that). JavaScript and Java write \\uXXXX, Python \\uXXXX and \\UXXXXXXXX, CSS \\ and hexadecimal followed by one space, and C and Python bytes \\xHH for each UTF-8 byte.",
                    },
                    {
                        title: "Languages that enclose in quotes",
                        text: "Shell encloses in single quotes and writes a ' inside as '\"'\"'; SQL writes a ' inside '…' as ''; CSV encloses in \"…\" when needed and writes a \" inside as \"\".",
                    },
                ],
                compare: {
                    columns: ["“안”", "Line break", "“'”", "“😀”"],
                    rows: {
                        json: ["안", "\\n", "'", "😀"],
                        javascript: ["\\uC548", "\\n", "\\'", "\\uD83D\\uDE00"],
                        python: ["\\uc548", "\\n", "'", "\\U0001f600"],
                        "python-bytes": ["b'\\xec\\x95\\x88'", "b'\\n'", 'b"\'"', "b'\\xf0\\x9f\\x98\\x80'"],
                        java: ["\\uC548", "\\n", "\\'", "\\uD83D\\uDE00"],
                        properties: ["\\uC548", "As is", "'", "\\uD83D\\uDE00"],
                        c: ["\\xec\\x95\\x88", "\\n", "'", "\\xf0\\x9f\\x98\\x80"],
                        css: ["\\c548 + space", "\\a + space", "'", "\\1f600 + space"],
                        "percent-u": ["%uC548", "%0A", "%27", "%uD83D%uDE00"],
                        regex: ["안", "As is", "'", "😀"],
                        shell: ["'안'", "As is inside '…'", "''\"'\"''", "'😀'"],
                        sql: ["'안'", "As is inside '…'", "''''", "'😀'"],
                        csv: ["안", 'Enclosed in "…"', "'", "😀"],
                    },
                },
                uses: "Writing JSON by hand, pasting text into code, reading text such as \\uC548 in logs, putting values into shell commands or SQL.",
                pitfalls: [
                    "The rules differ from language to language, so the escapes of another language fail or are read differently. Python's \\U0001f600 doesn't exist in JavaScript, and JavaScript's \\' is an invalid escape in JSON.",
                    "Java turns \\u escapes into characters before reading the code. So the character literal '\\u000a' becomes a real line break and fails to compile (JLS §3.3) — write a line break as \\n.",
                    'The \\x of C reads as many hexadecimal digits as follow. Writing B right after \\xA makes the single byte \\xAB, so split the string, as in "\\xA" "B".',
                    "Inside JSON strings, Korean letters need no escaping. \\uC548 and 안 are the same character.",
                    "Escaping values for shell or SQL is the last resort. Where you can, use parameter binding in SQL and an argument array in shell.",
                ],
                notes: {
                    json: 'RFC 8259. “Escape non-ASCII characters” writes Korean letters as \\uXXXX too, and “Enclose in quotes” adds " at both ends.',
                    javascript:
                        "ECMAScript strings. “Short escapes” writes \\xHH, and “Escapes with braces” the \\u{1F600} form.",
                    python: "Python strings (unicode_escape). Beyond U+FFFF, \\U and eight digits.",
                    "python-bytes": "Writes UTF-8 bytes as b'…', like repr(bytes).",
                    java: "Java and C# strings. Only the four-digit \\uXXXX, so beyond U+FFFF it writes two surrogates.",
                    properties:
                        "Java .properties files (native2ascii). Changes only characters outside ASCII to \\uXXXX and leaves the rest as they are.",
                    c: "C and C++ strings. Writes UTF-8 bytes as \\xHH (as octal \\ooo with “Form”).",
                    css: "The \\ and hexadecimal of CSS (one to six digits). Adds one space so it doesn't run into the next character.",
                    "percent-u":
                        "Same as the escape() of old JavaScript. An old feature left only in an annex of the standard (Annex B).",
                    regex: "Puts \\ before the characters that mean something in regular expressions, so they match only themselves.",
                    shell: "Encloses in POSIX shell single quotes. A ' inside is written as '\"'\"'.",
                    sql: "The '…' of SQL. A ' inside is written as ''. Turn off “Enclose in quotes” to write only the inside.",
                    csv: 'RFC 4180. With a comma, a quote or a line break, it encloses in "…" and writes " as "".',
                },
            },
        },
        mail: {
            title: "Email encodings",
            text: {
                summary: [
                    "Email was first built to carry only 7-bit ASCII text. So to send a body or a subject in Korean or other non-ASCII text, it has to be wrapped in ASCII, and MIME defined how — the body in Base64 or Quoted-Printable, headers such as the subject as encoded-words of the form =?UTF-8?B?…?=.",
                    "Quoted-Printable suits text that is mostly English. It keeps ASCII characters as they are and writes only the other bytes as =XX, so people can still read it. UTF-7 is an old way of writing Unicode characters in ASCII, and IMAP writes mailbox names with a variant of it.",
                ],
                facts: [
                    {
                        label: "Quoted-Printable",
                        value: "=XX — three characters a byte, lines of 76 characters at most, a = at the end of a line continues it",
                    },
                    { label: "Encoded-word", value: "=?…?B?…?= or =?…?Q?…?= — 75 characters at most each" },
                    { label: "UTF-7", value: "Starts with +, writes UTF-16 in Base64, ends with -" },
                    { label: "IMAP UTF-7", value: "Starts with &, uses , instead of the / of Base64 — & itself is &-" },
                    { label: "Standard", value: "RFC 2045 · 2047 (1996) · RFC 2152 (1997) · RFC 3501 (2003)" },
                ],
                diagram:
                    "How Quoted-Printable and UTF-7 each write the characters of the sample that change, one at a time. QP writes =XX for each UTF-8 byte and changes = itself to =3D. UTF-7 turns characters into UTF-16, writes them in Base64 and encloses them in + and -. Converting a whole text encloses consecutive characters at once, so the results in the examples below are shorter.",
                how: [
                    {
                        title: "Quoted-Printable",
                        text: "ASCII characters from ! to ~ stay as they are, except =; other bytes become = and two capital hexadecimal digits. A space or a tab at the end of a line becomes =20 or =09.",
                    },
                    {
                        title: "Break lines",
                        text: "A line longer than 76 characters ends with = and continues on the next line (a soft line break). Reading removes the = and that line break. The text's own line breaks stay line breaks; turn on “Binary” to write them as bytes too, such as =0D=0A.",
                    },
                    {
                        title: "Encoded-words (email subjects)",
                        text: "The text is written as =?UTF-8?B?Base64?= or =?UTF-8?Q?…?=. A word longer than 75 characters is split into several words without splitting characters. Q is like QP but writes a space as _.",
                    },
                    {
                        title: "UTF-7",
                        text: 'Letters, digits and some symbols stay as they are; other characters are turned into UTF-16, written in Base64 and enclosed in + and -. + itself is +-. Turn off “Leave optional characters as they are” to enclose optional characters such as ! " # too.',
                    },
                    {
                        title: "IMAP UTF-7",
                        text: "Encloses in & instead of + and uses , instead of the / of Base64. & itself is &-.",
                    },
                ],
                compare: {
                    columns: ["“안녕하세요”", "Used in"],
                    rows: {
                        "quoted-printable": ["=EC=95=88=EB=85=95=ED=95=98=EC=84=B8=EC=9A=94", "Email bodies"],
                        "mime-header": ["=?UTF-8?B?7JWI64WV7ZWY7IS47JqU?=", "Email headers — subject, sender's name"],
                        utf7: ["+xUixVdVYwTjGlA-", "Old email"],
                        "imap-utf7": ["&xUixVdVYwTjGlA-", "IMAP mailbox names"],
                    },
                },
                uses: "Email bodies (Quoted-Printable, Base64), subjects and sender names (encoded-words), attachment names (“MIME parameter” in the URL encoding family), and mailbox names in Korean or other non-ASCII text on IMAP servers (IMAP modified UTF-7).",
                pitfalls: [
                    "In Quoted-Printable, = always starts an escape. A = in the text must be written as =3D, and a = at the end of a line marks that the line continues — it isn't a character.",
                    "Text mostly in Korean grows to three characters a byte in Quoted-Printable, longer than Base64 (“안녕하세요” in the table below).",
                    "Encoded-words are used only in headers. =?UTF-8?B?…?= in a body is just characters.",
                    "UTF-7 writes the same text differently depending on whether optional characters stay as they are. When comparing, match “Leave optional characters as they are”.",
                    "IMAP UTF-7 and UTF-7 have similar names but can't read each other (& and +, , and /).",
                ],
                notes: {
                    "quoted-printable":
                        "RFC 2045 §6.7. Turn on “Binary” to write line breaks as bytes too, such as =0D=0A.",
                    "mime-header": "RFC 2047. “Encoding” picks B (Base64) or Q (a form like Quoted-Printable).",
                    utf7: "RFC 2152. Turn off “Leave optional characters as they are” to enclose optional characters in Base64 too.",
                    "imap-utf7": "The mailbox name form of RFC 3501 §5.1.3.",
                },
            },
        },
        compression: {
            title: "Compression",
            text: {
                summary: [
                    "Compression finds repetition in bytes and shrinks them into fewer bytes. The result is bytes, not text, so this tool shows it in hexadecimal, and to send it as text it takes one more encoding such as Base64 — in the Encode tab, a compressed result can be kept as a step and encoded further.",
                    "gzip, zlib (deflate) and raw deflate are all the same compressed data, DEFLATE (RFC 1951), and differ only in the header and trailer around it. Brotli (RFC 7932) is a separate format with a fixed dictionary built in.",
                ],
                facts: [
                    { label: "gzip", value: "10-byte header + DEFLATE + CRC-32 and original size, 8 bytes (RFC 1952)" },
                    { label: "zlib (deflate)", value: "2-byte header + DEFLATE + Adler-32, 4 bytes (RFC 1950)" },
                    { label: "raw deflate", value: "DEFLATE data only (RFC 1951)" },
                    { label: "Brotli", value: "RFC 7932 (2016) — Content-Encoding: br in HTTP, WOFF 2.0 fonts" },
                    { label: "Browser", value: "Brotli only where the browser can do it" },
                ],
                diagram:
                    "The sizes of the sample compressed once, and repeated 50 times. Short text even grows because of the header and trailer (gzip always adds 18 bytes), while text with a lot of repetition shrinks a lot. Formats this browser can't do are empty.",
                how: [
                    {
                        title: "Find repetition",
                        text: "When a run of bytes seen before comes again, it is written as “copy so many bytes from so many bytes back”.",
                    },
                    {
                        title: "Short codes for what is common",
                        text: "Common bytes and copy instructions get short bit strings, rare ones long bit strings (Huffman coding).",
                    },
                    {
                        title: "Header and trailer",
                        text: "gzip puts 10 bytes starting with 1f 8b in front, and CRC-32 and the original size, 8 bytes, behind. zlib adds 2 bytes in front and Adler-32, 4 bytes, behind; raw deflate adds nothing. The sample's sizes of 34, 22 and 16 bytes are exactly this difference.",
                    },
                    {
                        title: "Turning back",
                        text: "If the compressed bytes are damaged or cut short, or other bytes follow them, it reports a failure.",
                    },
                ],
                compare: {
                    columns: ["In front", "Behind", "Used in"],
                    rows: {
                        gzip: ["10 bytes (1f 8b …)", "CRC-32 and original size, 8 bytes", ".gz files, gzip in HTTP"],
                        deflate: ["2 bytes", "Adler-32, 4 bytes", "deflate in HTTP, deflate in CompressionStream"],
                        "deflate-raw": ["None", "None", "Inside ZIP files, SAML requests"],
                        brotli: ["None", "None", "br in HTTP, WOFF 2.0 fonts"],
                    },
                },
                uses: "Documents web servers send (Content-Encoding in HTTP), .gz and .zip files, and values such as SAML that are compressed, then go through Base64 and URL encoding to ride in a URL.",
                pitfalls: [
                    "Short data grows when compressed — as in the first line of the drawing above.",
                    "The name “deflate” means two things. The deflate of HTTP and CompressionStream is the form with a zlib header, and raw deflate has no header. They can't read each other.",
                    "Compressed bytes aren't text. Copied as text, the bytes get damaged, so they go through an encoding such as Base64.",
                    "Brotli differs from browser to browser. Where this browser can't do it, the tool says “This browser can't do it”.",
                ],
                notes: {
                    gzip: "RFC 1952. The result starts with 1f 8b.",
                    deflate: "The zlib form of RFC 1950 — the same as deflate in CompressionStream.",
                    "deflate-raw": "Only the DEFLATE data of RFC 1951 — no header, no trailer.",
                    brotli: "RFC 7932. Works only where the browser can do it.",
                },
            },
        },
    },
};
