<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="Ícone do app"></p>

<h1 align="center">Codificador/decodificador para a web</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white">
  <img alt="Svelte 5" src="https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/pt-br/services/encoder-decoder/">Site</a> · <a href="https://hobbyworker.me/pt-br/projects/encoder-decoder/">Blog</a> · <a href="mailto:support@hobbyworker.me">Contato</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <b>Português (Brasil)</b> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

Um componente web que codifica um texto ou um arquivo com várias codificações de uma vez — no início, Base64,
Base64URL, hexadecimal, codificação de URL, entidades HTML e string JavaScript; depois de ativada, qualquer uma
das 61 — e que decodifica no sentido contrário: cole um valor codificado e a ferramenta descobre qual é a
codificação e mostra o original. Um valor codificado várias vezes é decodificado camada por camada, e cada
camada é uma etapa à qual é possível voltar. Tudo acontece no navegador: o texto, o arquivo e os resultados
nunca são enviados a lugar nenhum.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="O Codificador/decodificador na aba Codificar com uma frase digitada: os resultados em Base64, Base64URL, hexadecimal, codificação de URL, entidades HTML e string JavaScript, cada um com botões de opções, de copiar, de baixar e de codificar de novo">
  </picture>
</p>

| Grupo                | Codificações                                                                                                                                                                                                                                                                                                   |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Base64 e afins       | Base64 · Base64URL · Base32 · Base32hex · Crockford Base32 · z-base-32 · Base45 · Base58 · Base58Check · Base36 · Base62 · Ascii85 · Z85 · Base85 (RFC 1924) · basE91 · Bech32 · Bech32m · uuencode · xxencode · Alfabeto personalizado                                                                        |
| Bytes como números   | Hexadecimal · Hex dump · Binário · Octal · Bytes em decimal · Code points Unicode · Code points em decimal                                                                                                                                                                                                     |
| URLs e web           | Codificação de URL · Codificação de URL (URL inteira) · Codificação de URL (todos os caracteres) · Codificação de formulário · Query string · Entidades HTML · Escapes XML · Punycode · Nome de domínio internacionalizado · Data URI · Autenticação HTTP Basic · Parâmetro de cabeçalho HTTP · Parâmetro MIME |
| Sequências de escape | String JSON · String JavaScript · String Python · Bytes Python · String Java e C# · Java .properties · String C · Escapes CSS · Escapes %u · Expressão regular · Aspas para o shell · String SQL · Campo CSV                                                                                                   |
| E-mail               | Quoted-Printable · Palavra codificada MIME · UTF-7 · UTF-7 modificado do IMAP                                                                                                                                                                                                                                  |
| Compressão           | gzip · zlib (deflate) · Raw deflate · Brotli                                                                                                                                                                                                                                                                   |

- **Decodificar** — cole um valor e todas as codificações tentam lê-lo. As leituras aparecem da melhor para a
  pior, e a primeira é marcada com **Mais provável** quando o valor tem as marcas daquela codificação e o que
  sai dele parece ser alguma coisa; as leituras que dão o mesmo resultado são exibidas como uma só, e as pouco
  prováveis, as codificações que não mudaram nada e as que não conseguiram ler o valor — com o que deu errado —
  ficam recolhidas.
- **Decodificar todas as camadas** — um valor codificado várias vezes (por exemplo, um texto com codificação de
  URL dentro de um Base64) é decodificado até o fim assim que é inserido, até 8 camadas. Cada camada é uma
  etapa; clique em uma etapa para ver o resultado dela, e vá e volte entre elas. Com o interruptor desativado,
  uma camada é decodificada por vez.
- **Etapas** — qualquer resultado pode ser usado como a próxima entrada, para codificar ou para decodificar, de
  modo que uma sequência como gzip, depois Base64, depois codificação de URL é montada uma etapa por vez.
- **Arquivos e bytes** — em vez de um texto, é possível soltar, colar ou escolher um arquivo de até 10 MB. O que
  sai da decodificação nem sempre é texto: os bytes são exibidos com o tamanho, os primeiros bytes em
  hexadecimal e o tipo de arquivo que são, uma imagem com uma prévia, e são baixados com a extensão desse tipo.
- **Conjuntos de caracteres** — uma codificação que trabalha com bytes primeiro converte o texto em bytes, em
  UTF-8 ou em qualquer um de 30 conjuntos de caracteres (UTF-16, UTF-32, EUC-KR, Shift_JIS, GBK, Big5,
  windows-1252 e outros), com uma marca de ordem de bytes e quebras de linha do Windows quando solicitado. Os
  bytes decodificados são lidos como texto no mesmo conjunto de caracteres.
- **Opções** — a maioria das codificações tem as suas: o preenchimento e o tamanho da linha do Base64, o
  alfabeto do Base58, o separador e as maiúsculas ou minúsculas do hexadecimal, quais caracteres um escape
  altera, e assim por diante.
- **Guia** — uma terceira aba explica as codificações, com uma página para cada família: suas características,
  uma figura feita pela própria ferramenta a partir de uma amostra, como funciona, onde é usada e os erros
  comuns.

<p align="center"><img src="../.github/decode.png" width="720" alt="A aba Decodificar com a configuração Decodificar todas as camadas ativada e um valor em Base64 colado: as etapas Entrada, Base64 e Codificação de URL, e o resultado da última etapa, a frase de onde se partiu"></p>

<p align="center"><img src="../.github/guide.png" width="720" alt="A aba Guia aberta no Base64: a lista de páginas à esquerda e, à direita, uma tabela de características — 64 caracteres, 3 bytes para 4 caracteres, RFC 4648 — acima de uma figura com os bytes e os bits de uma amostra reagrupados em grupos de 6 bits e seus caracteres"></p>

Todas as codificações foram escritas aqui em TypeScript, sem biblioteca, a partir da especificação de cada uma,
e são testadas com os valores de teste da própria especificação e decodificando o que codificaram. Só as
compressões são as do navegador (`CompressionStream`), e os nomes das entidades HTML são os da tabela do HTML
Standard.

A ferramenta está disponível em 22 idiomas — inglês, coreano, japonês, chinês (simplificado e tradicional),
alemão, espanhol (da Espanha e da América Latina), francês, italiano, português (de Portugal e do Brasil),
holandês, sueco, polonês, russo, turco, árabe, hindi, tailandês, indonésio e vietnamita — e segue o idioma da
página em que está inserida. Nos outros idiomas, ela aparece em inglês. As cores seguem a configuração de modo
claro ou escuro do dispositivo, ou a da própria página, quando a página a repassa.

O código-fonte deste repositório está sob a licença MIT. O ícone no topo é mostrado apenas como referência: ele
não está coberto pela licença MIT, mas pela CC BY-SA 4.0
([`licenses/CC-BY-SA-4.0.txt`](../licenses/CC-BY-SA-4.0.txt)), e as compilações deste repositório não o incluem.

## Experimente

O Codificador/decodificador roda em [hobbyworker.me](https://hobbyworker.me/pt-br/services/encoder-decoder/), em
todos os 22 idiomas.

## Requisitos

- Um navegador atual: Chrome ou Edge 117 ou posterior, Safari 16.4 ou posterior, Firefox 114 ou posterior.
- O Brotli precisa de um navegador cujo `CompressionStream` o inclua — no momento em que este texto é escrito, o
  Firefox 147 e o Safari 18.4, mas não o Chrome nem o Edge. As outras três compressões funcionam em todos os
  navegadores acima.
- Nenhum endereço é acessado: a ferramenta não faz requisições além de carregar os próprios arquivos. Uma
  Content Security Policy precisa permitir esses arquivos (`script-src 'self'`), o worker (`worker-src 'self'`,
  ou `script-src` quando `worker-src` não está definido), os estilos que o elemento coloca na própria shadow
  root (`style-src 'unsafe-inline'`) e, para a prévia de uma imagem decodificada, `img-src blob:`.

## Compilação

```sh
npm install
npm run dev     # a página de demonstração na porta 5188, com seletores de idioma, tema e largura
npm test        # testes unitários (Vitest)
npm run build   # dist/encoder-decoder.js, os chunks dele e THIRD_PARTY_LICENSES.txt
```

A compilação e os testes foram verificados no Node.js 24.

`dist/encoder-decoder.js` é um módulo ES que inclui o Svelte e registra `<encoder-decoder>` ao ser carregado. Ao
lado dele ficam os seus chunks, carregados quando necessário: o worker que faz as conversões
(`encoder-decoder-worker-….js`), o guia em inglês (`encoder-decoder-en-….js`) e, para cada um dos outros
idiomas, os textos e o guia dele (dois arquivos com o nome `encoder-decoder-ko-….js`). Mantenha todos na mesma
pasta e distribua o `THIRD_PARTY_LICENSES.txt` junto com eles.

## Como usar

1. **Codificar**, a primeira aba: digite ou cole um texto, e os valores codificados aparecem enquanto você
   digita, uma linha para cada codificação ativada. Ou solte um arquivo sobre a caixa de texto, cole um, ou
   clique em **Escolher arquivo**: a caixa de texto se transforma no cartão do arquivo, e **Remover o arquivo**
   traz a caixa de volta. Um texto com mais de 50.000 caracteres é longo demais para ser exibido: a caixa de
   texto se transforma em um cartão com o tamanho dele, o texto inteiro é convertido mesmo assim, e
   **Apagar o texto** traz a caixa vazia de volta.
2. **Escolher codificações** abre a lista com todas as 61, nos seis grupos acima; cada codificação tem um botão
   que abre a página dela no guia, e **Restaurar padrões** ativa de novo as seis iniciais. A última linha dos
   resultados, **Ativar outras codificações**, abre a mesma lista. As codificações ativadas ficam salvas no
   dispositivo.
3. Cada resultado tem botões: **Opções** para as configurações próprias da codificação, um botão de copiar, um
   botão de baixar e **Codificar este resultado de novo**, que usa o resultado como entrada de uma próxima
   etapa. **Copiar tudo** copia todos os resultados exibidos, um por linha (`Base64: …`). Um resultado com mais
   de 20.000 caracteres mostra só o começo; copiar e baixar trazem o resultado inteiro.
4. **Conjunto de caracteres** define como o texto vira bytes antes de uma codificação que trabalha com bytes —
   no início, UTF-8. **Marca de ordem de bytes (BOM)** grava a marca do conjunto de caracteres antes do texto, e
   **Quebras de linha do Windows (CRLF)** codifica as quebras de linha como CR LF. Um caractere que o conjunto
   de caracteres não consegue representar é indicado no resultado em vez de ser substituído.
5. Quando o texto na aba Codificar parece já estar codificado, uma linha diz com qual codificação ele se parece,
   com **Decodificar**.
6. **Decodificar**, a segunda aba: cole um valor codificado ou solte um arquivo. As leituras aparecem da melhor
   para a pior, a primeira marcada com **Mais provável**; **Leituras pouco prováveis**,
   **Codificações que não mudaram nada** e **Codificações que não conseguiram ler o valor** abrem as demais, a
   última com o que deu errado — um caractere que a codificação não usa e onde ele está, uma soma de verificação
   que não confere, um preenchimento que está errado. **Conjunto de caracteres** define como os bytes
   decodificados são lidos como texto.
7. **Decodificar todas as camadas** continua decodificando a leitura mais provável até que nenhuma seja a mais
   provável. As etapas percorridas aparecem em uma linha — **Entrada** e, depois, cada codificação —, e clicar
   em uma delas mostra o resultado daquela etapa. Com o interruptor desativado,
   **Decodificar este resultado de novo**, em uma leitura, decodifica mais uma camada. O botão ao lado do
   interruptor explica o que ele faz.
8. Um resultado que não é texto mostra **Não é texto**, com o tamanho, os primeiros bytes em hexadecimal e,
   quando os bytes são de um tipo de arquivo conhecido, qual é esse tipo; uma imagem ganha uma prévia. O botão
   de baixar salva os bytes com a extensão desse tipo.
9. **Guia**, a terceira aba, lista as famílias de codificações e explica a que for escolhida na lista;
   **O que é codificação** vem primeiro. Nas outras abas, o nome de um resultado abre a página dele, e
   **Ver na aba Codificar**, em uma página, ativa aquela codificação.

## Como usar em uma página

```html
<script type="module" src="encoder-decoder.js"></script>
<encoder-decoder></encoder-decoder>
```

O elemento não tem atributos próprios.

- O idioma é o do `lang` do elemento ou do ancestral mais próximo — normalmente `<html lang>` — e muda junto com
  ele. Só quando nenhum elemento declara um idioma é que o do navegador é usado. Os idiomas são `en` `ko` `ja`
  `zh-hans` `zh-hant` `id` `es` (Espanha) `es-419` (América Latina) `fr` `pt` (Portugal) `pt-br` (Brasil) `vi`
  `de` `it` `pl` `ru` `th` `ar` `nl` `sv` `tr` `hi`; tags como `zh-TW` ou `pt-BR` são mapeadas para o idioma
  correspondente. Em árabe, a ferramenta é disposta da direita para a esquerda, e os bytes, os dígitos e o
  código continuam da esquerda para a direita.
- O modo claro ou escuro vem do `color-scheme` do CSS; por padrão, é o do dispositivo. Para seguir o modo escuro
  da página, dê ao elemento um `color-scheme`: `encoder-decoder { color-scheme: inherit; }` herda o da página,
  ou use `encoder-decoder { color-scheme: dark; }` enquanto a página estiver escura. Navegadores sem
  `light-dark()` (Chrome e Edge antes da versão 123, Firefox antes da 120, Safari antes da 17.5) mostram as
  cores claras.
- O elemento ocupa toda a largura que o contêiner lhe dá e se reorganiza quando ela é estreita.
- O `localStorage` guarda um único item, `encoder-decoder:preferences`: as codificações ativadas, as opções
  delas, o conjunto de caracteres, a marca de ordem de bytes, a quebra de linha, qual das abas Codificar e
  Decodificar foi usada por último, e a configuração Decodificar todas as camadas. O texto, o nome do arquivo e
  os resultados nunca são guardados.
- O endereço da página diz qual aba está aberta: `?tab=encode`, `?tab=decode`, ou `?tab=encodings` para o guia,
  com `&encoding=base64` para a página de uma codificação, de modo que é possível criar um link para uma página
  do guia. Sem `tab`, a aba usada por último é aberta. O elemento escreve os dois parâmetros com
  `history.replaceState` e deixa todos os outros como estão. O que é digitado ou colado nunca é colocado no
  endereço.
- O que o usuário faz sai como um evento `encoder-decoder`, composed e com bubbling. O `detail` dele contém
  tipos e números, nunca o texto, o nome de um arquivo, um resultado ou um valor digitado em uma opção:

  | `detail.type` | Enviado                                                                                                                                                                | Outros campos                                                                                                                                                                                      |
  | ------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | `convert`     | quando os resultados são exibidos — para um texto, depois que ele fica igual por 1,5 s; para um arquivo, imediatamente; nunca duas vezes seguidas para a mesma entrada | `direction` (`encode` `decode`), `method` (`text` `file`), `count` — resultados exibidos, `steps` — etapas percorridas antes, `top` — ao decodificar, o id da codificação mais provável, ou `none` |
  | `copy`        | quando um resultado é copiado                                                                                                                                          | `direction`, `encoding` (um id como `base64`, ou `all`, ou `step` para o resultado de uma etapa)                                                                                                   |
  | `download`    | quando um resultado é salvo como arquivo                                                                                                                               | `direction`, `encoding`                                                                                                                                                                            |
  | `continue`    | quando um resultado é usado como entrada da próxima etapa                                                                                                              | `direction`, `encoding`, `steps` — etapas existentes depois                                                                                                                                        |
  | `direction`   | quando a aba Codificar ou a aba Decodificar é escolhida                                                                                                                | `direction`                                                                                                                                                                                        |
  | `hint`        | quando um texto na aba Codificar que parecia codificado é decodificado em vez disso                                                                                    | `encoding`                                                                                                                                                                                         |
  | `encoding`    | quando uma codificação é ativada ou desativada                                                                                                                         | `encoding`, `action` (`on` `off`), `count` — codificações ativadas depois                                                                                                                          |
  | `option`      | quando uma opção de uma codificação é alterada                                                                                                                         | `encoding`, `option`, `value` — a escolha feita, `true` ou `false` para um interruptor, e `text` para uma opção que é digitada                                                                     |
  | `explain`     | quando uma página do guia é aberta                                                                                                                                     | `encoding` (um id, ou `none` para a página sobre codificações em geral), `placement` (`tab` `list` `row` `picker`)                                                                                 |
  | `setting`     | quando uma configuração é alterada                                                                                                                                     | `setting` (`charset` `bom` `line_ending` `unwrap`), `value` — o id do conjunto de caracteres, `true` ou `false`, ou `lf` ou `crlf`                                                                 |

  `EVENT`, `TAG` e o tipo `CoderEvent` são exportados.

Quem fizer a própria compilação pode acrescentar duas partes à ferramenta. `buttonRowItem()` retorna um
componente Svelte desenhado no fim da linha abaixo da caixa de texto, e `footer()` retorna um desenhado na parte
de baixo; cada um recebe o idioma que está sendo exibido (`{ language }`) e fica dentro da shadow root da
ferramenta, com as cores dela:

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

`src/app/index.ts` não registra nada, então a subclasse pode ficar com o nome `encoder-decoder`. O código-fonte
foi escrito com os aliases de caminho definidos em `vite.config.ts` (`$domain`, `$data`, `$presentation`,
`$ui`); quem for compilá-lo precisa definir os mesmos.

## Estrutura

```
src/
├── domain/         as codificações e suas opções, como cada uma codifica e decodifica (codecs/), os conjuntos de caracteres, a descoberta da codificação de um valor colado, a identificação do tipo de um arquivo (sem entrada nem saída)
├── data/           o Web Worker que faz as conversões, a compressão e os decodificadores de texto do navegador, os arquivos, o localStorage, a área de transferência, o endereço e o idioma da página
├── presentation/   o que a interface desenha: os resultados e seus estados, as etapas, as abas, as páginas e as figuras do guia, os eventos, o idioma
├── ui/             a interface (Svelte), seus textos em 22 idiomas (words/), o guia em 22 idiomas (explain/), as figuras
└── app/            o elemento <encoder-decoder> — index.ts é a API pública e não registra nada, main.ts é o ponto de entrada do bundle
tests/              Vitest — os valores de teste das especificações para todas as codificações, codificar e decodificar de volta, os conjuntos de caracteres, a descoberta da codificação, os textos e o guia
scripts/            a verificação de que todo import aponta para dentro: ui → presentation → domain ← data
licenses/           o aviso sobre os nomes das entidades do HTML Standard e a licença do ícone no topo (CC BY-SA 4.0)
docs/               estes READMEs
index.html          a página de demonstração
```

Só `ui` e `app` importam o Svelte; `npm run check` garante isso. Os textos e o guia de cada idioma têm as mesmas
chaves e os mesmos placeholders que o inglês, e cada guia traduzido mantém os números, o código e os resultados
do guia em inglês; o verificador de tipos e os testes também garantem isso.

## Limitações

- São codificações, não criptografia: qualquer pessoa pode decodificá-las. Hashes, assinaturas e cifras não
  estão aqui, e JSON Web Tokens também não — as partes de um token podem ser decodificadas como Base64URL, mas
  nada é verificado.
- Não é possível abrir um arquivo com mais de 10 MB, e só um arquivo é lido por vez.
- Descobrir a codificação de um valor colado é uma questão de avaliação: muitos valores podem ser lidos em
  várias codificações (`deadbeef` é tanto hexadecimal quanto Base64), por isso as leituras são classificadas e
  exibidas juntas, em vez de uma delas ser dada como certa.
- A configuração Decodificar todas as camadas segue apenas uma leitura que seja a mais provável, e termina
  depois de 8 camadas.
- Um texto que foi decodificado com o conjunto de caracteres errado e salvo assim não é consertado; é preciso
  escolher o conjunto de caracteres.
- O Brotli depende do navegador, como dito acima. O Zstandard e outras compressões não são oferecidos.
- Os conjuntos de caracteres legados são os do WHATWG Encoding Standard; um caractere que um deles não consegue
  representar resulta em falha em vez de ser substituído.

## Licença

MIT — veja [LICENSE](../LICENSE). As licenças do Svelte e dos nomes das entidades do HTML Standard (CC BY 4.0)
estão em `THIRD_PARTY_LICENSES.txt`, gerado pela compilação; o aviso sobre esses nomes também está em
[`licenses/whatwg-html.txt`](../licenses/whatwg-html.txt).
O ícone no topo: CC BY-SA 4.0 — veja [licenses/CC-BY-SA-4.0.txt](../licenses/CC-BY-SA-4.0.txt).
