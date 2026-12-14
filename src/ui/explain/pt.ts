import type { Explanation } from "./table";

export const pt: Explanation = {
    labels: {
        list: "Páginas do guia",
        facts: "Em resumo",
        diagram: "Em imagens",
        how: "Como funciona",
        compare: "Lado a lado",
        encoding: "Codificação",
        uses: "Onde se usa",
        pitfalls: "Erros comuns",
        members: "Codificações desta família",
        examples:
            "O exemplo por baixo de cada codificação é a amostra acima, codificada com as predefinições. As codificações que trabalham com bytes começam por converter o texto em bytes UTF-8. A figura e os exemplos são calculados nesta mesma página.",
        bytes: "Bytes: {size} — mostrados em hexadecimal",
        useIt: "Ver na secção Codificar",
        kinds: {
            bytes: "Trabalha com bytes",
            text: "Trabalha com caracteres",
            compression: "Compressão",
        },
        drawing: {
            sample: "Amostra",
            bytes: "Bytes",
            bits: "Bits",
            groups: "Grupos de {width} bits",
            value: "Valor",
            letter: "Carácter",
            block: "Bloco {index} de {total}",
            skipped: "Blocos do meio omitidos, feitos da mesma forma: {count}",
            filled: "Bits preenchidos com 0",
            padding: "Carácter de preenchimento",
            parts: {
                hrp: "Parte legível por humanos",
                separator: "Separador",
                data: "Dados",
                checksum: "Soma de verificação",
                header: "Linha begin",
                length: "Carácter de comprimento",
                end: "Linhas finais",
            },
            whole: "Todos os bytes ({count})",
            first: "Primeiros 4 bytes",
            number: "Como um só número (decimal)",
            digits: "Dígitos em base {base} e os seus caracteres",
            char: "Carácter",
            codepoint: "Ponto de código",
            utf8: "Bytes UTF-8",
            unchanged: "Caracteres que nenhuma codificação alterou",
            failed: "Não é possível escrever",
            basic: "Caracteres ASCII",
            others: "Outros caracteres",
            delimiter: "Delimitador",
            tail: "Posições e valores dos outros caracteres",
            prefix: "Prefixo IDNA",
            input: "Antes da compressão",
            once: "Amostra uma vez — bytes: {size}",
            repeated: "Amostra repetida {count} vezes — bytes: {size}",
            size: "Bytes: {size}",
            unsupported: "Este browser não o consegue fazer",
        },
    },
    overview: {
        title: "O que é a codificação",
        intro: [
            "A codificação escreve dados noutra forma, segundo regras fixas. As regras são públicas, por isso qualquer pessoa a pode reverter (descodificar). Não esconde nem protege nada — uma palavra-passe ou um token convertido em Base64 não fica protegido.",
            "A codificação é necessária porque cada sítio por onde os dados passam só aceita certos caracteres. Um URL não pode conter espaços nem letras coreanas tal como são, o HTML lê < como o início de uma tag, e o email antigo só transporta caracteres de 7 bits. A codificação embrulha os dados para que passem por esses sítios, e quem os recebe descodifica-os para recuperar os dados originais.",
        ],
        kindsTitle: "Três tipos",
        kinds: {
            bytes: "O Base64, o hexadecimal, a codificação de URL e o Quoted-Printable trabalham com bytes. O texto introduzido é primeiro convertido em bytes por um conjunto de caracteres, e são esses bytes que se codificam. Por isso, outro conjunto de caracteres dá outro resultado — a letra coreana «안» ocupa três bytes em UTF-8, EC 95 88, e dois em EUC-KR, BE C8. O que a descodificação devolve também são bytes, que podem não ser texto (uma imagem, dados comprimidos).",
            text: "As entidades HTML, as sequências de escape das linguagens de programação, o Punycode e os pontos de código trabalham com caracteres. Escrevem os caracteres noutra forma sem passar por bytes, por isso o conjunto de caracteres não importa — «안» (U+C548) pode escrever-se &#xC548; ou &#50504; em HTML, e \\uC548 numa string JSON.",
            compression:
                "O gzip, o deflate e o Brotli reduzem bytes a menos bytes. O resultado são bytes, não texto, por isso, para o levar onde só passa texto, é preciso mais uma codificação, como Base64.",
        },
        adviceTitle: "Qual usar",
        advice: {
            url: {
                title: "Pôr texto numa parte de um URL",
                text: "O texto que entra num URL, como um termo de pesquisa ou o valor de um parâmetro, leva codificação de URL. Os espaços, as letras coreanas e os caracteres com significado num URL, como & = ? /, passam a %XX.",
            },
            binary: {
                title: "Levar dados binários onde só passa texto",
                text: "Para pôr dados binários, como uma imagem ou uma chave, em JSON, XML, email ou num ficheiro de configuração, o habitual é Base64. O tamanho aumenta para cerca de 4/3.",
            },
            address: {
                title: "Pôr dados binários num URL ou num nome de ficheiro",
                text: "O Base64URL, que usa - e _ em vez de + e /, entra tal como está em URLs e nomes de ficheiro. O JWT usa esta forma.",
            },
            html: {
                title: "Mostrar texto tal como é em HTML",
                text: 'Caracteres como < > & " convertidos em entidades HTML aparecem tal como são, em vez de serem lidos como tags.',
            },
            code: {
                title: "Pôr texto numa string no código ou em JSON",
                text: "As aspas, as barras invertidas e as quebras de linha escrevem-se com os escapes dessa linguagem. As regras variam um pouco de linguagem para linguagem, por isso escolha aquela em que escreve.",
            },
            people: {
                title: "Ler e comparar bytes",
                text: "O hexadecimal escreve cada byte com dois caracteres, fáceis de ler e comparar. Um hex dump mostra também os offsets e os caracteres ao lado.",
            },
            size: {
                title: "Tornar os dados mais pequenos",
                text: "A compressão funciona melhor em dados longos com muita repetição. Um texto curto pode até crescer por causa do cabeçalho. O resultado são bytes, por isso, para o enviar como texto, passa-se por Base64.",
            },
        },
        notTitle: "O que não é codificação",
        not: [
            "Um hash (como SHA-256) cria uma impressão digital dos dados. Não há caminho de volta da impressão digital para os dados, por isso não há descodificação.",
            "A encriptação altera os dados para que só quem tem a chave os possa reverter. Uma codificação pode ser revertida por qualquer pessoa, sem chave.",
        ],
    },
    families: {
        base64: {
            title: "Base64",
            text: {
                summary: [
                    "O Base64 escreve bytes com 64 caracteres: A–Z, a–z, 0–9, + e /. Permite levar quaisquer bytes onde só passa texto — email, JSON, URLs — e é a codificação de bytes mais usada. A sua norma é o RFC 4648.",
                    "64 é 2⁶, por isso cada carácter leva exatamente 6 bits. Três bytes (24 bits) passam a quatro caracteres, e o tamanho aumenta para cerca de 4/3.",
                ],
                facts: [
                    { label: "Caracteres", value: "64 caracteres A–Z · a–z · 0–9 · + · /, preenchimento =" },
                    { label: "Blocos", value: "3 bytes (24 bits) → 4 caracteres" },
                    { label: "Tamanho", value: "n bytes → 4 × ⌈n ÷ 3⌉ caracteres, cerca de 1,33×" },
                    { label: "Norma", value: "RFC 4648 (2006)" },
                ],
                diagram:
                    "O primeiro e o último dos blocos de 3 bytes dos bytes UTF-8 da amostra. Os 24 bits são cortados em quatro grupos de 6, e cada valor (0–63) escolhe um carácter. Quando o último bloco tem menos de 3 bytes, acrescentam-se bits 0 (tracejados) para formar os caracteres, e o = completa até quatro.",
                how: [
                    {
                        title: "Agrupar de 3 em 3 bytes",
                        text: "Agrupe os bytes de três em três (24 bits), a partir do início.",
                    },
                    {
                        title: "Cortar em grupos de 6 bits",
                        text: "Corte os 24 bits em quatro grupos de 6. Seis bits formam um número de 0 a 63.",
                    },
                    {
                        title: "Converter em caracteres",
                        text: "Os valores 0–25 dão A–Z; 26–51, a–z; 52–61, 0–9; 62, +; e 63, /. Exemplo: foo é 66 6F 6F → 011001 100110 111101 101111 → 25 · 38 · 61 · 47 → Zm9v.",
                    },
                    {
                        title: "Preencher o fim",
                        text: "Se o último bloco tiver 1 byte, vêm dois caracteres e ==; se tiver 2 bytes, vêm três e =, completando quatro caracteres. f é Zg==, fo é Zm8=.",
                    },
                    {
                        title: "Partir as linhas",
                        text: "O email (MIME) limita as linhas a 76 caracteres no máximo (RFC 2045), e os ficheiros de certificados e chaves (PEM) partem a linha a cada 64 caracteres (RFC 7468). Isto escolhe-se na opção «Comprimento da linha». Ao descodificar, as quebras de linha e os espaços são ignorados.",
                    },
                ],
                compare: {
                    columns: ["Caracteres 62 · 63", "Preenchimento =", "No início"],
                    rows: {
                        base64: ["+ /", "Incluído", "Nada"],
                        base64url: ["- _", "Omitido por predefinição", "Nada"],
                        "data-uri": ["+ /", "Incluído", "data:…;base64,"],
                        "basic-auth": ["+ /", "Incluído", "Basic"],
                    },
                },
                uses: "Anexos de email (MIME), certificados e chaves (PEM), imagens inseridas diretamente em HTML ou CSS (URIs data:), autenticação HTTP Basic, JWT (Base64URL) e dados binários dentro de JSON ou de ficheiros de configuração.",
                pitfalls: [
                    "Base64 não é encriptação. O nome de utilizador e a palavra-passe da autenticação Basic estão apenas escritos em Base64, por isso qualquer pessoa os pode ler — envie-os só por HTTPS.",
                    "Base64 e Base64URL só diferem nos caracteres 62 e 63 (+ / e - _). Uma forma dada ao descodificador da outra falha nesse carácter.",
                    "O = no fim é preenchimento para que o comprimento fique certo. O Base64URL omite-o muitas vezes (o JWT também). Esta ferramenta lê com ou sem =.",
                    "O texto convertido em Base64 depende do conjunto de caracteres. «안녕» («olá» em coreano) é 7JWI64WV em UTF-8 e vsiz5w== em EUC-KR. Se o texto descodificado parecer ilegível, experimente outro conjunto de caracteres.",
                    "A função btoa() do browser dá erro com caracteres fora do Latin-1 (como as letras coreanas). O texto tem de ser primeiro convertido em bytes UTF-8.",
                ],
                notes: {
                    base64: "O alfabeto padrão do RFC 4648 §4. Acrescenta o preenchimento = e permite escolher o comprimento da linha (MIME 76 caracteres, PEM 64).",
                    base64url:
                        "RFC 4648 §5. Usa - _ em vez de + / para entrar tal como está em URLs e nomes de ficheiro. O preenchimento é omitido por predefinição.",
                    "data-uri":
                        "RFC 2397. Põe um ficheiro inteiro num só URL, na forma data:…;base64,…. Entra diretamente no <img src> do HTML ou no CSS.",
                    "basic-auth":
                        "RFC 7617. O cabeçalho de autenticação HTTP que escreve utilizador:palavra-passe em Base64. Converte o texto introduzido em Base64 tal como está e acrescenta Basic à frente.",
                },
            },
        },
        base32: {
            title: "Base32",
            text: {
                summary: [
                    "O Base32 escreve bytes com 32 caracteres. Os do alfabeto padrão são apenas as letras maiúsculas A–Z e os dígitos 2–7, por isso resiste a sítios que ignoram maiúsculas e minúsculas, e é mais fácil de ditar ou copiar à mão do que o Base64. Em contrapartida, cada carácter leva só 5 bits, e o resultado fica cerca de 1,6 vezes mais longo do que o original.",
                    "O RFC 4648 define o alfabeto padrão (§6) e o Base32hex (§7), que começa por 0–9 para que, ao ordenar os resultados, se mantenha a ordem dos bytes originais. O Crockford Base32 e o z-base-32, que deixam de fora caracteres fáceis de confundir, são variantes criadas à parte, a pensar nas pessoas.",
                ],
                facts: [
                    { label: "Caracteres", value: "32 caracteres A–Z · 2–7, preenchimento =" },
                    { label: "Blocos", value: "5 bytes (40 bits) → 8 caracteres" },
                    { label: "Tamanho", value: "n bytes → 8 × ⌈n ÷ 5⌉ caracteres, cerca de 1,6×" },
                    { label: "Maiúsculas/minúsculas", value: "Ignoradas na leitura" },
                    { label: "Norma", value: "RFC 4648 §6 · §7 (2006)" },
                ],
                diagram:
                    "O primeiro e o último dos blocos de 5 bytes dos bytes da amostra. Os 40 bits são cortados em oito grupos de 5, e cada valor (0–31) escolhe um carácter. Quando o último bloco fica incompleto, acrescentam-se bits 0 para formar os caracteres, e o = completa até oito.",
                how: [
                    {
                        title: "Agrupar de 5 em 5 bytes",
                        text: "40 é o menor número divisível por 8 e por 5, por isso 5 bytes dão exatamente oito caracteres.",
                    },
                    {
                        title: "Cortar em grupos de 5 bits",
                        text: "Corte os 40 bits em oito grupos de 5. Cinco bits formam um número de 0 a 31.",
                    },
                    {
                        title: "Converter em caracteres",
                        text: "O alfabeto padrão escreve 0–25 como A–Z e 26–31 como 2–7. O Base32hex escreve 0–9 como 0–9 e 10–31 como A–V.",
                    },
                    {
                        title: "Preencher o fim",
                        text: "Se o último bloco tiver 1, 2, 3 ou 4 bytes, vêm 2, 4, 5 ou 7 caracteres seguidos de 6, 4, 3 ou 1 =, completando oito. f é MY======.",
                    },
                    {
                        title: "Na leitura",
                        text: "Maiúsculas e minúsculas valem o mesmo, e os espaços e as quebras de linha são ignorados. Também lê sem =.",
                    },
                ],
                compare: {
                    columns: ["Caracteres", "Preenchimento", "Diferença"],
                    rows: {
                        base32: ["A–Z 2–7", "=", "Alfabeto padrão"],
                        base32hex: ["0–9 A–V", "=", "Os resultados ordenados mantêm a ordem dos bytes originais"],
                        "base32-crockford": [
                            "0–9 e A–Z sem I L O U",
                            "Nenhum",
                            "Lê O como 0 e I, L como 1, e ignora -",
                        ],
                        zbase32: [
                            "Letras minúsculas e dígitos sem 0 l v 2",
                            "Nenhum",
                            "Reordenado para que os caracteres fáceis de ler fiquem onde aparecem mais",
                        ],
                    },
                },
                uses: "Chaves secretas introduzidas em aplicações de autenticação de dois fatores (OTP) — o segredo de um URI otpauth:// está em Base32. Registos NSEC3 do DNSSEC (Base32hex), nomes de ficheiro onde maiúsculas e minúsculas não contam, códigos que as pessoas ditam ou copiam à mão.",
                pitfalls: [
                    "Base32 e Base32hex têm alfabetos diferentes e não leem o resultado um do outro. Os mesmos bytes dão 5SKY… e TIAO… (veja os exemplos abaixo).",
                    "As chaves secretas OTP escrevem-se sem = (o formato de URI de chaves do Google Authenticator diz para o omitir). Muitas aplicações mostram-nas em grupos de quatro — esta ferramenta ignora os espaços e lê-as sem =.",
                    "Esta ferramenta não acrescenta nem lê os caracteres de verificação do Crockford Base32 (* ~ $ = U).",
                    "O z-base-32 usa apenas letras minúsculas. Escrito em maiúsculas, não pode ser lido.",
                ],
                notes: {
                    base32: "O alfabeto padrão do RFC 4648 §6. Acrescenta o preenchimento =, que se pode omitir com «Preenchimento (=)».",
                    base32hex:
                        "RFC 4648 §7. Usa 0–9 e A–V, por isso os resultados ordenados mantêm a ordem dos bytes originais.",
                    "base32-crockford":
                        "O alfabeto de Douglas Crockford. Deixa de fora I L O U; lê O como 0 e I, L como 1, e ignora os hífenes (-). Sem preenchimento.",
                    zbase32:
                        "Um alfabeto que Zooko O'Whielacronx criou para ser fácil de ler pelas pessoas (2002). Deixa de fora 0 l v 2 e escreve-se em minúsculas. Sem preenchimento.",
                },
            },
        },
        radix: {
            title: "Base58 · Base62 · Base36",
            text: {
                summary: [
                    "Esta família lê todos os bytes como um único número grande e escreve-o em base 58, 62 ou 36. Ao contrário do Base64 e do Base32, que cortam 3 ou 5 bytes de cada vez, não tem blocos e, por isso, não tem preenchimento, e o resultado só tem dígitos e letras — um duplo clique seleciona-o todo, e entra tal como está em URLs e nomes de ficheiro.",
                    "O Base58 é o que o Bitcoin usa para escrever endereços; deixa de fora + / e os caracteres fáceis de confundir — 0 (zero), O (o maiúsculo), I (i maiúsculo), l (L minúsculo). O Base58Check acrescenta no fim um valor de verificação de 4 bytes para apanhar erros de cópia. O Base62 e o Base36 não têm norma, por isso a ordem dos seus caracteres pode variar entre programas.",
                ],
                facts: [
                    { label: "Unidade", value: "A entrada inteira é um só número" },
                    {
                        label: "Tamanho",
                        value: "Base58 cerca de 1,37× · Base62 cerca de 1,34× · Base36 cerca de 1,55×",
                    },
                    {
                        label: "Bytes zero iniciais",
                        value: "Cada um passa a um primeiro carácter do alfabeto (1 no Base58, 0 no Base62 e no Base36)",
                    },
                    {
                        label: "Valor de verificação",
                        value: "Só no Base58Check — os primeiros 4 bytes do SHA-256 aplicado duas vezes",
                    },
                    {
                        label: "Norma",
                        value: "A implementação do Bitcoin para o Base58, nenhuma para o Base62 e o Base36",
                    },
                ],
                diagram:
                    "O Base58 da amostra: todos os bytes lidos como um só número, dividido sucessivamente por 58, e os restos escritos como dígitos em base 58. O valor de cada dígito (0–57) é uma posição no alfabeto 123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz, e o carácter nessa posição é o resultado — o valor 0 é 1, o valor 57 é z.",
                how: [
                    {
                        title: "Ler como um só número",
                        text: "Trate os bytes como dígitos em base 256 e junte-os num só número. n bytes dão um número de 8n bits.",
                    },
                    {
                        title: "Mudar de base",
                        text: "Dividindo esse número sucessivamente por 58 (ou 62, 36) e juntando os restos, obtêm-se os seus dígitos nessa base. Como a entrada inteira é dividida vezes sem conta, o tempo cresce com o quadrado do comprimento — esta ferramenta aceita até 8192 bytes.",
                    },
                    {
                        title: "Converter em caracteres",
                        text: "Cada dígito escreve-se como o carácter nessa posição do alfabeto. O alfabeto Base58 do Bitcoin é 1–9, depois as maiúsculas sem I e O, depois as minúsculas sem l.",
                    },
                    {
                        title: "Manter os bytes zero iniciais",
                        text: "Convertidos num número, os bytes zero iniciais desaparecem (tal como 007 e 7 são o mesmo número). Por isso, cada byte zero inicial fica com um carácter próprio, o primeiro do alfabeto — 00 00 61 62 63 é 11ZiCa em Base58.",
                    },
                    {
                        title: "Acrescentar o valor de verificação (Base58Check)",
                        text: "Acrescente aos bytes os primeiros 4 bytes do SHA-256 aplicado duas vezes e escreva tudo em Base58. Na leitura, volta a calculá-lo e assinala um erro de soma de verificação se não coincidir.",
                    },
                ],
                compare: {
                    columns: ["Base", "Alfabeto", "Norma"],
                    rows: {
                        base58: [
                            "58",
                            "1–9 A–Z a–z sem 0 O I l (também as ordens Flickr e Ripple, em «Alfabeto»)",
                            "Bitcoin",
                        ],
                        base58check: [
                            "58",
                            "Igual ao Base58, com um valor de verificação de 4 bytes no fim",
                            "Bitcoin",
                        ],
                        base36: ["36", "0–9 a–z (também em maiúsculas)", "Nenhuma"],
                        base62: ["62", "0–9 A–Z a–z", "Nenhuma"],
                        "base-custom": ["O número de caracteres dados", "O seu — A–Z por predefinição", "Nenhuma"],
                    },
                },
                uses: "Os endereços mais antigos do Bitcoin são Base58 com um valor de verificação de SHA-256 aplicado duas vezes (como o BIP 173 os descreve). O Base62 e o Base36 servem para IDs curtos, chaves e links curtos que só podem ter letras e dígitos.",
                pitfalls: [
                    "O mesmo nome com outro alfabeto dá outro resultado. O Base58 tem os alfabetos Bitcoin, Flickr e Ripple, e o Base62 e o Base36 não têm norma, por isso a sua ordem pode diferir da de outros programas.",
                    "Escrever à parte os bytes zero iniciais é a regra do Bitcoin e da biblioteca base-x. Um programa que só muda a base de um número grande perde os bytes zero iniciais.",
                    "O comprimento do resultado não depende só do comprimento da entrada. Com o mesmo número de bytes, um número menor pode ter menos um carácter.",
                    "Maiúsculas e minúsculas são diferentes, o que o torna difícil de copiar à mão ou de ditar. É uma das razões por que o Bitcoin passou os novos endereços para Bech32 (BIP 173).",
                    "Não serve para dados longos. Como a entrada inteira é dividida vezes sem conta, fica mais lento com o quadrado do comprimento.",
                ],
                notes: {
                    base58: "O alfabeto do Bitcoin. «Alfabeto» escolhe o alfabeto Flickr ou Ripple.",
                    base58check:
                        "Acrescenta aos bytes os primeiros 4 bytes do SHA-256 aplicado duas vezes e escreve-os em Base58. Não acrescenta byte de versão — o valor de verificação junta-se aos bytes tal como foram dados.",
                    base36: "0–9 e a–z. «Maiúsculas/minúsculas» permite escrevê-lo em maiúsculas; a leitura ignora a diferença.",
                    base62: "Pela ordem 0–9, A–Z, a–z. Maiúsculas e minúsculas contam.",
                    "base-custom":
                        "O alfabeto é escrito por si. O número de caracteres é a base — o A–Z predefinido é base 26.",
                },
            },
        },
        base85: {
            title: "Base85 · basE91 · Base45",
            text: {
                summary: [
                    "Esta família agrupa os bytes em blocos de tamanho fixo, lê cada bloco como um número e escreve-o com alguns dígitos em base 85, 91 ou 45. Quatro bytes (2³² valores) cabem em cinco dígitos em base 85 (85⁵ valores, mais do que 2³²), por isso o Base85 escreve 4 bytes como cinco caracteres — 1,25×, menos do que o 1,33× do Base64.",
                    "O Ascii85 vem do programa btoa e usa-se em PostScript e PDF; o Z85 é a forma do ZeroMQ, com caracteres trocados para caber em strings no código; e o alfabeto do RFC 1924 é o Base85 que o git e o Python usam. O basE91 escreve 13 ou 14 bits de cada vez como dois dígitos em base 91 para ficar mais pequeno, e o Base45 escreve 2 bytes como três dos 45 caracteres do modo alfanumérico dos códigos QR.",
                ],
                facts: [
                    {
                        label: "Blocos",
                        value: "Ascii85 · Z85 · RFC 1924: 4 bytes → 5 caracteres / Base45: 2 bytes → 3 caracteres / basE91: 13 ou 14 bits → 2 caracteres",
                    },
                    { label: "Tamanho", value: "Base85 1,25× · basE91 1,14–1,23× · Base45 1,5×" },
                    {
                        label: "Caracteres do Ascii85",
                        value: "De ! (33) a u (117), quatro bytes zero como z, <~ ~> à volta",
                    },
                    {
                        label: "Norma",
                        value: "RFC 9285 para o Base45, ZeroMQ RFC 32 para o Z85, implementações para os restantes",
                    },
                ],
                diagram:
                    "O Ascii85 dos primeiros 4 bytes da amostra, lidos como um número de 32 bits e escritos como cinco dígitos em base 85. O Ascii85 escreve o valor d de um dígito como o carácter com o código 33 + d — o valor 76 é m, código de carácter 109. Os restantes bytes seguem de 4 em 4 da mesma forma, e tudo fica entre <~ e ~>.",
                how: [
                    {
                        title: "Agrupar de 4 em 4 bytes",
                        text: "Agrupe os bytes de quatro em quatro e leia cada grupo como um número de 0 a 4294967295.",
                    },
                    {
                        title: "Cinco dígitos em base 85",
                        text: "Divida esse número por 85 quatro vezes para obter cinco dígitos. 85⁵ é maior do que 2³², por isso cinco dígitos chegam para escrever quaisquer 4 bytes.",
                    },
                    {
                        title: "Converter em caracteres",
                        text: "O Ascii85 escreve o valor d como o carácter com o código 33 + d (de ! a u); o Z85 e o RFC 1924 usam alfabetos próprios. O Ascii85 abrevia 4 bytes de zeros para o carácter único z.",
                    },
                    {
                        title: "O último bloco",
                        text: "Quando tem menos de 4 bytes, é completado com 0 para o cálculo, e para k bytes só se escrevem k + 1 caracteres. O Z85 não faz isto e só aceita múltiplos de 4 bytes.",
                    },
                    {
                        title: "Base45",
                        text: "Leia 2 bytes como um número de 0 a 65535 e escreva-o como três dígitos em base 45, começando pelo menos significativo. Um último byte isolado dá dois dígitos (RFC 9285 §4).",
                    },
                    {
                        title: "basE91",
                        text: "Junte bits; se o valor de 13 bits for maior do que 88, tire 13 bits, senão 14, e escreva-os como dois dígitos em base 91. Como a quantidade tirada depende dos dados, o comprimento do resultado também depende.",
                    },
                ],
                compare: {
                    columns: ["Blocos", "Tamanho", "Características"],
                    rows: {
                        ascii85: [
                            "4 bytes → 5 caracteres",
                            "1,25×",
                            "Entre <~ ~>, quatro bytes zero como z, usa \" ' \\ < > &",
                        ],
                        z85: [
                            "4 bytes → 5 caracteres",
                            "1,25×",
                            "Sem aspas nem barras invertidas, só múltiplos de 4 bytes",
                        ],
                        base85: ["4 bytes → 5 caracteres", "1,25×", "Alfabeto do RFC 1924 (git, Python)"],
                        base91: ["13 ou 14 bits → 2 caracteres", "1,14–1,23×", "91 caracteres, sem - \\ '"],
                        base45: [
                            "2 bytes → 3 caracteres",
                            "1,5×",
                            "Os 45 caracteres do modo alfanumérico QR (incluindo o espaço)",
                        ],
                    },
                },
                uses: "Dados binários dentro de PDF e PostScript (Ascii85), patches binários do git (alfabeto do RFC 1924) e os códigos QR do Certificado Digital COVID da UE (Base45 — os dados comprimidos são escritos em Base45 e colocados no código QR).",
                pitfalls: [
                    "O nome Base85 abrange várias formas. Ascii85, Z85 e RFC 1924 escrevem os mesmos bytes com caracteres diferentes e não leem o resultado umas das outras — os três exemplos abaixo também são todos diferentes.",
                    "O Z85 só aceita múltiplos de 4 bytes. Acertar o comprimento cabe a quem escreve (ZeroMQ RFC 32). A amostra tem 14 bytes, por isso o exemplo de Z85 falha.",
                    "Os caracteres do Ascii85 incluem \" ' \\ < > &, por isso, para o pôr em JSON, XML ou numa string no código, é preciso mais uma camada de escapes. Foi por isso que surgiu o Z85.",
                    "Os resultados de Base45 podem conter espaços e % (o exemplo abaixo tem). Fora dos códigos QR, e sobretudo em URLs, não serve.",
                    "O basE91 não tem valores de teste oficiais e tem poucas implementações. Confirme que o outro programa o lê antes de trocar dados.",
                ],
                notes: {
                    ascii85:
                        "4 bytes como cinco caracteres. 85 caracteres de ! a u, quatro bytes zero como z. Desative «Envolver em <~ ~>» para escrever sem os marcadores.",
                    z85: "ZeroMQ RFC 32. Os caracteres foram escolhidos para poderem ficar entre aspas no código. Só codifica múltiplos de 4 bytes.",
                    base85: "Escreve 4 bytes de cada vez com o alfabeto do RFC 1924 (0–9 A–Z a–z e 23 símbolos). Igual ao b85encode do Python. O próprio RFC 1924, publicado a 1 de abril de 1996, é uma forma de escrever um endereço IPv6 como um número de 128 bits.",
                    base91: "O basE91 de Joachim Henke. Usa 91 dos 94 caracteres ASCII imprimíveis, deixando de fora - \\ '.",
                    base45: "RFC 9285. Escreve 2 bytes como três dos 45 caracteres do modo alfanumérico dos códigos QR (0–9 A–Z espaço $ % * + - . / :).",
                },
            },
        },
        bech32: {
            title: "Bech32",
            text: {
                summary: [
                    "O Bech32 foi criado para escrever os endereços SegWit do Bitcoin (os que começam por bc1). É formado por uma parte legível por humanos (hrp), o separador 1, os dados com os bytes escritos de 5 em 5 bits e uma soma de verificação de seis caracteres. Nunca mistura maiúsculas e minúsculas e usa só 32 caracteres, sem os que são fáceis de confundir, por isso é fácil de copiar à mão, e a soma de verificação apanha erros de cópia.",
                    "O Bech32m é uma revisão que muda só uma constante no fim do cálculo da soma de verificação (BIP 350). O Bech32 tem uma fraqueza: quando o último carácter é p, inserir ou apagar um q logo antes dele continua a passar na soma de verificação. Por isso, os endereços SegWit da versão 1 em diante escrevem-se em Bech32m.",
                ],
                facts: [
                    {
                        label: "Forma",
                        value: "Parte legível por humanos + 1 + dados + soma de verificação de seis caracteres",
                    },
                    {
                        label: "Caracteres",
                        value: "qpzry9x8gf2tvdw0s3jn54khce6mua7l — 32 caracteres, 0–9 a–z sem 1 b i o",
                    },
                    { label: "Comprimento", value: "No máximo 90 caracteres no total" },
                    {
                        label: "Maiúsculas/minúsculas",
                        value: "Tudo em minúsculas ou tudo em maiúsculas — misturado é inválido",
                    },
                    { label: "Soma de verificação", value: "Deteta sempre até quatro caracteres errados" },
                    { label: "Norma", value: "BIP 173 · BIP 350" },
                ],
                diagram:
                    "O Bech32 da amostra, com a parte legível por humanos «data». Em cima, o resultado dividido nas suas partes; em baixo, como a parte de dados sai dos bytes — os bytes juntos e cortados a cada 5 bits, e cada valor (0–31) escrito como um carácter do alfabeto Bech32. Os bits que sobram são completados com 0 para formar mais um carácter, e não há preenchimento.",
                how: [
                    {
                        title: "Cortar a cada 5 bits",
                        text: "Junte os bytes e corte-os a cada 5 bits, a partir do início. Os bits que sobram são completados com 0. A ordem dos bits é a mesma do Base32; só o alfabeto muda.",
                    },
                    {
                        title: "Converter em caracteres",
                        text: "Escreva os valores 0–31 como o carácter nessa posição de qpzry9x8gf2tvdw0s3jn54khce6mua7l. O valor 0 é q.",
                    },
                    {
                        title: "Acrescentar a soma de verificação",
                        text: "Calcule uma soma de verificação de código BCH sobre a parte legível por humanos e os dados, e acrescente seis caracteres. O Bech32m aplica no fim um XOR com a constante 0x2bc830a3 em vez de 1.",
                    },
                    {
                        title: "Pôr o início",
                        text: "Ponha à frente a parte legível por humanos (bc ou tb no Bitcoin) e o separador 1. A parte legível por humanos também pode conter 1, por isso a leitura toma o último 1 como separador.",
                    },
                ],
                compare: {
                    columns: ["Constante da soma de verificação", "Usado em"],
                    rows: {
                        bech32: ["1", "Endereços SegWit da versão 0 (bc1q…)"],
                        bech32m: ["0x2bc830a3", "Endereços SegWit da versão 1 em diante"],
                    },
                },
                uses: "Os endereços SegWit do Bitcoin. Ao descodificar um endereço Bitcoin cuja parte legível por humanos é bc, tb ou bcrt, esta ferramenta mostra à parte a versão de witness.",
                pitfalls: [
                    "Bech32 e Bech32m só diferem na soma de verificação. Os mesmos dados mudam apenas nos últimos seis caracteres (os dois resultados nos exemplos abaixo), e ler um como o outro falha na soma de verificação.",
                    "Os dados de um endereço Bitcoin não são os bytes tal como estão. O primeiro carácter é a versão de witness (0–16) e segue-se o programa — esta ferramenta reconhece essa forma e mostra a versão à parte.",
                    "Misturar maiúsculas e minúsculas é inválido. Num código QR, escrito todo em maiúsculas, usa o modo alfanumérico e fica mais pequeno.",
                    "Acima de 90 caracteres no total, não pode ser escrito. Com a parte legível por humanos «data», os dados podem ter até 49 bytes.",
                ],
                notes: {
                    bech32: "BIP 173. «Parte legível por humanos» começa como data — para um endereço Bitcoin, é bc.",
                    bech32m: "BIP 350. Só a constante da soma de verificação é diferente; o resto é igual ao Bech32.",
                },
            },
        },
        uu: {
            title: "uuencode · xxencode",
            text: {
                summary: [
                    "O uuencode é uma forma antiga de enviar ficheiros por email ou pelos grupos de notícias da Usenet. Converte bytes em caracteres que os sistemas pelo caminho não estragam. Tal como o Base64, escreve 3 bytes como quatro caracteres de 6 bits, mas cada carácter tem o código do valor mais 32, cada linha começa pelo seu número de bytes, e tudo fica entre uma linha begin e uma linha end.",
                    "O xxencode mantém a mesma estrutura e muda só os caracteres, para + - 0–9 A–Z a–z, para que se mantenham iguais ao passar por sistemas com conjuntos de caracteres diferentes, como ASCII e EBCDIC (mainframes IBM). Ambos deram lugar, na maior parte dos casos, ao Base64 do MIME.",
                ],
                facts: [
                    { label: "Blocos", value: "3 bytes → 4 caracteres" },
                    {
                        label: "Linhas",
                        value: "Até 45 bytes (60 caracteres) por linha, com um carácter de comprimento à frente",
                    },
                    {
                        label: "Caracteres",
                        value: "uuencode: o código de carácter do valor + 32 (o valor 0 é `), xxencode: +-0–9A–Za–z",
                    },
                    { label: "À volta", value: "begin 644 nome … ` … end" },
                    { label: "Norma", value: "POSIX para o uuencode, nenhuma para o xxencode" },
                ],
                diagram:
                    "A amostra em uuencode. Em cima, as partes do resultado — a linha begin, o carácter de comprimento com o número de bytes da linha (32 + bytes), os dados, e depois a linha de zero bytes e a linha end. Em baixo, como surgem os dados: 3 bytes cortados em quatro grupos de 6 bits, cada um escrito como o carácter cujo código é o valor mais 32. Quando o último bloco fica incompleto, é completado com bytes zero e escrevem-se os quatro caracteres, e o valor 0 escreve-se como ` em vez de espaço.",
                how: [
                    {
                        title: "Linha begin",
                        text: "Comece com uma linha com begin, as permissões (644) e o nome do ficheiro. Desative «Linhas begin e end» para escrever só as linhas de dados.",
                    },
                    {
                        title: "45 bytes por linha",
                        text: "Corte os bytes em linhas de 45 e comece cada linha com o carácter do seu número de bytes mais 32. 45 bytes é M (77), por isso, num ficheiro longo, todas as linhas começam por M.",
                    },
                    {
                        title: "3 bytes como quatro caracteres",
                        text: "Corte 3 bytes em quatro grupos de 6 bits e escreva cada valor (0–63) como o carácter com o código valor + 32. O POSIX permite escrever o valor 0 (um espaço) como `, e esta ferramenta escreve `.",
                    },
                    {
                        title: "Linhas finais",
                        text: "Depois da última linha de dados vêm uma linha de zero bytes (um só `) e a linha end.",
                    },
                    {
                        title: "xxencode",
                        text: "A mesma estrutura, com o alfabeto +-0123456789A–Za–z. O carácter de comprimento usa o mesmo alfabeto.",
                    },
                ],
                compare: {
                    columns: ["Caracteres para 0–63", "Carácter de comprimento de uma linha de 45 bytes"],
                    rows: {
                        uuencode: ['Códigos de carácter 32–95 (` ! " # … _), 0 como `', "M"],
                        xxencode: ["+ - 0–9 A–Z a–z", "h"],
                    },
                },
                uses: "Ficheiros enviados pelo email antigo e pela Usenet. O Base64 do MIME tomou o seu lugar, mas ainda se encontra em arquivos antigos e em ferramentas Unix.",
                pitfalls: [
                    "Os caracteres do uuencode incluem muitos símbolos, que se podem estragar ao passar por sistemas que convertem conjuntos de caracteres (ASCII ↔ EBCDIC). O xxencode evita isto usando só letras, dígitos, + e -.",
                    "O uuencode e o Base64 cortam os bits da mesma forma, mas têm alfabetos diferentes e não leem o resultado um do outro. Uma linha begin indica uuencode ou xxencode.",
                    "O POSIX tem também uma forma Base64 que começa por begin-base64. O uuencode desta ferramenta só escreve a forma antiga (begin … end).",
                ],
                notes: {
                    uuencode:
                        "O algoritmo histórico do POSIX. O valor 0 escreve-se como `. «Nome do ficheiro» muda o nome na linha begin.",
                    xxencode: "A estrutura do uuencode com o alfabeto +-0–9A–Za–z. Não tem norma.",
                },
            },
        },
        numbers: {
            title: "Hexadecimal · binário · octal · decimal",
            text: {
                summary: [
                    "A forma mais simples de escrever bytes como números. Um byte é um número de 0 a 255, por isso ocupa dois dígitos hexadecimais, oito dígitos binários, três dígitos octais ou de um a três dígitos decimais. Mais uma notação para mostrar bytes do que uma codificação, permite apontar cada byte no resultado.",
                    "O hexadecimal (Base16 no RFC 4648) é a norma de facto para escrever bytes. Um hex dump é a forma do xxd, que mostra lado a lado o offset, o hexadecimal e os caracteres, 16 bytes por linha.",
                ],
                facts: [
                    { label: "Hexadecimal", value: "2 caracteres por byte (00–ff), 2×" },
                    { label: "Binário", value: "8 caracteres por byte (00000000–11111111)" },
                    { label: "Octal", value: "3 caracteres por byte (000–377)" },
                    { label: "Decimal", value: "1–3 caracteres por byte (0–255)" },
                    { label: "Hex dump", value: "16 bytes por linha — offset · hexadecimal · caracteres" },
                ],
                diagram:
                    "Para cada carácter da amostra, os seus bytes UTF-8 escritos de quatro formas. Uma letra coreana ocupa 3 bytes; as letras latinas e os símbolos, 1 byte. Os dois dígitos hexadecimais são os primeiros 4 bits e os últimos 4 bits do byte; o binário escreve os oito bits tal como estão, e o octal três bits de cada vez (dois no primeiro dígito).",
                how: [
                    {
                        title: "Bytes como números",
                        text: "Um byte é um número de 0 a 255. Só muda a base em que se escreve.",
                    },
                    {
                        title: "Hexadecimal",
                        text: "Os primeiros 4 bits e os últimos 4 bits passam cada um a um carácter 0–9 a–f. Assim, dois dígitos hexadecimais mostram os bits num relance — e é 1110 e c é 1100, por isso ec é 11101100.",
                    },
                    {
                        title: "Separador",
                        text: "«Separador» escolhe um espaço, dois pontos, 0x ou \\x. A leitura aceita qualquer separador.",
                    },
                    {
                        title: "Hex dump",
                        text: "Cada 16 bytes formam uma linha com o offset (oito dígitos hexadecimais), o hexadecimal em pares de bytes e os bytes mostrados como caracteres. Os bytes que não se podem mostrar como caracteres escrevem-se como um ponto (.). Coincide, carácter a carácter, com o que o xxd escreve.",
                    },
                ],
                compare: {
                    columns: ["Um byte", "«안» (EC 95 88 em UTF-8)"],
                    rows: {
                        hex: ["2 caracteres", "ec9588"],
                        hexdump: ["2 caracteres, com o offset e os caracteres em cada linha", "ec95 88"],
                        binary: ["8 caracteres", "11101100 10010101 10001000"],
                        octal: ["3 caracteres", "354 225 210"],
                        decimal: ["1–3 caracteres", "236 149 136"],
                    },
                },
                uses: "Escrever valores feitos de bytes, como hashes e chaves (hexadecimal), espreitar o início de um ficheiro (hex dump), ver cada bit (binário).",
                pitfalls: [
                    "«48» em hexadecimal é um byte (H), não o número 48. Como byte decimal, o mesmo H é 72.",
                    "Em hexadecimal, maiúsculas e minúsculas não têm significado — EC e ec são o mesmo byte. «Maiúsculas/minúsculas» só conta na escrita.",
                    "O texto convertido em hexadecimal depende do conjunto de caracteres. «안» é ec 95 88 em UTF-8 e be c8 em EUC-KR.",
                    "Os bytes decimais ocupam de 1 a 3 dígitos, por isso, escritos com «Separador» em «Nenhum», não se conseguem voltar a separar — um texto escrito assim não pode ser lido.",
                ],
                notes: {
                    hex: "O Base16 do RFC 4648 §8. Escolha «Maiúsculas/minúsculas» e «Separador» (espaço, dois pontos, 0x, \\x).",
                    hexdump: "A forma do xxd. Também lê o que hexdump -C, xxd -a e xxd -s escrevem.",
                    binary: "Oito dígitos de 0 e 1 para cada byte.",
                    octal: "Três dígitos octais para cada byte (000–377).",
                    decimal: "Um número de 0 a 255 para cada byte. «Separador» escolhe um espaço ou uma vírgula.",
                },
            },
        },
        codepoints: {
            title: "Pontos de código",
            text: {
                summary: [
                    "O Unicode dá um número a cada carácter do mundo. Esse número é o ponto de código, escrito como U+ e quatro ou mais dígitos hexadecimais — «안» é U+C548 e 😀 é U+1F600. Um ponto de código é o número de um carácter, não bytes, por isso o conjunto de caracteres não importa.",
                    "O UTF-8 e o UTF-16 são formas de guardar esse número em bytes. O UTF-8 usa de 1 a 4 bytes, conforme o tamanho do número; o UTF-16 usa uma unidade de 2 bytes (até U+FFFF) ou duas, a que se chama par substituto. Os escapes \\u do JavaScript e do Java escrevem unidades UTF-16, por isso 😀 fica em duas: \\uD83D\\uDE00.",
                ],
                facts: [
                    { label: "Intervalo", value: "U+0000 – U+10FFFF" },
                    { label: "Notação U+", value: "Hexadecimal em maiúsculas, quatro dígitos ou mais" },
                    { label: "UTF-8", value: "1 byte até U+007F, 2 até U+07FF, 3 até U+FFFF, 4 acima" },
                    { label: "UTF-16", value: "2 bytes até U+FFFF, um par substituto de 4 bytes acima" },
                ],
                diagram:
                    "Para cada carácter da amostra, lado a lado: o ponto de código, os bytes UTF-8, o ponto de código em decimal e o escape de JavaScript. Uma letra coreana ocupa 3 bytes em UTF-8, mas é um só número como ponto de código. O 😀, acima de U+FFFF, ocupa 4 bytes em UTF-8 e dois substitutos em JavaScript.",
                how: [
                    {
                        title: "De caracteres a números",
                        text: "Procure o número de cada carácter na tabela Unicode. «안» é o número 50504, C548 em hexadecimal.",
                    },
                    {
                        title: "Notação U+",
                        text: "Escreva o número em hexadecimal, com zeros à esquerda até quatro dígitos — a vírgula é U+002C. «Maiúsculas/minúsculas» permite escolher minúsculas.",
                    },
                    {
                        title: "Notação decimal",
                        text: "Escreva o mesmo número em decimal. O &#50504; do HTML é este número.",
                    },
                    {
                        title: "Separador",
                        text: "Os caracteres são separados por espaços. Em decimal, pode escolher «Separar com vírgulas».",
                    },
                ],
                compare: {
                    columns: ["«안»", "«😀»", "Usado em"],
                    rows: {
                        codepoints: ["U+C548", "U+1F600", "Tabelas Unicode, documentos"],
                        "decimal-codepoints": ["50504", "128512", "Referências decimais em HTML, programas"],
                    },
                },
                uses: "Descobrir que carácter é — encontrar caracteres invisíveis (U+200B espaço de largura zero, U+00A0 espaço não separável) ou distinguir caracteres parecidos. Indicar um carácter com exatidão num documento.",
                pitfalls: [
                    "Um ponto de código e os bytes UTF-8 são números diferentes. «안» é U+C548, mas os seus bytes UTF-8 são EC 95 88 — confundi-los e escrever \\xC5\\x48 dá outro carácter.",
                    "O comprimento de uma string em JavaScript e Java conta unidades UTF-16. 😀 é um carácter, mas tem comprimento 2.",
                    "O que parece um carácter pode ser vários pontos de código. «é» pode ser só U+00E9, ou e seguido do acento combinatório U+0301.",
                ],
                notes: {
                    codepoints:
                        "Escreve cada carácter como U+XXXX. «Maiúsculas/minúsculas» permite escolher minúsculas.",
                    "decimal-codepoints":
                        "Os mesmos números em decimal. Ative «Separar com vírgulas» para os separar com vírgulas.",
                },
            },
        },
        url: {
            title: "Codificação de URL",
            text: {
                summary: [
                    "A codificação de URL (percent-encoding) escreve os caracteres que não podem entrar tal como são num URL como % e dois dígitos hexadecimais. O texto é primeiro convertido em bytes, e cada byte passa a um %XX, por isso «안» fica com os seus três bytes UTF-8, %EC%95%88.",
                    "Os caracteres que ficam como estão dependem do uso. Numa parte de um URL (um termo de pesquisa, o valor de um parâmetro), até os caracteres com significado num URL, como & = ? /, têm de mudar; quando se trata um URL completo, esses caracteres têm de ficar para o URL manter a sua estrutura. Os valores que os formulários HTML enviam são ainda outra forma, que escreve o espaço como +.",
                ],
                facts: [
                    { label: "Forma", value: "%XX — três caracteres por byte, hexadecimal em maiúsculas" },
                    { label: "Sempre mantidos", value: "A–Z a–z 0–9 - . _ ~ (não reservados no RFC 3986)" },
                    { label: "Com significado em URLs", value: ": / ? # [ ] @ ! $ & ' ( ) * + , ; =" },
                    { label: "Norma", value: "RFC 3986 (2005), o WHATWG URL Standard para formulários" },
                ],
                diagram:
                    "O que três codificações de URL escrevem para cada carácter da amostra. As três mudam as letras coreanas e os espaços, mas só a codificação para URLs completos mantém = & / ?. A codificação de formulário escreve o espaço como + em vez de %20.",
                how: [
                    {
                        title: "Converter em bytes",
                        text: "O texto é convertido em bytes pelo conjunto de caracteres (UTF-8 por predefinição). Para os URLs de sites antigos que usam EUC-KR, mude o conjunto de caracteres para obter o mesmo resultado.",
                    },
                    {
                        title: "Escolher o que fica",
                        text: "Cada codificação tem um conjunto de caracteres que mantém (tabela abaixo). Todos os outros bytes mudam.",
                    },
                    {
                        title: "Escrever %XX",
                        text: "Cada byte a mudar passa a % e dois dígitos hexadecimais em maiúsculas. O espaço é %20, e o próprio % é %25.",
                    },
                    {
                        title: "Na leitura",
                        text: "O %XX volta a ser bytes, e o conjunto de caracteres transforma-os em texto. Um % não seguido de dois dígitos hexadecimais é assinalado como falha nesse ponto — os browsers deixam esse % como está.",
                    },
                ],
                compare: {
                    columns: ["Mantidos como estão", "Espaço", "& = ? /"],
                    rows: {
                        url: ["A–Z a–z 0–9 - _ . ! ~ * ' ( )", "%20", "Alterados"],
                        "url-reserved": ["Esses, mais ; , / ? : @ & = + $ #", "%20", "Mantidos"],
                        "url-all": ["Nenhum", "%20", "Alterados"],
                        form: ["A–Z a–z 0–9 * - . _", "+", "Alterados"],
                        query: [
                            "Igual ao de formulário — um nome e um valor por linha",
                            "+",
                            "Só se mantém o = entre o nome e o valor",
                        ],
                        rfc8187: ["A–Z a–z 0–9 ! # $ & + - . ^ _ ` | ~", "%20", "Só o & é mantido"],
                        rfc2231: ["Igual ao RFC 8187", "%20", "Só o & é mantido"],
                    },
                },
                uses: "Termos de pesquisa e valores de parâmetros em URLs (codificação de URL), URLs completos (a forma para URL completo), os corpos que os formulários HTML enviam (codificação de formulário) e nomes de ficheiros transferidos em coreano ou noutro texto não ASCII (filename*=UTF-8''… em cabeçalhos HTTP, parâmetros MIME no email).",
                pitfalls: [
                    "Converter um URL completo com «Codificação de URL» muda também :// e / e estraga o URL. Ao contrário, converter o valor de um parâmetro com «URL completo» deixa os & = dentro do valor e corta-o — o a=1&b=… da amostra é um caso destes.",
                    "O + só significa espaço nos formulários. Para enviar um + verdadeiro a um sítio que lê formulários, escreva-o como %2B.",
                    "Codificar duas vezes transforma % em %25 (%20 → %2520). Um %25 num resultado indica que um valor já codificado foi codificado de novo.",
                    "Outro conjunto de caracteres dá outro resultado. «한글» («Hangul» em coreano) é %ED%95%9C%EA%B8%80 em UTF-8 e %C7%D1%B1%DB em EUC-KR.",
                ],
                notes: {
                    url: "Igual ao encodeURIComponent do JavaScript. Para uma parte de um URL — um termo de pesquisa, o valor de um parâmetro, um segmento de um caminho.",
                    "url-reserved":
                        "Igual ao encodeURI. Mantém a estrutura do URL (: / ? # & =) e muda só caracteres como as letras coreanas e os espaços.",
                    "url-all": "Todos os bytes como %XX, incluindo letras e dígitos.",
                    form: "A forma dos formulários HTML (application/x-www-form-urlencoded). Escreve o espaço como +.",
                    query: "Escreve cada linha — um nome e um valor unidos por = — em codificação de formulário e junta as linhas com &. A descodificação separa uma query string ou um URL em nomes e valores, um por linha.",
                    rfc8187:
                        "A forma que indica o conjunto de caracteres nos parâmetros de cabeçalhos HTTP (filename* em Content-Disposition e outros), UTF-8''…. Pode juntar-se uma «Etiqueta de idioma».",
                    rfc2231:
                        "A forma de parâmetros dos cabeçalhos de email (MIME). Escreve-se com *= depois do «Nome do parâmetro».",
                },
            },
        },
        markup: {
            title: "Entidades HTML · XML",
            text: {
                summary: [
                    "Em HTML e XML, < começa uma tag e & começa uma entidade. Por isso, para mostrar esses caracteres tal como são, é preciso escrevê-los por nome ou por número, como &lt; ou &amp;. São as referências de caracteres (entidades); trabalham com caracteres, por isso o conjunto de caracteres não importa.",
                    "O HTML tem 2231 referências com nome, como &copy;, enquanto o XML tem só cinco: &lt; &gt; &amp; &quot; &apos;. Os caracteres sem nome escrevem-se por número nos dois — &#50504; (decimal) ou &#xC548; (hexadecimal).",
                ],
                facts: [
                    { label: "Têm de mudar", value: "Os cinco caracteres < > & \" '" },
                    {
                        label: "Referências com nome",
                        value: "2231 em HTML (incluindo 106 nomes antigos sem ;), 5 em XML",
                    },
                    { label: "Referências numéricas", value: "&#…; (decimal) · &#x…; (hexadecimal)" },
                    { label: "Norma", value: "WHATWG HTML · XML 1.0" },
                ],
                diagram:
                    "A amostra escrita com «Caracteres a escapar» em «Também não ASCII» (por predefinição, só mudam os cinco caracteres especiais). Os dois escrevem os caracteres especiais com os mesmos nomes e as letras coreanas como números hexadecimais. O © tem nome em HTML (&copy;) e escreve-se com ele; o XML não tem nome para ele e escreve um número.",
                how: [
                    {
                        title: "Escolher o que muda",
                        text: "Por predefinição, só mudam os cinco < > & \" '. «Também não ASCII» muda também os caracteres fora do ASCII, como letras coreanas e símbolos, e «Todos os caracteres» (HTML) muda até as letras latinas.",
                    },
                    {
                        title: "Escolher a forma",
                        text: "O HTML escreve um nome (&amp;) quando existe e, se não existir, um número hexadecimal. «Forma» permite usar só decimal ou só hexadecimal. O XML escreve números hexadecimais por predefinição.",
                    },
                    {
                        title: "Na leitura",
                        text: "O HTML é lido como um browser lê o texto do corpo — os 2231 nomes, os nomes antigos sem ; e as exceções nos números (0 é U+FFFD, 0x80–0x9F são os caracteres do Windows-1252). O XML lê só os cinco nomes e os números dos caracteres que o XML permite, e assinala o resto como falha.",
                    },
                ],
                compare: {
                    columns: ["Referências com nome", "Referências numéricas", "©"],
                    rows: {
                        html: ["2231 (&copy; &nbsp; …)", "&#169; · &#xA9;", "&copy;"],
                        xml: ["Cinco: &lt; &gt; &amp; &quot; &apos;", "&#169; · &#xA9;", "&#xA9;"],
                    },
                },
                uses: "Mostrar em HTML o texto que as pessoas introduziram (para não ser lido como tags), pôr texto em XML e RSS, escrever símbolos especiais em documentos.",
                pitfalls: [
                    "Converter caracteres em entidades não basta para tornar todos os sítios seguros. Os valores de atributos têm de estar entre aspas, e alguns sítios precisam de outras regras, como dentro de <script> ou um javascript: num href.",
                    "Converter duas vezes muda o & outra vez (&amp;lt;), e &lt; aparece no ecrã tal como está.",
                    "No texto do corpo, o HTML também lê nomes antigos sem ; — &copy=1 é lido como ©=1. Escrever sempre um & do texto como &amp; é seguro.",
                    "O XML não conhece os nomes do HTML (&nbsp; &copy;). Um texto trazido do HTML falha logo aí quando é lido como XML.",
                ],
                notes: {
                    html: "Conhece os 2231 nomes do WHATWG HTML. Escolha «Caracteres a escapar» e «Forma» (nome, decimal, hexadecimal).",
                    xml: "Os cinco nomes do XML 1.0. Escolha «Caracteres a escapar» e «Forma» (hexadecimal, decimal).",
                },
            },
        },
        punycode: {
            title: "Punycode · nomes de domínio internacionalizados",
            text: {
                summary: [
                    "Originalmente, os nomes de domínio só podiam usar letras, dígitos e hífenes. Os domínios em coreano e noutras escritas funcionam porque cada parte entre os pontos (um rótulo) é convertida numa string ASCII com Punycode e recebe o prefixo xn-- — «한국어.kr» é, na verdade, xn--3e0bk47br7k.kr.",
                    "O Punycode (RFC 3492) começa por copiar tal como estão os caracteres ASCII de um texto e depois escreve, a seguir a um hífen, onde vai cada um dos outros caracteres e qual é, com dígitos em base 36 (a–z 0–9). Os nomes de domínio internacionalizados (IDNA) são a regra que põe xn-- antes desse resultado.",
                ],
                facts: [
                    { label: "Caracteres do resultado", value: "a–z 0–9 - (base 36: a–z são 0–25, 0–9 são 26–35)" },
                    { label: "Delimitador", value: "O último - depois dos caracteres ASCII" },
                    { label: "Prefixo do domínio", value: "xn--" },
                    { label: "Comprimento do rótulo", value: "63 bytes no máximo, incluindo xn--" },
                    { label: "Norma", value: "RFC 3492 (2003) · RFC 5890 · 5891 (2010)" },
                ],
                diagram:
                    "Como a amostra passa a Punycode e a nome de domínio. Os caracteres ASCII ficam como estão, pela ordem, seguidos de um hífen. Para os outros caracteres, o ponto de código que vai para cada posição é calculado como diferenças e escrito como números de comprimento variável em base 36. Um nome de domínio recebe xn-- à frente.",
                how: [
                    {
                        title: "Copiar os caracteres ASCII",
                        text: "Escreva os caracteres ASCII do texto tal como estão, pela ordem, e acrescente - depois deles, se houver algum.",
                    },
                    {
                        title: "Posições e valores dos restantes",
                        text: "Pegando nos caracteres não ASCII um a um, a partir do menor ponto de código, combine «em que posição do texto até ali entra» e «quanto cresceu o ponto de código» num só número (um delta).",
                    },
                    {
                        title: "Base 36 de comprimento variável",
                        text: "Escreva esse número como um número de comprimento variável em base 36. Cada dígito tem um limiar, e um dígito abaixo dele termina o número, por isso os números seguem-se uns aos outros sem delimitadores. O limiar adapta-se aos números anteriores (bias).",
                    },
                    {
                        title: "Acrescentar xn-- (IDNA)",
                        text: "Um nome de domínio é convertido rótulo a rótulo. Os rótulos só com ASCII ficam como estão; os outros passam a minúsculas e a NFC, são convertidos em Punycode e recebem xn--.",
                    },
                ],
                compare: {
                    columns: ["«한국어.kr»", "«Bücher.de»"],
                    rows: {
                        punycode: [".kr-lt8l948gbwt", "Bcher.de-65a"],
                        idna: ["xn--3e0bk47br7k.kr", "xn--bcher-kva.de"],
                    },
                },
                uses: "Tratar domínios não ASCII, como os coreanos ou japoneses, no DNS, em certificados e em endereços de email. Um domínio coreano escrito na barra de endereço de um browser é, na verdade, convertido na forma xn-- para estabelecer a ligação.",
                pitfalls: [
                    "Um resultado Punycode, por si só, não é um domínio. Converter 한국어.kr inteiro com «Punycode» trata o ponto como parte de um só texto e dá um valor errado (tabela acima) — para domínios, use «Nome de domínio internacionalizado».",
                    "O Punycode mantém maiúsculas e minúsculas (Bücher → Bcher-kva). Os domínios ignoram essa diferença, por isso o IDNA passa tudo a minúsculas antes de converter.",
                    "Há domínios falsos feitos com caracteres parecidos (а cirílico em vez de a latino). Vistos na forma xn--, aparecem como domínios diferentes.",
                    "O IDNA desta ferramenta faz só NFC e minúsculas. Não faz o resto do mapeamento UTS #46 (caracteres de largura total, filtragem de caracteres não permitidos), por isso nomes raros podem dar resultados diferentes dos browsers.",
                ],
                notes: {
                    punycode: "RFC 3492. Converte o texto inteiro de uma vez e não acrescenta xn--.",
                    idna: "Passa cada rótulo de um nome de domínio a NFC e minúsculas, converte-o em Punycode e acrescenta xn--. Na leitura, só converte de volta os rótulos xn--.",
                },
            },
        },
        escapes: {
            title: "Sequências de escape",
            text: {
                summary: [
                    'No código, as strings ficam entre aspas. Por isso, as aspas dentro de uma string, a barra invertida que inicia os escapes e caracteres como as quebras de linha não podem ser escritos tal como são; escrevem-se como escapes que começam por uma barra invertida, como \\" \\\\ \\n. As linguagens diferem um pouco no que tem de mudar e na forma de escrever caracteres como as letras coreanas.',
                    "O JavaScript e o Java escrevem os caracteres como unidades UTF-16, \\uXXXX; o Python escreve pontos de código como \\uXXXX e \\UXXXXXXXX; o C e os bytes do Python escrevem os bytes UTF-8 como \\xHH. A shell, o SQL e o CSV colocam entre aspas em vez de usarem barras invertidas.",
                ],
                facts: [
                    {
                        label: "Têm de mudar",
                        value: "As aspas da linguagem, a barra invertida e caracteres de controlo como as quebras de linha",
                    },
                    { label: "JSON", value: '" \\ e U+0000–U+001F sempre (RFC 8259 §7)' },
                    {
                        label: "«안» (coreano)",
                        value: "\\uC548 (JavaScript · Java) · \\uc548 (Python) · \\xec\\x95\\x88 (C) · \\c548 (CSS)",
                    },
                    { label: "Acima de U+FFFF «😀»", value: "\\uD83D\\uDE00 (par substituto) · \\U0001f600 (Python)" },
                ],
                diagram:
                    "Como três linguagens escrevem os caracteres da amostra que mudam. As aspas, a tabulação, a barra invertida e a quebra de linha têm os mesmos escapes curtos nas três, mas o JSON deixa as letras coreanas como estão, o JavaScript escreve unidades UTF-16 e o C escreve bytes UTF-8.",
                how: [
                    {
                        title: "O que tem de mudar",
                        text: "Mude os caracteres que terminam uma string ou iniciam um escape nessa linguagem (aspas, barra invertida) e os caracteres de controlo, como as quebras de linha e as tabulações.",
                    },
                    {
                        title: "Escapes curtos",
                        text: "Os caracteres de controlo mais comuns escrevem-se de forma curta, como \\n (quebra de linha), \\t (tabulação) e \\r.",
                    },
                    {
                        title: "Caracteres fora do ASCII",
                        text: "O JSON deixa-os como estão por predefinição («Escapar caracteres não ASCII» muda isso). O JavaScript e o Java escrevem \\uXXXX, o Python \\uXXXX e \\UXXXXXXXX, o CSS \\ e hexadecimal seguido de um espaço, e o C e os bytes do Python \\xHH para cada byte UTF-8.",
                    },
                    {
                        title: "Linguagens que usam aspas",
                        text: "A shell coloca entre aspas simples e escreve um ' interior como '\"'\"'; o SQL escreve um ' dentro de '…' como ''; o CSV coloca entre \"…\" quando é preciso e escreve um \" interior como \"\".",
                    },
                ],
                compare: {
                    columns: ["«안»", "Quebra de linha", "«'»", "«😀»"],
                    rows: {
                        json: ["안", "\\n", "'", "😀"],
                        javascript: ["\\uC548", "\\n", "\\'", "\\uD83D\\uDE00"],
                        python: ["\\uc548", "\\n", "'", "\\U0001f600"],
                        "python-bytes": ["b'\\xec\\x95\\x88'", "b'\\n'", 'b"\'"', "b'\\xf0\\x9f\\x98\\x80'"],
                        java: ["\\uC548", "\\n", "\\'", "\\uD83D\\uDE00"],
                        properties: ["\\uC548", "Tal como está", "'", "\\uD83D\\uDE00"],
                        c: ["\\xec\\x95\\x88", "\\n", "'", "\\xf0\\x9f\\x98\\x80"],
                        css: ["\\c548 + espaço", "\\a + espaço", "'", "\\1f600 + espaço"],
                        "percent-u": ["%uC548", "%0A", "%27", "%uD83D%uDE00"],
                        regex: ["안", "Tal como está", "'", "😀"],
                        shell: ["'안'", "Tal como está dentro de '…'", "''\"'\"''", "'😀'"],
                        sql: ["'안'", "Tal como está dentro de '…'", "''''", "'😀'"],
                        csv: ["안", 'Entre "…"', "'", "😀"],
                    },
                },
                uses: "Escrever JSON à mão, colar texto no código, ler texto como \\uC548 em logs, pôr valores em comandos da shell ou em SQL.",
                pitfalls: [
                    "As regras variam de linguagem para linguagem, por isso os escapes de outra linguagem falham ou são lidos de outra forma. O \\U0001f600 do Python não existe em JavaScript, e o \\' do JavaScript é um escape inválido em JSON.",
                    "O Java converte os escapes \\u em caracteres antes de ler o código. Por isso, o literal de carácter '\\u000a' passa a ser uma quebra de linha real e não compila (JLS §3.3) — escreva a quebra de linha como \\n.",
                    'O \\x do C lê todos os dígitos hexadecimais que vierem a seguir. Escrever B logo a seguir a \\xA dá o byte único \\xAB, por isso divida a string, como em "\\xA" "B".',
                    "Dentro das strings JSON, as letras coreanas não precisam de escape. \\uC548 e 안 são o mesmo carácter.",
                    "Escapar valores para a shell ou para SQL é o último recurso. Sempre que possível, use consultas parametrizadas em SQL e uma lista de argumentos na shell.",
                ],
                notes: {
                    json: 'RFC 8259. «Escapar caracteres não ASCII» escreve também as letras coreanas como \\uXXXX, e «Colocar entre aspas» acrescenta " nas duas pontas.',
                    javascript:
                        "Strings ECMAScript. «Escapes curtos» escreve \\xHH, e «Escapes com chavetas» a forma \\u{1F600}.",
                    python: "Strings Python (unicode_escape). Acima de U+FFFF, \\U e oito dígitos.",
                    "python-bytes": "Escreve os bytes UTF-8 como b'…', tal como repr(bytes).",
                    java: "Strings Java e C#. Só o \\uXXXX de quatro dígitos, por isso, acima de U+FFFF, escreve dois substitutos.",
                    properties:
                        "Ficheiros .properties do Java (native2ascii). Muda só os caracteres fora do ASCII para \\uXXXX e deixa o resto como está.",
                    c: "Strings C e C++. Escreve os bytes UTF-8 como \\xHH (em octal, \\ooo, com «Forma»).",
                    css: "O \\ e hexadecimal do CSS (de um a seis dígitos). Acrescenta um espaço para não se juntar ao carácter seguinte.",
                    "percent-u":
                        "Igual ao escape() do JavaScript antigo. Uma funcionalidade antiga que só resta num anexo da norma (Annex B).",
                    regex: "Põe \\ antes dos caracteres com significado nas expressões regulares, para que correspondam só a si próprios.",
                    shell: "Coloca entre as aspas simples da shell POSIX. Um ' interior escreve-se como '\"'\"'.",
                    sql: "O '…' do SQL. Um ' interior escreve-se como ''. Desative «Colocar entre aspas» para escrever só o interior.",
                    csv: 'RFC 4180. Com uma vírgula, aspas ou uma quebra de linha, coloca entre "…" e escreve " como "".',
                },
            },
        },
        mail: {
            title: "Codificações de email",
            text: {
                summary: [
                    "O email foi criado para transportar só texto ASCII de 7 bits. Por isso, para enviar um corpo ou um assunto em coreano ou noutro texto não ASCII, é preciso embrulhá-lo em ASCII, e o MIME definiu como — o corpo em Base64 ou Quoted-Printable, e cabeçalhos como o assunto como palavras codificadas da forma =?UTF-8?B?…?=.",
                    "O Quoted-Printable serve para texto sobretudo em inglês. Mantém os caracteres ASCII como estão e escreve só os outros bytes como =XX, por isso continua legível para as pessoas. O UTF-7 é uma forma antiga de escrever caracteres Unicode em ASCII, e o IMAP escreve os nomes das caixas de correio com uma variante dele.",
                ],
                facts: [
                    {
                        label: "Quoted-Printable",
                        value: "=XX — três caracteres por byte, linhas de 76 caracteres no máximo, um = no fim da linha continua-a",
                    },
                    { label: "Palavra codificada", value: "=?…?B?…?= ou =?…?Q?…?= — no máximo 75 caracteres cada" },
                    { label: "UTF-7", value: "Começa com +, escreve UTF-16 em Base64, termina com -" },
                    { label: "IMAP UTF-7", value: "Começa com &, usa , em vez da / do Base64 — o próprio & é &-" },
                    { label: "Norma", value: "RFC 2045 · 2047 (1996) · RFC 2152 (1997) · RFC 3501 (2003)" },
                ],
                diagram:
                    "Como o Quoted-Printable e o UTF-7 escrevem, um a um, os caracteres da amostra que mudam. O QP escreve =XX para cada byte UTF-8 e muda o próprio = para =3D. O UTF-7 converte os caracteres em UTF-16, escreve-os em Base64 e coloca-os entre + e -. Ao converter um texto inteiro, os caracteres seguidos ficam juntos entre o mesmo + e -, por isso os resultados nos exemplos abaixo são mais curtos.",
                how: [
                    {
                        title: "Quoted-Printable",
                        text: "Os caracteres ASCII de ! a ~ ficam como estão, exceto o =; os outros bytes passam a = e dois dígitos hexadecimais em maiúsculas. Um espaço ou uma tabulação no fim da linha passa a =20 ou =09.",
                    },
                    {
                        title: "Partir as linhas",
                        text: "Uma linha com mais de 76 caracteres termina com = e continua na linha seguinte (uma quebra de linha suave). A leitura remove o = e essa quebra de linha. As quebras de linha do próprio texto continuam a ser quebras de linha; ative «Binário» para as escrever também como bytes, como =0D=0A.",
                    },
                    {
                        title: "Palavras codificadas (assuntos de email)",
                        text: "O texto escreve-se como =?UTF-8?B?Base64?= ou =?UTF-8?Q?…?=. Uma palavra com mais de 75 caracteres é dividida em várias palavras, sem partir caracteres. O Q é como o QP, mas escreve o espaço como _.",
                    },
                    {
                        title: "UTF-7",
                        text: 'As letras, os dígitos e alguns símbolos ficam como estão; os outros caracteres são convertidos em UTF-16, escritos em Base64 e colocados entre + e -. O próprio + é +-. Desative «Deixar os caracteres opcionais como estão» para colocar também entre + e - caracteres opcionais como ! " #.',
                    },
                    {
                        title: "IMAP UTF-7",
                        text: "Começa com & em vez de + e usa , em vez da / do Base64. O próprio & é &-.",
                    },
                ],
                compare: {
                    columns: ["«안녕하세요»", "Usado em"],
                    rows: {
                        "quoted-printable": ["=EC=95=88=EB=85=95=ED=95=98=EC=84=B8=EC=9A=94", "Corpo dos emails"],
                        "mime-header": [
                            "=?UTF-8?B?7JWI64WV7ZWY7IS47JqU?=",
                            "Cabeçalhos de email — assunto, nome do remetente",
                        ],
                        utf7: ["+xUixVdVYwTjGlA-", "Email antigo"],
                        "imap-utf7": ["&xUixVdVYwTjGlA-", "Nomes das caixas de correio IMAP"],
                    },
                },
                uses: "Corpo dos emails (Quoted-Printable, Base64), assuntos e nomes de remetentes (palavras codificadas), nomes de anexos («Parâmetro MIME», na família da codificação de URL) e nomes de caixas de correio em coreano ou noutro texto não ASCII em servidores IMAP (UTF-7 modificado do IMAP).",
                pitfalls: [
                    "No Quoted-Printable, o = começa sempre um escape. Um = no texto tem de se escrever como =3D, e um = no fim da linha indica que a linha continua — não é um carácter.",
                    "Um texto sobretudo em coreano passa a três caracteres por byte em Quoted-Printable, mais longo do que em Base64 («안녕하세요» na tabela abaixo).",
                    "As palavras codificadas só se usam nos cabeçalhos. =?UTF-8?B?…?= num corpo são apenas caracteres.",
                    "O UTF-7 escreve o mesmo texto de forma diferente conforme os caracteres opcionais fiquem ou não como estão. Ao comparar, use o mesmo valor em «Deixar os caracteres opcionais como estão».",
                    "O UTF-7 do IMAP e o UTF-7 têm nomes parecidos, mas não leem o resultado um do outro (& e +, , e /).",
                ],
                notes: {
                    "quoted-printable":
                        "RFC 2045 §6.7. Ative «Binário» para escrever também as quebras de linha como bytes, como =0D=0A.",
                    "mime-header":
                        "RFC 2047. «Codificação» escolhe B (Base64) ou Q (uma forma semelhante a Quoted-Printable).",
                    utf7: "RFC 2152. Desative «Deixar os caracteres opcionais como estão» para escrever também os caracteres opcionais em Base64.",
                    "imap-utf7": "A forma de nomes de caixas de correio do RFC 3501 §5.1.3.",
                },
            },
        },
        compression: {
            title: "Compressão",
            text: {
                summary: [
                    "A compressão encontra repetições nos bytes e reduz-os a menos bytes. O resultado são bytes, não texto, por isso esta ferramenta mostra-o em hexadecimal, e para o enviar como texto é preciso mais uma codificação, como Base64 — na secção Codificar, um resultado comprimido pode ficar como passo e ser codificado de novo.",
                    "O gzip, o zlib (deflate) e o raw deflate têm todos os mesmos dados comprimidos, DEFLATE (RFC 1951), e só diferem no cabeçalho e no rodapé à volta deles. O Brotli (RFC 7932) é um formato à parte, com um dicionário fixo incorporado.",
                ],
                facts: [
                    {
                        label: "gzip",
                        value: "Cabeçalho de 10 bytes + DEFLATE + CRC-32 e tamanho original, 8 bytes (RFC 1952)",
                    },
                    { label: "zlib (deflate)", value: "Cabeçalho de 2 bytes + DEFLATE + Adler-32, 4 bytes (RFC 1950)" },
                    { label: "raw deflate", value: "Só os dados DEFLATE (RFC 1951)" },
                    {
                        label: "Brotli",
                        value: "RFC 7932 (2016) — Content-Encoding: br em HTTP, tipos de letra WOFF 2.0",
                    },
                    { label: "Browser", value: "Brotli só onde o browser o consegue fazer" },
                ],
                diagram:
                    "Os tamanhos da amostra comprimida uma vez e repetida 50 vezes. Um texto curto até cresce por causa do cabeçalho e do rodapé (o gzip acrescenta sempre 18 bytes), enquanto um texto com muita repetição encolhe muito. Os formatos que este browser não consegue fazer ficam vazios.",
                how: [
                    {
                        title: "Encontrar repetições",
                        text: "Quando uma sequência de bytes já vista volta a aparecer, escreve-se como «copiar tantos bytes de tantos bytes atrás».",
                    },
                    {
                        title: "Códigos curtos para o que é comum",
                        text: "Os bytes e as instruções de cópia frequentes recebem sequências de bits curtas, e os raros, sequências longas (codificação de Huffman).",
                    },
                    {
                        title: "Cabeçalho e rodapé",
                        text: "O gzip põe à frente 10 bytes que começam por 1f 8b e, atrás, o CRC-32 e o tamanho original, 8 bytes. O zlib acrescenta 2 bytes à frente e o Adler-32, 4 bytes, atrás; o raw deflate não acrescenta nada. Os tamanhos da amostra, 34, 22 e 16 bytes, mostram exatamente esta diferença.",
                    },
                    {
                        title: "Descomprimir",
                        text: "Se os bytes comprimidos estiverem danificados ou cortados, ou se vierem outros bytes a seguir, é assinalada uma falha.",
                    },
                ],
                compare: {
                    columns: ["No início", "No fim", "Usado em"],
                    rows: {
                        gzip: [
                            "10 bytes (1f 8b …)",
                            "CRC-32 e tamanho original, 8 bytes",
                            "Ficheiros .gz, gzip em HTTP",
                        ],
                        deflate: ["2 bytes", "Adler-32, 4 bytes", "deflate em HTTP, deflate em CompressionStream"],
                        "deflate-raw": ["Nada", "Nada", "Dentro de ficheiros ZIP, pedidos SAML"],
                        brotli: ["Nada", "Nada", "br em HTTP, tipos de letra WOFF 2.0"],
                    },
                },
                uses: "Documentos que os servidores web enviam (Content-Encoding em HTTP), ficheiros .gz e .zip, e valores como os do SAML, que são comprimidos e depois passam por Base64 e codificação de URL para seguirem num URL.",
                pitfalls: [
                    "Os dados curtos crescem ao ser comprimidos — como na primeira linha da figura acima.",
                    "O nome «deflate» quer dizer duas coisas. O deflate do HTTP e do CompressionStream é a forma com cabeçalho zlib, e o raw deflate não tem cabeçalho. Não leem o resultado um do outro.",
                    "Os bytes comprimidos não são texto. Copiados como texto, os bytes estragam-se, por isso passam por uma codificação como Base64.",
                    "O suporte de Brotli varia de browser para browser. Quando este browser não o consegue fazer, a ferramenta mostra «Este browser não o consegue fazer».",
                ],
                notes: {
                    gzip: "RFC 1952. O resultado começa por 1f 8b.",
                    deflate: "A forma zlib do RFC 1950 — igual ao deflate do CompressionStream.",
                    "deflate-raw": "Só os dados DEFLATE do RFC 1951 — sem cabeçalho nem rodapé.",
                    brotli: "RFC 7932. Só funciona onde o browser o consegue fazer.",
                },
            },
        },
    },
};
