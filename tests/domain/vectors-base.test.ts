// The Base encodings against the test values of their specifications: RFC 4648, RFC 2045 and RFC 7468, RFC 9285,
// Bitcoin Core's Base58 tests, the XRP Ledger's addresses, Adobe's Ascii85 (ISO 32000-1), ZeroMQ's Z85 (RFC 32),
// BIP-173 and BIP-350, z-base-32, POSIX uuencode. Each writes exactly what the specification writes, reads it back,
// and refuses what the specification calls invalid.

import { describe, expect, it } from "vitest";
import { sha256 } from "../../src/domain/codecs/sha256";
import { ascii, decodeAll, decodeBytes, encode, failure, fromHex } from "../support/codecs";

const ALL_BYTES = Uint8Array.from({ length: 256 }, (_, index) => index);

describe("RFC 4648 §10", () => {
    const VECTORS: [string, string, string, string, string][] = [
        // input, BASE64, BASE32, BASE32-HEX, BASE16
        ["", "", "", "", ""],
        ["f", "Zg==", "MY======", "CO======", "66"],
        ["fo", "Zm8=", "MZXQ====", "CPNG====", "666F"],
        ["foo", "Zm9v", "MZXW6===", "CPNMU===", "666F6F"],
        ["foob", "Zm9vYg==", "MZXW6YQ=", "CPNMUOG=", "666F6F62"],
        ["fooba", "Zm9vYmE=", "MZXW6YTB", "CPNMUOJ1", "666F6F6261"],
        ["foobar", "Zm9vYmFy", "MZXW6YTBOI======", "CPNMUOJ1E8======", "666F6F626172"],
    ];

    it("writes the test vectors", () => {
        for (const [input, b64, b32, b32hex, b16] of VECTORS) {
            const data = ascii(input);
            expect(encode("base64", data)).toBe(b64);
            expect(encode("base64url", data, { padding: true })).toBe(b64);
            expect(encode("base32", data)).toBe(b32);
            expect(encode("base32hex", data)).toBe(b32hex);
            expect(encode("hex", data, { case: "upper" })).toBe(b16);
        }
    });

    it("reads them back", () => {
        for (const [input, b64, b32, b32hex, b16] of VECTORS) {
            const data = ascii(input);
            expect(decodeBytes("base64", b64)).toEqual(data);
            expect(decodeBytes("base64url", b64)).toEqual(data);
            expect(decodeBytes("base32", b32)).toEqual(data);
            expect(decodeBytes("base32hex", b32hex)).toEqual(data);
            expect(decodeBytes("hex", b16)).toEqual(data);
            // Base16 is case-insensitive (§8); Base32's letters are read in either case.
            expect(decodeBytes("hex", b16.toLowerCase())).toEqual(data);
            expect(decodeBytes("base32", b32.toLowerCase())).toEqual(data);
        }
    });

    it("leaves the padding out when asked, and reads it either way", () => {
        for (const [input, b64, b32, b32hex] of VECTORS) {
            const data = ascii(input);
            expect(encode("base64", data, { padding: false })).toBe(b64.replace(/=+$/, ""));
            expect(encode("base64url", data)).toBe(b64.replace(/=+$/, ""));
            expect(encode("base32", data, { padding: false })).toBe(b32.replace(/=+$/, ""));
            expect(encode("base32hex", data, { padding: false })).toBe(b32hex.replace(/=+$/, ""));
            expect(decodeBytes("base64", b64.replace(/=+$/, ""))).toEqual(data);
            expect(decodeBytes("base32", b32.replace(/=+$/, ""))).toEqual(data);
        }
    });

    it("writes the worked examples of §9, and §5's two letters in Base64URL", () => {
        expect(encode("base64", fromHex("14fb9c03d97e"))).toBe("FPucA9l+");
        expect(encode("base64", fromHex("14fb9c03d9"))).toBe("FPucA9k=");
        expect(encode("base64", fromHex("14fb9c03"))).toBe("FPucAw==");
        expect(encode("base64url", fromHex("14fb9c03d97e"))).toBe("FPucA9l-");
        expect(encode("base64", fromHex("fbff"))).toBe("+/8=");
        expect(encode("base64url", fromHex("fbff"))).toBe("-_8");
        expect(decodeBytes("base64url", "-_8")).toEqual(fromHex("fbff"));
    });

    it("refuses characters outside the alphabet (§3.3), where they are", () => {
        expect(decodeBytes("base64", "Zm9v!mFy")).toMatchObject(failure("char", { at: 4, char: "!" }));
        expect(decodeBytes("base64", "Zm9v-mFy")).toMatchObject(failure("char", { at: 4 }));
        expect(decodeBytes("base64url", "Zm9v+mFy")).toMatchObject(failure("char", { at: 4 }));
        expect(decodeBytes("base32", "MZXW1YQ=")).toMatchObject(failure("char", { at: 4, char: "1" }));
        expect(decodeBytes("base32hex", "CPNMWOG=")).toMatchObject(failure("char", { at: 4, char: "W" }));
    });

    it("refuses padding that is not at the end or not to a whole group", () => {
        expect(decodeBytes("base64", "Zg=")).toMatchObject(failure("padding", { at: 2 }));
        expect(decodeBytes("base64", "Zg===")).toMatchObject(failure("padding", { at: 2 }));
        expect(decodeBytes("base64", "Zg==Zg==")).toMatchObject(failure("padding", { at: 2 }));
        expect(decodeBytes("base64", "Zm9v====")).toMatchObject(failure("padding", { at: 4 }));
        expect(decodeBytes("base32", "MY=====")).toMatchObject(failure("padding", { at: 2 }));
        // One letter of Base64 (6 bits) or three of Base32 (15 bits) end no whole byte.
        expect(decodeBytes("base64", "Z")).toMatchObject(failure("length"));
        expect(decodeBytes("base64", "Zm9vY")).toMatchObject(failure("length"));
        expect(decodeBytes("base32", "MZX")).toMatchObject(failure("length"));
    });

    it("reads bits past the last byte that are not zero, which §3.5 lets a decoder accept", () => {
        expect(decodeBytes("base64", "Zh==")).toEqual(ascii("f"));
        expect(decodeBytes("base32", "MZ======")).toEqual(ascii("f"));
    });
});

describe("RFC 2045 §6.8 and RFC 7468", () => {
    it("cuts MIME's lines at 76 letters and PEM's at 64", () => {
        const mime = encode("base64", ALL_BYTES, { wrap: "mime" }) as string;
        const pem = encode("base64", ALL_BYTES, { wrap: "pem" }) as string;
        expect(mime.split("\n").map((line) => line.length)).toEqual([76, 76, 76, 76, 40]);
        expect(pem.split("\n").map((line) => line.length)).toEqual([64, 64, 64, 64, 64, 24]);
        expect(mime.replace(/\n/g, "")).toBe(encode("base64", ALL_BYTES));
        expect(decodeBytes("base64", mime)).toEqual(ALL_BYTES);
        expect(decodeBytes("base64", pem.replace(/\n/g, "\r\n"))).toEqual(ALL_BYTES);
    });

    it("reads Figure 15, its BEGIN and END lines left out", () => {
        const figure = [
            "-----BEGIN PUBLIC KEY-----",
            "MHYwEAYHKoZIzj0CAQYFK4EEACIDYgAEn1LlwLN/KBYQRVH6HfIMTzfEqJOVztLe",
            "kLchp2hi78cCaMY81FBlYs8J9l7krc+M4aBeCGYFjba+hiXttJWPL7ydlE+5UG4U",
            "Nkn3Eos8EiZByi9DVsyfy9eejh+8AXgp",
            "-----END PUBLIC KEY-----",
        ].join("\n");
        const read = decodeBytes("base64", figure) as Uint8Array;
        expect(read.length).toBe(120);
        // A SubjectPublicKeyInfo: a DER SEQUENCE of 118 bytes.
        expect([...read.subarray(0, 2)]).toEqual([0x30, 0x76]);
        expect(encode("base64", read, { wrap: "pem" })).toBe(figure.split("\n").slice(1, -1).join("\n"));
    });

    it("reads Figure 7, whose explanatory text before BEGIN a parser must not stumble on", () => {
        const body = [
            "MIIBmTCCAUegAwIBAgIBKjAJBgUrDgMCHQUAMBMxETAPBgNVBAMTCEF0bGFudGlz",
            "MB4XDTEyMDcwOTAzMTAzOFoXDTEzMDcwOTAzMTAzN1owEzERMA8GA1UEAxMIQXRs",
            "YW50aXMwXDANBgkqhkiG9w0BAQEFAANLADBIAkEAu+BXo+miabDIHHx+yquqzqNh",
            "Ryn/XtkJIIHVcYtHvIX+S1x5ErgMoHehycpoxbErZmVR4GCq1S2diNmRFZCRtQID",
            "AQABo4GJMIGGMAwGA1UdEwEB/wQCMAAwIAYDVR0EAQH/BBYwFDAOMAwGCisGAQQB",
            "gjcCARUDAgeAMB0GA1UdJQQWMBQGCCsGAQUFBwMCBggrBgEFBQcDAzA1BgNVHQEE",
            "LjAsgBA0jOnSSuIHYmnVryHAdywMoRUwEzERMA8GA1UEAxMIQXRsYW50aXOCASow",
            "CQYFKw4DAh0FAANBAKi6HRBaNEL5R0n56nvfclQNaXiDT174uf+lojzA4lhVInc0",
            "ILwpnZ1izL4MlI9eCSHhVQBHEp2uQdXJB+d5Byg=",
        ];
        const figure = [
            "Subject: CN=Atlantis",
            "Issuer: CN=Atlantis",
            "Validity: from 7/9/2012 3:10:38 AM UTC to 7/9/2013 3:10:37 AM UTC",
            "-----BEGIN CERTIFICATE-----",
            ...body,
            "-----END CERTIFICATE-----",
        ].join("\n");
        expect(decodeBytes("base64", figure)).toEqual(decodeBytes("base64", body.join("")));
        // A character that is not Base64 is still found where it is in the whole text.
        const broken = figure.replace("MIIBmTCC", "MIIB!TCC");
        expect(decodeBytes("base64", broken)).toMatchObject(failure("char", { at: broken.indexOf("!") }));
    });
});

describe("RFC 9285 (Base45)", () => {
    it("writes the encoding examples of §4.3", () => {
        expect(encode("base45", ascii("AB"))).toBe("BB8");
        expect(encode("base45", ascii("Hello!!"))).toBe("%69 VD92EX0");
        expect(encode("base45", ascii("base-45"))).toBe("UJCLQE7W581");
    });

    it("reads the decoding example of §4.4, and the encoding examples back", () => {
        expect(decodeBytes("base45", "QED8WEX0")).toEqual(ascii("ietf!"));
        expect(decodeBytes("base45", "BB8")).toEqual(ascii("AB"));
        expect(decodeBytes("base45", "%69 VD92EX0")).toEqual(ascii("Hello!!"));
        expect(decodeBytes("base45", "UJCLQE7W581")).toEqual(ascii("base-45"));
    });

    it("refuses what §6 says to reject", () => {
        // "FGW" is 65535, the largest; "GGW" is 65536.
        expect(decodeBytes("base45", "FGW")).toEqual(fromHex("ffff"));
        expect(decodeBytes("base45", "GGW")).toMatchObject(failure("overflow", { at: 0 }));
        expect(decodeBytes("base45", "BB8GGW")).toMatchObject(failure("overflow", { at: 3 }));
        expect(decodeBytes("base45", "BB8a")).toMatchObject(failure("length"));
        expect(decodeBytes("base45", "BB8b0")).toMatchObject(failure("char", { at: 3, char: "b" }));
        // A last pair above 255 is not a byte (": " … "6" is 44 + 6·45 = 314).
        expect(decodeBytes("base45", ":6")).toMatchObject(failure("overflow", { at: 0 }));
    });
});

describe("Base58 — Bitcoin Core's tests", () => {
    // src/test/data/base58_encode_decode.json, all of it (the run of every byte is written below as bytes).
    const VECTORS: [string, string][] = [
        ["", ""],
        ["61", "2g"],
        ["626262", "a3gV"],
        ["636363", "aPEr"],
        ["73696d706c792061206c6f6e6720737472696e67", "2cFupjhnEsSn59qHXstmK2ffpLv2"],
        ["00eb15231dfceb60925886b67d065299925915aeb172c06647", "1NS17iag9jJgTHD1VXjvLCEnZuQ3rJDE9L"],
        ["516b6fcd0f", "ABnLTmg"],
        ["bf4f89001e670274dd", "3SEo3LWLoPntC"],
        ["572e4794", "3EFU7m"],
        ["ecac89cad93923c02321", "EJDM8drfXA6uyA"],
        ["10c8511e", "Rt5zm"],
        ["00000000000000000000", "1111111111"],
        ["00".repeat(40), "1".repeat(40)],
        ["00".repeat(39) + "01", "1".repeat(39) + "2"],
        ["00".repeat(86) + "ec39d04c37e71e5d591881f6", "1".repeat(86) + "5TYzLYH1udmLdzCLM"],
        [
            "000111d38e5fc9071ffcd20b4a763cc9ae4f252bb4e48fd66a835e252ada93ff480d6dd43dc62a641155a5",
            "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz",
        ],
        ["271F359E", "zzzzy"],
        ["271F359F", "zzzzz"],
        ["271F35A0", "211111"],
        ["271F35A1", "211112"],
    ];
    const EVERY_BYTE =
        "1cWB5HCBdLjAuqGGReWE3R3CguuwSjw6RHn39s2yuDRTS5NsBgNiFpWgAnEx6VQi8csexkgYw3mdYrMHr8x9i7aEwP8kZ7vccXWqKDvGv3u1Gx" +
        "FKPuAkn8JCPPGDMf3vMMnbzm6Nh9zh1gcNsMvH3ZNLmP5fSG6DGbbi2tuwMWPthr4boWwCxf7ewSgNQeacyozhKDDQQ1qL5fQFUW52QKUZDZ5f" +
        "w3KXNQJMcNTcaB723LchjeKun7MuGW5qyCBZYzA1KjofN1gYBV3NqyhQJ3Ns746GNuf9N2pQPmHz4xpnSrrfCvy6TVVz5d4PdrjeshsWQwpZsZG" +
        "zvbdAdN8MKV5QsBDY";

    it("writes and reads every test of base58_encode_decode.json", () => {
        for (const [hex, written] of VECTORS) {
            expect(encode("base58", fromHex(hex))).toBe(written);
            expect(decodeBytes("base58", written)).toEqual(fromHex(hex));
        }
        expect(encode("base58", ALL_BYTES)).toBe(EVERY_BYTE);
        expect(decodeBytes("base58", EVERY_BYTE)).toEqual(ALL_BYTES);
    });

    it("decides as base58_tests.cpp does", () => {
        expect(decodeBytes("base58", "invalid")).toMatchObject(failure("char", { at: 4, char: "l" }));
        expect(decodeBytes("base58", "invalid\0")).toMatchObject(failure("char"));
        expect(decodeBytes("base58", "\0invalid")).toMatchObject(failure("char", { at: 0 }));
        expect(decodeBytes("base58", "good")).toMatchObject({ length: 3 });
        expect(decodeBytes("base58", "bad0IOl")).toMatchObject(failure("char", { at: 3, char: "0" }));
        expect(decodeBytes("base58", "goodbad0IOl")).toMatchObject(failure("char", { at: 7 }));
        expect(decodeBytes("base58", "good\0bad0IOl")).toMatchObject(failure("char", { at: 4 }));
        // Whitespace around is left out; inside, it ends the value and nothing else may follow.
        expect(decodeBytes("base58", " \t\n\v\f\r skip \r\f\v\n\t ")).toEqual(fromHex("971a55"));
        expect(decodeBytes("base58", " \t\n\v\f\r skip \r\f\v\n\t a")).toMatchObject(failure("char", { at: 11 }));
    });

    it("checks Base58Check's checksum as base58_tests.cpp does", () => {
        // The checksum is the first four bytes of SHA-256 taken twice: "hello world" and bc62d4b8.
        expect(decodeBytes("base58check", "3vQB7B6MrGQZaxCuFg4oh")).toEqual(ascii("hello world"));
        expect(encode("base58check", ascii("hello world"))).toBe("3vQB7B6MrGQZaxCuFg4oh");
        expect(decodeBytes("base58", "3vQB7B6MrGQZaxCuFg4oh")).toEqual(fromHex("68656c6c6f20776f726c64bc62d4b8"));
        expect(decodeBytes("base58check", "3vQB7B6MrGQZaxCuFg4oi")).toMatchObject(failure("checksum"));
        expect(decodeBytes("base58check", "3vQB7B6MrGQZaxCuFg4oh0IOl")).toMatchObject(failure("char", { at: 21 }));
        expect(decodeBytes("base58check", "3vQB7B6MrGQZaxCuFg4oh\x000IOl")).toMatchObject(failure("char", { at: 21 }));
        // Fewer than four bytes cannot hold a checksum.
        expect(decodeBytes("base58check", "2g")).toMatchObject(failure("length"));
    });

    it("writes the examples of draft-msporny-base58-03 §5", () => {
        expect(encode("base58", ascii("Hello World!"))).toBe("2NEpo7TZRRrLZSi2U");
        expect(encode("base58", ascii("The quick brown fox jumps over the lazy dog."))).toBe(
            "USm3fpXnKG5EUBx2ndxBDMPVciP5hGey2Jh4NDv6gmeo1LkMeiKrLJUUBk6Z",
        );
        expect(encode("base58", fromHex("0000287fb4cd"))).toBe("11233QC4");
    });
});

describe("Base58 — the XRP Ledger's and Flickr's alphabets", () => {
    const doubleSha = (bytes: Uint8Array) => sha256(sha256(bytes)).subarray(0, 4);

    it("writes the XRP Ledger's special addresses: the values 0 and 1 with type prefix 0 and their checksums", () => {
        for (const [value, address] of [
            [0, "rrrrrrrrrrrrrrrrrrrrrhoLvTp"],
            [1, "rrrrrrrrrrrrrrrrrrrrBZbvji"],
        ] as const) {
            const payload = new Uint8Array(21);
            payload[20] = value;
            const whole = Uint8Array.from([...payload, ...doubleSha(payload)]);
            expect(encode("base58", whole, { alphabet: "ripple" })).toBe(address);
            expect(decodeBytes("base58", address, { alphabet: "ripple" })).toEqual(whole);
        }
    });

    it("writes Flickr's the way it writes Bitcoin's, each digit in its own alphabet", () => {
        const bitcoin = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
        const flickr = "123456789abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ";
        for (const hex of ["00eb15231dfceb60925886b67d065299925915aeb172c06647", "271F35A1", "626262"]) {
            const inBitcoin = encode("base58", fromHex(hex)) as string;
            const inFlickr = [...inBitcoin].map((digit) => flickr[bitcoin.indexOf(digit)]).join("");
            expect(encode("base58", fromHex(hex), { alphabet: "flickr" })).toBe(inFlickr);
            expect(decodeBytes("base58", inFlickr, { alphabet: "flickr" })).toEqual(fromHex(hex));
        }
    });

    it("writes any alphabet given the way it writes Base58's", () => {
        const bitcoin = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
        expect(encode("base-custom", ALL_BYTES, { alphabet: bitcoin })).toBe(encode("base58", ALL_BYTES));
        expect(encode("base-custom", ALL_BYTES, { alphabet: "a" })).toMatchObject(failure("option"));
        expect(encode("base-custom", ALL_BYTES, { alphabet: "abca" })).toMatchObject(failure("option"));
    });
});

describe("Ascii85 (ISO 32000-1 §7.4.3)", () => {
    const HOBBES =
        "Man is distinguished, not only by his reason, but by this singular passion from other animals, which is a " +
        "lust of the mind, that by a perseverance of delight in the continued and indefatigable generation of " +
        "knowledge, exceeds the short vehemence of any carnal pleasure.";
    const HOBBES_85 = [
        "9jqo^BlbD-BleB1DJ+*+F(f,q/0JhKF<GL>Cj@.4Gp$d7F!,L7@<6@)/0JDEF<G%<+EV:2F!,O<",
        'DJ+*.@<*K0@<6L(Df-\\0Ec5e;DffZ(EZee.Bl.9pF"AGXBPCsi+DGm>@3BB/F*&OCAfu2/AKYi(',
        "DIb:@FD,*)+C]U=@3BN#EcYf8ATD3s@q?d$AftVqCh[NqF<G:8+EV:.+Cf>-FD5W8ARlolDIal(",
        "DId<j@<?3r@:F%a+D58'ATD4$Bl@l3De:,-DJs`8ARoFb/0JMK@qB4^F!,R<AKZ&-DfTqBG%G>u",
        "D.RTpAKYo'+CT/5+Cei#DII?(E,9)oF*2M7/c",
    ];

    it("writes Wikipedia's Hobbes example", () => {
        expect(encode("ascii85", ascii(HOBBES), { delimiters: false })).toBe(HOBBES_85.join(""));
        expect(encode("ascii85", ascii(HOBBES))).toBe(`<~${HOBBES_85.join("")}~>`);
    });

    it("reads it back, with its line breaks and with or without <~ ~>", () => {
        expect(decodeBytes("ascii85", HOBBES_85.join("\n"))).toEqual(ascii(HOBBES));
        expect(decodeBytes("ascii85", `<~${HOBBES_85.join("\r\n")}~>`)).toEqual(ascii(HOBBES));
    });

    it("writes the last, partial group as n + 1 letters, and z only for a whole group of zeros", () => {
        expect(encode("ascii85", ascii("."), { delimiters: false })).toBe("/c");
        expect(encode("ascii85", fromHex("00000000"), { delimiters: false })).toBe("z");
        expect(encode("ascii85", fromHex("00"), { delimiters: false })).toBe("!!");
        expect(encode("ascii85", ascii("a"), { delimiters: false })).toBe("@/");
        expect(encode("ascii85", ascii("abcd"), { delimiters: false })).toBe("@:E_W");
        expect(decodeBytes("ascii85", "/c")).toEqual(ascii("."));
        expect(decodeBytes("ascii85", "z!!")).toEqual(fromHex("0000000000"));
    });

    it("refuses what ISO 32000-1 says never occurs", () => {
        // A group above 2^32 − 1: "s8W-!" is the largest.
        expect(decodeBytes("ascii85", "s8W-!")).toEqual(fromHex("ffffffff"));
        expect(decodeBytes("ascii85", 's8W-"')).toMatchObject(failure("overflow", { at: 0 }));
        // z in the middle of a group, and a last group of one letter.
        expect(decodeBytes("ascii85", "@:zE_W")).toMatchObject(failure("char", { at: 2, char: "z" }));
        expect(decodeBytes("ascii85", "@:E_W@")).toMatchObject(failure("length"));
        // A character outside ! to u.
        expect(decodeBytes("ascii85", "@:E_v")).toMatchObject(failure("char", { at: 4, char: "v" }));
    });
});

describe("Z85 (ZeroMQ RFC 32)", () => {
    it("writes and reads the specification's frame and the reference code's tests", () => {
        expect(encode("z85", fromHex("864FD26FB559F75B"))).toBe("HelloWorld");
        expect(decodeBytes("z85", "HelloWorld")).toEqual(fromHex("864FD26FB559F75B"));
        const frame = fromHex("8E0BDD697628B91D8F245587EE95C5B04D48963F79259877B49CD9063AEAD3B7");
        expect(encode("z85", frame)).toBe("JTKVSB%%)wK0E.X)V>+}o?pNmC{O&4W4b!Ni{Lh6");
        expect(decodeBytes("z85", "JTKVSB%%)wK0E.X)V>+}o?pNmC{O&4W4b!Ni{Lh6")).toEqual(frame);
        expect(encode("z85", new Uint8Array(0))).toBe("");
    });

    it("takes only whole frames: four bytes to write, five letters to read", () => {
        expect(encode("z85", fromHex("864FD2"))).toMatchObject(failure("multiple", { size: 4 }));
        expect(decodeBytes("z85", "HelloWorl")).toMatchObject(failure("length", { size: 5 }));
    });

    it("refuses what the reference decoder lets through: a letter outside the alphabet, a group past 32 bits", () => {
        expect(decodeBytes("z85", "%nSc0")).toEqual(fromHex("ffffffff"));
        expect(decodeBytes("z85", "%nSc1")).toMatchObject(failure("overflow", { at: 0 }));
        expect(decodeBytes("z85", 'Hello"orld')).toMatchObject(failure("char", { at: 5 }));
    });
});

describe("Base85 with RFC 1924's alphabet, as Python's b85encode and git write it", () => {
    it("writes what CPython 3.15 writes", () => {
        expect(encode("base85", ascii("a"))).toBe("VE");
        expect(encode("base85", ascii("abc"))).toBe("VPaz");
        expect(encode("base85", ascii("abcd"))).toBe("VPa!s");
        expect(encode("base85", fromHex("00"))).toBe("00");
        expect(decodeBytes("base85", "VE")).toEqual(ascii("a"));
    });

    it("refuses a last group of one letter and a group past 32 bits, as git's decode_85 does", () => {
        expect(decodeBytes("base85", "VPa!sV")).toMatchObject(failure("length"));
        expect(decodeBytes("base85", "|NsC0")).toEqual(fromHex("ffffffff"));
        expect(decodeBytes("base85", "|NsC1")).toMatchObject(failure("overflow", { at: 0 }));
        expect(decodeBytes("base85", 'VPa"s')).toMatchObject(failure("char", { at: 3 }));
    });
});

describe("Bech32 (BIP-173) and Bech32m (BIP-350)", () => {
    const VALID_BECH32 = [
        "A12UEL5L",
        "a12uel5l",
        "an83characterlonghumanreadablepartthatcontainsthenumber1andtheexcludedcharactersbio1tt5tgs",
        "abcdef1qpzry9x8gf2tvdw0s3jn54khce6mua7lmqqqxw",
        "11qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqc8247j",
        "split1checkupstagehandshakeupstreamerranterredcaperred2y9e3w",
        "?1ezyfcl",
    ];
    const VALID_BECH32M = [
        "A1LQFN3A",
        "a1lqfn3a",
        "an83characterlonghumanreadablepartthatcontainsthetheexcludedcharactersbioandnumber11sg7hg6",
        "abcdef1l7aum6echk45nj3s0wdvt2fg8x9yrzpqzd3ryx",
        "11llllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllludsr8",
        "split1checkupstagehandshakeupstreamerranterredcaperredlc445v",
        "?1v759aa",
    ];
    /** What a valid string reads as: its bytes, or — when its 5-bit groups end in more than four bits — padding. */
    const readsOrPadding = (id: "bech32" | "bech32m", text: string) => {
        const read = decodeAll(id, text);
        return "bytes" in read || read.reason === "padding";
    };

    it("takes the valid strings of each, and refuses those of the other (their checksums differ)", () => {
        for (const text of VALID_BECH32) {
            expect(readsOrPadding("bech32", text), text).toBe(true);
            expect(decodeAll("bech32m", text), text).toMatchObject(failure("checksum"));
        }
        for (const text of VALID_BECH32M) {
            expect(readsOrPadding("bech32m", text), text).toBe(true);
            expect(decodeAll("bech32", text), text).toMatchObject(failure("checksum"));
        }
    });

    it("reads the data of the valid strings as bytes", () => {
        expect(decodeAll("bech32", "A12UEL5L")).toEqual({ bytes: new Uint8Array(0), hrp: "a" });
        // The 32 letters of the charset in order are the 5-bit values 0 to 31: 160 bits, 20 bytes.
        expect(decodeAll("bech32", "abcdef1qpzry9x8gf2tvdw0s3jn54khce6mua7lmqqqxw")).toEqual({
            bytes: fromHex("00443214c74254b635cf84653a56d7c675be77df"),
            hrp: "abcdef",
        });
        expect(decodeAll("bech32m", "abcdef1l7aum6echk45nj3s0wdvt2fg8x9yrzpqzd3ryx")).toEqual({
            bytes: fromHex("ffbbcdeb38bdab49ca307b9ac5a928398a418820"),
            hrp: "abcdef",
        });
    });

    it("writes what it reads: lower case, the checksum of each", () => {
        for (const [id, text] of [
            ["bech32", "abcdef1qpzry9x8gf2tvdw0s3jn54khce6mua7lmqqqxw"],
            ["bech32m", "abcdef1l7aum6echk45nj3s0wdvt2fg8x9yrzpqzd3ryx"],
            ["bech32", "a12uel5l"],
            ["bech32m", "a1lqfn3a"],
        ] as const) {
            const read = decodeAll(id, text);
            if (!("bytes" in read)) throw new Error(text);
            expect(encode(id, read.bytes, { hrp: read.hrp ?? "" })).toBe(text);
        }
        expect(encode("bech32", new Uint8Array(0), { hrp: "A" })).toBe("a12uel5l");
    });

    it("refuses the invalid strings of BIP-173", () => {
        const cases: [string, string][] = [
            ["\x201nwldj5", "format"],
            ["\x7f1axkwrx", "format"],
            ["\x801eym55h", "format"],
            ["an84characterslonghumanreadablepartthatcontainsthenumber1andtheexcludedcharactersbio1569pvx", "too-long"],
            ["pzry9x0s0muk", "format"],
            ["1pzry9x0s0muk", "format"],
            ["x1b4n0q5v", "char"],
            ["li1dgmt3", "format"],
            ["de1lg7wt\xff", "char"],
            ["A1G7SGD8", "checksum"],
            ["10a06t8", "format"],
            ["1qzzfhee", "format"],
        ];
        for (const [text, reason] of cases)
            expect(decodeAll("bech32", text), JSON.stringify(text)).toMatchObject({ reason });
    });

    it("refuses the invalid strings of BIP-350", () => {
        const cases: [string, string][] = [
            ["\x201xj0phk", "format"],
            ["\x7f1g6xzxy", "format"],
            ["\x801vctc34", "format"],
            ["an84characterslonghumanreadablepartthatcontainsthetheexcludedcharactersbioandnumber11d6pts4", "too-long"],
            ["qyrz8wqd2c9m", "format"],
            ["1qyrz8wqd2c9m", "format"],
            ["y1b0jsk6g", "char"],
            ["lt1igcx5c0", "char"],
            ["in1muywd", "format"],
            ["mm1crxm3i", "char"],
            ["au1s5cgom", "char"],
            ["M1VUXWEZ", "checksum"],
            ["16plkw9", "format"],
            ["1p2gdwpf", "format"],
        ];
        for (const [text, reason] of cases)
            expect(decodeAll("bech32m", text), JSON.stringify(text)).toMatchObject({ reason });
    });

    it("reads BIP-173's version 0 addresses as their witness version and program", () => {
        expect(decodeAll("bech32", "BC1QW508D6QEJXTDG4Y5R3ZARVARY0C5XW7KV8F3T4")).toEqual({
            bytes: fromHex("751e76e8199196d454941c45d1b3a323f1433bd6"),
            hrp: "bc",
            witness: 0,
        });
        expect(decodeAll("bech32", "tb1qrp33g0q5c5txsp9arysrx4k6zdkfs4nce4xj0gdcccefvpysxf3q0sl5k7")).toEqual({
            bytes: fromHex("1863143c14c5166804bd19203356da136c985678cd4d27a1b8c6329604903262"),
            hrp: "tb",
            witness: 0,
        });
        expect(decodeAll("bech32", "tb1qqqqqp399et2xygdj5xreqhjjvcmzhxw4aywxecjdzew6hylgvsesrxh6hy")).toEqual({
            bytes: fromHex("000000c4a5cad46221b2a187905e5266362b99d5e91c6ce24d165dab93e86433"),
            hrp: "tb",
            witness: 0,
        });
        // BIP-173's examples, written with the same key.
        expect(decodeAll("bech32", "bc1qw508d6qejxtdg4y5r3zarvary0c5xw7kv8f3t4")).toMatchObject({ witness: 0 });
        expect(decodeAll("bech32", "tb1qw508d6qejxtdg4y5r3zarvary0c5xw7kxpjzsx")).toMatchObject({ witness: 0 });
        expect(decodeAll("bech32", "bc1qrp33g0q5c5txsp9arysrx4k6zdkfs4nce4xj0gdcccefvpysxf3qccfmv3")).toMatchObject({
            witness: 0,
        });
    });

    it("reads BIP-350's addresses of versions 1 to 16, and refuses them as Bech32 (BIP-173's own are superseded)", () => {
        const cases: [string, number, string][] = [
            [
                "bc1pw508d6qejxtdg4y5r3zarvary0c5xw7kw508d6qejxtdg4y5r3zarvary0c5xw7kt5nd6y",
                1,
                "751e76e8199196d454941c45d1b3a323f1433bd6751e76e8199196d454941c45d1b3a323f1433bd6",
            ],
            ["BC1SW50QGDZ25J", 16, "751e"],
            ["bc1zw508d6qejxtdg4y5r3zarvaryvaxxpcs", 2, "751e76e8199196d454941c45d1b3a323"],
            [
                "tb1pqqqqp399et2xygdj5xreqhjjvcmzhxw4aywxecjdzew6hylgvsesf3hn0c",
                1,
                "000000c4a5cad46221b2a187905e5266362b99d5e91c6ce24d165dab93e86433",
            ],
            [
                "bc1p0xlxvlhemja6c4dqv22uapctqupfhlxm9h8z3k2e72q4k9hcz7vqzk5jj0",
                1,
                "79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798",
            ],
        ];
        for (const [address, witness, program] of cases) {
            expect(decodeAll("bech32m", address), address).toMatchObject({ bytes: fromHex(program), witness });
            expect(decodeAll("bech32", address), address).toMatchObject(failure("checksum"));
        }
        // BIP-173 wrote these with Bech32's checksum; under BIP-350 they are Bech32 strings, not addresses.
        for (const old of [
            "bc1pw508d6qejxtdg4y5r3zarvary0c5xw7kw508d6qejxtdg4y5r3zarvary0c5xw7k7grplx",
            "BC1SW50QA3JX3S",
            "bc1zw508d6qejxtdg4y5r3zarvaryvg6kdaj",
        ])
            expect(decodeAll("bech32m", old), old).toMatchObject(failure("checksum"));
    });

    it("refuses BIP-350's invalid addresses where a string's checksum or letters are wrong", () => {
        const cases: [string, "bech32" | "bech32m", string][] = [
            ["bc1qw508d6qejxtdg4y5r3zarvary0c5xw7kv8f3t5", "bech32", "checksum"],
            ["bc1p0xlxvlhemja6c4dqv22uapctqupfhlxm9h8z3k2e72q4k9hcz7vqh2y7hd", "bech32m", "checksum"],
            ["tb1z0xlxvlhemja6c4dqv22uapctqupfhlxm9h8z3k2e72q4k9hcz7vqglt7rf", "bech32m", "checksum"],
            ["BC1S0XLXVLHEMJA6C4DQV22UAPCTQUPFHLXM9H8Z3K2E72Q4K9HCZ7VQ54WELL", "bech32m", "checksum"],
            ["bc1qw508d6qejxtdg4y5r3zarvary0c5xw7kemeawh", "bech32", "checksum"],
            ["tb1q0xlxvlhemja6c4dqv22uapctqupfhlxm9h8z3k2e72q4k9hcz7vq24jc47", "bech32", "checksum"],
            ["bc1p38j9r5y49hruaue7wxjce0updqjuyyx0kh56v8s25huc6995vvpql3jow4", "bech32m", "char"],
            ["tb1qrp33g0q5c5txsp9arysrx4k6zdkfs4nce4xj0gdcccefvpysxf3q0sL5k7", "bech32", "case"],
            ["tb1p0xlxvlhemja6c4dqv22uapctqupfhlxm9h8z3k2e72q4k9hcz7vq47Zagq", "bech32m", "case"],
            // Non-zero padding in the 8-to-5 conversion.
            ["tb1qrp33g0q5c5txsp9arysrx4k6zdkfs4nce4xj0gdcccefvpysxf3pjxtptv", "bech32", "padding"],
            ["tb1p0xlxvlhemja6c4dqv22uapctqupfhlxm9h8z3k2e72q4k9hcz7vpggkg4j", "bech32m", "padding"],
        ];
        for (const [text, id, reason] of cases) expect(decodeAll(id, text), text).toMatchObject({ reason });
    });

    it("reads as a plain Bech32 string what the BIPs refuse only as an address", () => {
        // An empty data section is a valid Bech32 string, as A12UEL5L is; it has no witness version.
        expect(decodeAll("bech32", "bc1gmk9yu")).toEqual({ bytes: new Uint8Array(0), hrp: "bc" });
        // Witness version 17 is none: the data is read as bytes, without a version.
        expect(
            decodeAll("bech32m", "BC130XLXVLHEMJA6C4DQV22UAPCTQUPFHLXM9H8Z3K2E72Q4K9HCZ7VQ7ZWS8R"),
        ).not.toHaveProperty("witness");
        // A program length BIP141 refuses for version 0 is still read; checking it is the wallet's work.
        expect(decodeAll("bech32", "BC1QR508D6QEJXTDG4Y5R3ZARVARYV98GJ9P")).toMatchObject({ witness: 0 });
    });

    it("refuses a human-readable part BIP-173 does not allow when writing", () => {
        expect(encode("bech32", ascii("a"), { hrp: "" })).toMatchObject(failure("option"));
        expect(encode("bech32", ascii("a"), { hrp: "a b" })).toMatchObject(failure("option"));
        expect(encode("bech32", new Uint8Array(60), { hrp: "a" })).toMatchObject(failure("too-long", { size: 90 }));
    });

    it("writes up to 90 characters, and refuses a longer one before working on it", () => {
        // "a" + "1" + 82 digits for 51 bytes + 6 of checksum = 90; 52 bytes need 84 digits.
        expect(encode("bech32m", new Uint8Array(51), { hrp: "a" })).toHaveLength(90);
        expect(encode("bech32m", new Uint8Array(52), { hrp: "a" })).toMatchObject(failure("too-long", { size: 90 }));
        const start = performance.now();
        expect(encode("bech32", new Uint8Array(10_000_000), { hrp: "bc" })).toMatchObject(failure("too-long"));
        expect(performance.now() - start).toBeLessThan(50);
    });
});

describe("Crockford's Base32", () => {
    it("writes upper case, and reads either case, O as 0, I and L as 1, and hyphens left out", () => {
        expect(encode("base32-crockford", ascii("foobar"))).toBe("CSQPYRK1E8");
        expect(decodeBytes("base32-crockford", "csqpyrk1e8")).toEqual(ascii("foobar"));
        expect(decodeBytes("base32-crockford", "CSQP-YRKI-E8")).toEqual(ascii("foobar"));
        expect(decodeBytes("base32-crockford", "CSQPYRKlE8")).toEqual(ascii("foobar"));
        expect(decodeBytes("base32-crockford", "00")).toEqual(decodeBytes("base32-crockford", "Oo"));
        // U is not one of its letters (it is kept for the check symbol, which is not read here).
        expect(decodeBytes("base32-crockford", "CSQPYRKUE8")).toMatchObject(failure("char", { at: 7, char: "U" }));
    });
});

describe("z-base-32", () => {
    it("writes the byte-aligned examples of the specification and of tv42/zbase32's tests", () => {
        const cases: [string, string][] = [
            ["f0bfc7", "6n9hq"],
            ["d47a04", "4t7ye"],
            ["ff", "9h"],
            ["b5", "sw"],
            ["345a", "gtpy"],
            ["ffffffffff", "99999999"],
            ["ffffffffffff", "999999999h"],
            ["c073624aaf3978514ef8443bb2a859c75fc3cc6af26d5aaa", "ab3sr1ix8fhfnuzaeo75fkn3a7xh8udk6jsiiko"],
            ["101110", "nyety"],
        ];
        for (const [hex, written] of cases) {
            expect(encode("zbase32", fromHex(hex))).toBe(written);
            expect(decodeBytes("zbase32", written)).toEqual(fromHex(hex));
        }
    });

    it("refuses upper case, which is not its alphabet", () => {
        expect(decodeBytes("zbase32", "6N9HQ")).toMatchObject(failure("char", { at: 1 }));
    });
});

describe("uuencode (POSIX) and xxencode", () => {
    it("writes Wikipedia's two uuencode examples, with POSIX's begin and end lines", () => {
        expect(encode("uuencode", ascii("Cat"), { name: "cat.txt" })).toBe("begin 644 cat.txt\n#0V%T\n`\nend");
        expect(encode("uuencode", ascii("http://www.wikipedia.org\r\n"), { name: "wikipedia-url.txt" })).toBe(
            "begin 644 wikipedia-url.txt\n::'1T<#HO+W=W=RYW:6MI<&5D:6$N;W)G#0H`\n`\nend",
        );
    });

    it("reads them back, and a zero written as a space as POSIX allows", () => {
        expect(decodeBytes("uuencode", "begin 644 cat.txt\n#0V%T\n`\nend")).toEqual(ascii("Cat"));
        expect(decodeBytes("uuencode", "begin 644 cat.txt\r\n#0V%T\r\n \r\nend\r\n")).toEqual(ascii("Cat"));
        const url = ascii("http://www.wikipedia.org\r\n");
        expect(
            decodeBytes("uuencode", "begin 644 wikipedia-url.txt\n::'1T<#HO+W=W=RYW:6MI<&5D:6$N;W)G#0H \n \nend"),
        ).toEqual(url);
        // Mail may cut the spaces at the end of a line.
        expect(decodeBytes("uuencode", "begin 644 x\n::'1T<#HO+W=W=RYW:6MI<&5D:6$N;W)G#0H\n`\nend")).toEqual(url);
    });

    it("writes 45 bytes to a line, its length letter M", () => {
        const lines = (encode("uuencode", ALL_BYTES, { header: false }) as string).split("\n");
        // 256 bytes: five lines of 45, and one of 31 (length letter "?", 32 + 31).
        expect(lines.map((line) => line[0])).toEqual(["M", "M", "M", "M", "M", "?"]);
        expect(lines.map((line) => line.length)).toEqual([61, 61, 61, 61, 61, 45]);
        expect(decodeBytes("uuencode", lines.join("\n"))).toEqual(ALL_BYTES);
    });

    it("writes Wikipedia's xxencode example, with the + line before end its text describes", () => {
        expect(encode("xxencode", ascii("http://www.wikipedia.org\r\n"), { name: "wikipedia-url.txt" })).toBe(
            "begin 644 wikipedia-url.txt\nOO5FoQ1cj9rRrRmtrOKhdQ4JYOK2iPr7b1Ec+\n+\nend",
        );
        // The example itself leaves that line out.
        expect(
            decodeBytes("xxencode", "begin 644 wikipedia-url.txt\nOO5FoQ1cj9rRrRmtrOKhdQ4JYOK2iPr7b1Ec+\nend"),
        ).toEqual(ascii("http://www.wikipedia.org\r\n"));
    });

    it("refuses a letter outside the alphabet", () => {
        expect(decodeBytes("xxencode", "begin 644 x\nOO5Fo!1cj9rRrRmtrOKhdQ4JYOK2iPr7b1Ec+\n+\nend")).toMatchObject(
            failure("format"),
        );
        expect(decodeBytes("uuencode", "   ")).toMatchObject(failure("empty"));
    });
});
