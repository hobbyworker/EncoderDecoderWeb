import type { Explanation } from "./table";

export const fr: Explanation = {
    labels: {
        list: "Pages du guide",
        facts: "En bref",
        diagram: "En images",
        how: "Fonctionnement",
        compare: "Comparaison",
        encoding: "Encodage",
        uses: "Utilisations",
        pitfalls: "Erreurs fréquentes",
        members: "Encodages de cette famille",
        examples:
            "L’exemple sous chaque encodage est l’échantillon ci-dessus, encodé avec les options par défaut. Les encodages qui travaillent sur des octets transforment d’abord le texte en octets UTF-8. Le schéma et les exemples sont calculés directement sur cette page.",
        bytes: "Octets : {size} — affichés en hexadécimal",
        useIt: "Afficher dans l’onglet Encoder",
        kinds: {
            bytes: "Travaille sur les octets",
            text: "Travaille sur les caractères",
            compression: "Compression",
        },
        drawing: {
            sample: "Échantillon",
            bytes: "Octets",
            bits: "Bits",
            groups: "Groupes de {width} bits",
            value: "Valeur",
            letter: "Caractère",
            block: "Bloc {index} sur {total}",
            skipped: "Blocs intermédiaires omis, traités de la même façon : {count}",
            filled: "Bits complétés par 0",
            padding: "Caractère de remplissage",
            parts: {
                hrp: "Partie lisible par l’humain",
                separator: "Séparateur",
                data: "Données",
                checksum: "Somme de contrôle",
                header: "Ligne begin",
                length: "Caractère de longueur",
                end: "Lignes de fin",
            },
            whole: "Tous les octets ({count})",
            first: "Les 4 premiers octets",
            number: "Sous forme d’un seul nombre (décimal)",
            digits: "Chiffres en base {base} et leurs caractères",
            char: "Caractère",
            codepoint: "Point de code",
            utf8: "Octets UTF-8",
            unchanged: "Caractères qu’aucun encodage ne change",
            failed: "Impossible à écrire",
            basic: "Caractères ASCII",
            others: "Autres caractères",
            delimiter: "Délimiteur",
            tail: "Positions et valeurs des autres caractères",
            prefix: "Préfixe IDNA",
            input: "Avant compression",
            once: "Échantillon une fois — {size} octets",
            repeated: "Échantillon répété {count} fois — {size} octets",
            size: "{size} octets",
            unsupported: "Ce navigateur ne le permet pas",
        },
    },
    overview: {
        title: "Ce qu’est l’encodage",
        intro: [
            "L’encodage écrit des données sous une autre forme, selon des règles fixes. Ces règles sont publiques : n’importe qui peut revenir en arrière (décoder). L’encodage ne cache et ne protège rien — un mot de passe ou un jeton converti en Base64 n’est pas protégé.",
            "L’encodage est nécessaire parce que chaque endroit où passent les données n’accepte que certains caractères. Une URL ne peut pas contenir d’espaces ni de lettres coréennes tels quels, le HTML lit < comme le début d’une balise, et l’e-mail d’autrefois ne transporte que des caractères 7 bits. L’encodage emballe les données pour qu’elles puissent passer par ces endroits, et le destinataire les décode pour retrouver les données d’origine.",
        ],
        kindsTitle: "Trois types",
        kinds: {
            bytes: "Base64, l’hexadécimal, l’encodage URL et Quoted-Printable travaillent sur des octets. Le texte saisi est d’abord transformé en octets selon un jeu de caractères, puis ces octets sont encodés. Un autre jeu de caractères donne donc un autre résultat — la lettre coréenne « 안 » fait trois octets en UTF-8, EC 95 88, et deux en EUC-KR, BE C8. Le décodage donne lui aussi des octets, qui ne sont pas forcément du texte (une image, des données compressées).",
            text: "Les entités HTML, les échappements de chaînes des langages de programmation, Punycode et les points de code travaillent sur des caractères. Ils écrivent les caractères sous une autre forme sans passer par les octets, donc le jeu de caractères n’a pas d’importance — « 안 » (U+C548) peut s’écrire &#xC548; ou &#50504; en HTML, et \\uC548 dans une chaîne JSON.",
            compression:
                "gzip, deflate et Brotli réduisent des octets en moins d’octets. Le résultat est fait d’octets, pas de texte : pour le transporter là où seul le texte passe, il faut encore un encodage comme Base64.",
        },
        adviceTitle: "Lequel utiliser",
        advice: {
            url: {
                title: "Mettre du texte dans une partie d’une URL",
                text: "Le texte placé dans une URL, comme un terme de recherche ou la valeur d’un paramètre, passe par l’encodage URL. Les espaces, les lettres coréennes et les caractères qui ont un sens dans une URL, comme & = ? /, deviennent %XX.",
            },
            binary: {
                title: "Transporter du binaire là où seul le texte passe",
                text: "Pour mettre du binaire, comme une image ou une clé, dans du JSON, du XML, un e-mail ou un fichier de configuration, on choisit généralement Base64. La taille passe à environ 4/3.",
            },
            address: {
                title: "Mettre du binaire dans une URL ou un nom de fichier",
                text: "Base64URL, qui utilise - et _ au lieu de + et /, s’insère tel quel dans les URL et les noms de fichiers. JWT utilise cette forme.",
            },
            html: {
                title: "Afficher du texte tel quel en HTML",
                text: 'Les caractères comme < > & " convertis en entités HTML s’affichent tels quels au lieu d’être lus comme des balises.',
            },
            code: {
                title: "Mettre du texte dans une chaîne, en code ou en JSON",
                text: "Les guillemets, les barres obliques inverses et les sauts de ligne s’écrivent avec les échappements du langage. Les règles varient un peu d’un langage à l’autre : choisissez celui dans lequel vous écrivez.",
            },
            people: {
                title: "Lire et comparer des octets",
                text: "L’hexadécimal écrit chaque octet avec deux caractères, faciles à lire et à comparer. Un dump hexadécimal affiche en plus les décalages et les caractères.",
            },
            size: {
                title: "Réduire la taille des données",
                text: "La compression est la plus efficace sur des données longues et très répétitives. Un texte court peut même grossir à cause de l’en-tête. Le résultat est fait d’octets : pour l’envoyer comme texte, on le fait passer par Base64.",
            },
        },
        notTitle: "Ce qui n’est pas de l’encodage",
        not: [
            "Un hachage (comme SHA-256) produit une empreinte des données. On ne peut pas revenir de l’empreinte aux données : il n’y a donc pas de décodage.",
            "Le chiffrement transforme les données pour que seul le détenteur de la clé puisse revenir en arrière. L’encodage, lui, n’importe qui peut le défaire, sans clé.",
        ],
    },
    families: {
        base64: {
            title: "Base64",
            text: {
                summary: [
                    "Base64 écrit des octets avec 64 caractères : A–Z, a–z, 0–9, + et /. Il permet de faire passer n’importe quels octets là où seul le texte passe — e-mail, JSON, URL — et c’est l’encodage d’octets le plus utilisé. Sa norme est la RFC 4648.",
                    "64 vaut 2⁶ : chaque caractère porte donc exactement 6 bits. Trois octets (24 bits) deviennent quatre caractères, et la taille passe à environ 4/3.",
                ],
                facts: [
                    { label: "Caractères", value: "64 caractères A–Z · a–z · 0–9 · + · /, remplissage =" },
                    { label: "Blocs", value: "3 octets (24 bits) → 4 caractères" },
                    { label: "Taille", value: "n octets → 4 × ⌈n ÷ 3⌉ caractères, environ 1,33×" },
                    { label: "Norme", value: "RFC 4648 (2006)" },
                ],
                diagram:
                    "Le premier et le dernier des blocs de 3 octets formés par les octets UTF-8 de l’échantillon. Les 24 bits sont découpés en quatre groupes de 6, et chaque valeur (0–63) désigne un caractère. Quand le dernier bloc compte moins de 3 octets, des bits 0 sont ajoutés (hachurés) pour former les caractères, et = complète jusqu’à quatre.",
                how: [
                    {
                        title: "Prendre 3 octets à la fois",
                        text: "Regrouper les octets par trois (24 bits) depuis le début.",
                    },
                    {
                        title: "Découper en 6 bits",
                        text: "Découper les 24 bits en quatre groupes de 6. Six bits forment un nombre de 0 à 63.",
                    },
                    {
                        title: "Transformer en caractères",
                        text: "0–25 deviennent A–Z, 26–51 a–z, 52–61 0–9, 62 + et 63 /. Exemple : foo donne 66 6F 6F → 011001 100110 111101 101111 → 25 · 38 · 61 · 47 → Zm9v.",
                    },
                    {
                        title: "Compléter la fin",
                        text: "Si le dernier bloc fait 1 octet, == suit deux caractères ; s’il fait 2 octets, = suit trois caractères, pour arriver à quatre. f donne Zg==, fo donne Zm8=.",
                    },
                    {
                        title: "Couper les lignes",
                        text: "L’e-mail (MIME) limite les lignes à 76 caractères (RFC 2045), et les fichiers de certificats et de clés (PEM) passent à la ligne tous les 64 caractères (RFC 7468). L’option « Longueur de ligne » règle cela. Le décodage ignore les sauts de ligne et les espaces.",
                    },
                ],
                compare: {
                    columns: ["Caractères 62 · 63", "Remplissage =", "Préfixe"],
                    rows: {
                        base64: ["+ /", "Ajouté", "Aucun"],
                        base64url: ["- _", "Omis par défaut", "Aucun"],
                        "data-uri": ["+ /", "Ajouté", "data:…;base64,"],
                        "basic-auth": ["+ /", "Ajouté", "Basic"],
                    },
                },
                uses: "Pièces jointes d’e-mail (MIME), certificats et clés (PEM), images insérées directement dans du HTML ou du CSS (URI data:), authentification HTTP Basic, JWT (Base64URL), et binaire dans du JSON ou des fichiers de configuration.",
                pitfalls: [
                    "Base64 n’est pas un chiffrement. Le nom d’utilisateur et le mot de passe de l’authentification Basic sont seulement écrits en Base64 : n’importe qui peut les lire. Envoyez-les uniquement via HTTPS.",
                    "Base64 et Base64URL ne diffèrent que par les caractères 62 et 63 (+ / et - _). Une forme passée au décodeur de l’autre échoue sur ce caractère.",
                    "Le = final est un remplissage qui ajuste la longueur. Base64URL l’omet souvent (JWT aussi). Cet outil le lit avec ou sans =.",
                    "Le Base64 d’un texte dépend du jeu de caractères. « 안녕 » (« salut » en coréen) donne 7JWI64WV en UTF-8 et vsiz5w== en EUC-KR. Si le texte décodé paraît illisible, essayez un autre jeu de caractères.",
                    "La fonction btoa() du navigateur lève une erreur sur les caractères hors Latin-1 (comme les lettres coréennes). Il faut d’abord transformer le texte en octets UTF-8.",
                ],
                notes: {
                    base64: "L’alphabet standard de la RFC 4648 §4. Ajoute le remplissage = et permet de choisir une longueur de ligne (76 caractères pour MIME, 64 pour PEM).",
                    base64url:
                        "RFC 4648 §5. Utilise - _ au lieu de + / pour s’insérer tel quel dans les URL et les noms de fichiers. Le remplissage est omis par défaut.",
                    "data-uri":
                        "RFC 2397. Met un fichier entier dans une seule URL, sous la forme data:…;base64,…. S’insère directement dans le <img src> du HTML ou dans du CSS.",
                    "basic-auth":
                        "RFC 7617. L’en-tête d’authentification HTTP qui écrit user:password en Base64. Convertit tel quel en Base64 le texte saisi et ajoute Basic devant.",
                },
            },
        },
        base32: {
            title: "Base32",
            text: {
                summary: [
                    "Base32 écrit des octets avec 32 caractères. L’alphabet standard ne contient que les majuscules A–Z et les chiffres 2–7 : il résiste donc aux endroits qui ignorent la casse, et il est plus facile que Base64 à lire à voix haute ou à recopier. En contrepartie, chaque caractère ne porte que 5 bits, et le résultat est environ 1,6 fois plus long que l’original.",
                    "La RFC 4648 définit l’alphabet standard (§6) et Base32hex (§7), qui commence par 0–9 pour que le tri des résultats conserve l’ordre des octets d’origine. Crockford Base32 et z-base-32, qui évitent les caractères faciles à confondre, sont des variantes conçues à part pour les humains.",
                ],
                facts: [
                    { label: "Caractères", value: "32 caractères A–Z · 2–7, remplissage =" },
                    { label: "Blocs", value: "5 octets (40 bits) → 8 caractères" },
                    { label: "Taille", value: "n octets → 8 × ⌈n ÷ 5⌉ caractères, environ 1,6×" },
                    { label: "Casse", value: "Ignorée à la lecture" },
                    { label: "Norme", value: "RFC 4648 §6 · §7 (2006)" },
                ],
                diagram:
                    "Le premier et le dernier des blocs de 5 octets formés par les octets de l’échantillon. Les 40 bits sont découpés en huit groupes de 5, et chaque valeur (0–31) désigne un caractère. Quand le dernier bloc est incomplet, des bits 0 sont ajoutés pour former les caractères, et = complète jusqu’à huit.",
                how: [
                    {
                        title: "Prendre 5 octets à la fois",
                        text: "40 est le plus petit nombre divisible à la fois par 8 et par 5 : 5 octets donnent donc exactement huit caractères.",
                    },
                    {
                        title: "Découper en 5 bits",
                        text: "Découper les 40 bits en huit groupes de 5. Cinq bits forment un nombre de 0 à 31.",
                    },
                    {
                        title: "Transformer en caractères",
                        text: "L’alphabet standard écrit 0–25 en A–Z et 26–31 en 2–7. Base32hex écrit 0–9 en 0–9 et 10–31 en A–V.",
                    },
                    {
                        title: "Compléter la fin",
                        text: "Si le dernier bloc fait 1, 2, 3 ou 4 octets, 6, 4, 3 ou 1 = suivent 2, 4, 5 ou 7 caractères, pour arriver à huit. f donne MY======.",
                    },
                    {
                        title: "À la lecture",
                        text: "Majuscules et minuscules sont équivalentes, et les espaces et les sauts de ligne sont ignorés. La lecture fonctionne aussi sans =.",
                    },
                ],
                compare: {
                    columns: ["Caractères", "Remplissage", "Différence"],
                    rows: {
                        base32: ["A–Z 2–7", "=", "Standard"],
                        base32hex: ["0–9 A–V", "=", "Les résultats triés conservent l’ordre des octets d’origine"],
                        "base32-crockford": [
                            "0–9 et A–Z sans I L O U",
                            "Aucun",
                            "Lit O comme 0, I et L comme 1, et ignore -",
                        ],
                        zbase32: [
                            "Minuscules et chiffres sans 0 l v 2",
                            "Aucun",
                            "Réordonné pour que les caractères faciles à lire occupent les positions les plus fréquentes",
                        ],
                    },
                },
                uses: "Les clés secrètes saisies dans les applications d’authentification à deux facteurs (OTP) — le secret d’une URI otpauth:// est en Base32. Les enregistrements NSEC3 de DNSSEC (Base32hex), les noms de fichiers où la casse est ignorée, les codes que l’on lit à voix haute ou que l’on recopie.",
                pitfalls: [
                    "Base32 et Base32hex ont des alphabets différents et ne se lisent pas l’un l’autre. Les mêmes octets donnent 5SKY… et TIAO… (voir les exemples ci-dessous).",
                    "Les clés secrètes OTP s’écrivent sans = (le format d’URI de clé de Google Authenticator dit de l’omettre). Beaucoup d’applications les affichent par groupes de quatre — cet outil ignore les espaces et les lit sans =.",
                    "Cet outil n’ajoute ni ne lit les caractères de contrôle de Crockford Base32 (* ~ $ = U).",
                    "z-base-32 n’utilise que des minuscules. Écrit en majuscules, il ne peut pas être lu.",
                ],
                notes: {
                    base32: "L’alphabet standard de la RFC 4648 §6. Ajoute le remplissage =, que « Remplissage (=) » permet d’omettre.",
                    base32hex:
                        "RFC 4648 §7. Utilise 0–9 et A–V : les résultats triés conservent l’ordre des octets d’origine.",
                    "base32-crockford":
                        "L’alphabet de Douglas Crockford. Exclut I L O U ; lit O comme 0, I et L comme 1, et ignore les traits d’union (-). Pas de remplissage.",
                    zbase32:
                        "Un alphabet conçu par Zooko O'Whielacronx pour être facile à lire par les humains (2002). Exclut 0 l v 2 et s’écrit en minuscules. Pas de remplissage.",
                },
            },
        },
        radix: {
            title: "Base58 · Base62 · Base36",
            text: {
                summary: [
                    "Cette famille lit tous les octets comme un seul grand nombre et l’écrit en base 58, 62 ou 36. Contrairement à Base64 et Base32, qui découpent 3 ou 5 octets à la fois, elle n’a pas de blocs, donc pas de remplissage, et le résultat ne contient que des chiffres et des lettres — un double-clic sélectionne tout, et il s’insère tel quel dans les URL et les noms de fichiers.",
                    "Base58 est ce que Bitcoin utilise pour écrire ses adresses ; il exclut + / et les caractères faciles à confondre — 0 (zéro), O (o majuscule), I (i majuscule), l (L minuscule). Base58Check ajoute à la fin une valeur de contrôle de 4 octets pour détecter les erreurs de recopie. Base62 et Base36 n’ont pas de norme : l’ordre de leurs caractères peut varier d’un programme à l’autre.",
                ],
                facts: [
                    { label: "Unité", value: "L’entrée entière forme un seul nombre" },
                    { label: "Taille", value: "Base58 environ 1,37× · Base62 environ 1,34× · Base36 environ 1,55×" },
                    {
                        label: "Octets nuls de tête",
                        value: "Un premier caractère chacun (1 en Base58, 0 en Base62 et Base36)",
                    },
                    {
                        label: "Valeur de contrôle",
                        value: "Base58Check uniquement — les 4 premiers octets de SHA-256 appliqué deux fois",
                    },
                    { label: "Norme", value: "L’implémentation de Bitcoin pour Base58, aucune pour Base62 et Base36" },
                ],
                diagram:
                    "Le Base58 de l’échantillon : tous ses octets lus comme un seul nombre, divisé par 58 encore et encore, et les restes écrits comme chiffres en base 58. La valeur de chaque chiffre (0–57) est une position dans l’alphabet 123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz, et le caractère qui s’y trouve est le résultat — la valeur 0 donne 1, la valeur 57 donne z.",
                how: [
                    {
                        title: "Lire comme un seul nombre",
                        text: "Traiter les octets comme les chiffres d’un nombre en base 256 et les réunir en un seul nombre. n octets donnent un nombre de 8n bits.",
                    },
                    {
                        title: "Changer de base",
                        text: "En divisant ce nombre par 58 (ou 62, 36) encore et encore et en recueillant les restes, on obtient ses chiffres dans cette base. Comme toute l’entrée est divisée à chaque fois, le temps croît avec le carré de la longueur — cet outil accepte jusqu’à 8192 octets.",
                    },
                    {
                        title: "Transformer en caractères",
                        text: "Chaque chiffre s’écrit avec le caractère situé à cette position dans l’alphabet. L’alphabet Base58 de Bitcoin est 1–9, puis les majuscules sans I ni O, puis les minuscules sans l.",
                    },
                    {
                        title: "Conserver les octets nuls de tête",
                        text: "Une fois transformés en nombre, les octets nuls de tête disparaissent (comme 007 et 7 sont le même nombre). Chaque octet nul de tête reçoit donc son propre premier caractère de l’alphabet — 00 00 61 62 63 donne 11ZiCa en Base58.",
                    },
                    {
                        title: "Ajouter la valeur de contrôle (Base58Check)",
                        text: "Ajouter aux octets les 4 premiers octets de SHA-256 appliqué deux fois, puis écrire le tout en Base58. La lecture la recalcule et signale une erreur de somme de contrôle si elle ne correspond pas.",
                    },
                ],
                compare: {
                    columns: ["Base", "Alphabet", "Norme"],
                    rows: {
                        base58: [
                            "58",
                            "1–9 A–Z a–z sans 0 O I l (ordres Flickr et Ripple aussi, dans « Alphabet »)",
                            "Bitcoin",
                        ],
                        base58check: [
                            "58",
                            "Identique à Base58, avec une valeur de contrôle de 4 octets à la fin",
                            "Bitcoin",
                        ],
                        base36: ["36", "0–9 a–z (s’écrit aussi en majuscules)", "Aucune"],
                        base62: ["62", "0–9 A–Z a–z", "Aucune"],
                        "base-custom": ["Le nombre de caractères fournis", "Le vôtre — A–Z par défaut", "Aucune"],
                    },
                },
                uses: "Les anciennes adresses Bitcoin sont en Base58 avec une valeur de contrôle de SHA-256 appliqué deux fois (comme les décrit BIP 173). Base62 et Base36 servent aux identifiants courts, aux clés et aux liens courts qui ne doivent contenir que des lettres et des chiffres.",
                pitfalls: [
                    "Même nom, alphabet différent : résultat différent. Base58 a les alphabets Bitcoin, Flickr et Ripple, et Base62 et Base36 n’ont pas de norme : leur ordre peut différer de celui d’autres programmes.",
                    "Écrire à part les octets nuls de tête est la règle de Bitcoin et de la bibliothèque base-x. Un programme qui se contente de changer la base d’un grand nombre perd les octets nuls de tête.",
                    "La longueur du résultat ne se déduit pas de la seule longueur de l’entrée. Avec le même nombre d’octets, un nombre plus petit peut donner un caractère de moins.",
                    "Majuscules et minuscules sont distinctes, ce qui rend la recopie et la lecture à voix haute difficiles. C’est l’une des raisons pour lesquelles Bitcoin est passé à Bech32 (BIP 173) pour ses nouvelles adresses.",
                    "Il ne convient pas aux données longues. Comme toute l’entrée est divisée à chaque fois, il ralentit avec le carré de la longueur.",
                ],
                notes: {
                    base58: "L’alphabet de Bitcoin. « Alphabet » permet de choisir l’alphabet Flickr ou Ripple.",
                    base58check:
                        "Ajoute aux octets les 4 premiers octets de SHA-256 appliqué deux fois et écrit le tout en Base58. Aucun octet de version n’est ajouté — la valeur de contrôle s’ajoute aux octets tels quels.",
                    base36: "0–9 et a–z. « Casse » permet de l’écrire en majuscules ; la lecture ignore la casse.",
                    base62: "Dans l’ordre 0–9, A–Z, a–z. La casse compte.",
                    "base-custom":
                        "Vous saisissez l’alphabet. Son nombre de caractères est la base — l’alphabet par défaut A–Z donne la base 26.",
                },
            },
        },
        base85: {
            title: "Base85 · basE91 · Base45",
            text: {
                summary: [
                    "Cette famille regroupe les octets en blocs de taille fixe, lit chaque bloc comme un nombre et l’écrit avec quelques chiffres en base 85, 91 ou 45. Quatre octets (2³² valeurs) tiennent dans cinq chiffres en base 85 (85⁵ valeurs, plus que 2³²) : Base85 écrit donc 4 octets avec cinq caractères — 1,25×, moins que le 1,33× de Base64.",
                    "Ascii85 vient du programme btoa et sert dans PostScript et PDF ; Z85 est la forme de ZeroMQ, aux caractères changés pour tenir dans les chaînes du code ; et l’alphabet de la RFC 1924 est le Base85 qu’utilisent git et Python. basE91 écrit 13 ou 14 bits à la fois avec deux chiffres en base 91 pour gagner de la place, et Base45 écrit 2 octets avec trois des 45 caractères du mode alphanumérique des codes QR.",
                ],
                facts: [
                    {
                        label: "Blocs",
                        value: "Ascii85 · Z85 · RFC 1924 : 4 octets → 5 caractères / Base45 : 2 octets → 3 caractères / basE91 : 13 ou 14 bits → 2 caractères",
                    },
                    { label: "Taille", value: "Base85 1,25× · basE91 1,14–1,23× · Base45 1,5×" },
                    {
                        label: "Caractères Ascii85",
                        value: "De ! (33) à u (117), quatre octets nuls en z, <~ ~> autour",
                    },
                    {
                        label: "Norme",
                        value: "RFC 9285 pour Base45, ZeroMQ RFC 32 pour Z85, implémentations pour les autres",
                    },
                ],
                diagram:
                    "L’Ascii85 des 4 premiers octets de l’échantillon, lus comme un nombre de 32 bits et écrits avec cinq chiffres en base 85. Ascii85 écrit la valeur d d’un chiffre comme le caractère de code 33 + d — la valeur 76 donne m, de code 109. Les autres octets suivent 4 par 4 de la même façon, et le tout est entouré de <~ et ~>.",
                how: [
                    {
                        title: "Prendre 4 octets à la fois",
                        text: "Regrouper les octets par quatre et lire chaque groupe comme un nombre de 0 à 4294967295.",
                    },
                    {
                        title: "Cinq chiffres en base 85",
                        text: "Diviser ce nombre par 85 quatre fois pour obtenir cinq chiffres. 85⁵ est plus grand que 2³², donc cinq chiffres suffisent pour écrire n’importe quels 4 octets.",
                    },
                    {
                        title: "Transformer en caractères",
                        text: "Ascii85 écrit la valeur d comme le caractère de code 33 + d (de ! à u) ; Z85 et la RFC 1924 utilisent leurs propres alphabets. Ascii85 abrège 4 octets nuls en un seul caractère z.",
                    },
                    {
                        title: "Le dernier bloc",
                        text: "S’il compte moins de 4 octets, on le complète par des 0 pour le calcul, et pour k octets on n’écrit que k + 1 caractères. Z85 ne le fait pas et n’accepte que des multiples de 4 octets.",
                    },
                    {
                        title: "Base45",
                        text: "Lire 2 octets comme un nombre de 0 à 65535 et l’écrire avec trois chiffres en base 45, le chiffre de poids faible d’abord. Un dernier octet isolé donne deux chiffres (RFC 9285 §4).",
                    },
                    {
                        title: "basE91",
                        text: "Accumuler les bits ; si la valeur sur 13 bits dépasse 88, prendre 13 bits, sinon 14, et les écrire avec deux chiffres en base 91. Comme la quantité prise dépend des données, la longueur du résultat en dépend aussi.",
                    },
                ],
                compare: {
                    columns: ["Blocs", "Taille", "Particularités"],
                    rows: {
                        ascii85: [
                            "4 octets → 5 caractères",
                            "1,25×",
                            "Entouré de <~ ~>, quatre octets nuls en z, utilise \" ' \\ < > &",
                        ],
                        z85: [
                            "4 octets → 5 caractères",
                            "1,25×",
                            "Ni guillemets ni barres obliques inverses, multiples de 4 octets uniquement",
                        ],
                        base85: ["4 octets → 5 caractères", "1,25×", "Alphabet de la RFC 1924 (git, Python)"],
                        base91: ["13 ou 14 bits → 2 caractères", "1,14–1,23×", "91 caractères, sans - \\ '"],
                        base45: [
                            "2 octets → 3 caractères",
                            "1,5×",
                            "Les 45 caractères du mode alphanumérique QR (espace compris)",
                        ],
                    },
                },
                uses: "Le binaire dans les PDF et PostScript (Ascii85), les correctifs binaires de git (alphabet de la RFC 1924) et les codes QR du certificat COVID numérique de l’UE (Base45 — les données compressées sont écrites en Base45 puis mises dans le code QR).",
                pitfalls: [
                    "Le nom Base85 recouvre plusieurs formes. Ascii85, Z85 et RFC 1924 écrivent les mêmes octets avec des caractères différents et ne se lisent pas entre elles — les trois exemples ci-dessous diffèrent aussi.",
                    "Z85 n’accepte que des multiples de 4 octets. C’est à celui qui écrit d’ajuster la longueur (ZeroMQ RFC 32). L’échantillon fait 14 octets : l’exemple Z85 échoue donc.",
                    "Les caractères d’Ascii85 incluent \" ' \\ < > & : pour le mettre dans du JSON, du XML ou une chaîne de code, il faut encore un échappement. C’est pour cela qu’est né Z85.",
                    "Les résultats Base45 peuvent contenir des espaces et des % (l’exemple ci-dessous en contient). Hors des codes QR, et surtout dans les URL, il ne convient pas.",
                    "basE91 n’a pas de valeurs de test officielles et peu d’implémentations. Vérifiez que l’autre programme sait le lire avant d’échanger des données.",
                ],
                notes: {
                    ascii85:
                        "4 octets en cinq caractères. 85 caractères de ! à u, quatre octets nuls en z. Désactivez « Entourer de <~ ~> » pour l’écrire sans les marqueurs.",
                    z85: "ZeroMQ RFC 32. Ses caractères ont été choisis pour aller entre guillemets dans du code. N’encode que des multiples de 4 octets.",
                    base85: "Écrit 4 octets à la fois avec l’alphabet de la RFC 1924 (0–9 A–Z a–z et 23 symboles). Identique à b85encode de Python. La RFC 1924 elle-même, publiée le 1er avril 1996, décrit une façon d’écrire une adresse IPv6 comme un nombre de 128 bits.",
                    base91: "Le basE91 de Joachim Henke. Utilise 91 des 94 caractères ASCII imprimables, sans - \\ '.",
                    base45: "RFC 9285. Écrit 2 octets avec trois des 45 caractères du mode alphanumérique des codes QR (0–9 A–Z espace $ % * + - . / :).",
                },
            },
        },
        bech32: {
            title: "Bech32",
            text: {
                summary: [
                    "Bech32 a été conçu pour écrire les adresses SegWit de Bitcoin (celles qui commencent par bc1). Il se compose d’une partie lisible par l’humain (hrp), du séparateur 1, des données, où les octets sont écrits 5 bits à la fois, et d’une somme de contrôle de six caractères. Il ne mélange jamais la casse et n’utilise que 32 caractères, sans ceux qui se confondent facilement : il est donc facile à recopier, et la somme de contrôle détecte les erreurs de recopie.",
                    "Bech32m est une révision qui ne change qu’une constante à la fin du calcul de la somme de contrôle (BIP 350). Bech32 a une faiblesse : quand le dernier caractère est p, insérer ou supprimer un q juste avant passe encore la somme de contrôle. Les adresses SegWit de version 1 et plus s’écrivent donc en Bech32m.",
                ],
                facts: [
                    {
                        label: "Forme",
                        value: "Partie lisible par l’humain + 1 + données + somme de contrôle de six caractères",
                    },
                    {
                        label: "Caractères",
                        value: "qpzry9x8gf2tvdw0s3jn54khce6mua7l — 32 caractères, 0–9 a–z sans 1 b i o",
                    },
                    { label: "Longueur", value: "90 caractères au plus au total" },
                    { label: "Casse", value: "Tout en minuscules ou tout en majuscules — un mélange n’est pas valide" },
                    { label: "Somme de contrôle", value: "Détecte toujours jusqu’à quatre caractères erronés" },
                    { label: "Norme", value: "BIP 173 · BIP 350" },
                ],
                diagram:
                    "Le Bech32 de l’échantillon, avec la partie lisible par l’humain « data ». En haut, le résultat découpé en ses parties ; en bas, comment la partie données vient des octets — les octets mis bout à bout et coupés tous les 5 bits, chaque valeur (0–31) écrite avec un caractère de l’alphabet Bech32. Les bits restants sont complétés par des 0 pour former un dernier caractère, et il n’y a pas de remplissage.",
                how: [
                    {
                        title: "Couper tous les 5 bits",
                        text: "Mettre les octets bout à bout et les couper tous les 5 bits depuis le début. Les bits restants sont complétés par des 0. L’ordre des bits est le même qu’en Base32 ; seul l’alphabet change.",
                    },
                    {
                        title: "Transformer en caractères",
                        text: "Écrire chaque valeur de 0 à 31 avec le caractère situé à cette position dans qpzry9x8gf2tvdw0s3jn54khce6mua7l. La valeur 0 donne q.",
                    },
                    {
                        title: "Ajouter la somme de contrôle",
                        text: "Calculer une somme de contrôle de code BCH sur la partie lisible par l’humain et les données, et ajouter six caractères. Bech32m applique à la fin un XOR avec la constante 0x2bc830a3 au lieu de 1.",
                    },
                    {
                        title: "Ajouter le début",
                        text: "Placer devant la partie lisible par l’humain (bc ou tb pour Bitcoin) et le séparateur 1. La partie lisible par l’humain peut elle aussi contenir des 1 : la lecture prend donc le dernier 1 comme séparateur.",
                    },
                ],
                compare: {
                    columns: ["Constante de la somme de contrôle", "Utilisation"],
                    rows: {
                        bech32: ["1", "Adresses SegWit de version 0 (bc1q…)"],
                        bech32m: ["0x2bc830a3", "Adresses SegWit de version 1 et plus"],
                    },
                },
                uses: "Les adresses SegWit de Bitcoin. Quand il décode une adresse Bitcoin dont la partie lisible par l’humain est bc, tb ou bcrt, cet outil affiche à part la version de témoin.",
                pitfalls: [
                    "Bech32 et Bech32m ne diffèrent que par la somme de contrôle. Les mêmes données ne changent que dans leurs six derniers caractères (les deux résultats des exemples ci-dessous), et lire l’un comme l’autre fait échouer la somme de contrôle.",
                    "Les données d’une adresse Bitcoin ne sont pas les octets tels quels. Le premier caractère est la version de témoin (0–16), suivie du programme — cet outil reconnaît cette forme et affiche la version à part.",
                    "Une casse mélangée n’est pas valide. Mis tout en majuscules dans un code QR, il utilise le mode alphanumérique et prend moins de place.",
                    "Au-delà de 90 caractères au total, il ne peut pas être écrit. Avec la partie lisible par l’humain data, les données peuvent faire jusqu’à 49 octets.",
                ],
                notes: {
                    bech32: "BIP 173. « Partie lisible par l’humain » vaut data au départ — pour une adresse Bitcoin, c’est bc.",
                    bech32m:
                        "BIP 350. Seule la constante de la somme de contrôle diffère ; le reste est identique à Bech32.",
                },
            },
        },
        uu: {
            title: "uuencode · xxencode",
            text: {
                summary: [
                    "uuencode est une ancienne façon d’envoyer des fichiers par e-mail ou via les groupes de discussion Usenet. Il transforme les octets en caractères que les systèmes traversés n’abîment pas. Comme Base64, il écrit 3 octets avec quatre caractères de 6 bits, mais chaque caractère a pour code la valeur plus 32, chaque ligne commence par son nombre d’octets, et le tout est entouré d’une ligne begin et d’une ligne end.",
                    "xxencode garde la même structure et ne change que les caractères, en + - 0–9 A–Z a–z, pour qu’ils restent identiques à travers des systèmes aux jeux de caractères différents, comme ASCII et EBCDIC (mainframes IBM). Les deux ont largement cédé la place au Base64 de MIME.",
                ],
                facts: [
                    { label: "Blocs", value: "3 octets → 4 caractères" },
                    {
                        label: "Lignes",
                        value: "Jusqu’à 45 octets (60 caractères) par ligne, précédés d’un caractère de longueur",
                    },
                    {
                        label: "Caractères",
                        value: "uuencode : le caractère de code valeur + 32 (la valeur 0 est `), xxencode : +-0–9A–Za–z",
                    },
                    { label: "Autour", value: "begin 644 nom … ` … end" },
                    { label: "Norme", value: "POSIX pour uuencode, aucune pour xxencode" },
                ],
                diagram:
                    "L’échantillon en uuencode. En haut, les parties du résultat — la ligne begin, le caractère de longueur qui donne le nombre d’octets de la ligne (32 + octets), les données, puis la ligne de zéro octet et la ligne end. En bas, comment naissent les données : 3 octets coupés en quatre groupes de 6 bits, chacun écrit avec le caractère dont le code est la valeur plus 32. Quand le dernier bloc est incomplet, des octets nuls le complètent et les quatre caractères sont écrits ; la valeur 0 s’écrit ` au lieu d’une espace.",
                how: [
                    {
                        title: "Ligne begin",
                        text: "Commencer par une ligne qui donne begin, les permissions (644) et le nom du fichier. Désactivez « Lignes begin et end » pour n’écrire que les lignes de données.",
                    },
                    {
                        title: "45 octets par ligne",
                        text: "Couper les octets en lignes de 45, et commencer chaque ligne par le caractère de son nombre d’octets plus 32. 45 octets donnent M (77) : dans un long fichier, chaque ligne commence donc par M.",
                    },
                    {
                        title: "3 octets en quatre caractères",
                        text: "Couper 3 octets en quatre groupes de 6 bits et écrire chaque valeur (0–63) avec le caractère de code valeur + 32. POSIX permet d’écrire la valeur 0 (une espace) sous la forme `, et cet outil écrit `.",
                    },
                    {
                        title: "Lignes de fin",
                        text: "Après la dernière ligne de données viennent une ligne de zéro octet (un seul `) et la ligne end.",
                    },
                    {
                        title: "xxencode",
                        text: "La même structure, avec l’alphabet +-0123456789A–Za–z. Le caractère de longueur utilise le même alphabet.",
                    },
                ],
                compare: {
                    columns: ["Caractères pour 0–63", "Caractère de longueur d’une ligne de 45 octets"],
                    rows: {
                        uuencode: ['Codes de caractère 32–95 (` ! " # … _), 0 en `', "M"],
                        xxencode: ["+ - 0–9 A–Z a–z", "h"],
                    },
                },
                uses: "Fichiers publiés dans l’e-mail d’autrefois et sur Usenet. Le Base64 de MIME l’a remplacé, mais on le rencontre encore dans de vieilles archives et des outils Unix.",
                pitfalls: [
                    "Les caractères de uuencode comprennent beaucoup de symboles, qui peuvent être abîmés en traversant des systèmes qui convertissent les jeux de caractères (ASCII ↔ EBCDIC). xxencode évite ce problème en n’utilisant que des lettres, des chiffres, + et -.",
                    "uuencode et Base64 découpent les bits de la même façon, mais ont des alphabets différents et ne se lisent pas l’un l’autre. Une ligne begin signale uuencode ou xxencode.",
                    "POSIX a aussi une forme Base64 qui commence par begin-base64. Le uuencode de cet outil n’écrit que l’ancienne forme (begin … end).",
                ],
                notes: {
                    uuencode:
                        "L’algorithme historique de POSIX. La valeur 0 s’écrit `. « Nom du fichier » change le nom sur la ligne begin.",
                    xxencode: "La structure de uuencode avec l’alphabet +-0–9A–Za–z. Il n’a pas de norme.",
                },
            },
        },
        numbers: {
            title: "Hexadécimal · binaire · octal · décimal",
            text: {
                summary: [
                    "La façon la plus simple d’écrire des octets avec des nombres. Un octet est un nombre de 0 à 255 : il faut donc deux chiffres hexadécimaux, huit chiffres binaires, trois chiffres octaux, ou un à trois chiffres décimaux. Plus une notation pour montrer les octets qu’un véritable encodage, elle permet de désigner chaque octet dans le résultat.",
                    "L’hexadécimal (Base16 dans la RFC 4648) est la norme de fait pour écrire des octets. Le dump hexadécimal est la forme de xxd : décalage, hexadécimal et caractères côte à côte, 16 octets par ligne.",
                ],
                facts: [
                    { label: "Hexadécimal", value: "2 caractères par octet (00–ff), 2×" },
                    { label: "Binaire", value: "8 caractères par octet (00000000–11111111)" },
                    { label: "Octal", value: "3 caractères par octet (000–377)" },
                    { label: "Décimal", value: "1–3 caractères par octet (0–255)" },
                    { label: "Dump hexadécimal", value: "16 octets par ligne — décalage · hexadécimal · caractères" },
                ],
                diagram:
                    "Pour chaque caractère de l’échantillon, ses octets UTF-8 écrits de quatre façons. Une lettre coréenne fait 3 octets ; les lettres latines et les symboles, 1 octet. Les deux chiffres hexadécimaux sont les 4 premiers et les 4 derniers bits de l’octet ; le binaire écrit les huit bits tels quels, et l’octal trois bits à la fois (deux pour le premier chiffre).",
                how: [
                    {
                        title: "Des octets comme nombres",
                        text: "Un octet est un nombre de 0 à 255. Seule la base dans laquelle on l’écrit change.",
                    },
                    {
                        title: "Hexadécimal",
                        text: "Les 4 premiers bits et les 4 derniers bits deviennent chacun un caractère 0–9 a–f. Deux chiffres hexadécimaux montrent donc les bits d’un coup d’œil — e vaut 1110 et c vaut 1100, donc ec vaut 11101100.",
                    },
                    {
                        title: "Séparateur",
                        text: "« Séparateur » permet de choisir une espace, un deux-points, 0x ou \\x. La lecture accepte n’importe quel séparateur.",
                    },
                    {
                        title: "Dump hexadécimal",
                        text: "Tous les 16 octets forment une ligne : le décalage (huit chiffres hexadécimaux), l’hexadécimal par paires d’octets, et les octets affichés comme caractères. Les octets qui ne peuvent pas s’afficher comme caractères s’écrivent avec un point (.). Le résultat correspond, caractère pour caractère, à ce qu’écrit xxd.",
                    },
                ],
                compare: {
                    columns: ["Un octet", "« 안 » (EC 95 88 en UTF-8)"],
                    rows: {
                        hex: ["2 caractères", "ec9588"],
                        hexdump: ["2 caractères, avec le décalage et les caractères sur chaque ligne", "ec95 88"],
                        binary: ["8 caractères", "11101100 10010101 10001000"],
                        octal: ["3 caractères", "354 225 210"],
                        decimal: ["1–3 caractères", "236 149 136"],
                    },
                },
                uses: "Écrire des valeurs faites d’octets, comme les hachages et les clés (hexadécimal), examiner le début d’un fichier (dump hexadécimal), voir chaque bit (binaire).",
                pitfalls: [
                    "« 48 » en hexadécimal est un octet (H), pas le nombre 48. En octet décimal, ce même H vaut 72.",
                    "La casse ne compte pas en hexadécimal — EC et ec sont le même octet. « Casse » ne joue qu’à l’écriture.",
                    "L’hexadécimal d’un texte dépend du jeu de caractères. « 안 » donne ec 95 88 en UTF-8 et be c8 en EUC-KR.",
                    "Les octets décimaux prennent 1 à 3 chiffres : écrits avec « Séparateur » réglé sur « Aucun », ils ne peuvent plus être séparés — un texte écrit ainsi ne peut pas être relu.",
                ],
                notes: {
                    hex: "Le Base16 de la RFC 4648 §8. Choisissez « Casse » et « Séparateur » (espace, deux-points, 0x, \\x).",
                    hexdump: "La forme de xxd. Lit aussi ce qu’écrivent hexdump -C, xxd -a et xxd -s.",
                    binary: "Huit chiffres 0 et 1 pour chaque octet.",
                    octal: "Trois chiffres octaux pour chaque octet (000–377).",
                    decimal:
                        "Un nombre de 0 à 255 pour chaque octet. « Séparateur » permet de choisir une espace ou une virgule.",
                },
            },
        },
        codepoints: {
            title: "Points de code",
            text: {
                summary: [
                    "Unicode donne un numéro à chaque caractère du monde. Ce numéro est le point de code, écrit U+ suivi d’au moins quatre chiffres hexadécimaux — « 안 » est U+C548 et 😀 est U+1F600. Un point de code est le numéro d’un caractère, pas des octets : le jeu de caractères n’a donc pas d’importance.",
                    "UTF-8 et UTF-16 sont des façons de stocker ce numéro en octets. UTF-8 utilise 1 à 4 octets selon la taille du nombre ; UTF-16 utilise une unité de 2 octets (jusqu’à U+FFFF) ou deux, qui forment une paire de substitution. Les échappements \\u de JavaScript et de Java écrivent des unités UTF-16 : 😀 en devient deux, \\uD83D\\uDE00.",
                ],
                facts: [
                    { label: "Plage", value: "U+0000 – U+10FFFF" },
                    { label: "Notation U+", value: "Hexadécimal en majuscules, quatre chiffres ou plus" },
                    { label: "UTF-8", value: "1 octet jusqu’à U+007F, 2 jusqu’à U+07FF, 3 jusqu’à U+FFFF, 4 au-delà" },
                    {
                        label: "UTF-16",
                        value: "2 octets jusqu’à U+FFFF, une paire de substitution de 4 octets au-delà",
                    },
                ],
                diagram:
                    "Pour chaque caractère de l’échantillon, côte à côte : son point de code, ses octets UTF-8, son point de code en décimal et son échappement JavaScript. Une lettre coréenne fait 3 octets en UTF-8 mais un seul nombre comme point de code. 😀, au-delà de U+FFFF, fait 4 octets en UTF-8 et une paire de substitution en JavaScript.",
                how: [
                    {
                        title: "Des caractères aux nombres",
                        text: "Trouver le numéro de chaque caractère dans la table Unicode. « 안 » porte le numéro 50504, C548 en hexadécimal.",
                    },
                    {
                        title: "Notation U+",
                        text: "Écrire le numéro en hexadécimal, avec des zéros devant jusqu’à quatre chiffres — la virgule est U+002C. « Casse » permet de choisir les minuscules.",
                    },
                    {
                        title: "Notation décimale",
                        text: "Écrire le même numéro en décimal. Le &#50504; du HTML, c’est ce numéro.",
                    },
                    {
                        title: "Séparateur",
                        text: "Les caractères sont séparés par des espaces. En décimal, on peut choisir « Séparer par des virgules ».",
                    },
                ],
                compare: {
                    columns: ["« 안 »", "« 😀 »", "Utilisation"],
                    rows: {
                        codepoints: ["U+C548", "U+1F600", "Tables Unicode, documents"],
                        "decimal-codepoints": ["50504", "128512", "Références décimales en HTML, programmes"],
                    },
                },
                uses: "Savoir ce qu’est un caractère — repérer les caractères invisibles (U+200B espace sans chasse, U+00A0 espace insécable) ou distinguer des caractères qui se ressemblent. Désigner précisément un caractère dans un document.",
                pitfalls: [
                    "Un point de code et des octets UTF-8 sont des nombres différents. « 안 » est U+C548, mais ses octets UTF-8 sont EC 95 88 — les confondre et écrire \\xC5\\x48 donne un autre caractère.",
                    "En JavaScript et en Java, la longueur d’une chaîne compte les unités UTF-16. 😀 est un seul caractère mais a une longueur de 2.",
                    "Ce qui ressemble à un seul caractère peut être plusieurs points de code. « é » peut être le seul U+00E9, ou un e suivi de l’accent combinant U+0301.",
                ],
                notes: {
                    codepoints:
                        "Écrit chaque caractère sous la forme U+XXXX. « Casse » permet de choisir les minuscules.",
                    "decimal-codepoints":
                        "Les mêmes numéros en décimal. Activez « Séparer par des virgules » pour les séparer par des virgules.",
                },
            },
        },
        url: {
            title: "Encodage URL",
            text: {
                summary: [
                    "L’encodage URL (encodage-pourcent) écrit les caractères qui ne peuvent pas aller tels quels dans une URL sous la forme % suivi de deux chiffres hexadécimaux. Le texte est d’abord transformé en octets, et chaque octet devient un %XX : « 안 » devient ainsi ses trois octets UTF-8, %EC%95%88.",
                    "Les caractères qui restent tels quels dépendent de l’usage. Dans une partie d’une URL (un terme de recherche, la valeur d’un paramètre), même les caractères qui ont un sens dans une URL, comme & = ? /, doivent changer ; quand on traite une URL entière, ces caractères doivent rester pour que l’URL garde sa structure. Les valeurs envoyées par les formulaires HTML suivent encore une autre forme, qui écrit l’espace sous la forme +.",
                ],
                facts: [
                    { label: "Forme", value: "%XX — trois caractères par octet, hexadécimal en majuscules" },
                    { label: "Toujours conservés", value: "A–Z a–z 0–9 - . _ ~ (non réservés dans la RFC 3986)" },
                    { label: "Significatifs dans les URL", value: ": / ? # [ ] @ ! $ & ' ( ) * + , ; =" },
                    { label: "Norme", value: "RFC 3986 (2005), le WHATWG URL Standard pour les formulaires" },
                ],
                diagram:
                    "Ce que trois encodages URL écrivent pour chaque caractère de l’échantillon. Tous trois changent les lettres coréennes et les espaces, mais seul l’encodage pour URL entière conserve = & / ?. L’encodage de formulaire écrit l’espace sous la forme + au lieu de %20.",
                how: [
                    {
                        title: "Transformer en octets",
                        text: "Le texte est transformé en octets selon le jeu de caractères (UTF-8 par défaut). Pour les URL d’anciens sites qui utilisent EUC-KR, changez le jeu de caractères pour obtenir le même résultat.",
                    },
                    {
                        title: "Choisir ce qui reste",
                        text: "Chaque encodage a un ensemble de caractères qu’il conserve (tableau ci-dessous). Tous les autres octets changent.",
                    },
                    {
                        title: "Écrire %XX",
                        text: "Chaque octet à changer devient % suivi de deux chiffres hexadécimaux en majuscules. L’espace donne %20, et % lui-même donne %25.",
                    },
                    {
                        title: "À la lecture",
                        text: "Les %XX redeviennent des octets, et le jeu de caractères en fait du texte. Un % qui n’est pas suivi de deux chiffres hexadécimaux est signalé comme un échec à cet endroit — les navigateurs, eux, laissent un tel % tel quel.",
                    },
                ],
                compare: {
                    columns: ["Conservés tels quels", "Espace", "& = ? /"],
                    rows: {
                        url: ["A–Z a–z 0–9 - _ . ! ~ * ' ( )", "%20", "Changés"],
                        "url-reserved": ["Les mêmes, plus ; , / ? : @ & = + $ #", "%20", "Conservés"],
                        "url-all": ["Aucun", "%20", "Changés"],
                        form: ["A–Z a–z 0–9 * - . _", "+", "Changés"],
                        query: [
                            "Comme le formulaire — un nom et une valeur par ligne",
                            "+",
                            "Seul le = entre nom et valeur est conservé",
                        ],
                        rfc8187: ["A–Z a–z 0–9 ! # $ & + - . ^ _ ` | ~", "%20", "Seul & est conservé"],
                        rfc2231: ["Comme RFC 8187", "%20", "Seul & est conservé"],
                    },
                },
                uses: "Termes de recherche et valeurs de paramètres dans les URL (encodage URL), URL entières (la forme pour URL entière), corps envoyés par les formulaires HTML (encodage de formulaire), et noms coréens ou autres noms non ASCII des fichiers téléchargés (filename*=UTF-8''… dans les en-têtes HTTP, paramètres MIME dans les e-mails).",
                pitfalls: [
                    "Convertir une URL entière avec « Encodage URL » change aussi :// et /, et casse l’URL. À l’inverse, convertir la valeur d’un paramètre avec « URL entière » laisse les & = de la valeur et la coupe — le a=1&b=… de l’échantillon en est un exemple.",
                    "+ ne signifie une espace que dans les formulaires. Pour envoyer un vrai caractère + à un endroit qui lit des formulaires, écrivez-le %2B.",
                    "Encoder deux fois transforme % en %25 (%20 → %2520). Un %25 dans un résultat signifie qu’une valeur déjà encodée a été encodée de nouveau.",
                    "Un autre jeu de caractères donne un autre résultat. « 한글 » (« hangeul », l’alphabet coréen) donne %ED%95%9C%EA%B8%80 en UTF-8 et %C7%D1%B1%DB en EUC-KR.",
                ],
                notes: {
                    url: "Identique à encodeURIComponent de JavaScript. Pour une partie d’une URL — un terme de recherche, la valeur d’un paramètre, un segment de chemin.",
                    "url-reserved":
                        "Identique à encodeURI. Conserve la structure de l’URL (: / ? # & =) et ne change que les caractères comme les lettres coréennes et les espaces.",
                    "url-all": "Chaque octet en %XX, lettres et chiffres compris.",
                    form: "La forme des formulaires HTML (application/x-www-form-urlencoded). Écrit l’espace sous la forme +.",
                    query: "Écrit chaque ligne — un nom et une valeur reliés par = — en encodage de formulaire, et relie les lignes par &. Le décodage sépare une chaîne de requête ou une URL en noms et valeurs, un par ligne.",
                    rfc8187:
                        "La forme qui indique le jeu de caractères dans les paramètres d’en-tête HTTP (filename* de Content-Disposition, entre autres), UTF-8''…. Une « Balise de langue » peut être ajoutée.",
                    rfc2231:
                        "La forme des paramètres dans les en-têtes d’e-mail (MIME). S’écrit avec *= après le « Nom du paramètre ».",
                },
            },
        },
        markup: {
            title: "Entités HTML · XML",
            text: {
                summary: [
                    "En HTML et en XML, < ouvre une balise et & ouvre une entité. Pour afficher ces caractères tels quels, il faut les écrire par leur nom ou leur numéro, comme &lt; ou &amp;. Ce sont des références de caractères (entités) ; elles travaillent sur des caractères, donc le jeu de caractères n’a pas d’importance.",
                    "HTML a 2231 références nommées comme &copy;, alors que XML n’en a que cinq : &lt; &gt; &amp; &quot; &apos;. Les caractères sans nom s’écrivent par leur numéro dans les deux — &#50504; (décimal) ou &#xC548; (hexadécimal).",
                ],
                facts: [
                    { label: "À changer obligatoirement", value: "Les cinq caractères < > & \" '" },
                    {
                        label: "Références nommées",
                        value: "2231 en HTML (dont 106 anciens noms sans ;), 5 en XML",
                    },
                    { label: "Références numériques", value: "&#…; (décimal) · &#x…; (hexadécimal)" },
                    { label: "Norme", value: "WHATWG HTML · XML 1.0" },
                ],
                diagram:
                    "L’échantillon écrit avec « Caractères à échapper » réglé sur « Non-ASCII également » (par défaut, seuls les cinq caractères spéciaux changent). Les deux écrivent les caractères spéciaux avec les mêmes noms et les lettres coréennes avec des numéros hexadécimaux. © a un nom en HTML (&copy;) et s’écrit avec lui ; XML n’en a pas et écrit un numéro.",
                how: [
                    {
                        title: "Choisir ce qui change",
                        text: "Par défaut, seuls les cinq < > & \" ' changent. « Non-ASCII également » change aussi les caractères hors ASCII, comme les lettres coréennes et les symboles, et « Tous les caractères » (HTML) change même les lettres latines.",
                    },
                    {
                        title: "Choisir la forme",
                        text: "HTML écrit un nom (&amp;) quand il en existe un, et un numéro hexadécimal sinon. « Forme » permet de n’utiliser que le décimal ou que l’hexadécimal. XML écrit par défaut des numéros hexadécimaux.",
                    },
                    {
                        title: "À la lecture",
                        text: "HTML est lu comme un navigateur lit le texte d’une page — les 2231 noms, les anciens noms sans leur ;, et les exceptions pour les numéros (0 donne U+FFFD, 0x80–0x9F sont les caractères de Windows-1252). XML ne lit que les cinq noms et les numéros des caractères que XML autorise, et signale le reste comme des échecs.",
                    },
                ],
                compare: {
                    columns: ["Références nommées", "Références numériques", "©"],
                    rows: {
                        html: ["2231 (&copy; &nbsp; …)", "&#169; · &#xA9;", "&copy;"],
                        xml: ["Cinq : &lt; &gt; &amp; &quot; &apos;", "&#169; · &#xA9;", "&#xA9;"],
                    },
                },
                uses: "Afficher en HTML du texte saisi par les utilisateurs (pour qu’il ne soit pas lu comme des balises), mettre du texte dans du XML et du RSS, écrire des symboles spéciaux dans des documents.",
                pitfalls: [
                    "Convertir les caractères en entités ne suffit pas à sécuriser tous les endroits. Les valeurs d’attributs doivent être entre guillemets, et certains endroits demandent d’autres règles, comme l’intérieur de <script> ou un javascript: dans href.",
                    "Convertir deux fois change encore le & (&amp;lt;), et &lt; s’affiche tel quel à l’écran.",
                    "Dans le texte d’une page, HTML lit aussi les anciens noms sans leur ; — &copy=1 est lu comme ©=1. Écrire toujours un & du texte sous la forme &amp; est sûr.",
                    "XML ne connaît pas les noms HTML (&nbsp; &copy;). Un texte venu du HTML échoue aussitôt s’il est lu comme du XML.",
                ],
                notes: {
                    html: "Connaît les 2231 noms du HTML du WHATWG. Choisissez « Caractères à échapper » et « Forme » (nom, décimal, hexadécimal).",
                    xml: "Les cinq noms de XML 1.0. Choisissez « Caractères à échapper » et « Forme » (hexadécimal, décimal).",
                },
            },
        },
        punycode: {
            title: "Punycode · noms de domaine internationalisés",
            text: {
                summary: [
                    "À l’origine, les noms de domaine ne pouvaient utiliser que des lettres, des chiffres et des traits d’union. Les domaines en coréen et dans d’autres écritures fonctionnent parce que chaque partie entre les points (une étiquette) est transformée en chaîne ASCII avec Punycode et reçoit le préfixe xn-- — « 한국어.kr » est en réalité xn--3e0bk47br7k.kr.",
                    "Punycode (RFC 3492) copie d’abord tels quels les caractères ASCII d’un texte, puis écrit où va chaque autre caractère et lequel c’est, avec des chiffres en base 36 (a–z 0–9) après un trait d’union. Les noms de domaine internationalisés (IDNA) sont la règle qui place xn-- devant ce résultat.",
                ],
                facts: [
                    {
                        label: "Caractères du résultat",
                        value: "a–z 0–9 - (base 36 : a–z valent 0–25, 0–9 valent 26–35)",
                    },
                    { label: "Délimiteur", value: "Le dernier - après les caractères ASCII" },
                    { label: "Préfixe de domaine", value: "xn--" },
                    { label: "Longueur d’une étiquette", value: "63 octets au plus, xn-- compris" },
                    { label: "Norme", value: "RFC 3492 (2003) · RFC 5890 · 5891 (2010)" },
                ],
                diagram:
                    "Comment l’échantillon devient du Punycode et un nom de domaine. Les caractères ASCII restent tels quels, dans l’ordre, suivis d’un trait d’union. Pour les autres caractères, quel point de code va où est calculé sous forme d’écarts et écrit en nombres de longueur variable en base 36. Un nom de domaine reçoit xn-- devant.",
                how: [
                    {
                        title: "Copier les caractères ASCII",
                        text: "Écrire tels quels, dans l’ordre, les caractères ASCII du texte, et ajouter - après eux s’il y en a.",
                    },
                    {
                        title: "Positions et valeurs du reste",
                        text: "En prenant les caractères non ASCII un par un, du plus petit point de code au plus grand, combiner « à quelle position du texte construit jusque-là il va » et « de combien le point de code a augmenté » en un seul nombre (un delta).",
                    },
                    {
                        title: "Base 36 à longueur variable",
                        text: "Écrire ce nombre comme un nombre de longueur variable en base 36. Chaque chiffre a un seuil, et un chiffre inférieur à ce seuil termine le nombre : les nombres se suivent donc sans délimiteur. Le seuil s’adapte aux nombres précédents (biais).",
                    },
                    {
                        title: "Ajouter xn-- (IDNA)",
                        text: "Un nom de domaine est converti étiquette par étiquette. Les étiquettes uniquement ASCII restent telles quelles ; les autres sont mises en minuscules et en NFC, transformées en Punycode, et reçoivent xn--.",
                    },
                ],
                compare: {
                    columns: ["« 한국어.kr »", "« Bücher.de »"],
                    rows: {
                        punycode: [".kr-lt8l948gbwt", "Bcher.de-65a"],
                        idna: ["xn--3e0bk47br7k.kr", "xn--bcher-kva.de"],
                    },
                },
                uses: "Gérer les domaines non ASCII, comme les domaines coréens ou japonais, dans le DNS, les certificats et les adresses e-mail. Un domaine coréen tapé dans la barre d’adresse d’un navigateur est en réalité converti dans la forme xn-- pour la connexion.",
                pitfalls: [
                    "Un résultat Punycode seul n’est pas un domaine. Convertir 한국어.kr en entier avec « Punycode » traite le point comme une partie d’un seul texte et donne une valeur fausse (tableau ci-dessus) — pour les domaines, utilisez « Nom de domaine internationalisé ».",
                    "Punycode conserve la casse (Bücher → Bcher-kva). Les domaines ignorent la casse : IDNA les met donc en minuscules avant la conversion.",
                    "Il existe de faux domaines faits de caractères qui se ressemblent (а cyrillique au lieu de a latin). Vus sous la forme xn--, ils apparaissent comme des domaines différents.",
                    "L’IDNA de cet outil ne fait que NFC et minuscules. Il ne fait pas le reste du mappage UTS #46 (caractères pleine chasse, filtrage des caractères interdits) : des noms rares peuvent donc différer des navigateurs.",
                ],
                notes: {
                    punycode: "RFC 3492. Convertit tout le texte d’un seul bloc et n’ajoute pas xn--.",
                    idna: "Met chaque étiquette d’un nom de domaine en NFC et en minuscules, la transforme en Punycode et ajoute xn--. La lecture ne reconvertit que les étiquettes xn--.",
                },
            },
        },
        escapes: {
            title: "Échappement de chaînes",
            text: {
                summary: [
                    'Dans le code, les chaînes sont entourées de guillemets. Les guillemets à l’intérieur d’une chaîne, la barre oblique inverse qui ouvre les échappements et les caractères comme les sauts de ligne ne peuvent donc pas s’écrire tels quels ; on les écrit avec des échappements qui commencent par une barre oblique inverse, comme \\" \\\\ \\n. Les langages diffèrent un peu sur ce qui doit changer et sur la façon d’écrire des caractères comme les lettres coréennes.',
                    "JavaScript et Java écrivent les caractères en unités UTF-16, \\uXXXX ; Python écrit les points de code en \\uXXXX et \\UXXXXXXXX ; C et les bytes Python écrivent les octets UTF-8 en \\xHH. Shell, SQL et CSV entourent de guillemets au lieu d’utiliser des barres obliques inverses.",
                ],
                facts: [
                    {
                        label: "À changer obligatoirement",
                        value: "Les guillemets du langage, la barre oblique inverse et les caractères de contrôle comme les sauts de ligne",
                    },
                    { label: "JSON", value: '" \\ et U+0000–U+001F toujours (RFC 8259 §7)' },
                    {
                        label: "Coréen « 안 »",
                        value: "\\uC548 (JavaScript · Java) · \\uc548 (Python) · \\xec\\x95\\x88 (C) · \\c548 (CSS)",
                    },
                    {
                        label: "Au-delà de U+FFFF « 😀 »",
                        value: "\\uD83D\\uDE00 (paire de substitution) · \\U0001f600 (Python)",
                    },
                ],
                diagram:
                    "Comment trois langages écrivent les caractères de l’échantillon qui changent. Les guillemets, la tabulation, la barre oblique inverse et le saut de ligne reçoivent les mêmes échappements courts dans les trois, mais JSON laisse les lettres coréennes telles quelles, JavaScript écrit des unités UTF-16 et C écrit des octets UTF-8.",
                how: [
                    {
                        title: "Ce qui doit changer",
                        text: "Changer les caractères qui terminent une chaîne ou ouvrent un échappement dans ce langage (guillemets, barre oblique inverse) et les caractères de contrôle comme les sauts de ligne et les tabulations.",
                    },
                    {
                        title: "Échappements courts",
                        text: "Les caractères de contrôle courants s’écrivent en abrégé, comme \\n (saut de ligne), \\t (tabulation) et \\r.",
                    },
                    {
                        title: "Caractères hors ASCII",
                        text: "JSON les laisse tels quels par défaut (« Échapper les caractères non ASCII » change cela). JavaScript et Java écrivent \\uXXXX, Python \\uXXXX et \\UXXXXXXXX, CSS \\ et de l’hexadécimal suivi d’une espace, et C et les bytes Python \\xHH pour chaque octet UTF-8.",
                    },
                    {
                        title: "Langages qui entourent de guillemets",
                        text: "Shell entoure de guillemets simples et écrit un ' intérieur sous la forme '\"'\"' ; SQL écrit un ' à l’intérieur de '…' sous la forme '' ; CSV entoure de \"…\" si nécessaire et écrit un \" intérieur sous la forme \"\".",
                    },
                ],
                compare: {
                    columns: ["« 안 »", "Saut de ligne", "« ' »", "« 😀 »"],
                    rows: {
                        json: ["안", "\\n", "'", "😀"],
                        javascript: ["\\uC548", "\\n", "\\'", "\\uD83D\\uDE00"],
                        python: ["\\uc548", "\\n", "'", "\\U0001f600"],
                        "python-bytes": ["b'\\xec\\x95\\x88'", "b'\\n'", 'b"\'"', "b'\\xf0\\x9f\\x98\\x80'"],
                        java: ["\\uC548", "\\n", "\\'", "\\uD83D\\uDE00"],
                        properties: ["\\uC548", "Tel quel", "'", "\\uD83D\\uDE00"],
                        c: ["\\xec\\x95\\x88", "\\n", "'", "\\xf0\\x9f\\x98\\x80"],
                        css: ["\\c548 + espace", "\\a + espace", "'", "\\1f600 + espace"],
                        "percent-u": ["%uC548", "%0A", "%27", "%uD83D%uDE00"],
                        regex: ["안", "Tel quel", "'", "😀"],
                        shell: ["'안'", "Tel quel dans '…'", "''\"'\"''", "'😀'"],
                        sql: ["'안'", "Tel quel dans '…'", "''''", "'😀'"],
                        csv: ["안", 'Entouré de "…"', "'", "😀"],
                    },
                },
                uses: "Écrire du JSON à la main, coller du texte dans du code, lire du texte comme \\uC548 dans des journaux, mettre des valeurs dans des commandes shell ou du SQL.",
                pitfalls: [
                    "Les règles varient d’un langage à l’autre : les échappements d’un autre langage échouent ou sont lus autrement. Le \\U0001f600 de Python n’existe pas en JavaScript, et le \\' de JavaScript est un échappement invalide en JSON.",
                    "Java transforme les échappements \\u en caractères avant de lire le code. Le littéral de caractère '\\u000a' devient donc un vrai saut de ligne et ne compile pas (JLS §3.3) — écrivez un saut de ligne \\n.",
                    'Le \\x de C lit tous les chiffres hexadécimaux qui suivent. Écrire B juste après \\xA donne l’unique octet \\xAB : coupez la chaîne, comme dans "\\xA" "B".',
                    "Dans les chaînes JSON, les lettres coréennes n’ont pas besoin d’échappement. \\uC548 et 안 sont le même caractère.",
                    "Échapper des valeurs pour le shell ou le SQL est le dernier recours. Quand c’est possible, utilisez la liaison de paramètres en SQL et un tableau d’arguments en shell.",
                ],
                notes: {
                    json: 'RFC 8259. « Échapper les caractères non ASCII » écrit aussi les lettres coréennes en \\uXXXX, et « Entourer de guillemets » ajoute " aux deux bouts.',
                    javascript:
                        "Chaînes ECMAScript. « Échappements courts » écrit \\xHH, et « Échappements avec accolades » la forme \\u{1F600}.",
                    python: "Chaînes Python (unicode_escape). Au-delà de U+FFFF, \\U et huit chiffres.",
                    "python-bytes": "Écrit les octets UTF-8 sous la forme b'…', comme repr(bytes).",
                    java: "Chaînes Java et C#. Uniquement le \\uXXXX à quatre chiffres : au-delà de U+FFFF, il écrit donc une paire de substitution.",
                    properties:
                        "Fichiers .properties de Java (native2ascii). Ne change en \\uXXXX que les caractères hors ASCII et laisse le reste tel quel.",
                    c: "Chaînes C et C++. Écrit les octets UTF-8 en \\xHH (en octal \\ooo avec « Forme »).",
                    css: "Le \\ et l’hexadécimal de CSS (un à six chiffres). Ajoute une espace pour ne pas se coller au caractère suivant.",
                    "percent-u":
                        "Identique à escape() de l’ancien JavaScript. Une ancienne fonctionnalité qui ne subsiste que dans une annexe de la norme (Annex B).",
                    regex: "Place \\ devant les caractères qui ont un sens dans les expressions régulières, pour qu’ils ne correspondent qu’à eux-mêmes.",
                    shell: "Entoure de guillemets simples du shell POSIX. Un ' intérieur s’écrit '\"'\"'.",
                    sql: "Le '…' de SQL. Un ' intérieur s’écrit ''. Désactivez « Entourer de guillemets » pour n’écrire que l’intérieur.",
                    csv: 'RFC 4180. S’il y a une virgule, un guillemet ou un saut de ligne, entoure de "…" et écrit " sous la forme "".',
                },
            },
        },
        mail: {
            title: "Encodages pour l’e-mail",
            text: {
                summary: [
                    "L’e-mail a d’abord été conçu pour ne transporter que du texte ASCII 7 bits. Pour envoyer un corps ou un objet en coréen ou dans un autre texte non ASCII, il faut donc l’emballer en ASCII, et MIME a défini comment — le corps en Base64 ou en Quoted-Printable, les en-têtes comme l’objet en mots encodés de la forme =?UTF-8?B?…?=.",
                    "Quoted-Printable convient au texte surtout en anglais. Il garde tels quels les caractères ASCII et n’écrit que les autres octets en =XX : le texte reste lisible. UTF-7 est une ancienne façon d’écrire des caractères Unicode en ASCII, et IMAP écrit les noms de boîtes aux lettres avec une variante de celui-ci.",
                ],
                facts: [
                    {
                        label: "Quoted-Printable",
                        value: "=XX — trois caractères par octet, lignes de 76 caractères au plus, un = en fin de ligne la prolonge",
                    },
                    { label: "Mot encodé", value: "=?…?B?…?= ou =?…?Q?…?= — 75 caractères au plus chacun" },
                    { label: "UTF-7", value: "Commence par +, écrit l’UTF-16 en Base64, finit par -" },
                    {
                        label: "UTF-7 IMAP",
                        value: "Commence par &, utilise , au lieu du / de Base64 — & lui-même s’écrit &-",
                    },
                    { label: "Norme", value: "RFC 2045 · 2047 (1996) · RFC 2152 (1997) · RFC 3501 (2003)" },
                ],
                diagram:
                    "Comment Quoted-Printable et UTF-7 écrivent chacun, un par un, les caractères de l’échantillon qui changent. QP écrit =XX pour chaque octet UTF-8 et change = lui-même en =3D. UTF-7 transforme les caractères en UTF-16, les écrit en Base64 et les entoure de + et -. Une conversion du texte entier entoure en une seule fois les caractères consécutifs : les résultats des exemples ci-dessous sont donc plus courts.",
                how: [
                    {
                        title: "Quoted-Printable",
                        text: "Les caractères ASCII de ! à ~ restent tels quels, sauf = ; les autres octets deviennent = suivi de deux chiffres hexadécimaux en majuscules. Une espace ou une tabulation en fin de ligne devient =20 ou =09.",
                    },
                    {
                        title: "Couper les lignes",
                        text: "Une ligne de plus de 76 caractères se termine par = et continue à la ligne suivante (saut de ligne doux). La lecture retire le = et ce saut de ligne. Les sauts de ligne du texte restent des sauts de ligne ; activez « Binaire » pour les écrire eux aussi en octets, comme =0D=0A.",
                    },
                    {
                        title: "Mots encodés (objets d’e-mail)",
                        text: "Le texte s’écrit =?UTF-8?B?Base64?= ou =?UTF-8?Q?…?=. Un mot de plus de 75 caractères est coupé en plusieurs mots, sans couper de caractère. Q ressemble à QP mais écrit l’espace sous la forme _.",
                    },
                    {
                        title: "UTF-7",
                        text: 'Les lettres, les chiffres et certains symboles restent tels quels ; les autres caractères sont transformés en UTF-16, écrits en Base64 et entourés de + et -. + lui-même s’écrit +-. Désactivez « Laisser tels quels les caractères facultatifs » pour entourer aussi les caractères facultatifs comme ! " #.',
                    },
                    {
                        title: "UTF-7 IMAP",
                        text: "Entoure avec & au lieu de + et utilise , au lieu du / de Base64. & lui-même s’écrit &-.",
                    },
                ],
                compare: {
                    columns: ["« 안녕하세요 »", "Utilisation"],
                    rows: {
                        "quoted-printable": ["=EC=95=88=EB=85=95=ED=95=98=EC=84=B8=EC=9A=94", "Corps d’e-mail"],
                        "mime-header": [
                            "=?UTF-8?B?7JWI64WV7ZWY7IS47JqU?=",
                            "En-têtes d’e-mail — objet, nom de l’expéditeur",
                        ],
                        utf7: ["+xUixVdVYwTjGlA-", "E-mail d’autrefois"],
                        "imap-utf7": ["&xUixVdVYwTjGlA-", "Noms de boîtes aux lettres IMAP"],
                    },
                },
                uses: "Corps d’e-mail (Quoted-Printable, Base64), objets et noms d’expéditeur (mots encodés), noms des pièces jointes (« Paramètre MIME » dans la famille de l’encodage URL), et noms de boîtes aux lettres en coréen ou dans un autre texte non ASCII sur les serveurs IMAP (UTF-7 modifié IMAP).",
                pitfalls: [
                    "En Quoted-Printable, = ouvre toujours un échappement. Un = du texte doit s’écrire =3D, et un = en fin de ligne indique que la ligne continue — ce n’est pas un caractère.",
                    "Un texte surtout en coréen passe à trois caractères par octet en Quoted-Printable, plus long qu’en Base64 (« 안녕하세요 » dans le tableau ci-dessous).",
                    "Les mots encodés ne s’utilisent que dans les en-têtes. Un =?UTF-8?B?…?= dans un corps n’est qu’une suite de caractères.",
                    "UTF-7 écrit le même texte différemment selon que les caractères facultatifs restent tels quels ou non. Pour comparer, alignez « Laisser tels quels les caractères facultatifs ».",
                    "UTF-7 IMAP et UTF-7 ont des noms proches mais ne se lisent pas l’un l’autre (& et +, , et /).",
                ],
                notes: {
                    "quoted-printable":
                        "RFC 2045 §6.7. Activez « Binaire » pour écrire aussi les sauts de ligne en octets, comme =0D=0A.",
                    "mime-header":
                        "RFC 2047. « Encodage » permet de choisir B (Base64) ou Q (une forme proche de Quoted-Printable).",
                    utf7: "RFC 2152. Désactivez « Laisser tels quels les caractères facultatifs » pour entourer aussi les caractères facultatifs en Base64.",
                    "imap-utf7": "La forme des noms de boîtes aux lettres de la RFC 3501 §5.1.3.",
                },
            },
        },
        compression: {
            title: "Compression",
            text: {
                summary: [
                    "La compression repère les répétitions dans les octets et les réduit en moins d’octets. Le résultat est fait d’octets, pas de texte : cet outil l’affiche donc en hexadécimal, et pour l’envoyer comme texte il faut encore un encodage comme Base64 — dans l’onglet Encoder, un résultat compressé peut être gardé comme étape et encodé à nouveau.",
                    "gzip, zlib (deflate) et deflate brut contiennent tous les mêmes données compressées, DEFLATE (RFC 1951), et ne diffèrent que par l’en-tête et le bloc de fin qui les entourent. Brotli (RFC 7932) est un format à part, avec un dictionnaire fixe intégré.",
                ],
                facts: [
                    {
                        label: "gzip",
                        value: "En-tête de 10 octets + DEFLATE + CRC-32 et taille d’origine, 8 octets (RFC 1952)",
                    },
                    { label: "zlib (deflate)", value: "En-tête de 2 octets + DEFLATE + Adler-32, 4 octets (RFC 1950)" },
                    { label: "deflate brut", value: "Données DEFLATE seules (RFC 1951)" },
                    { label: "Brotli", value: "RFC 7932 (2016) — Content-Encoding: br en HTTP, polices WOFF 2.0" },
                    { label: "Navigateur", value: "Brotli seulement là où le navigateur le permet" },
                ],
                diagram:
                    "Les tailles de l’échantillon compressé une fois, puis répété 50 fois. Un texte court grossit même à cause de l’en-tête et du bloc de fin (gzip ajoute toujours 18 octets), tandis qu’un texte très répétitif rétrécit beaucoup. Les formats que ce navigateur ne permet pas restent vides.",
                how: [
                    {
                        title: "Repérer les répétitions",
                        text: "Quand une suite d’octets déjà vue revient, elle s’écrit « copier tant d’octets depuis tant d’octets en arrière ».",
                    },
                    {
                        title: "Codes courts pour ce qui est fréquent",
                        text: "Les octets et les instructions de copie fréquents reçoivent des suites de bits courtes, les rares des suites longues (codage de Huffman).",
                    },
                    {
                        title: "En-tête et bloc de fin",
                        text: "gzip place devant 10 octets commençant par 1f 8b, et derrière CRC-32 et la taille d’origine, 8 octets. zlib ajoute 2 octets devant et Adler-32, 4 octets, derrière ; deflate brut n’ajoute rien. Les tailles de 34, 22 et 16 octets de l’échantillon correspondent exactement à cette différence.",
                    },
                    {
                        title: "Revenir en arrière",
                        text: "Si les octets compressés sont abîmés ou tronqués, ou si d’autres octets les suivent, un échec est signalé.",
                    },
                ],
                compare: {
                    columns: ["Devant", "Derrière", "Utilisation"],
                    rows: {
                        gzip: [
                            "10 octets (1f 8b …)",
                            "CRC-32 et taille d’origine, 8 octets",
                            "Fichiers .gz, gzip en HTTP",
                        ],
                        deflate: ["2 octets", "Adler-32, 4 octets", "deflate en HTTP, deflate dans CompressionStream"],
                        "deflate-raw": ["Aucun", "Aucun", "Dans les fichiers ZIP, requêtes SAML"],
                        brotli: ["Aucun", "Aucun", "br en HTTP, polices WOFF 2.0"],
                    },
                },
                uses: "Les documents envoyés par les serveurs web (Content-Encoding en HTTP), les fichiers .gz et .zip, et des valeurs comme SAML qui sont compressées, puis passent par Base64 et l’encodage URL pour voyager dans une URL.",
                pitfalls: [
                    "Des données courtes grossissent à la compression — comme sur la première ligne du schéma ci-dessus.",
                    "Le nom « deflate » désigne deux choses. Le deflate de HTTP et de CompressionStream est la forme avec un en-tête zlib, et le deflate brut n’a pas d’en-tête. Ils ne se lisent pas l’un l’autre.",
                    "Les octets compressés ne sont pas du texte. Copiés comme du texte, ils sont abîmés : ils passent donc par un encodage comme Base64.",
                    "Brotli varie d’un navigateur à l’autre. Là où ce navigateur ne le permet pas, l’outil affiche « Ce navigateur ne le permet pas ».",
                ],
                notes: {
                    gzip: "RFC 1952. Le résultat commence par 1f 8b.",
                    deflate: "La forme zlib de la RFC 1950 — identique au deflate de CompressionStream.",
                    "deflate-raw": "Uniquement les données DEFLATE de la RFC 1951 — sans en-tête ni bloc de fin.",
                    brotli: "RFC 7932. Ne fonctionne que là où le navigateur le permet.",
                },
            },
        },
    },
};
