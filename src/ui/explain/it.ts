import type { Explanation } from "./table";

export const it: Explanation = {
    labels: {
        list: "Pagine della guida",
        facts: "In breve",
        diagram: "In immagini",
        how: "Come funziona",
        compare: "A confronto",
        encoding: "Codifica",
        uses: "Dove si usa",
        pitfalls: "Errori comuni",
        members: "Codifiche di questa famiglia",
        examples:
            "L'esempio sotto ogni codifica è il campione qui sopra, codificato con le opzioni predefinite. Le codifiche che lavorano sui byte trasformano prima il testo in byte UTF-8. Lo schema e gli esempi sono calcolati direttamente in questa pagina.",
        bytes: "{size} byte — mostrati in esadecimale",
        useIt: "Mostra nella scheda Codifica",
        kinds: {
            bytes: "Lavora sui byte",
            text: "Lavora sui caratteri",
            compression: "Compressione",
        },
        drawing: {
            sample: "Campione",
            bytes: "Byte",
            bits: "Bit",
            groups: "Gruppi di {width} bit",
            value: "Valore",
            letter: "Carattere",
            block: "Blocco {index} di {total}",
            skipped: "Blocchi intermedi omessi, elaborati allo stesso modo: {count}",
            filled: "Bit riempiti con 0",
            padding: "Carattere di padding",
            parts: {
                hrp: "Parte leggibile dall'uomo",
                separator: "Separatore",
                data: "Dati",
                checksum: "Checksum",
                header: "Riga begin",
                length: "Carattere di lunghezza",
                end: "Righe finali",
            },
            whole: "Tutti i byte ({count})",
            first: "Primi 4 byte",
            number: "Come un unico numero (decimale)",
            digits: "Cifre in base {base} e i loro caratteri",
            char: "Carattere",
            codepoint: "Code point",
            utf8: "Byte UTF-8",
            unchanged: "Caratteri che nessuna codifica cambia",
            failed: "Non rappresentabile",
            basic: "Caratteri ASCII",
            others: "Altri caratteri",
            delimiter: "Delimitatore",
            tail: "Posizioni e valori degli altri caratteri",
            prefix: "Prefisso IDNA",
            input: "Prima della compressione",
            once: "Campione una volta — {size} byte",
            repeated: "Campione ripetuto {count} volte — {size} byte",
            size: "{size} byte",
            unsupported: "Questo browser non lo supporta",
        },
    },
    overview: {
        title: "Che cos'è la codifica",
        intro: [
            "La codifica scrive i dati in un'altra forma secondo regole fisse. Le regole sono pubbliche, quindi chiunque può tornare indietro (decodificare). Non nasconde e non protegge nulla: una password o un token trasformati in Base64 non sono protetti.",
            "La codifica serve perché ogni luogo in cui passano i dati ammette solo certi caratteri. Un URL non può contenere spazi o lettere coreane così come sono, l'HTML legge < come l'inizio di un tag e la vecchia email trasporta solo caratteri a 7 bit. La codifica avvolge i dati perché possano passare da questi luoghi, e chi li riceve li decodifica per riavere i dati originali.",
        ],
        kindsTitle: "Tre tipi",
        kinds: {
            bytes: "Base64, esadecimale, codifica URL e Quoted-Printable lavorano sui byte. Il testo inserito viene prima trasformato in byte secondo un set di caratteri, e sono quei byte a essere codificati. Perciò un set di caratteri diverso dà un risultato diverso: la lettera coreana «안» occupa tre byte in UTF-8, EC 95 88, e due in EUC-KR, BE C8. Anche la decodifica restituisce byte, che possono non essere testo (un'immagine, dati compressi).",
            text: "Le entità HTML, gli escape nelle stringhe dei linguaggi di programmazione, Punycode e i code point lavorano sui caratteri. Scrivono i caratteri in un'altra forma senza passare dai byte, quindi il set di caratteri non conta: «안» (U+C548) si può scrivere &#xC548; o &#50504; in HTML e \\uC548 in una stringa JSON.",
            compression:
                "gzip, deflate e Brotli riducono i byte a meno byte. Il risultato sono byte, non testo: per trasportarlo dove passa solo testo serve un'altra codifica, come Base64.",
        },
        adviceTitle: "Quale usare",
        advice: {
            url: {
                title: "Inserire testo in una parte di un URL",
                text: "Il testo che va dentro un URL, come un termine di ricerca o il valore di un parametro, richiede la codifica URL. Spazi, lettere coreane e caratteri che hanno un significato negli URL, come & = ? /, diventano %XX.",
            },
            binary: {
                title: "Trasportare dati binari dove passa solo testo",
                text: "Per inserire dati binari come un'immagine o una chiave in JSON, XML, email o un file di configurazione, la scelta abituale è Base64. La dimensione cresce a circa 4/3.",
            },
            address: {
                title: "Inserire dati binari in un URL o in un nome di file",
                text: "Base64URL, che usa - e _ al posto di + e /, entra così com'è negli URL e nei nomi di file. JWT usa questa forma.",
            },
            html: {
                title: "Mostrare il testo così com'è in HTML",
                text: 'Caratteri come < > & " trasformati in entità HTML si mostrano come sono invece di essere letti come tag.',
            },
            code: {
                title: "Inserire testo in una stringa nel codice o in JSON",
                text: "Virgolette, backslash e a capo si scrivono con gli escape del linguaggio. Le regole cambiano un po' da un linguaggio all'altro, quindi scegli quello in cui scrivi.",
            },
            people: {
                title: "Leggere e confrontare byte",
                text: "L'esadecimale scrive ogni byte con due caratteri, facili da leggere e confrontare. Un dump esadecimale mostra accanto anche gli offset e i caratteri.",
            },
            size: {
                title: "Ridurre i dati",
                text: "La compressione rende al meglio su dati lunghi e molto ripetitivi. Un testo breve può persino crescere a causa dell'intestazione. Il risultato sono byte, quindi per inviarlo come testo passa da Base64.",
            },
        },
        notTitle: "Cosa non è codifica",
        not: [
            "Un hash (come SHA-256) crea un'impronta dei dati. Dall'impronta non si torna ai dati, quindi non esiste decodifica.",
            "La cifratura trasforma i dati in modo che solo chi ha la chiave possa tornare indietro. La codifica, invece, chiunque può invertirla, senza chiave.",
        ],
    },
    families: {
        base64: {
            title: "Base64",
            text: {
                summary: [
                    "Base64 scrive i byte con 64 caratteri: A–Z, a–z, 0–9, + e /. Permette a qualsiasi byte di viaggiare dove passa solo testo (email, JSON, URL) ed è la codifica di byte più diffusa. Il suo standard è la RFC 4648.",
                    "64 è 2⁶, quindi ogni carattere porta esattamente 6 bit. Tre byte (24 bit) diventano quattro caratteri, e la dimensione cresce a circa 4/3.",
                ],
                facts: [
                    { label: "Caratteri", value: "64 caratteri A–Z · a–z · 0–9 · + · /, padding =" },
                    { label: "Blocchi", value: "3 byte (24 bit) → 4 caratteri" },
                    { label: "Dimensione", value: "n byte → 4 × ⌈n ÷ 3⌉ caratteri, circa 1,33×" },
                    { label: "Standard", value: "RFC 4648 (2006)" },
                ],
                diagram:
                    "Il primo e l'ultimo dei blocchi di 3 byte ricavati dai byte UTF-8 del campione. I 24 bit sono divisi in quattro gruppi da 6, e ogni valore (0–63) sceglie un carattere. Quando l'ultimo blocco ha meno di 3 byte, si aggiungono bit 0 (tratteggiati) per formare i caratteri, e = completa fino a quattro.",
                how: [
                    {
                        title: "Prendere 3 byte alla volta",
                        text: "Raggruppa i byte a tre a tre (24 bit) dall'inizio.",
                    },
                    {
                        title: "Dividere in gruppi da 6 bit",
                        text: "Dividi i 24 bit in quattro gruppi da 6. Sei bit sono un numero da 0 a 63.",
                    },
                    {
                        title: "Trasformare in caratteri",
                        text: "0–25 diventano A–Z, 26–51 a–z, 52–61 0–9, 62 + e 63 /. Esempio: foo è 66 6F 6F → 011001 100110 111101 101111 → 25 · 38 · 61 · 47 → Zm9v.",
                    },
                    {
                        title: "Completare la fine",
                        text: "Se l'ultimo blocco è di 1 byte, == segue due caratteri; se è di 2 byte, = segue tre caratteri, per arrivare a quattro. f è Zg==, fo è Zm8=.",
                    },
                    {
                        title: "Andare a capo",
                        text: "L'email (MIME) limita le righe a 76 caratteri (RFC 2045), e i file di certificati e chiavi (PEM) vanno a capo ogni 64 caratteri (RFC 7468). L'opzione «Lunghezza della riga» sceglie questo valore. La decodifica ignora a capo e spazi.",
                    },
                ],
                compare: {
                    columns: ["Caratteri 62 · 63", "Padding =", "Prefisso"],
                    rows: {
                        base64: ["+ /", "Aggiunto", "Nessuno"],
                        base64url: ["- _", "Omesso per impostazione predefinita", "Nessuno"],
                        "data-uri": ["+ /", "Aggiunto", "data:…;base64,"],
                        "basic-auth": ["+ /", "Aggiunto", "Basic"],
                    },
                },
                uses: "Allegati email (MIME), certificati e chiavi (PEM), immagini inserite direttamente in HTML o CSS (URI data:), autenticazione HTTP Basic, JWT (Base64URL) e dati binari in JSON o nei file di configurazione.",
                pitfalls: [
                    "Base64 non è cifratura. Nome utente e password dell'autenticazione Basic sono solo scritti in Base64, quindi chiunque può leggerli: inviali solo tramite HTTPS.",
                    "Base64 e Base64URL differiscono solo nei caratteri 62 e 63 (+ / e - _). Una forma passata al decodificatore dell'altra fallisce su quel carattere.",
                    "L'= finale è padding che fa tornare la lunghezza. Base64URL spesso lo omette (anche JWT). Questo strumento lo legge con o senza =.",
                    "Il Base64 di un testo dipende dal set di caratteri. «안녕» («ciao» in coreano) è 7JWI64WV in UTF-8 e vsiz5w== in EUC-KR. Se il testo decodificato sembra illeggibile, prova un altro set di caratteri.",
                    "La funzione btoa() del browser genera un errore sui caratteri fuori da Latin-1 (come le lettere coreane). Prima bisogna trasformare il testo in byte UTF-8.",
                ],
                notes: {
                    base64: "L'alfabeto standard della RFC 4648 §4. Aggiunge il padding = e permette di scegliere una lunghezza di riga (76 caratteri per MIME, 64 per PEM).",
                    base64url:
                        "RFC 4648 §5. Usa - _ al posto di + / per entrare così com'è negli URL e nei nomi di file. Il padding è omesso per impostazione predefinita.",
                    "data-uri":
                        "RFC 2397. Inserisce un intero file in un solo URL, nella forma data:…;base64,…. Va direttamente nel <img src> dell'HTML o nel CSS.",
                    "basic-auth":
                        "RFC 7617. L'intestazione di autenticazione HTTP che scrive user:password in Base64. Trasforma in Base64 il testo inserito così com'è e mette Basic davanti.",
                },
            },
        },
        base32: {
            title: "Base32",
            text: {
                summary: [
                    "Base32 scrive i byte con 32 caratteri. Quelli standard sono solo le lettere maiuscole A–Z e le cifre 2–7, quindi resiste nei luoghi che ignorano maiuscole e minuscole ed è più facile di Base64 da dettare o trascrivere. In cambio ogni carattere porta solo 5 bit, e il risultato è circa 1,6 volte più lungo dell'originale.",
                    "La RFC 4648 definisce l'alfabeto standard (§6) e Base32hex (§7), che inizia con 0–9 in modo che, ordinando i risultati, si mantenga l'ordine dei byte originali. Crockford Base32 e z-base-32, che escludono i caratteri facili da confondere, sono varianti create a parte per le persone.",
                ],
                facts: [
                    { label: "Caratteri", value: "32 caratteri A–Z · 2–7, padding =" },
                    { label: "Blocchi", value: "5 byte (40 bit) → 8 caratteri" },
                    { label: "Dimensione", value: "n byte → 8 × ⌈n ÷ 5⌉ caratteri, circa 1,6×" },
                    { label: "Maiuscole/minuscole", value: "Ignorate in lettura" },
                    { label: "Standard", value: "RFC 4648 §6 · §7 (2006)" },
                ],
                diagram:
                    "Il primo e l'ultimo dei blocchi di 5 byte ricavati dai byte del campione. I 40 bit sono divisi in otto gruppi da 5, e ogni valore (0–31) sceglie un carattere. Quando l'ultimo blocco è incompleto, si aggiungono bit 0 per formare i caratteri, e = completa fino a otto.",
                how: [
                    {
                        title: "Prendere 5 byte alla volta",
                        text: "40 è il numero più piccolo divisibile sia per 8 sia per 5, quindi 5 byte danno esattamente otto caratteri.",
                    },
                    {
                        title: "Dividere in gruppi da 5 bit",
                        text: "Dividi i 40 bit in otto gruppi da 5. Cinque bit sono un numero da 0 a 31.",
                    },
                    {
                        title: "Trasformare in caratteri",
                        text: "Lo standard scrive 0–25 come A–Z e 26–31 come 2–7. Base32hex scrive 0–9 come 0–9 e 10–31 come A–V.",
                    },
                    {
                        title: "Completare la fine",
                        text: "Se l'ultimo blocco è di 1, 2, 3 o 4 byte, 6, 4, 3 o 1 = seguono 2, 4, 5 o 7 caratteri, per arrivare a otto. f è MY======.",
                    },
                    {
                        title: "In lettura",
                        text: "Maiuscole e minuscole sono equivalenti, e spazi e a capo vengono ignorati. Si legge anche senza =.",
                    },
                ],
                compare: {
                    columns: ["Caratteri", "Padding", "Differenza"],
                    rows: {
                        base32: ["A–Z 2–7", "=", "Standard"],
                        base32hex: ["0–9 A–V", "=", "I risultati ordinati mantengono l'ordine dei byte originali"],
                        "base32-crockford": [
                            "0–9 e A–Z senza I L O U",
                            "Nessuno",
                            "Legge O come 0 e I, L come 1, e ignora -",
                        ],
                        zbase32: [
                            "Minuscole e cifre senza 0 l v 2",
                            "Nessuno",
                            "Riordinato perché i caratteri facili da leggere stiano dove compaiono più spesso",
                        ],
                    },
                },
                uses: "Chiavi segrete inserite nelle app di autenticazione a due fattori (OTP): il segreto in un URI otpauth:// è in Base32. Record NSEC3 di DNSSEC (Base32hex), nomi di file in cui maiuscole e minuscole non contano, codici che le persone dettano o trascrivono.",
                pitfalls: [
                    "Base32 e Base32hex hanno alfabeti diversi e non si leggono a vicenda. Gli stessi byte diventano 5SKY… e TIAO… (vedi gli esempi qui sotto).",
                    "Le chiavi segrete OTP si scrivono senza = (il formato Key URI di Google Authenticator dice di ometterlo). Molte app le mostrano a gruppi di quattro: questo strumento ignora gli spazi e le legge senza =.",
                    "Questo strumento non aggiunge né legge i caratteri di controllo di Crockford Base32 (* ~ $ = U).",
                    "z-base-32 usa solo lettere minuscole. Scritto in maiuscolo, non si può leggere.",
                ],
                notes: {
                    base32: "L'alfabeto standard della RFC 4648 §6. Aggiunge il padding =, che «Padding (=)» può omettere.",
                    base32hex:
                        "RFC 4648 §7. Usa 0–9 e A–V, quindi i risultati ordinati mantengono l'ordine dei byte originali.",
                    "base32-crockford":
                        "L'alfabeto di Douglas Crockford. Esclude I L O U; legge O come 0 e I, L come 1, e ignora i trattini (-). Senza padding.",
                    zbase32:
                        "Un alfabeto che Zooko O'Whielacronx ha reso facile da leggere per le persone (2002). Esclude 0 l v 2 e si scrive in minuscolo. Senza padding.",
                },
            },
        },
        radix: {
            title: "Base58 · Base62 · Base36",
            text: {
                summary: [
                    "Questa famiglia legge tutti i byte come un unico grande numero e lo scrive in base 58, 62 o 36. A differenza di Base64 e Base32, che tagliano 3 o 5 byte alla volta, non ha blocchi e quindi nemmeno padding, e il risultato contiene solo cifre e lettere: un doppio clic lo seleziona tutto, ed entra così com'è negli URL e nei nomi di file.",
                    "Base58 è ciò che Bitcoin usa per scrivere gli indirizzi; esclude + / e i caratteri facili da confondere: 0 (zero), O (o maiuscola), I (i maiuscola), l (L minuscola). Base58Check aggiunge in fondo un valore di controllo di 4 byte per intercettare gli errori di copia. Base62 e Base36 non hanno uno standard, quindi l'ordine dei loro caratteri può variare da un programma all'altro.",
                ],
                facts: [
                    { label: "Unità", value: "L'intero input è un unico numero" },
                    { label: "Dimensione", value: "Base58 circa 1,37× · Base62 circa 1,34× · Base36 circa 1,55×" },
                    {
                        label: "Byte zero iniziali",
                        value: "Un primo carattere ciascuno (1 in Base58, 0 in Base62 e Base36)",
                    },
                    {
                        label: "Valore di controllo",
                        value: "Solo Base58Check: i primi 4 byte di SHA-256 applicato due volte",
                    },
                    {
                        label: "Standard",
                        value: "L'implementazione di Bitcoin per Base58, nessuno per Base62 e Base36",
                    },
                ],
                diagram:
                    "Il Base58 del campione: tutti i suoi byte letti come un unico numero, diviso per 58 più e più volte, con i resti scritti come cifre in base 58. Il valore di ogni cifra (0–57) è una posizione nell'alfabeto 123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz, e il carattere in quella posizione è il risultato: il valore 0 è 1, il valore 57 è z.",
                how: [
                    {
                        title: "Leggere come un unico numero",
                        text: "Tratta i byte come cifre in base 256 e uniscili in un unico numero. n byte formano un numero di 8n bit.",
                    },
                    {
                        title: "Cambiare base",
                        text: "Dividendo quel numero per 58 (o 62, 36) più e più volte e raccogliendo i resti si ottengono le sue cifre in quella base. Poiché l'intero input viene diviso ogni volta, il tempo cresce con il quadrato della lunghezza: questo strumento accetta fino a 8192 byte.",
                    },
                    {
                        title: "Trasformare in caratteri",
                        text: "Ogni cifra si scrive con il carattere in quella posizione dell'alfabeto. L'alfabeto Base58 di Bitcoin è 1–9, poi le maiuscole senza I e O, poi le minuscole senza l.",
                    },
                    {
                        title: "Mantenere i byte zero iniziali",
                        text: "Trasformati in numero, i byte zero iniziali spariscono (così come 007 e 7 sono lo stesso numero). Per questo ogni byte zero iniziale riceve un proprio primo carattere dell'alfabeto: 00 00 61 62 63 è 11ZiCa in Base58.",
                    },
                    {
                        title: "Aggiungere il valore di controllo (Base58Check)",
                        text: "Accoda ai byte i primi 4 byte di SHA-256 applicato due volte, poi scrivi tutto in Base58. In lettura il valore viene ricalcolato e, se non corrisponde, viene segnalato un errore di checksum.",
                    },
                ],
                compare: {
                    columns: ["Base", "Alfabeto", "Standard"],
                    rows: {
                        base58: [
                            "58",
                            "1–9 A–Z a–z senza 0 O I l (anche gli ordini Flickr e Ripple, in «Alfabeto»)",
                            "Bitcoin",
                        ],
                        base58check: ["58", "Come Base58, con un valore di controllo di 4 byte in fondo", "Bitcoin"],
                        base36: ["36", "0–9 a–z (scritto anche in maiuscolo)", "Nessuno"],
                        base62: ["62", "0–9 A–Z a–z", "Nessuno"],
                        "base-custom": [
                            "Il numero di caratteri indicati",
                            "Il tuo: A–Z per impostazione predefinita",
                            "Nessuno",
                        ],
                    },
                },
                uses: "I vecchi indirizzi Bitcoin sono in Base58 con un valore di controllo di SHA-256 applicato due volte (come li descrive BIP 173). Base62 e Base36 servono per ID brevi, chiavi e link brevi che devono contenere solo lettere e cifre.",
                pitfalls: [
                    "Lo stesso nome con un alfabeto diverso dà un risultato diverso. Base58 ha gli alfabeti Bitcoin, Flickr e Ripple, e Base62 e Base36 non hanno uno standard, quindi il loro ordine può differire da quello di altri programmi.",
                    "Scrivere a parte i byte zero iniziali è la regola di Bitcoin e della libreria base-x. Un programma che si limita a cambiare la base di un grande numero perde i byte zero iniziali.",
                    "La lunghezza del risultato non dipende solo dalla lunghezza dell'input. A parità di byte, un numero più piccolo può dare un carattere in meno.",
                    "Maiuscole e minuscole sono distinte, il che rende difficile trascrivere o dettare. È uno dei motivi per cui Bitcoin è passato a Bech32 (BIP 173) per i nuovi indirizzi.",
                    "Non è adatto a dati lunghi. Poiché l'intero input viene diviso ogni volta, rallenta con il quadrato della lunghezza.",
                ],
                notes: {
                    base58: "L'alfabeto di Bitcoin. «Alfabeto» permette di scegliere l'alfabeto Flickr o Ripple.",
                    base58check:
                        "Accoda ai byte i primi 4 byte di SHA-256 applicato due volte e li scrive in Base58. Non aggiunge alcun byte di versione: il valore di controllo va sui byte esattamente come sono.",
                    base36: "0–9 e a–z. «Maiuscole/minuscole» lo scrive in maiuscolo; la lettura ignora maiuscole e minuscole.",
                    base62: "Nell'ordine 0–9, A–Z, a–z. Maiuscole e minuscole contano.",
                    "base-custom":
                        "L'alfabeto lo scrivi tu. Il suo numero di caratteri è la base: l'A–Z predefinito è base 26.",
                },
            },
        },
        base85: {
            title: "Base85 · basE91 · Base45",
            text: {
                summary: [
                    "Questa famiglia raggruppa i byte in blocchi di dimensione fissa, legge ogni blocco come un numero e lo scrive con poche cifre in base 85, 91 o 45. Quattro byte (2³² valori) stanno in cinque cifre in base 85 (85⁵ valori, più di 2³²), quindi Base85 scrive 4 byte con cinque caratteri: 1,25×, meno dell'1,33× di Base64.",
                    "Ascii85 nasce dal programma btoa ed è usato in PostScript e PDF; Z85 è la forma di ZeroMQ, con caratteri cambiati per stare nelle stringhe del codice; l'alfabeto della RFC 1924 è il Base85 usato da git e Python. basE91 scrive 13 o 14 bit alla volta come due cifre in base 91 per occupare meno spazio, e Base45 scrive 2 byte con tre dei 45 caratteri della modalità alfanumerica dei codici QR.",
                ],
                facts: [
                    {
                        label: "Blocchi",
                        value: "Ascii85 · Z85 · RFC 1924: 4 byte → 5 caratteri / Base45: 2 byte → 3 caratteri / basE91: 13 o 14 bit → 2 caratteri",
                    },
                    { label: "Dimensione", value: "Base85 1,25× · basE91 1,14–1,23× · Base45 1,5×" },
                    {
                        label: "Caratteri Ascii85",
                        value: "Da ! (33) a u (117), quattro byte zero come z, <~ ~> intorno",
                    },
                    {
                        label: "Standard",
                        value: "RFC 9285 per Base45, ZeroMQ RFC 32 per Z85, implementazioni per gli altri",
                    },
                ],
                diagram:
                    "L'Ascii85 dei primi 4 byte del campione, letti come un numero a 32 bit e scritti come cinque cifre in base 85. Ascii85 scrive il valore d di una cifra come il carattere con codice 33 + d: il valore 76 è m, codice 109. Gli altri byte seguono 4 alla volta allo stesso modo, e il tutto è racchiuso tra <~ e ~>.",
                how: [
                    {
                        title: "Prendere 4 byte alla volta",
                        text: "Raggruppa i byte a quattro a quattro e leggi ogni gruppo come un numero da 0 a 4294967295.",
                    },
                    {
                        title: "Cinque cifre in base 85",
                        text: "Dividi quel numero per 85 quattro volte per ottenere cinque cifre. 85⁵ è maggiore di 2³², quindi cinque cifre bastano per scrivere 4 byte qualsiasi.",
                    },
                    {
                        title: "Trasformare in caratteri",
                        text: "Ascii85 scrive il valore d come il carattere con codice 33 + d (da ! a u); Z85 e la RFC 1924 usano alfabeti propri. Ascii85 abbrevia 4 byte di zeri nel solo carattere z.",
                    },
                    {
                        title: "L'ultimo blocco",
                        text: "Se ha meno di 4 byte, viene riempito con 0 per il calcolo, e per k byte si scrivono solo k + 1 caratteri. Z85 non lo fa e accetta solo multipli di 4 byte.",
                    },
                    {
                        title: "Base45",
                        text: "Leggi 2 byte come un numero da 0 a 65535 e scrivilo come tre cifre in base 45, dalla cifra meno significativa. Un ultimo byte isolato diventa due cifre (RFC 9285 §4).",
                    },
                    {
                        title: "basE91",
                        text: "Accumula bit; se il valore a 13 bit è maggiore di 88, prendi 13 bit, altrimenti 14, e scrivili come due cifre in base 91. Poiché la quantità presa dipende dai dati, ne dipende anche la lunghezza del risultato.",
                    },
                ],
                compare: {
                    columns: ["Blocchi", "Dimensione", "Caratteristiche"],
                    rows: {
                        ascii85: [
                            "4 byte → 5 caratteri",
                            "1,25×",
                            "Racchiuso tra <~ ~>, quattro byte zero come z, usa \" ' \\ < > &",
                        ],
                        z85: [
                            "4 byte → 5 caratteri",
                            "1,25×",
                            "Niente virgolette né backslash, solo multipli di 4 byte",
                        ],
                        base85: ["4 byte → 5 caratteri", "1,25×", "Alfabeto della RFC 1924 (git, Python)"],
                        base91: ["13 o 14 bit → 2 caratteri", "1,14–1,23×", "91 caratteri, senza - \\ '"],
                        base45: [
                            "2 byte → 3 caratteri",
                            "1,5×",
                            "I 45 caratteri della modalità alfanumerica QR (spazio compreso)",
                        ],
                    },
                },
                uses: "Dati binari in PDF e PostScript (Ascii85), le patch binarie di git (alfabeto della RFC 1924) e i codici QR del Certificato COVID digitale dell'UE (Base45: i dati compressi vengono scritti in Base45 e inseriti nel codice QR).",
                pitfalls: [
                    "Il nome Base85 copre diverse forme. Ascii85, Z85 e RFC 1924 scrivono gli stessi byte con caratteri diversi e non si leggono a vicenda: anche i tre esempi qui sotto sono tutti diversi.",
                    "Z85 accetta solo multipli di 4 byte. Far tornare la lunghezza spetta a chi scrive (ZeroMQ RFC 32). Il campione è di 14 byte, quindi l'esempio Z85 fallisce.",
                    "I caratteri di Ascii85 includono \" ' \\ < > &, quindi per inserirlo in JSON, XML o in una stringa nel codice serve un altro giro di escape. Per questo è nato Z85.",
                    "I risultati Base45 possono contenere spazi e % (l'esempio qui sotto li contiene). Fuori dai codici QR, e soprattutto negli URL, non è adatto.",
                    "basE91 non ha valori di test ufficiali e ha poche implementazioni. Prima di scambiare dati, verifica che l'altro programma lo sappia leggere.",
                ],
                notes: {
                    ascii85:
                        "4 byte come cinque caratteri. 85 caratteri da ! a u, quattro byte zero come z. Disattiva «Racchiudi tra <~ ~>» per scriverlo senza i delimitatori.",
                    z85: "ZeroMQ RFC 32. I suoi caratteri sono stati scelti per stare tra virgolette nel codice. Codifica solo multipli di 4 byte.",
                    base85: "Scrive 4 byte alla volta con l'alfabeto della RFC 1924 (0–9 A–Z a–z e 23 simboli). Uguale a b85encode di Python. La RFC 1924 in sé, pubblicata il 1º aprile 1996, descrive un modo di scrivere un indirizzo IPv6 come un numero a 128 bit.",
                    base91: "Il basE91 di Joachim Henke. Usa 91 dei 94 caratteri ASCII stampabili, escludendo - \\ '.",
                    base45: "RFC 9285. Scrive 2 byte con tre dei 45 caratteri della modalità alfanumerica dei codici QR (0–9 A–Z spazio $ % * + - . / :).",
                },
            },
        },
        bech32: {
            title: "Bech32",
            text: {
                summary: [
                    "Bech32 è nato per scrivere gli indirizzi SegWit di Bitcoin (quelli che iniziano con bc1). È formato da una parte leggibile dall'uomo (hrp), dal separatore 1, dai dati, con i byte scritti 5 bit alla volta, e da un checksum di sei caratteri. Non mescola mai maiuscole e minuscole e usa solo 32 caratteri, senza quelli facili da confondere, quindi è facile da trascrivere, e il checksum intercetta gli errori di copia.",
                    "Bech32m è una revisione che cambia solo una costante alla fine del calcolo del checksum (BIP 350). Bech32 ha un punto debole: quando l'ultimo carattere è p, inserire o eliminare una q subito prima supera comunque il checksum. Per questo gli indirizzi SegWit dalla versione 1 in poi si scrivono in Bech32m.",
                ],
                facts: [
                    { label: "Struttura", value: "Parte leggibile dall'uomo + 1 + dati + checksum di sei caratteri" },
                    {
                        label: "Caratteri",
                        value: "qpzry9x8gf2tvdw0s3jn54khce6mua7l — 32 caratteri, 0–9 a–z senza 1 b i o",
                    },
                    { label: "Lunghezza", value: "Al massimo 90 caratteri in tutto" },
                    { label: "Maiuscole/minuscole", value: "Tutto minuscolo o tutto maiuscolo: misto non è valido" },
                    { label: "Checksum", value: "Rileva sempre fino a quattro caratteri sbagliati" },
                    { label: "Standard", value: "BIP 173 · BIP 350" },
                ],
                diagram:
                    "Il Bech32 del campione, con la parte leggibile dall'uomo «data». Sopra, il risultato diviso nelle sue parti; sotto, come la parte dati nasce dai byte: i byte uniti e tagliati ogni 5 bit, ogni valore (0–31) scritto come un carattere dell'alfabeto Bech32. I bit avanzati sono riempiti con 0 per formare un ultimo carattere, e non c'è padding.",
                how: [
                    {
                        title: "Tagliare ogni 5 bit",
                        text: "Unisci i byte e tagliali ogni 5 bit dall'inizio. I bit avanzati sono riempiti con 0. L'ordine dei bit è lo stesso di Base32; cambia solo l'alfabeto.",
                    },
                    {
                        title: "Trasformare in caratteri",
                        text: "Scrivi i valori 0–31 come il carattere in quella posizione di qpzry9x8gf2tvdw0s3jn54khce6mua7l. Il valore 0 è q.",
                    },
                    {
                        title: "Aggiungere il checksum",
                        text: "Calcola un checksum a codice BCH sulla parte leggibile dall'uomo e sui dati, e aggiungi sei caratteri. Bech32m applica alla fine uno XOR con la costante 0x2bc830a3 invece di 1.",
                    },
                    {
                        title: "Mettere la parte iniziale",
                        text: "Metti davanti la parte leggibile dall'uomo (bc o tb per Bitcoin) e il separatore 1. Anche la parte leggibile dall'uomo può contenere 1, quindi in lettura il separatore è l'ultimo 1.",
                    },
                ],
                compare: {
                    columns: ["Costante del checksum", "Uso"],
                    rows: {
                        bech32: ["1", "Indirizzi SegWit versione 0 (bc1q…)"],
                        bech32m: ["0x2bc830a3", "Indirizzi SegWit dalla versione 1 in poi"],
                    },
                },
                uses: "Gli indirizzi SegWit di Bitcoin. Quando decodifica un indirizzo Bitcoin la cui parte leggibile dall'uomo è bc, tb o bcrt, questo strumento mostra a parte la versione witness.",
                pitfalls: [
                    "Bech32 e Bech32m differiscono solo nel checksum. Gli stessi dati cambiano solo negli ultimi sei caratteri (i due risultati negli esempi qui sotto), e leggere l'uno come l'altro fa fallire il checksum.",
                    "I dati di un indirizzo Bitcoin non sono i byte così come sono. Il primo carattere è la versione witness (0–16), seguita dal programma: questo strumento riconosce questa forma e mostra la versione a parte.",
                    "Maiuscole e minuscole mescolate non sono valide. Inserito in un codice QR tutto in maiuscolo, usa la modalità alfanumerica e occupa meno spazio.",
                    "Oltre i 90 caratteri in tutto non si può scrivere. Con la parte leggibile dall'uomo data, i dati possono arrivare a 49 byte.",
                ],
                notes: {
                    bech32: "BIP 173. «Parte leggibile dall'uomo» parte da data; per un indirizzo Bitcoin è bc.",
                    bech32m: "BIP 350. Cambia solo la costante del checksum; il resto è uguale a Bech32.",
                },
            },
        },
        uu: {
            title: "uuencode · xxencode",
            text: {
                summary: [
                    "uuencode è un vecchio modo per inviare file via email o nei newsgroup Usenet. Trasforma i byte in caratteri che i sistemi lungo il percorso non danneggiano. Come Base64 scrive 3 byte con quattro caratteri da 6 bit, ma ogni carattere ha come codice il valore più 32, ogni riga inizia con il suo numero di byte e il tutto è racchiuso tra una riga begin e una riga end.",
                    "xxencode mantiene la stessa struttura e cambia solo i caratteri, in + - 0–9 A–Z a–z, perché restino uguali attraverso sistemi con set di caratteri diversi, come ASCII ed EBCDIC (mainframe IBM). Entrambi hanno ceduto il passo in gran parte al Base64 di MIME.",
                ],
                facts: [
                    { label: "Blocchi", value: "3 byte → 4 caratteri" },
                    {
                        label: "Righe",
                        value: "Fino a 45 byte (60 caratteri) per riga, preceduti da un carattere di lunghezza",
                    },
                    {
                        label: "Caratteri",
                        value: "uuencode: il carattere con codice valore + 32 (il valore 0 è `), xxencode: +-0–9A–Za–z",
                    },
                    { label: "Intorno", value: "begin 644 nome … ` … end" },
                    { label: "Standard", value: "POSIX per uuencode, nessuno per xxencode" },
                ],
                diagram:
                    "Il campione in uuencode. Sopra, le parti del risultato: la riga begin, il carattere di lunghezza che indica il numero di byte della riga (32 + byte), i dati, poi la riga a zero byte e la riga end. Sotto, come nascono i dati: 3 byte divisi in quattro gruppi da 6 bit, ognuno scritto come il carattere il cui codice è il valore più 32. Quando l'ultimo blocco è incompleto, lo si riempie di byte zero e si scrivono tutti e quattro i caratteri; il valore 0 si scrive ` invece di uno spazio.",
                how: [
                    {
                        title: "Riga begin",
                        text: "Inizia con una riga che riporta begin, i permessi (644) e il nome del file. Disattiva «Righe begin ed end» per scrivere solo le righe di dati.",
                    },
                    {
                        title: "45 byte per riga",
                        text: "Dividi i byte in righe da 45 e inizia ogni riga con il carattere del suo numero di byte più 32. 45 byte danno M (77), quindi in un file lungo ogni riga inizia con M.",
                    },
                    {
                        title: "3 byte in quattro caratteri",
                        text: "Dividi 3 byte in quattro gruppi da 6 bit e scrivi ogni valore (0–63) come il carattere con codice valore + 32. POSIX permette di scrivere il valore 0 (uno spazio) come `, e questo strumento scrive `.",
                    },
                    {
                        title: "Righe finali",
                        text: "Dopo l'ultima riga di dati vengono una riga a zero byte (un solo `) e la riga end.",
                    },
                    {
                        title: "xxencode",
                        text: "La stessa struttura, con l'alfabeto +-0123456789A–Za–z. Il carattere di lunghezza usa lo stesso alfabeto.",
                    },
                ],
                compare: {
                    columns: ["Caratteri per 0–63", "Carattere di lunghezza di una riga da 45 byte"],
                    rows: {
                        uuencode: ['Codici di carattere 32–95 (` ! " # … _), 0 come `', "M"],
                        xxencode: ["+ - 0–9 A–Z a–z", "h"],
                    },
                },
                uses: "File pubblicati nella vecchia email e su Usenet. Il Base64 di MIME ne ha preso il posto, ma si incontra ancora in vecchi archivi e negli strumenti Unix.",
                pitfalls: [
                    "I caratteri di uuencode comprendono molti simboli, che possono danneggiarsi passando per sistemi che convertono i set di caratteri (ASCII ↔ EBCDIC). xxencode lo evita usando solo lettere, cifre, + e -.",
                    "uuencode e Base64 tagliano i bit allo stesso modo, ma hanno alfabeti diversi e non si leggono a vicenda. Una riga begin indica uuencode o xxencode.",
                    "POSIX ha anche una forma Base64 che inizia con begin-base64. L'uuencode di questo strumento scrive solo la forma vecchia (begin … end).",
                ],
                notes: {
                    uuencode:
                        "L'algoritmo storico di POSIX. Il valore 0 si scrive `. «Nome del file» cambia il nome nella riga begin.",
                    xxencode: "La struttura di uuencode con l'alfabeto +-0–9A–Za–z. Non ha uno standard.",
                },
            },
        },
        numbers: {
            title: "Esadecimale · binario · ottale · decimale",
            text: {
                summary: [
                    "Il modo più semplice di scrivere i byte come numeri. Un byte è un numero da 0 a 255, quindi occupa due cifre esadecimali, otto cifre binarie, tre cifre ottali o da una a tre cifre decimali. Più che una codifica è una notazione per mostrare i byte, e permette di indicare ogni byte nel risultato.",
                    "L'esadecimale (Base16 nella RFC 4648) è lo standard di fatto per scrivere i byte. Un dump esadecimale è la forma di xxd: offset, esadecimale e caratteri affiancati, 16 byte per riga.",
                ],
                facts: [
                    { label: "Esadecimale", value: "2 caratteri per byte (00–ff), 2×" },
                    { label: "Binario", value: "8 caratteri per byte (00000000–11111111)" },
                    { label: "Ottale", value: "3 caratteri per byte (000–377)" },
                    { label: "Decimale", value: "1–3 caratteri per byte (0–255)" },
                    { label: "Dump esadecimale", value: "16 byte per riga — offset · esadecimale · caratteri" },
                ],
                diagram:
                    "Per ogni carattere del campione, i suoi byte UTF-8 scritti in quattro modi. Una lettera coreana occupa 3 byte; lettere latine e simboli 1 byte. Le due cifre esadecimali sono i primi 4 bit e gli ultimi 4 bit del byte; il binario scrive gli otto bit così come sono, e l'ottale tre bit alla volta (due per la prima cifra).",
                how: [
                    {
                        title: "Byte come numeri",
                        text: "Un byte è un numero da 0 a 255. Cambia solo la base in cui è scritto.",
                    },
                    {
                        title: "Esadecimale",
                        text: "I primi 4 bit e gli ultimi 4 bit diventano ciascuno un carattere 0–9 a–f. Così due cifre esadecimali mostrano i bit a colpo d'occhio: e è 1110 e c è 1100, quindi ec è 11101100.",
                    },
                    {
                        title: "Separatore",
                        text: "«Separatore» sceglie uno spazio, i due punti, 0x o \\x. In lettura accetta qualsiasi separatore.",
                    },
                    {
                        title: "Dump esadecimale",
                        text: "Ogni 16 byte formano una riga con l'offset (otto cifre esadecimali), l'esadecimale a coppie di byte e i byte mostrati come caratteri. I byte che non si possono mostrare come caratteri si scrivono con un punto (.). Corrisponde, carattere per carattere, a ciò che scrive xxd.",
                    },
                ],
                compare: {
                    columns: ["Un byte", "«안» (EC 95 88 in UTF-8)"],
                    rows: {
                        hex: ["2 caratteri", "ec9588"],
                        hexdump: ["2 caratteri, con offset e caratteri su ogni riga", "ec95 88"],
                        binary: ["8 caratteri", "11101100 10010101 10001000"],
                        octal: ["3 caratteri", "354 225 210"],
                        decimal: ["1–3 caratteri", "236 149 136"],
                    },
                },
                uses: "Scrivere valori fatti di byte, come hash e chiavi (esadecimale), esaminare l'inizio di un file (dump esadecimale), vedere ogni bit (binario).",
                pitfalls: [
                    "«48» in esadecimale è un byte (H), non il numero 48. Come byte decimale, la stessa H è 72.",
                    "In esadecimale maiuscole e minuscole non contano: EC ed ec sono lo stesso byte. «Maiuscole/minuscole» conta solo in scrittura.",
                    "L'esadecimale di un testo dipende dal set di caratteri. «안» è ec 95 88 in UTF-8 e be c8 in EUC-KR.",
                    "I byte decimali occupano da 1 a 3 cifre, quindi scritti con «Separatore» impostato su «Nessuno» non si possono più separare: un testo scritto così non si può leggere.",
                ],
                notes: {
                    hex: "Il Base16 della RFC 4648 §8. Scegli «Maiuscole/minuscole» e «Separatore» (spazio, due punti, 0x, \\x).",
                    hexdump: "La forma di xxd. Legge anche ciò che scrivono hexdump -C, xxd -a e xxd -s.",
                    binary: "Otto cifre 0 e 1 per ogni byte.",
                    octal: "Tre cifre ottali per ogni byte (000–377).",
                    decimal: "Un numero da 0 a 255 per ogni byte. «Separatore» sceglie uno spazio o una virgola.",
                },
            },
        },
        codepoints: {
            title: "Code point",
            text: {
                summary: [
                    "Unicode assegna un numero a ogni carattere del mondo. Quel numero è il code point, scritto come U+ seguito da quattro o più cifre esadecimali: «안» è U+C548 e 😀 è U+1F600. Un code point è il numero di un carattere, non dei byte, quindi il set di caratteri non conta.",
                    "UTF-8 e UTF-16 sono modi di memorizzare quel numero in byte. UTF-8 usa da 1 a 4 byte a seconda della grandezza del numero; UTF-16 usa un'unità da 2 byte (fino a U+FFFF) o due, dette coppia surrogata. Gli escape \\u di JavaScript e Java scrivono unità UTF-16, quindi 😀 ne diventa due: \\uD83D\\uDE00.",
                ],
                facts: [
                    { label: "Intervallo", value: "U+0000 – U+10FFFF" },
                    { label: "Notazione U+", value: "Esadecimale maiuscolo, quattro cifre o più" },
                    { label: "UTF-8", value: "1 byte fino a U+007F, 2 fino a U+07FF, 3 fino a U+FFFF, 4 oltre" },
                    { label: "UTF-16", value: "2 byte fino a U+FFFF, una coppia surrogata di 4 byte oltre" },
                ],
                diagram:
                    "Per ogni carattere del campione, affiancati: code point, byte UTF-8, code point in decimale ed escape JavaScript. Una lettera coreana occupa 3 byte in UTF-8 ma è un solo numero come code point. 😀, oltre U+FFFF, occupa 4 byte in UTF-8 e due surrogati in JavaScript.",
                how: [
                    {
                        title: "Dai caratteri ai numeri",
                        text: "Trova il numero di ogni carattere nella tabella Unicode. «안» è il numero 50504, C548 in esadecimale.",
                    },
                    {
                        title: "Notazione U+",
                        text: "Scrivi il numero in esadecimale, con zeri iniziali fino a quattro cifre: la virgola è U+002C. «Maiuscole/minuscole» può scegliere le minuscole.",
                    },
                    {
                        title: "Notazione decimale",
                        text: "Scrivi lo stesso numero in decimale. Il &#50504; dell'HTML è questo numero.",
                    },
                    {
                        title: "Separatore",
                        text: "I caratteri sono separati da spazi. In decimale si può scegliere «Separa con virgole».",
                    },
                ],
                compare: {
                    columns: ["«안»", "«😀»", "Uso"],
                    rows: {
                        codepoints: ["U+C548", "U+1F600", "Tabelle Unicode, documenti"],
                        "decimal-codepoints": ["50504", "128512", "Riferimenti decimali in HTML, programmi"],
                    },
                },
                uses: "Capire che carattere è: individuare caratteri invisibili (U+200B spazio a larghezza zero, U+00A0 spazio unificatore) o distinguere caratteri che si somigliano. Indicare con precisione un carattere in un documento.",
                pitfalls: [
                    "Un code point e i byte UTF-8 sono numeri diversi. «안» è U+C548, ma i suoi byte UTF-8 sono EC 95 88: confonderli e scrivere \\xC5\\x48 dà un altro carattere.",
                    "In JavaScript e Java la lunghezza di una stringa conta le unità UTF-16. 😀 è un solo carattere ma ha lunghezza 2.",
                    "Ciò che sembra un solo carattere può essere più code point. «é» può essere il solo U+00E9, oppure una e seguita dall'accento combinante U+0301.",
                ],
                notes: {
                    codepoints: "Scrive ogni carattere come U+XXXX. «Maiuscole/minuscole» può scegliere le minuscole.",
                    "decimal-codepoints":
                        "Gli stessi numeri in decimale. Attiva «Separa con virgole» per separarli con virgole.",
                },
            },
        },
        url: {
            title: "Codifica URL",
            text: {
                summary: [
                    "La codifica URL (percent-encoding) scrive i caratteri che non possono stare così come sono in un URL come % seguito da due cifre esadecimali. Il testo viene prima trasformato in byte, e ogni byte diventa un %XX, quindi «안» diventa i suoi tre byte UTF-8, %EC%95%88.",
                    "Quali caratteri restano invariati dipende dall'uso. In una parte di un URL (un termine di ricerca, il valore di un parametro) devono cambiare anche i caratteri che hanno un significato negli URL, come & = ? /; quando si tratta un URL intero, quei caratteri devono restare perché l'URL mantenga la sua struttura. I valori inviati dai form HTML sono un'altra forma ancora, che scrive lo spazio come +.",
                ],
                facts: [
                    { label: "Forma", value: "%XX — tre caratteri per byte, esadecimale maiuscolo" },
                    { label: "Sempre invariati", value: "A–Z a–z 0–9 - . _ ~ (non riservati nella RFC 3986)" },
                    { label: "Con un significato negli URL", value: ": / ? # [ ] @ ! $ & ' ( ) * + , ; =" },
                    { label: "Standard", value: "RFC 3986 (2005), il WHATWG URL Standard per i form" },
                ],
                diagram:
                    "Cosa scrivono tre codifiche URL per ogni carattere del campione. Tutte e tre cambiano le lettere coreane e gli spazi, ma solo la codifica per URL interi mantiene = & / ?. La codifica dei form scrive lo spazio come + invece di %20.",
                how: [
                    {
                        title: "Trasformare in byte",
                        text: "Il testo viene trasformato in byte secondo il set di caratteri (UTF-8 per impostazione predefinita). Per gli URL di vecchi siti che usano EUC-KR, cambia il set di caratteri per ottenere lo stesso risultato.",
                    },
                    {
                        title: "Scegliere cosa resta",
                        text: "Ogni codifica ha un insieme di caratteri che mantiene (tabella qui sotto). Tutti gli altri byte cambiano.",
                    },
                    {
                        title: "Scrivere %XX",
                        text: "Ogni byte da cambiare diventa % seguito da due cifre esadecimali maiuscole. Lo spazio è %20, e % stesso è %25.",
                    },
                    {
                        title: "In lettura",
                        text: "I %XX tornano byte, e il set di caratteri li trasforma in testo. Un % non seguito da due cifre esadecimali viene segnalato come errore in quel punto; i browser, invece, lasciano un % del genere così com'è.",
                    },
                ],
                compare: {
                    columns: ["Invariati", "Spazio", "& = ? /"],
                    rows: {
                        url: ["A–Z a–z 0–9 - _ . ! ~ * ' ( )", "%20", "Cambiati"],
                        "url-reserved": ["Gli stessi, più ; , / ? : @ & = + $ #", "%20", "Invariati"],
                        "url-all": ["Nessuno", "%20", "Cambiati"],
                        form: ["A–Z a–z 0–9 * - . _", "+", "Cambiati"],
                        query: ["Come i form: un nome e un valore per riga", "+", "Resta solo l'= tra nome e valore"],
                        rfc8187: ["A–Z a–z 0–9 ! # $ & + - . ^ _ ` | ~", "%20", "Resta solo &"],
                        rfc2231: ["Come RFC 8187", "%20", "Resta solo &"],
                    },
                },
                uses: "Termini di ricerca e valori di parametri negli URL (codifica URL), URL interi (la forma per URL interi), i corpi inviati dai form HTML (codifica dei form) e i nomi in coreano o in altre lingue non ASCII dei file scaricati (filename*=UTF-8''… nelle intestazioni HTTP, parametri MIME nelle email).",
                pitfalls: [
                    "Convertire un URL intero con «Codifica URL» cambia anche :// e / e rompe l'URL. Al contrario, convertire il valore di un parametro con «URL intero» lascia & = dentro il valore e lo tronca: ne è un esempio a=1&b=… nel campione.",
                    "+ significa spazio solo nei form. Per inviare un carattere che era davvero + a un luogo che legge i form, scrivilo come %2B.",
                    "Codificare due volte trasforma % in %25 (%20 → %2520). Un %25 in un risultato indica che un valore già codificato è stato codificato di nuovo.",
                    "Un set di caratteri diverso dà un risultato diverso. «한글» («hangul», l'alfabeto coreano) è %ED%95%9C%EA%B8%80 in UTF-8 e %C7%D1%B1%DB in EUC-KR.",
                ],
                notes: {
                    url: "Uguale a encodeURIComponent di JavaScript. Per una parte di un URL: un termine di ricerca, il valore di un parametro, un segmento di un percorso.",
                    "url-reserved":
                        "Uguale a encodeURI. Mantiene la struttura dell'URL (: / ? # & =) e cambia solo caratteri come lettere coreane e spazi.",
                    "url-all": "Ogni byte come %XX, lettere e cifre comprese.",
                    form: "La forma dei form HTML (application/x-www-form-urlencoded). Scrive lo spazio come +.",
                    query: "Scrive ogni riga, un nome e un valore uniti da =, in codifica dei form e unisce le righe con &. La decodifica divide una query string o un URL in nomi e valori, uno per riga.",
                    rfc8187:
                        "La forma che indica il set di caratteri nei parametri delle intestazioni HTTP (filename* in Content-Disposition e altri), UTF-8''…. Si può aggiungere un «Tag della lingua».",
                    rfc2231:
                        "La forma dei parametri nelle intestazioni email (MIME). Si scrive con *= dopo il «Nome del parametro».",
                },
            },
        },
        markup: {
            title: "Entità HTML · XML",
            text: {
                summary: [
                    "In HTML e XML, < apre un tag e & apre un'entità. Per mostrare questi caratteri come sono, bisogna scriverli per nome o per numero, come &lt; o &amp;. Sono riferimenti a caratteri (entità); lavorano sui caratteri, quindi il set di caratteri non conta.",
                    "HTML ha 2231 riferimenti con nome come &copy;, mentre XML ne ha solo cinque: &lt; &gt; &amp; &quot; &apos;. I caratteri senza nome si scrivono per numero in entrambi: &#50504; (decimale) o &#xC548; (esadecimale).",
                ],
                facts: [
                    { label: "Da cambiare sempre", value: "I cinque caratteri < > & \" '" },
                    {
                        label: "Riferimenti con nome",
                        value: "2231 in HTML (compresi 106 vecchi nomi senza ;), 5 in XML",
                    },
                    { label: "Riferimenti numerici", value: "&#…; (decimale) · &#x…; (esadecimale)" },
                    { label: "Standard", value: "WHATWG HTML · XML 1.0" },
                ],
                diagram:
                    "Il campione scritto con «Caratteri da convertire» impostato su «Anche non ASCII» (per impostazione predefinita cambiano solo i cinque caratteri speciali). Entrambi scrivono i caratteri speciali con gli stessi nomi e le lettere coreane come numeri esadecimali. © ha un nome in HTML (&copy;) e si scrive con quello; XML non ce l'ha e scrive un numero.",
                how: [
                    {
                        title: "Scegliere cosa cambiare",
                        text: "Per impostazione predefinita cambiano solo i cinque < > & \" '. «Anche non ASCII» cambia anche i caratteri fuori da ASCII, come lettere coreane e simboli, e «Tutti i caratteri» (HTML) cambia perfino le lettere latine.",
                    },
                    {
                        title: "Scegliere la forma",
                        text: "HTML scrive un nome (&amp;) quando esiste, altrimenti un numero esadecimale. «Forma» può far usare solo il decimale o solo l'esadecimale. XML scrive numeri esadecimali per impostazione predefinita.",
                    },
                    {
                        title: "In lettura",
                        text: "L'HTML viene letto come un browser legge il testo del corpo: i 2231 nomi, i vecchi nomi senza ; e le eccezioni per i numeri (0 è U+FFFD, 0x80–0x9F sono i caratteri di Windows-1252). XML legge solo i cinque nomi e i numeri dei caratteri ammessi da XML, e segnala il resto come errore.",
                    },
                ],
                compare: {
                    columns: ["Riferimenti con nome", "Riferimenti numerici", "©"],
                    rows: {
                        html: ["2231 (&copy; &nbsp; …)", "&#169; · &#xA9;", "&copy;"],
                        xml: ["Cinque: &lt; &gt; &amp; &quot; &apos;", "&#169; · &#xA9;", "&#xA9;"],
                    },
                },
                uses: "Mostrare in HTML il testo inserito dagli utenti (perché non venga letto come tag), inserire testo in XML e RSS, scrivere simboli speciali nei documenti.",
                pitfalls: [
                    "Trasformare i caratteri in entità non basta a rendere sicuro ogni contesto. I valori degli attributi vanno messi tra virgolette, e alcuni punti richiedono altre regole, come l'interno di <script> o un javascript: in href.",
                    "Convertire due volte cambia di nuovo la & (&amp;lt;), e &lt; appare sullo schermo così com'è.",
                    "Nel testo del corpo l'HTML legge anche i vecchi nomi senza ;: &copy=1 viene letto come ©=1. Scrivere sempre una & del testo come &amp; è sicuro.",
                    "XML non conosce i nomi dell'HTML (&nbsp; &copy;). Un testo spostato dall'HTML fallisce subito se letto come XML.",
                ],
                notes: {
                    html: "Conosce i 2231 nomi del WHATWG HTML. Scegli «Caratteri da convertire» e «Forma» (nome, decimale, esadecimale).",
                    xml: "I cinque nomi di XML 1.0. Scegli «Caratteri da convertire» e «Forma» (esadecimale, decimale).",
                },
            },
        },
        punycode: {
            title: "Punycode · nomi di dominio internazionalizzati",
            text: {
                summary: [
                    "In origine i nomi di dominio potevano usare solo lettere, cifre e trattini. I domini in coreano e in altre scritture funzionano perché ogni parte tra i punti (un'etichetta) viene trasformata in una stringa ASCII con Punycode e riceve il prefisso xn--: «한국어.kr» in realtà è xn--3e0bk47br7k.kr.",
                    "Punycode (RFC 3492) copia prima così come sono i caratteri ASCII di un testo, poi scrive dove va e qual è ogni altro carattere come cifre in base 36 (a–z 0–9) dopo un trattino. I nomi di dominio internazionalizzati (IDNA) sono la regola che mette xn-- davanti a quel risultato.",
                ],
                facts: [
                    {
                        label: "Caratteri del risultato",
                        value: "a–z 0–9 - (base 36: a–z valgono 0–25, 0–9 valgono 26–35)",
                    },
                    { label: "Delimitatore", value: "L'ultimo - dopo i caratteri ASCII" },
                    { label: "Prefisso di dominio", value: "xn--" },
                    { label: "Lunghezza dell'etichetta", value: "Al massimo 63 byte, xn-- compreso" },
                    { label: "Standard", value: "RFC 3492 (2003) · RFC 5890 · 5891 (2010)" },
                ],
                diagram:
                    "Come il campione diventa Punycode e un nome di dominio. I caratteri ASCII restano come sono, in ordine, seguiti da un trattino. Per gli altri caratteri, quale code point va dove viene calcolato come differenze e scritto come numeri a lunghezza variabile in base 36. Un nome di dominio riceve xn-- davanti.",
                how: [
                    {
                        title: "Copiare i caratteri ASCII",
                        text: "Scrivi i caratteri ASCII del testo così come sono, in ordine, e aggiungi - dopo di essi se ce ne sono.",
                    },
                    {
                        title: "Posizioni e valori del resto",
                        text: "Prendendo i caratteri non ASCII uno alla volta dal code point più piccolo, combina «in quale posizione del testo costruito fin qui va» e «di quanto è cresciuto il code point» in un unico numero (un delta).",
                    },
                    {
                        title: "Base 36 a lunghezza variabile",
                        text: "Scrivi quel numero come numero a lunghezza variabile in base 36. Ogni cifra ha una soglia, e una cifra sotto la soglia chiude il numero, quindi i numeri si susseguono senza delimitatori. La soglia si adatta ai numeri precedenti (bias).",
                    },
                    {
                        title: "Aggiungere xn-- (IDNA)",
                        text: "Un nome di dominio viene convertito etichetta per etichetta. Le etichette solo ASCII restano come sono; le altre vengono portate in minuscolo e in NFC, trasformate in Punycode e ricevono xn--.",
                    },
                ],
                compare: {
                    columns: ["«한국어.kr»", "«Bücher.de»"],
                    rows: {
                        punycode: [".kr-lt8l948gbwt", "Bcher.de-65a"],
                        idna: ["xn--3e0bk47br7k.kr", "xn--bcher-kva.de"],
                    },
                },
                uses: "Gestire domini non ASCII, come quelli coreani o giapponesi, in DNS, certificati e indirizzi email. Un dominio coreano digitato nella barra degli indirizzi di un browser viene in realtà trasformato nella forma xn-- per connettersi.",
                pitfalls: [
                    "Un risultato Punycode da solo non è un dominio. Convertire 한국어.kr intero con «Punycode» tratta il punto come parte di un unico testo e dà un valore sbagliato (tabella qui sopra): per i domini usa «Nome di dominio internazionalizzato».",
                    "Punycode mantiene maiuscole e minuscole (Bücher → Bcher-kva). I domini le ignorano, quindi IDNA li porta in minuscolo prima di convertirli.",
                    "Esistono domini falsi fatti di caratteri che si somigliano (а cirillica al posto della a latina). Nella forma xn-- appaiono come domini diversi.",
                    "L'IDNA di questo strumento fa solo NFC e minuscolo. Non fa il resto della mappatura UTS #46 (caratteri a larghezza piena, esclusione dei caratteri non ammessi), quindi nomi rari possono differire dai browser.",
                ],
                notes: {
                    punycode: "RFC 3492. Converte l'intero testo come un tutt'uno e non aggiunge xn--.",
                    idna: "Porta ogni etichetta di un nome di dominio in NFC e in minuscolo, la trasforma in Punycode e aggiunge xn--. In lettura riconverte solo le etichette xn--.",
                },
            },
        },
        escapes: {
            title: "Escape nelle stringhe",
            text: {
                summary: [
                    "Nel codice le stringhe sono racchiuse tra virgolette. Per questo le virgolette dentro una stringa, il backslash che apre gli escape e caratteri come gli a capo non si possono scrivere così come sono; si scrivono come escape che iniziano con un backslash, come \\\" \\\\ \\n. I linguaggi differiscono un po' in cosa va cambiato e in come scrivono caratteri come le lettere coreane.",
                    "JavaScript e Java scrivono i caratteri come unità UTF-16, \\uXXXX; Python scrive i code point come \\uXXXX e \\UXXXXXXXX; C e i bytes Python scrivono i byte UTF-8 come \\xHH. Shell, SQL e CSV racchiudono tra virgolette invece di usare backslash.",
                ],
                facts: [
                    {
                        label: "Da cambiare sempre",
                        value: "Le virgolette del linguaggio, il backslash e i caratteri di controllo come gli a capo",
                    },
                    { label: "JSON", value: '" \\ e U+0000–U+001F sempre (RFC 8259 §7)' },
                    {
                        label: "Coreano «안»",
                        value: "\\uC548 (JavaScript · Java) · \\uc548 (Python) · \\xec\\x95\\x88 (C) · \\c548 (CSS)",
                    },
                    { label: "Oltre U+FFFF «😀»", value: "\\uD83D\\uDE00 (coppia surrogata) · \\U0001f600 (Python)" },
                ],
                diagram:
                    "Come tre linguaggi scrivono i caratteri del campione che cambiano. Virgolette, tabulazione, backslash e a capo ricevono gli stessi escape brevi in tutti e tre, ma JSON lascia le lettere coreane come sono, JavaScript scrive unità UTF-16 e C scrive byte UTF-8.",
                how: [
                    {
                        title: "Cosa va cambiato",
                        text: "Cambia i caratteri che chiudono una stringa o aprono un escape in quel linguaggio (virgolette, backslash) e i caratteri di controllo come a capo e tabulazioni.",
                    },
                    {
                        title: "Escape brevi",
                        text: "I caratteri di controllo comuni si scrivono in forma breve, come \\n (a capo), \\t (tabulazione) e \\r.",
                    },
                    {
                        title: "Caratteri fuori da ASCII",
                        text: "JSON li lascia come sono per impostazione predefinita («Escape dei caratteri non ASCII» lo cambia). JavaScript e Java scrivono \\uXXXX, Python \\uXXXX e \\UXXXXXXXX, CSS \\ ed esadecimale seguito da uno spazio, e C e i bytes Python \\xHH per ogni byte UTF-8.",
                    },
                    {
                        title: "Linguaggi che racchiudono tra virgolette",
                        text: "La shell racchiude tra apici singoli e scrive un ' interno come '\"'\"'; SQL scrive un ' dentro '…' come ''; CSV racchiude tra \"…\" quando serve e scrive un \" interno come \"\".",
                    },
                ],
                compare: {
                    columns: ["«안»", "A capo", "«'»", "«😀»"],
                    rows: {
                        json: ["안", "\\n", "'", "😀"],
                        javascript: ["\\uC548", "\\n", "\\'", "\\uD83D\\uDE00"],
                        python: ["\\uc548", "\\n", "'", "\\U0001f600"],
                        "python-bytes": ["b'\\xec\\x95\\x88'", "b'\\n'", 'b"\'"', "b'\\xf0\\x9f\\x98\\x80'"],
                        java: ["\\uC548", "\\n", "\\'", "\\uD83D\\uDE00"],
                        properties: ["\\uC548", "Invariato", "'", "\\uD83D\\uDE00"],
                        c: ["\\xec\\x95\\x88", "\\n", "'", "\\xf0\\x9f\\x98\\x80"],
                        css: ["\\c548 + spazio", "\\a + spazio", "'", "\\1f600 + spazio"],
                        "percent-u": ["%uC548", "%0A", "%27", "%uD83D%uDE00"],
                        regex: ["안", "Invariato", "'", "😀"],
                        shell: ["'안'", "Invariato dentro '…'", "''\"'\"''", "'😀'"],
                        sql: ["'안'", "Invariato dentro '…'", "''''", "'😀'"],
                        csv: ["안", 'Racchiuso tra "…"', "'", "😀"],
                    },
                },
                uses: "Scrivere JSON a mano, incollare testo nel codice, leggere testo come \\uC548 nei log, inserire valori in comandi della shell o in SQL.",
                pitfalls: [
                    "Le regole cambiano da un linguaggio all'altro, quindi gli escape di un altro linguaggio falliscono o vengono letti diversamente. Il \\U0001f600 di Python non esiste in JavaScript, e il \\' di JavaScript è un escape non valido in JSON.",
                    "Java trasforma gli escape \\u in caratteri prima di leggere il codice. Così il letterale di carattere '\\u000a' diventa un vero a capo e non compila (JLS §3.3): scrivi un a capo come \\n.",
                    'Il \\x del C legge tutte le cifre esadecimali che seguono. Scrivere B subito dopo \\xA produce l\'unico byte \\xAB, quindi spezza la stringa, come in "\\xA" "B".',
                    "Nelle stringhe JSON le lettere coreane non richiedono escape. \\uC548 e 안 sono lo stesso carattere.",
                    "L'escape di valori per la shell o per SQL è l'ultima risorsa. Dove puoi, usa il binding dei parametri in SQL e un array di argomenti nella shell.",
                ],
                notes: {
                    json: 'RFC 8259. «Escape dei caratteri non ASCII» scrive anche le lettere coreane come \\uXXXX, e «Racchiudi tra virgolette» aggiunge " a entrambe le estremità.',
                    javascript:
                        "Stringhe ECMAScript. «Escape brevi» scrive \\xHH, e «Escape con graffe» la forma \\u{1F600}.",
                    python: "Stringhe Python (unicode_escape). Oltre U+FFFF, \\U e otto cifre.",
                    "python-bytes": "Scrive i byte UTF-8 come b'…', come repr(bytes).",
                    java: "Stringhe Java e C#. Solo il \\uXXXX a quattro cifre, quindi oltre U+FFFF scrive due surrogati.",
                    properties:
                        "File .properties di Java (native2ascii). Cambia in \\uXXXX solo i caratteri fuori da ASCII e lascia il resto com'è.",
                    c: "Stringhe C e C++. Scrive i byte UTF-8 come \\xHH (in ottale \\ooo con «Forma»).",
                    css: "Il \\ ed esadecimale del CSS (da una a sei cifre). Aggiunge uno spazio per non attaccarsi al carattere successivo.",
                    "percent-u":
                        "Uguale a escape() del vecchio JavaScript. Una vecchia funzione rimasta solo in un allegato dello standard (Annex B).",
                    regex: "Mette \\ davanti ai caratteri che hanno un significato nelle espressioni regolari, così corrispondono solo a se stessi.",
                    shell: "Racchiude tra apici singoli della shell POSIX. Un ' interno si scrive '\"'\"'.",
                    sql: "Il '…' di SQL. Un ' interno si scrive ''. Disattiva «Racchiudi tra virgolette» per scrivere solo il contenuto.",
                    csv: 'RFC 4180. Se c\'è una virgola, una virgoletta o un a capo, racchiude tra "…" e scrive " come "".',
                },
            },
        },
        mail: {
            title: "Codifiche per l'email",
            text: {
                summary: [
                    "L'email è nata per trasportare solo testo ASCII a 7 bit. Per inviare un corpo o un oggetto in coreano o in altro testo non ASCII bisogna quindi avvolgerlo in ASCII, e MIME ha stabilito come: il corpo in Base64 o Quoted-Printable, le intestazioni come l'oggetto in parole codificate della forma =?UTF-8?B?…?=.",
                    "Quoted-Printable è adatto a testo per lo più in inglese. Mantiene i caratteri ASCII così come sono e scrive solo gli altri byte come =XX, così resta leggibile. UTF-7 è un vecchio modo di scrivere caratteri Unicode in ASCII, e IMAP scrive i nomi delle caselle di posta con una sua variante.",
                ],
                facts: [
                    {
                        label: "Quoted-Printable",
                        value: "=XX — tre caratteri per byte, righe di 76 caratteri al massimo, un = a fine riga la continua",
                    },
                    {
                        label: "Parola codificata",
                        value: "=?…?B?…?= o =?…?Q?…?= — 75 caratteri al massimo ciascuna",
                    },
                    { label: "UTF-7", value: "Inizia con +, scrive UTF-16 in Base64, finisce con -" },
                    { label: "UTF-7 IMAP", value: "Inizia con &, usa , al posto del / di Base64; & stesso è &-" },
                    { label: "Standard", value: "RFC 2045 · 2047 (1996) · RFC 2152 (1997) · RFC 3501 (2003)" },
                ],
                diagram:
                    "Come Quoted-Printable e UTF-7 scrivono, uno alla volta, i caratteri del campione che cambiano. QP scrive =XX per ogni byte UTF-8 e cambia = stesso in =3D. UTF-7 trasforma i caratteri in UTF-16, li scrive in Base64 e li racchiude tra + e -. Convertendo un testo intero, i caratteri consecutivi vengono racchiusi insieme, quindi i risultati negli esempi qui sotto sono più corti.",
                how: [
                    {
                        title: "Quoted-Printable",
                        text: "I caratteri ASCII da ! a ~ restano come sono, tranne =; gli altri byte diventano = seguito da due cifre esadecimali maiuscole. Uno spazio o una tabulazione a fine riga diventa =20 o =09.",
                    },
                    {
                        title: "Andare a capo",
                        text: "Una riga più lunga di 76 caratteri termina con = e continua sulla riga successiva (a capo morbido). In lettura si rimuovono l'= e quell'a capo. Gli a capo del testo restano a capo; attiva «Binario» per scriverli anche come byte, ad esempio =0D=0A.",
                    },
                    {
                        title: "Parole codificate (oggetto delle email)",
                        text: "Il testo si scrive come =?UTF-8?B?Base64?= o =?UTF-8?Q?…?=. Una parola più lunga di 75 caratteri viene divisa in più parole senza spezzare i caratteri. Q è come QP ma scrive lo spazio come _.",
                    },
                    {
                        title: "UTF-7",
                        text: 'Lettere, cifre e alcuni simboli restano come sono; gli altri caratteri vengono trasformati in UTF-16, scritti in Base64 e racchiusi tra + e -. + stesso è +-. Disattiva «Lascia invariati i caratteri facoltativi» per racchiudere anche caratteri facoltativi come ! " #.',
                    },
                    {
                        title: "UTF-7 IMAP",
                        text: "Racchiude tra & invece di + e usa , al posto del / di Base64. & stesso è &-.",
                    },
                ],
                compare: {
                    columns: ["«안녕하세요»", "Uso"],
                    rows: {
                        "quoted-printable": ["=EC=95=88=EB=85=95=ED=95=98=EC=84=B8=EC=9A=94", "Corpo delle email"],
                        "mime-header": [
                            "=?UTF-8?B?7JWI64WV7ZWY7IS47JqU?=",
                            "Intestazioni email: oggetto, nome del mittente",
                        ],
                        utf7: ["+xUixVdVYwTjGlA-", "Vecchia email"],
                        "imap-utf7": ["&xUixVdVYwTjGlA-", "Nomi delle caselle di posta IMAP"],
                    },
                },
                uses: "Corpo delle email (Quoted-Printable, Base64), oggetto e nome del mittente (parole codificate), nomi degli allegati («Parametro MIME» nella famiglia della codifica URL) e nomi delle caselle di posta in coreano o in altro testo non ASCII sui server IMAP (UTF-7 modificato IMAP).",
                pitfalls: [
                    "In Quoted-Printable = apre sempre un escape. Un = nel testo va scritto come =3D, e un = a fine riga indica che la riga continua: non è un carattere.",
                    "Un testo per lo più in coreano cresce a tre caratteri per byte in Quoted-Printable, più di Base64 («안녕하세요» nella tabella qui sotto).",
                    "Le parole codificate si usano solo nelle intestazioni. Un =?UTF-8?B?…?= nel corpo è solo una sequenza di caratteri.",
                    "UTF-7 scrive lo stesso testo in modo diverso a seconda che i caratteri facoltativi restino invariati o no. Per confrontare, allinea «Lascia invariati i caratteri facoltativi».",
                    "UTF-7 IMAP e UTF-7 hanno nomi simili ma non si leggono a vicenda (& e +, , e /).",
                ],
                notes: {
                    "quoted-printable":
                        "RFC 2045 §6.7. Attiva «Binario» per scrivere anche gli a capo come byte, ad esempio =0D=0A.",
                    "mime-header": "RFC 2047. «Codifica» sceglie B (Base64) o Q (una forma simile a Quoted-Printable).",
                    utf7: "RFC 2152. Disattiva «Lascia invariati i caratteri facoltativi» per racchiudere anche i caratteri facoltativi in Base64.",
                    "imap-utf7": "La forma dei nomi delle caselle di posta della RFC 3501 §5.1.3.",
                },
            },
        },
        compression: {
            title: "Compressione",
            text: {
                summary: [
                    "La compressione trova le ripetizioni nei byte e li riduce a meno byte. Il risultato sono byte, non testo, quindi questo strumento lo mostra in esadecimale, e per inviarlo come testo serve un'altra codifica come Base64: nella scheda Codifica, un risultato compresso può essere tenuto come passaggio e codificato ancora.",
                    "gzip, zlib (deflate) e deflate grezzo contengono tutti gli stessi dati compressi, DEFLATE (RFC 1951), e differiscono solo nell'intestazione e nella coda che li racchiudono. Brotli (RFC 7932) è un formato a sé, con un dizionario fisso incorporato.",
                ],
                facts: [
                    {
                        label: "gzip",
                        value: "Intestazione di 10 byte + DEFLATE + CRC-32 e dimensione originale, 8 byte (RFC 1952)",
                    },
                    {
                        label: "zlib (deflate)",
                        value: "Intestazione di 2 byte + DEFLATE + Adler-32, 4 byte (RFC 1950)",
                    },
                    { label: "deflate grezzo", value: "Solo i dati DEFLATE (RFC 1951)" },
                    { label: "Brotli", value: "RFC 7932 (2016) — Content-Encoding: br in HTTP, font WOFF 2.0" },
                    { label: "Browser", value: "Brotli solo dove il browser lo supporta" },
                ],
                diagram:
                    "Le dimensioni del campione compresso una volta e ripetuto 50 volte. Un testo breve cresce persino a causa di intestazione e coda (gzip aggiunge sempre 18 byte), mentre un testo molto ripetitivo si riduce parecchio. I formati che questo browser non supporta sono vuoti.",
                how: [
                    {
                        title: "Trovare le ripetizioni",
                        text: "Quando torna una sequenza di byte già vista, si scrive come «copia tanti byte da tanti byte indietro».",
                    },
                    {
                        title: "Codici brevi per ciò che è frequente",
                        text: "I byte e le istruzioni di copia frequenti ricevono sequenze di bit brevi, quelli rari sequenze lunghe (codifica di Huffman).",
                    },
                    {
                        title: "Intestazione e coda",
                        text: "gzip mette davanti 10 byte che iniziano con 1f 8b, e dietro CRC-32 e la dimensione originale, 8 byte. zlib aggiunge 2 byte davanti e Adler-32, 4 byte, dietro; deflate grezzo non aggiunge nulla. Le dimensioni di 34, 22 e 16 byte del campione sono esattamente questa differenza.",
                    },
                    {
                        title: "Tornare indietro",
                        text: "Se i byte compressi sono danneggiati o troncati, o se li seguono altri byte, viene segnalato un errore.",
                    },
                ],
                compare: {
                    columns: ["Davanti", "Dietro", "Uso"],
                    rows: {
                        gzip: ["10 byte (1f 8b …)", "CRC-32 e dimensione originale, 8 byte", "File .gz, gzip in HTTP"],
                        deflate: ["2 byte", "Adler-32, 4 byte", "deflate in HTTP, deflate in CompressionStream"],
                        "deflate-raw": ["Nessuno", "Nessuno", "Dentro i file ZIP, richieste SAML"],
                        brotli: ["Nessuno", "Nessuno", "br in HTTP, font WOFF 2.0"],
                    },
                },
                uses: "Documenti inviati dai server web (Content-Encoding in HTTP), file .gz e .zip, e valori come SAML che vengono compressi, poi passano per Base64 e la codifica URL per viaggiare in un URL.",
                pitfalls: [
                    "I dati brevi crescono quando vengono compressi, come nella prima riga dello schema qui sopra.",
                    "Il nome «deflate» indica due cose. Il deflate di HTTP e di CompressionStream è la forma con intestazione zlib, mentre deflate grezzo non ha intestazione. Non si leggono a vicenda.",
                    "I byte compressi non sono testo. Copiati come testo si danneggiano, quindi passano per una codifica come Base64.",
                    "Il supporto di Brotli varia da browser a browser. Dove questo browser non lo supporta, lo strumento mostra «Questo browser non lo supporta».",
                ],
                notes: {
                    gzip: "RFC 1952. Il risultato inizia con 1f 8b.",
                    deflate: "La forma zlib della RFC 1950, la stessa del deflate in CompressionStream.",
                    "deflate-raw": "Solo i dati DEFLATE della RFC 1951: niente intestazione, niente coda.",
                    brotli: "RFC 7932. Funziona solo dove il browser lo supporta.",
                },
            },
        },
    },
};
