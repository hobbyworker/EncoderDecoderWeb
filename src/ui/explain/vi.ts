import type { Explanation } from "./table";

export const vi: Explanation = {
    labels: {
        list: "Các trang giải thích",
        facts: "Tóm tắt nhanh",
        diagram: "Minh họa",
        how: "Cách hoạt động",
        compare: "So sánh",
        encoding: "Kiểu mã hóa",
        uses: "Dùng ở đâu",
        pitfalls: "Dễ nhầm lẫn",
        members: "Các kiểu mã hóa trong nhóm này",
        examples:
            "Ví dụ dưới mỗi kiểu mã hóa là văn bản mẫu ở trên, được mã hóa với cài đặt mặc định. Các kiểu mã hóa làm việc với byte sẽ chuyển văn bản thành byte UTF-8 trước. Hình minh họa và các ví dụ đều được tính ngay trên trang này.",
        bytes: "{size} byte — hiển thị ở dạng thập lục phân",
        useIt: "Hiện trong thẻ “Mã hóa”",
        kinds: {
            bytes: "Làm việc với byte",
            text: "Làm việc với ký tự",
            compression: "Nén",
        },
        drawing: {
            sample: "Văn bản mẫu",
            bytes: "Byte",
            bits: "Bit",
            groups: "Nhóm {width} bit",
            value: "Giá trị",
            letter: "Ký tự",
            block: "Khối {index}/{total}",
            skipped: "Bỏ qua {count} khối ở giữa, làm tương tự",
            filled: "Các bit 0 được thêm vào",
            padding: "Ký tự đệm",
            parts: {
                hrp: "Phần người đọc được",
                separator: "Dấu phân cách",
                data: "Dữ liệu",
                checksum: "Checksum",
                header: "Dòng begin",
                length: "Ký tự độ dài",
                end: "Các dòng kết thúc",
            },
            whole: "Toàn bộ {count} byte",
            first: "4 byte đầu",
            number: "Dưới dạng một số (thập phân)",
            digits: "Các chữ số cơ số {base} và ký tự tương ứng",
            char: "Ký tự",
            codepoint: "Điểm mã",
            utf8: "Byte UTF-8",
            unchanged: "Ký tự không kiểu mã hóa nào thay đổi",
            failed: "Không biểu diễn được",
            basic: "Ký tự ASCII",
            others: "Ký tự khác",
            delimiter: "Dấu phân định",
            tail: "Vị trí và giá trị của các ký tự còn lại",
            prefix: "Tiền tố IDNA",
            input: "Trước khi nén",
            once: "Mẫu một lần — {size} byte",
            repeated: "Mẫu lặp lại {count} lần — {size} byte",
            size: "{size} byte",
            unsupported: "Trình duyệt này không hỗ trợ",
        },
    },
    overview: {
        title: "Mã hóa (encoding) là gì",
        intro: [
            "Mã hóa là viết dữ liệu sang một dạng khác theo quy tắc cố định. Quy tắc được công khai, nên ai cũng có thể chuyển ngược lại (giải mã). Mã hóa không che giấu hay bảo vệ gì cả — mật khẩu hay token đã chuyển sang Base64 không hề được bảo vệ.",
            "Cần mã hóa vì mỗi nơi dữ liệu đi qua chỉ cho phép một số ký tự nhất định. URL không chứa được nguyên dạng dấu cách hay chữ Hàn, HTML hiểu < là phần mở đầu của thẻ, còn email kiểu cũ chỉ truyền được ký tự 7 bit. Mã hóa bọc dữ liệu lại để nó đi qua được những nơi như vậy, và bên nhận giải mã để lấy lại dữ liệu gốc.",
        ],
        kindsTitle: "Ba loại",
        kinds: {
            bytes: "Base64, thập lục phân, mã hóa URL và Quoted-Printable làm việc với byte. Văn bản bạn nhập trước tiên được bảng mã chuyển thành byte, rồi các byte đó mới được mã hóa. Vì vậy bảng mã khác sẽ cho kết quả khác — chữ Hàn “안” là ba byte trong UTF-8, EC 95 88, và hai byte trong EUC-KR, BE C8. Kết quả giải mã cũng là byte, và có thể không phải văn bản (hình ảnh, dữ liệu nén).",
            text: "Thực thể HTML, escape chuỗi của các ngôn ngữ lập trình, Punycode và điểm mã làm việc với ký tự. Chúng viết ký tự sang dạng khác mà không qua byte, nên bảng mã không ảnh hưởng — “안” (U+C548) có thể viết là &#xC548; hoặc &#50504; trong HTML, và \\uC548 trong chuỗi JSON.",
            compression:
                "gzip, deflate và Brotli nén byte thành ít byte hơn. Kết quả là byte chứ không phải văn bản, nên muốn đưa nó vào nơi chỉ nhận văn bản thì cần thêm một lần mã hóa nữa, như Base64.",
        },
        adviceTitle: "Nên dùng kiểu nào",
        advice: {
            url: {
                title: "Đưa văn bản vào một phần của URL",
                text: "Văn bản nằm trong URL, như từ khóa tìm kiếm hay giá trị tham số, cần mã hóa URL. Dấu cách, chữ Hàn và các ký tự có nghĩa trong URL như & = ? / đều thành %XX.",
            },
            binary: {
                title: "Đưa dữ liệu nhị phân vào nơi chỉ nhận văn bản",
                text: "Để đưa dữ liệu nhị phân như hình ảnh hay khóa vào JSON, XML, email hoặc tệp cấu hình, lựa chọn thông thường là Base64. Kích thước tăng lên khoảng 4/3.",
            },
            address: {
                title: "Đưa dữ liệu nhị phân vào URL hoặc tên tệp",
                text: "Base64URL dùng - và _ thay cho + và /, nên đưa thẳng vào URL và tên tệp được. JWT dùng dạng này.",
            },
            html: {
                title: "Hiển thị nguyên văn bản trong HTML",
                text: 'Các ký tự như < > & " khi chuyển thành thực thể HTML sẽ hiển thị đúng như chính chúng, thay vì bị hiểu là thẻ.',
            },
            code: {
                title: "Đưa văn bản vào chuỗi trong code hoặc JSON",
                text: "Dấu nháy, dấu gạch chéo ngược và dấu xuống dòng được viết thành escape của ngôn ngữ đó. Quy tắc mỗi ngôn ngữ hơi khác nhau, nên hãy chọn đúng ngôn ngữ bạn đang viết.",
            },
            people: {
                title: "Đọc và so sánh byte",
                text: "Thập lục phân viết mỗi byte thành hai ký tự, dễ đọc và dễ so sánh. Hex dump còn hiện offset và ký tự bên cạnh.",
            },
            size: {
                title: "Làm dữ liệu nhỏ lại",
                text: "Nén hiệu quả nhất với dữ liệu dài có nhiều lặp lại. Văn bản ngắn thậm chí có thể to ra vì phần đầu. Kết quả là byte, nên muốn gửi dưới dạng văn bản thì phải qua Base64.",
            },
        },
        notTitle: "Những gì không phải mã hóa",
        not: [
            "Hàm băm (như SHA-256) tạo ra dấu vân tay của dữ liệu. Không có cách nào đi ngược từ dấu vân tay về dữ liệu, nên không có giải mã.",
            "Mã hóa bảo mật (encryption) biến đổi dữ liệu để chỉ người có khóa mới chuyển ngược lại được. Còn mã hóa (encoding) thì ai cũng chuyển ngược lại được, không cần khóa.",
        ],
    },
    families: {
        base64: {
            title: "Base64",
            text: {
                summary: [
                    "Base64 viết byte bằng 64 ký tự: A–Z, a–z, 0–9, + và /. Nó cho phép mọi byte đi qua những nơi chỉ nhận văn bản — email, JSON, URL — và là kiểu mã hóa byte được dùng rộng rãi nhất. Tiêu chuẩn của nó là RFC 4648.",
                    "64 là 2⁶, nên mỗi ký tự mang đúng 6 bit. Ba byte (24 bit) thành bốn ký tự, nên kích thước tăng lên khoảng 4/3.",
                ],
                facts: [
                    { label: "Ký tự", value: "64 ký tự A–Z · a–z · 0–9 · + · /, phần đệm =" },
                    { label: "Khối", value: "3 byte (24 bit) → 4 ký tự" },
                    { label: "Kích thước", value: "n byte → 4 × ⌈n ÷ 3⌉ ký tự, khoảng 1,33×" },
                    { label: "Tiêu chuẩn", value: "RFC 4648 (2006)" },
                ],
                diagram:
                    "Khối 3 byte đầu tiên và cuối cùng trong các byte UTF-8 của văn bản mẫu. 24 bit được chia thành bốn nhóm 6 bit, và mỗi giá trị (0–63) chọn một ký tự. Khi khối cuối không đủ 3 byte, các bit 0 được thêm vào (phần gạch chéo) để tạo ký tự, và dấu = lấp cho đủ bốn ký tự.",
                how: [
                    {
                        title: "Lấy từng 3 byte",
                        text: "Gom các byte thành từng nhóm ba (24 bit) từ đầu.",
                    },
                    {
                        title: "Chia thành 6 bit",
                        text: "Chia 24 bit thành bốn nhóm 6 bit. Sáu bit là một số 0–63.",
                    },
                    {
                        title: "Chuyển thành ký tự",
                        text: "0–25 thành A–Z, 26–51 thành a–z, 52–61 thành 0–9, 62 thành + và 63 thành /. Ví dụ: foo là 66 6F 6F → 011001 100110 111101 101111 → 25 · 38 · 61 · 47 → Zm9v.",
                    },
                    {
                        title: "Đệm phần cuối",
                        text: "Nếu khối cuối là 1 byte, == theo sau hai ký tự; nếu là 2 byte, = theo sau ba ký tự, cho đủ bốn ký tự. f là Zg==, fo là Zm8=.",
                    },
                    {
                        title: "Xuống dòng",
                        text: "Email (MIME) giữ mỗi dòng không quá 76 ký tự (RFC 2045), còn tệp chứng chỉ và khóa (PEM) xuống dòng sau mỗi 64 ký tự (RFC 7468). Cài đặt “Độ dài dòng” chọn điều này. Khi giải mã, dấu xuống dòng và dấu cách được bỏ qua.",
                    },
                ],
                compare: {
                    columns: ["Ký tự 62 · 63", "Phần đệm =", "Phía trước"],
                    rows: {
                        base64: ["+ /", "Có thêm", "Không"],
                        base64url: ["- _", "Mặc định bỏ đi", "Không"],
                        "data-uri": ["+ /", "Có thêm", "data:…;base64,"],
                        "basic-auth": ["+ /", "Có thêm", "Basic"],
                    },
                },
                uses: "Tệp đính kèm email (MIME), chứng chỉ và khóa (PEM), hình ảnh đặt thẳng vào HTML hoặc CSS (data: URI), xác thực HTTP Basic, JWT (Base64URL), và dữ liệu nhị phân trong JSON hoặc tệp cấu hình.",
                pitfalls: [
                    "Base64 không phải mã hóa bảo mật. Tên người dùng và mật khẩu của xác thực Basic chỉ được viết bằng Base64, nên ai cũng đọc được — chỉ gửi chúng qua HTTPS.",
                    "Base64 và Base64URL chỉ khác nhau ở ký tự 62 và 63 (+ / và - _). Đưa dạng này vào bộ giải mã của dạng kia sẽ thất bại tại ký tự đó.",
                    "Dấu = ở cuối là phần đệm giúp độ dài khớp. Base64URL thường bỏ nó đi (JWT cũng vậy). Công cụ này đọc được cả khi có lẫn khi không có =.",
                    "Văn bản chuyển sang Base64 phụ thuộc vào bảng mã. “안녕” (tiếng Hàn nghĩa là “xin chào”) là 7JWI64WV trong UTF-8 và vsiz5w== trong EUC-KR. Nếu văn bản giải mã ra bị lỗi ký tự, hãy thử bảng mã khác.",
                    "Hàm btoa() của trình duyệt báo lỗi với ký tự ngoài Latin-1 (như chữ Hàn). Phải chuyển văn bản thành byte UTF-8 trước.",
                ],
                notes: {
                    base64: "Bảng chữ cái chuẩn của RFC 4648 §4. Thêm phần đệm =, và cho chọn độ dài dòng (MIME 76 ký tự, PEM 64).",
                    base64url:
                        "RFC 4648 §5. Dùng - _ thay cho + / nên đưa thẳng vào URL và tên tệp được. Mặc định bỏ phần đệm.",
                    "data-uri":
                        "RFC 2397. Đưa cả một tệp vào một URL, theo dạng data:…;base64,…. Đặt thẳng được vào <img src> của HTML hoặc vào CSS.",
                    "basic-auth":
                        "RFC 7617. Header xác thực HTTP viết user:password bằng Base64. Chuyển nguyên văn bản bạn nhập sang Base64 và thêm Basic phía trước.",
                },
            },
        },
        base32: {
            title: "Base32",
            text: {
                summary: [
                    "Base32 viết byte bằng 32 ký tự. Bộ chuẩn chỉ gồm chữ hoa A–Z và chữ số 2–7, nên vẫn nguyên vẹn ở những nơi không phân biệt chữ hoa/thường, và dễ đọc to hay chép tay hơn Base64. Đổi lại, mỗi ký tự chỉ mang 5 bit, nên kết quả dài khoảng 1,6 lần bản gốc.",
                    "RFC 4648 định nghĩa bảng chữ cái chuẩn (§6) và Base32hex (§7), bắt đầu bằng 0–9 để khi sắp xếp, kết quả vẫn giữ thứ tự của byte gốc. Crockford Base32 và z-base-32, vốn bỏ đi các ký tự dễ nhầm, là những biến thể được tạo riêng cho con người.",
                ],
                facts: [
                    { label: "Ký tự", value: "32 ký tự A–Z · 2–7, phần đệm =" },
                    { label: "Khối", value: "5 byte (40 bit) → 8 ký tự" },
                    { label: "Kích thước", value: "n byte → 8 × ⌈n ÷ 5⌉ ký tự, khoảng 1,6×" },
                    { label: "Chữ hoa/thường", value: "Bỏ qua khi đọc" },
                    { label: "Tiêu chuẩn", value: "RFC 4648 §6 · §7 (2006)" },
                ],
                diagram:
                    "Khối 5 byte đầu tiên và cuối cùng trong các byte của văn bản mẫu. 40 bit được chia thành tám nhóm 5 bit, và mỗi giá trị (0–31) chọn một ký tự. Khi khối cuối không đủ, các bit 0 được thêm vào để tạo ký tự, và dấu = lấp cho đủ tám ký tự.",
                how: [
                    {
                        title: "Lấy từng 5 byte",
                        text: "40 là số nhỏ nhất chia hết cho cả 8 và 5, nên 5 byte tạo đúng tám ký tự.",
                    },
                    {
                        title: "Chia thành 5 bit",
                        text: "Chia 40 bit thành tám nhóm 5 bit. Năm bit là một số 0–31.",
                    },
                    {
                        title: "Chuyển thành ký tự",
                        text: "Bảng chuẩn viết 0–25 là A–Z và 26–31 là 2–7. Base32hex viết 0–9 là 0–9 và 10–31 là A–V.",
                    },
                    {
                        title: "Đệm phần cuối",
                        text: "Nếu khối cuối là 1, 2, 3 hoặc 4 byte, thì 6, 4, 3 hoặc 1 dấu = theo sau 2, 4, 5 hoặc 7 ký tự, cho đủ tám ký tự. f là MY======.",
                    },
                    {
                        title: "Khi đọc",
                        text: "Chữ hoa và chữ thường được coi như nhau, dấu cách và dấu xuống dòng được bỏ qua. Không có = vẫn đọc được.",
                    },
                ],
                compare: {
                    columns: ["Ký tự", "Phần đệm", "Khác biệt"],
                    rows: {
                        base32: ["A–Z 2–7", "=", "Chuẩn"],
                        base32hex: ["0–9 A–V", "=", "Kết quả sau khi sắp xếp giữ thứ tự của byte gốc"],
                        "base32-crockford": [
                            "0–9 và A–Z, trừ I L O U",
                            "Không",
                            "Đọc O là 0, I và L là 1, và bỏ qua -",
                        ],
                        zbase32: [
                            "Chữ thường và chữ số, trừ 0 l v 2",
                            "Không",
                            "Sắp xếp lại để các ký tự dễ đọc nằm ở chỗ xuất hiện nhiều nhất",
                        ],
                    },
                },
                uses: "Khóa bí mật đưa vào ứng dụng xác thực hai yếu tố (OTP) — khóa bí mật trong URI otpauth:// là Base32. Bản ghi NSEC3 trong DNSSEC (Base32hex), tên tệp ở nơi không phân biệt chữ hoa/thường, mã để người ta đọc to hoặc chép tay.",
                pitfalls: [
                    "Base32 và Base32hex có bảng chữ cái khác nhau và không đọc được của nhau. Cùng các byte đó sẽ thành 5SKY… và TIAO… (xem ví dụ bên dưới).",
                    "Khóa bí mật OTP được viết không có = (định dạng URI khóa của Google Authenticator yêu cầu bỏ nó đi). Nhiều ứng dụng hiển thị chúng theo nhóm bốn ký tự — công cụ này bỏ qua dấu cách và đọc được khi không có =.",
                    "Công cụ này không thêm cũng không đọc ký tự kiểm tra của Crockford Base32 (* ~ $ = U).",
                    "z-base-32 chỉ dùng chữ thường. Viết bằng chữ hoa sẽ không đọc được.",
                ],
                notes: {
                    base32: "Bảng chữ cái chuẩn của RFC 4648 §6. Thêm phần đệm =, có thể bỏ đi bằng “Phần đệm (=)”.",
                    base32hex: "RFC 4648 §7. Dùng 0–9 và A–V, nên kết quả sau khi sắp xếp giữ thứ tự của byte gốc.",
                    "base32-crockford":
                        "Bảng chữ cái của Douglas Crockford. Bỏ I L O U; đọc O là 0, I và L là 1, và bỏ qua dấu gạch nối (-). Không có phần đệm.",
                    zbase32:
                        "Bảng chữ cái do Zooko O'Whielacronx tạo ra cho con người dễ đọc (2002). Bỏ 0 l v 2 và viết bằng chữ thường. Không có phần đệm.",
                },
            },
        },
        radix: {
            title: "Base58 · Base62 · Base36",
            text: {
                summary: [
                    "Nhóm này đọc toàn bộ các byte như một số lớn và viết nó ở cơ số 58, 62 hoặc 36. Khác với Base64 và Base32, vốn cắt từng 3 hoặc 5 byte, nhóm này không có khối nên cũng không có phần đệm, và kết quả chỉ gồm chữ số và chữ cái — nhấp đúp là chọn được toàn bộ, và đưa thẳng vào URL hay tên tệp được.",
                    "Base58 là cách Bitcoin dùng để viết địa chỉ; nó bỏ + / và các ký tự dễ nhầm — 0 (số không), O (chữ o hoa), I (chữ i hoa), l (chữ L thường). Base58Check thêm một giá trị kiểm tra 4 byte vào cuối để bắt lỗi sao chép. Base62 và Base36 không có tiêu chuẩn, nên thứ tự ký tự có thể khác nhau giữa các chương trình.",
                ],
                facts: [
                    { label: "Đơn vị", value: "Toàn bộ đầu vào là một số" },
                    { label: "Kích thước", value: "Base58 khoảng 1,37× · Base62 khoảng 1,34× · Base36 khoảng 1,55×" },
                    {
                        label: "Các byte 0 ở đầu",
                        value: "Mỗi byte thành một ký tự đầu của bảng chữ cái (1 trong Base58, 0 trong Base62 và Base36)",
                    },
                    { label: "Giá trị kiểm tra", value: "Chỉ Base58Check — 4 byte đầu của SHA-256 áp dụng hai lần" },
                    { label: "Tiêu chuẩn", value: "Bản cài đặt của Bitcoin cho Base58, không có cho Base62 và Base36" },
                ],
                diagram:
                    "Base58 của văn bản mẫu: toàn bộ byte được đọc như một số, chia cho 58 liên tục, và các số dư được viết thành chữ số cơ số 58. Giá trị của mỗi chữ số (0–57) là vị trí trong bảng chữ cái 123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz, và ký tự ở vị trí đó là kết quả — giá trị 0 là 1, giá trị 57 là z.",
                how: [
                    {
                        title: "Đọc thành một số",
                        text: "Coi các byte là chữ số cơ số 256 và ghép thành một số. n byte tạo thành một số 8n bit.",
                    },
                    {
                        title: "Đổi cơ số",
                        text: "Chia số đó cho 58 (hoặc 62, 36) liên tục và gom các số dư lại sẽ được các chữ số ở cơ số đó. Vì toàn bộ đầu vào bị chia đi chia lại, thời gian tăng theo bình phương độ dài — công cụ này nhận tối đa 8192 byte.",
                    },
                    {
                        title: "Chuyển thành ký tự",
                        text: "Mỗi chữ số được viết thành ký tự ở vị trí đó trong bảng chữ cái. Bảng chữ cái Base58 của Bitcoin là 1–9, rồi chữ hoa trừ I và O, rồi chữ thường trừ l.",
                    },
                    {
                        title: "Giữ các byte 0 ở đầu",
                        text: "Khi chuyển thành số, các byte 0 ở đầu biến mất (giống như 007 và 7 là cùng một số). Vì vậy mỗi byte 0 ở đầu được viết riêng thành ký tự đầu tiên của bảng chữ cái — 00 00 61 62 63 là 11ZiCa trong Base58.",
                    },
                    {
                        title: "Thêm giá trị kiểm tra (Base58Check)",
                        text: "Nối 4 byte đầu của SHA-256 áp dụng hai lần vào sau các byte, rồi viết tất cả bằng Base58. Khi đọc, giá trị này được tính lại và báo lỗi checksum nếu không khớp.",
                    },
                ],
                compare: {
                    columns: ["Cơ số", "Bảng chữ cái", "Tiêu chuẩn"],
                    rows: {
                        base58: [
                            "58",
                            "1–9 A–Z a–z trừ 0 O I l (thứ tự Flickr và Ripple cũng có trong “Bảng chữ cái”)",
                            "Bitcoin",
                        ],
                        base58check: ["58", "Giống Base58, có giá trị kiểm tra 4 byte ở cuối", "Bitcoin"],
                        base36: ["36", "0–9 a–z (cũng có thể viết chữ hoa)", "Không"],
                        base62: ["62", "0–9 A–Z a–z", "Không"],
                        "base-custom": ["Số ký tự được cho", "Tùy bạn — mặc định A–Z", "Không"],
                    },
                },
                uses: "Các địa chỉ Bitcoin kiểu cũ là Base58 với giá trị kiểm tra từ SHA-256 áp dụng hai lần (như BIP 173 mô tả). Base62 và Base36 dùng cho ID ngắn, khóa và liên kết rút gọn chỉ được chứa chữ cái và chữ số.",
                pitfalls: [
                    "Cùng tên nhưng khác bảng chữ cái sẽ cho kết quả khác. Base58 có bảng chữ cái Bitcoin, Flickr và Ripple, còn Base62 và Base36 không có tiêu chuẩn, nên thứ tự có thể khác với chương trình khác.",
                    "Viết riêng các byte 0 ở đầu là quy tắc của Bitcoin và của thư viện base-x. Chương trình chỉ đổi cơ số của một số lớn sẽ làm mất các byte 0 ở đầu.",
                    "Độ dài kết quả không suy ra được chỉ từ độ dài đầu vào. Cùng số byte, số nhỏ hơn có thể ngắn hơn một ký tự.",
                    "Chữ hoa và chữ thường khác nhau, nên khó chép tay hay đọc to. Đó là một trong những lý do Bitcoin chuyển địa chỉ mới sang Bech32 (BIP 173).",
                    "Không hợp với dữ liệu dài. Vì toàn bộ đầu vào bị chia đi chia lại, tốc độ chậm đi theo bình phương độ dài.",
                ],
                notes: {
                    base58: "Bảng chữ cái của Bitcoin. “Bảng chữ cái” chọn bảng chữ cái Flickr hoặc Ripple.",
                    base58check:
                        "Nối 4 byte đầu của SHA-256 áp dụng hai lần vào sau các byte rồi viết bằng Base58. Không thêm byte phiên bản — giá trị kiểm tra được nối vào đúng các byte đã cho.",
                    base36: "0–9 và a–z. “Chữ hoa/thường” cho viết bằng chữ hoa; khi đọc không phân biệt hoa/thường.",
                    base62: "Theo thứ tự 0–9, A–Z, a–z. Có phân biệt chữ hoa/thường.",
                    "base-custom": "Bạn tự nhập bảng chữ cái. Số ký tự của nó là cơ số — A–Z mặc định là cơ số 26.",
                },
            },
        },
        base85: {
            title: "Base85 · basE91 · Base45",
            text: {
                summary: [
                    "Nhóm này gom byte thành các khối có kích thước cố định, đọc mỗi khối như một số và viết nó thành vài chữ số ở cơ số 85, 91 hoặc 45. Bốn byte (2³² giá trị) vừa với năm chữ số cơ số 85 (85⁵ giá trị, nhiều hơn 2³²), nên Base85 viết 4 byte thành năm ký tự — 1,25×, ít hơn mức 1,33× của Base64.",
                    "Ascii85 bắt nguồn từ chương trình btoa và được dùng trong PostScript và PDF; Z85 là dạng của ZeroMQ, đổi một số ký tự để đặt được vào chuỗi trong code; còn bảng chữ cái RFC 1924 là Base85 mà git và Python dùng. basE91 mỗi lần viết 13 hoặc 14 bit thành hai chữ số cơ số 91 để kết quả nhỏ hơn, còn Base45 viết 2 byte thành ba trong số 45 ký tự của chế độ chữ và số (alphanumeric) của mã QR.",
                ],
                facts: [
                    {
                        label: "Khối",
                        value: "Ascii85 · Z85 · RFC 1924: 4 byte → 5 ký tự / Base45: 2 byte → 3 ký tự / basE91: 13 hoặc 14 bit → 2 ký tự",
                    },
                    { label: "Kích thước", value: "Base85 1,25× · basE91 1,14–1,23× · Base45 1,5×" },
                    {
                        label: "Ký tự Ascii85",
                        value: "Từ ! (33) đến u (117), bốn byte 0 thành z, bao quanh bởi <~ ~>",
                    },
                    {
                        label: "Tiêu chuẩn",
                        value: "RFC 9285 cho Base45, ZeroMQ RFC 32 cho Z85, bản cài đặt cho các kiểu còn lại",
                    },
                ],
                diagram:
                    "Ascii85 của 4 byte đầu trong văn bản mẫu, đọc như một số 32 bit và viết thành năm chữ số cơ số 85. Ascii85 viết giá trị d của một chữ số thành ký tự có mã 33 + d — giá trị 76 là m, mã ký tự 109. Các byte còn lại cũng đi từng 4 byte như vậy, và toàn bộ được bao trong <~ và ~>.",
                how: [
                    {
                        title: "Lấy từng 4 byte",
                        text: "Gom các byte thành từng nhóm bốn và đọc mỗi nhóm như một số 0–4294967295.",
                    },
                    {
                        title: "Năm chữ số cơ số 85",
                        text: "Chia số đó cho 85 bốn lần để được năm chữ số. 85⁵ lớn hơn 2³², nên năm chữ số viết được mọi 4 byte.",
                    },
                    {
                        title: "Chuyển thành ký tự",
                        text: "Ascii85 viết giá trị d thành ký tự có mã 33 + d (từ ! đến u); Z85 và RFC 1924 dùng bảng chữ cái riêng. Ascii85 rút gọn 4 byte toàn số 0 thành một ký tự z.",
                    },
                    {
                        title: "Khối cuối",
                        text: "Khi không đủ 4 byte, khối được thêm 0 để tính, và với k byte chỉ viết k + 1 ký tự. Z85 không làm vậy và chỉ nhận bội số của 4 byte.",
                    },
                    {
                        title: "Base45",
                        text: "Đọc 2 byte như một số 0–65535 và viết thành ba chữ số cơ số 45, chữ số thấp nhất trước. Một byte lẻ cuối cùng thành hai chữ số (RFC 9285 §4).",
                    },
                    {
                        title: "basE91",
                        text: "Gom bit; nếu giá trị 13 bit lớn hơn 88 thì lấy 13 bit, nếu không thì lấy 14, rồi viết thành hai chữ số cơ số 91. Vì số bit lấy mỗi lần phụ thuộc vào dữ liệu, độ dài kết quả cũng vậy.",
                    },
                ],
                compare: {
                    columns: ["Khối", "Kích thước", "Đặc điểm"],
                    rows: {
                        ascii85: [
                            "4 byte → 5 ký tự",
                            "1,25×",
                            "Bao trong <~ ~>, bốn byte 0 thành z, dùng \" ' \\ < > &",
                        ],
                        z85: [
                            "4 byte → 5 ký tự",
                            "1,25×",
                            "Không có dấu nháy hay dấu gạch chéo ngược, chỉ bội số của 4 byte",
                        ],
                        base85: ["4 byte → 5 ký tự", "1,25×", "Bảng chữ cái RFC 1924 (git, Python)"],
                        base91: ["13 hoặc 14 bit → 2 ký tự", "1,14–1,23×", "91 ký tự, trừ - \\ '"],
                        base45: ["2 byte → 3 ký tự", "1,5×", "45 ký tự của chế độ chữ và số của QR (gồm cả dấu cách)"],
                    },
                },
                uses: "Dữ liệu nhị phân trong PDF và PostScript (Ascii85), bản vá nhị phân của git (bảng chữ cái RFC 1924), và mã QR của Chứng nhận COVID kỹ thuật số EU (Base45 — dữ liệu nén được viết bằng Base45 rồi đưa vào mã QR).",
                pitfalls: [
                    "Tên Base85 bao gồm nhiều dạng. Ascii85, Z85 và RFC 1924 viết cùng các byte bằng các ký tự khác nhau và không đọc được của nhau — ba ví dụ bên dưới cũng đều khác nhau.",
                    "Z85 chỉ nhận bội số của 4 byte. Làm cho độ dài khớp là việc của bên viết (ZeroMQ RFC 32). Văn bản mẫu dài 14 byte, nên ví dụ Z85 thất bại.",
                    "Ký tự của Ascii85 có cả \" ' \\ < > &, nên khi đưa vào JSON, XML hay chuỗi trong code phải escape thêm một lần nữa. Đó là lý do Z85 ra đời.",
                    "Kết quả Base45 có thể chứa dấu cách và % (ví dụ bên dưới có cả hai). Ngoài mã QR, và nhất là trong URL, nó không phù hợp.",
                    "basE91 không có giá trị kiểm thử chính thức và có ít bản cài đặt. Hãy kiểm tra chương trình bên kia đọc được trước khi trao đổi dữ liệu.",
                ],
                notes: {
                    ascii85:
                        "4 byte thành năm ký tự. 85 ký tự từ ! đến u, bốn byte 0 thành z. Tắt “Bao trong <~ ~>” để viết không có dấu bao.",
                    z85: "ZeroMQ RFC 32. Các ký tự được chọn để đặt được trong dấu nháy trong code. Chỉ mã hóa bội số của 4 byte.",
                    base85: "Viết từng 4 byte bằng bảng chữ cái RFC 1924 (0–9 A–Z a–z và 23 ký hiệu). Giống b85encode của Python. Bản thân RFC 1924, công bố ngày 1 tháng 4 năm 1996, là cách viết một địa chỉ IPv6 thành một số 128 bit.",
                    base91: "basE91 của Joachim Henke. Dùng 91 trong số 94 ký tự ASCII in được, bỏ - \\ '.",
                    base45: "RFC 9285. Viết 2 byte thành ba trong số 45 ký tự của chế độ chữ và số của mã QR (0–9 A–Z dấu cách $ % * + - . / :).",
                },
            },
        },
        bech32: {
            title: "Bech32",
            text: {
                summary: [
                    "Bech32 được tạo ra để viết địa chỉ SegWit của Bitcoin (những địa chỉ bắt đầu bằng bc1). Nó gồm phần người đọc được (hrp), dấu phân cách 1, phần dữ liệu viết các byte theo từng 5 bit, và một checksum sáu ký tự. Nó không bao giờ trộn chữ hoa với chữ thường và chỉ dùng 32 ký tự, bỏ đi các ký tự dễ nhầm, nên dễ chép tay, và checksum bắt được lỗi sao chép.",
                    "Bech32m là bản sửa đổi chỉ thay một hằng số ở cuối phép tính checksum (BIP 350). Bech32 có một điểm yếu: khi ký tự cuối là p, chèn hay xóa q ngay trước nó vẫn qua được checksum. Vì vậy địa chỉ SegWit từ phiên bản 1 trở lên được viết bằng Bech32m.",
                ],
                facts: [
                    { label: "Cấu trúc", value: "Phần người đọc được + 1 + dữ liệu + checksum sáu ký tự" },
                    {
                        label: "Ký tự",
                        value: "qpzry9x8gf2tvdw0s3jn54khce6mua7l — 32 ký tự, 0–9 a–z trừ 1 b i o",
                    },
                    { label: "Độ dài", value: "Tổng cộng tối đa 90 ký tự" },
                    { label: "Chữ hoa/thường", value: "Toàn chữ thường hoặc toàn chữ hoa — trộn lẫn là không hợp lệ" },
                    { label: "Checksum", value: "Luôn phát hiện được tối đa bốn ký tự sai" },
                    { label: "Tiêu chuẩn", value: "BIP 173 · BIP 350" },
                ],
                diagram:
                    "Bech32 của văn bản mẫu, với phần người đọc được là “data”. Ở trên là kết quả chia thành các phần; ở dưới là cách phần dữ liệu được tạo từ các byte — các byte được nối lại và cắt sau mỗi 5 bit, mỗi giá trị (0–31) được viết thành một ký tự của bảng chữ cái Bech32. Các bit còn thừa được thêm 0 để tạo thêm một ký tự, và không có phần đệm.",
                how: [
                    {
                        title: "Cắt sau mỗi 5 bit",
                        text: "Nối các byte lại và cắt sau mỗi 5 bit từ đầu. Các bit còn thừa được thêm 0. Thứ tự bit giống Base32; chỉ bảng chữ cái là khác.",
                    },
                    {
                        title: "Chuyển thành ký tự",
                        text: "Viết các giá trị 0–31 thành ký tự ở vị trí đó trong qpzry9x8gf2tvdw0s3jn54khce6mua7l. Giá trị 0 là q.",
                    },
                    {
                        title: "Thêm checksum",
                        text: "Tính checksum mã BCH trên phần người đọc được và dữ liệu, rồi nối thêm sáu ký tự. Bech32m XOR với hằng số cuối là 0x2bc830a3 thay vì 1.",
                    },
                    {
                        title: "Thêm phần đầu",
                        text: "Đặt phần người đọc được (bc hoặc tb với Bitcoin) và dấu phân cách 1 ở phía trước. Phần người đọc được cũng có thể chứa 1, nên khi đọc, số 1 cuối cùng được coi là dấu phân cách.",
                    },
                ],
                compare: {
                    columns: ["Hằng số checksum", "Dùng cho"],
                    rows: {
                        bech32: ["1", "Địa chỉ SegWit phiên bản 0 (bc1q…)"],
                        bech32m: ["0x2bc830a3", "Địa chỉ SegWit từ phiên bản 1 trở lên"],
                    },
                },
                uses: "Địa chỉ SegWit của Bitcoin. Khi giải mã một địa chỉ Bitcoin có phần người đọc được là bc, tb hoặc bcrt, công cụ này hiển thị riêng phiên bản witness.",
                pitfalls: [
                    "Bech32 và Bech32m chỉ khác nhau ở checksum. Cùng dữ liệu đó chỉ thay đổi ở sáu ký tự cuối (hai kết quả trong ví dụ bên dưới), và đọc dạng này như dạng kia sẽ sai checksum.",
                    "Dữ liệu của địa chỉ Bitcoin không phải là nguyên các byte. Ký tự đầu tiên của nó là phiên bản witness (0–16), theo sau là chương trình witness — công cụ này nhận ra dạng đó và hiển thị riêng phiên bản.",
                    "Trộn chữ hoa với chữ thường là không hợp lệ. Khi đưa vào mã QR toàn bằng chữ hoa, nó dùng chế độ chữ và số nên nhỏ hơn.",
                    "Quá 90 ký tự tổng cộng thì không viết được. Với phần người đọc được là data, dữ liệu có thể dài tối đa 49 byte.",
                ],
                notes: {
                    bech32: "BIP 173. “Phần người đọc được” mặc định là data — với địa chỉ Bitcoin thì là bc.",
                    bech32m: "BIP 350. Chỉ khác hằng số checksum; phần còn lại giống Bech32.",
                },
            },
        },
        uu: {
            title: "uuencode · xxencode",
            text: {
                summary: [
                    "uuencode là một cách cũ để gửi tệp qua email hoặc qua nhóm tin Usenet. Nó chuyển byte thành các ký tự mà các hệ thống trên đường đi không làm hỏng. Giống Base64, nó viết 3 byte thành bốn ký tự 6 bit, nhưng mỗi ký tự là mã ký tự của giá trị cộng 32, mỗi dòng bắt đầu bằng số byte của dòng đó, và toàn bộ được bao giữa một dòng begin và một dòng end.",
                    "xxencode giữ nguyên cấu trúc và chỉ đổi các ký tự thành + - 0–9 A–Z a–z, để chúng không đổi khi đi qua các hệ thống có bảng mã khác nhau, như ASCII và EBCDIC (máy tính lớn IBM). Cả hai phần lớn đã nhường chỗ cho Base64 của MIME.",
                ],
                facts: [
                    { label: "Khối", value: "3 byte → 4 ký tự" },
                    {
                        label: "Dòng",
                        value: "Tối đa 45 byte (60 ký tự) mỗi dòng, có ký tự độ dài ở đầu",
                    },
                    {
                        label: "Ký tự",
                        value: "uuencode: mã ký tự của giá trị + 32 (giá trị 0 là `), xxencode: +-0–9A–Za–z",
                    },
                    { label: "Bao quanh", value: "begin 644 tên … ` … end" },
                    { label: "Tiêu chuẩn", value: "POSIX cho uuencode, không có cho xxencode" },
                ],
                diagram:
                    "Văn bản mẫu ở dạng uuencode. Ở trên là các phần của kết quả — dòng begin, ký tự độ dài cho biết số byte của dòng (32 + số byte), dữ liệu, rồi đến dòng không byte và dòng end. Ở dưới là cách dữ liệu được tạo: 3 byte được cắt thành bốn nhóm 6 bit, mỗi nhóm được viết thành ký tự có mã bằng giá trị cộng 32. Khi khối cuối không đủ, byte 0 được thêm vào và cả bốn ký tự đều được viết, và giá trị 0 được viết là ` thay vì dấu cách.",
                how: [
                    {
                        title: "Dòng begin",
                        text: "Bắt đầu bằng một dòng gồm begin, quyền truy cập (644) và tên tệp. Tắt “Dòng begin và end” để chỉ viết các dòng dữ liệu.",
                    },
                    {
                        title: "45 byte mỗi dòng",
                        text: "Cắt các byte thành từng dòng 45 byte, và mở đầu mỗi dòng bằng ký tự ứng với số byte của dòng cộng 32. 45 byte là M (77), nên trong tệp dài mọi dòng đều bắt đầu bằng M.",
                    },
                    {
                        title: "3 byte thành bốn ký tự",
                        text: "Cắt 3 byte thành bốn nhóm 6 bit và viết mỗi giá trị (0–63) thành ký tự có mã giá trị + 32. POSIX cho phép viết giá trị 0 (dấu cách) là `, và công cụ này viết `.",
                    },
                    {
                        title: "Các dòng kết thúc",
                        text: "Sau dòng dữ liệu cuối cùng là một dòng không byte (một dấu ` duy nhất) và dòng end.",
                    },
                    {
                        title: "xxencode",
                        text: "Cùng cấu trúc, với bảng chữ cái +-0123456789A–Za–z. Ký tự độ dài cũng dùng bảng chữ cái này.",
                    },
                ],
                compare: {
                    columns: ["Ký tự cho 0–63", "Ký tự độ dài của dòng 45 byte"],
                    rows: {
                        uuencode: ['Mã ký tự 32–95 (` ! " # … _), 0 là `', "M"],
                        xxencode: ["+ - 0–9 A–Z a–z", "h"],
                    },
                },
                uses: "Các tệp được đăng lên email và Usenet thời trước. Base64 của MIME đã thay thế nó, nhưng bạn vẫn có thể gặp nó trong các kho lưu trữ cũ và công cụ Unix.",
                pitfalls: [
                    "Ký tự của uuencode có nhiều ký hiệu, có thể bị hỏng khi đi qua các hệ thống chuyển đổi bảng mã (ASCII ↔ EBCDIC). xxencode tránh được điều này nhờ chỉ dùng chữ cái, chữ số, + và -.",
                    "uuencode và Base64 cắt bit theo cùng một cách nhưng có bảng chữ cái khác nhau và không đọc được của nhau. Có dòng begin nghĩa là uuencode hoặc xxencode.",
                    "POSIX cũng có một dạng Base64 bắt đầu bằng begin-base64. uuencode của công cụ này chỉ viết dạng cũ (begin … end).",
                ],
                notes: {
                    uuencode:
                        "Thuật toán cổ điển của POSIX. Giá trị 0 được viết là `. “Tên tệp” đổi tên trên dòng begin.",
                    xxencode: "Cấu trúc của uuencode với bảng chữ cái +-0–9A–Za–z. Không có tiêu chuẩn.",
                },
            },
        },
        numbers: {
            title: "Thập lục phân · nhị phân · bát phân · thập phân",
            text: {
                summary: [
                    "Cách đơn giản nhất để viết byte thành số. Một byte là một số 0–255, nên cần hai chữ số thập lục phân, tám chữ số nhị phân, ba chữ số bát phân, hoặc một đến ba chữ số thập phân. Đây là cách ghi để hiển thị byte hơn là một kiểu mã hóa, giúp bạn chỉ ra từng byte trong kết quả.",
                    "Thập lục phân (Base16 trong RFC 4648) là tiêu chuẩn thực tế để viết byte. Hex dump là dạng của xxd, hiển thị offset, thập lục phân và ký tự cạnh nhau, 16 byte mỗi dòng.",
                ],
                facts: [
                    { label: "Thập lục phân", value: "2 ký tự mỗi byte (00–ff), 2×" },
                    { label: "Nhị phân", value: "8 ký tự mỗi byte (00000000–11111111)" },
                    { label: "Bát phân", value: "3 ký tự mỗi byte (000–377)" },
                    { label: "Thập phân", value: "1–3 ký tự mỗi byte (0–255)" },
                    { label: "Hex dump", value: "16 byte mỗi dòng — offset · thập lục phân · ký tự" },
                ],
                diagram:
                    "Với mỗi ký tự của văn bản mẫu, các byte UTF-8 của nó được viết theo bốn cách. Một chữ Hàn là 3 byte; chữ Latin và ký hiệu là 1 byte. Hai chữ số thập lục phân là 4 bit đầu và 4 bit cuối của byte; nhị phân viết nguyên tám bit, còn bát phân viết từng ba bit (chữ số đầu là hai bit).",
                how: [
                    {
                        title: "Byte là số",
                        text: "Một byte là một số 0–255. Chỉ có cơ số dùng để viết nó là thay đổi.",
                    },
                    {
                        title: "Thập lục phân",
                        text: "4 bit đầu và 4 bit cuối mỗi phần thành một ký tự 0–9 a–f. Vì vậy hai chữ số thập lục phân cho thấy ngay các bit — e là 1110 và c là 1100, nên ec là 11101100.",
                    },
                    {
                        title: "Dấu phân cách",
                        text: "“Dấu phân cách” chọn dấu cách, dấu hai chấm, 0x hoặc \\x. Khi đọc, dấu phân cách nào cũng được.",
                    },
                    {
                        title: "Hex dump",
                        text: "Cứ 16 byte tạo thành một dòng gồm offset (tám chữ số thập lục phân), thập lục phân theo từng cặp byte, và các byte hiển thị dưới dạng ký tự. Byte không hiển thị được thành ký tự được viết là dấu chấm (.). Kết quả khớp từng ký tự với những gì xxd viết.",
                    },
                ],
                compare: {
                    columns: ["Một byte", "“안” (EC 95 88 trong UTF-8)"],
                    rows: {
                        hex: ["2 ký tự", "ec9588"],
                        hexdump: ["2 ký tự, mỗi dòng có offset và ký tự", "ec95 88"],
                        binary: ["8 ký tự", "11101100 10010101 10001000"],
                        octal: ["3 ký tự", "354 225 210"],
                        decimal: ["1–3 ký tự", "236 149 136"],
                    },
                },
                uses: "Viết các giá trị tạo từ byte như hàm băm và khóa (thập lục phân), xem phần đầu của tệp (hex dump), xem từng bit (nhị phân).",
                pitfalls: [
                    "“48” ở thập lục phân là một byte (H), không phải số 48. Ở dạng byte thập phân, cùng chữ H đó là 72.",
                    "Chữ hoa/thường không có ý nghĩa trong thập lục phân — EC và ec là cùng một byte. “Chữ hoa/thường” chỉ có tác dụng khi viết.",
                    "Văn bản chuyển sang thập lục phân phụ thuộc vào bảng mã. “안” là ec 95 88 trong UTF-8 và be c8 trong EUC-KR.",
                    "Byte thập phân có 1–3 chữ số, nên khi viết với “Dấu phân cách” đặt là “Không”, chúng không tách lại được — văn bản viết như vậy không đọc được.",
                ],
                notes: {
                    hex: "Base16 của RFC 4648 §8. Chọn “Chữ hoa/thường” và “Dấu phân cách” (dấu cách, dấu hai chấm, 0x, \\x).",
                    hexdump: "Dạng của xxd. Cũng đọc được những gì hexdump -C, xxd -a và xxd -s viết ra.",
                    binary: "Tám chữ số 0 và 1 cho mỗi byte.",
                    octal: "Ba chữ số bát phân cho mỗi byte (000–377).",
                    decimal: "Một số 0–255 cho mỗi byte. “Dấu phân cách” chọn dấu cách hoặc dấu phẩy.",
                },
            },
        },
        codepoints: {
            title: "Điểm mã",
            text: {
                summary: [
                    "Unicode gán cho mọi ký tự trên thế giới một con số. Con số đó là điểm mã, viết bằng U+ và bốn chữ số thập lục phân trở lên — “안” là U+C548 và 😀 là U+1F600. Điểm mã là số của ký tự, không phải byte, nên bảng mã không ảnh hưởng.",
                    "UTF-8 và UTF-16 là những cách lưu con số đó thành byte. UTF-8 dùng 1–4 byte tùy độ lớn của số; UTF-16 dùng một đơn vị 2 byte (đến U+FFFF) hoặc hai đơn vị, gọi là cặp surrogate. Escape \\u của JavaScript và Java viết đơn vị UTF-16, nên 😀 thành hai: \\uD83D\\uDE00.",
                ],
                facts: [
                    { label: "Phạm vi", value: "U+0000 – U+10FFFF" },
                    { label: "Cách ghi U+", value: "Thập lục phân viết hoa, từ bốn chữ số trở lên" },
                    { label: "UTF-8", value: "1 byte đến U+007F, 2 đến U+07FF, 3 đến U+FFFF, 4 cho phần trên" },
                    { label: "UTF-16", value: "2 byte đến U+FFFF, cặp surrogate 4 byte cho phần trên" },
                ],
                diagram:
                    "Với mỗi ký tự của văn bản mẫu, điểm mã, byte UTF-8, điểm mã thập phân và escape JavaScript được đặt cạnh nhau. Một chữ Hàn là 3 byte trong UTF-8 nhưng chỉ là một số ở dạng điểm mã. 😀, vượt quá U+FFFF, là 4 byte trong UTF-8 và hai surrogate trong JavaScript.",
                how: [
                    {
                        title: "Ký tự thành số",
                        text: "Tìm số của mỗi ký tự trong bảng Unicode. “안” là số 50504, C548 ở thập lục phân.",
                    },
                    {
                        title: "Cách ghi U+",
                        text: "Viết số ở thập lục phân, thêm số 0 phía trước cho đủ bốn chữ số — dấu phẩy là U+002C. “Chữ hoa/thường” có thể chọn chữ thường.",
                    },
                    {
                        title: "Cách ghi thập phân",
                        text: "Viết cùng số đó ở thập phân. &#50504; của HTML chính là số này.",
                    },
                    {
                        title: "Dấu phân cách",
                        text: "Các ký tự được phân cách bằng dấu cách. Với thập phân có thể chọn “Phân cách bằng dấu phẩy”.",
                    },
                ],
                compare: {
                    columns: ["“안”", "“😀”", "Dùng trong"],
                    rows: {
                        codepoints: ["U+C548", "U+1F600", "Bảng ký tự Unicode, tài liệu"],
                        "decimal-codepoints": ["50504", "128512", "Tham chiếu thập phân trong HTML, chương trình"],
                    },
                },
                uses: "Tìm hiểu một ký tự là gì — phát hiện ký tự vô hình (U+200B dấu cách độ rộng bằng không, U+00A0 dấu cách không ngắt dòng) hoặc phân biệt các ký tự trông giống nhau. Chỉ ra chính xác một ký tự trong tài liệu.",
                pitfalls: [
                    "Điểm mã và byte UTF-8 là những con số khác nhau. “안” là U+C548, nhưng các byte UTF-8 của nó là EC 95 88 — nhầm lẫn và viết \\xC5\\x48 sẽ cho ra ký tự khác.",
                    "Độ dài chuỗi trong JavaScript và Java đếm theo đơn vị UTF-16. 😀 là một ký tự nhưng có độ dài 2.",
                    "Thứ trông như một ký tự có thể là nhiều điểm mã. “é” có thể là một U+00E9 duy nhất, hoặc e theo sau là dấu kết hợp U+0301.",
                ],
                notes: {
                    codepoints: "Viết mỗi ký tự thành U+XXXX. “Chữ hoa/thường” có thể chọn chữ thường.",
                    "decimal-codepoints":
                        "Cùng các số đó ở thập phân. Bật “Phân cách bằng dấu phẩy” để phân cách chúng bằng dấu phẩy.",
                },
            },
        },
        url: {
            title: "Mã hóa URL",
            text: {
                summary: [
                    "Mã hóa URL (percent-encoding) viết các ký tự không đưa nguyên được vào URL thành % và hai chữ số thập lục phân. Văn bản được chuyển thành byte trước, và mỗi byte thành một %XX, nên “안” thành ba byte UTF-8 của nó, %EC%95%88.",
                    "Ký tự nào được giữ nguyên tùy vào mục đích sử dụng. Khi đưa vào một phần của URL (từ khóa tìm kiếm, giá trị tham số), ngay cả các ký tự có nghĩa trong URL như & = ? / cũng phải đổi; khi xử lý cả một URL, các ký tự đó phải giữ lại để URL giữ được cấu trúc. Giá trị mà form HTML gửi đi lại là một dạng khác, viết dấu cách thành +.",
                ],
                facts: [
                    { label: "Dạng", value: "%XX — ba ký tự mỗi byte, thập lục phân viết hoa" },
                    { label: "Luôn giữ nguyên", value: "A–Z a–z 0–9 - . _ ~ (unreserved trong RFC 3986)" },
                    { label: "Có nghĩa trong URL", value: ": / ? # [ ] @ ! $ & ' ( ) * + , ; =" },
                    { label: "Tiêu chuẩn", value: "RFC 3986 (2005), WHATWG URL Standard cho form" },
                ],
                diagram:
                    "Những gì ba kiểu mã hóa URL viết cho mỗi ký tự của văn bản mẫu. Cả ba đều đổi chữ Hàn và dấu cách, nhưng chỉ kiểu mã hóa cho toàn bộ URL giữ lại = & / ?. Mã hóa form viết dấu cách thành + thay vì %20.",
                how: [
                    {
                        title: "Chuyển thành byte",
                        text: "Văn bản được bảng mã chuyển thành byte (mặc định UTF-8). Với URL của các trang web cũ dùng EUC-KR, hãy đổi bảng mã để được kết quả giống vậy.",
                    },
                    {
                        title: "Chọn ký tự giữ nguyên",
                        text: "Mỗi kiểu mã hóa có một tập ký tự mà nó giữ nguyên (bảng bên dưới). Mọi byte khác đều bị đổi.",
                    },
                    {
                        title: "Viết %XX",
                        text: "Mỗi byte cần đổi thành % và hai chữ số thập lục phân viết hoa. Dấu cách là %20, còn chính % là %25.",
                    },
                    {
                        title: "Khi đọc",
                        text: "%XX được chuyển lại thành byte, và bảng mã biến chúng thành văn bản. Dấu % không có hai chữ số thập lục phân theo sau sẽ bị báo lỗi tại chỗ đó — còn trình duyệt thì để nguyên dấu % như vậy.",
                    },
                ],
                compare: {
                    columns: ["Giữ nguyên", "Dấu cách", "& = ? /"],
                    rows: {
                        url: ["A–Z a–z 0–9 - _ . ! ~ * ' ( )", "%20", "Đổi"],
                        "url-reserved": ["Các ký tự trên, thêm ; , / ? : @ & = + $ #", "%20", "Giữ"],
                        "url-all": ["Không", "%20", "Đổi"],
                        form: ["A–Z a–z 0–9 * - . _", "+", "Đổi"],
                        query: ["Giống form — mỗi dòng một tên và giá trị", "+", "Chỉ giữ dấu = giữa tên và giá trị"],
                        rfc8187: ["A–Z a–z 0–9 ! # $ & + - . ^ _ ` | ~", "%20", "Chỉ giữ &"],
                        rfc2231: ["Giống RFC 8187", "%20", "Chỉ giữ &"],
                    },
                },
                uses: "Từ khóa tìm kiếm và giá trị tham số trong URL (mã hóa URL), toàn bộ URL (dạng toàn bộ URL), nội dung mà form HTML gửi đi (mã hóa form), và tên tiếng Hàn hoặc tên ngoài ASCII khác của tệp tải xuống (filename*=UTF-8''… trong header HTTP, tham số MIME trong email).",
                pitfalls: [
                    "Chuyển cả một URL bằng “Mã hóa URL” sẽ đổi luôn :// và / và làm hỏng URL. Ngược lại, chuyển một giá trị tham số bằng “toàn bộ URL” sẽ để nguyên & = bên trong giá trị và làm nó bị cắt ngắn — a=1&b=… trong văn bản mẫu là một trường hợp như vậy.",
                    "+ chỉ có nghĩa là dấu cách trong form. Để gửi một ký tự thực sự là + đến nơi đọc form, hãy viết nó là %2B.",
                    "Mã hóa hai lần sẽ biến % thành %25 (%20 → %2520). %25 trong kết quả nghĩa là một giá trị đã mã hóa lại bị mã hóa thêm lần nữa.",
                    "Bảng mã khác cho kết quả khác. “한글” (tiếng Hàn nghĩa là “chữ Hangul”) là %ED%95%9C%EA%B8%80 trong UTF-8 và %C7%D1%B1%DB trong EUC-KR.",
                ],
                notes: {
                    url: "Giống encodeURIComponent của JavaScript. Dùng cho một phần của URL — từ khóa tìm kiếm, giá trị tham số, một đoạn của đường dẫn.",
                    "url-reserved":
                        "Giống encodeURI. Giữ cấu trúc của URL (: / ? # & =) và chỉ đổi các ký tự như chữ Hàn và dấu cách.",
                    "url-all": "Mọi byte thành %XX, kể cả chữ cái và chữ số.",
                    form: "Dạng của form HTML (application/x-www-form-urlencoded). Viết dấu cách thành +.",
                    query: "Viết mỗi dòng, gồm tên và giá trị nối bằng =, theo mã hóa form và nối các dòng bằng &. Khi giải mã, tách chuỗi truy vấn hoặc URL thành tên và giá trị, mỗi dòng một cặp.",
                    rfc8187:
                        "Dạng ghi rõ bảng mã trong tham số header HTTP (filename* trong Content-Disposition và các header khác), UTF-8''…. Có thể thêm “Thẻ ngôn ngữ”.",
                    rfc2231: "Dạng tham số trong header email (MIME). Viết với *= sau “Tên tham số”.",
                },
            },
        },
        markup: {
            title: "Thực thể HTML · XML",
            text: {
                summary: [
                    "Trong HTML và XML, < mở đầu một thẻ và & mở đầu một thực thể. Vì vậy để hiển thị đúng các ký tự đó, phải viết chúng bằng tên hoặc bằng số, như &lt; hay &amp;. Đây là tham chiếu ký tự (thực thể); chúng làm việc với ký tự, nên bảng mã không ảnh hưởng.",
                    "HTML có 2231 tham chiếu có tên như &copy;, còn XML chỉ có năm: &lt; &gt; &amp; &quot; &apos;. Ký tự không có tên được viết bằng số trong cả hai — &#50504; (thập phân) hoặc &#xC548; (thập lục phân).",
                ],
                facts: [
                    { label: "Phải đổi", value: "Năm ký tự < > & \" '" },
                    { label: "Tham chiếu có tên", value: "2231 trong HTML (gồm 106 tên cũ không có ;), 5 trong XML" },
                    { label: "Tham chiếu số", value: "&#…; (thập phân) · &#x…; (thập lục phân)" },
                    { label: "Tiêu chuẩn", value: "WHATWG HTML · XML 1.0" },
                ],
                diagram:
                    "Văn bản mẫu được viết với “Ký tự cần escape” đặt là “Cả ký tự ngoài ASCII” (mặc định chỉ đổi năm ký tự đặc biệt). Cả hai đều viết ký tự đặc biệt bằng cùng một tên và chữ Hàn bằng số thập lục phân. © có tên trong HTML (&copy;) nên được viết bằng tên; XML không có nên viết bằng số.",
                how: [
                    {
                        title: "Chọn ký tự cần đổi",
                        text: "Mặc định chỉ đổi năm ký tự < > & \" '. “Cả ký tự ngoài ASCII” đổi cả các ký tự ngoài ASCII như chữ Hàn và ký hiệu, còn “Mọi ký tự” (HTML) đổi luôn cả chữ Latin.",
                    },
                    {
                        title: "Chọn dạng",
                        text: "HTML viết tên (&amp;) khi có, nếu không thì viết số thập lục phân. “Dạng” có thể chỉ dùng thập phân hoặc chỉ dùng thập lục phân. XML mặc định viết số thập lục phân.",
                    },
                    {
                        title: "Khi đọc",
                        text: "HTML được đọc theo cách trình duyệt đọc văn bản nội dung — 2231 tên, tên cũ thiếu ;, và các ngoại lệ cho số (0 là U+FFFD, 0x80–0x9F là các ký tự của Windows-1252). XML chỉ đọc năm tên và số của các ký tự mà XML cho phép, phần còn lại báo lỗi.",
                    },
                ],
                compare: {
                    columns: ["Tham chiếu có tên", "Tham chiếu số", "©"],
                    rows: {
                        html: ["2231 (&copy; &nbsp; …)", "&#169; · &#xA9;", "&copy;"],
                        xml: ["Năm: &lt; &gt; &amp; &quot; &apos;", "&#169; · &#xA9;", "&#xA9;"],
                    },
                },
                uses: "Hiển thị văn bản người dùng nhập trong HTML (để không bị hiểu là thẻ), đưa văn bản vào XML và RSS, viết ký hiệu đặc biệt trong tài liệu.",
                pitfalls: [
                    "Chỉ đổi ký tự thành thực thể thôi không làm mọi chỗ trở nên an toàn. Giá trị thuộc tính phải được đặt trong dấu nháy, và một số chỗ cần quy tắc khác, như bên trong <script> hay javascript: trong href.",
                    "Đổi hai lần sẽ đổi & thêm lần nữa (&amp;lt;), và &lt; hiện nguyên như vậy trên màn hình.",
                    "Trong văn bản nội dung, HTML cũng đọc các tên cũ thiếu ; — &copy=1 được đọc thành ©=1. Luôn viết & trong văn bản thành &amp; là an toàn.",
                    "XML không biết các tên của HTML (&nbsp; &copy;). Văn bản chuyển từ HTML sang sẽ lỗi ngay tại đó khi đọc như XML.",
                ],
                notes: {
                    html: "Biết 2231 tên của WHATWG HTML. Chọn “Ký tự cần escape” và “Dạng” (tên, thập phân, thập lục phân).",
                    xml: "Năm tên của XML 1.0. Chọn “Ký tự cần escape” và “Dạng” (thập lục phân, thập phân).",
                },
            },
        },
        punycode: {
            title: "Punycode · tên miền quốc tế hóa",
            text: {
                summary: [
                    "Ban đầu tên miền chỉ được dùng chữ cái, chữ số và dấu gạch nối. Tên miền bằng tiếng Hàn hay các chữ viết khác hoạt động được là vì mỗi phần giữa các dấu chấm (nhãn) được chuyển thành chuỗi ASCII bằng Punycode và thêm tiền tố xn-- — “한국어.kr” thực ra là xn--3e0bk47br7k.kr.",
                    "Punycode (RFC 3492) trước tiên chép nguyên các ký tự ASCII của văn bản, rồi sau một dấu gạch nối, viết vị trí và nội dung của từng ký tự còn lại bằng chữ số cơ số 36 (a–z 0–9). Tên miền quốc tế hóa (IDNA) là quy tắc thêm xn-- vào trước kết quả đó.",
                ],
                facts: [
                    { label: "Ký tự của kết quả", value: "a–z 0–9 - (cơ số 36: a–z là 0–25, 0–9 là 26–35)" },
                    { label: "Dấu phân định", value: "Dấu - cuối cùng sau các ký tự ASCII" },
                    { label: "Tiền tố tên miền", value: "xn--" },
                    { label: "Độ dài nhãn", value: "Tối đa 63 byte, tính cả xn--" },
                    { label: "Tiêu chuẩn", value: "RFC 3492 (2003) · RFC 5890 · 5891 (2010)" },
                ],
                diagram:
                    "Cách văn bản mẫu trở thành Punycode và tên miền. Các ký tự ASCII giữ nguyên theo thứ tự, theo sau là một dấu gạch nối. Với các ký tự còn lại, điểm mã nào đặt ở đâu được tính thành hiệu số và viết thành các số độ dài thay đổi ở cơ số 36. Tên miền có thêm xn-- phía trước.",
                how: [
                    {
                        title: "Chép các ký tự ASCII",
                        text: "Viết nguyên các ký tự ASCII của văn bản theo thứ tự, và thêm - sau chúng nếu có.",
                    },
                    {
                        title: "Vị trí và giá trị của phần còn lại",
                        text: "Lấy lần lượt từng ký tự ngoài ASCII từ điểm mã nhỏ nhất, gộp “nó nằm ở vị trí nào trong văn bản hiện có” và “điểm mã tăng thêm bao nhiêu” thành một số (delta).",
                    },
                    {
                        title: "Cơ số 36 độ dài thay đổi",
                        text: "Viết số đó thành một số độ dài thay đổi ở cơ số 36. Mỗi chữ số có một ngưỡng, và chữ số nhỏ hơn ngưỡng sẽ kết thúc số, nên các số nối tiếp nhau mà không cần dấu phân định. Ngưỡng tự điều chỉnh theo các số trước đó (bias).",
                    },
                    {
                        title: "Thêm xn-- (IDNA)",
                        text: "Tên miền được chuyển đổi theo từng nhãn. Nhãn chỉ có ASCII giữ nguyên; các nhãn khác được chuyển thành chữ thường và NFC, chuyển sang Punycode, rồi thêm xn--.",
                    },
                ],
                compare: {
                    columns: ["“한국어.kr”", "“Bücher.de”"],
                    rows: {
                        punycode: [".kr-lt8l948gbwt", "Bcher.de-65a"],
                        idna: ["xn--3e0bk47br7k.kr", "xn--bcher-kva.de"],
                    },
                },
                uses: "Xử lý tên miền ngoài ASCII, như tên miền tiếng Hàn hay tiếng Nhật, trong DNS, chứng chỉ và địa chỉ email. Tên miền tiếng Hàn gõ vào thanh địa chỉ của trình duyệt thực ra được chuyển sang dạng xn-- để kết nối.",
                pitfalls: [
                    "Riêng kết quả Punycode không phải là tên miền. Chuyển nguyên 한국어.kr bằng “Punycode” sẽ coi dấu chấm là một phần của cùng một văn bản và cho ra giá trị sai (bảng ở trên) — với tên miền, hãy dùng “Tên miền quốc tế hóa”.",
                    "Punycode giữ chữ hoa/thường (Bücher → Bcher-kva). Tên miền không phân biệt hoa/thường, nên IDNA chuyển về chữ thường trước khi chuyển đổi.",
                    "Có những tên miền giả làm từ các ký tự trông giống nhau (а Cyrillic thay cho a Latin). Khi xem ở dạng xn--, chúng hiện ra là những tên miền khác nhau.",
                    "IDNA của công cụ này chỉ làm NFC và chữ thường. Nó không làm phần còn lại của ánh xạ UTS #46 (ký tự toàn độ rộng, lọc bỏ ký tự không được phép), nên một số tên hiếm có thể khác với trình duyệt.",
                ],
                notes: {
                    punycode: "RFC 3492. Chuyển toàn bộ văn bản như một khối và không thêm xn--.",
                    idna: "Chuyển từng nhãn của tên miền thành NFC và chữ thường, sang Punycode rồi thêm xn--. Khi đọc, chỉ chuyển ngược các nhãn xn--.",
                },
            },
        },
        escapes: {
            title: "Escape chuỗi",
            text: {
                summary: [
                    'Chuỗi trong code được bao trong dấu nháy. Vì vậy dấu nháy bên trong chuỗi, dấu gạch chéo ngược mở đầu escape, và các ký tự như xuống dòng không viết nguyên được; chúng được viết thành escape bắt đầu bằng dấu gạch chéo ngược, như \\" \\\\ \\n. Các ngôn ngữ hơi khác nhau ở chỗ ký tự nào phải đổi và cách viết các ký tự như chữ Hàn.',
                    "JavaScript và Java viết ký tự thành đơn vị UTF-16, \\uXXXX; Python viết điểm mã thành \\uXXXX và \\UXXXXXXXX; C và bytes Python viết byte UTF-8 thành \\xHH. Shell, SQL và CSV bao trong dấu nháy thay vì dùng dấu gạch chéo ngược.",
                ],
                facts: [
                    {
                        label: "Phải đổi",
                        value: "Dấu nháy của ngôn ngữ, dấu gạch chéo ngược, và các ký tự điều khiển như xuống dòng",
                    },
                    { label: "JSON", value: '" \\ và U+0000–U+001F luôn đổi (RFC 8259 §7)' },
                    {
                        label: "Chữ Hàn “안”",
                        value: "\\uC548 (JavaScript · Java) · \\uc548 (Python) · \\xec\\x95\\x88 (C) · \\c548 (CSS)",
                    },
                    {
                        label: "Vượt quá U+FFFF “😀”",
                        value: "\\uD83D\\uDE00 (cặp surrogate) · \\U0001f600 (Python)",
                    },
                ],
                diagram:
                    "Cách ba ngôn ngữ viết các ký tự cần đổi trong văn bản mẫu. Dấu nháy, tab, dấu gạch chéo ngược và xuống dòng có cùng escape ngắn ở cả ba, nhưng JSON để nguyên chữ Hàn, JavaScript viết đơn vị UTF-16, còn C viết byte UTF-8.",
                how: [
                    {
                        title: "Những gì phải đổi",
                        text: "Đổi các ký tự kết thúc chuỗi hoặc mở đầu escape trong ngôn ngữ đó (dấu nháy, dấu gạch chéo ngược) và các ký tự điều khiển như xuống dòng và tab.",
                    },
                    {
                        title: "Escape ngắn",
                        text: "Các ký tự điều khiển thường gặp được viết ngắn, như \\n (xuống dòng), \\t (tab) và \\r.",
                    },
                    {
                        title: "Ký tự ngoài ASCII",
                        text: "JSON mặc định để nguyên (“Escape ký tự ngoài ASCII” thay đổi điều đó). JavaScript và Java viết \\uXXXX, Python \\uXXXX và \\UXXXXXXXX, CSS viết \\ và thập lục phân rồi thêm một dấu cách, còn C và bytes Python viết \\xHH cho mỗi byte UTF-8.",
                    },
                    {
                        title: "Ngôn ngữ bao trong dấu nháy",
                        text: "Shell bao trong dấu nháy đơn và viết ' bên trong thành '\"'\"'; SQL viết ' bên trong '…' thành ''; CSV bao trong \"…\" khi cần và viết \" bên trong thành \"\".",
                    },
                ],
                compare: {
                    columns: ["“안”", "Xuống dòng", "“'”", "“😀”"],
                    rows: {
                        json: ["안", "\\n", "'", "😀"],
                        javascript: ["\\uC548", "\\n", "\\'", "\\uD83D\\uDE00"],
                        python: ["\\uc548", "\\n", "'", "\\U0001f600"],
                        "python-bytes": ["b'\\xec\\x95\\x88'", "b'\\n'", 'b"\'"', "b'\\xf0\\x9f\\x98\\x80'"],
                        java: ["\\uC548", "\\n", "\\'", "\\uD83D\\uDE00"],
                        properties: ["\\uC548", "Giữ nguyên", "'", "\\uD83D\\uDE00"],
                        c: ["\\xec\\x95\\x88", "\\n", "'", "\\xf0\\x9f\\x98\\x80"],
                        css: ["\\c548 + dấu cách", "\\a + dấu cách", "'", "\\1f600 + dấu cách"],
                        "percent-u": ["%uC548", "%0A", "%27", "%uD83D%uDE00"],
                        regex: ["안", "Giữ nguyên", "'", "😀"],
                        shell: ["'안'", "Giữ nguyên trong '…'", "''\"'\"''", "'😀'"],
                        sql: ["'안'", "Giữ nguyên trong '…'", "''''", "'😀'"],
                        csv: ["안", 'Bao trong "…"', "'", "😀"],
                    },
                },
                uses: "Viết JSON bằng tay, dán văn bản vào code, đọc các đoạn như \\uC548 trong log, đưa giá trị vào lệnh shell hoặc SQL.",
                pitfalls: [
                    "Quy tắc mỗi ngôn ngữ một khác, nên escape của ngôn ngữ khác sẽ lỗi hoặc bị hiểu khác đi. \\U0001f600 của Python không tồn tại trong JavaScript, còn \\' của JavaScript là escape không hợp lệ trong JSON.",
                    "Java chuyển escape \\u thành ký tự trước khi đọc code. Vì vậy hằng ký tự '\\u000a' trở thành một dấu xuống dòng thật và không biên dịch được (JLS §3.3) — hãy viết xuống dòng là \\n.",
                    'Trong C, \\x đọc hết mọi chữ số thập lục phân theo sau. Viết B ngay sau \\xA sẽ thành một byte duy nhất \\xAB, nên hãy tách chuỗi, như "\\xA" "B".',
                    "Trong chuỗi JSON, chữ Hàn không cần escape. \\uC548 và 안 là cùng một ký tự.",
                    "Escape giá trị cho shell hay SQL là giải pháp cuối cùng. Khi có thể, hãy dùng tham số ràng buộc (parameter binding) trong SQL và mảng đối số trong shell.",
                ],
                notes: {
                    json: 'RFC 8259. “Escape ký tự ngoài ASCII” viết cả chữ Hàn thành \\uXXXX, còn “Bao trong dấu nháy” thêm " vào hai đầu.',
                    javascript:
                        "Chuỗi ECMAScript. “Escape ngắn” viết \\xHH, còn “Escape có ngoặc nhọn” viết dạng \\u{1F600}.",
                    python: "Chuỗi Python (unicode_escape). Vượt quá U+FFFF thì dùng \\U và tám chữ số.",
                    "python-bytes": "Viết byte UTF-8 thành b'…', giống repr(bytes).",
                    java: "Chuỗi Java và C#. Chỉ có \\uXXXX bốn chữ số, nên vượt quá U+FFFF thì viết thành hai surrogate.",
                    properties:
                        "Tệp .properties của Java (native2ascii). Chỉ đổi ký tự ngoài ASCII thành \\uXXXX và để nguyên phần còn lại.",
                    c: "Chuỗi C và C++. Viết byte UTF-8 thành \\xHH (thành bát phân \\ooo với “Dạng”).",
                    css: "\\ và thập lục phân của CSS (một đến sáu chữ số). Thêm một dấu cách để không dính vào ký tự tiếp theo.",
                    "percent-u":
                        "Giống escape() của JavaScript cũ. Một tính năng cũ chỉ còn trong phụ lục của tiêu chuẩn (Annex B).",
                    regex: "Thêm \\ trước các ký tự có nghĩa trong biểu thức chính quy, để chúng chỉ khớp với chính chúng.",
                    shell: "Bao trong dấu nháy đơn của POSIX shell. ' bên trong được viết thành '\"'\"'.",
                    sql: "'…' của SQL. ' bên trong được viết thành ''. Tắt “Bao trong dấu nháy” để chỉ viết phần bên trong.",
                    csv: 'RFC 4180. Khi có dấu phẩy, dấu nháy hoặc xuống dòng, bao trong "…" và viết " thành "".',
                },
            },
        },
        mail: {
            title: "Mã hóa email",
            text: {
                summary: [
                    "Email ban đầu được xây dựng để chỉ truyền văn bản ASCII 7 bit. Vì vậy để gửi nội dung hay tiêu đề bằng tiếng Hàn hoặc văn bản ngoài ASCII khác, phải bọc nó trong ASCII, và MIME định nghĩa cách làm — nội dung bằng Base64 hoặc Quoted-Printable, các header như tiêu đề bằng encoded-word dạng =?UTF-8?B?…?=.",
                    "Quoted-Printable hợp với văn bản phần lớn là tiếng Anh. Nó giữ nguyên ký tự ASCII và chỉ viết các byte khác thành =XX, nên người ta vẫn đọc được. UTF-7 là một cách cũ để viết ký tự Unicode bằng ASCII, và IMAP viết tên hộp thư bằng một biến thể của nó.",
                ],
                facts: [
                    {
                        label: "Quoted-Printable",
                        value: "=XX — ba ký tự mỗi byte, mỗi dòng tối đa 76 ký tự, dấu = ở cuối dòng là nối dòng",
                    },
                    { label: "Encoded-word", value: "=?…?B?…?= hoặc =?…?Q?…?= — mỗi cái tối đa 75 ký tự" },
                    { label: "UTF-7", value: "Bắt đầu bằng +, viết UTF-16 bằng Base64, kết thúc bằng -" },
                    { label: "IMAP UTF-7", value: "Bắt đầu bằng &, dùng , thay cho / của Base64 — chính & là &-" },
                    { label: "Tiêu chuẩn", value: "RFC 2045 · 2047 (1996) · RFC 2152 (1997) · RFC 3501 (2003)" },
                ],
                diagram:
                    "Cách Quoted-Printable và UTF-7 lần lượt viết từng ký tự cần đổi trong văn bản mẫu. QP viết =XX cho mỗi byte UTF-8 và đổi chính = thành =3D. UTF-7 chuyển ký tự thành UTF-16, viết bằng Base64 và bao trong + và -. Khi chuyển cả một văn bản, các ký tự liền nhau được bao một lần, nên kết quả trong ví dụ bên dưới ngắn hơn.",
                how: [
                    {
                        title: "Quoted-Printable",
                        text: "Ký tự ASCII từ ! đến ~ giữ nguyên, trừ =; các byte khác thành = và hai chữ số thập lục phân viết hoa. Dấu cách hoặc tab ở cuối dòng thành =20 hoặc =09.",
                    },
                    {
                        title: "Xuống dòng",
                        text: "Dòng dài hơn 76 ký tự kết thúc bằng = và tiếp tục ở dòng sau (xuống dòng mềm). Khi đọc, dấu = và dấu xuống dòng đó được bỏ đi. Dấu xuống dòng vốn có của văn bản vẫn là xuống dòng; bật “Nhị phân” để viết cả chúng thành byte, như =0D=0A.",
                    },
                    {
                        title: "Encoded-word (tiêu đề email)",
                        text: "Văn bản được viết thành =?UTF-8?B?Base64?= hoặc =?UTF-8?Q?…?=. Từ dài hơn 75 ký tự được tách thành nhiều từ mà không cắt đôi ký tự nào. Q giống QP nhưng viết dấu cách thành _.",
                    },
                    {
                        title: "UTF-7",
                        text: 'Chữ cái, chữ số và một số ký hiệu giữ nguyên; các ký tự khác được chuyển thành UTF-16, viết bằng Base64 và bao trong + và -. Chính + là +-. Tắt “Giữ nguyên các ký tự tùy chọn” để bao cả các ký tự tùy chọn như ! " #.',
                    },
                    {
                        title: "IMAP UTF-7",
                        text: "Bao bằng & thay vì + và dùng , thay cho / của Base64. Chính & là &-.",
                    },
                ],
                compare: {
                    columns: ["“안녕하세요”", "Dùng trong"],
                    rows: {
                        "quoted-printable": ["=EC=95=88=EB=85=95=ED=95=98=EC=84=B8=EC=9A=94", "Nội dung email"],
                        "mime-header": ["=?UTF-8?B?7JWI64WV7ZWY7IS47JqU?=", "Header email — tiêu đề, tên người gửi"],
                        utf7: ["+xUixVdVYwTjGlA-", "Email kiểu cũ"],
                        "imap-utf7": ["&xUixVdVYwTjGlA-", "Tên hộp thư IMAP"],
                    },
                },
                uses: "Nội dung email (Quoted-Printable, Base64), tiêu đề và tên người gửi (encoded-word), tên tệp đính kèm (“Tham số MIME” trong nhóm mã hóa URL), và tên hộp thư bằng tiếng Hàn hoặc văn bản ngoài ASCII khác trên máy chủ IMAP (UTF-7 sửa đổi cho IMAP).",
                pitfalls: [
                    "Trong Quoted-Printable, = luôn mở đầu một escape. Dấu = trong văn bản phải viết là =3D, còn dấu = ở cuối dòng đánh dấu dòng đó còn tiếp — nó không phải là ký tự.",
                    "Văn bản phần lớn là tiếng Hàn sẽ tăng lên ba ký tự mỗi byte trong Quoted-Printable, dài hơn Base64 (“안녕하세요” trong bảng bên dưới).",
                    "Encoded-word chỉ dùng trong header. =?UTF-8?B?…?= trong nội dung chỉ là các ký tự bình thường.",
                    "UTF-7 viết cùng một văn bản khác nhau tùy theo các ký tự tùy chọn có được giữ nguyên hay không. Khi so sánh, hãy để “Giữ nguyên các ký tự tùy chọn” giống nhau.",
                    "IMAP UTF-7 và UTF-7 có tên giống nhau nhưng không đọc được của nhau (& và +, , và /).",
                ],
                notes: {
                    "quoted-printable":
                        "RFC 2045 §6.7. Bật “Nhị phân” để viết cả dấu xuống dòng thành byte, như =0D=0A.",
                    "mime-header": "RFC 2047. “Kiểu mã hóa” chọn B (Base64) hoặc Q (một dạng giống Quoted-Printable).",
                    utf7: "RFC 2152. Tắt “Giữ nguyên các ký tự tùy chọn” để bao cả các ký tự tùy chọn bằng Base64.",
                    "imap-utf7": "Dạng tên hộp thư của RFC 3501 §5.1.3.",
                },
            },
        },
        compression: {
            title: "Nén",
            text: {
                summary: [
                    "Nén tìm các đoạn lặp lại trong byte và thu nhỏ chúng thành ít byte hơn. Kết quả là byte chứ không phải văn bản, nên công cụ này hiển thị nó ở dạng thập lục phân, và để gửi dưới dạng văn bản cần thêm một lần mã hóa như Base64 — trong thẻ “Mã hóa”, kết quả nén có thể được giữ thành một bước và mã hóa tiếp.",
                    "gzip, zlib (deflate) và raw deflate đều là cùng một loại dữ liệu nén, DEFLATE (RFC 1951), chỉ khác nhau ở phần đầu và phần cuối bao quanh. Brotli (RFC 7932) là một định dạng riêng, có sẵn một từ điển cố định.",
                ],
                facts: [
                    {
                        label: "gzip",
                        value: "Phần đầu 10 byte + DEFLATE + CRC-32 và kích thước gốc, 8 byte (RFC 1952)",
                    },
                    { label: "zlib (deflate)", value: "Phần đầu 2 byte + DEFLATE + Adler-32, 4 byte (RFC 1950)" },
                    { label: "Raw deflate", value: "Chỉ dữ liệu DEFLATE (RFC 1951)" },
                    { label: "Brotli", value: "RFC 7932 (2016) — Content-Encoding: br trong HTTP, phông chữ WOFF 2.0" },
                    { label: "Trình duyệt", value: "Brotli chỉ dùng được nếu trình duyệt hỗ trợ" },
                ],
                diagram:
                    "Kích thước của văn bản mẫu khi nén một lần, và khi lặp lại 50 lần. Văn bản ngắn thậm chí còn to ra vì phần đầu và phần cuối (gzip luôn thêm 18 byte), còn văn bản lặp lại nhiều thì nhỏ đi rất nhiều. Định dạng mà trình duyệt này không hỗ trợ thì để trống.",
                how: [
                    {
                        title: "Tìm phần lặp lại",
                        text: "Khi một dãy byte đã gặp trước đó xuất hiện lại, nó được viết thành “chép bấy nhiêu byte, từ bấy nhiêu byte về trước”.",
                    },
                    {
                        title: "Mã ngắn cho thứ thường gặp",
                        text: "Byte và lệnh chép thường gặp nhận chuỗi bit ngắn, thứ hiếm gặp nhận chuỗi bit dài (mã hóa Huffman).",
                    },
                    {
                        title: "Phần đầu và phần cuối",
                        text: "gzip đặt 10 byte bắt đầu bằng 1f 8b ở phía trước, và CRC-32 cùng kích thước gốc, 8 byte, ở phía sau. zlib thêm 2 byte phía trước và Adler-32, 4 byte, phía sau; raw deflate không thêm gì. Kích thước 34, 22 và 16 byte của văn bản mẫu chính là do khác biệt này.",
                    },
                    {
                        title: "Giải nén",
                        text: "Nếu các byte nén bị hỏng hoặc bị cắt mất, hoặc có byte khác theo sau, công cụ sẽ báo lỗi.",
                    },
                ],
                compare: {
                    columns: ["Phía trước", "Phía sau", "Dùng trong"],
                    rows: {
                        gzip: ["10 byte (1f 8b …)", "CRC-32 và kích thước gốc, 8 byte", "Tệp .gz, gzip trong HTTP"],
                        deflate: ["2 byte", "Adler-32, 4 byte", "deflate trong HTTP, deflate trong CompressionStream"],
                        "deflate-raw": ["Không", "Không", "Bên trong tệp ZIP, yêu cầu SAML"],
                        brotli: ["Không", "Không", "br trong HTTP, phông chữ WOFF 2.0"],
                    },
                },
                uses: "Tài liệu mà máy chủ web gửi đi (Content-Encoding trong HTTP), tệp .gz và .zip, và các giá trị như SAML được nén, rồi qua Base64 và mã hóa URL để đi trong URL.",
                pitfalls: [
                    "Dữ liệu ngắn sẽ to ra khi nén — như dòng đầu tiên của hình minh họa ở trên.",
                    "Tên “deflate” mang hai nghĩa. deflate của HTTP và CompressionStream là dạng có phần đầu zlib, còn raw deflate không có phần đầu. Chúng không đọc được của nhau.",
                    "Byte đã nén không phải văn bản. Sao chép như văn bản sẽ làm hỏng byte, nên chúng phải qua một kiểu mã hóa như Base64.",
                    "Brotli khác nhau tùy trình duyệt. Ở nơi trình duyệt không hỗ trợ, công cụ hiện “Trình duyệt này không hỗ trợ”.",
                ],
                notes: {
                    gzip: "RFC 1952. Kết quả bắt đầu bằng 1f 8b.",
                    deflate: "Dạng zlib của RFC 1950 — giống deflate trong CompressionStream.",
                    "deflate-raw": "Chỉ dữ liệu DEFLATE của RFC 1951 — không có phần đầu, không có phần cuối.",
                    brotli: "RFC 7932. Chỉ hoạt động nếu trình duyệt hỗ trợ.",
                },
            },
        },
    },
};
