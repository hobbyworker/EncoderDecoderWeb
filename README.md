<p align="center"><img src=".github/icon.png" width="128" height="128" alt="App icon"></p>

<h1 align="center">Encoder/Decoder for the web</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white">
  <img alt="Svelte 5" src="https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white">
  <a href="LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/en/services/encoder-decoder/">Website</a> · <a href="https://hobbyworker.me/en/projects/encoder-decoder/">Blog</a> · <a href="mailto:support@hobbyworker.me">Contact</a></p>

<p align="center"><b>English</b> · <a href="docs/README.ko.md">한국어</a> · <a href="docs/README.ar.md">العربية</a> · <a href="docs/README.de.md">Deutsch</a> · <a href="docs/README.es.md">Español (España)</a> · <a href="docs/README.es-419.md">Español (Latinoamérica)</a> · <a href="docs/README.fr.md">Français</a> · <a href="docs/README.hi.md">हिन्दी</a> · <a href="docs/README.id.md">Bahasa Indonesia</a> · <a href="docs/README.it.md">Italiano</a> · <a href="docs/README.ja.md">日本語</a> · <a href="docs/README.nl.md">Nederlands</a> · <a href="docs/README.pl.md">Polski</a> · <a href="docs/README.pt-BR.md">Português (Brasil)</a> · <a href="docs/README.pt-PT.md">Português (Portugal)</a> · <a href="docs/README.ru.md">Русский</a> · <a href="docs/README.sv.md">Svenska</a> · <a href="docs/README.th.md">ไทย</a> · <a href="docs/README.tr.md">Türkçe</a> · <a href="docs/README.vi.md">Tiếng Việt</a> · <a href="docs/README.zh-Hans.md">简体中文</a> · <a href="docs/README.zh-Hant.md">繁體中文</a></p>

A web component that encodes a text or a file with many encodings at once — Base64, Base64URL, hexadecimal, URL
encoding, HTML entities and a JavaScript string to begin with, and any of 61 once turned on — and decodes the
other way: paste an encoded value and it finds which encoding it is and shows the original. A value encoded
several times over is decoded layer by layer, each layer a step to go back to. Everything happens in the
browser: the text, the file and the results are never sent anywhere.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/screenshot-dark.png">
    <img src=".github/screenshot.png" width="720" alt="Encoder/Decoder on the Encode tab with a sentence typed in: its Base64, Base64URL, hexadecimal, URL encoding, HTML entities and JavaScript string results, each with buttons for options, copying, downloading and encoding again">
  </picture>
</p>

| Group              | Encodings                                                                                                                                                                                                                                                        |
| ------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Base64 and its kin | Base64 · Base64URL · Base32 · Base32hex · Crockford Base32 · z-base-32 · Base45 · Base58 · Base58Check · Base36 · Base62 · Ascii85 · Z85 · Base85 (RFC 1924) · basE91 · Bech32 · Bech32m · uuencode · xxencode · Custom alphabet                                 |
| Bytes as numbers   | Hexadecimal · Hex dump · Binary · Octal · Decimal bytes · Unicode code points · Code points in decimal                                                                                                                                                           |
| URLs and the web   | URL encoding · URL encoding (whole URL) · URL encoding (every character) · Form encoding · Query string · HTML entities · XML escapes · Punycode · Internationalized domain name · Data URI · HTTP Basic authentication · HTTP header parameter · MIME parameter |
| String escapes     | JSON string · JavaScript string · Python string · Python bytes · Java and C# string · Java .properties · C string · CSS escapes · %u escapes · Regular expression · Shell quoting · SQL string · CSV field                                                       |
| Email              | Quoted-Printable · MIME encoded-word · UTF-7 · IMAP modified UTF-7                                                                                                                                                                                               |
| Compression        | gzip · zlib (deflate) · Raw deflate · Brotli                                                                                                                                                                                                                     |

- **Decode** — paste a value and every encoding tries to read it. The readings come best first, the first marked
  **Most likely** when the value has that encoding's marks and what comes out looks like something; readings that
  give the same result are shown as one, and the unlikely ones, those that changed nothing and those that could
  not read it — with what went wrong — are folded away.
- **Decode all layers** — a value that was encoded several times (a URL-encoded text inside Base64, say) is
  decoded to the end as soon as it is put in, up to 8 layers. Each layer is a step; press a step to see its
  result, and go back and forth. With the switch off, one layer is decoded at a time.
- **Steps** — any result can be taken as the next input, encoding or decoding, so a chain such as gzip, then
  Base64, then URL encoding is built a step at a time.
- **Files and bytes** — a file of up to 10 MB can be dropped, pasted or chosen instead of a text. What comes out
  of decoding is not always a text: bytes are shown with their size, their first bytes in hexadecimal and the
  kind of file they are, an image with a preview, and are downloaded with that kind's extension.
- **Character sets** — an encoding that works on bytes first turns the text into bytes, in UTF-8 or any of 30
  character sets (UTF-16, UTF-32, EUC-KR, Shift_JIS, GBK, Big5, windows-1252 and others), with a byte order mark
  and Windows line endings when asked. Decoded bytes are read as text in the same character set.
- **Options** — most encodings have their own: Base64's padding and line length, Base58's alphabet,
  hexadecimal's separator and letter case, which characters an escape touches, and so on.
- **Guide** — a third tab explains the encodings, a page for each family: its facts, a drawing made from a
  sample by the tool itself, how it works, where it is used and what is easy to get wrong.

<p align="center"><img src=".github/decode.png" width="720" alt="The Decode tab with Decode all layers on and a Base64 value pasted in: the steps Input, Base64 and URL encoding, and the result of the last step, the sentence it started from"></p>

<p align="center"><img src=".github/guide.png" width="720" alt="The Guide tab open on Base64: the list of pages on the left, and on the right a table of facts — 64 characters, 3 bytes to 4 characters, RFC 4648 — above a drawing of a sample's bytes and bits regrouped into 6-bit groups and their characters"></p>

Every encoding is written here in TypeScript, without a library, from its specification, and is tested against
the specification's own test values and by decoding what it encoded. Only the compressions are the browser's
(`CompressionStream`), and the names of the HTML entities are the HTML Standard's table.

The tool is available in 22 languages — English, Korean, Japanese, Chinese (Simplified and Traditional),
German, Spanish (Spain and Latin America), French, Italian, Portuguese (Portugal and Brazil), Dutch, Swedish,
Polish, Russian, Turkish, Arabic, Hindi, Thai, Indonesian and Vietnamese — and follows the language of the
page it sits in. Other languages get English. Its colours follow the device's light or dark setting, or the
page's own when the page passes it on.

The source in this repository is MIT licensed. The icon at the top is shown for reference: it is not covered by the
MIT license but by CC BY-SA 4.0 ([`licenses/CC-BY-SA-4.0.txt`](licenses/CC-BY-SA-4.0.txt)), and builds from this
repository don't include it.

## Try it

Encoder/Decoder runs on [hobbyworker.me](https://hobbyworker.me/en/services/encoder-decoder/), in all 22
languages.

## Requirements

- A current browser: Chrome or Edge 117 or later, Safari 16.4 or later, Firefox 114 or later.
- Brotli needs a browser whose `CompressionStream` has it — Firefox 147 and Safari 18.4 at the time of writing,
  not Chrome or Edge. The other three compressions work in every browser above.
- Nothing is contacted: the tool makes no requests besides loading its own files. A Content Security Policy has
  to allow those files (`script-src 'self'`), the worker (`worker-src 'self'`, or `script-src` where
  `worker-src` is not set), the styles the element puts in its own shadow root (`style-src 'unsafe-inline'`)
  and, for the preview of a decoded image, `img-src blob:`.

## Building

```sh
npm install
npm run dev     # the demo page on port 5188, with language, theme and width switches
npm test        # unit tests (Vitest)
npm run build   # dist/encoder-decoder.js, its chunks and THIRD_PARTY_LICENSES.txt
```

Building and testing have been checked with Node.js 24.

`dist/encoder-decoder.js` is an ES module that includes Svelte and registers `<encoder-decoder>` when it loads.
Beside it are its chunks, loaded when needed: the worker that converts (`encoder-decoder-worker-….js`), the
guide in English (`encoder-decoder-en-….js`), and for each other language its words and its guide (two files
named `encoder-decoder-ko-….js`). Keep them in one folder, and ship `THIRD_PARTY_LICENSES.txt` with them.

## Using it

1. **Encode**, the first tab: type or paste a text, and the encoded values appear as you type, one line for
   each encoding turned on. Or drop a file on the text box, paste one, or press **Choose a file**: the text box
   turns into the file's card, and **Remove the file** brings it back. A text of more than 50,000 characters is
   too long to show: the text box turns into a card with its size, the whole text is converted all the same,
   and **Clear the text** brings the empty box back.
2. **Choose encodings** opens the list of all 61, in the six groups above; each has a button that opens its
   page in the guide, and **Reset to defaults** turns the first six back on. The last line of the results,
   **Turn on other encodings**, opens the same list. The encodings turned on are remembered on the device.
3. Each result has buttons: **Options** for the encoding's own settings, a copy button, a download button, and
   **Encode this result again**, which takes the result as the input of a next step. **Copy all** copies every
   result shown, one to a line (`Base64: …`). A result of more than 20,000 characters shows its beginning;
   copying and downloading give all of it.
4. **Character set** says how the text becomes bytes before an encoding that works on bytes — UTF-8 at first.
   **Byte order mark (BOM)** writes the character set's mark before the text, and **Windows line endings
   (CRLF)** encodes the line breaks as CR LF. A character the character set can't write is named in the result
   instead of being replaced.
5. When the text on the Encode tab looks encoded already, a line says which encoding it looks like, with
   **Decode it**.
6. **Decode**, the second tab: paste an encoded value, or drop a file. The readings appear best first, the
   first marked **Most likely**; **Unlikely readings**, **Encodings that changed nothing** and **Encodings that
   couldn't read it** open the rest, the last with what went wrong — a character the encoding doesn't use and
   where it is, a checksum that doesn't match, padding that is wrong. **Character set** says how the decoded
   bytes are read as text.
7. **Decode all layers** keeps decoding the most likely reading until nothing is most likely. The steps taken
   show in a row — **Input**, then each encoding — and pressing one shows that step's result. With the switch
   off, **Decode this result again** on a reading decodes one more layer. The button beside the switch says
   what it does.
8. A result that is not a text says **Not text**, with its size, its first bytes in hexadecimal and, when the
   bytes are a known kind of file, which; an image is previewed. The download button saves the bytes with that
   kind's extension.
9. **Guide**, the third tab, lists the families of encodings and explains the one chosen from the list; **What
   encoding is** comes first. A result's name on the other tabs opens its page, and **Show in the Encode tab**
   on a page turns that encoding on.

## Using it in a page

```html
<script type="module" src="encoder-decoder.js"></script>
<encoder-decoder></encoder-decoder>
```

The element takes no attributes of its own.

- The language is the element's `lang` or the nearest ancestor's — usually `<html lang>` — and changes with it.
  Only when no element declares one is the browser's language used. The languages are `en` `ko` `ja` `zh-hans`
  `zh-hant` `id` `es` (Spain) `es-419` (Latin America) `fr` `pt` (Portugal) `pt-br` (Brazil) `vi` `de` `it` `pl`
  `ru` `th` `ar` `nl` `sv` `tr` `hi`; tags such as `zh-TW` or `pt-BR` are mapped. In Arabic the tool is laid out
  right to left, with bytes, digits and code kept left to right.
- Light or dark comes from CSS `color-scheme`, the device's setting by default. To follow the page's dark
  mode, give the element one: `encoder-decoder { color-scheme: inherit; }` takes the page's, or
  `encoder-decoder { color-scheme: dark; }` while the page is dark. Browsers without `light-dark()` (Chrome and
  Edge before 123, Firefox before 120, Safari before 17.5) show the light colours.
- The element fills the width its container gives it and rearranges itself when that is narrow.
- `localStorage` keeps one item, `encoder-decoder:preferences`: the encodings turned on, their options, the
  character set, the byte order mark, the line ending, whether the Encode or the Decode tab was used last, and
  Decode all layers. The text, the file's name and the results are never kept.
- The page's address says which tab is open: `?tab=encode`, `?tab=decode`, or `?tab=encodings` for the guide,
  with `&encoding=base64` for one encoding's page, so a page of the guide can be linked to. With no `tab` the
  tab used last opens. The element writes the two parameters with `history.replaceState` and leaves every other
  parameter as it is. What is typed or pasted is never put in the address.
- What the reader does goes out as a bubbling, composed `encoder-decoder` event. Its `detail` holds kinds and
  numbers, never the text, a file's name, a result or a value typed into an option:

  | `detail.type` | Sent                                                                                                                                         | Other fields                                                                                                                                                                      |
  | ------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | `convert`     | when results are shown — for a text once it has stayed the same for 1.5 seconds, for a file at once; never twice in a row for the same input | `direction` (`encode` `decode`), `method` (`text` `file`), `count` — results shown, `steps` — steps taken before, `top` — when decoding, the most likely encoding's id, or `none` |
  | `copy`        | when a result is copied                                                                                                                      | `direction`, `encoding` (an id such as `base64`, or `all`, or `step` for a step's result)                                                                                         |
  | `download`    | when a result is saved as a file                                                                                                             | `direction`, `encoding`                                                                                                                                                           |
  | `continue`    | when a result is taken as the next step's input                                                                                              | `direction`, `encoding`, `steps` — steps there are afterwards                                                                                                                     |
  | `direction`   | when the Encode or the Decode tab is chosen                                                                                                  | `direction`                                                                                                                                                                       |
  | `hint`        | when a text on the Encode tab that looked encoded is decoded instead                                                                         | `encoding`                                                                                                                                                                        |
  | `encoding`    | when an encoding is turned on or off                                                                                                         | `encoding`, `action` (`on` `off`), `count` — encodings on afterwards                                                                                                              |
  | `option`      | when an encoding's option is changed                                                                                                         | `encoding`, `option`, `value` — the choice made, `true` or `false` for a switch, and `text` for an option that is typed                                                           |
  | `explain`     | when a page of the guide is opened                                                                                                           | `encoding` (an id, or `none` for the page about encodings in general), `placement` (`tab` `list` `row` `picker`)                                                                  |
  | `setting`     | when a setting is changed                                                                                                                    | `setting` (`charset` `bom` `line_ending` `unwrap`), `value` — the character set's id, `true` or `false`, or `lf` or `crlf`                                                        |

  `EVENT`, `TAG` and the `CoderEvent` type are exported.

A build of its own can add two parts to the tool. `buttonRowItem()` gives a Svelte component drawn at the end
of the row under the text box, and `footer()` one drawn at the bottom; each is given the language being shown
(`{ language }`) and sits inside the tool's shadow root, in its colours:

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

`src/app/index.ts` registers nothing, so the subclass can take the `encoder-decoder` name. The source is written
with the path aliases set in `vite.config.ts` (`$domain`, `$data`, `$presentation`, `$ui`); a build that
compiles it needs the same ones.

## Structure

```
src/
├── domain/         the encodings and their options, how each encodes and decodes (codecs/), character sets, finding the encoding of a pasted value, telling the kind of a file (no input or output)
├── data/           the Web Worker that converts, the browser's compression and text decoders, files, localStorage, the clipboard, the page's address and language
├── presentation/   what the interface draws: the results and their states, the steps, the tabs, the guide's pages and drawings, the events, the language
├── ui/             the interface (Svelte), its words in 22 languages (words/), the guide in 22 languages (explain/), the drawings
└── app/            the <encoder-decoder> element — index.ts is the public API and registers nothing, main.ts is the bundle's entry point
tests/              Vitest — the specifications' test values for every encoding, encoding and decoding back, the character sets, finding the encoding, the words and the guide
scripts/            the check that every import points inward: ui → presentation → domain ← data
licenses/           the notice of the HTML Standard's entity names, and the license of the icon at the top (CC BY-SA 4.0)
docs/               these READMEs
index.html          the demo page
```

Only `ui` and `app` import Svelte; `npm run check` makes sure of it. Every language's words and guide have the
same keys and placeholders as English, and every translated guide keeps the numbers, the code and the results
of the English one; the type checker and the tests make sure of that too.

## Limitations

- These are encodings, not encryption: anyone can decode them. Hashes, signatures and ciphers are not here, and
  neither are JSON Web Tokens — a token's parts can be decoded as Base64URL, but nothing is verified.
- A file of more than 10 MB can't be opened, and one file is read at a time.
- Finding the encoding of a pasted value is a judgment: many values read in several encodings (`deadbeef` is
  hexadecimal and Base64 alike), so the readings are ranked and shown together rather than one being asserted.
- Decode all layers follows only a reading that is most likely, and stops after 8 layers.
- A text that was decoded in the wrong character set and saved that way is not repaired; the character set has
  to be chosen.
- Brotli depends on the browser, as above. Zstandard and other compressions are not offered.
- The legacy character sets are those of the WHATWG Encoding Standard; a character one of them can't write
  fails instead of being replaced.

## License

MIT — see [LICENSE](LICENSE). The licenses of Svelte and of the HTML Standard's entity names (CC BY 4.0) are in
`THIRD_PARTY_LICENSES.txt`, written by the build; the latter's notice is also in
[`licenses/whatwg-html.txt`](licenses/whatwg-html.txt).
The icon at the top: CC BY-SA 4.0 — see [licenses/CC-BY-SA-4.0.txt](licenses/CC-BY-SA-4.0.txt).
