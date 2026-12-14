import type { Explanation } from "./table";

export const es419: Explanation = {
    labels: {
        list: "Páginas de la guía",
        facts: "De un vistazo",
        diagram: "En imágenes",
        how: "Cómo funciona",
        compare: "Comparación",
        encoding: "Codificación",
        uses: "Dónde se usa",
        pitfalls: "Errores frecuentes",
        members: "Codificaciones de esta familia",
        examples:
            "El ejemplo de cada codificación es la muestra de arriba, codificada con la configuración predeterminada. Las codificaciones que trabajan con bytes convierten primero el texto en bytes UTF-8. Tanto el dibujo como los ejemplos se calculan en esta misma página.",
        bytes: "Bytes: {size} — se muestran en hexadecimal",
        useIt: "Mostrar en la pestaña Codificar",
        kinds: {
            bytes: "Trabaja con bytes",
            text: "Trabaja con caracteres",
            compression: "Compresión",
        },
        drawing: {
            sample: "Muestra",
            bytes: "Bytes",
            bits: "Bits",
            groups: "Grupos de {width} bits",
            value: "Valor",
            letter: "Carácter",
            block: "Bloque {index} de {total}",
            skipped: "Bloques intermedios omitidos, hechos de la misma forma: {count}",
            filled: "Bits completados con 0",
            padding: "Carácter de relleno",
            parts: {
                hrp: "Parte legible por humanos",
                separator: "Separador",
                data: "Datos",
                checksum: "Suma de verificación",
                header: "Línea begin",
                length: "Carácter de longitud",
                end: "Líneas de cierre",
            },
            whole: "Todos los bytes ({count})",
            first: "Primeros 4 bytes",
            number: "Como un solo número (decimal)",
            digits: "Dígitos en base {base} y sus caracteres",
            char: "Carácter",
            codepoint: "Punto de código",
            utf8: "Bytes UTF-8",
            unchanged: "Caracteres que ninguna codificación cambia",
            failed: "No se puede escribir",
            basic: "Caracteres ASCII",
            others: "Otros caracteres",
            delimiter: "Delimitador",
            tail: "Posiciones y valores de los demás caracteres",
            prefix: "Prefijo IDNA",
            input: "Antes de comprimir",
            once: "La muestra una vez — {size} bytes",
            repeated: "La muestra repetida {count} veces — {size} bytes",
            size: "{size} bytes",
            unsupported: "Este navegador no lo admite",
        },
    },
    overview: {
        title: "Qué es la codificación",
        intro: [
            "Codificar es escribir datos de otra forma siguiendo reglas fijas. Las reglas son públicas, así que cualquiera puede deshacerlo (decodificar). No oculta ni protege nada: una contraseña o un token convertidos a Base64 no están protegidos.",
            "La codificación hace falta porque cada lugar por el que pasan los datos admite solo ciertos caracteres. Una URL no puede contener espacios ni letras coreanas tal cual, HTML lee < como el comienzo de una etiqueta y el correo electrónico antiguo solo transporta caracteres de 7 bits. La codificación envuelve los datos para que puedan pasar por esos lugares, y quien los recibe los decodifica para recuperar los datos originales.",
        ],
        kindsTitle: "Tres tipos",
        kinds: {
            bytes: "Base64, el hexadecimal, la codificación URL y Quoted-Printable trabajan con bytes. El texto que ingresas se convierte primero en bytes mediante un conjunto de caracteres, y lo que se codifica son esos bytes. Por eso, con otro conjunto de caracteres el resultado es distinto: la letra coreana “안” ocupa tres bytes en UTF-8, EC 95 88, y dos en EUC-KR, BE C8. Lo que da la decodificación también son bytes, y puede que no sea texto (una imagen, datos comprimidos).",
            text: "Las entidades HTML, los escapes de cadenas de los lenguajes de programación, Punycode y los puntos de código trabajan con caracteres. Escriben los caracteres de otra forma sin pasar por bytes, así que el conjunto de caracteres no importa: “안” (U+C548) puede escribirse &#xC548; o &#50504; en HTML, y \\uC548 en una cadena JSON.",
            compression:
                "gzip, deflate y Brotli reducen los bytes a menos bytes. El resultado son bytes, no texto, así que para llevarlo donde solo cabe texto hace falta una codificación más, como Base64.",
        },
        adviceTitle: "Cuál usar",
        advice: {
            url: {
                title: "Poner texto en una parte de una URL",
                text: "El texto que va dentro de una URL, como un término de búsqueda o el valor de un parámetro, lleva codificación URL. Los espacios, las letras coreanas y los caracteres que significan algo en una URL, como & = ? /, se convierten en %XX.",
            },
            binary: {
                title: "Llevar datos binarios donde solo cabe texto",
                text: "Para poner datos binarios, como una imagen o una clave, en JSON, XML, un correo electrónico o un archivo de configuración, lo habitual es Base64. El tamaño crece hasta unos 4/3.",
            },
            address: {
                title: "Poner datos binarios en una URL o un nombre de archivo",
                text: "Base64URL, que usa - y _ en lugar de + y /, entra tal cual en URL y nombres de archivo. JWT usa esta forma.",
            },
            html: {
                title: "Mostrar texto tal cual en HTML",
                text: 'Los caracteres como < > & " convertidos en entidades HTML se muestran tal cual en lugar de leerse como etiquetas.',
            },
            code: {
                title: "Poner texto dentro de una cadena en código o JSON",
                text: "Las comillas, las barras invertidas y los saltos de línea se escriben con los escapes de ese lenguaje. Las reglas cambian un poco de un lenguaje a otro, así que elige el lenguaje en el que escribes.",
            },
            people: {
                title: "Leer y comparar bytes",
                text: "El hexadecimal escribe cada byte con dos caracteres, fáciles de leer y comparar. Un volcado hexadecimal muestra además los desplazamientos y los caracteres.",
            },
            size: {
                title: "Reducir el tamaño de los datos",
                text: "La compresión funciona mejor con datos largos y muy repetitivos. Un texto corto puede incluso crecer por el encabezado. El resultado son bytes, así que para enviarlo como texto pasa por Base64.",
            },
        },
        notTitle: "Lo que no es codificación",
        not: [
            "Un hash (como SHA-256) crea una huella de los datos. No hay forma de volver de la huella a los datos, así que no hay decodificación.",
            "El cifrado transforma los datos para que solo quien tiene la clave pueda deshacerlo. Una codificación la puede deshacer cualquiera, sin clave.",
        ],
    },
    families: {
        base64: {
            title: "Base64",
            text: {
                summary: [
                    "Base64 escribe bytes con 64 caracteres: A–Z, a–z, 0–9, + y /. Permite que cualquier byte viaje donde solo cabe texto (correo electrónico, JSON, URL) y es la codificación de bytes más usada. Su estándar es RFC 4648.",
                    "64 es 2⁶, así que cada carácter lleva exactamente 6 bits. Tres bytes (24 bits) se convierten en cuatro caracteres, de modo que el tamaño crece hasta unos 4/3.",
                ],
                facts: [
                    { label: "Caracteres", value: "64 caracteres A–Z · a–z · 0–9 · + · /, relleno =" },
                    { label: "Bloques", value: "3 bytes (24 bits) → 4 caracteres" },
                    { label: "Tamaño", value: "n bytes → 4 × ⌈n ÷ 3⌉ caracteres, aproximadamente 1.33×" },
                    { label: "Estándar", value: "RFC 4648 (2006)" },
                ],
                diagram:
                    "El primero y el último de los bloques de 3 bytes que forman los bytes UTF-8 de la muestra. Los 24 bits se cortan en cuatro grupos de 6, y cada valor (0–63) elige un carácter. Cuando al último bloque le faltan bytes para llegar a 3, se completa con bits 0 (rayados) para formar los caracteres, y = lo rellena hasta cuatro.",
                how: [
                    {
                        title: "Tomar 3 bytes cada vez",
                        text: "Los bytes se agrupan de tres en tres (24 bits) desde el principio.",
                    },
                    {
                        title: "Cortar en grupos de 6 bits",
                        text: "Los 24 bits se cortan en cuatro grupos de 6. Seis bits son un número de 0–63.",
                    },
                    {
                        title: "Convertir en caracteres",
                        text: "0–25 pasan a ser A–Z, 26–51 a–z, 52–61 0–9, 62 + y 63 /. Ejemplo: foo es 66 6F 6F → 011001 100110 111101 101111 → 25 · 38 · 61 · 47 → Zm9v.",
                    },
                    {
                        title: "Rellenar el final",
                        text: "Si el último bloque tiene 1 byte, == sigue a dos caracteres; si tiene 2 bytes, = sigue a tres, hasta completar cuatro caracteres. f es Zg== y fo es Zm8=.",
                    },
                    {
                        title: "Partir las líneas",
                        text: "El correo electrónico (MIME) limita las líneas a 76 caracteres como máximo (RFC 2045), y los archivos de certificados y claves (PEM) las parten cada 64 caracteres (RFC 7468). La opción “Longitud de línea” lo elige. Al decodificar se ignoran los saltos de línea y los espacios.",
                    },
                ],
                compare: {
                    columns: ["Caracteres 62 · 63", "Relleno =", "Delante"],
                    rows: {
                        base64: ["+ /", "Se añade", "Nada"],
                        base64url: ["- _", "Se omite por defecto", "Nada"],
                        "data-uri": ["+ /", "Se añade", "data:…;base64,"],
                        "basic-auth": ["+ /", "Se añade", "Basic"],
                    },
                },
                uses: "Adjuntos de correo electrónico (MIME), certificados y claves (PEM), imágenes incrustadas directamente en HTML o CSS (URI data:), autenticación HTTP Basic, JWT (Base64URL) y datos binarios dentro de JSON o de archivos de configuración.",
                pitfalls: [
                    "Base64 no es cifrado. El usuario y la contraseña de la autenticación Basic solo están escritos en Base64, así que cualquiera puede leerlos: envíalos solo por HTTPS.",
                    "Base64 y Base64URL solo se diferencian en los caracteres 62 y 63 (+ / y - _). Si se pasa una forma al decodificador de la otra, falla en ese carácter.",
                    "El = del final es un relleno para que la longitud cuadre. Base64URL suele omitirlo (JWT también). Esta herramienta lo lee con = y sin él.",
                    "El texto convertido a Base64 depende del conjunto de caracteres. “안녕” (“hola” en coreano) es 7JWI64WV en UTF-8 y vsiz5w== en EUC-KR. Si el texto decodificado sale ilegible, prueba con otro conjunto de caracteres.",
                    "La función btoa() del navegador da error con caracteres fuera de Latin-1 (como las letras coreanas). Primero hay que convertir el texto en bytes UTF-8.",
                ],
                notes: {
                    base64: "El alfabeto estándar de RFC 4648 §4. Añade el relleno = y permite elegir una longitud de línea (MIME 76 caracteres, PEM 64).",
                    base64url:
                        "RFC 4648 §5. Usa - _ en lugar de + / para entrar tal cual en URL y nombres de archivo. El relleno se omite por defecto.",
                    "data-uri":
                        "RFC 2397. Incluye un archivo entero en una sola URL, con la forma data:…;base64,…. Se pone directamente en el <img src> de HTML o en CSS.",
                    "basic-auth":
                        "RFC 7617. El encabezado de autenticación HTTP que escribe user:password en Base64. Convierte a Base64 el texto que ingresas tal cual y pone Basic delante.",
                },
            },
        },
        base32: {
            title: "Base32",
            text: {
                summary: [
                    "Base32 escribe bytes con 32 caracteres. Los del estándar son solo las mayúsculas A–Z y los dígitos 2–7, así que resiste en lugares que no distinguen mayúsculas y minúsculas, y es más fácil de dictar o copiar a mano que Base64. A cambio, cada carácter lleva solo 5 bits, así que el resultado es unas 1.6 veces más largo que el original.",
                    "RFC 4648 define el alfabeto estándar (§6) y Base32hex (§7), que empieza por 0–9 para que, al ordenar los resultados, se conserve el orden de los bytes originales. Crockford Base32 y z-base-32, que omiten los caracteres fáciles de confundir, son variantes creadas aparte pensando en las personas.",
                ],
                facts: [
                    { label: "Caracteres", value: "32 caracteres A–Z · 2–7, relleno =" },
                    { label: "Bloques", value: "5 bytes (40 bits) → 8 caracteres" },
                    { label: "Tamaño", value: "n bytes → 8 × ⌈n ÷ 5⌉ caracteres, aproximadamente 1.6×" },
                    { label: "Mayúsculas y minúsculas", value: "No se distinguen al leer" },
                    { label: "Estándar", value: "RFC 4648 §6 · §7 (2006)" },
                ],
                diagram:
                    "El primero y el último de los bloques de 5 bytes que forman los bytes de la muestra. Los 40 bits se cortan en ocho grupos de 5, y cada valor (0–31) elige un carácter. Cuando el último bloque se queda corto, se completa con bits 0 para formar los caracteres, y = lo rellena hasta ocho.",
                how: [
                    {
                        title: "Tomar 5 bytes cada vez",
                        text: "40 es el número más pequeño divisible a la vez entre 8 y 5, así que 5 bytes dan exactamente ocho caracteres.",
                    },
                    {
                        title: "Cortar en grupos de 5 bits",
                        text: "Los 40 bits se cortan en ocho grupos de 5. Cinco bits son un número de 0–31.",
                    },
                    {
                        title: "Convertir en caracteres",
                        text: "El estándar escribe 0–25 como A–Z y 26–31 como 2–7. Base32hex escribe 0–9 como 0–9 y 10–31 como A–V.",
                    },
                    {
                        title: "Rellenar el final",
                        text: "Si el último bloque tiene 1, 2, 3 o 4 bytes, a los 2, 4, 5 o 7 caracteres les siguen 6, 4, 3 o 1 =, hasta completar ocho. f es MY======.",
                    },
                    {
                        title: "Al leer",
                        text: "Mayúsculas y minúsculas valen lo mismo, y se ignoran los espacios y los saltos de línea. También se lee sin =.",
                    },
                ],
                compare: {
                    columns: ["Caracteres", "Relleno", "Diferencia"],
                    rows: {
                        base32: ["A–Z 2–7", "=", "Estándar"],
                        base32hex: [
                            "0–9 A–V",
                            "=",
                            "Los resultados ordenados conservan el orden de los bytes originales",
                        ],
                        "base32-crockford": [
                            "0–9 y A–Z sin I L O U",
                            "Ninguno",
                            "Lee O como 0 e I, L como 1, e ignora -",
                        ],
                        zbase32: [
                            "Minúsculas y dígitos sin 0 l v 2",
                            "Ninguno",
                            "Reordenado para que los caracteres fáciles de leer estén donde más aparecen",
                        ],
                    },
                },
                uses: "Claves secretas que se ingresan en las aplicaciones de autenticación en dos pasos (OTP): el secreto de una URI otpauth:// está en Base32. Registros NSEC3 de DNSSEC (Base32hex), nombres de archivo donde no se distinguen mayúsculas y minúsculas, y códigos que se dictan o se copian a mano.",
                pitfalls: [
                    "Base32 y Base32hex tienen alfabetos distintos y no pueden leerse entre sí. Los mismos bytes dan 5SKY… y TIAO… (mira los ejemplos de abajo).",
                    "Las claves secretas de OTP se escriben sin = (el formato de URI de claves de Google Authenticator indica que se omita). Muchas aplicaciones las muestran en grupos de cuatro: esta herramienta ignora los espacios y las lee sin =.",
                    "Esta herramienta no añade ni lee los caracteres de verificación de Crockford Base32 (* ~ $ = U).",
                    "z-base-32 usa solo minúsculas. Escrito en mayúsculas, no se puede leer.",
                ],
                notes: {
                    base32: "El alfabeto estándar de RFC 4648 §6. Añade el relleno =, que se puede omitir con “Relleno (=)”.",
                    base32hex:
                        "RFC 4648 §7. Usa 0–9 y A–V, así que los resultados ordenados conservan el orden de los bytes originales.",
                    "base32-crockford":
                        "El alfabeto de Douglas Crockford. Omite I L O U; lee O como 0 e I, L como 1, e ignora los guiones (-). Sin relleno.",
                    zbase32:
                        "Un alfabeto que Zooko O'Whielacronx diseñó para que las personas lo leyeran con facilidad (2002). Omite 0 l v 2 y se escribe en minúsculas. Sin relleno.",
                },
            },
        },
        radix: {
            title: "Base58 · Base62 · Base36",
            text: {
                summary: [
                    "Esta familia lee todos los bytes como un único número grande y lo escribe en base 58, 62 o 36. A diferencia de Base64 y Base32, que cortan de 3 en 3 o de 5 en 5 bytes, no tiene bloques y por tanto tampoco relleno, y el resultado son solo dígitos y letras: un doble clic lo selecciona entero y entra tal cual en URL y nombres de archivo.",
                    "Base58 es lo que usa Bitcoin para escribir direcciones; omite + / y los caracteres fáciles de confundir: 0 (cero), O (o mayúscula), I (i mayúscula), l (L minúscula). Base58Check añade al final un valor de verificación de 4 bytes para detectar errores al copiar. Base62 y Base36 no tienen estándar, así que el orden de sus caracteres puede variar de un programa a otro.",
                ],
                facts: [
                    { label: "Unidad", value: "Toda la entrada es un solo número" },
                    { label: "Tamaño", value: "Base58 aprox. 1.37× · Base62 aprox. 1.34× · Base36 aprox. 1.55×" },
                    {
                        label: "Bytes cero iniciales",
                        value: "Un primer carácter por cada uno (1 en Base58, 0 en Base62 y Base36)",
                    },
                    {
                        label: "Valor de verificación",
                        value: "Solo Base58Check: los primeros 4 bytes de SHA-256 aplicado dos veces",
                    },
                    {
                        label: "Estándar",
                        value: "La implementación de Bitcoin para Base58; ninguno para Base62 y Base36",
                    },
                ],
                diagram:
                    "Base58 de la muestra: todos sus bytes leídos como un único número, divididos entre 58 una y otra vez, y los restos escritos como dígitos en base 58. El valor de cada dígito (0–57) es una posición en el alfabeto 123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz, y el carácter de esa posición es el resultado: el valor 0 es 1 y el valor 57 es z.",
                how: [
                    {
                        title: "Leer como un solo número",
                        text: "Los bytes se tratan como dígitos en base 256 y se unen en un solo número. n bytes forman un número de 8n bits.",
                    },
                    {
                        title: "Cambiar la base",
                        text: "Al dividir ese número entre 58 (o 62, 36) una y otra vez y reunir los restos, se obtienen sus dígitos en esa base. Como se divide toda la entrada una y otra vez, el tiempo crece con el cuadrado de la longitud: esta herramienta admite hasta 8192 bytes.",
                    },
                    {
                        title: "Convertir en caracteres",
                        text: "Cada dígito se escribe como el carácter de esa posición del alfabeto. El alfabeto Base58 de Bitcoin es 1–9, luego las mayúsculas sin I ni O y luego las minúsculas sin l.",
                    },
                    {
                        title: "Conservar los bytes cero iniciales",
                        text: "Al convertirse en un número, los bytes cero iniciales desaparecen (igual que 007 y 7 son el mismo número). Por eso cada byte cero inicial recibe su propio primer carácter del alfabeto: 00 00 61 62 63 es 11ZiCa en Base58.",
                    },
                    {
                        title: "Añadir el valor de verificación (Base58Check)",
                        text: "Se añaden a los bytes los primeros 4 bytes de SHA-256 aplicado dos veces y se escribe todo en Base58. Al leer, se vuelve a calcular y, si no coincide, se indica un error de suma de verificación.",
                    },
                ],
                compare: {
                    columns: ["Base", "Alfabeto", "Estándar"],
                    rows: {
                        base58: [
                            "58",
                            "1–9 A–Z a–z sin 0 O I l (también los órdenes de Flickr y Ripple, en “Alfabeto”)",
                            "Bitcoin",
                        ],
                        base58check: [
                            "58",
                            "Igual que Base58, con un valor de verificación de 4 bytes al final",
                            "Bitcoin",
                        ],
                        base36: ["36", "0–9 a–z (también se escribe en mayúsculas)", "Ninguno"],
                        base62: ["62", "0–9 A–Z a–z", "Ninguno"],
                        "base-custom": ["El número de caracteres indicado", "El tuyo: A–Z por defecto", "Ninguno"],
                    },
                },
                uses: "Las direcciones antiguas de Bitcoin son Base58 con un valor de verificación de SHA-256 aplicado dos veces (como las describe BIP 173). Base62 y Base36 sirven para ID cortos, claves y enlaces cortos que solo pueden llevar letras y dígitos.",
                pitfalls: [
                    "El mismo nombre con otro alfabeto da otro resultado. Base58 tiene los alfabetos de Bitcoin, Flickr y Ripple, y Base62 y Base36 no tienen estándar, así que su orden puede no coincidir con el de otros programas.",
                    "Escribir aparte los bytes cero iniciales es la regla de Bitcoin y de la biblioteca base-x. Un programa que solo cambia la base de un número grande pierde los bytes cero iniciales.",
                    "La longitud del resultado no se deduce solo de la longitud de la entrada. Con el mismo número de bytes, un número más pequeño puede dar un carácter menos.",
                    "Distingue mayúsculas y minúsculas, lo que lo hace difícil de copiar a mano o de dictar. Es una de las razones por las que Bitcoin pasó las direcciones nuevas a Bech32 (BIP 173).",
                    "No sirve para datos largos. Como toda la entrada se divide una y otra vez, se vuelve más lento con el cuadrado de la longitud.",
                ],
                notes: {
                    base58: "El alfabeto de Bitcoin. “Alfabeto” elige el alfabeto de Flickr o el de Ripple.",
                    base58check:
                        "Añade a los bytes los primeros 4 bytes de SHA-256 aplicado dos veces y los escribe en Base58. No se añade ningún byte de versión: el valor de verificación se añade a los bytes tal como se dan.",
                    base36: "0–9 y a–z. “Mayúsculas y minúsculas” lo escribe en mayúsculas; al leer no se distinguen.",
                    base62: "En el orden 0–9, A–Z, a–z. Distingue mayúsculas y minúsculas.",
                    "base-custom":
                        "Escribes tú el alfabeto. Su número de caracteres es la base: el A–Z predeterminado es base 26.",
                },
            },
        },
        base85: {
            title: "Base85 · basE91 · Base45",
            text: {
                summary: [
                    "Esta familia agrupa los bytes en bloques de tamaño fijo, lee cada bloque como un número y lo escribe con unos pocos dígitos en base 85, 91 o 45. Cuatro bytes (2³² valores) caben en cinco dígitos en base 85 (85⁵ valores, más que 2³²), así que Base85 escribe 4 bytes como cinco caracteres: 1.25×, menos que el 1.33× de Base64.",
                    "Ascii85 viene del programa btoa y se usa en PostScript y PDF; Z85 es la forma de ZeroMQ, con caracteres cambiados para que quepan en cadenas de código; y el alfabeto de RFC 1924 es el Base85 que usan git y Python. basE91 escribe 13 o 14 bits cada vez como dos dígitos en base 91 para ocupar menos, y Base45 escribe 2 bytes como tres de los 45 caracteres del modo alfanumérico de los códigos QR.",
                ],
                facts: [
                    {
                        label: "Bloques",
                        value: "Ascii85 · Z85 · RFC 1924: 4 bytes → 5 caracteres / Base45: 2 bytes → 3 caracteres / basE91: 13 o 14 bits → 2 caracteres",
                    },
                    { label: "Tamaño", value: "Base85 1.25× · basE91 1.14–1.23× · Base45 1.5×" },
                    {
                        label: "Caracteres de Ascii85",
                        value: "De ! (33) a u (117), cuatro bytes cero como z, con <~ ~> alrededor",
                    },
                    {
                        label: "Estándar",
                        value: "RFC 9285 para Base45, ZeroMQ RFC 32 para Z85, implementaciones para el resto",
                    },
                ],
                diagram:
                    "Ascii85 de los 4 primeros bytes de la muestra, leídos como un número de 32 bits y escritos como cinco dígitos en base 85. Ascii85 escribe el valor d de un dígito como el carácter de código 33 + d: el valor 76 es m, de código 109. El resto de los bytes se procesa igual, de 4 en 4, y el conjunto va entre <~ y ~>.",
                how: [
                    {
                        title: "Tomar 4 bytes cada vez",
                        text: "Los bytes se agrupan de cuatro en cuatro y cada grupo se lee como un número de 0–4294967295.",
                    },
                    {
                        title: "Cinco dígitos en base 85",
                        text: "Ese número se divide entre 85 cuatro veces para obtener cinco dígitos. 85⁵ es mayor que 2³², así que cinco dígitos bastan para escribir cualquier grupo de 4 bytes.",
                    },
                    {
                        title: "Convertir en caracteres",
                        text: "Ascii85 escribe el valor d como el carácter de código 33 + d (de ! a u); Z85 y RFC 1924 usan alfabetos propios. Ascii85 abrevia 4 bytes de ceros en un único carácter z.",
                    },
                    {
                        title: "El último bloque",
                        text: "Si le faltan bytes para llegar a 4, se rellena con 0 para el cálculo y, para k bytes, solo se escriben k + 1 caracteres. Z85 no hace esto y solo admite múltiplos de 4 bytes.",
                    },
                    {
                        title: "Base45",
                        text: "Se leen 2 bytes como un número de 0–65535 y se escriben como tres dígitos en base 45, empezando por el de menor peso. Un último byte suelto da dos dígitos (RFC 9285 §4).",
                    },
                    {
                        title: "basE91",
                        text: "Se van reuniendo bits; si el valor de 13 bits es mayor que 88, se toman 13 bits, y si no, 14, y se escriben como dos dígitos en base 91. Como la cantidad que se toma depende de los datos, la longitud del resultado también.",
                    },
                ],
                compare: {
                    columns: ["Bloques", "Tamaño", "Características"],
                    rows: {
                        ascii85: [
                            "4 bytes → 5 caracteres",
                            "1.25×",
                            "Entre <~ ~>, cuatro bytes cero como z, usa \" ' \\ < > &",
                        ],
                        z85: [
                            "4 bytes → 5 caracteres",
                            "1.25×",
                            "Sin comillas ni barras invertidas, solo múltiplos de 4 bytes",
                        ],
                        base85: ["4 bytes → 5 caracteres", "1.25×", "Alfabeto de RFC 1924 (git, Python)"],
                        base91: ["13 o 14 bits → 2 caracteres", "1.14–1.23×", "91 caracteres, sin - \\ '"],
                        base45: [
                            "2 bytes → 3 caracteres",
                            "1.5×",
                            "Los 45 caracteres del modo alfanumérico de QR (espacio incluido)",
                        ],
                    },
                },
                uses: "Datos binarios dentro de PDF y PostScript (Ascii85), los parches binarios de git (alfabeto de RFC 1924) y los códigos QR del Certificado COVID Digital de la UE (Base45: los datos comprimidos se escriben en Base45 y se ponen en el código QR).",
                pitfalls: [
                    "El nombre Base85 abarca varias formas. Ascii85, Z85 y RFC 1924 escriben los mismos bytes con caracteres distintos y no pueden leerse entre sí: los tres ejemplos de abajo también son distintos.",
                    "Z85 solo admite múltiplos de 4 bytes. Ajustar la longitud es tarea de quien escribe (ZeroMQ RFC 32). La muestra tiene 14 bytes, así que el ejemplo de Z85 falla.",
                    "Entre los caracteres de Ascii85 están \" ' \\ < > &, así que ponerlo en JSON, XML o una cadena de código exige otra ronda de escapes. Por eso surgió Z85.",
                    "Los resultados de Base45 pueden contener espacios y % (el ejemplo de abajo los tiene). Fuera de los códigos QR, y sobre todo en URL, no encaja.",
                    "basE91 no tiene valores de prueba oficiales y tiene pocas implementaciones. Verifica que el otro programa lo lee antes de intercambiar datos.",
                ],
                notes: {
                    ascii85:
                        "4 bytes como cinco caracteres. 85 caracteres de ! a u, cuatro bytes cero como z. Desactiva “Encerrar entre <~ ~>” para escribirlo sin los marcadores.",
                    z85: "ZeroMQ RFC 32. Sus caracteres se eligieron para ir entre comillas en el código. Solo codifica múltiplos de 4 bytes.",
                    base85: "Escribe 4 bytes cada vez con el alfabeto de RFC 1924 (0–9 A–Z a–z y 23 símbolos). Igual que b85encode de Python. El propio RFC 1924, publicado el 1 de abril de 1996, es una forma de escribir una dirección IPv6 como un número de 128 bits.",
                    base91: "El basE91 de Joachim Henke. Usa 91 de los 94 caracteres ASCII imprimibles y omite - \\ '.",
                    base45: "RFC 9285. Escribe 2 bytes como tres de los 45 caracteres del modo alfanumérico de los códigos QR (0–9 A–Z espacio $ % * + - . / :).",
                },
            },
        },
        bech32: {
            title: "Bech32",
            text: {
                summary: [
                    "Bech32 se creó para escribir las direcciones SegWit de Bitcoin (las que empiezan por bc1). Se compone de una parte legible por humanos (hrp), el separador 1, los datos, con los bytes escritos de 5 en 5 bits, y una suma de verificación de seis caracteres. Nunca mezcla mayúsculas y minúsculas y usa solo 32 caracteres, sin los fáciles de confundir, así que es fácil de copiar a mano, y la suma de verificación detecta los errores al copiar.",
                    "Bech32m es una revisión que cambia solo una constante al final del cálculo de la suma de verificación (BIP 350). Bech32 tiene un punto débil: cuando el último carácter es p, insertar o borrar q justo delante sigue pasando la suma de verificación. Por eso las direcciones SegWit de la versión 1 en adelante se escriben en Bech32m.",
                ],
                facts: [
                    {
                        label: "Forma",
                        value: "Parte legible por humanos + 1 + datos + suma de verificación de seis caracteres",
                    },
                    {
                        label: "Caracteres",
                        value: "qpzry9x8gf2tvdw0s3jn54khce6mua7l: 32 caracteres, 0–9 a–z sin 1 b i o",
                    },
                    { label: "Longitud", value: "90 caracteres como máximo en total" },
                    {
                        label: "Mayúsculas y minúsculas",
                        value: "Todo en minúsculas o todo en mayúsculas; mezclarlas no es válido",
                    },
                    { label: "Suma de verificación", value: "Detecta siempre hasta cuatro caracteres erróneos" },
                    { label: "Estándar", value: "BIP 173 · BIP 350" },
                ],
                diagram:
                    "Bech32 de la muestra, con la parte legible por humanos “data”. Arriba, el resultado por partes; abajo, cómo sale la parte de datos de los bytes: los bytes se unen y se cortan cada 5 bits, y cada valor (0–31) se escribe como un carácter del alfabeto Bech32. Los bits sobrantes se completan con 0 para formar un carácter más, y no hay relleno.",
                how: [
                    {
                        title: "Cortar cada 5 bits",
                        text: "Los bytes se unen y se cortan cada 5 bits desde el principio. Los bits sobrantes se completan con 0. El orden de los bits es el mismo que en Base32; solo cambia el alfabeto.",
                    },
                    {
                        title: "Convertir en caracteres",
                        text: "Los valores 0–31 se escriben como el carácter de esa posición en qpzry9x8gf2tvdw0s3jn54khce6mua7l. El valor 0 es q.",
                    },
                    {
                        title: "Añadir la suma de verificación",
                        text: "Se calcula una suma de verificación con código BCH sobre la parte legible por humanos y los datos, y se añaden seis caracteres. Bech32m aplica XOR con una constante final de 0x2bc830a3 en lugar de 1.",
                    },
                    {
                        title: "Poner el principio",
                        text: "Delante se ponen la parte legible por humanos (bc o tb en Bitcoin) y el separador 1. La parte legible por humanos también puede contener 1, así que al leer se toma el último 1 como separador.",
                    },
                ],
                compare: {
                    columns: ["Constante de la suma de verificación", "Uso"],
                    rows: {
                        bech32: ["1", "Direcciones SegWit de versión 0 (bc1q…)"],
                        bech32m: ["0x2bc830a3", "Direcciones SegWit de versión 1 en adelante"],
                    },
                },
                uses: "Direcciones SegWit de Bitcoin. Al decodificar una dirección de Bitcoin cuya parte legible por humanos es bc, tb o bcrt, esta herramienta muestra aparte la versión de testigo.",
                pitfalls: [
                    "Bech32 y Bech32m solo se diferencian en la suma de verificación. Con los mismos datos solo cambian los seis últimos caracteres (los dos resultados de los ejemplos de abajo), y si se lee uno como el otro, la suma de verificación falla.",
                    "Los datos de una dirección de Bitcoin no son los bytes tal cual. Su primer carácter es la versión de testigo (0–16) y después va el programa: esta herramienta reconoce esa forma y muestra la versión aparte.",
                    "Mezclar mayúsculas y minúsculas no es válido. Si se pone en un código QR todo en mayúsculas, usa el modo alfanumérico y ocupa menos.",
                    "Por encima de 90 caracteres en total, no se puede escribir. Con la parte legible por humanos data, los datos pueden tener hasta 49 bytes.",
                ],
                notes: {
                    bech32: "BIP 173. “Parte legible por humanos” empieza siendo data; para una dirección de Bitcoin, es bc.",
                    bech32m:
                        "BIP 350. Solo cambia la constante de la suma de verificación; el resto es igual que Bech32.",
                },
            },
        },
        uu: {
            title: "uuencode · xxencode",
            text: {
                summary: [
                    "uuencode es una forma antigua de enviar archivos por correo electrónico o por los grupos de noticias de Usenet. Convierte los bytes en caracteres que los sistemas del camino no dañan. Como Base64, escribe 3 bytes como cuatro caracteres de 6 bits, pero cada carácter es el código del valor más 32, cada línea empieza con su número de bytes y el conjunto va entre una línea begin y una línea end.",
                    "xxencode mantiene la misma estructura y solo cambia los caracteres, a + - 0–9 A–Z a–z, para que no varíen al pasar por sistemas con conjuntos de caracteres distintos, como ASCII y EBCDIC (mainframes de IBM). Los dos cedieron en gran medida su lugar al Base64 de MIME.",
                ],
                facts: [
                    { label: "Bloques", value: "3 bytes → 4 caracteres" },
                    {
                        label: "Líneas",
                        value: "Hasta 45 bytes (60 caracteres) por línea, con un carácter de longitud delante",
                    },
                    {
                        label: "Caracteres",
                        value: "uuencode: el código de carácter del valor + 32 (el valor 0 es `), xxencode: +-0–9A–Za–z",
                    },
                    { label: "Alrededor", value: "begin 644 nombre … ` … end" },
                    { label: "Estándar", value: "POSIX para uuencode, ninguno para xxencode" },
                ],
                diagram:
                    "La muestra en uuencode. Arriba, las partes del resultado: la línea begin, el carácter de longitud que da el número de bytes de la línea (32 + bytes), los datos y, después, la línea de cero bytes y la línea end. Abajo, cómo se forman los datos: 3 bytes cortados en cuatro grupos de 6 bits, cada uno escrito como el carácter cuyo código es el valor más 32. Cuando al último bloque le faltan bytes, se completa con bytes cero y se escriben los cuatro caracteres, y el valor 0 se escribe como ` en lugar de un espacio.",
                how: [
                    {
                        title: "Línea begin",
                        text: "Se empieza con una línea que da begin, los permisos (644) y el nombre del archivo. Desactiva “Líneas begin y end” para escribir solo las líneas de datos.",
                    },
                    {
                        title: "45 bytes por línea",
                        text: "Los bytes se cortan en líneas de 45, y cada línea empieza con el carácter de su número de bytes más 32. 45 bytes es M (77), así que en un archivo largo todas las líneas empiezan por M.",
                    },
                    {
                        title: "3 bytes como cuatro caracteres",
                        text: "Se cortan 3 bytes en cuatro grupos de 6 bits y cada valor (0–63) se escribe como el carácter de código valor + 32. POSIX permite escribir el valor 0 (un espacio) como `, y esta herramienta escribe `.",
                    },
                    {
                        title: "Líneas de cierre",
                        text: "Después de la última línea de datos vienen una línea de cero bytes (un solo `) y la línea end.",
                    },
                    {
                        title: "xxencode",
                        text: "La misma estructura, con el alfabeto +-0123456789A–Za–z. El carácter de longitud usa el mismo alfabeto.",
                    },
                ],
                compare: {
                    columns: ["Caracteres para 0–63", "Carácter de longitud de una línea de 45 bytes"],
                    rows: {
                        uuencode: ['Códigos de carácter 32–95 (` ! " # … _), 0 como `', "M"],
                        xxencode: ["+ - 0–9 A–Z a–z", "h"],
                    },
                },
                uses: "Archivos enviados por el correo electrónico antiguo y por Usenet. El Base64 de MIME ocupó su lugar, pero aún puede encontrarse en archivos antiguos y en herramientas de Unix.",
                pitfalls: [
                    "Los caracteres de uuencode incluyen muchos símbolos, que pueden dañarse al pasar por sistemas que convierten conjuntos de caracteres (ASCII ↔ EBCDIC). xxencode lo evita usando solo letras, dígitos, + y -.",
                    "uuencode y Base64 cortan los bits igual, pero tienen alfabetos distintos y no pueden leerse entre sí. Una línea begin indica uuencode o xxencode.",
                    "POSIX también tiene una forma Base64 que empieza por begin-base64. El uuencode de esta herramienta solo escribe la forma antigua (begin … end).",
                ],
                notes: {
                    uuencode:
                        "El algoritmo histórico de POSIX. El valor 0 se escribe como `. “Nombre de archivo” cambia el nombre de la línea begin.",
                    xxencode: "La estructura de uuencode con el alfabeto +-0–9A–Za–z. No tiene estándar.",
                },
            },
        },
        numbers: {
            title: "Hexadecimal · binario · octal · decimal",
            text: {
                summary: [
                    "La forma más sencilla de escribir bytes como números. Un byte es un número de 0–255, así que ocupa dos dígitos hexadecimales, ocho binarios, tres octales o de uno a tres decimales. Más que una codificación, es una notación para mostrar bytes, y permite señalar cada byte en el resultado.",
                    "El hexadecimal (Base16 en RFC 4648) es el estándar de facto para escribir bytes. Un volcado hexadecimal tiene la forma de xxd: muestra juntos el desplazamiento, el hexadecimal y los caracteres, 16 bytes por línea.",
                ],
                facts: [
                    { label: "Hexadecimal", value: "2 caracteres por byte (00–ff), 2×" },
                    { label: "Binario", value: "8 caracteres por byte (00000000–11111111)" },
                    { label: "Octal", value: "3 caracteres por byte (000–377)" },
                    { label: "Decimal", value: "1–3 caracteres por byte (0–255)" },
                    {
                        label: "Volcado hexadecimal",
                        value: "16 bytes por línea: desplazamiento · hexadecimal · caracteres",
                    },
                ],
                diagram:
                    "Para cada carácter de la muestra, sus bytes UTF-8 escritos de cuatro formas. Una letra coreana ocupa 3 bytes; las letras latinas y los símbolos, 1 byte. Los dos dígitos hexadecimales son los 4 primeros bits y los 4 últimos bits del byte; el binario escribe los ocho bits tal cual, y el octal, de tres en tres bits (dos para el primer dígito).",
                how: [
                    {
                        title: "Bytes como números",
                        text: "Un byte es un número de 0–255. Solo cambia la base en que se escribe.",
                    },
                    {
                        title: "Hexadecimal",
                        text: "Los 4 primeros bits y los 4 últimos se convierten cada uno en un carácter 0–9 a–f. Así, dos dígitos hexadecimales muestran los bits de un vistazo: e es 1110 y c es 1100, así que ec es 11101100.",
                    },
                    {
                        title: "Separador",
                        text: "“Separador” elige un espacio, dos puntos, 0x o \\x. Al leer se admite cualquier separador.",
                    },
                    {
                        title: "Volcado hexadecimal",
                        text: "Cada 16 bytes forman una línea con el desplazamiento (ocho dígitos hexadecimales), el hexadecimal en pares de bytes y los bytes mostrados como caracteres. Los bytes que no se pueden mostrar como caracteres se escriben como un punto (.). Coincide carácter por carácter con lo que escribe xxd.",
                    },
                ],
                compare: {
                    columns: ["Un byte", "“안” (EC 95 88 en UTF-8)"],
                    rows: {
                        hex: ["2 caracteres", "ec9588"],
                        hexdump: ["2 caracteres, con el desplazamiento y los caracteres en cada línea", "ec95 88"],
                        binary: ["8 caracteres", "11101100 10010101 10001000"],
                        octal: ["3 caracteres", "354 225 210"],
                        decimal: ["1–3 caracteres", "236 149 136"],
                    },
                },
                uses: "Escribir valores formados por bytes, como hashes y claves (hexadecimal), examinar el principio de un archivo (volcado hexadecimal) y ver cada bit (binario).",
                pitfalls: [
                    "El hexadecimal “48” es un byte (H), no el número 48. Como byte decimal, esa misma H es 72.",
                    "En hexadecimal, las mayúsculas y minúsculas no significan nada: EC y ec son el mismo byte. “Mayúsculas y minúsculas” solo importa al escribir.",
                    "El texto convertido a hexadecimal depende del conjunto de caracteres. “안” es ec 95 88 en UTF-8 y be c8 en EUC-KR.",
                    "Los bytes decimales ocupan de 1 a 3 dígitos, así que, si se escriben con “Separador” en “Ninguno”, ya no se pueden separar: un texto escrito así no se puede leer.",
                ],
                notes: {
                    hex: "El Base16 de RFC 4648 §8. Elige “Mayúsculas y minúsculas” y “Separador” (espacio, dos puntos, 0x, \\x).",
                    hexdump: "La forma de xxd. También lee lo que escriben hexdump -C, xxd -a y xxd -s.",
                    binary: "Ocho dígitos de 0 y 1 por cada byte.",
                    octal: "Tres dígitos octales por cada byte (000–377).",
                    decimal: "Un número de 0–255 por cada byte. “Separador” elige un espacio o una coma.",
                },
            },
        },
        codepoints: {
            title: "Puntos de código",
            text: {
                summary: [
                    "Unicode da un número a cada carácter del mundo. Ese número es el punto de código, que se escribe como U+ y cuatro o más dígitos hexadecimales: “안” es U+C548 y 😀 es U+1F600. Un punto de código es el número de un carácter, no bytes, así que el conjunto de caracteres no importa.",
                    "UTF-8 y UTF-16 son formas de guardar ese número como bytes. UTF-8 usa de 1 a 4 bytes según el tamaño del número; UTF-16 usa una unidad de 2 bytes (hasta U+FFFF) o dos, lo que se llama par subrogado. Los escapes \\u de JavaScript y Java escriben unidades UTF-16, así que 😀 se convierte en dos: \\uD83D\\uDE00.",
                ],
                facts: [
                    { label: "Rango", value: "U+0000 – U+10FFFF" },
                    { label: "Notación U+", value: "Hexadecimal en mayúsculas, cuatro dígitos o más" },
                    { label: "UTF-8", value: "1 byte hasta U+007F, 2 hasta U+07FF, 3 hasta U+FFFF, 4 por encima" },
                    { label: "UTF-16", value: "2 bytes hasta U+FFFF, un par subrogado de 4 bytes por encima" },
                ],
                diagram:
                    "Para cada carácter de la muestra, su punto de código, sus bytes UTF-8, su punto de código en decimal y su escape de JavaScript, uno al lado de otro. Una letra coreana ocupa 3 bytes en UTF-8, pero es un solo número como punto de código. 😀, por encima de U+FFFF, ocupa 4 bytes en UTF-8 y son dos subrogados en JavaScript.",
                how: [
                    {
                        title: "De caracteres a números",
                        text: "Se busca el número de cada carácter en la tabla de Unicode. “안” es el número 50504, C548 en hexadecimal.",
                    },
                    {
                        title: "Notación U+",
                        text: "El número se escribe en hexadecimal, con ceros a la izquierda hasta tener cuatro dígitos: una coma es U+002C. “Mayúsculas y minúsculas” permite elegir minúsculas.",
                    },
                    {
                        title: "Notación decimal",
                        text: "El mismo número se escribe en decimal. El &#50504; de HTML es este número.",
                    },
                    {
                        title: "Separador",
                        text: "Los caracteres se separan con espacios. En decimal se puede elegir “Separar con comas”.",
                    },
                ],
                compare: {
                    columns: ["“안”", "“😀”", "Uso"],
                    rows: {
                        codepoints: ["U+C548", "U+1F600", "Tablas de Unicode, documentos"],
                        "decimal-codepoints": ["50504", "128512", "Referencias decimales en HTML, programas"],
                    },
                },
                uses: "Averiguar qué carácter es: detectar caracteres invisibles (U+200B espacio de ancho cero, U+00A0 espacio de no separación) o distinguir caracteres que se parecen. Señalar un carácter con exactitud en un documento.",
                pitfalls: [
                    "Un punto de código y los bytes UTF-8 son números distintos. “안” es U+C548, pero sus bytes UTF-8 son EC 95 88: si se confunden y se escribe \\xC5\\x48, sale otro carácter.",
                    "La longitud de las cadenas en JavaScript y Java cuenta unidades UTF-16. 😀 es un carácter, pero tiene longitud 2.",
                    "Lo que parece un carácter puede ser varios puntos de código. “é” puede ser U+00E9 solo, o una e seguida del acento combinable U+0301.",
                ],
                notes: {
                    codepoints:
                        "Escribe cada carácter como U+XXXX. “Mayúsculas y minúsculas” permite elegir minúsculas.",
                    "decimal-codepoints":
                        "Los mismos números en decimal. Activa “Separar con comas” para separarlos con comas.",
                },
            },
        },
        url: {
            title: "Codificación URL",
            text: {
                summary: [
                    "La codificación URL (codificación por porcentaje) escribe los caracteres que no pueden ir tal cual en una URL como % seguido de dos dígitos hexadecimales. Primero el texto se convierte en bytes, y cada byte pasa a ser un %XX, así que “안” se convierte en sus tres bytes UTF-8, %EC%95%88.",
                    "Qué caracteres se quedan tal cual depende del uso. Si el texto va en una parte de una URL (un término de búsqueda, el valor de un parámetro), hasta los caracteres que significan algo en una URL, como & = ? /, tienen que cambiar; si se trata una URL completa, esos caracteres deben quedarse para que la URL conserve su estructura. Los valores que envían los formularios HTML son otra forma más, que escribe el espacio como +.",
                ],
                facts: [
                    { label: "Forma", value: "%XX: tres caracteres por byte, hexadecimal en mayúsculas" },
                    { label: "Siempre se conservan", value: "A–Z a–z 0–9 - . _ ~ (no reservados en RFC 3986)" },
                    { label: "Con significado en las URL", value: ": / ? # [ ] @ ! $ & ' ( ) * + , ; =" },
                    { label: "Estándar", value: "RFC 3986 (2005), el estándar URL de WHATWG para los formularios" },
                ],
                diagram:
                    "Lo que escriben tres codificaciones URL para cada carácter de la muestra. Las tres cambian las letras coreanas y los espacios, pero solo la codificación para URL completas conserva = & / ?. La codificación de formulario escribe el espacio como + en lugar de %20.",
                how: [
                    {
                        title: "Convertir en bytes",
                        text: "El texto se convierte en bytes con el conjunto de caracteres (UTF-8 por defecto). Para las URL de sitios antiguos que usan EUC-KR, cambia el conjunto de caracteres para obtener el mismo resultado.",
                    },
                    {
                        title: "Elegir qué se queda",
                        text: "Cada codificación tiene un conjunto de caracteres que conserva (tabla de abajo). Todos los demás bytes cambian.",
                    },
                    {
                        title: "Escribir %XX",
                        text: "Cada byte que cambia se convierte en % y dos dígitos hexadecimales en mayúsculas. El espacio es %20, y el propio % es %25.",
                    },
                    {
                        title: "Al leer",
                        text: "Los %XX se vuelven a convertir en bytes, y el conjunto de caracteres los convierte en texto. Un % que no va seguido de dos dígitos hexadecimales se indica como error en ese punto; los navegadores dejan ese % tal cual.",
                    },
                ],
                compare: {
                    columns: ["Se conservan", "Espacio", "& = ? /"],
                    rows: {
                        url: ["A–Z a–z 0–9 - _ . ! ~ * ' ( )", "%20", "Cambian"],
                        "url-reserved": ["Esos, más ; , / ? : @ & = + $ #", "%20", "Se conservan"],
                        "url-all": ["Ninguno", "%20", "Cambian"],
                        form: ["A–Z a–z 0–9 * - . _", "+", "Cambian"],
                        query: [
                            "Igual que en el formulario: un nombre y un valor por línea",
                            "+",
                            "Solo se conserva el = entre nombre y valor",
                        ],
                        rfc8187: ["A–Z a–z 0–9 ! # $ & + - . ^ _ ` | ~", "%20", "Solo se conserva &"],
                        rfc2231: ["Igual que RFC 8187", "%20", "Solo se conserva &"],
                    },
                },
                uses: "Términos de búsqueda y valores de parámetros en URL (codificación URL), URL completas (la forma para URL completas), los cuerpos que envían los formularios HTML (codificación de formulario) y los nombres en coreano u otros caracteres no ASCII de los archivos descargados (filename*=UTF-8''… en los encabezados HTTP, parámetros MIME en el correo electrónico).",
                pitfalls: [
                    "Convertir una URL completa con “Codificación URL” cambia también :// y / y rompe la URL. Al revés, convertir el valor de un parámetro con “URL completa” deja los & = dentro del valor y lo corta: el a=1&b=… de la muestra es uno de esos casos.",
                    "+ significa espacio solo en los formularios. Para enviar un + de verdad a un sitio que lee formularios, escríbelo como %2B.",
                    "Codificar dos veces convierte % en %25 (%20 → %2520). Un %25 en un resultado indica que se volvió a codificar un valor ya codificado.",
                    "Con otro conjunto de caracteres el resultado es distinto. “한글” (“hangul” en coreano) es %ED%95%9C%EA%B8%80 en UTF-8 y %C7%D1%B1%DB en EUC-KR.",
                ],
                notes: {
                    url: "Igual que encodeURIComponent de JavaScript. Para una parte de una URL: un término de búsqueda, el valor de un parámetro, un segmento de una ruta.",
                    "url-reserved":
                        "Igual que encodeURI. Conserva la estructura de la URL (: / ? # & =) y solo cambia caracteres como las letras coreanas y los espacios.",
                    "url-all": "Todos los bytes como %XX, incluidos letras y dígitos.",
                    form: "La forma de los formularios HTML (application/x-www-form-urlencoded). Escribe el espacio como +.",
                    query: "Escribe cada línea, un nombre y un valor unidos por =, en codificación de formulario y une las líneas con &. Al decodificar, separa una cadena de consulta o una URL en nombres y valores, uno por línea.",
                    rfc8187:
                        "La forma que indica el conjunto de caracteres en los parámetros de los encabezados HTTP (filename* en Content-Disposition y otros), UTF-8''…. Se puede añadir una “Etiqueta de idioma”.",
                    rfc2231:
                        "La forma de los parámetros en los encabezados del correo electrónico (MIME). Se escribe con *= después del “Nombre del parámetro”.",
                },
            },
        },
        markup: {
            title: "Entidades HTML · XML",
            text: {
                summary: [
                    "En HTML y XML, < abre una etiqueta y & abre una entidad. Por eso, para mostrar esos caracteres tal cual, hay que escribirlos por nombre o por número, como &lt; o &amp;. Son referencias de caracteres (entidades); trabajan con caracteres, así que el conjunto de caracteres no importa.",
                    "HTML tiene 2231 referencias con nombre como &copy;, mientras que XML solo tiene cinco: &lt; &gt; &amp; &quot; &apos;. Los caracteres sin nombre se escriben por número en los dos: &#50504; (decimal) o &#xC548; (hexadecimal).",
                ],
                facts: [
                    { label: "Hay que cambiarlos", value: "Los cinco caracteres < > & \" '" },
                    {
                        label: "Referencias con nombre",
                        value: "2231 en HTML (incluidos 106 nombres antiguos sin ;), 5 en XML",
                    },
                    { label: "Referencias numéricas", value: "&#…; (decimal) · &#x…; (hexadecimal)" },
                    { label: "Estándar", value: "WHATWG HTML · XML 1.0" },
                ],
                diagram:
                    "La muestra escrita con “Caracteres que escapar” en “También los no ASCII” (por defecto solo cambian los cinco caracteres especiales). Las dos escriben los caracteres especiales con los mismos nombres y las letras coreanas como números hexadecimales. © tiene nombre en HTML (&copy;) y se escribe con él; XML no tiene nombre para él y escribe un número.",
                how: [
                    {
                        title: "Elegir qué cambiar",
                        text: "Por defecto solo cambian los cinco < > & \" '. “También los no ASCII” cambia también los caracteres fuera de ASCII, como las letras coreanas y los símbolos, y “Todos los caracteres” (HTML) cambia incluso las letras latinas.",
                    },
                    {
                        title: "Elegir la forma",
                        text: "HTML escribe un nombre (&amp;) cuando lo hay y, si no, un número hexadecimal. “Forma” permite usar solo decimal o solo hexadecimal. XML escribe números hexadecimales por defecto.",
                    },
                    {
                        title: "Al leer",
                        text: "HTML se lee como un navegador lee el texto del cuerpo: los 2231 nombres, los nombres antiguos a los que les falta el ; y las excepciones de los números (0 es U+FFFD, 0x80–0x9F son los caracteres de Windows-1252). XML solo lee los cinco nombres y los números de los caracteres que XML permite, y el resto lo indica como error.",
                    },
                ],
                compare: {
                    columns: ["Referencias con nombre", "Referencias numéricas", "©"],
                    rows: {
                        html: ["2231 (&copy; &nbsp; …)", "&#169; · &#xA9;", "&copy;"],
                        xml: ["Cinco: &lt; &gt; &amp; &quot; &apos;", "&#169; · &#xA9;", "&#xA9;"],
                    },
                },
                uses: "Mostrar en HTML el texto que escribe la gente (para que no se lea como etiquetas), poner texto en XML y RSS, y escribir símbolos especiales en documentos.",
                pitfalls: [
                    "Convertir caracteres en entidades no basta para que cualquier lugar sea seguro. Los valores de los atributos deben ir entre comillas, y algunos lugares necesitan otras reglas, como el interior de <script> o un javascript: en href.",
                    "Si se cambia dos veces, el & vuelve a cambiar (&amp;lt;) y en la pantalla se ve &lt; tal cual.",
                    "En el texto del cuerpo, HTML también lee los nombres antiguos a los que les falta el ; — &copy=1 se lee como ©=1. Lo seguro es escribir siempre el & del texto como &amp;.",
                    "XML no conoce los nombres de HTML (&nbsp; &copy;). Un texto traído de HTML falla justo ahí al leerse como XML.",
                ],
                notes: {
                    html: "Conoce los 2231 nombres de WHATWG HTML. Elige “Caracteres que escapar” y “Forma” (nombre, decimal, hexadecimal).",
                    xml: "Los cinco nombres de XML 1.0. Elige “Caracteres que escapar” y “Forma” (hexadecimal, decimal).",
                },
            },
        },
        punycode: {
            title: "Punycode · nombres de dominio internacionalizados",
            text: {
                summary: [
                    "Originalmente, los nombres de dominio solo podían usar letras, dígitos y guiones. Los dominios en coreano y en otras escrituras funcionan porque cada parte entre puntos (una etiqueta) se convierte en una cadena ASCII con Punycode y recibe el prefijo xn--: “한국어.kr” es en realidad xn--3e0bk47br7k.kr.",
                    "Punycode (RFC 3492) copia primero tal cual los caracteres ASCII de un texto y, tras un guion, escribe dónde va cada uno de los demás caracteres y cuál es, como dígitos en base 36 (a–z 0–9). Los nombres de dominio internacionalizados (IDNA) son la regla que pone xn-- delante de ese resultado.",
                ],
                facts: [
                    {
                        label: "Caracteres del resultado",
                        value: "a–z 0–9 - (base 36: a–z son 0–25, 0–9 son 26–35)",
                    },
                    { label: "Delimitador", value: "El último - tras los caracteres ASCII" },
                    { label: "Prefijo de dominio", value: "xn--" },
                    { label: "Longitud de una etiqueta", value: "63 bytes como máximo, incluido xn--" },
                    { label: "Estándar", value: "RFC 3492 (2003) · RFC 5890 · 5891 (2010)" },
                ],
                diagram:
                    "Cómo la muestra se convierte en Punycode y en un nombre de dominio. Los caracteres ASCII se quedan tal cual, en orden, seguidos de un guion. Para los demás caracteres, qué punto de código va en qué posición se calcula como diferencias y se escribe como números de longitud variable en base 36. Un nombre de dominio lleva xn-- delante.",
                how: [
                    {
                        title: "Copiar los caracteres ASCII",
                        text: "Se escriben tal cual los caracteres ASCII del texto, en orden, y se añade - detrás si hay alguno.",
                    },
                    {
                        title: "Posiciones y valores del resto",
                        text: "Tomando los caracteres no ASCII uno a uno, del punto de código más pequeño al más grande, se combinan “en qué posición del texto obtenido hasta ahora va” y “cuánto ha aumentado el punto de código” en un solo número (un delta).",
                    },
                    {
                        title: "Base 36 de longitud variable",
                        text: "Ese número se escribe como un número de longitud variable en base 36. Cada dígito tiene un umbral, y un dígito por debajo de él cierra el número, así que los números se suceden sin delimitadores. El umbral se adapta a los números anteriores (bias).",
                    },
                    {
                        title: "Añadir xn-- (IDNA)",
                        text: "Un nombre de dominio se convierte etiqueta por etiqueta. Las etiquetas solo con ASCII se quedan tal cual; las demás se pasan a minúsculas y a NFC, se convierten en Punycode y reciben xn--.",
                    },
                ],
                compare: {
                    columns: ["“한국어.kr”", "“Bücher.de”"],
                    rows: {
                        punycode: [".kr-lt8l948gbwt", "Bcher.de-65a"],
                        idna: ["xn--3e0bk47br7k.kr", "xn--bcher-kva.de"],
                    },
                },
                uses: "Manejar dominios no ASCII, como los coreanos o los japoneses, en el DNS, los certificados y las direcciones de correo electrónico. Un dominio coreano escrito en la barra de direcciones de un navegador se convierte en realidad a la forma xn-- para conectarse.",
                pitfalls: [
                    "Un resultado de Punycode por sí solo no es un dominio. Convertir 한국어.kr entero con “Punycode” trata el punto como parte de un único texto y da un valor erróneo (tabla de arriba): para dominios, usa “Nombre de dominio internacionalizado”.",
                    "Punycode conserva las mayúsculas y minúsculas (Bücher → Bcher-kva). Los dominios no las distinguen, así que IDNA los pasa a minúsculas antes de convertirlos.",
                    "Hay dominios falsos hechos con caracteres que se parecen (una а cirílica en lugar de una a latina). Vistos en la forma xn--, aparecen como dominios distintos.",
                    "El IDNA de esta herramienta solo aplica NFC y minúsculas. No hace el resto del mapeo de UTS #46 (caracteres de ancho completo, filtrado de caracteres no permitidos), así que algunos nombres poco habituales pueden diferir de lo que hacen los navegadores.",
                ],
                notes: {
                    punycode: "RFC 3492. Convierte todo el texto como una sola unidad y no añade xn--.",
                    idna: "Pasa cada etiqueta de un nombre de dominio a NFC y a minúsculas, la convierte en Punycode y añade xn--. Al leer, solo deshace las etiquetas xn--.",
                },
            },
        },
        escapes: {
            title: "Escape de cadenas",
            text: {
                summary: [
                    'Las cadenas en el código van entre comillas. Por eso, las comillas dentro de una cadena, la barra invertida que inicia los escapes y caracteres como los saltos de línea no se pueden escribir tal cual; se escriben como escapes que empiezan por una barra invertida, como \\" \\\\ \\n. Los lenguajes difieren un poco en qué hay que cambiar y en cómo escriben caracteres como las letras coreanas.',
                    "JavaScript y Java escriben los caracteres como unidades UTF-16, \\uXXXX; Python escribe puntos de código como \\uXXXX y \\UXXXXXXXX; C y los bytes de Python escriben bytes UTF-8 como \\xHH. Shell, SQL y CSV encierran entre comillas en lugar de usar barras invertidas.",
                ],
                facts: [
                    {
                        label: "Hay que cambiar",
                        value: "Las comillas del lenguaje, la barra invertida y los caracteres de control, como los saltos de línea",
                    },
                    { label: "JSON", value: '" \\ y U+0000–U+001F siempre (RFC 8259 §7)' },
                    {
                        label: "Letra coreana “안”",
                        value: "\\uC548 (JavaScript · Java) · \\uc548 (Python) · \\xec\\x95\\x88 (C) · \\c548 (CSS)",
                    },
                    {
                        label: "Más allá de U+FFFF “😀”",
                        value: "\\uD83D\\uDE00 (par subrogado) · \\U0001f600 (Python)",
                    },
                ],
                diagram:
                    "Cómo escriben tres lenguajes los caracteres de la muestra que cambian. Las comillas, el tabulador, la barra invertida y el salto de línea reciben los mismos escapes cortos en los tres, pero JSON deja las letras coreanas tal cual, JavaScript escribe unidades UTF-16 y C escribe bytes UTF-8.",
                how: [
                    {
                        title: "Qué hay que cambiar",
                        text: "Se cambian los caracteres que terminan una cadena o inician un escape en ese lenguaje (comillas, barra invertida) y los caracteres de control, como los saltos de línea y los tabuladores.",
                    },
                    {
                        title: "Escapes cortos",
                        text: "Los caracteres de control habituales se escriben de forma corta, como \\n (salto de línea), \\t (tabulador) y \\r.",
                    },
                    {
                        title: "Caracteres fuera de ASCII",
                        text: "JSON los deja tal cual por defecto (“Escapar caracteres no ASCII” lo cambia). JavaScript y Java escriben \\uXXXX; Python, \\uXXXX y \\UXXXXXXXX; CSS, \\ y el hexadecimal seguido de un espacio; y C y los bytes de Python, \\xHH por cada byte UTF-8.",
                    },
                    {
                        title: "Lenguajes que encierran entre comillas",
                        text: "Shell encierra entre comillas simples y escribe una ' interior como '\"'\"'; SQL escribe una ' dentro de '…' como ''; CSV encierra entre \"…\" cuando hace falta y escribe una \" interior como \"\".",
                    },
                ],
                compare: {
                    columns: ["“안”", "Salto de línea", "“'”", "“😀”"],
                    rows: {
                        json: ["안", "\\n", "'", "😀"],
                        javascript: ["\\uC548", "\\n", "\\'", "\\uD83D\\uDE00"],
                        python: ["\\uc548", "\\n", "'", "\\U0001f600"],
                        "python-bytes": ["b'\\xec\\x95\\x88'", "b'\\n'", 'b"\'"', "b'\\xf0\\x9f\\x98\\x80'"],
                        java: ["\\uC548", "\\n", "\\'", "\\uD83D\\uDE00"],
                        properties: ["\\uC548", "Tal cual", "'", "\\uD83D\\uDE00"],
                        c: ["\\xec\\x95\\x88", "\\n", "'", "\\xf0\\x9f\\x98\\x80"],
                        css: ["\\c548 + espacio", "\\a + espacio", "'", "\\1f600 + espacio"],
                        "percent-u": ["%uC548", "%0A", "%27", "%uD83D%uDE00"],
                        regex: ["안", "Tal cual", "'", "😀"],
                        shell: ["'안'", "Tal cual dentro de '…'", "''\"'\"''", "'😀'"],
                        sql: ["'안'", "Tal cual dentro de '…'", "''''", "'😀'"],
                        csv: ["안", 'Entre "…"', "'", "😀"],
                    },
                },
                uses: "Escribir JSON a mano, pegar texto en el código, leer texto como \\uC548 en los registros y poner valores en comandos de shell o en SQL.",
                pitfalls: [
                    "Las reglas cambian de un lenguaje a otro, así que los escapes de otro lenguaje fallan o se leen de otra forma. El \\U0001f600 de Python no existe en JavaScript, y el \\' de JavaScript es un escape no válido en JSON.",
                    "Java convierte los escapes \\u en caracteres antes de leer el código. Por eso el literal de carácter '\\u000a' se convierte en un salto de línea real y no compila (JLS §3.3): escribe el salto de línea como \\n.",
                    'El \\x de C lee todos los dígitos hexadecimales que le siguen. Escribir B justo después de \\xA da el byte único \\xAB, así que divide la cadena, como en "\\xA" "B".',
                    "Dentro de las cadenas JSON, las letras coreanas no necesitan escape. \\uC548 y 안 son el mismo carácter.",
                    "Escapar valores para shell o SQL es el último recurso. Siempre que puedas, usa parámetros enlazados en SQL y un array de argumentos en shell.",
                ],
                notes: {
                    json: 'RFC 8259. “Escapar caracteres no ASCII” escribe también las letras coreanas como \\uXXXX, y “Encerrar entre comillas” añade " en los dos extremos.',
                    javascript:
                        "Cadenas de ECMAScript. “Escapes cortos” escribe \\xHH, y “Escapes con llaves”, la forma \\u{1F600}.",
                    python: "Cadenas de Python (unicode_escape). Más allá de U+FFFF, \\U y ocho dígitos.",
                    "python-bytes": "Escribe los bytes UTF-8 como b'…', igual que repr(bytes).",
                    java: "Cadenas de Java y C#. Solo el \\uXXXX de cuatro dígitos, así que más allá de U+FFFF escribe dos subrogados.",
                    properties:
                        "Archivos .properties de Java (native2ascii). Solo cambia a \\uXXXX los caracteres fuera de ASCII y deja el resto tal cual.",
                    c: "Cadenas de C y C++. Escribe los bytes UTF-8 como \\xHH (o en octal \\ooo con “Forma”).",
                    css: "El \\ y hexadecimal de CSS (de uno a seis dígitos). Añade un espacio para que no se junte con el carácter siguiente.",
                    "percent-u":
                        "Igual que el escape() del JavaScript antiguo. Una función antigua que solo sigue en un anexo del estándar (Annex B).",
                    regex: "Pone \\ delante de los caracteres que significan algo en las expresiones regulares, para que solo coincidan consigo mismos.",
                    shell: "Encierra entre comillas simples de shell POSIX. Una ' interior se escribe como '\"'\"'.",
                    sql: "El '…' de SQL. Una ' interior se escribe como ''. Desactiva “Encerrar entre comillas” para escribir solo el interior.",
                    csv: 'RFC 4180. Si hay una coma, unas comillas o un salto de línea, encierra entre "…" y escribe " como "".',
                },
            },
        },
        mail: {
            title: "Codificaciones de correo electrónico",
            text: {
                summary: [
                    "El correo electrónico se creó para transportar solo texto ASCII de 7 bits. Por eso, para enviar un cuerpo o un asunto en coreano u otro texto no ASCII, hay que envolverlo en ASCII, y MIME definió cómo: el cuerpo, en Base64 o Quoted-Printable, y los encabezados como el asunto, como palabras codificadas de la forma =?UTF-8?B?…?=.",
                    "Quoted-Printable va bien con texto que está casi todo en inglés. Deja tal cual los caracteres ASCII y solo escribe los demás bytes como =XX, así que la gente aún puede leerlo. UTF-7 es una forma antigua de escribir caracteres Unicode en ASCII, e IMAP escribe los nombres de los buzones con una variante suya.",
                ],
                facts: [
                    {
                        label: "Quoted-Printable",
                        value: "=XX: tres caracteres por byte, líneas de 76 caracteres como máximo, un = al final de una línea la continúa",
                    },
                    { label: "Palabra codificada", value: "=?…?B?…?= o =?…?Q?…?=: 75 caracteres como máximo cada una" },
                    { label: "UTF-7", value: "Empieza por +, escribe UTF-16 en Base64 y termina con -" },
                    {
                        label: "UTF-7 de IMAP",
                        value: "Empieza por &, usa , en lugar de la / de Base64; el propio & es &-",
                    },
                    { label: "Estándar", value: "RFC 2045 · 2047 (1996) · RFC 2152 (1997) · RFC 3501 (2003)" },
                ],
                diagram:
                    "Cómo escriben Quoted-Printable y UTF-7, uno a uno, los caracteres de la muestra que cambian. QP escribe =XX por cada byte UTF-8 y cambia el propio = por =3D. UTF-7 convierte los caracteres en UTF-16, los escribe en Base64 y los encierra entre + y -. Al convertir un texto entero, los caracteres consecutivos se encierran juntos, así que los resultados de los ejemplos de abajo son más cortos.",
                how: [
                    {
                        title: "Quoted-Printable",
                        text: "Los caracteres ASCII de ! a ~ se quedan tal cual, salvo =; los demás bytes se convierten en = y dos dígitos hexadecimales en mayúsculas. Un espacio o un tabulador al final de una línea se convierte en =20 o =09.",
                    },
                    {
                        title: "Partir las líneas",
                        text: "Una línea de más de 76 caracteres termina con = y continúa en la línea siguiente (salto de línea suave). Al leer se quitan el = y ese salto de línea. Los saltos de línea propios del texto siguen siendo saltos de línea; activa “Binario” para escribirlos también como bytes, como =0D=0A.",
                    },
                    {
                        title: "Palabras codificadas (asuntos de correo)",
                        text: "El texto se escribe como =?UTF-8?B?Base64?= o =?UTF-8?Q?…?=. Una palabra de más de 75 caracteres se divide en varias palabras sin partir caracteres. Q es como QP, pero escribe el espacio como _.",
                    },
                    {
                        title: "UTF-7",
                        text: 'Las letras, los dígitos y algunos símbolos se quedan tal cual; los demás caracteres se convierten en UTF-16, se escriben en Base64 y se encierran entre + y -. El propio + es +-. Desactiva “Dejar sin cambios los caracteres opcionales” para encerrar también caracteres opcionales como ! " #.',
                    },
                    {
                        title: "UTF-7 de IMAP",
                        text: "Encierra con & en lugar de + y usa , en lugar de la / de Base64. El propio & es &-.",
                    },
                ],
                compare: {
                    columns: ["“안녕하세요”", "Uso"],
                    rows: {
                        "quoted-printable": ["=EC=95=88=EB=85=95=ED=95=98=EC=84=B8=EC=9A=94", "Cuerpo de los correos"],
                        "mime-header": [
                            "=?UTF-8?B?7JWI64WV7ZWY7IS47JqU?=",
                            "Encabezados de correo: asunto, nombre del remitente",
                        ],
                        utf7: ["+xUixVdVYwTjGlA-", "Correo antiguo"],
                        "imap-utf7": ["&xUixVdVYwTjGlA-", "Nombres de buzones IMAP"],
                    },
                },
                uses: "Cuerpo de los correos (Quoted-Printable, Base64), asuntos y nombres de remitentes (palabras codificadas), nombres de adjuntos (“Parámetro MIME”, en la familia de la codificación URL) y nombres de buzones en coreano u otro texto no ASCII en servidores IMAP (UTF-7 modificado de IMAP).",
                pitfalls: [
                    "En Quoted-Printable, = siempre inicia un escape. Un = del texto debe escribirse como =3D, y un = al final de una línea indica que la línea continúa: no es un carácter.",
                    "Un texto casi todo en coreano crece a tres caracteres por byte en Quoted-Printable, más que en Base64 (“안녕하세요” en la tabla de abajo).",
                    "Las palabras codificadas solo se usan en los encabezados. =?UTF-8?B?…?= en un cuerpo no son más que caracteres.",
                    "UTF-7 escribe el mismo texto de forma distinta según los caracteres opcionales se queden tal cual o no. Para comparar, pon “Dejar sin cambios los caracteres opcionales” igual en los dos lados.",
                    "UTF-7 de IMAP y UTF-7 tienen nombres parecidos, pero no pueden leerse entre sí (& y +, , y /).",
                ],
                notes: {
                    "quoted-printable":
                        "RFC 2045 §6.7. Activa “Binario” para escribir también los saltos de línea como bytes, como =0D=0A.",
                    "mime-header":
                        "RFC 2047. “Codificación” elige B (Base64) o Q (una forma parecida a Quoted-Printable).",
                    utf7: "RFC 2152. Desactiva “Dejar sin cambios los caracteres opcionales” para encerrar también en Base64 los caracteres opcionales.",
                    "imap-utf7": "La forma de los nombres de buzón de RFC 3501 §5.1.3.",
                },
            },
        },
        compression: {
            title: "Compresión",
            text: {
                summary: [
                    "La compresión busca repeticiones en los bytes y los reduce a menos bytes. El resultado son bytes, no texto, así que esta herramienta lo muestra en hexadecimal, y para enviarlo como texto hace falta una codificación más, como Base64: en la pestaña “Codificar”, un resultado comprimido puede guardarse como paso y seguir codificándose.",
                    "gzip, zlib (deflate) y deflate sin procesar son todos los mismos datos comprimidos, DEFLATE (RFC 1951), y solo se diferencian en el encabezado y la cola que los rodean. Brotli (RFC 7932) es un formato aparte que lleva incorporado un diccionario fijo.",
                ],
                facts: [
                    {
                        label: "gzip",
                        value: "Encabezado de 10 bytes + DEFLATE + CRC-32 y tamaño original, 8 bytes (RFC 1952)",
                    },
                    {
                        label: "zlib (deflate)",
                        value: "Encabezado de 2 bytes + DEFLATE + Adler-32, 4 bytes (RFC 1950)",
                    },
                    { label: "deflate sin procesar", value: "Solo los datos DEFLATE (RFC 1951)" },
                    { label: "Brotli", value: "RFC 7932 (2016) — Content-Encoding: br en HTTP, fuentes WOFF 2.0" },
                    { label: "Navegador", value: "Brotli solo donde el navegador lo admite" },
                ],
                diagram:
                    "El tamaño de la muestra comprimida una vez y repetida 50 veces. Un texto corto incluso crece por el encabezado y la cola (gzip siempre añade 18 bytes), mientras que un texto muy repetitivo se reduce mucho. Los formatos que este navegador no admite quedan vacíos.",
                how: [
                    {
                        title: "Buscar repeticiones",
                        text: "Cuando vuelve a aparecer una secuencia de bytes ya vista, se escribe como “copia tantos bytes desde tantos bytes atrás”.",
                    },
                    {
                        title: "Códigos cortos para lo frecuente",
                        text: "Los bytes y las instrucciones de copia frecuentes reciben secuencias de bits cortas, y los poco frecuentes, secuencias largas (codificación Huffman).",
                    },
                    {
                        title: "Encabezado y cola",
                        text: "gzip pone delante 10 bytes que empiezan por 1f 8b, y detrás CRC-32 y el tamaño original, 8 bytes. zlib añade 2 bytes delante y Adler-32, 4 bytes, detrás; deflate sin procesar no añade nada. Los tamaños de la muestra, 34, 22 y 16 bytes, son exactamente esta diferencia.",
                    },
                    {
                        title: "Deshacer la compresión",
                        text: "Si los bytes comprimidos están dañados o incompletos, o les siguen otros bytes, se indica un error.",
                    },
                ],
                compare: {
                    columns: ["Delante", "Detrás", "Uso"],
                    rows: {
                        gzip: ["10 bytes (1f 8b …)", "CRC-32 y tamaño original, 8 bytes", "Archivos .gz, gzip en HTTP"],
                        deflate: ["2 bytes", "Adler-32, 4 bytes", "deflate en HTTP, deflate en CompressionStream"],
                        "deflate-raw": ["Nada", "Nada", "Dentro de archivos ZIP, solicitudes SAML"],
                        brotli: ["Nada", "Nada", "br en HTTP, fuentes WOFF 2.0"],
                    },
                },
                uses: "Documentos que envían los servidores web (Content-Encoding en HTTP), archivos .gz y .zip, y valores como los de SAML que se comprimen y luego pasan por Base64 y la codificación URL para viajar en una URL.",
                pitfalls: [
                    "Los datos cortos crecen al comprimirse, como en la primera línea del dibujo de arriba.",
                    "El nombre “deflate” significa dos cosas. El deflate de HTTP y de CompressionStream es la forma con encabezado zlib, y deflate sin procesar no tiene encabezado. No pueden leerse entre sí.",
                    "Los bytes comprimidos no son texto. Si se copian como texto, los bytes se dañan, así que se pasan por una codificación como Base64.",
                    "Brotli depende del navegador. Donde este navegador no lo admite, la herramienta muestra “Este navegador no lo admite”.",
                ],
                notes: {
                    gzip: "RFC 1952. El resultado empieza por 1f 8b.",
                    deflate: "La forma zlib de RFC 1950: la misma que deflate en CompressionStream.",
                    "deflate-raw": "Solo los datos DEFLATE de RFC 1951, sin encabezado ni cola.",
                    brotli: "RFC 7932. Solo funciona donde el navegador lo admite.",
                },
            },
        },
    },
};
