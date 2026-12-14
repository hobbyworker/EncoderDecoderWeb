"""Writes python.json: what Python's standard library writes for the same inputs the converter is given, so that the
tests (tests/domain/python.test.ts, tests/data/compressor.test.ts) hold each encoding against a second implementation.

Run from anywhere, with no arguments:  python3 -I tests/fixtures/make-python.py

Where the standard library has no encoder, the one here is written from the encoding's own definition: Base58,
Base58Check, Base36 and Base62 as one big number (the base-x library's rule for zero bytes in front), Base45 from
RFC 9285 §4, Bech32 from BIP-173's and BIP-350's reference code, basE91 from its reference C code.

Each case names an encoding, its options, and which way to check: "both" (encoding the input writes the text, and
decoding the text gives the input back), "encode" or "decode" alone where Python's convention differs from the
converter's — the reason is in the case's note.
"""

import base64
import binascii
import csv
import email.header
import email.quoprimime
import email.utils
import gzip
import hashlib
import html
import html.entities
import io
import json
import pathlib
import shlex
import sys
import urllib.parse
import xml.etree.ElementTree
import xml.sax.saxutils
import zlib

OUT = pathlib.Path(__file__).resolve().parent / "python.json"


def noise(length, seed):
    """Bytes from the same simple generator as the tests' own (tests/support/ports.ts)."""
    out = bytearray()
    state = seed
    for _ in range(length):
        state = (state * 1103515245 + 12345) & 0xFFFFFFFF
        out.append(state >> 24)
    return bytes(out)


BYTES = [
    b"",
    b"\x00",
    b"\x00\x00\x01",
    b"\xff",
    b"f",
    b"fo",
    b"foo",
    b"foob",
    b"fooba",
    b"foobar",
    bytes(range(256)),
    "Hello, World!\n".encode(),
    "한국어 텍스트 😀".encode(),
    b"\x00\x00" + noise(10, 2),
    b"\x00\x00\x00\x00abcd\x00\x00\x00\x00",
    b"line one\nline two \nthird\tline\t\n=end",
    b"x" * 150 + b"= \t y" + b"." * 3,
] + [noise(length, length) for length in (5, 13, 20, 31, 32, 33, 45, 46, 57, 64, 77, 100, 128, 200)]

TEXTS = [
    "",
    "hello",
    "Hello, World!",
    "café",
    "한국어",
    "日本語テキスト",
    "😀 emoji 🎉",
    "Ünïcödé",
    "a+b=c",
    "~\\ quote' \"double\"",
    "tab\tnewline\nreturn\r",
    "\x00\x01\x7f\x80\x9f\xa0\xff",
    "  ﻿",
    "mixed 한글 and ASCII + more",
    "ß ς ﬁ Ⅳ",
    "세계의모든사람들이한국어를이해한다면얼마나좋을까" * 3,
]

# Names that IDNA2003 (Python's idna codec) and UTS #46 write alike.
DOMAINS = [
    "bücher.de",
    "münchen.de",
    "한국어.kr",
    "例え.テスト",
    "пример.испытание",
    "παράδειγμα.δοκιμή",
    "مثال.إختبار",
    "plain.example.com",
]

B58 = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz"
B58_FLICKR = "123456789abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ"
B58_RIPPLE = "rpshnaf39wBUDNEGHJKLM4PQRST7VWXYZ2bcdeCg65jkm8oFqi1tuvAxyz"
B36 = "0123456789abcdefghijklmnopqrstuvwxyz"
B62 = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
B45 = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:"
B91 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!#$%&()*+,./:;<=>?@[]^_`{|}~"'
RFC4648_B32 = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567"


def radix(data, alphabet):
    """`data` as one number in `alphabet`, each zero byte in front written as the first letter."""
    zeros = len(data) - len(data.lstrip(b"\x00"))
    number = int.from_bytes(data, "big")
    digits = ""
    while number > 0:
        number, digit = divmod(number, len(alphabet))
        digits = alphabet[digit] + digits
    return alphabet[0] * zeros + digits


def base58check(data):
    return radix(data + hashlib.sha256(hashlib.sha256(data).digest()).digest()[:4], B58)


def base45(data):
    """RFC 9285 §4: two bytes as three letters, least significant first; a last byte alone as two."""
    out = ""
    for at in range(0, len(data), 2):
        pair = data[at : at + 2]
        if len(pair) == 2:
            n = pair[0] * 256 + pair[1]
            out += B45[n % 45] + B45[n // 45 % 45] + B45[n // 2025]
        else:
            out += B45[pair[0] % 45] + B45[pair[0] // 45]
    return out


def base32_alphabet(data, alphabet):
    """RFC 4648's Base32 bits in another alphabet, without padding (Crockford's, z-base-32)."""
    written = base64.b32encode(data).decode().rstrip("=")
    return written.translate(str.maketrans(RFC4648_B32, alphabet))


def base91(data):
    """basE91's reference encoder (basE91_encode and basE91_encode_end), line for line."""
    out = ""
    queue = 0
    nbits = 0
    for byte in data:
        queue |= byte << nbits
        nbits += 8
        if nbits > 13:
            val = queue & 8191
            if val > 88:
                queue >>= 13
                nbits -= 13
            else:
                val = queue & 16383
                queue >>= 14
                nbits -= 14
            out += B91[val % 91] + B91[val // 91]
    if nbits:
        out += B91[queue % 91]
        if nbits > 7 or queue > 90:
            out += B91[queue // 91]
    return out


# BIP-173's reference code, with BIP-350's constant for Bech32m.
BECH32_CHARSET = "qpzry9x8gf2tvdw0s3jn54khce6mua7l"


def bech32_polymod(values):
    generator = [0x3B6A57B2, 0x26508E6D, 0x1EA119FA, 0x3D4233DD, 0x2A1462B3]
    chk = 1
    for value in values:
        top = chk >> 25
        chk = (chk & 0x1FFFFFF) << 5 ^ value
        for i in range(5):
            chk ^= generator[i] if ((top >> i) & 1) else 0
    return chk


def bech32_hrp_expand(hrp):
    return [ord(x) >> 5 for x in hrp] + [0] + [ord(x) & 31 for x in hrp]


def bech32_create_checksum(hrp, data, const):
    values = bech32_hrp_expand(hrp) + data
    polymod = bech32_polymod(values + [0, 0, 0, 0, 0, 0]) ^ const
    return [(polymod >> 5 * (5 - i)) & 31 for i in range(6)]


def convertbits(data, frombits, tobits, pad=True):
    acc = 0
    bits = 0
    ret = []
    maxv = (1 << tobits) - 1
    for value in data:
        acc = (acc << frombits) | value
        bits += frombits
        while bits >= tobits:
            bits -= tobits
            ret.append((acc >> bits) & maxv)
    if pad and bits:
        ret.append((acc << (tobits - bits)) & maxv)
    return ret


def bech32(data, hrp, const):
    five = convertbits(data, 8, 5)
    combined = five + bech32_create_checksum(hrp, five, const)
    return hrp + "1" + "".join(BECH32_CHARSET[d] for d in combined)


def uuencode_body(data):
    """binascii.b2a_uu's lines of 45 bytes, a zero written as a backquote, without the last line break."""
    lines = [binascii.b2a_uu(data[at : at + 45], backtick=True).decode() for at in range(0, len(data), 45)]
    return "".join(lines).rstrip("\n")


def csv_field(text):
    buffer = io.StringIO()
    csv.writer(buffer).writerow([text])
    return buffer.getvalue().removesuffix("\r\n")


def qp_alike(written):
    """Whether b2a_qp kept to RFC 2045's 76 characters as the converter does. It breaks the line before an =XX that
    would end it at the 76th character even where nothing follows; the converter, as the RFC allows, does not."""
    lines = written.split("\n")
    return not any(
        len(line) == 74 and line.endswith("=") and len(after.rstrip("\r")) == 3
        for line, after in zip(lines, lines[1:])
    )


def readable_header(text):
    """Whether Python reads back the encoded-words its Header writes for `text`: it takes U+2028 and U+2029 for spaces."""
    written = email.header.Header(text, "utf-8").encode()
    return str(email.header.make_header(email.header.decode_header(written))) == text


def mime_q(text):
    """email.quoprimime's encoded-text, with the head the converter writes (a charset's name is read in either case)."""
    word = email.quoprimime.header_encode(text.encode(), charset="utf-8")
    return "=?UTF-8?Q?" + word.removeprefix("=?utf-8?q?")


def raw_deflate(data):
    compressor = zlib.compressobj(wbits=-15)
    return compressor.compress(data) + compressor.flush()


def entity_digest():
    """SHA-256 of every name of HTML's table, sorted, each line `name=code points in hexadecimal`."""
    lines = sorted(f"{name}=" + "-".join(f"{ord(char):x}" for char in value) for name, value in html.entities.html5.items())
    return hashlib.sha256("\n".join(lines).encode()).hexdigest()


def xml_text(source):
    return xml.etree.ElementTree.fromstring(f"<a>{source}</a>").text or ""


def no_lone_surrogate(text):
    return not any(0xD800 <= ord(char) <= 0xDFFF for char in text)


def case(encoding, options, direction, samples, write, keep=lambda _: True, note=None):
    sources = {"bytes": BYTES, "texts": TEXTS, "domains": DOMAINS}[samples]
    pairs = [[index, write(sample)] for index, sample in enumerate(sources) if keep(sample)]
    out = {"encoding": encoding, "options": options, "direction": direction, "samples": samples, "pairs": pairs}
    if note:
        out["note"] = note
    return out


def inline(encoding, options, direction, pairs, note=None):
    out = {"encoding": encoding, "options": options, "direction": direction, "samples": "inline", "pairs": pairs}
    if note:
        out["note"] = note
    return out


CASES = [
    # Base64 and its kin.
    case("base64", {}, "both", "bytes", lambda b: base64.b64encode(b).decode()),
    case(
        "base64",
        {"wrap": "mime"},
        "both",
        "bytes",
        lambda b: base64.encodebytes(b).decode().rstrip("\n"),
        note="base64.encodebytes ends with a line break; the converter does not.",
    ),
    case("base64", {"padding": False}, "both", "bytes", lambda b: base64.b64encode(b).decode().rstrip("=")),
    case("base64url", {}, "both", "bytes", lambda b: base64.urlsafe_b64encode(b).decode().rstrip("=")),
    case("base64url", {"padding": True}, "both", "bytes", lambda b: base64.urlsafe_b64encode(b).decode()),
    case("base32", {}, "both", "bytes", lambda b: base64.b32encode(b).decode()),
    case("base32", {"padding": False}, "both", "bytes", lambda b: base64.b32encode(b).decode().rstrip("=")),
    case("base32hex", {}, "both", "bytes", lambda b: base64.b32hexencode(b).decode()),
    case("base32-crockford", {}, "both", "bytes", lambda b: base32_alphabet(b, "0123456789ABCDEFGHJKMNPQRSTVWXYZ")),
    case("zbase32", {}, "both", "bytes", lambda b: base32_alphabet(b, "ybndrfg8ejkmcpqxot1uwisza345h769")),
    case("base45", {}, "both", "bytes", base45),
    case("base58", {}, "both", "bytes", lambda b: radix(b, B58)),
    case("base58", {"alphabet": "flickr"}, "both", "bytes", lambda b: radix(b, B58_FLICKR)),
    case("base58", {"alphabet": "ripple"}, "both", "bytes", lambda b: radix(b, B58_RIPPLE)),
    case("base58check", {}, "both", "bytes", base58check),
    case("base36", {}, "both", "bytes", lambda b: radix(b, B36)),
    case("base36", {"case": "upper"}, "both", "bytes", lambda b: radix(b, B36).upper()),
    case("base62", {}, "both", "bytes", lambda b: radix(b, B62)),
    case("ascii85", {"delimiters": False}, "both", "bytes", lambda b: base64.a85encode(b).decode()),
    case("ascii85", {}, "both", "bytes", lambda b: base64.a85encode(b, adobe=True).decode()),
    case(
        "z85",
        {},
        "both",
        "bytes",
        lambda b: base64.z85encode(b).decode(),
        keep=lambda b: len(b) % 4 == 0,
        note="Z85 itself takes whole groups of four bytes only.",
    ),
    case("base85", {}, "both", "bytes", lambda b: base64.b85encode(b).decode()),
    case("base91", {}, "both", "bytes", base91),
    case("bech32", {"hrp": "test"}, "both", "bytes", lambda b: bech32(b, "test", 1), keep=lambda b: len(b) <= 49),
    case(
        "bech32m", {"hrp": "test"}, "both", "bytes", lambda b: bech32(b, "test", 0x2BC830A3), keep=lambda b: len(b) <= 49
    ),
    case(
        "uuencode",
        {"header": False},
        "both",
        "bytes",
        uuencode_body,
        keep=lambda b: len(b) > 0,
        note="Lines only: the begin and end lines were written by the uu module, which Python no longer has.",
    ),
    # Bytes as numbers.
    case("hex", {}, "both", "bytes", lambda b: b.hex()),
    case("hex", {"case": "upper"}, "both", "bytes", lambda b: base64.b16encode(b).decode()),
    case("hex", {"separator": "space"}, "both", "bytes", lambda b: b.hex(" ")),
    case("hex", {"separator": "colon"}, "both", "bytes", lambda b: b.hex(":")),
    # The web.
    case("url", {}, "both", "bytes", lambda b: urllib.parse.quote(b, safe="!~*'()")),
    case("url-reserved", {}, "both", "bytes", lambda b: urllib.parse.quote(b, safe=";/?:@&=+$,#!~*'()")),
    case(
        "form",
        {},
        "decode",
        "bytes",
        lambda b: urllib.parse.quote_plus(b, safe="*"),
        note="quote_plus keeps ~, which the WHATWG form encoding writes as %7E.",
    ),
    inline(
        "query",
        {},
        "decode",
        [[f"q={t}\nn=1", urllib.parse.urlencode([("q", t), ("n", "1")])] for t in TEXTS if "\n" not in t and "\r" not in t],
        note="A field a line, as the converter shows a query string.",
    ),
    case("punycode", {}, "both", "texts", lambda t: t.encode("punycode").decode()),
    case("idna", {}, "both", "domains", lambda t: t.encode("idna").decode()),
    case(
        "html",
        {},
        "decode",
        "texts",
        html.escape,
        note="html.escape writes ' as &#x27;, the converter as &apos;.",
    ),
    inline(
        "html",
        {},
        "decode",
        [
            [html.unescape(source), source]
            for source in [
                "I'm &notit; I tell you, I'm &notin; I tell you",
                "&amp &ampx &amp; &AMP; &lt&gt &copy2026 &unknown; & &;",
                "&#65;&#x41;&#X41;&#65 &#x0000000041; &#0; &#x110000; &#xD800; &#99999999999;",
                "&#x80;&#x9F;&#x95; &eacute;&Eacute; &CounterClockwiseContourIntegral; &NotEqualTilde;",
                "&#; &#x; &#xG; &#12a",
            ]
        ],
        note="html.unescape leaves out references to controls and noncharacters, which the HTML standard keeps.",
    ),
    case("xml", {}, "both", "texts", lambda t: xml.sax.saxutils.escape(t, {'"': "&quot;", "'": "&apos;"})),
    inline(
        "xml",
        {},
        "decode",
        [
            [xml_text(source), source]
            for source in [
                "&#x41;&#65;&amp;&lt;&gt;&apos;&quot;",
                "&#x1F600; &#128512; &#x0000000041; &#xE9;",
                "&#x9;&#xA;&#x10FFFF;",
            ]
        ],
        note="The text expat reads.",
    ),
    # Escapes.
    case(
        "json",
        {"ascii": True, "quotes": True},
        "both",
        "texts",
        json.dumps,
    ),
    case(
        "json",
        {"quotes": True},
        "decode",
        "texts",
        lambda t: json.dumps(t, ensure_ascii=False),
        note="json.dumps leaves U+007F as it is when not ensuring ASCII; the converter escapes it.",
    ),
    case("python", {}, "both", "texts", lambda t: t.encode("unicode_escape").decode("ascii")),
    case("python-bytes", {}, "both", "bytes", repr),
    case("shell", {}, "both", "texts", shlex.quote),
    case(
        "csv",
        {},
        "both",
        "texts",
        csv_field,
        keep=lambda t: t != "",
        note="csv writes an empty field alone on its row as \"\".",
    ),
    # Mail.
    case(
        "quoted-printable",
        {},
        "both",
        "bytes",
        lambda b: binascii.b2a_qp(b, istext=True).decode(),
        keep=lambda b: b"\r" not in b and qp_alike(binascii.b2a_qp(b, istext=True).decode()),
        note="b2a_qp writes every line break as CR LF when the first is one.",
    ),
    case(
        "quoted-printable",
        {"binary": True},
        "both",
        "bytes",
        lambda b: binascii.b2a_qp(b, istext=False).decode(),
        keep=lambda b: qp_alike(binascii.b2a_qp(b, istext=False).decode()),
    ),
    case(
        "quoted-printable",
        {"binary": True},
        "decode",
        "bytes",
        lambda b: binascii.b2a_qp(b, istext=False).decode(),
        keep=lambda b: not qp_alike(binascii.b2a_qp(b, istext=False).decode()),
        note="b2a_qp breaks a line before an =XX that would end it at the 76th character.",
    ),
    case(
        "mime-header",
        {},
        "decode",
        "texts",
        lambda t: email.header.Header(t, "utf-8").encode(),
        keep=lambda t: not t.isascii() and readable_header(t),
    ),
    case(
        "mime-header",
        {"encoding": "q"},
        "both",
        "texts",
        mime_q,
        keep=lambda t: t != "" and len(mime_q(t)) <= 75,
    ),
    case(
        "rfc8187",
        {"language": "en"},
        "decode",
        "texts",
        lambda t: email.utils.encode_rfc2231(t, "utf-8", "en"),
        note="encode_rfc2231 escapes all but letters, digits and _.-~, more than attr-char asks.",
    ),
    case(
        "utf7",
        {},
        "both",
        "texts",
        lambda t: t.encode("utf-7").decode(),
        keep=lambda t: "+" not in t,
    ),
    case(
        "utf7",
        {},
        "decode",
        "texts",
        lambda t: t.encode("utf-7").decode(),
        keep=lambda t: "+" in t,
        note="Python writes a + inside a shifted run in Base64; the converter writes +- for it.",
    ),
    # Compression: what zlib writes, read back by the browser's decompression.
    case("gzip", {}, "decode", "bytes", lambda b: gzip.compress(b, mtime=0).hex()),
    case("deflate", {}, "decode", "bytes", lambda b: zlib.compress(b).hex()),
    case("deflate-raw", {}, "decode", "bytes", lambda b: raw_deflate(b).hex()),
]

fixture = {
    "python": sys.version.split()[0],
    "bytes": [data.hex() for data in BYTES],
    "texts": TEXTS,
    "domains": DOMAINS,
    "entities": {"count": len(html.entities.html5), "sha256": entity_digest()},
    "cases": CASES,
}


def dumped(value):
    return json.dumps(value, ensure_ascii=False)


def written(fixture):
    """The fixture as JSON with an item or a pair a line, so that a change shows as the lines it changes."""
    parts = []
    for key, value in fixture.items():
        if key == "cases":
            cases = []
            for each in value:
                head = dumped({name: item for name, item in each.items() if name != "pairs"})[:-1]
                pairs = ",\n".join("   " + dumped(pair) for pair in each["pairs"])
                cases.append(f'  {head}, "pairs": [\n{pairs}\n  ]}}')
            parts.append(f' "cases": [\n' + ",\n".join(cases) + "\n ]")
        elif isinstance(value, list):
            parts.append(f" {dumped(key)}: [\n" + ",\n".join("  " + dumped(item) for item in value) + "\n ]")
        else:
            parts.append(f" {dumped(key)}: {dumped(value)}")
    return "{\n" + ",\n".join(parts) + "\n}\n"


OUT.write_text(written(fixture), encoding="utf-8")
print(f"wrote {OUT.name}: {len(CASES)} cases, {OUT.stat().st_size} bytes")
