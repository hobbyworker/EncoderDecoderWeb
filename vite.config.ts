import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { svelte } from "@sveltejs/vite-plugin-svelte";
import { defineConfig, type Plugin } from "vitest/config";

const at = (path: string) => fileURLToPath(new URL(path, import.meta.url));
const read = (path: string) => readFileSync(path, "utf8");
const { version } = JSON.parse(read(at("./package.json"))) as { version: string };

const banner = `/*! EncoderDecoderWeb v${version} | MIT License | (c) 2026 hobbyworker | https://github.com/hobbyworker/EncoderDecoderWeb
 *  Includes Svelte (MIT) and the WHATWG HTML Standard's entity names (CC BY 4.0). Third-party licenses: THIRD_PARTY_LICENSES.txt */`;

/** The package a bundled module came from, by its path under node_modules. */
const packageOf = (id: string) => /[\\/]node_modules[\\/]((?:@[^\\/]+[\\/])?[^\\/]+)[\\/]/.exec(id)?.[1];

/**
 * The packages that end up in the bundle, by name, each with the folder it was read from — the module's and the
 * worker's, which is built first (when the module's `new Worker(new URL(…))` is reached).
 */
const bundled = new Map<string, string>();

function collect(name: string): Plugin {
    return {
        name,
        apply: "build",
        generateBundle(_options, bundle) {
            for (const output of Object.values(bundle)) {
                if (output.type !== "chunk") continue;
                for (const id of output.moduleIds) {
                    const found = packageOf(id);
                    if (found && !bundled.has(found)) bundled.set(found, id.slice(0, id.indexOf(found) + found.length));
                }
            }
        },
    };
}

/** The licences of what the bundle carries, written beside it: each package's, and the HTML Standard's for its entities. */
function thirdPartyLicenses(): Plugin {
    return {
        name: "encoder-decoder-third-party-licenses",
        apply: "build",
        generateBundle() {
            const licence = (name: string) => {
                const root = bundled.get(name)!;
                const file = ["LICENSE", "LICENSE.md", "LICENSE.txt", "license", "license.md"]
                    .map((each) => `${root}/${each}`)
                    .find((each) => existsSync(each));
                if (!file) this.error(`No licence file in ${name}`);
                const { version: its } = JSON.parse(read(`${root}/package.json`)) as { version: string };
                return `== ${name} ${its} ==\n\n${read(file)}`;
            };
            this.emitFile({
                type: "asset",
                fileName: "THIRD_PARTY_LICENSES.txt",
                source: [
                    "EncoderDecoderWeb bundles the following.",
                    ...[...bundled.keys()].sort().map(licence),
                    read(at("./licenses/whatwg-html.txt")),
                ].join("\n\n"),
            });
        },
    };
}

export default defineConfig({
    plugins: [svelte(), collect("encoder-decoder-packages"), thirdPartyLicenses()],
    // The build's version, which storage writes into what it keeps (src/data/build.ts).
    define: { __ENCODER_DECODER_VERSION__: JSON.stringify(version) },
    // A port of its own; taken, it fails instead of moving.
    server: { port: 5188, strictPort: true },
    // The worker is found beside the module (new URL(…, import.meta.url)), wherever the page serves the module from.
    base: "./",
    resolve: {
        alias: {
            $domain: at("./src/domain/index.ts"),
            $data: at("./src/data/index.ts"),
            $presentation: at("./src/presentation/index.ts"),
            $ui: at("./src/ui/index.ts"),
        },
    },
    build: {
        // One module that defines <encoder-decoder>, its styles inside — a page loads it and places the element.
        lib: { entry: at("./src/app/main.ts"), formats: ["es"], fileName: () => "encoder-decoder.js" },
        target: "es2022",
        cssCodeSplit: false,
        // The words of each language but English are chunks beside the module, named from the slug like it.
        // Lib mode leaves an ES bundle unminified; the banner goes on after, or minifying would drop it.
        rolldownOptions: {
            output: { minify: true, chunkFileNames: "encoder-decoder-[name]-[hash].js", postBanner: banner },
        },
    },
    worker: {
        format: "es",
        plugins: () => [collect("encoder-decoder-worker-packages")],
        rolldownOptions: { output: { minify: true, entryFileNames: "encoder-decoder-[name]-[hash].js" } },
    },
    test: {
        include: ["tests/**/*.test.ts"],
        environment: "node",
    },
});
