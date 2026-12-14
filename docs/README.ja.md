<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="アプリアイコン"></p>

<h1 align="center">Web向けエンコード・デコードツール</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white">
  <img alt="Svelte 5" src="https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/ja/services/encoder-decoder/">Webサイト</a> · <a href="https://hobbyworker.me/ja/projects/encoder-decoder/">ブログ</a> · <a href="mailto:support@hobbyworker.me">お問い合わせ</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <b>日本語</b> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

テキストやファイルを複数のエンコード方式で一度にエンコードし、逆方向のデコードも行うWebコンポーネントです。
最初はBase64、Base64URL、16進数、URLエンコード、HTMLエンティティ、JavaScript文字列でエンコードし、
オンにすれば全61種類のどれでも使えます。エンコードされた値を貼り付けると、
どのエンコード方式かを見つけて元の内容を表示します。何重にもエンコードされた値は1層ずつデコードし、
それぞれの層が、あとから戻れるステップになります。すべての処理はブラウザー内で行われ、テキスト、
ファイル、結果がどこかへ送信されることはありません。

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="文を1つ入力したエンコード・デコードツールの「エンコード」タブ。Base64、Base64URL、16進数、URLエンコード、HTMLエンティティ、JavaScript文字列の結果が並び、それぞれにオプション、コピー、ダウンロード、さらにエンコードするためのボタンが付いている">
  </picture>
</p>

| グループ           | エンコード方式                                                                                                                                                                                                                                              |
| ------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Base64とその仲間   | Base64 · Base64URL · Base32 · Base32hex · Crockford Base32 · z-base-32 · Base45 · Base58 · Base58Check · Base36 · Base62 · Ascii85 · Z85 · Base85 (RFC 1924) · basE91 · Bech32 · Bech32m · uuencode · xxencode · カスタム変換表                             |
| バイトの数値表記   | 16進数 · 16進ダンプ · 2進数 · 8進数 · 10進数のバイト · Unicodeコードポイント · 10進数のコードポイント                                                                                                                                                       |
| URLとWeb           | URLエンコード · URLエンコード（URL全体） · URLエンコード（すべての文字） · フォームエンコード · クエリ文字列 · HTMLエンティティ · XMLエスケープ · Punycode · 国際化ドメイン名 · Data URI · HTTP Basic認証 · HTTPヘッダーのパラメーター · MIMEのパラメーター |
| 文字列のエスケープ | JSON文字列 · JavaScript文字列 · Python文字列 · Pythonバイト列 · Java・C#文字列 · Java .properties · C言語の文字列 · CSSエスケープ · %uエスケープ · 正規表現 · シェルのクォート · SQL文字列 · CSVフィールド                                                  |
| メール             | Quoted-Printable · MIMEエンコードワード · UTF-7 · IMAP修正UTF-7                                                                                                                                                                                             |
| 圧縮               | gzip · zlib (deflate) · Raw deflate · Brotli                                                                                                                                                                                                                |

- **デコード**：値を貼り付けると、すべてのエンコード方式がその値の読み取りを試みます。
  結果は可能性の高い順に並びます。値にそのエンコード方式の目印があり、
  デコードして出てきたものが意味のある内容に見える場合は、最初の結果に「**最も可能性が高い**」と表示されます。
  同じ結果になったエンコード方式は1つにまとめて表示し、可能性の低いもの、何も変わらなかったもの、
  読み取れなかったもの（何が問題だったかも示します）は折りたたんでおきます。
- **最後までデコード**：何重にもエンコードされた値（たとえば、
  Base64の中にURLエンコードされたテキストが入っているもの）を、入れた時点で最後まで、8層までデコードします。
  それぞれの層がステップになり、ステップを押すとその結果が表示され、前後に行き来できます。
  スイッチをオフにすると、1回に1層だけデコードします。
- **ステップ**：エンコードでもデコードでも、どの結果も次の入力にできます。gzip、次にBase64、
  その次にURLエンコードといった連鎖を、1ステップずつ組み立てられます。
- **ファイルとバイト列**：テキストの代わりに、10 MBまでのファイルをドロップ、貼り付け、または選択できます。
  デコードして出てくるものは、テキストとは限りません。バイト列は、サイズ、先頭のバイトの16進数表記、
  ファイルの種類とともに表示し、画像にはプレビューも付きます。ダウンロードすると、その種類の拡張子が付きます。
- **文字コード**：バイト列を扱うエンコード方式は、まずテキストをバイト列にします。
  このとき使うのは、UTF-8か、30種類の文字コード（UTF-16、UTF-32、EUC-KR、Shift_JIS、GBK、Big5、
  windows-1252など）のいずれかです。指定すれば、バイトオーダーマークを付け、改行をWindowsの改行にします。
  デコードしたバイト列も、同じ文字コードでテキストとして読みます。
- **オプション**：ほとんどのエンコード方式に、それぞれのオプションがあります。Base64のパディングと1行の長さ、
  Base58の変換表、16進数の区切りと大文字・小文字、エスケープがどの文字を変えるか、などです。
- **解説**：3つ目のタブで、エンコード方式を系統ごとに1ページずつ解説します。内容は、要点、
  ツール自身がサンプルから描いた図、しくみ、使われる場面、間違えやすい点です。

<p align="center"><img src="../.github/decode.png" width="720" alt="「最後までデコード」をオンにしてBase64の値を貼り付けた「デコード」タブ。入力、Base64、URLエンコードのステップと、最後のステップの結果である元の文が表示されている"></p>

<p align="center"><img src="../.github/guide.png" width="720" alt="Base64を開いた「解説」タブ。左にページの一覧、右に要点の表（64文字、3バイトを4文字に、RFC 4648）があり、その下に、サンプルのバイトとビットを6ビットずつにまとめ直して文字にする図がある"></p>

すべてのエンコード方式は、規格をもとに、ライブラリを使わずこのリポジトリにTypeScriptで実装しています。
テストには、規格に載っているテスト値を使い、エンコードしたものをデコードして元に戻ることも確かめています。
圧縮だけはブラウザーのもの（`CompressionStream`）を使い、HTMLエンティティの名前はHTML Standardの表によります。

このツールは22言語に対応しています。英語、韓国語、日本語、中国語（簡体字・繁体字）、ドイツ語、
スペイン語（スペイン・ラテンアメリカ）、フランス語、イタリア語、ポルトガル語（ポルトガル・ブラジル）、
オランダ語、スウェーデン語、ポーランド語、ロシア語、トルコ語、アラビア語、ヒンディー語、タイ語、インドネシア語、
ベトナム語です。表示言語は、置かれたページの言語に従います。それ以外の言語では英語で表示されます。
配色はデバイスのライト／ダーク設定に従い、ページが自身の設定を渡した場合はページの設定に従います。

このリポジトリのソースはMITライセンスです。冒頭のアイコンは紹介のために置いた画像で、MITライセンスではなくCC BY-SA 4.0です（[`licenses/CC-BY-SA-4.0.txt`](../licenses/CC-BY-SA-4.0.txt)）。このリポジトリからビルドしたものには含まれません。

## 試してみる

エンコード・デコードツールは[hobbyworker.me](https://hobbyworker.me/ja/services/encoder-decoder/)で公開しており、
22言語すべてで使えます。

## 動作要件

- 最新のブラウザー：ChromeまたはEdge 117以降、Safari 16.4以降、Firefox 114以降。
- Brotliには、`CompressionStream`がBrotliに対応しているブラウザーが必要です。
  これを書いている時点ではFirefox 147とSafari 18.4が該当し、ChromeとEdgeは該当しません。
  ほかの3つの圧縮は、上記のすべてのブラウザーで使えます。
- 外部への通信はありません。ツールは、自身のファイルを読み込む以外のリクエストを送りません。
  Content Security Policyでは、これらのファイル（`script-src 'self'`）、
  ワーカー（`worker-src 'self'`。`worker-src`を設定していない場合は`script-src`）、
  要素が自身のシャドウルートに入れるスタイル（`style-src 'unsafe-inline'`）、
  そしてデコードした画像のプレビューのための`img-src blob:`を許可する必要があります。

## ビルド

```sh
npm install
npm run dev     # デモページ（ポート5188）。言語、テーマ、幅を切り替えられる
npm test        # 単体テスト（Vitest）
npm run build   # dist/encoder-decoder.js、そのチャンク、THIRD_PARTY_LICENSES.txt
```

ビルドとテストはNode.js 24で確認しています。

`dist/encoder-decoder.js`はSvelteを含むESモジュールで、読み込まれると`<encoder-decoder>`を登録します。
その隣に、必要になったときに読み込まれるチャンクがあります。
変換を行うワーカー（`encoder-decoder-worker-….js`）、英語の解説（`encoder-decoder-en-….js`）、
英語以外の各言語の文言と解説（`encoder-decoder-ko-….js`という名前のファイルが2つ）です。
これらを1つのフォルダーにまとめて置き、`THIRD_PARTY_LICENSES.txt`も一緒に配布してください。

## 使い方

1. 1つ目のタブ「**エンコード**」：テキストを入力するか貼り付けると、入力に合わせてエンコードした値が、
   オンにしたエンコード方式ごとに1行ずつ表示されます。
   ファイルを使う場合は、テキスト欄にドロップするか、貼り付けるか、「**ファイルを選択**」を押します。
   テキスト欄がそのファイルのカードに変わり、「**ファイルを外す**」を押すとテキスト欄に戻ります。
   5万文字を超えるテキストは長すぎるため表示しません。テキスト欄はその大きさを示すカードに変わりますが、
   変換はテキスト全体に対して行います。「**テキストを消去**」を押すと空のテキスト欄に戻ります。
2. 「**エンコード方式を選択**」は、全61種類の一覧を上記の6つのグループに分けて開きます。
   それぞれのエンコード方式に、解説の該当ページを開くボタンがあり、
   「**初期設定に戻す**」を押すと最初の6種類がオンに戻ります。
   結果の最後の行「**ほかのエンコード方式をオンにする**」も同じ一覧を開きます。
   オンにしたエンコード方式はデバイスに記憶されます。
3. 結果ごとにボタンがあります。そのエンコード方式の設定を開く「**オプション**」、コピーボタン、
   ダウンロードボタン、そして結果を次のステップの入力にする「**この結果をさらにエンコード**」です。
   「**すべてコピー**」は、表示中の結果をすべて、1行に1つずつ（`Base64: …`）コピーします。
   2万文字を超える結果は先頭だけを表示しますが、コピーとダウンロードではすべてを取得できます。
4. 「**文字コード**」は、バイト列を扱うエンコード方式の前に、テキストをどうバイト列にするかを決めます。
   最初はUTF-8です。「**バイトオーダーマーク（BOM）**」はテキストの前にその文字コードのマークを書き込み、
   「**Windowsの改行（CRLF）**」は改行をCR LFにしてエンコードします。
   その文字コードで表せない文字は、別の文字に置き換えず、どの文字かを結果に示します。
5. 「エンコード」タブに入れたテキストがすでにエンコードされた値のように見える場合は、
   どのエンコード方式に見えるかを示す行が、「**デコードする**」とともに表示されます。
6. 2つ目のタブ「**デコード**」：エンコードされた値を貼り付けるか、ファイルをドロップします。
   結果は可能性の高い順に表示され、最初の結果には「**最も可能性が高い**」と表示されます。
   「**可能性の低い結果**」、「**何も変わらなかったエンコード方式**」、
   「**読み取れなかったエンコード方式**」を押すと残りが開き、
   最後のものには何が問題だったかも表示されます（そのエンコード方式にない文字とその位置、
   一致しないチェックサム、正しくないパディング）。
   「**文字コード**」は、デコードしたバイト列をどうテキストとして読むかを決めます。
7. 「**最後までデコード**」は、最も可能性が高い結果をさらにデコードする操作を、
   そうした結果がなくなるまで繰り返します。たどったステップは横一列に並び（「**入力**」、
   続いて各エンコード方式）、ステップを押すとそのステップの結果が表示されます。
   スイッチをオフにしているときは、結果にある「**この結果をさらにデコード**」でもう1層デコードします。
   スイッチの隣のボタンを押すと、このスイッチが何をするかの説明が表示されます。
8. テキストではない結果には「**テキスト以外のデータ**」と表示され、サイズ、先頭のバイトの16進数表記、
   そしてバイト列が既知の種類のファイルであればその種類も示されます。画像はプレビューが表示されます。
   ダウンロードボタンは、バイト列をその種類の拡張子で保存します。
9. 3つ目のタブ「**解説**」は、エンコード方式の系統の一覧と、そこで選択した系統の解説を表示します。
   先頭は「**エンコードとは**」です。ほかのタブで結果の名前を押すとそのページが開き、
   ページにある「**「エンコード」タブに表示**」を押すとそのエンコード方式がオンになります。

## ページに組み込む

```html
<script type="module" src="encoder-decoder.js"></script>
<encoder-decoder></encoder-decoder>
```

この要素に独自の属性はありません。

- 言語は、要素の`lang`、なければ最も近い祖先の`lang`（通常は`<html lang>`）で決まり、
  その値が変われば切り替わります。どの要素にも指定がない場合に限り、ブラウザーの言語を使います。
  対応する言語は`en` `ko` `ja` `zh-hans` `zh-hant` `id` `es`（スペイン）`es-419`（ラテンアメリカ）`fr`
  `pt`（ポルトガル）`pt-br`（ブラジル）`vi` `de` `it` `pl` `ru` `th` `ar` `nl` `sv` `tr` `hi`で、
  `zh-TW`や`pt-BR`のようなタグは対応する言語に読み替えます。
  アラビア語では、ツールは右から左へ配置され、バイト、数字、コードは左から右のままです。
- ライトかダークかはCSSの`color-scheme`で決まり、既定ではデバイスの設定に従います。
  ページのダークモードに合わせるには、要素に`color-scheme`を指定します。
  `encoder-decoder { color-scheme: inherit; }`ならページの値を引き継ぎます。
  ページがダークの間だけ`encoder-decoder { color-scheme: dark; }`を指定する方法もあります。
  `light-dark()`に対応していないブラウザー（123より前のChromeとEdge、120より前のFirefox、
  17.5より前のSafari）では、ライトの配色で表示されます。
- 要素はコンテナーから与えられた幅いっぱいに広がり、幅が狭いときは配置を変えます。
- `localStorage`に保存する項目は`encoder-decoder:preferences`の1つだけです。中身は、オンにしたエンコード方式、
  そのオプション、文字コード、バイトオーダーマーク、改行、
  「エンコード」タブと「デコード」タブのどちらを最後に使ったか、そして「最後までデコード」の設定です。
  テキスト、ファイル名、結果は保存しません。
- どのタブを開いているかは、ページのURLに表れます。`?tab=encode`、`?tab=decode`、
  そして「解説」タブの`?tab=encodings`です。`&encoding=base64`は1つのエンコード方式のページを指すので、
  解説の特定のページにリンクできます。`tab`がなければ、最後に使ったタブが開きます。
  要素はこの2つのパラメーターを`history.replaceState`で書き込み、ほかのパラメーターはそのままにします。
  入力した内容や貼り付けた内容をURLに入れることはありません。
- 利用者が行った操作は、バブリングするcomposedな`encoder-decoder`イベントとして通知されます。
  `detail`に入るのは種別と数値だけで、テキスト、ファイル名、結果、オプションに入力した値が入ることはありません。

  | `detail.type` | 送信されるタイミング                                                                                       | そのほかのフィールド                                                                                                                                                                                                 |
  | ------------- | ---------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | `convert`     | 結果が表示されたとき。テキストは1.5秒間変更がなければ、ファイルはすぐに送信。同じ入力を続けて2回は送らない | `direction`（`encode` `decode`）、`method`（`text` `file`）、`count`（表示された結果の数）、`steps`（それまでにたどったステップの数）、`top`（デコードの場合に、最も可能性が高いエンコード方式のID。なければ`none`） |
  | `copy`        | 結果をコピーしたとき                                                                                       | `direction`、`encoding`（`base64`のようなID、または`all`。ステップの結果の場合は`step`）                                                                                                                             |
  | `download`    | 結果をファイルとして保存したとき                                                                           | `direction`、`encoding`                                                                                                                                                                                              |
  | `continue`    | 結果を次のステップの入力にしたとき                                                                         | `direction`、`encoding`、`steps`（その後にあるステップの数）                                                                                                                                                         |
  | `direction`   | 「エンコード」タブまたは「デコード」タブを選択したとき                                                     | `direction`                                                                                                                                                                                                          |
  | `hint`        | 「エンコード」タブで、エンコードされた値のように見えたテキストを、代わりにデコードしたとき                 | `encoding`                                                                                                                                                                                                           |
  | `encoding`    | エンコード方式をオンまたはオフにしたとき                                                                   | `encoding`、`action`（`on` `off`）、`count`（その後オンになっているエンコード方式の数）                                                                                                                              |
  | `option`      | エンコード方式のオプションを変更したとき                                                                   | `encoding`、`option`、`value`（選んだ値。スイッチの場合は`true`か`false`、入力するオプションの場合は`text`）                                                                                                         |
  | `explain`     | 解説のページを開いたとき                                                                                   | `encoding`（ID。エンコード全般についてのページの場合は`none`）、`placement`（`tab` `list` `row` `picker`）                                                                                                           |
  | `setting`     | 設定を変更したとき                                                                                         | `setting`（`charset` `bom` `line_ending` `unwrap`）、`value`（文字コードのID、`true`か`false`、または`lf`か`crlf`）                                                                                                  |

  `EVENT`、`TAG`、`CoderEvent`型をエクスポートしています。

独自のビルドを作れば、ツールに2つの部品を追加できます。
`buttonRowItem()`はテキスト欄の下にある行の末尾に、`footer()`は最下部に描画するSvelteコンポーネントを返します。
どちらのコンポーネントも表示中の言語（`{ language }`）を受け取り、ツールのシャドウルートの中に、
ツールの配色で描画されます。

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

`src/app/index.ts`は何も登録しないので、サブクラスが`encoder-decoder`という名前を使えます。
ソースは`vite.config.ts`で設定したパスエイリアス（`$domain`、`$data`、`$presentation`、
`$ui`）を使って書かれているため、これをコンパイルするビルドにも同じエイリアスが必要です。

## 構成

```
src/
├── domain/         エンコード方式とそのオプション、各方式のエンコードとデコードの処理（codecs/）、文字コード、貼り付けた値のエンコード方式の判定、ファイルの種類の判定（入出力なし）
├── data/           変換を行うWeb Worker、ブラウザーの圧縮とテキストデコーダー、ファイル、localStorage、クリップボード、ページのURLと言語
├── presentation/   UIが描画する内容：結果とその状態、ステップ、タブ、解説のページと図、イベント、言語
├── ui/             UI（Svelte）、22言語の文言（words/）、22言語の解説（explain/）、図
└── app/            <encoder-decoder>要素。index.tsは公開APIで何も登録しない。main.tsはバンドルのエントリーポイント
tests/              Vitest：全エンコード方式の規格のテスト値、エンコードしたもののデコード、文字コード、エンコード方式の判定、文言と解説
scripts/            すべてのimportが内側を向いていることの検査：ui → presentation → domain ← data
licenses/           HTML Standardのエンティティ名のライセンス表示と、冒頭のアイコンのライセンス（CC BY-SA 4.0）
docs/               これらのREADME
index.html          デモページ
```

Svelteをimportするのは`ui`と`app`だけで、`npm run check`がこれを検査します。
各言語の文言と解説は、英語と同じキーとプレースホルダーを持ち、翻訳した解説はどれも、
英語の解説にある数値、コード、結果をそのまま保ちます。こちらも型チェックとテストが検査します。

## 制限事項

- これらはエンコードであって、暗号化ではありません。誰でもデコードできます。ハッシュ、署名、
  暗号はここにはなく、JSON Web Tokenもありません。トークンの各部分をBase64URLとしてデコードすることはできますが、
  検証は何も行いません。
- 10 MBを超えるファイルは開けません。ファイルは一度に1つだけ読み込みます。
- 貼り付けた値のエンコード方式の判定は、推定です。
  複数のエンコード方式で読み取れる値は多いため（`deadbeef`は16進数でもBase64でもあります）、
  1つに断定せず、結果に順位を付けてまとめて表示します。
- 「最後までデコード」は、最も可能性が高い結果だけをたどり、8層で止まります。
- 誤った文字コードでデコードされ、そのまま保存されたテキストは修復しません。
  文字コードは自分で選ぶ必要があります。
- Brotliは、上記のとおりブラウザーに依存します。Zstandardなど、ほかの圧縮には対応していません。
- レガシーな文字コードは、WHATWG Encoding Standardのものです。その文字コードで表せない文字は、
  別の文字に置き換えられず、エラーになります。

## ライセンス

MITライセンスです。[LICENSE](../LICENSE)を参照してください。
SvelteとHTML Standardのエンティティ名（CC BY 4.0）のライセンスは、
ビルド時に生成される`THIRD_PARTY_LICENSES.txt`にあります。後者のライセンス表示は、
[`licenses/whatwg-html.txt`](../licenses/whatwg-html.txt)にもあります。
冒頭のアイコンはCC BY-SA 4.0 — [licenses/CC-BY-SA-4.0.txt](../licenses/CC-BY-SA-4.0.txt)を参照してください。
