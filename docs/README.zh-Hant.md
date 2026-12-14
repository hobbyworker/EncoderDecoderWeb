<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="App 圖像"></p>

<h1 align="center">網頁版編碼解碼工具</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white">
  <img alt="Svelte 5" src="https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/zh-hant/services/encoder-decoder/">網站</a> · <a href="https://hobbyworker.me/zh-hant/projects/encoder-decoder/">部落格</a> · <a href="mailto:support@hobbyworker.me">聯絡</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <b>繁體中文</b></p>

這是一個Web Component，能用多種編碼方式同時為文字或檔案編碼（預設是Base64、Base64URL、十六進位、URL編碼、
HTML實體和JavaScript字串，全部61種之中的任何一種都可以開啟），也能反過來解碼：貼上編碼後的值，
它會找出是哪一種編碼方式，並顯示原文。經過多次編碼的值會逐層解碼，每一層都是可以回頭查看的步驟。
一切都在瀏覽器內完成：文字、檔案和結果都不會傳送到任何地方。

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="輸入了一句話、停在「編碼」分頁的編碼解碼工具：Base64、Base64URL、十六進位、URL編碼、HTML實體和JavaScript字串的結果，各附有選項、複製、下載和再次編碼的按鈕">
  </picture>
</p>

| 分組             | 編碼方式                                                                                                                                                                                                                    |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Base64及同類編碼 | Base64 · Base64URL · Base32 · Base32hex · Crockford Base32 · z-base-32 · Base45 · Base58 · Base58Check · Base36 · Base62 · Ascii85 · Z85 · Base85 (RFC 1924) · basE91 · Bech32 · Bech32m · uuencode · xxencode · 自訂字元表 |
| 位元組的數值表示 | 十六進位 · 十六進位傾印 · 二進位 · 八進位 · 十進位位元組 · Unicode碼位 · 十進位碼位                                                                                                                                         |
| 網址與網頁       | URL編碼 · URL編碼（整個網址） · URL編碼（所有字元） · 表單編碼 · 查詢字串 · HTML實體 · XML跳脫 · Punycode · 國際化網域名稱 · Data URI · HTTP Basic驗證 · HTTP標頭參數 · MIME參數                                            |
| 字串跳脫         | JSON字串 · JavaScript字串 · Python字串 · Python位元組字串 · Java與C#字串 · Java .properties · C語言字串 · CSS跳脫 · %u跳脫 · 正規表示式 · Shell引號跳脫 · SQL字串 · CSV欄位                                                 |
| 電子郵件         | Quoted-Printable · MIME編碼字 · UTF-7 · IMAP修改版UTF-7                                                                                                                                                                     |
| 壓縮             | gzip · zlib (deflate) · 原始deflate · Brotli                                                                                                                                                                                |

- **解碼**：貼上一個值，每一種編碼方式都會嘗試讀取它。結果依可能性由高到低排列；
  如果值帶有某種編碼方式的特徵，而且解出來的內容看起來有意義，第一個結果就會標示「**最有可能**」。
  得出相同結果的編碼方式會合併顯示為一項；可能性較低的結果、沒有產生變化的編碼方式，
  以及無法讀取的編碼方式（連同出錯的原因）則會收合起來。
- **逐層解碼到底**：經過多次編碼的值（例如Base64裡面包著一段URL編碼過的文字）一放入就會解碼到底，最多8層。
  每一層是一個步驟；點按步驟可查看它的結果，並前後切換。關閉開關時，一次只解碼一層。
- **步驟**：任何結果都可以當作下一步的輸入，繼續編碼或解碼，因此可以一步一步組出一條鏈，
  例如先gzip、再Base64、再URL編碼。
- **檔案與位元組**：可以拖放、貼上或選擇一個10 MB以內的檔案來取代文字。解碼得到的不一定是文字：
  位元組會連同大小、以十六進位顯示的開頭位元組和檔案類型一起顯示，圖片另有預覽；
  下載時會使用該類型的副檔名。
- **字元集**：處理位元組的編碼方式會先把文字轉成位元組，使用UTF-8或30種字元集（UTF-16、UTF-32、EUC-KR、
  Shift_JIS、GBK、Big5、windows-1252等）之中的任何一種，並可視需要加上位元組順序記號和Windows換行字元。
  解碼得到的位元組也會以同一個字元集讀成文字。
- **選項**：大多數編碼方式都有自己的選項：Base64的填充和每行長度、Base58的字元表、
  十六進位的分隔符號和大小寫、跳脫要處理哪些字元等等。
- **說明**：第三個分頁會分類說明各種編碼方式，每一類一頁，包括重點整理、本工具自己依範例繪製的圖解、
  運作方式、用途，以及容易出錯的地方。

<p align="center"><img src="../.github/decode.png" width="720" alt="開啟「逐層解碼到底」並貼上Base64值的「解碼」分頁：輸入、Base64和URL編碼三個步驟，以及最後一個步驟的結果，也就是最初的那句話"></p>

<p align="center"><img src="../.github/guide.png" width="720" alt="開啟Base64的「說明」分頁：左側是頁面清單，右側是重點整理表（64個字元、3個位元組變成4個字元、RFC 4648），下方的圖解把範例的位元組和位元重新分成每6位元一組，再對應到字元"></p>

每一種編碼方式都是依據其規範，不使用任何函式庫，在這裡以TypeScript撰寫的，
並以規範本身的測試值、以及把編碼結果再解碼回來的方式測試過。只有壓縮用的是瀏覽器內建的（`CompressionStream`），
HTML實體的名稱則採用HTML Standard的表。

本工具提供22種語言：英文、韓文、日文、中文（簡體和繁體）、德文、西班牙文（西班牙和拉丁美洲）、法文、義大利文、
葡萄牙文（葡萄牙和巴西）、荷蘭文、瑞典文、波蘭文、俄文、土耳其文、阿拉伯文、印地文、泰文、印尼文和越南文，
並會跟隨所在頁面的語言。其他語言則以英文顯示。配色會跟隨裝置的淺色或深色設定；如果頁面把自己的設定傳下來，
則跟隨頁面的設定。

本儲存庫的原始碼採用 MIT 授權條款。最上方的圖像僅供展示，它不採用 MIT 授權條款，而是採用 CC BY-SA 4.0 授權條款（[`licenses/CC-BY-SA-4.0.txt`](../licenses/CC-BY-SA-4.0.txt)），以本儲存庫建置出的檔案也不包含它。

## 試用

編碼解碼工具可在[hobbyworker.me](https://hobbyworker.me/zh-hant/services/encoder-decoder/)上使用，
22種語言都有提供。

## 需求

- 新版瀏覽器：Chrome或Edge 117以上、Safari 16.4以上、Firefox 114以上。
- Brotli需要瀏覽器的`CompressionStream`支援它：撰寫本文時是Firefox 147和Safari 18.4，Chrome和Edge則不支援。
  其他三種壓縮在上述所有瀏覽器都能使用。
- 不會連線到任何地方：除了載入自己的檔案之外，本工具不會發出任何請求。
  Content Security Policy必須允許這些檔案（`script-src 'self'`）、
  worker（`worker-src 'self'`；未設定`worker-src`時則是`script-src`）、
  元素放進自己shadow root的樣式（`style-src 'unsafe-inline'`），
  以及用來預覽解碼出的圖片的`img-src blob:`。

## 建置

```sh
npm install
npm run dev     # 示範頁面，連接埠5188，可切換語言、主題和寬度
npm test        # 單元測試（Vitest）
npm run build   # dist/encoder-decoder.js、它的chunk，以及THIRD_PARTY_LICENSES.txt
```

建置和測試已在Node.js 24上確認過。

`dist/encoder-decoder.js`是內含Svelte的ES模組，載入時會註冊`<encoder-decoder>`。
旁邊是它的chunk，需要時才會載入：負責轉換的worker（`encoder-decoder-worker-….js`）、
英文的說明（`encoder-decoder-en-….js`），
以及其他每種語言的介面文字和說明（兩個名為`encoder-decoder-ko-….js`的檔案）。請將它們放在同一個資料夾，
並一併附上`THIRD_PARTY_LICENSES.txt`。

## 使用方式

1. 第一個分頁「**編碼**」：輸入或貼上文字，編碼後的值會隨著輸入即時顯示，每一種已開啟的編碼方式各佔一行。
   也可以把檔案拖放到文字方塊、貼上檔案，或按「**選擇檔案**」：
   文字方塊會變成該檔案的卡片，按「**移除檔案**」則會變回文字方塊。
   超過5萬個字元的文字太長，不會顯示：文字方塊會變成標示其大小的卡片，轉換仍以整段文字進行，
   按「**清除文字**」則會變回空的文字方塊。
2. 「**選擇編碼方式**」會開啟全部61種編碼方式的清單，依上方的六個分組排列；每種編碼方式都有一個按鈕，
   可開啟它在說明中的頁面，「**恢復預設值**」則會重新開啟最初的六種。
   結果的最後一行「**開啟其他編碼方式**」也會開啟同一份清單。已開啟的編碼方式會記在裝置上。
3. 每個結果都有按鈕：「**選項**」可調整該編碼方式自己的設定，另有複製按鈕、下載按鈕，
   以及把結果當作下一步輸入的「**將此結果再次編碼**」。
   「**全部複製**」會複製所有顯示中的結果，每行一個（`Base64: …`）。
   超過2萬個字元的結果只顯示開頭；複製和下載則會取得全部內容。
4. 「**字元集**」決定在使用處理位元組的編碼方式之前，文字如何轉成位元組，一開始是UTF-8。
   「**位元組順序記號（BOM）**」會在文字前寫入該字元集的記號，
   「**Windows換行字元（CRLF）**」則把換行字元編碼成CR LF。
   字元集無法表示的字元不會被替換，而是在結果中指出是哪個字元。
5. 「編碼」分頁中的文字看起來已經編碼過時，會出現一行說明它像是哪一種編碼方式，
   並附上「**解碼**」。
6. 第二個分頁「**解碼**」：貼上編碼後的值，或拖放檔案。結果依可能性由高到低顯示，第一個會標示「**最有可能**」；
   「**可能性較低的結果**」、「**沒有產生變化的編碼方式**」和「**無法讀取的編碼方式**」可展開其餘的項目，
   最後一項還會說明出錯的原因：該編碼方式不使用的字元及其位置、不符的檢查碼、不正確的填充。
   「**字元集**」決定解碼得到的位元組如何讀成文字。
7. 「**逐層解碼到底**」會持續解碼最有可能的結果，直到不再有最有可能的結果為止。
   經過的步驟會排成一列（先是「**輸入**」，接著是各個編碼方式），點按其中一個就會顯示該步驟的結果。
   關閉開關時，結果上的「**將此結果再次解碼**」會再解碼一層。開關旁邊的按鈕會說明這個開關的作用。
8. 不是文字的結果會標示「**非文字**」，並顯示大小和以十六進位表示的開頭位元組；
   如果這些位元組是已知類型的檔案，還會指出是哪一種。圖片會顯示預覽。
   下載按鈕會以該類型的副檔名儲存這些位元組。
9. 第三個分頁「**說明**」列出各類編碼方式，並說明從清單中所選的那一類；
   排在最前面的是「**什麼是編碼**」。在其他分頁點按結果的名稱，就會開啟它的頁面；
   頁面上的「**在「編碼」分頁中顯示**」會開啟該編碼方式。

## 在頁面中使用

```html
<script type="module" src="encoder-decoder.js"></script>
<encoder-decoder></encoder-decoder>
```

此元素沒有自己專屬的屬性。

- 語言取自元素的`lang`，沒有的話則取自最近的祖先元素（通常是`<html lang>`），並隨之改變。
  只有在沒有任何元素宣告語言時，才會使用瀏覽器的語言。支援的語言有`en` `ko` `ja` `zh-hans` `zh-hant` `id`
  `es`（西班牙）`es-419`（拉丁美洲）`fr` `pt`（葡萄牙）`pt-br`（巴西）`vi` `de` `it` `pl` `ru` `th` `ar` `nl`
  `sv` `tr` `hi`；`zh-TW`或`pt-BR`這類標籤會對應到相符的語言。
  在阿拉伯文中，本工具會由右至左排版，位元組、數字和程式碼則維持由左至右。
- 淺色或深色由CSS的`color-scheme`決定，預設跟隨裝置的設定。要跟隨頁面的深色模式，
  請為元素指定`color-scheme`：`encoder-decoder { color-scheme: inherit; }`會沿用頁面的設定，
  也可以在頁面為深色時套用`encoder-decoder { color-scheme: dark; }`。
  不支援`light-dark()`的瀏覽器（Chrome和Edge 123之前、Firefox 120之前、Safari 17.5之前的版本）會以淺色顯示。
- 元素會填滿容器給它的寬度，寬度較窄時會重新排列版面。
- `localStorage`只保存一個項目`encoder-decoder:preferences`：已開啟的編碼方式及其選項、字元集、
  位元組順序記號、換行字元、上次使用的是「編碼」分頁還是「解碼」分頁，以及「逐層解碼到底」。
  文字、檔案名稱和結果都不會保存。
- 頁面的網址會標明目前開啟的分頁：`?tab=encode`、`?tab=decode`，或代表說明的`?tab=encodings`，
  加上`&encoding=base64`則是某一種編碼方式的頁面，因此可以直接連結到說明中的某一頁。
  沒有`tab`時，會開啟上次使用的分頁。元素以`history.replaceState`寫入這兩個參數，其他參數則維持原狀。
  輸入或貼上的內容絕不會寫進網址。
- 使用者的操作會以`encoder-decoder`事件送出，此事件會冒泡，而且是composed。它的`detail`只包含種類和數字，
  絕不包含文字、檔案名稱、結果或在選項中輸入的值：

  | `detail.type` | 送出時機                                                                          | 其他欄位                                                                                                                                                                       |
  | ------------- | --------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
  | `convert`     | 顯示結果時：文字在維持不變1.5秒後送出，檔案則立即送出；同一份輸入不會連續送出兩次 | `direction`（`encode` `decode`）、`method`（`text` `file`）、`count`（顯示的結果數量）、`steps`（先前經過的步驟數），解碼時另有`top`（最有可能的編碼方式的id，沒有則為`none`） |
  | `copy`        | 複製結果時                                                                        | `direction`、`encoding`（`base64`這類id，或`all`；步驟的結果則是`step`）                                                                                                       |
  | `download`    | 將結果儲存為檔案時                                                                | `direction`、`encoding`                                                                                                                                                        |
  | `continue`    | 把結果當作下一步的輸入時                                                          | `direction`、`encoding`、`steps`（之後的步驟數）                                                                                                                               |
  | `direction`   | 選擇「編碼」或「解碼」分頁時                                                      | `direction`                                                                                                                                                                    |
  | `hint`        | 在「編碼」分頁中，把看起來已經編碼過的文字改為解碼時                              | `encoding`                                                                                                                                                                     |
  | `encoding`    | 開啟或關閉編碼方式時                                                              | `encoding`、`action`（`on` `off`）、`count`（之後開啟的編碼方式數量）                                                                                                          |
  | `option`      | 變更編碼方式的選項時                                                              | `encoding`、`option`、`value`（所選的值；開關是`true`或`false`，需要輸入的選項則是`text`）                                                                                     |
  | `explain`     | 開啟說明中的某一頁時                                                              | `encoding`（id；概括介紹編碼的頁面則是`none`）、`placement`（`tab` `list` `row` `picker`）                                                                                     |
  | `setting`     | 變更設定時                                                                        | `setting`（`charset` `bom` `line_ending` `unwrap`）、`value`（字元集的id、`true`或`false`，或是`lf`或`crlf`）                                                                  |

  `EVENT`、`TAG`和`CoderEvent`型別都有匯出。

自行建置的版本可以為本工具加上兩個部分。`buttonRowItem()`回傳的Svelte元件會繪製在文字方塊下方那一列的末端，
`footer()`回傳的元件則繪製在最底部；兩者都會收到目前顯示的語言（`{ language }`），並位於本工具的shadow root內，
套用本工具的配色：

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

`src/app/index.ts`不會註冊任何東西，因此子類別可以使用`encoder-decoder`這個名稱。
原始碼使用了`vite.config.ts`中設定的路徑別名（`$domain`、`$data`、`$presentation`、`$ui`）；
要編譯這份原始碼的建置也需要相同的別名。

## 結構

```
src/
├── domain/         編碼方式及其選項、每種編碼方式如何編碼和解碼（codecs/）、字元集、找出貼上的值的編碼方式、判斷檔案的類型（不涉及輸入輸出）
├── data/           負責轉換的Web Worker、瀏覽器的壓縮和文字解碼器、檔案、localStorage、剪貼簿、頁面的網址和語言
├── presentation/   介面要繪製的內容：結果及其狀態、步驟、分頁、說明的頁面和圖解、事件、語言
├── ui/             介面（Svelte）、22種語言的介面文字（words/）、22種語言的說明（explain/）、圖解
└── app/            <encoder-decoder>元素：index.ts是公開API，不註冊任何東西；main.ts是bundle的進入點
tests/              Vitest：每種編碼方式在規範中的測試值、編碼後再解碼、字元集、找出編碼方式、介面文字與說明
scripts/            檢查所有import都指向內層：ui → presentation → domain ← data
licenses/           HTML Standard實體名稱的授權聲明，以及最上方圖像的授權條款（CC BY-SA 4.0）
docs/               這些README
index.html          示範頁面
```

只有`ui`和`app`會匯入Svelte；`npm run check`會確認這一點。每種語言的介面文字和說明，
鍵和預留位置都與英文相同，每一份翻譯後的說明也都保留英文說明中的數字、程式碼和結果；
型別檢查和測試也會確認這一點。

## 限制

- 這些是編碼，不是加密：任何人都能解碼。這裡沒有雜湊、簽章和加密演算法，也沒有JSON Web Token：
  權杖的各個部分可以當作Base64URL解碼，但不會驗證任何東西。
- 無法開啟超過10 MB的檔案，而且一次只讀取一個檔案。
- 找出貼上的值的編碼方式是一種判斷：許多值可以用好幾種編碼方式讀取（`deadbeef`既是十六進位，也是Base64），
  因此本工具會把各種讀取結果排序後一起顯示，而不是斷定其中一種。
- 「逐層解碼到底」只會沿著最有可能的結果繼續，並在8層後停止。
- 以錯誤的字元集解碼後就這樣儲存的文字不會被修復；必須自行選擇字元集。
- Brotli如上所述，取決於瀏覽器。不提供Zstandard和其他壓縮方式。
- 舊式字元集是WHATWG Encoding Standard所列的那些；遇到其中某個字元集無法表示的字元時，會失敗而不是替換。

## 授權條款

MIT，詳見[LICENSE](../LICENSE)。Svelte以及HTML Standard實體名稱（CC BY 4.0）的授權條款，
都收錄在建置時產生的`THIRD_PARTY_LICENSES.txt`；
後者的授權聲明也收錄在[`licenses/whatwg-html.txt`](../licenses/whatwg-html.txt)。
最上方的圖像採用 CC BY-SA 4.0 — 請參閱 [licenses/CC-BY-SA-4.0.txt](../licenses/CC-BY-SA-4.0.txt)。
