<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="Biểu tượng ứng dụng"></p>

<h1 align="center">Công cụ mã hóa và giải mã cho web</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white">
  <img alt="Svelte 5" src="https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/vi/services/encoder-decoder/">Trang web</a> · <a href="https://hobbyworker.me/vi/projects/encoder-decoder/">Blog</a> · <a href="mailto:support@hobbyworker.me">Liên hệ</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <b>Tiếng Việt</b> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

Một web component mã hóa văn bản hoặc tệp bằng nhiều kiểu mã hóa cùng lúc — ban đầu là Base64, Base64URL, thập
lục phân, mã hóa URL, thực thể HTML và chuỗi JavaScript, và bất kỳ kiểu nào trong số 61 kiểu mã hóa khi được
bật — đồng thời giải mã theo chiều ngược lại: dán một giá trị đã mã hóa, công cụ sẽ tìm ra kiểu mã hóa của nó và
hiện nội dung gốc. Giá trị được mã hóa nhiều lớp sẽ được giải mã từng lớp một, mỗi lớp là một bước có thể quay
lại. Mọi thứ diễn ra trong trình duyệt: văn bản, tệp và kết quả không bao giờ được gửi đi đâu.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="Công cụ mã hóa và giải mã ở thẻ “Mã hóa” với một câu đã được nhập vào: các kết quả Base64, Base64URL, thập lục phân, mã hóa URL, thực thể HTML và chuỗi JavaScript của câu đó, mỗi kết quả kèm các nút tùy chọn, sao chép, tải xuống và mã hóa tiếp">
  </picture>
</p>

| Nhóm                        | Kiểu mã hóa                                                                                                                                                                                                                             |
| --------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Base64 và các kiểu tương tự | Base64 · Base64URL · Base32 · Base32hex · Crockford Base32 · z-base-32 · Base45 · Base58 · Base58Check · Base36 · Base62 · Ascii85 · Z85 · Base85 (RFC 1924) · basE91 · Bech32 · Bech32m · uuencode · xxencode · Bảng chữ cái tùy chỉnh |
| Byte dưới dạng số           | Thập lục phân · Hex dump · Nhị phân · Bát phân · Byte thập phân · Điểm mã Unicode · Điểm mã thập phân                                                                                                                                   |
| URL và web                  | Mã hóa URL · Mã hóa URL (toàn bộ URL) · Mã hóa URL (mọi ký tự) · Mã hóa form · Chuỗi truy vấn · Thực thể HTML · Escape XML · Punycode · Tên miền quốc tế hóa · Data URI · Xác thực HTTP Basic · Tham số header HTTP · Tham số MIME      |
| Escape chuỗi                | Chuỗi JSON · Chuỗi JavaScript · Chuỗi Python · Bytes Python · Chuỗi Java và C# · Java .properties · Chuỗi C · Escape CSS · Escape %u · Biểu thức chính quy · Dấu nháy shell · Chuỗi SQL · Trường CSV                                    |
| Email                       | Quoted-Printable · MIME encoded-word · UTF-7 · UTF-7 sửa đổi cho IMAP                                                                                                                                                                   |
| Nén                         | gzip · zlib (deflate) · Raw deflate · Brotli                                                                                                                                                                                            |

- **Giải mã** — dán một giá trị vào, mọi kiểu mã hóa sẽ thử đọc nó. Các kết quả được xếp từ khả năng cao đến
  thấp, kết quả đầu tiên được gắn nhãn **Khả năng cao nhất** khi giá trị mang dấu hiệu của kiểu mã hóa đó và nội
  dung thu được trông có nghĩa; các kiểu mã hóa cho cùng một kết quả được hiện gộp thành một, còn những kết quả
  ít có khả năng, những kiểu mã hóa không làm thay đổi gì và những kiểu không đọc được — kèm lỗi gặp phải — thì
  được thu gọn lại.
- **Giải mã mọi lớp** — giá trị được mã hóa nhiều lớp (chẳng hạn một văn bản đã mã hóa URL nằm trong Base64) sẽ
  được giải mã đến cùng ngay khi nhập vào, tối đa 8 lớp. Mỗi lớp là một bước; nhấn vào một bước để xem kết quả
  của bước đó, và chuyển qua lại giữa các bước. Khi tắt công tắc, mỗi lần chỉ giải mã một lớp.
- **Các bước** — bất kỳ kết quả nào cũng có thể được dùng làm đầu vào tiếp theo, để mã hóa hoặc giải mã, nhờ đó
  một chuỗi như gzip, rồi Base64, rồi mã hóa URL được dựng lên từng bước một.
- **Tệp và byte** — có thể thả, dán hoặc chọn một tệp tối đa 10 MB thay cho văn bản. Kết quả giải mã không phải
  lúc nào cũng là văn bản: các byte được hiện kèm kích thước, các byte đầu ở dạng thập lục phân và loại tệp của
  chúng, hình ảnh thì có bản xem trước, và chúng được tải xuống với phần mở rộng của loại tệp đó.
- **Các bảng mã** — kiểu mã hóa làm việc với byte trước tiên chuyển văn bản thành byte, bằng UTF-8 hoặc bất kỳ
  bảng mã nào trong số 30 bảng mã (UTF-16, UTF-32, EUC-KR, Shift_JIS, GBK, Big5, windows-1252 và các bảng mã
  khác), kèm dấu thứ tự byte và xuống dòng kiểu Windows khi được yêu cầu. Các byte đã giải mã được đọc thành văn
  bản theo cùng bảng mã đó.
- **Tùy chọn** — hầu hết các kiểu mã hóa đều có tùy chọn riêng: phần đệm và độ dài dòng của Base64, bảng chữ cái
  của Base58, dấu phân cách và chữ hoa/thường của thập lục phân, escape tác động đến những ký tự nào, v.v.
- **Giải thích** — thẻ thứ ba giải thích các kiểu mã hóa, mỗi họ một trang: các thông tin cơ bản, hình minh họa
  do chính công cụ vẽ từ một văn bản mẫu, cách hoạt động, nơi được dùng và những điểm dễ nhầm lẫn.

<p align="center"><img src="../.github/decode.png" width="720" alt="Thẻ “Giải mã” với Giải mã mọi lớp đang bật và một giá trị Base64 đã được dán vào: các bước Đầu vào, Base64 và Mã hóa URL, cùng kết quả của bước cuối, chính là câu ban đầu"></p>

<p align="center"><img src="../.github/guide.png" width="720" alt="Thẻ “Giải thích” đang mở ở Base64: danh sách các trang ở bên trái, còn bên phải là bảng thông tin cơ bản — 64 ký tự, 3 byte thành 4 ký tự, RFC 4648 — nằm trên hình minh họa các byte và bit của một văn bản mẫu được gom lại thành các nhóm 6 bit cùng ký tự tương ứng"></p>

Mọi kiểu mã hóa đều được viết tại đây bằng TypeScript, không dùng thư viện, dựa theo đặc tả của nó, và được kiểm
thử với chính các giá trị kiểm thử của đặc tả cũng như bằng cách giải mã lại những gì nó đã mã hóa. Chỉ riêng
các kiểu nén là của trình duyệt (`CompressionStream`), còn tên các thực thể HTML lấy từ bảng của HTML Standard.

Công cụ hỗ trợ 22 ngôn ngữ — tiếng Anh, tiếng Hàn, tiếng Nhật, tiếng Trung (Giản thể và Phồn thể), tiếng Đức,
tiếng Tây Ban Nha (Tây Ban Nha và Mỹ Latinh), tiếng Pháp, tiếng Ý, tiếng Bồ Đào Nha (Bồ Đào Nha và Brazil),
tiếng Hà Lan, tiếng Thụy Điển, tiếng Ba Lan, tiếng Nga, tiếng Thổ Nhĩ Kỳ, tiếng Ả Rập, tiếng Hindi, tiếng Thái,
tiếng Indonesia và tiếng Việt — và hiển thị theo ngôn ngữ của trang chứa nó. Với các ngôn ngữ khác, công cụ hiển
thị bằng tiếng Anh. Màu sắc theo thiết lập sáng hoặc tối của thiết bị, hoặc theo thiết lập của chính trang khi
trang truyền thiết lập đó cho công cụ.

Mã nguồn trong kho này được cấp phép MIT. Biểu tượng ở đầu trang chỉ để minh họa: biểu tượng này không thuộc
phạm vi giấy phép MIT mà được cấp phép CC BY-SA 4.0
([`licenses/CC-BY-SA-4.0.txt`](../licenses/CC-BY-SA-4.0.txt)), và không có trong các bản build từ kho này.

## Dùng thử

Công cụ mã hóa và giải mã chạy trên [hobbyworker.me](https://hobbyworker.me/vi/services/encoder-decoder/), với
đủ 22 ngôn ngữ.

## Yêu cầu

- Trình duyệt phiên bản mới: Chrome hoặc Edge 117 trở lên, Safari 16.4 trở lên, Firefox 114 trở lên.
- Brotli cần trình duyệt có `CompressionStream` hỗ trợ Brotli — tại thời điểm viết tài liệu này là Firefox 147
  và Safari 18.4, không gồm Chrome hay Edge. Ba kiểu nén còn lại chạy được trên mọi trình duyệt nêu trên.
- Không kết nối tới đâu cả: công cụ không gửi yêu cầu nào ngoài việc tải các tệp của chính nó. Content Security
  Policy phải cho phép các tệp đó (`script-src 'self'`), worker (`worker-src 'self'`, hoặc `script-src` nếu
  không đặt `worker-src`), các style mà phần tử đặt vào shadow root của chính nó (`style-src 'unsafe-inline'`)
  và, để xem trước hình ảnh đã giải mã, `img-src blob:`.

## Build

```sh
npm install
npm run dev     # trang demo ở cổng 5188, có nút chuyển ngôn ngữ, chủ đề và chiều rộng
npm test        # kiểm thử đơn vị (Vitest)
npm run build   # dist/encoder-decoder.js, các chunk của nó và THIRD_PARTY_LICENSES.txt
```

Việc build và kiểm thử đã được kiểm tra với Node.js 24.

`dist/encoder-decoder.js` là một ES module có kèm Svelte và đăng ký `<encoder-decoder>` khi được tải. Bên cạnh
nó là các chunk, được tải khi cần: worker thực hiện việc chuyển đổi (`encoder-decoder-worker-….js`), phần giải
thích bằng tiếng Anh (`encoder-decoder-en-….js`), và với mỗi ngôn ngữ khác là chuỗi giao diện cùng phần giải
thích của ngôn ngữ đó (hai tệp có tên `encoder-decoder-ko-….js`). Hãy để tất cả trong cùng một thư mục, và phát
hành `THIRD_PARTY_LICENSES.txt` cùng với chúng.

## Cách dùng

1. **Mã hóa**, thẻ đầu tiên: nhập hoặc dán văn bản, các giá trị đã mã hóa sẽ hiện ra ngay khi bạn nhập, mỗi kiểu
   mã hóa đang bật một dòng. Hoặc thả một tệp vào ô văn bản, dán tệp, hay nhấn **Chọn tệp**: ô văn bản chuyển
   thành khung thông tin của tệp đó, và **Bỏ tệp** đưa ô văn bản trở lại. Văn bản dài hơn 50.000 ký tự thì quá
   dài để hiển thị: ô văn bản chuyển thành khung ghi kích thước của văn bản, toàn bộ văn bản vẫn được chuyển đổi
   như thường, và **Xóa văn bản** đưa ô văn bản trống trở lại.
2. **Chọn kiểu mã hóa** mở danh sách đủ 61 kiểu mã hóa, chia theo sáu nhóm ở trên; mỗi kiểu có một nút mở trang
   của nó trong phần giải thích, và **Khôi phục mặc định** bật lại sáu kiểu ban đầu. Dòng cuối của danh sách kết
   quả, **Bật kiểu mã hóa khác**, cũng mở danh sách này. Các kiểu mã hóa đang bật được ghi nhớ trên thiết bị.
3. Mỗi kết quả có các nút: **Tùy chọn** cho các thiết lập riêng của kiểu mã hóa đó, một nút sao chép, một nút
   tải xuống, và **Mã hóa tiếp kết quả này**, dùng kết quả làm đầu vào cho bước tiếp theo. **Sao chép tất cả**
   sao chép mọi kết quả đang hiển thị, mỗi kết quả một dòng (`Base64: …`). Kết quả dài hơn 20.000 ký tự chỉ hiện
   phần đầu; sao chép và tải xuống vẫn lấy được toàn bộ.
4. **Bảng mã** quy định cách văn bản được chuyển thành byte trước một kiểu mã hóa làm việc với byte — ban đầu là
   UTF-8. **Dấu thứ tự byte (BOM)** ghi dấu của bảng mã vào trước văn bản, còn
   **Xuống dòng kiểu Windows (CRLF)** mã hóa các dấu xuống dòng thành CR LF. Ký tự mà bảng mã không thể biểu
   diễn sẽ được nêu tên trong kết quả thay vì bị thay thế.
5. Khi văn bản ở thẻ “Mã hóa” trông như đã được mã hóa sẵn, một dòng sẽ cho biết nó giống kiểu mã hóa nào, kèm
   **Giải mã**.
6. **Giải mã**, thẻ thứ hai: dán một giá trị đã mã hóa, hoặc thả một tệp. Các kết quả hiện ra theo thứ tự từ khả
   năng cao đến thấp, kết quả đầu tiên được gắn nhãn **Khả năng cao nhất**; **Kết quả ít có khả năng**,
   **Kiểu mã hóa không làm thay đổi gì** và **Kiểu mã hóa không đọc được** mở phần còn lại, riêng mục cuối kèm
   lỗi gặp phải — một ký tự mà kiểu mã hóa đó không dùng và vị trí của nó, checksum không khớp, phần đệm không
   đúng. **Bảng mã** quy định cách các byte đã giải mã được đọc thành văn bản.
7. **Giải mã mọi lớp** tiếp tục giải mã kết quả có khả năng cao nhất cho đến khi không còn kết quả nào như vậy.
   Các bước đã đi qua hiện thành một hàng — **Đầu vào**, rồi đến từng kiểu mã hóa — và nhấn vào một bước sẽ hiện
   kết quả của bước đó. Khi tắt công tắc, **Giải mã tiếp kết quả này** trên một kết quả sẽ giải mã thêm một lớp.
   Nút bên cạnh công tắc cho biết công tắc này làm gì.
8. Kết quả không phải là văn bản sẽ ghi **Không phải văn bản**, kèm kích thước, các byte đầu ở dạng thập lục
   phân và, khi các byte thuộc một loại tệp đã biết, loại tệp đó; hình ảnh thì có bản xem trước. Nút tải xuống
   lưu các byte với phần mở rộng của loại tệp đó.
9. **Giải thích**, thẻ thứ ba, liệt kê các họ kiểu mã hóa và giải thích họ được chọn trong danh sách;
   **Mã hóa (encoding) là gì** nằm đầu tiên. Ở các thẻ khác, tên của một kết quả mở trang của nó, và
   **Hiện trong thẻ “Mã hóa”** trên một trang sẽ bật kiểu mã hóa đó.

## Dùng trong trang web

```html
<script type="module" src="encoder-decoder.js"></script>
<encoder-decoder></encoder-decoder>
```

Phần tử không có thuộc tính riêng nào.

- Ngôn ngữ là `lang` của phần tử hoặc của phần tử tổ tiên gần nhất — thường là `<html lang>` — và thay đổi theo
  nó. Chỉ khi không phần tử nào khai báo ngôn ngữ thì ngôn ngữ của trình duyệt mới được dùng. Các ngôn ngữ là
  `en` `ko` `ja` `zh-hans` `zh-hant` `id` `es` (Tây Ban Nha) `es-419` (Mỹ Latinh) `fr` `pt` (Bồ Đào Nha) `pt-br`
  (Brazil) `vi` `de` `it` `pl` `ru` `th` `ar` `nl` `sv` `tr` `hi`; các thẻ ngôn ngữ như `zh-TW` hay `pt-BR` được
  ánh xạ sang ngôn ngữ tương ứng. Với tiếng Ả Rập, công cụ được bố trí từ phải sang trái, còn byte, chữ số và
  code vẫn giữ chiều từ trái sang phải.
- Sáng hay tối là do `color-scheme` của CSS quyết định, mặc định theo thiết lập của thiết bị. Để theo chế độ tối
  của trang, hãy đặt `color-scheme` cho phần tử: `encoder-decoder { color-scheme: inherit; }` lấy giá trị của
  trang, hoặc `encoder-decoder { color-scheme: dark; }` trong lúc trang đang ở chế độ tối. Các trình duyệt không
  có `light-dark()` (Chrome và Edge trước 123, Firefox trước 120, Safari trước 17.5) hiển thị màu sáng.
- Phần tử lấp đầy chiều rộng mà phần tử chứa nó cấp cho và tự sắp xếp lại khi chiều rộng đó hẹp.
- `localStorage` lưu một mục duy nhất, `encoder-decoder:preferences`: các kiểu mã hóa đang bật, tùy chọn của
  chúng, bảng mã, dấu thứ tự byte, kiểu xuống dòng, thẻ “Mã hóa” hay thẻ “Giải mã” được dùng lần cuối, và Giải
  mã mọi lớp. Văn bản, tên tệp và kết quả không bao giờ được lưu.
- Địa chỉ trang cho biết thẻ nào đang mở: `?tab=encode`, `?tab=decode`, hoặc `?tab=encodings` cho phần giải
  thích, kèm `&encoding=base64` cho trang của một kiểu mã hóa, nhờ đó có thể liên kết tới một trang của phần
  giải thích. Khi không có `tab`, thẻ được dùng lần cuối sẽ mở. Phần tử ghi hai tham số này bằng
  `history.replaceState` và giữ nguyên mọi tham số khác. Nội dung được nhập hoặc dán không bao giờ được đưa vào
  địa chỉ.
- Thao tác của người dùng được phát ra dưới dạng sự kiện `encoder-decoder` có bubbling và composed. `detail` của
  nó chứa loại và con số, không bao giờ chứa văn bản, tên tệp, kết quả hay giá trị được nhập vào một tùy chọn:

  | `detail.type` | Được gửi                                                                                                                                                                | Các trường khác                                                                                                                                                                                                |
  | ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | `convert`     | khi các kết quả được hiển thị — với văn bản là sau khi văn bản giữ nguyên trong 1.5 giây, với tệp là ngay lập tức; không bao giờ hai lần liên tiếp cho cùng một đầu vào | `direction` (`encode` `decode`), `method` (`text` `file`), `count` — số kết quả được hiển thị, `steps` — số bước đã đi qua trước đó, `top` — khi giải mã, id của kiểu mã hóa có khả năng cao nhất, hoặc `none` |
  | `copy`        | khi một kết quả được sao chép                                                                                                                                           | `direction`, `encoding` (một id như `base64`, hoặc `all`, hoặc `step` với kết quả của một bước)                                                                                                                |
  | `download`    | khi một kết quả được lưu thành tệp                                                                                                                                      | `direction`, `encoding`                                                                                                                                                                                        |
  | `continue`    | khi một kết quả được dùng làm đầu vào cho bước tiếp theo                                                                                                                | `direction`, `encoding`, `steps` — số bước có sau đó                                                                                                                                                           |
  | `direction`   | khi thẻ “Mã hóa” hoặc thẻ “Giải mã” được chọn                                                                                                                           | `direction`                                                                                                                                                                                                    |
  | `hint`        | khi văn bản ở thẻ “Mã hóa” trông như đã được mã hóa và được đem giải mã thay vì mã hóa                                                                                  | `encoding`                                                                                                                                                                                                     |
  | `encoding`    | khi một kiểu mã hóa được bật hoặc tắt                                                                                                                                   | `encoding`, `action` (`on` `off`), `count` — số kiểu mã hóa đang bật sau đó                                                                                                                                    |
  | `option`      | khi một tùy chọn của kiểu mã hóa được thay đổi                                                                                                                          | `encoding`, `option`, `value` — lựa chọn đã chọn, `true` hoặc `false` với công tắc, và `text` với tùy chọn dạng nhập                                                                                           |
  | `explain`     | khi một trang của phần giải thích được mở                                                                                                                               | `encoding` (một id, hoặc `none` với trang nói về mã hóa nói chung), `placement` (`tab` `list` `row` `picker`)                                                                                                  |
  | `setting`     | khi một thiết lập được thay đổi                                                                                                                                         | `setting` (`charset` `bom` `line_ending` `unwrap`), `value` — id của bảng mã, `true` hoặc `false`, hoặc `lf` hoặc `crlf`                                                                                       |

  `EVENT`, `TAG` và kiểu `CoderEvent` được export.

Một bản build riêng có thể thêm hai phần vào công cụ. `buttonRowItem()` trả về một component Svelte được vẽ ở
cuối hàng bên dưới ô văn bản, còn `footer()` trả về một component được vẽ ở dưới cùng; mỗi component nhận ngôn
ngữ đang hiển thị (`{ language }`) và nằm bên trong shadow root của công cụ, dùng màu của công cụ:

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

`src/app/index.ts` không đăng ký gì, nên lớp con có thể lấy tên `encoder-decoder`. Mã nguồn được viết với các
alias đường dẫn đặt trong `vite.config.ts` (`$domain`, `$data`, `$presentation`, `$ui`); bản build biên dịch mã
nguồn này cũng cần các alias đó.

## Cấu trúc

```
src/
├── domain/         các kiểu mã hóa và tùy chọn của chúng, cách mỗi kiểu mã hóa và giải mã (codecs/), các bảng mã, tìm kiểu mã hóa của giá trị được dán, nhận biết loại tệp (không có nhập xuất)
├── data/           Web Worker thực hiện việc chuyển đổi, chức năng nén và bộ giải mã văn bản của trình duyệt, tệp, localStorage, clipboard, địa chỉ và ngôn ngữ của trang
├── presentation/   những gì giao diện vẽ: các kết quả và trạng thái của chúng, các bước, các thẻ, các trang và hình minh họa của phần giải thích, các sự kiện, ngôn ngữ
├── ui/             giao diện (Svelte), chuỗi giao diện bằng 22 ngôn ngữ (words/), phần giải thích bằng 22 ngôn ngữ (explain/), các hình minh họa
└── app/            phần tử <encoder-decoder> — index.ts là API công khai và không đăng ký gì, main.ts là điểm vào của bundle
tests/              Vitest — giá trị kiểm thử của các đặc tả cho mọi kiểu mã hóa, mã hóa rồi giải mã lại, các bảng mã, tìm kiểu mã hóa, chuỗi giao diện và phần giải thích
scripts/            kiểm tra rằng mọi import đều hướng vào trong: ui → presentation → domain ← data
licenses/           thông báo về tên các thực thể của HTML Standard và giấy phép của biểu tượng ở đầu trang (CC BY-SA 4.0)
docs/               các README này
index.html          trang demo
```

Chỉ `ui` và `app` import Svelte; `npm run check` đảm bảo điều đó. Chuỗi giao diện và phần giải thích của mọi
ngôn ngữ có cùng khóa và placeholder với tiếng Anh, và phần giải thích đã dịch nào cũng giữ nguyên các con số,
code và kết quả của bản tiếng Anh; trình kiểm tra kiểu và các bài kiểm thử cũng đảm bảo điều này.

## Hạn chế

- Đây là mã hóa (encoding), không phải mã hóa bảo mật (encryption): ai cũng giải mã được. Hàm băm, chữ ký số và
  mật mã không có ở đây, JSON Web Token cũng vậy — các phần của một token có thể được giải mã dưới dạng
  Base64URL, nhưng không có gì được xác minh.
- Không thể mở tệp lớn hơn 10 MB, và mỗi lần chỉ đọc một tệp.
- Việc tìm kiểu mã hóa của một giá trị được dán là một phán đoán: nhiều giá trị đọc được theo vài kiểu mã hóa
  (`deadbeef` vừa là thập lục phân vừa là Base64), nên các kết quả được xếp hạng và hiển thị cùng nhau thay vì
  khẳng định một kết quả duy nhất.
- Giải mã mọi lớp chỉ đi theo kết quả có khả năng cao nhất, và dừng lại sau 8 lớp.
- Văn bản đã bị giải mã bằng sai bảng mã rồi lưu lại như vậy sẽ không được sửa; phải tự chọn bảng mã.
- Brotli phụ thuộc vào trình duyệt, như đã nêu ở trên. Zstandard và các kiểu nén khác không được hỗ trợ.
- Các bảng mã cũ là những bảng mã của WHATWG Encoding Standard; ký tự mà một bảng mã trong số đó không thể biểu
  diễn sẽ gây lỗi thay vì bị thay thế.

## Giấy phép

MIT — xem [LICENSE](../LICENSE). Giấy phép của Svelte và của tên các thực thể trong HTML Standard (CC BY 4.0)
nằm trong `THIRD_PARTY_LICENSES.txt`, do quá trình build ghi ra; thông báo về tên các thực thể đó cũng có trong
[`licenses/whatwg-html.txt`](../licenses/whatwg-html.txt).
Biểu tượng ở đầu trang: CC BY-SA 4.0 — xem [licenses/CC-BY-SA-4.0.txt](../licenses/CC-BY-SA-4.0.txt).
