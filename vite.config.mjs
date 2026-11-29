import { defineConfig } from "vite";
import MarkdownIt from "markdown-it";
import texmath from "markdown-it-texmath";
import katex from "katex";
import { readFile, readdir } from "node:fs/promises";
import { join, basename } from "node:path";
import { fileURLToPath } from "node:url";

const docsRoot = fileURLToPath(new URL("./docs/", import.meta.url));

const markdown = new MarkdownIt({
    html: true,
    linkify: true,
    typographer: false,
}).use(texmath, {
    engine: katex,
    delimiters: "dollars",
    katexOptions: {
        throwOnError: true,
    },
});

const languages = {
    ja: {
        title: "日本語",
        documents: ["1", "2", "3", "4", "all"],
    },
    en: {
        title: "English",
        documents: ["1", "2", "3", "4", "all"],
    },
};

function renderMarkdown(source) {
    const displayMath = [];

    const prepared = source.replace(
        /^([ \t]*)\$\$[ \t]*\r?\n([\s\S]*?)^\1\$\$[ \t]*$/gm,
        (match, indent, expression) => {
            const placeholder = `CBPRICINGDISPLAYMATH${displayMath.length}TOKEN`;
            const normalized = expression
                .split(/\r?\n/)
                .map((line) => line.startsWith(indent)
                    ? line.slice(indent.length)
                    : line)
                .join("\n");

            displayMath.push({ placeholder, expression: normalized });
            return `${indent}${placeholder}`;
        }
    );

    let html = markdown.render(prepared);

    for (const { placeholder, expression } of displayMath) {
        let rendered;

        if (expression.includes(String.raw`\tag*{$\square$}`)) {
            rendered =
                '<span style="display:block;text-align:right;line-height:1">' +
                '<span style="display:inline-block;width:0.8em;height:0.8em;' +
                'border:1.5px solid currentColor;box-sizing:border-box"></span>' +
                '</span>';
        } else {
            rendered = katex.renderToString(expression, {
                displayMode: true,
                throwOnError: true,
            });
        }

        html = html.replaceAll(placeholder, rendered);
    }

    return html;
}

function createPage(title, content, cssPath, navigation = "") {
    return `<!DOCTYPE html>
<html lang="ja">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${title}</title>
    <link rel="stylesheet" href="${cssPath}">
    <style>
        body {
            max-width: 960px;
            margin: 0 auto;
            padding: 32px 24px 64px;
            color: #24292f;
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI",
                "Noto Sans JP", sans-serif;
            line-height: 1.8;
        }
        nav {
            display: flex;
            flex-wrap: wrap;
            gap: 16px;
            margin-bottom: 32px;
            padding-bottom: 16px;
            border-bottom: 1px solid #d1d9e0;
        }
        a {
            color: #0969da;
        }
        h1, h2, h3, h4 {
            line-height: 1.4;
            margin-top: 1.8em;
        }
        pre {
            overflow-x: auto;
            padding: 16px;
            background: #f6f8fa;
            border-radius: 6px;
        }
        code {
            font-family: ui-monospace, SFMono-Regular, Consolas, monospace;
        }
        blockquote {
            margin-left: 0;
            padding-left: 16px;
            border-left: 4px solid #d1d9e0;
            color: #57606a;
        }
        table {
            display: block;
            overflow-x: auto;
            border-collapse: collapse;
        }
        th, td {
            padding: 6px 12px;
            border: 1px solid #d1d9e0;
        }
        .katex-display {
            overflow-x: auto;
            overflow-y: hidden;
            padding: 4px 0;
        }
        @media (max-width: 600px) {
            body {
                padding: 20px 14px 48px;
            }
        }
    </style>
</head>
<body>
    ${navigation}
    <main>
        ${content}
    </main>
</body>
</html>`;
}

function markdownDocs() {
    return {
        name: "markdown-docs",
        apply: "build",

        async generateBundle() {
            const katexDirectory = fileURLToPath(
                new URL("./node_modules/katex/dist/", import.meta.url)
            );

            const katexCss = await readFile(
                join(katexDirectory, "katex.min.css")
            );

            this.emitFile({
                type: "asset",
                fileName: "docs/katex.min.css",
                source: katexCss,
            });

            const fontDirectory = join(katexDirectory, "fonts");
            const fonts = await readdir(fontDirectory);

            for (const font of fonts) {
                const source = await readFile(join(fontDirectory, font));

                this.emitFile({
                    type: "asset",
                    fileName: `docs/fonts/${font}`,
                    source,
                });
            }

            for (const [language, config] of Object.entries(languages)) {
                const sourceDirectory = join(docsRoot, language);
                const files = await readdir(sourceDirectory);

                const documents = files
                    .filter((file) => file.endsWith(".md"))
                    .sort((a, b) => {
                        const nameA = basename(a, ".md");
                        const nameB = basename(b, ".md");

                        if (nameA === "all") return 1;
                        if (nameB === "all") return -1;

                        return Number(nameA) - Number(nameB);
                    });

                const links = documents.map((file) => {
                    const name = basename(file, ".md");
                    const label = name === "all"
                        ? "All sections"
                        : `Section ${name}`;

                    return `<a href="${name}.html">${label}</a>`;
                }).join("\n");

                const indexNavigation = `
<nav>
    <a href="../index.html">Language</a>
    ${links}
</nav>`;

                const indexContent = `
<h1>${config.title} documentation</h1>
<ul>
    ${documents.map((file) => {
        const name = basename(file, ".md");
        const label = name === "all"
            ? "All sections"
            : `Section ${name}`;

        return `<li><a href="${name}.html">${label}</a></li>`;
    }).join("\n")}
</ul>`;

                this.emitFile({
                    type: "asset",
                    fileName: `docs/${language}/index.html`,
                    source: createPage(
                        `${config.title} documentation`,
                        indexContent,
                        "../katex.min.css",
                        indexNavigation
                    ),
                });

                for (const file of documents) {
                    const name = basename(file, ".md");
                    const source = await readFile(
                        join(sourceDirectory, file),
                        "utf8"
                    );

                    const content = renderMarkdown(source);
                    const navigation = `
<nav>
    <a href="index.html">Documentation index</a>
    <a href="../index.html">Language</a>
</nav>`;

                    this.emitFile({
                        type: "asset",
                        fileName: `docs/${language}/${name}.html`,
                        source: createPage(
                            `${config.title} - ${name}`,
                            content,
                            "../katex.min.css",
                            navigation
                        ),
                    });
                }
            }

            const languageIndex = `
<h1>Documentation</h1>
<ul>
    <li><a href="ja/index.html">日本語</a></li>
    <li><a href="en/index.html">English</a></li>
</ul>`;

            this.emitFile({
                type: "asset",
                fileName: "docs/index.html",
                source: createPage(
                    "Documentation",
                    languageIndex,
                    "katex.min.css"
                ),
            });
        },
    };
}

export default defineConfig({
    base: "/cb-pricing/",
    plugins: [markdownDocs()],
});
