import { defineConfig } from "vite";
import MarkdownIt from "markdown-it";
import texmath from "markdown-it-texmath";
import katex from "katex";
import { readFile, readdir } from "node:fs/promises";
import { join } from "node:path";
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

function renderIntegratedMarkdown(source) {
    let html = renderMarkdown(source);
    const toc = [];
    let chapter = 0;
    let subsection = 0;
    let detail = 0;

    html = html.replace(
        /<h([1-6])>([\s\S]*?)<\/h\1>/g,
        (match, levelText, heading) => {
            const level = Number(levelText);
            let id;

            if (level === 1) {
                chapter += 1;
                subsection = 0;
                id = `chapter-${chapter}`;
            } else if (level === 2) {
                subsection += 1;
                id = `section-${chapter}-${subsection}`;
            } else {
                detail += 1;
                id = `detail-${detail}`;
            }

            if (level <= 2) {
                const label = heading
                    .replace(/<[^>]*>/g, "")
                    .replace(/&amp;/g, "&")
                    .replace(/&lt;/g, "<")
                    .replace(/&gt;/g, ">")
                    .trim();

                toc.push({ id, label, level });
            }

            return `<h${level} id="${id}">${heading}</h${level}>`;
        }
    );

    return { html, toc };
}

function createIntegratedPage(title, content, cssPath, navigation, toc, language) {
    const tocItems = toc.map(({ id, label, level }) => `
        <li class="toc-level-${level}">
            <a href="#${id}">${label}</a>
        </li>
    `).join("");

    return `<!DOCTYPE html>
<html lang="${language}">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${title}</title>
    <link rel="stylesheet" href="${cssPath}">
    <style>
        * {
            box-sizing: border-box;
        }
        html {
            scroll-behavior: smooth;
            scroll-padding-top: 24px;
        }
        body {
            margin: 0;
            color: #24292f;
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI",
                "Noto Sans JP", sans-serif;
            line-height: 1.8;
        }
        a {
            color: #0969da;
        }
        .top-navigation {
            position: sticky;
            top: 0;
            z-index: 10;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 20px;
            padding: 14px 32px;
            background: rgba(255, 255, 255, 0.96);
            border-bottom: 1px solid #d1d9e0;
            backdrop-filter: blur(8px);
        }
        .site-title {
            color: #24292f;
            font-size: 16px;
            font-weight: 600;
        }
        .language-switch {
            flex-shrink: 0;
            padding: 5px 12px;
            border: 1px solid #d1d9e0;
            border-radius: 6px;
            color: #0969da;
            font-size: 14px;
            text-decoration: none;
        }
        .language-switch:hover {
            background: #f6f8fa;
        }
        .document-layout {
            display: grid;
            grid-template-columns: 260px minmax(0, 1fr);
            gap: 48px;
            max-width: 1440px;
            margin: 0 auto;
            padding: 32px;
        }
        .table-of-contents {
            position: sticky;
            top: 76px;
            align-self: start;
            max-height: calc(100vh - 100px);
            overflow-y: auto;
            padding-right: 12px;
            font-size: 13px;
        }
        .toc-details > summary {
            margin-bottom: 12px;
            font-size: 14px;
            font-weight: 600;
            cursor: pointer;
        }
        .table-of-contents h2 {
            margin: 0 0 12px;
            font-size: 14px;
        }
        .table-of-contents ul {
            margin: 0;
            padding: 0;
            list-style: none;
        }
        .table-of-contents li {
            margin: 5px 0;
        }
        .table-of-contents .toc-level-2 {
            padding-left: 14px;
        }
        .table-of-contents a {
            display: block;
            padding: 3px 8px;
            color: #57606a;
            text-decoration: none;
            border-left: 2px solid transparent;
        }
        .table-of-contents a:hover,
        .table-of-contents a.active {
            color: #0969da;
            border-left-color: #0969da;
        }
        main {
            min-width: 0;
            max-width: 960px;
            padding-bottom: 64px;
        }
        main h1, main h2, main h3, main h4 {
            line-height: 1.4;
            scroll-margin-top: 28px;
        }
        main h1 {
            margin-top: 0;
            padding-bottom: 12px;
            border-bottom: 1px solid #d1d9e0;
        }
        main h2, main h3, main h4 {
            margin-top: 2em;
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
        @media (max-width: 900px) {
            .document-layout {
                grid-template-columns: 1fr;
                gap: 24px;
                padding: 24px;
            }
            .table-of-contents {
                position: static;
                max-height: 260px;
                padding: 16px;
                border: 1px solid #d1d9e0;
                border-radius: 8px;
            }
        }
        @media (max-width: 600px) {
            .top-navigation {
                gap: 12px;
                padding: 12px 16px;
            }
            .site-title {
                font-size: 14px;
            }
            .document-layout {
                padding: 20px 14px 48px;
            }
        }
    </style>
</head>
<body>
    <nav class="top-navigation">
        ${navigation}
    </nav>
    <div class="document-layout">
        <aside class="table-of-contents">
            <details class="toc-details" open>
                <summary>Contents</summary>
                <ul>${tocItems}</ul>
            </details>
        </aside>
        <main>${content}</main>
    </div>
    <script>
        const tocDetails = document.querySelector(".toc-details");
        const mobileLayout = window.matchMedia("(max-width: 900px)");

        const syncTocDetails = () => {
            if (mobileLayout.matches) {
                tocDetails.removeAttribute("open");
            } else {
                tocDetails.setAttribute("open", "");
            }
        };

        syncTocDetails();
        mobileLayout.addEventListener("change", syncTocDetails);

        const tocLinks = [...document.querySelectorAll(
            ".table-of-contents a"
        )];
        const headings = tocLinks
            .map((link) => document.getElementById(
                link.getAttribute("href").slice(1)
            ))
            .filter(Boolean);

        const observer = new IntersectionObserver((entries) => {
            const visible = entries
                .filter((entry) => entry.isIntersecting)
                .sort((a, b) =>
                    a.boundingClientRect.top - b.boundingClientRect.top
                );

            if (visible.length === 0) return;

            const activeId = visible[0].target.id;

            for (const link of tocLinks) {
                link.classList.toggle(
                    "active",
                    link.getAttribute("href") === "#" + activeId
                );
            }
        }, {
            rootMargin: "-10% 0px -75% 0px",
        });

        headings.forEach((heading) => observer.observe(heading));
    </script>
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
                const fontSource = await readFile(
                    join(fontDirectory, font)
                );
                this.emitFile({
                    type: "asset",
                    fileName: `docs/fonts/${font}`,
                    source: fontSource,
                });
            }

            for (const language of ["ja", "en"]) {
                const source = await readFile(
                    join(docsRoot, language, "all.md"),
                    "utf8"
                );
                const integrated = renderIntegratedMarkdown(source);
                const otherLanguage = language === "ja" ? "en" : "ja";
                const pageTitle = language === "ja"
                    ? "転換社債価格評価モデル"
                    : "Convertible Bond Pricing Model";
                const languageLabel = language === "ja"
                    ? "English"
                    : "日本語";
                const navigation = `
<span class="site-title">${pageTitle}</span>
<a class="language-switch" href="../${otherLanguage}/all.html">${languageLabel}</a>`;

                this.emitFile({
                    type: "asset",
                    fileName: `docs/${language}/all.html`,
                    source: createIntegratedPage(
                        `${pageTitle} - Documentation`,
                        integrated.html,
                        "../katex.min.css",
                        navigation,
                        integrated.toc,
                        language
                    ),
                });
            }
        },
    };
}

export default defineConfig({
    base: "/cb-pricing/",
    plugins: [markdownDocs()],
});
