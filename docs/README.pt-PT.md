<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="Ícone da aplicação"></p>

<h1 align="center">Codificador/descodificador para a web</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white">
  <img alt="Svelte 5" src="https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/pt/services/encoder-decoder/">Site</a> · <a href="https://hobbyworker.me/pt/projects/encoder-decoder/">Blog</a> · <a href="mailto:support@hobbyworker.me">Contacto</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <b>Português (Portugal)</b> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

Um componente web que codifica um texto ou um ficheiro com várias codificações de uma só vez — de início,
Base64, Base64URL, hexadecimal, codificação de URL, entidades HTML e string JavaScript; depois de ativada,
qualquer uma das 61 — e que descodifica no sentido inverso: cole um valor codificado e a ferramenta descobre de
que codificação se trata e mostra o original. Um valor codificado várias vezes é descodificado camada a camada,
e cada camada é um passo a que se pode voltar. Tudo acontece no browser: o texto, o ficheiro e os resultados
nunca são enviados para lado nenhum.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="O Codificador/descodificador na secção Codificar com uma frase escrita: os resultados em Base64, Base64URL, hexadecimal, codificação de URL, entidades HTML e string JavaScript, cada um com botões para as opções, para copiar, para transferir e para codificar novamente">
  </picture>
</p>

| Grupo                | Codificações                                                                                                                                                                                                                                                                                                    |
| -------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Base64 e afins       | Base64 · Base64URL · Base32 · Base32hex · Crockford Base32 · z-base-32 · Base45 · Base58 · Base58Check · Base36 · Base62 · Ascii85 · Z85 · Base85 (RFC 1924) · basE91 · Bech32 · Bech32m · uuencode · xxencode · Alfabeto personalizado                                                                         |
| Bytes como números   | Hexadecimal · Hex dump · Binário · Octal · Bytes em decimal · Pontos de código Unicode · Pontos de código em decimal                                                                                                                                                                                            |
| URL e Web            | Codificação de URL · Codificação de URL (URL completo) · Codificação de URL (todos os caracteres) · Codificação de formulário · Query string · Entidades HTML · Escapes XML · Punycode · Nome de domínio internacionalizado · Data URI · Autenticação HTTP Basic · Parâmetro de cabeçalho HTTP · Parâmetro MIME |
| Sequências de escape | String JSON · String JavaScript · String Python · Bytes Python · String Java e C# · Java .properties · String C · Escapes CSS · Escapes %u · Expressão regular · Aspas para a shell · String SQL · Campo CSV                                                                                                    |
| Email                | Quoted-Printable · Palavra codificada MIME · UTF-7 · UTF-7 modificado do IMAP                                                                                                                                                                                                                                   |
| Compressão           | gzip · zlib (deflate) · Raw deflate · Brotli                                                                                                                                                                                                                                                                    |

- **Descodificar** — cole um valor e todas as codificações tentam lê-lo. As leituras aparecem da melhor para a
  pior, a primeira assinalada com **Mais provável** quando o valor tem as marcas dessa codificação e o que daí
  resulta parece ser alguma coisa; as leituras que dão o mesmo resultado são mostradas como uma só, e as pouco
  prováveis, as codificações que não mudaram nada e as que não o conseguiram ler — com o que correu mal — ficam
  recolhidas.
- **Descodificar todas as camadas** — um valor codificado várias vezes (por exemplo, um texto com codificação de
  URL dentro de Base64) é descodificado até ao fim assim que é introduzido, até 8 camadas. Cada camada é um
  passo; carregue num passo para ver o respetivo resultado, e vá e volte entre eles. Com o interruptor
  desativado, é descodificada uma camada de cada vez.
- **Passos** — qualquer resultado pode ser tomado como a entrada seguinte, para codificar ou para descodificar,
  pelo que uma cadeia como gzip, depois Base64, depois codificação de URL se constrói um passo de cada vez.
- **Ficheiros e bytes** — em vez de um texto, é possível largar, colar ou escolher um ficheiro com até 10 MB. O
  que resulta da descodificação nem sempre é texto: os bytes são mostrados com o seu tamanho, os primeiros bytes
  em hexadecimal e o tipo de ficheiro que são, uma imagem com pré-visualização, e são transferidos com a
  extensão desse tipo.
- **Conjuntos de caracteres** — uma codificação que trabalha com bytes começa por converter o texto em bytes, em
  UTF-8 ou em qualquer um de 30 conjuntos de caracteres (UTF-16, UTF-32, EUC-KR, Shift_JIS, GBK, Big5,
  windows-1252 e outros), com uma marca de ordem de bytes e fins de linha do Windows quando pedido. Os bytes
  descodificados são lidos como texto no mesmo conjunto de caracteres.
- **Opções** — a maior parte das codificações tem as suas: o preenchimento e o comprimento da linha do Base64, o
  alfabeto do Base58, o separador e as maiúsculas ou minúsculas do hexadecimal, os caracteres que um escape
  altera, e assim por diante.
- **Guia** — uma terceira secção explica as codificações, com uma página para cada família: as suas
  características, uma figura feita pela própria ferramenta a partir de uma amostra, como funciona, onde se usa
  e os erros comuns.

<p align="center"><img src="../.github/decode.png" width="720" alt="A secção Descodificar com a definição Descodificar todas as camadas ativada e um valor Base64 colado: os passos Entrada, Base64 e Codificação de URL, e o resultado do último passo, a frase de onde se partiu"></p>

<p align="center"><img src="../.github/guide.png" width="720" alt="A secção Guia aberta no Base64: a lista de páginas à esquerda e, à direita, uma tabela de características — 64 caracteres, 3 bytes para 4 caracteres, RFC 4648 — por cima de uma figura com os bytes e os bits de uma amostra reagrupados em grupos de 6 bits e os respetivos caracteres"></p>

Todas as codificações estão escritas aqui em TypeScript, sem bibliotecas, a partir da respetiva especificação, e
são testadas com os valores de teste da própria especificação e descodificando o que codificaram. Só as
compressões são as do browser (`CompressionStream`), e os nomes das entidades HTML são os da tabela do HTML
Standard.

A ferramenta está disponível em 22 idiomas — inglês, coreano, japonês, chinês (simplificado e tradicional),
alemão, espanhol (de Espanha e da América Latina), francês, italiano, português (de Portugal e do Brasil),
neerlandês, sueco, polaco, russo, turco, árabe, hindi, tailandês, indonésio e vietnamita — e segue o idioma da
página em que está inserida. Nos outros idiomas, aparece em inglês. As cores seguem a definição de modo claro ou
escuro do dispositivo, ou a da própria página, quando esta a transmite.

O código-fonte deste repositório está sob a licença MIT. O ícone no topo é mostrado apenas como referência: não
está abrangido pela licença MIT, mas pela CC BY-SA 4.0
([`licenses/CC-BY-SA-4.0.txt`](../licenses/CC-BY-SA-4.0.txt)), e as compilações deste repositório não o incluem.

## Experimentar

O Codificador/descodificador funciona em [hobbyworker.me](https://hobbyworker.me/pt/services/encoder-decoder/),
em todos os 22 idiomas.

## Requisitos

- Um browser atual: Chrome ou Edge 117 ou posterior, Safari 16.4 ou posterior, Firefox 114 ou posterior.
- O Brotli precisa de um browser cujo `CompressionStream` o inclua — à data em que este texto é escrito, o
  Firefox 147 e o Safari 18.4, mas não o Chrome nem o Edge. As outras três compressões funcionam em todos os
  browsers acima.
- Não é contactado nenhum endereço: a ferramenta não faz pedidos além do carregamento dos seus próprios
  ficheiros. Uma Content Security Policy tem de permitir esses ficheiros (`script-src 'self'`), o worker
  (`worker-src 'self'`, ou `script-src` quando `worker-src` não está definido), os estilos que o elemento coloca
  na sua própria shadow root (`style-src 'unsafe-inline'`) e, para a pré-visualização de uma imagem
  descodificada, `img-src blob:`.

## Compilação

```sh
npm install
npm run dev     # a página de demonstração na porta 5188, com seletores de idioma, tema e largura
npm test        # testes unitários (Vitest)
npm run build   # dist/encoder-decoder.js, os respetivos chunks e THIRD_PARTY_LICENSES.txt
```

A compilação e os testes foram verificados com o Node.js 24.

`dist/encoder-decoder.js` é um módulo ES que inclui o Svelte e regista `<encoder-decoder>` ao ser carregado. Ao
lado dele ficam os respetivos chunks, carregados quando são necessários: o worker que faz as conversões
(`encoder-decoder-worker-….js`), o guia em inglês (`encoder-decoder-en-….js`) e, para cada um dos outros
idiomas, os seus textos e o seu guia (dois ficheiros com o nome `encoder-decoder-ko-….js`). Mantenha-os na mesma
pasta e distribua o `THIRD_PARTY_LICENSES.txt` juntamente com eles.

## Como utilizar

1. **Codificar**, a primeira secção: escreva ou cole um texto, e os valores codificados aparecem à medida que
   escreve, uma linha por cada codificação ativada. Ou largue um ficheiro sobre a caixa de texto, cole um, ou
   carregue em **Escolher ficheiro**: a caixa de texto transforma-se no cartão do ficheiro, e
   **Remover o ficheiro** volta a mostrá-la. Um texto com mais de 50 000 caracteres é demasiado longo para ser
   mostrado: a caixa de texto transforma-se num cartão com o seu tamanho, o texto inteiro é convertido na mesma,
   e **Apagar o texto** volta a mostrar a caixa vazia.
2. **Escolher codificações** abre a lista com todas as 61, nos seis grupos acima; cada codificação tem um botão
   que abre a respetiva página no guia, e **Repor predefinições** volta a ativar as seis iniciais. A última
   linha dos resultados, **Ativar outras codificações**, abre a mesma lista. As codificações ativadas ficam
   guardadas no dispositivo.
3. Cada resultado tem botões: **Opções** para as definições próprias da codificação, um botão de copiar, um
   botão de transferir e **Codificar este resultado novamente**, que toma o resultado como entrada de um passo
   seguinte. **Copiar tudo** copia todos os resultados mostrados, um por linha (`Base64: …`). Um resultado com
   mais de 20 000 caracteres mostra apenas o início; ao copiar e ao transferir obtém-se o resultado inteiro.
4. **Conjunto de caracteres** indica como o texto passa a bytes antes de uma codificação que trabalha com
   bytes — de início, UTF-8. **Marca de ordem de bytes (BOM)** escreve a marca do conjunto de caracteres antes
   do texto, e **Fins de linha do Windows (CRLF)** codifica as quebras de linha como CR LF. Um carácter que o
   conjunto de caracteres não consegue representar é indicado no resultado em vez de ser substituído.
5. Quando o texto na secção Codificar parece já estar codificado, uma linha indica que codificação parece ser,
   com **Descodificar**.
6. **Descodificar**, a segunda secção: cole um valor codificado ou largue um ficheiro. As leituras aparecem da
   melhor para a pior, a primeira assinalada com **Mais provável**; **Leituras pouco prováveis**,
   **Codificações que não mudaram nada** e **Codificações que não o conseguiram ler** abrem as restantes, a
   última com o que correu mal — um carácter que a codificação não usa e a posição em que está, uma soma de
   verificação que não coincide, um preenchimento que está errado. **Conjunto de caracteres** indica como os
   bytes descodificados são lidos como texto.
7. **Descodificar todas as camadas** continua a descodificar a leitura mais provável até nenhuma ser a mais
   provável. Os passos dados aparecem numa linha — **Entrada** e, depois, cada codificação —, e carregar num
   deles mostra o resultado desse passo. Com o interruptor desativado,
   **Descodificar este resultado novamente**, numa leitura, descodifica mais uma camada. O botão ao lado do
   interruptor explica o que este faz.
8. Um resultado que não é texto indica **Não é texto**, com o seu tamanho, os primeiros bytes em hexadecimal e,
   quando os bytes são de um tipo de ficheiro conhecido, qual é esse tipo; uma imagem é pré-visualizada. O botão
   de transferir guarda os bytes com a extensão desse tipo.
9. **Guia**, a terceira secção, lista as famílias de codificações e explica a que for escolhida na lista;
   **O que é a codificação** vem em primeiro lugar. Nas outras secções, o nome de um resultado abre a respetiva
   página, e **Ver na secção Codificar**, numa página, ativa essa codificação.

## Como utilizar numa página

```html
<script type="module" src="encoder-decoder.js"></script>
<encoder-decoder></encoder-decoder>
```

O elemento não tem atributos próprios.

- O idioma é o do `lang` do elemento ou do ascendente mais próximo — normalmente `<html lang>` — e muda com ele.
  Só quando nenhum elemento declara um idioma é que se usa o do browser. Os idiomas são `en` `ko` `ja` `zh-hans`
  `zh-hant` `id` `es` (Espanha) `es-419` (América Latina) `fr` `pt` (Portugal) `pt-br` (Brasil) `vi` `de` `it`
  `pl` `ru` `th` `ar` `nl` `sv` `tr` `hi`; etiquetas como `zh-TW` ou `pt-BR` são convertidas para o idioma
  correspondente. Em árabe, a ferramenta é disposta da direita para a esquerda, e os bytes, os dígitos e o
  código mantêm-se da esquerda para a direita.
- O modo claro ou escuro vem do `color-scheme` do CSS; por predefinição, é o do dispositivo. Para seguir o modo
  escuro da página, atribua ao elemento um `color-scheme`: `encoder-decoder { color-scheme: inherit; }` herda o
  da página, ou use `encoder-decoder { color-scheme: dark; }` enquanto a página estiver escura. Os browsers sem
  `light-dark()` (Chrome e Edge antes da versão 123, Firefox antes da 120, Safari antes da 17.5) mostram as
  cores claras.
- O elemento ocupa toda a largura que o contentor lhe dá e reorganiza-se quando esta é estreita.
- O `localStorage` guarda um único item, `encoder-decoder:preferences`: as codificações ativadas, as respetivas
  opções, o conjunto de caracteres, a marca de ordem de bytes, o fim de linha, qual das secções Codificar e
  Descodificar foi usada por último, e a definição Descodificar todas as camadas. O texto, o nome do ficheiro e
  os resultados nunca são guardados.
- O endereço da página indica a secção que está aberta: `?tab=encode`, `?tab=decode`, ou `?tab=encodings` para o
  guia, com `&encoding=base64` para a página de uma codificação, pelo que é possível criar uma ligação para uma
  página do guia. Sem `tab`, abre-se a secção usada por último. O elemento escreve os dois parâmetros com
  `history.replaceState` e deixa todos os outros como estão. O que é escrito ou colado nunca é posto no
  endereço.
- O que o utilizador faz é emitido como um evento `encoder-decoder`, composed e com bubbling. O respetivo
  `detail` contém tipos e números, nunca o texto, o nome de um ficheiro, um resultado ou um valor escrito numa
  opção:

  | `detail.type` | Enviado                                                                                                                                                                         | Outros campos                                                                                                                                                                                  |
  | ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | `convert`     | quando os resultados são mostrados — para um texto, depois de este se manter igual durante 1,5 s; para um ficheiro, de imediato; nunca duas vezes seguidas para a mesma entrada | `direction` (`encode` `decode`), `method` (`text` `file`), `count` — resultados mostrados, `steps` — passos dados antes, `top` — ao descodificar, o id da codificação mais provável, ou `none` |
  | `copy`        | quando um resultado é copiado                                                                                                                                                   | `direction`, `encoding` (um id como `base64`, ou `all`, ou `step` para o resultado de um passo)                                                                                                |
  | `download`    | quando um resultado é guardado como ficheiro                                                                                                                                    | `direction`, `encoding`                                                                                                                                                                        |
  | `continue`    | quando um resultado é tomado como entrada do passo seguinte                                                                                                                     | `direction`, `encoding`, `steps` — passos existentes depois                                                                                                                                    |
  | `direction`   | quando é escolhida a secção Codificar ou a secção Descodificar                                                                                                                  | `direction`                                                                                                                                                                                    |
  | `hint`        | quando um texto na secção Codificar que parecia codificado é, em vez disso, descodificado                                                                                       | `encoding`                                                                                                                                                                                     |
  | `encoding`    | quando uma codificação é ativada ou desativada                                                                                                                                  | `encoding`, `action` (`on` `off`), `count` — codificações ativadas depois                                                                                                                      |
  | `option`      | quando uma opção de uma codificação é alterada                                                                                                                                  | `encoding`, `option`, `value` — a escolha feita, `true` ou `false` para um interruptor, e `text` para uma opção que se escreve                                                                 |
  | `explain`     | quando uma página do guia é aberta                                                                                                                                              | `encoding` (um id, ou `none` para a página sobre as codificações em geral), `placement` (`tab` `list` `row` `picker`)                                                                          |
  | `setting`     | quando uma definição é alterada                                                                                                                                                 | `setting` (`charset` `bom` `line_ending` `unwrap`), `value` — o id do conjunto de caracteres, `true` ou `false`, ou `lf` ou `crlf`                                                             |

  `EVENT`, `TAG` e o tipo `CoderEvent` são exportados.

Quem fizer a sua própria compilação pode acrescentar duas partes à ferramenta. `buttonRowItem()` devolve um
componente Svelte desenhado no fim da linha por baixo da caixa de texto, e `footer()` devolve um desenhado no
fundo; cada um recebe o idioma que está a ser mostrado (`{ language }`) e fica dentro da shadow root da
ferramenta, com as cores desta:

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

`src/app/index.ts` não regista nada, pelo que a subclasse pode ficar com o nome `encoder-decoder`. O
código-fonte está escrito com os aliases de caminho definidos em `vite.config.ts` (`$domain`, `$data`,
`$presentation`, `$ui`); quem o compilar tem de definir os mesmos.

## Estrutura

```
src/
├── domain/         as codificações e as suas opções, como cada uma codifica e descodifica (codecs/), os conjuntos de caracteres, a descoberta da codificação de um valor colado, a identificação do tipo de um ficheiro (sem entrada nem saída)
├── data/           o Web Worker que faz as conversões, a compressão e os descodificadores de texto do browser, os ficheiros, o localStorage, a área de transferência, o endereço e o idioma da página
├── presentation/   o que a interface desenha: os resultados e os seus estados, os passos, as secções, as páginas e as figuras do guia, os eventos, o idioma
├── ui/             a interface (Svelte), os seus textos em 22 idiomas (words/), o guia em 22 idiomas (explain/), as figuras
└── app/            o elemento <encoder-decoder> — index.ts é a API pública e não regista nada, main.ts é o ponto de entrada do bundle
tests/              Vitest — os valores de teste das especificações para todas as codificações, codificar e voltar a descodificar, os conjuntos de caracteres, a descoberta da codificação, os textos e o guia
scripts/            a verificação de que todos os imports apontam para dentro: ui → presentation → domain ← data
licenses/           o aviso relativo aos nomes das entidades do HTML Standard e a licença do ícone no topo (CC BY-SA 4.0)
docs/               estes READMEs
index.html          a página de demonstração
```

Só `ui` e `app` importam o Svelte; `npm run check` garante-o. Os textos e o guia de cada idioma têm as mesmas
chaves e os mesmos marcadores de posição que o inglês, e cada guia traduzido mantém os números, o código e os
resultados do guia em inglês; o verificador de tipos e os testes também o garantem.

## Limitações

- São codificações, não encriptação: qualquer pessoa as pode descodificar. Os hashes, as assinaturas e as cifras
  não estão aqui, e os JSON Web Tokens também não — as partes de um token podem ser descodificadas como
  Base64URL, mas nada é verificado.
- Não é possível abrir um ficheiro com mais de 10 MB, e só é lido um ficheiro de cada vez.
- Descobrir a codificação de um valor colado é uma questão de avaliação: muitos valores podem ser lidos em
  várias codificações (`deadbeef` tanto é hexadecimal como Base64), pelo que as leituras são ordenadas e
  mostradas em conjunto, em vez de se afirmar uma delas.
- A definição Descodificar todas as camadas só segue uma leitura que seja a mais provável, e termina ao fim de
  8 camadas.
- Um texto que foi descodificado com o conjunto de caracteres errado e guardado assim não é reparado; é preciso
  escolher o conjunto de caracteres.
- O Brotli depende do browser, como indicado acima. O Zstandard e outras compressões não são oferecidos.
- Os conjuntos de caracteres antigos são os do WHATWG Encoding Standard; um carácter que um deles não consiga
  representar dá erro em vez de ser substituído.

## Licença

MIT — consulte [LICENSE](../LICENSE). As licenças do Svelte e dos nomes das entidades do HTML Standard
(CC BY 4.0) estão em `THIRD_PARTY_LICENSES.txt`, gerado pela compilação; o aviso relativo a estes nomes está
também em [`licenses/whatwg-html.txt`](../licenses/whatwg-html.txt).
O ícone no topo: CC BY-SA 4.0 — consulte [licenses/CC-BY-SA-4.0.txt](../licenses/CC-BY-SA-4.0.txt).
