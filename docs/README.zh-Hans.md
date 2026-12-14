<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="应用图标"></p>

<h1 align="center">用于网页的编码解码工具</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white">
  <img alt="Svelte 5" src="https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/zh-hans/services/encoder-decoder/">网站</a> · <a href="https://hobbyworker.me/zh-hans/projects/encoder-decoder/">博客</a> · <a href="mailto:support@hobbyworker.me">联系我们</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <b>简体中文</b> · <a href="README.zh-Hant.md">繁體中文</a></p>

这是一个Web组件，能用多种编码方式同时对文本或文件进行编码（默认是Base64、Base64URL、十六进制、URL编码、
HTML实体和JavaScript字符串，全部61种都可以按需开启），也能反过来解码：粘贴编码后的值，
它会找出是哪种编码方式，并显示原文。经过多次编码的值会逐层解码，每一层都是一个可以返回的步骤。
一切都在浏览器中完成：文本、文件和结果都不会发送到任何地方。

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="输入了一句话的编码解码工具，显示的是“编码”标签页：Base64、Base64URL、十六进制、URL编码、HTML实体和JavaScript字符串的结果，各带有选项、复制、下载和再次编码的按钮">
  </picture>
</p>

| 分组             | 编码方式                                                                                                                                                                                                                      |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Base64及同类编码 | Base64 · Base64URL · Base32 · Base32hex · Crockford Base32 · z-base-32 · Base45 · Base58 · Base58Check · Base36 · Base62 · Ascii85 · Z85 · Base85 (RFC 1924) · basE91 · Bech32 · Bech32m · uuencode · xxencode · 自定义字符表 |
| 字节的数值表示   | 十六进制 · 十六进制转储 · 二进制 · 八进制 · 十进制字节 · Unicode码点 · 十进制码点                                                                                                                                             |
| URL与Web         | URL编码 · URL编码（整个URL） · URL编码（所有字符） · 表单编码 · 查询字符串 · HTML实体 · XML转义 · Punycode · 国际化域名 · Data URI · HTTP Basic认证 · HTTP头参数 · MIME参数                                                   |
| 字符串转义       | JSON字符串 · JavaScript字符串 · Python字符串 · Python字节串 · Java与C#字符串 · Java .properties · C语言字符串 · CSS转义 · %u转义 · 正则表达式 · Shell引号转义 · SQL字符串 · CSV字段                                           |
| 电子邮件         | Quoted-Printable · MIME编码字 · UTF-7 · IMAP修改版UTF-7                                                                                                                                                                       |
| 压缩             | gzip · zlib (deflate) · 原始deflate · Brotli                                                                                                                                                                                  |

- **解码**：粘贴一个值，每种编码方式都会尝试读取它。结果按可能性从高到低排列；
  如果值带有某种编码方式的特征，而且解码出来的内容看起来有意义，第一个结果就会标为“**最有可能**”。
  得出相同结果的编码方式合并显示为一项；可能性较低的结果、未产生变化的编码方式，
  以及无法读取的编码方式（附带出错原因）则折叠起来。
- **逐层解码到底**：经过多次编码的值（例如Base64里面包着一段URL编码的文本）一放入就会解码到底，最多8层。
  每一层是一个步骤；点击某个步骤可以查看它的结果，并前后切换。关闭开关时，每次只解码一层。
- **步骤**：任何结果都可以作为下一步的输入，继续编码或解码，这样就能一步一步地搭出一条链，
  例如先gzip、再Base64、再URL编码。
- **文件与字节**：可以拖放、粘贴或选择一个不超过10 MB的文件来代替文本。解码得到的不一定是文本：
  字节会连同大小、以十六进制显示的开头字节和文件类型一起显示，图片还带有预览；下载时使用该类型的扩展名。
- **字符集**：处理字节的编码方式会先把文本转换为字节，使用UTF-8或30种字符集（UTF-16、UTF-32、EUC-KR、
  Shift_JIS、GBK、Big5、windows-1252等）中的任意一种，并可按需加上字节顺序标记和Windows换行符。
  解码得到的字节也按同一字符集读作文本。
- **选项**：大多数编码方式都有自己的选项：Base64的填充和每行长度、Base58的字符表、
  十六进制的分隔符和大小写、转义作用于哪些字符，等等。
- **说明**：第三个标签页分类讲解各种编码方式，每一类一页，包括要点、工具自己根据示例绘制的图解、原理、
  用途和易错点。

<p align="center"><img src="../.github/decode.png" width="720" alt="开启了“逐层解码到底”并粘贴了一个Base64值的“解码”标签页：输入、Base64和URL编码三个步骤，以及最后一步的结果，也就是最初的那句话"></p>

<p align="center"><img src="../.github/guide.png" width="720" alt="打开了Base64的“说明”标签页：左侧是页面列表，右侧是要点表（64个字符、3个字节变为4个字符、RFC 4648），表的下方是把示例的字节和比特重新分成每6比特一组并对应到字符的图解"></p>

每种编码方式都是依据其规范，不借助任何库，在这里用TypeScript编写的，
并用规范自带的测试值以及把编码结果再解码回来的方式做了测试。只有压缩用的是浏览器自带的（`CompressionStream`），
HTML实体的名称则来自HTML Standard的表。

本工具提供22种语言：英语、韩语、日语、中文（简体和繁体）、德语、西班牙语（西班牙和拉丁美洲）、法语、意大利语、
葡萄牙语（葡萄牙和巴西）、荷兰语、瑞典语、波兰语、俄语、土耳其语、阿拉伯语、印地语、泰语、印度尼西亚语和越南语，
并跟随所在页面的语言。其他语言一律显示英语。配色跟随设备的浅色或深色设置；如果页面把自己的设置传给它，
则跟随页面的设置。

本仓库的源代码采用 MIT 许可证。顶部的图标仅供展示，它不采用 MIT 许可证，而是采用 CC BY-SA 4.0 许可证（[`licenses/CC-BY-SA-4.0.txt`](../licenses/CC-BY-SA-4.0.txt)），用本仓库构建出的文件中也不包含它。

## 试用

编码解码工具在[hobbyworker.me](https://hobbyworker.me/zh-hans/services/encoder-decoder/)上运行，
22种语言均可使用。

## 运行要求

- 较新的浏览器：Chrome或Edge 117及以上版本、Safari 16.4及以上版本、Firefox 114及以上版本。
- Brotli需要浏览器的`CompressionStream`支持它：撰写本文时是Firefox 147和Safari 18.4，Chrome和Edge则不支持。
  其他三种压缩在上述所有浏览器中都能使用。
- 不与任何外部通信：除了加载自身的文件，工具不发出任何请求。
  Content Security Policy需要允许这些文件（`script-src 'self'`）、
  Worker（`worker-src 'self'`；未设置`worker-src`时为`script-src`）、
  元素放进自身影子根（shadow root）的样式（`style-src 'unsafe-inline'`），
  以及用于预览解码出的图片的`img-src blob:`。

## 构建

```sh
npm install
npm run dev     # 演示页面，端口5188，可切换语言、主题和宽度
npm test        # 单元测试（Vitest）
npm run build   # dist/encoder-decoder.js、它的分块（chunk）和THIRD_PARTY_LICENSES.txt
```

构建和测试已在Node.js 24上验证。

`dist/encoder-decoder.js`是一个包含Svelte的ES模块，加载时会注册`<encoder-decoder>`。
与它放在一起的是按需加载的分块：负责转换的Worker（`encoder-decoder-worker-….js`）、
英语的说明（`encoder-decoder-en-….js`），
以及其他每种语言的界面文字和说明（两个名为`encoder-decoder-ko-….js`的文件）。请把它们放在同一个文件夹中，
并随附`THIRD_PARTY_LICENSES.txt`一起发布。

## 使用方法

1. 第一个标签页“**编码**”：输入或粘贴文本，编码后的值会随着输入即时显示，每种已开启的编码方式占一行。
   也可以把文件拖放到文本框上、粘贴文件，或点击“**选择文件**”：
   文本框会变成该文件的卡片，点击“**移除文件**”则恢复为文本框。
   超过5万个字符的文本太长，不会显示：文本框会变成标明其大小的卡片，转换仍按整段文本进行，
   点击“**清除文本**”则恢复为空的文本框。
2. “**选择编码方式**”打开全部61种编码方式的列表，按上面的六个分组排列；每种编码方式都有一个按钮，
   用来打开它在说明中的页面，“**恢复默认**”则重新开启最初的六种。
   结果的最后一行“**开启其他编码方式**”打开的也是这个列表。已开启的编码方式会保存在设备上。
3. 每个结果都有按钮：“**选项**”用于该编码方式自己的设置，此外还有复制按钮、下载按钮，
   以及把结果作为下一步输入的“**将此结果再次编码**”。
   “**全部复制**”会复制显示的所有结果，每行一个（`Base64: …`）。
   超过2万个字符的结果只显示开头部分；复制和下载得到的则是全部内容。
4. “**字符集**”决定在使用处理字节的编码方式之前，文本如何转换为字节，最初是UTF-8。
   “**字节顺序标记（BOM）**”会在文本前写入该字符集的标记，
   “**Windows换行符（CRLF）**”会把换行符按CR LF编码。
   字符集无法表示的字符不会被替换，而是在结果中指出是哪个字符。
5. 当“编码”标签页中的文本看起来已经是编码后的值时，会出现一行提示，指出它像是哪种编码方式，
   并附有“**解码**”。
6. 第二个标签页“**解码**”：粘贴编码后的值，或拖放文件。结果按可能性从高到低显示，第一个标为“**最有可能**”；
   “**可能性较低的结果**”“**未产生变化的编码方式**”和“**无法读取的编码方式**”可展开其余部分，
   最后一项还会说明出错原因：该编码方式不使用的字符及其位置、不匹配的校验和、不正确的填充。
   “**字符集**”决定解码得到的字节如何读作文本。
7. “**逐层解码到底**”会对最有可能的结果不断继续解码，直到不再有最有可能的结果为止。
   经过的步骤排成一行显示（先是“**输入**”，然后是各个编码方式），点击其中一个即可查看该步骤的结果。
   关闭开关时，结果上的“**将此结果再次解码**”会再解码一层。开关旁边的按钮会说明这个开关的作用。
8. 不是文本的结果会标为“**非文本**”，并显示其大小和以十六进制表示的开头字节；
   如果这些字节是已知类型的文件，还会指出是哪种类型。图片会显示预览。
   下载按钮会用该类型的扩展名保存这些字节。
9. 第三个标签页“**说明**”列出各类编码方式，并讲解从列表中所选的那一类；
   排在最前面的是“**什么是编码**”。在其他标签页中点击某个结果的名称，就会打开它的页面；
   页面上的“**在“编码”标签页中显示**”会开启该编码方式。

## 在页面中使用

```html
<script type="module" src="encoder-decoder.js"></script>
<encoder-decoder></encoder-decoder>
```

该元素没有自己特有的属性。

- 语言取自元素的`lang`，没有时取最近的祖先元素的`lang`（通常是`<html lang>`），并随之变化。
  只有在没有任何元素声明语言时，才使用浏览器的语言。支持的语言有`en` `ko` `ja` `zh-hans` `zh-hant` `id`
  `es`（西班牙）`es-419`（拉丁美洲）`fr` `pt`（葡萄牙）`pt-br`（巴西）`vi` `de` `it` `pl` `ru` `th` `ar` `nl`
  `sv` `tr` `hi`；`zh-TW`、`pt-BR`这样的标签会映射到对应的语言。
  在阿拉伯语中，工具从右到左排版，字节、数字和代码则保持从左到右。
- 浅色还是深色由CSS的`color-scheme`决定，默认跟随设备的设置。要跟随页面的深色模式，
  请为元素指定`color-scheme`：`encoder-decoder { color-scheme: inherit; }`会沿用页面的值，
  也可以在页面处于深色时使用`encoder-decoder { color-scheme: dark; }`。
  不支持`light-dark()`的浏览器（123之前的Chrome和Edge、120之前的Firefox、17.5之前的Safari）显示浅色配色。
- 元素会占满容器给它的宽度，宽度较窄时会重新排列。
- `localStorage`中只保存一项，即`encoder-decoder:preferences`：已开启的编码方式及其选项、字符集、
  字节顺序标记、换行符、上次使用的是“编码”标签页还是“解码”标签页，以及“逐层解码到底”。
  文本、文件名和结果都不会保存。
- 页面地址表明打开的是哪个标签页：`?tab=encode`、`?tab=decode`，或表示说明的`?tab=encodings`，
  加上`&encoding=base64`则表示某一种编码方式的页面，因此可以链接到说明中的某一页。
  没有`tab`时，打开上次使用的标签页。元素用`history.replaceState`写入这两个参数，其他参数保持原样。
  输入或粘贴的内容绝不会写入地址。
- 用户的操作会作为一个冒泡且composed的`encoder-decoder`事件发出。它的`detail`中只有类型和数字，
  不会有文本、文件名、结果或在选项中输入的值：

  | `detail.type` | 发送时机                                                                          | 其他字段                                                                                                                                                                       |
  | ------------- | --------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
  | `convert`     | 显示出结果时：文本在保持1.5秒不变后发送，文件则立即发送；同一输入不会连续发送两次 | `direction`（`encode` `decode`）、`method`（`text` `file`）、`count`（显示的结果数量）、`steps`（此前经过的步骤数），解码时还有`top`（最有可能的编码方式的id，没有则为`none`） |
  | `copy`        | 复制结果时                                                                        | `direction`、`encoding`（`base64`这样的id，或`all`；步骤的结果则为`step`）                                                                                                     |
  | `download`    | 把结果保存为文件时                                                                | `direction`、`encoding`                                                                                                                                                        |
  | `continue`    | 把结果作为下一步的输入时                                                          | `direction`、`encoding`、`steps`（之后的步骤数）                                                                                                                               |
  | `direction`   | 选择“编码”或“解码”标签页时                                                        | `direction`                                                                                                                                                                    |
  | `hint`        | 在“编码”标签页中，对看起来已经编码的文本改为解码时                                | `encoding`                                                                                                                                                                     |
  | `encoding`    | 开启或关闭编码方式时                                                              | `encoding`、`action`（`on` `off`）、`count`（之后开启的编码方式数量）                                                                                                          |
  | `option`      | 更改编码方式的选项时                                                              | `encoding`、`option`、`value`（所选的值；开关为`true`或`false`，需要输入的选项为`text`）                                                                                       |
  | `explain`     | 打开说明中的某一页时                                                              | `encoding`（id；总体介绍编码的页面则为`none`）、`placement`（`tab` `list` `row` `picker`）                                                                                     |
  | `setting`     | 更改设置时                                                                        | `setting`（`charset` `bom` `line_ending` `unwrap`）、`value`（字符集的id、`true`或`false`，或者`lf`或`crlf`）                                                                  |

  `EVENT`、`TAG`和`CoderEvent`类型均已导出。

自行构建时，可以给工具加上两个部分。`buttonRowItem()`返回一个Svelte组件，绘制在文本框下方那一行的末尾；
`footer()`返回的组件绘制在最底部。两者都会收到当前显示的语言（`{ language }`），并位于工具的影子根之内，
使用工具的配色：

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

`src/app/index.ts`不注册任何元素，因此子类可以使用`encoder-decoder`这个名称。
源码使用了`vite.config.ts`中设置的路径别名（`$domain`、`$data`、`$presentation`、`$ui`）；
编译这些源码的构建也需要同样的别名。

## 结构

```
src/
├── domain/         编码方式及其选项、每种编码方式如何编码和解码（codecs/）、字符集、识别粘贴的值的编码方式、判断文件的类型（无输入输出）
├── data/           负责转换的Web Worker、浏览器的压缩和文本解码器、文件、localStorage、剪贴板、页面的地址和语言
├── presentation/   界面要绘制的内容：结果及其状态、步骤、标签页、说明的页面和图解、事件、语言
├── ui/             界面（Svelte）、22种语言的界面文字（words/）、22种语言的说明（explain/）、图解
└── app/            <encoder-decoder>元素：index.ts是公开API，不注册任何元素；main.ts是打包入口
tests/              Vitest：每种编码方式在规范中的测试值、编码后再解码、字符集、编码方式的识别、界面文字和说明
scripts/            检查所有import都指向内层：ui → presentation → domain ← data
licenses/           HTML Standard实体名称的许可声明，以及顶部图标的许可证（CC BY-SA 4.0）
docs/               这些README
index.html          演示页面
```

只有`ui`和`app`导入Svelte；`npm run check`负责检查这一点。
每种语言的界面文字和说明都与英语有相同的键和占位符，每一份翻译后的说明也都保留英语说明中的数字、代码和结果；
这一点同样由类型检查和测试来保证。

## 限制

- 这些是编码，不是加密：任何人都能解码。这里没有哈希、签名和加密算法，也没有JSON Web Token：
  令牌的各个部分可以按Base64URL解码，但不做任何验证。
- 无法打开超过10 MB的文件，而且一次只读取一个文件。
- 识别粘贴的值的编码方式是一种判断：许多值可以按多种编码方式读取（`deadbeef`既是十六进制，也是Base64），
  因此工具会给各种读取结果排序并一起显示，而不是断定其中某一种。
- “逐层解码到底”只沿着最有可能的结果继续，并在8层后停止。
- 用错误的字符集解码并就此保存的文本不会被修复；字符集需要自行选择。
- Brotli如上所述取决于浏览器。不提供Zstandard和其他压缩方式。
- 旧式字符集是WHATWG Encoding Standard中的那些；遇到其中某个字符集无法表示的字符时，会失败而不是替换。

## 许可证

MIT，详见[LICENSE](../LICENSE)。
Svelte以及HTML Standard实体名称（CC BY 4.0）的许可证都在构建时生成的`THIRD_PARTY_LICENSES.txt`中；
后者的许可声明也收录在[`licenses/whatwg-html.txt`](../licenses/whatwg-html.txt)中。
顶部的图标采用 CC BY-SA 4.0 — 参见 [licenses/CC-BY-SA-4.0.txt](../licenses/CC-BY-SA-4.0.txt)。
