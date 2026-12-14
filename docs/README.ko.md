<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="앱 아이콘"></p>

<h1 align="center">웹에서 쓰는 인코더/디코더</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white">
  <img alt="Svelte 5" src="https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/ko/services/encoder-decoder/">웹사이트</a> · <a href="https://hobbyworker.me/ko/projects/encoder-decoder/">블로그</a> · <a href="mailto:support@hobbyworker.me">문의</a></p>

<p align="center"><a href="../README.md">English</a> · <b>한국어</b> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

글이나 파일을 여러 인코딩으로 한꺼번에 인코딩하고 — 처음에는 Base64 · Base64URL · 16진수 · URL 인코딩 · HTML 엔티티 ·
JavaScript 문자열, 켜면 61개 가운데 무엇이든 — 거꾸로 디코딩도 하는 웹 컴포넌트입니다. 인코딩된 값을 붙여 넣으면 어느
인코딩인지 찾아 원래 글을 보여 줍니다. 여러 번 인코딩된 값은 한 겹씩 풀고, 겹마다 되돌아갈 수 있는 단계가 됩니다. 모든 일이
브라우저 안에서 끝납니다 — 글 · 파일 · 결과는 어디로도 보내지 않습니다.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="문장 하나를 입력한 인코더/디코더의 인코딩 탭 — Base64 · Base64URL · 16진수 · URL 인코딩 · HTML 엔티티 · JavaScript 문자열 결과와, 결과마다 달린 옵션 · 복사 · 다운로드 · 한 번 더 인코딩 버튼">
  </picture>
</p>

| 묶음              | 인코딩                                                                                                                                                                                                                              |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Base64 와 그 친척 | Base64 · Base64URL · Base32 · Base32hex · Crockford Base32 · z-base-32 · Base45 · Base58 · Base58Check · Base36 · Base62 · Ascii85 · Z85 · Base85 (RFC 1924) · basE91 · Bech32 · Bech32m · uuencode · xxencode · 사용자 정의 문자표 |
| 바이트를 숫자로   | 16진수 · 헥스 덤프 · 2진수 · 8진수 · 10진수 바이트 · 유니코드 코드 포인트 · 10진수 코드 포인트                                                                                                                                      |
| 주소와 웹         | URL 인코딩 · URL 인코딩 (주소 전체) · URL 인코딩 (모든 글자) · 폼 인코딩 · 쿼리 문자열 · HTML 엔티티 · XML 이스케이프 · 퓨니코드 · 국제화 도메인 이름 · Data URI · HTTP Basic 인증 · HTTP 헤더 매개변수 · MIME 매개변수             |
| 문자열 이스케이프 | JSON 문자열 · JavaScript 문자열 · Python 문자열 · Python 바이트 · Java · C# 문자열 · Java .properties · C 문자열 · CSS 이스케이프 · %u 이스케이프 · 정규식 · 셸 따옴표 · SQL 문자열 · CSV 필드                                      |
| 메일              | Quoted-Printable · MIME 인코딩 단어 · UTF-7 · IMAP 수정 UTF-7                                                                                                                                                                       |
| 압축              | gzip · zlib (deflate) · raw deflate · Brotli                                                                                                                                                                                        |

- **디코딩** — 값을 붙여 넣으면 모든 인코딩이 그 값을 읽어 봅니다. 결과는 그럴듯한 순서로 나오고, 값에 그 인코딩의 표시가
  있고 풀려 나온 것이 뜻있는 내용으로 보이면 첫 결과에 **가장 그럴듯함** 이 붙습니다. 같은 결과를 낸 인코딩은 하나로 묶어
  보이고, 가능성이 낮은 것 · 바꾼 것이 없는 것 · 읽지 못한 것(무엇이 틀렸는지와 함께)은 접어 둡니다.
- **끝까지 풀기** — 여러 번 인코딩된 값(예를 들어 Base64 안에 든 URL 인코딩된 글)을 넣자마자 끝까지, 8겹까지 풉니다. 겹마다
  단계가 되고, 단계를 누르면 그 단계의 결과를 보이며, 앞뒤로 오갈 수 있습니다. 스위치를 끄면 한 번에 한 겹만 풉니다.
- **단계** — 어느 결과든 다음 입력으로 삼아 인코딩하거나 디코딩할 수 있어, gzip 다음에 Base64, 그 다음에 URL 인코딩 같은
  사슬을 한 단계씩 만듭니다.
- **파일과 바이트** — 글 대신 10 MB 까지의 파일을 끌어 놓거나, 붙여 넣거나, 고를 수 있습니다. 디코딩해 나온 것이 늘 글은
  아닙니다. 바이트는 크기, 16진수로 적은 앞부분, 어떤 종류의 파일인지와 함께 보이고, 이미지는 미리 보이며, 그 종류의
  확장자로 내려받습니다.
- **문자 집합** — 바이트를 다루는 인코딩은 글을 먼저 바이트로 바꿉니다. UTF-8 이나 30개 문자 집합(UTF-16, UTF-32, EUC-KR,
  Shift_JIS, GBK, Big5, windows-1252 등) 가운데 하나로 바꾸고, 바라면 바이트 순서 표시와 Windows 줄바꿈을 넣습니다. 디코딩한
  바이트도 같은 문자 집합으로 글로 읽습니다.
- **옵션** — 인코딩 대부분에 저마다의 옵션이 있습니다. Base64 의 패딩과 줄 길이, Base58 의 문자표, 16진수의 구분 문자와
  대소문자, 이스케이프가 어느 글자를 바꾸는지 등입니다.
- **설명** — 셋째 탭이 인코딩을 계열마다 한 쪽씩 설명합니다. 사실 표, 도구가 예시 값으로 직접 그린 그림, 동작 방식, 쓰이는
  곳, 틀리기 쉬운 점.

<p align="center"><img src="../.github/decode.png" width="720" alt="끝까지 풀기를 켜고 Base64 값을 붙여 넣은 디코딩 탭 — 넣은 값 · Base64 · URL 인코딩 단계와, 마지막 단계의 결과인 처음의 문장"></p>

<p align="center"><img src="../.github/guide.png" width="720" alt="Base64 를 연 설명 탭 — 왼쪽에 쪽 목록, 오른쪽에 사실 표(64글자, 3바이트를 4글자로, RFC 4648)와 그 아래 예시 값의 바이트와 비트를 6비트씩 다시 묶어 글자로 바꾸는 그림"></p>

모든 인코딩은 규격을 보고 라이브러리 없이 여기서 TypeScript 로 짰고, 규격에 실린 시험 값으로, 그리고 인코딩한 것을 다시
디코딩해 테스트합니다. 압축만 브라우저의 것(`CompressionStream`)이고, HTML 엔티티의 이름은 HTML Standard 의 표입니다.

도구는 22개 언어로 쓸 수 있습니다 — 영어, 한국어, 일본어, 중국어(간체 · 번체), 독일어, 스페인어(스페인 · 중남미), 프랑스어,
이탈리아어, 포르투갈어(포르투갈 · 브라질), 네덜란드어, 스웨덴어, 폴란드어, 러시아어, 터키어, 아랍어, 힌디어, 태국어,
인도네시아어, 베트남어. 놓인 페이지의 언어를 따르고, 그 밖의 언어에서는 영어로 나옵니다. 색은 기기의 라이트 · 다크 설정을
따르고, 페이지가 넘겨주면 페이지의 것을 따릅니다.

이 저장소의 소스는 MIT 라이선스입니다. 맨 위의 아이콘은 보여 주려고 둔 것으로 MIT 가 아니라 CC BY-SA 4.0 이고
([`licenses/CC-BY-SA-4.0.txt`](../licenses/CC-BY-SA-4.0.txt)), 이 저장소의 빌드에는 들어가지 않습니다.

## 써 보기

인코더/디코더는 [hobbyworker.me](https://hobbyworker.me/ko/services/encoder-decoder/) 에서 22개 언어로 쓸 수 있습니다.

## 요구 사항

- 최신 브라우저 — Chrome · Edge 117 이상, Safari 16.4 이상, Firefox 114 이상
- Brotli 는 `CompressionStream` 에 Brotli 가 있는 브라우저에서만 됩니다 — 이 글을 쓰는 지금은 Firefox 147 과 Safari 18.4 이고,
  Chrome 과 Edge 는 아닙니다. 나머지 세 압축은 위의 모든 브라우저에서 됩니다.
- 아무 곳에도 접속하지 않습니다. 도구는 자기 파일을 불러오는 것 말고는 요청을 보내지 않습니다. Content Security Policy 는 그
  파일들(`script-src 'self'`), 워커(`worker-src 'self'`, `worker-src` 를 두지 않았으면 `script-src`), 요소가 자기 섀도 루트에
  넣는 스타일(`style-src 'unsafe-inline'`), 그리고 디코딩한 이미지를 미리 보이는 데 쓰는 `img-src blob:` 을 허용해야 합니다.

## 빌드

```sh
npm install
npm run dev     # 데모 페이지(포트 5188) — 언어 · 테마 · 너비 전환
npm test        # 단위 테스트 (Vitest)
npm run build   # dist/encoder-decoder.js, 그 조각들, THIRD_PARTY_LICENSES.txt
```

Node.js 24 에서 빌드와 테스트를 확인했습니다.

`dist/encoder-decoder.js` 는 Svelte 를 담은 ES 모듈이고, 불러오면 `<encoder-decoder>` 를 등록합니다. 그 옆에 필요할 때
불러오는 조각들이 있습니다 — 변환을 하는 워커(`encoder-decoder-worker-….js`), 영어 설명(`encoder-decoder-en-….js`), 그리고
영어가 아닌 언어마다 문구와 설명(`encoder-decoder-ko-….js` 라는 이름의 파일 둘). 모두 한 폴더에 두고, 배포할 때는
`THIRD_PARTY_LICENSES.txt` 를 함께 둡니다.

## 쓰는 법

1. 첫째 탭 **인코딩** — 글을 입력하거나 붙여 넣으면 입력하는 대로 인코딩한 값이 나옵니다. 켜 둔 인코딩마다 한 줄입니다.
   파일은 글 칸에 끌어 놓거나, 붙여 넣거나, **파일 고르기** 로 고릅니다. 그러면 글 칸이 그 파일의 카드로 바뀌고, **파일
   빼기** 를 누르면 글 칸이 돌아옵니다. 5만 자가 넘는 글은 길어서 펼쳐 보이지 않습니다. 글 칸이 글의 크기를 적은 카드로
   바뀌고, 변환은 글 전체로 하며, **글 지우기** 를 누르면 빈 글 칸이 돌아옵니다.
2. **인코딩 고르기** 는 61개 전부의 목록을 위의 여섯 묶음으로 엽니다. 인코딩마다 설명 탭의 그 쪽을 여는 버튼이 있고,
   **처음 설정으로** 는 처음의 여섯 개를 다시 켭니다. 결과의 마지막 줄 **다른 인코딩 켜기** 도 같은 목록을 엽니다. 켠
   인코딩은 기기에 기억됩니다.
3. 결과마다 버튼이 있습니다 — 그 인코딩의 설정을 여는 **옵션**, 복사 버튼, 다운로드 버튼, 그리고 결과를 다음 단계의
   입력으로 삼는 **이 결과를 한 번 더 인코딩**. **모두 복사** 는 보이는 결과를 한 줄에 하나씩(`Base64: …`) 복사합니다.
   2만 자가 넘는 결과는 앞부분만 보이고, 복사와 다운로드에는 모두 담깁니다.
4. **문자 집합** 은 바이트를 다루는 인코딩에 앞서 글을 어떻게 바이트로 바꿀지 정합니다 — 처음에는 UTF-8 입니다. **바이트
   순서 표시(BOM)** 는 글 앞에 그 문자 집합의 표시를 쓰고, **Windows 줄바꿈(CRLF)** 은 줄바꿈을 CR LF 로 인코딩합니다. 문자
   집합이 쓸 수 없는 글자는 다른 글자로 바꾸지 않고, 어느 글자인지 결과에 알립니다.
5. 인코딩 탭에 넣은 글이 이미 인코딩된 값으로 보이면, 어느 인코딩 같은지 알리는 줄과 **디코딩하기** 가 나옵니다.
6. 둘째 탭 **디코딩** — 인코딩된 값을 붙여 넣거나 파일을 끌어 놓습니다. 결과는 그럴듯한 순서로 나오고 첫 결과에 **가장
   그럴듯함** 이 붙습니다. **가능성이 낮은 결과**, **바꾼 것이 없는 인코딩**, **읽지 못한 인코딩** 이 나머지를 펼치고,
   마지막 것은 무엇이 틀렸는지 알립니다 — 그 인코딩이 쓰지 않는 글자와 그 자리, 맞지 않는 체크섬, 잘못된 패딩. **문자
   집합** 은 디코딩한 바이트를 어떻게 글로 읽을지 정합니다.
7. **끝까지 풀기** 는 가장 그럴듯한 결과를 다시 디코딩하기를, 그런 결과가 나오지 않을 때까지 되풀이합니다. 지나온 단계가
   한 줄로 보이고 — **넣은 값**, 그다음 인코딩마다 — 단계를 누르면 그 단계의 결과가 보입니다. 스위치를 끄면 결과의 **이
   결과를 한 번 더 디코딩** 이 한 겹을 더 풉니다. 스위치 옆의 버튼이 이 스위치가 하는 일을 설명합니다.
8. 글이 아닌 결과에는 **글이 아님** 이 붙고, 크기와 16진수로 적은 앞부분, 그리고 알려진 종류의 파일이면 그 종류가
   나옵니다. 이미지는 미리 보입니다. 다운로드 버튼은 그 종류의 확장자로 바이트를 저장합니다.
9. 셋째 탭 **설명** 은 인코딩 계열의 목록과, 거기서 고른 계열의 설명을 보여 줍니다. **인코딩이란** 이 맨 앞입니다. 다른
   탭에서 결과의 이름을 누르면 그 쪽이 열리고, 쪽의 **인코딩 탭에 보이기** 는 그 인코딩을 켭니다.

## 페이지에 넣기

```html
<script type="module" src="encoder-decoder.js"></script>
<encoder-decoder></encoder-decoder>
```

요소에는 자기만의 속성이 없습니다.

- 언어는 요소의 `lang`, 없으면 가장 가까운 조상의 `lang` — 보통 `<html lang>` — 이고, 그것이 바뀌면 따라 바뀝니다. 어느 요소도
  언어를 밝히지 않았을 때만 브라우저의 언어를 씁니다. 언어는 `en` `ko` `ja` `zh-hans` `zh-hant` `id` `es`(스페인)
  `es-419`(중남미) `fr` `pt`(포르투갈) `pt-br`(브라질) `vi` `de` `it` `pl` `ru` `th` `ar` `nl` `sv` `tr` `hi` 이고, `zh-TW` · `pt-BR`
  같은 태그는 알맞은 것으로 맞춥니다. 아랍어에서는 도구가 오른쪽에서 왼쪽으로 놓이고, 바이트 · 숫자 · 코드는 왼쪽에서
  오른쪽 그대로입니다.
- 라이트 · 다크는 CSS `color-scheme` 에서 오고, 기본은 기기의 설정입니다. 페이지의 다크 모드를 따르게 하려면 요소에
  `color-scheme` 을 줍니다 — `encoder-decoder { color-scheme: inherit; }` 는 페이지의 것을 받고, 페이지가 어두운 동안에는
  `encoder-decoder { color-scheme: dark; }` 도 됩니다. `light-dark()` 가 없는 브라우저(Chrome · Edge 123 미만, Firefox 120 미만,
  Safari 17.5 미만)는 밝은 색으로 나옵니다.
- 요소는 담긴 곳이 주는 너비를 채우고, 좁으면 배치를 바꿉니다.
- `localStorage` 에는 `encoder-decoder:preferences` 하나만 남습니다 — 켠 인코딩, 그 옵션, 문자 집합, 바이트 순서 표시, 줄바꿈,
  인코딩 탭과 디코딩 탭 가운데 마지막에 쓴 것, 끝까지 풀기. 글 · 파일 이름 · 결과는 남기지 않습니다.
- 어느 탭이 열렸는지는 페이지 주소에 있습니다. `?tab=encode`, `?tab=decode`, 그리고 설명 탭인 `?tab=encodings` 이고,
  `&encoding=base64` 는 한 인코딩의 쪽이라 설명 탭의 쪽으로 바로 링크할 수 있습니다. `tab` 이 없으면 마지막에 쓴 탭이
  열립니다. 요소는 이 두 파라미터를 `history.replaceState` 로 쓰고, 다른 파라미터는 그대로 둡니다. 입력하거나 붙여 넣은 것은
  주소에 싣지 않습니다.
- 사용자가 한 일은 버블링하는 composed 이벤트 `encoder-decoder` 로 나갑니다. `detail` 에는 종류와 숫자만 있고, 글 · 파일 이름 ·
  결과 · 옵션에 입력한 값은 들어가지 않습니다.

  | `detail.type` | 보내는 때                                                                                               | 다른 필드                                                                                                                                                                             |
  | ------------- | ------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | `convert`     | 결과가 나왔을 때 — 글은 1.5초 동안 그대로일 때, 파일은 바로. 같은 입력을 연달아 두 번 보내지는 않습니다 | `direction` (`encode` `decode`), `method` (`text` `file`), `count` — 나온 결과의 수, `steps` — 그 앞에 지나온 단계의 수, `top` — 디코딩일 때 가장 그럴듯한 인코딩의 id, 없으면 `none` |
  | `copy`        | 결과를 복사했을 때                                                                                      | `direction`, `encoding` (`base64` 같은 id, 또는 `all`, 단계의 결과이면 `step`)                                                                                                        |
  | `download`    | 결과를 파일로 저장했을 때                                                                               | `direction`, `encoding`                                                                                                                                                               |
  | `continue`    | 결과를 다음 단계의 입력으로 삼았을 때                                                                   | `direction`, `encoding`, `steps` — 그 뒤에 있는 단계의 수                                                                                                                             |
  | `direction`   | 인코딩 탭이나 디코딩 탭을 골랐을 때                                                                     | `direction`                                                                                                                                                                           |
  | `hint`        | 인코딩 탭에서 이미 인코딩된 값으로 보인 글을 디코딩하기로 했을 때                                       | `encoding`                                                                                                                                                                            |
  | `encoding`    | 인코딩을 켜거나 껐을 때                                                                                 | `encoding`, `action` (`on` `off`), `count` — 그 뒤에 켜져 있는 인코딩 수                                                                                                              |
  | `option`      | 인코딩의 옵션을 바꾸었을 때                                                                             | `encoding`, `option`, `value` — 고른 값, 스위치이면 `true` 나 `false`, 입력하는 옵션이면 `text`                                                                                       |
  | `explain`     | 설명의 쪽을 열었을 때                                                                                   | `encoding` (id, 또는 인코딩 전반을 다루는 쪽이면 `none`), `placement` (`tab` `list` `row` `picker`)                                                                                   |
  | `setting`     | 설정을 바꾸었을 때                                                                                      | `setting` (`charset` `bom` `line_ending` `unwrap`), `value` — 문자 집합의 id, `true` 나 `false`, 또는 `lf` 나 `crlf`                                                                  |

  `EVENT`, `TAG` 와 `CoderEvent` 타입을 내보냅니다.

자기 빌드를 만들면 도구에 두 부분을 더할 수 있습니다. `buttonRowItem()` 은 글 칸 아래 줄의 끝에 그릴 Svelte 컴포넌트를,
`footer()` 는 맨 아래에 그릴 컴포넌트를 돌려줍니다. 둘 다 지금 보이는 언어(`{ language }`)를 받고, 도구의 섀도 루트 안에서
도구의 색으로 그려집니다.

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

`src/app/index.ts` 는 아무것도 등록하지 않으므로, 하위 클래스가 `encoder-decoder` 라는 이름을 가질 수 있습니다. 소스는
`vite.config.ts` 에 둔 경로 별칭(`$domain`, `$data`, `$presentation`, `$ui`)으로 쓰여 있어, 이를 컴파일하는 빌드에도 같은 별칭이
있어야 합니다.

## 구조

```
src/
├── domain/         인코딩과 그 옵션 · 인코딩마다 인코딩하고 디코딩하는 법 (codecs/) · 문자 집합 · 붙여 넣은 값의 인코딩 찾기 · 파일의 종류 알아내기 (입출력 없음)
├── data/           변환을 하는 Web Worker · 브라우저의 압축과 텍스트 디코더 · 파일 · localStorage · 클립보드 · 페이지의 주소와 언어
├── presentation/   화면이 그리는 것 — 결과와 그 상태 · 단계 · 탭 · 설명의 쪽과 그림 · 이벤트 · 언어
├── ui/             화면 (Svelte) · 22개 언어의 문구 (words/) · 22개 언어의 설명 (explain/) · 그림
└── app/            <encoder-decoder> 요소 — index.ts 는 공개 API 이고 아무것도 등록하지 않음, main.ts 는 번들의 진입점
tests/              Vitest — 모든 인코딩의 규격 시험 값 · 인코딩한 것을 다시 디코딩 · 문자 집합 · 인코딩 찾기 · 문구와 설명
scripts/            모든 import 가 안쪽을 향하는지 검사 — ui → presentation → domain ← data
licenses/           HTML Standard 의 엔티티 이름에 대한 고지와 맨 위 아이콘의 라이선스 (CC BY-SA 4.0)
docs/               이 README 들
index.html          데모 페이지
```

Svelte 는 `ui` 와 `app` 만 import 합니다. `npm run check` 가 이를 지킵니다. 모든 언어의 문구와 설명은 영어와 키 · 자리표시자가
같아야 하고, 번역한 설명은 영어 설명의 숫자 · 코드 · 결과를 그대로 두어야 합니다. 타입 검사와 테스트가 이것도 지킵니다.

## 한계

- 이것은 인코딩이지 암호화가 아닙니다 — 누구나 디코딩할 수 있습니다. 해시 · 서명 · 암호는 여기에 없고, JSON Web Token 도
  없습니다. 토큰의 부분들을 Base64URL 로 디코딩할 수는 있지만 아무것도 검증하지 않습니다.
- 10 MB 가 넘는 파일은 열 수 없고, 파일은 한 번에 하나만 읽습니다.
- 붙여 넣은 값의 인코딩을 찾는 것은 판단입니다. 여러 인코딩으로 읽히는 값이 많으므로(`deadbeef` 는 16진수이기도 하고
  Base64 이기도 합니다) 하나를 단정하지 않고, 읽은 결과들을 순서를 매겨 함께 보입니다.
- 끝까지 풀기는 가장 그럴듯한 결과만 따라가고, 8겹에서 멈춥니다.
- 틀린 문자 집합으로 디코딩된 채 저장된 글은 고쳐 주지 않습니다. 문자 집합은 직접 골라야 합니다.
- Brotli 는 위에 적은 대로 브라우저에 달려 있습니다. Zstandard 와 다른 압축은 없습니다.
- 옛 문자 집합은 WHATWG Encoding Standard 의 것입니다. 그 문자 집합이 쓸 수 없는 글자는 다른 글자로 바뀌지 않고 실패합니다.

## 라이선스

MIT — [LICENSE](../LICENSE) 를 보세요. Svelte 와 HTML Standard 의 엔티티 이름(CC BY 4.0)의 라이선스는 빌드가 만드는
`THIRD_PARTY_LICENSES.txt` 에 있고, 뒤의 것의 고지는 [`licenses/whatwg-html.txt`](../licenses/whatwg-html.txt) 에도 있습니다.
맨 위의 아이콘은 CC BY-SA 4.0 — [licenses/CC-BY-SA-4.0.txt](../licenses/CC-BY-SA-4.0.txt) 를 보세요.
