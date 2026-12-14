<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="Ícono de la app"></p>

<h1 align="center">Codificador/Decodificador para la web</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white">
  <img alt="Svelte 5" src="https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/es-419/services/encoder-decoder/">Sitio web</a> · <a href="https://hobbyworker.me/es-419/projects/encoder-decoder/">Blog</a> · <a href="mailto:support@hobbyworker.me">Contacto</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <b>Español (Latinoamérica)</b> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

Un componente web que codifica un texto o un archivo con muchas codificaciones al mismo tiempo —Base64,
Base64URL, hexadecimal, codificación URL, entidades HTML y cadena de JavaScript para empezar, y cualquiera de las
61 una vez activada— y decodifica en sentido inverso: pega un valor codificado y la herramienta descubre de qué
codificación se trata y muestra el original. Un valor codificado varias veces se decodifica capa por capa, y
cada capa es un paso al que se puede volver. Todo ocurre en el navegador: el texto, el archivo y los resultados
no se envían nunca a ningún lugar.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="Codificador/Decodificador en la pestaña Codificar con una frase escrita: sus resultados en Base64, Base64URL, hexadecimal, codificación URL, entidades HTML y cadena de JavaScript, cada uno con botones de opciones, copiar, descargar y volver a codificar">
  </picture>
</p>

| Grupo              | Codificaciones                                                                                                                                                                                                                                                                                                       |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Base64 y similares | Base64 · Base64URL · Base32 · Base32hex · Crockford Base32 · z-base-32 · Base45 · Base58 · Base58Check · Base36 · Base62 · Ascii85 · Z85 · Base85 (RFC 1924) · basE91 · Bech32 · Bech32m · uuencode · xxencode · Alfabeto personalizado                                                                              |
| Bytes como números | Hexadecimal · Volcado hexadecimal · Binario · Octal · Bytes en decimal · Puntos de código Unicode · Puntos de código en decimal                                                                                                                                                                                      |
| URL y web          | Codificación URL · Codificación URL (URL completa) · Codificación URL (todos los caracteres) · Codificación de formulario · Cadena de consulta · Entidades HTML · Escape XML · Punycode · Nombre de dominio internacionalizado · Data URI · Autenticación HTTP Basic · Parámetro de encabezado HTTP · Parámetro MIME |
| Escape de cadenas  | Cadena JSON · Cadena de JavaScript · Cadena de Python · Bytes de Python · Cadena de Java y C# · Java .properties · Cadena de C · Escape CSS · Escape %u · Expresión regular · Entrecomillado de shell · Cadena SQL · Campo CSV                                                                                       |
| Correo electrónico | Quoted-Printable · Palabra codificada MIME · UTF-7 · UTF-7 modificado de IMAP                                                                                                                                                                                                                                        |
| Compresión         | gzip · zlib (deflate) · Deflate sin procesar · Brotli                                                                                                                                                                                                                                                                |

- **Decodificar**: pega un valor y todas las codificaciones intentan leerlo. Los resultados aparecen ordenados
  del más al menos probable, y el primero lleva la marca **Más probable** cuando el valor tiene las señales
  propias de esa codificación y lo que sale parece tener sentido; los resultados que coinciden se muestran como
  uno solo, y los poco probables, las codificaciones que no cambiaron nada y las que no pudieron leerlo —con lo
  que falló— quedan contraídos.
- **Decodificar todas las capas**: un valor codificado varias veces (por ejemplo, un texto con codificación URL
  dentro de Base64) se decodifica hasta el final en cuanto se ingresa, hasta 8 capas. Cada capa es un paso; haz
  clic en un paso para ver su resultado y para ir y volver entre ellos. Con el interruptor desactivado, se
  decodifica una sola capa a la vez.
- **Pasos**: cualquier resultado puede tomarse como la siguiente entrada, para codificar o para decodificar, de
  modo que una secuencia como gzip, luego Base64 y luego codificación URL se construye paso a paso.
- **Archivos y bytes**: en lugar de un texto, se puede soltar, pegar o seleccionar un archivo de hasta 10 MB. Lo
  que sale al decodificar no siempre es un texto: los bytes se muestran con su tamaño, sus primeros bytes en
  hexadecimal y el tipo de archivo que son —una imagen, con una vista previa—, y se descargan con la extensión
  de ese tipo.
- **Conjuntos de caracteres**: una codificación que trabaja con bytes convierte primero el texto en bytes, en
  UTF-8 o en cualquiera de 30 conjuntos de caracteres (UTF-16, UTF-32, EUC-KR, Shift_JIS, GBK, Big5,
  windows-1252 y otros), con una marca de orden de bytes y saltos de línea de Windows si se solicita. Los bytes
  decodificados se leen como texto en el mismo conjunto de caracteres.
- **Opciones**: la mayoría de las codificaciones tienen las suyas, como el relleno y la longitud de línea de
  Base64, el alfabeto de Base58, el separador y las mayúsculas o minúsculas del hexadecimal, qué caracteres toca
  un escape, etcétera.
- **Guía**: una tercera pestaña explica las codificaciones, con una página para cada familia que reúne sus
  datos, un dibujo que la propia herramienta hace a partir de una muestra, cómo funciona, dónde se usa y en qué
  es fácil equivocarse.

<p align="center"><img src="../.github/decode.png" width="720" alt="La pestaña Decodificar con Decodificar todas las capas activado y un valor en Base64 pegado: los pasos Entrada, Base64 y Codificación URL, y el resultado del último paso, la frase con la que se empezó"></p>

<p align="center"><img src="../.github/guide.png" width="720" alt="La pestaña Guía abierta en Base64: a la izquierda, la lista de páginas y, a la derecha, una tabla de datos (64 caracteres, de 3 bytes a 4 caracteres, RFC 4648) arriba de un dibujo de los bytes y los bits de una muestra reagrupados en grupos de 6 bits, con sus caracteres"></p>

Todas las codificaciones están escritas aquí en TypeScript, sin ninguna biblioteca, a partir de su
especificación, y se verifican con los valores de prueba de la propia especificación y decodificando lo que
codificaron. Solo las compresiones son las del navegador (`CompressionStream`), y los nombres de las entidades
HTML son la tabla del HTML Standard.

La herramienta está disponible en 22 idiomas —inglés, coreano, japonés, chino (simplificado y tradicional),
alemán, español (España y Latinoamérica), francés, italiano, portugués (Portugal y Brasil), neerlandés, sueco,
polaco, ruso, turco, árabe, hindi, tailandés, indonesio y vietnamita— y sigue el idioma de la página en la que
está. En los demás idiomas se muestra en inglés. Sus colores siguen la configuración de modo claro u oscuro del
dispositivo, o la de la propia página cuando esta se la pasa.

El código fuente de este repositorio tiene licencia MIT. El icono de arriba se muestra solo como referencia: no está
cubierto por la licencia MIT, sino por CC BY-SA 4.0 ([`licenses/CC-BY-SA-4.0.txt`](../licenses/CC-BY-SA-4.0.txt)), y
las compilaciones de este repositorio no lo incluyen.

## Pruébalo

Codificador/Decodificador funciona en [hobbyworker.me](https://hobbyworker.me/es-419/services/encoder-decoder/),
en los 22 idiomas.

## Requisitos

- Un navegador actual: Chrome o Edge 117 o posterior, Safari 16.4 o posterior, Firefox 114 o posterior.
- Brotli necesita un navegador cuyo `CompressionStream` lo incluya: al momento de escribir esto, Firefox 147 y
  Safari 18.4, pero no Chrome ni Edge. Las otras tres compresiones funcionan en todos los navegadores indicados
  arriba.
- No se conecta a ningún lugar: la herramienta no hace ninguna solicitud aparte de cargar sus propios archivos.
  Una Content Security Policy tiene que permitir esos archivos (`script-src 'self'`), el worker
  (`worker-src 'self'`, o `script-src` donde `worker-src` no esté definido), los estilos que el elemento pone en
  su propio shadow root (`style-src 'unsafe-inline'`) y, para la vista previa de una imagen decodificada,
  `img-src blob:`.

## Compilación

```sh
npm install
npm run dev     # la página de demostración en el puerto 5188, con selectores de idioma, tema y ancho
npm test        # pruebas unitarias (Vitest)
npm run build   # dist/encoder-decoder.js, sus fragmentos y THIRD_PARTY_LICENSES.txt
```

La compilación y las pruebas se verificaron con Node.js 24.

`dist/encoder-decoder.js` es un módulo ES que incluye Svelte y registra `<encoder-decoder>` al cargarse. Junto a
él están sus fragmentos (chunks), que se cargan cuando hacen falta: el worker que hace las conversiones
(`encoder-decoder-worker-….js`), la guía en inglés (`encoder-decoder-en-….js`) y, para cada uno de los demás
idiomas, sus textos y su guía (dos archivos llamados `encoder-decoder-ko-….js`). Mantenlos en una misma carpeta
y distribuye `THIRD_PARTY_LICENSES.txt` con ellos.

## Uso

1. **Codificar**, la primera pestaña: escribe o pega un texto y los valores codificados aparecen a medida que
   escribes, una línea por cada codificación activada. O suelta un archivo sobre el cuadro de texto, pega uno o
   haz clic en **Seleccionar archivo**: el cuadro de texto se convierte en la tarjeta del archivo, y
   **Quitar el archivo** lo restaura. Un texto de más de 50,000 caracteres es demasiado largo para mostrarlo: el
   cuadro de texto se convierte en una tarjeta con su tamaño, la conversión se hace igualmente con todo el texto
   y **Borrar el texto** devuelve el cuadro vacío.
2. **Seleccionar codificaciones** abre la lista de las 61, en los seis grupos de arriba; cada una tiene un botón
   que abre su página en la guía, y **Restablecer valores predeterminados** vuelve a activar las seis primeras.
   La última línea de los resultados, **Activar otras codificaciones**, abre la misma lista. Las codificaciones
   activadas se recuerdan en el dispositivo.
3. Cada resultado tiene botones: **Opciones** para la configuración propia de la codificación, un botón de
   copiar, uno de descargar y **Volver a codificar este resultado**, que toma el resultado como entrada de un
   paso siguiente. **Copiar todo** copia todos los resultados mostrados, uno por línea (`Base64: …`). De un
   resultado de más de 20,000 caracteres se muestra el principio; al copiarlo o descargarlo se obtiene completo.
4. **Conjunto de caracteres** indica cómo se convierte el texto en bytes antes de una codificación que trabaja
   con bytes; al principio, UTF-8. **Marca de orden de bytes (BOM)** escribe la marca del conjunto de caracteres
   antes del texto, y **Saltos de línea de Windows (CRLF)** codifica los saltos de línea como CR LF. Un carácter
   que el conjunto de caracteres no puede representar se indica en el resultado en lugar de reemplazarse.
5. Cuando el texto de la pestaña Codificar parece estar ya codificado, una línea indica qué codificación parece,
   junto con **Decodificar**.
6. **Decodificar**, la segunda pestaña: pega un valor codificado o suelta un archivo. Los resultados aparecen
   ordenados del más al menos probable, y el primero lleva la marca **Más probable**;
   **Resultados poco probables**, **Codificaciones que no cambiaron nada** y
   **Codificaciones que no pudieron leerlo** abren el resto, el último con lo que falló: un carácter que la
   codificación no usa y dónde está, una suma de verificación que no coincide, un relleno incorrecto.
   **Conjunto de caracteres** indica cómo se leen como texto los bytes decodificados.
7. **Decodificar todas las capas** sigue decodificando el resultado más probable hasta que ninguno sea el más
   probable. Los pasos dados se muestran en fila —**Entrada** y, a continuación, cada codificación—, y al hacer
   clic en uno se muestra el resultado de ese paso. Con el interruptor desactivado, el botón
   **Volver a decodificar este resultado** de un resultado decodifica una capa más. El botón que está junto al
   interruptor explica qué hace este.
8. Un resultado que no es un texto indica **No es texto**, con su tamaño, sus primeros bytes en hexadecimal y,
   cuando los bytes son un tipo de archivo conocido, cuál; de una imagen se muestra una vista previa. El botón
   de descargar guarda los bytes con la extensión de ese tipo.
9. **Guía**, la tercera pestaña, muestra la lista de familias de codificaciones y explica la seleccionada en
   ella; **Qué es la codificación** va en primer lugar. En las otras pestañas, el nombre de un resultado abre su
   página, y **Mostrar en la pestaña Codificar**, en una página, activa esa codificación.

## Uso en una página

```html
<script type="module" src="encoder-decoder.js"></script>
<encoder-decoder></encoder-decoder>
```

El elemento no tiene atributos propios.

- El idioma es el `lang` del elemento o el del ancestro más cercano —normalmente `<html lang>`— y cambia con él.
  Solo cuando ningún elemento declara un idioma se usa el del navegador. Los idiomas son `en` `ko` `ja`
  `zh-hans` `zh-hant` `id` `es` (España) `es-419` (Latinoamérica) `fr` `pt` (Portugal) `pt-br` (Brasil) `vi`
  `de` `it` `pl` `ru` `th` `ar` `nl` `sv` `tr` `hi`; las etiquetas como `zh-TW` o `pt-BR` se asignan al que
  corresponde. En árabe, la herramienta se dispone de derecha a izquierda, y los bytes, los dígitos y el código
  se mantienen de izquierda a derecha.
- El modo claro u oscuro viene del `color-scheme` de CSS, que de forma predeterminada es la configuración del
  dispositivo. Para que siga el modo oscuro de la página, asígnale uno al elemento:
  `encoder-decoder { color-scheme: inherit; }` toma el de la página, o bien
  `encoder-decoder { color-scheme: dark; }` mientras la página esté en modo oscuro. Los navegadores sin
  `light-dark()` (Chrome y Edge anteriores a la versión 123, Firefox anterior a la 120, Safari anterior a la
  17.5) muestran los colores claros.
- El elemento ocupa el ancho que le da su contenedor y se reorganiza cuando este es angosto.
- `localStorage` guarda una sola entrada, `encoder-decoder:preferences`: las codificaciones activadas, sus
  opciones, el conjunto de caracteres, la marca de orden de bytes, el salto de línea, si la última pestaña usada
  fue Codificar o Decodificar, y Decodificar todas las capas. El texto, el nombre del archivo y los resultados
  no se guardan nunca.
- La dirección de la página indica qué pestaña está abierta: `?tab=encode`, `?tab=decode` o, para la guía,
  `?tab=encodings`, con `&encoding=base64` para la página de una codificación, de modo que se puede enlazar a
  una página de la guía. Sin `tab`, se abre la última pestaña usada. El elemento escribe los dos parámetros con
  `history.replaceState` y deja los demás como están. Lo que se escribe o se pega no se pone nunca en la
  dirección.
- Lo que hace el usuario se emite como un evento `encoder-decoder` que burbujea y es composed. Su `detail`
  contiene tipos y números, nunca el texto, el nombre de un archivo, un resultado ni un valor escrito en una
  opción:

  | `detail.type` | Se envía                                                                                                                                                         | Otros campos                                                                                                                                                                                                                   |
  | ------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
  | `convert`     | cuando se muestran resultados: con un texto, cuando lleva 1.5 segundos sin cambiar; con un archivo, de inmediato; nunca dos veces seguidas para la misma entrada | `direction` (`encode` `decode`), `method` (`text` `file`), `count` (número de resultados mostrados), `steps` (número de pasos dados antes), `top` (al decodificar, el identificador de la codificación más probable, o `none`) |
  | `copy`        | cuando se copia un resultado                                                                                                                                     | `direction`, `encoding` (un identificador como `base64`, o `all`, o `step` para el resultado de un paso)                                                                                                                       |
  | `download`    | cuando se guarda un resultado como archivo                                                                                                                       | `direction`, `encoding`                                                                                                                                                                                                        |
  | `continue`    | cuando un resultado se toma como entrada del paso siguiente                                                                                                      | `direction`, `encoding`, `steps` (número de pasos que hay después)                                                                                                                                                             |
  | `direction`   | cuando se selecciona la pestaña Codificar o la pestaña Decodificar                                                                                               | `direction`                                                                                                                                                                                                                    |
  | `hint`        | cuando un texto de la pestaña Codificar que parecía codificado se decodifica en su lugar                                                                         | `encoding`                                                                                                                                                                                                                     |
  | `encoding`    | cuando se activa o desactiva una codificación                                                                                                                    | `encoding`, `action` (`on` `off`), `count` (número de codificaciones activadas después)                                                                                                                                        |
  | `option`      | cuando se cambia una opción de una codificación                                                                                                                  | `encoding`, `option`, `value` (el valor seleccionado, `true` o `false` si es un interruptor, y `text` si es una opción que se escribe)                                                                                         |
  | `explain`     | cuando se abre una página de la guía                                                                                                                             | `encoding` (un identificador, o `none` para la página sobre las codificaciones en general), `placement` (`tab` `list` `row` `picker`)                                                                                          |
  | `setting`     | cuando se cambia una configuración                                                                                                                               | `setting` (`charset` `bom` `line_ending` `unwrap`), `value` (el identificador del conjunto de caracteres, `true` o `false`, o `lf` o `crlf`)                                                                                   |

  `EVENT`, `TAG` y el tipo `CoderEvent` se exportan.

Una compilación propia puede agregar dos partes a la herramienta. `buttonRowItem()` devuelve un componente de
Svelte que se dibuja al final de la fila que está debajo del cuadro de texto, y `footer()`, uno que se dibuja en
la parte inferior; cada uno recibe el idioma que se está mostrando (`{ language }`) y queda dentro del shadow
root de la herramienta, con sus colores:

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

`src/app/index.ts` no registra nada, así que la subclase puede quedarse con el nombre `encoder-decoder`. El
código fuente está escrito con los alias de ruta definidos en `vite.config.ts` (`$domain`, `$data`,
`$presentation`, `$ui`); para compilarlo se necesitan los mismos.

## Estructura

```
src/
├── domain/         las codificaciones y sus opciones, cómo codifica y decodifica cada una (codecs/), los conjuntos de caracteres, la búsqueda de la codificación de un valor pegado, el reconocimiento del tipo de un archivo (sin entrada ni salida)
├── data/           el Web Worker que hace las conversiones, la compresión y los decodificadores de texto del navegador, los archivos, localStorage, el portapapeles, la dirección y el idioma de la página
├── presentation/   lo que dibuja la interfaz: los resultados y sus estados, los pasos, las pestañas, las páginas y los dibujos de la guía, los eventos, el idioma
├── ui/             la interfaz (Svelte), sus textos en 22 idiomas (words/), la guía en 22 idiomas (explain/), los dibujos
└── app/            el elemento <encoder-decoder>: index.ts es la API pública y no registra nada, main.ts es el punto de entrada del bundle
tests/              Vitest: los valores de prueba de las especificaciones para todas las codificaciones, codificar y volver a decodificar, los conjuntos de caracteres, la búsqueda de la codificación, los textos y la guía
scripts/            la verificación de que todos los import apuntan hacia adentro: ui → presentation → domain ← data
licenses/           el aviso de los nombres de entidades del HTML Standard y la licencia del icono de arriba (CC BY-SA 4.0)
docs/               estos README
index.html          la página de demostración
```

Solo `ui` y `app` importan Svelte; `npm run check` se asegura de ello. Los textos y la guía de cada idioma tienen
las mismas claves y los mismos marcadores de posición que los del inglés, y cada guía traducida conserva los
números, el código y los resultados de la guía en inglés; el verificador de tipos y las pruebas se aseguran
también de eso.

## Limitaciones

- Son codificaciones, no cifrado: cualquiera puede decodificarlas. Aquí no hay hashes, firmas ni cifrados, y
  tampoco JSON Web Tokens: las partes de un token se pueden decodificar como Base64URL, pero no se verifica
  nada.
- No se puede abrir un archivo de más de 10 MB, y se lee un solo archivo a la vez.
- Descubrir la codificación de un valor pegado es una estimación: muchos valores se pueden leer en varias
  codificaciones (`deadbeef` es tanto hexadecimal como Base64), así que los resultados se ordenan y se muestran
  juntos en lugar de dar uno por seguro.
- Decodificar todas las capas solo sigue un resultado que sea el más probable, y se detiene después de 8 capas.
- Un texto que se decodificó con un conjunto de caracteres equivocado y se guardó así no se repara; el conjunto
  de caracteres hay que seleccionarlo.
- Brotli depende del navegador, como se indica arriba. No se ofrecen Zstandard ni otras compresiones.
- Los conjuntos de caracteres heredados son los del WHATWG Encoding Standard; un carácter que alguno de ellos no
  puede representar da error en lugar de reemplazarse.

## Licencia

MIT (véase [LICENSE](../LICENSE)). Las licencias de Svelte y de los nombres de entidades del HTML Standard
(CC BY 4.0) están en `THIRD_PARTY_LICENSES.txt`, que genera la compilación; el aviso de estos últimos está
también en [`licenses/whatwg-html.txt`](../licenses/whatwg-html.txt).
El icono de arriba: CC BY-SA 4.0 — consulta [licenses/CC-BY-SA-4.0.txt](../licenses/CC-BY-SA-4.0.txt).
