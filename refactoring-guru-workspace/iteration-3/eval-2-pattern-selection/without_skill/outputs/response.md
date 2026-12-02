# Document export: pattern recommendation

## Short answer

Use **Strategy** (one exporter per format) with a shared **document model** that every exporter walks. Add a small **registry** (a plain `Map`) to pick the exporter by format.

Adding DOCX or EPUB then means adding one class and one registry entry. Nothing existing changes (open/closed).

## Why not the alternatives

- **`switch (format)` everywhere**: every new format touches every function. This is the shape you are trying to avoid.
- **Template Method / inheritance**: fine if all formats share the same skeleton, but PDF and EPUB differ in more than the leaf steps (binary vs zip vs text). Inheritance couples them. Prefer composition.
- **Visitor**: worth it only if you also add many new *operations* on the document (lint, word count, and so on). With one operation (export) and a growing set of formats, a plain interface is simpler.
- **Abstract Factory**: overkill. You are not creating families of related objects.
- **Builder**: a reasonable variant, useful when output is assembled incrementally (see below). Not required.

## Structure

```
Document (model)  ->  Block[]  =  Heading | Paragraph | Image | Table

Exporter (interface)
  |- PdfExporter
  |- HtmlExporter
  |- MarkdownExporter
  |- (later) DocxExporter, EpubExporter

exporters: Map<Format, Exporter>      // the registry
exportDocument(doc, format)           // the client
```

## Code (TypeScript)

```ts
// 1. Document model: format-agnostic, owns no output logic
type Block =
  | { type: "heading"; level: 1 | 2 | 3; text: string }
  | { type: "paragraph"; text: string }
  | { type: "image"; src: string; alt: string }
  | { type: "table"; header: string[]; rows: string[][] };

interface Doc { title: string; blocks: Block[] }

// 2. Strategy interface
interface Exporter {
  readonly mime: string;
  export(doc: Doc): Promise<Uint8Array | string>;
}

// 3. One concrete strategy per format
class MarkdownExporter implements Exporter {
  mime = "text/markdown";
  async export(doc: Doc) {
    return doc.blocks.map(b => {
      switch (b.type) {
        case "heading":   return `${"#".repeat(b.level)} ${b.text}`;
        case "paragraph": return b.text;
        case "image":     return `![${b.alt}](${b.src})`;
        case "table": {
          const row = (r: string[]) => `| ${r.join(" | ")} |`;
          return [row(b.header), row(b.header.map(() => "---")), ...b.rows.map(row)].join("\n");
        }
      }
    }).join("\n\n");
  }
}

class HtmlExporter implements Exporter {
  mime = "text/html";
  async export(doc: Doc) {
    const body = doc.blocks.map(b => {
      switch (b.type) {
        case "heading":   return `<h${b.level}>${esc(b.text)}</h${b.level}>`;
        case "paragraph": return `<p>${esc(b.text)}</p>`;
        case "image":     return `<img src="${esc(b.src)}" alt="${esc(b.alt)}">`;
        case "table":
          return `<table><thead><tr>${b.header.map(h => `<th>${esc(h)}</th>`).join("")}</tr></thead>` +
                 `<tbody>${b.rows.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
      }
    }).join("\n");
    return `<!doctype html><title>${esc(doc.title)}</title>\n${body}`;
  }
}

// PdfExporter: same shape, delegates to a PDF lib (pdfkit, pdf-lib, headless browser on HtmlExporter output)

// 4. Registry + client
const exporters = new Map<string, Exporter>([
  ["md",   new MarkdownExporter()],
  ["html", new HtmlExporter()],
  ["pdf",  new PdfExporter()],
]);

export function exportDocument(doc: Doc, format: string) {
  const exporter = exporters.get(format);
  if (!exporter) throw new Error(`Unsupported format: ${format}`);
  return exporter.export(doc);
}
```

Adding DOCX: write `DocxExporter`, add `["docx", new DocxExporter()]`. Done.

## Tips

- **Keep the model dumb.** `Doc` must not know about any format. If a format needs extra data (EPUB metadata, cover image), add optional fields or pass an `options` argument to `export`.
- **Reuse by composition, not inheritance.** PDF can render the HTML exporter's output through a headless browser. Share small helpers (`esc`, table-to-rows) as plain functions.
- **Exhaustiveness.** Keep the `switch` over `b.type` exhaustive (`never` check). A new block type then fails to compile in every exporter instead of silently dropping content.
- **Binary vs text.** The `Uint8Array | string` return covers both. Normalize at the HTTP boundary using `mime`.
- **Async/streaming.** Large PDFs or EPUBs may need a stream. Change the return type to `ReadableStream` when you hit that.

## When to upgrade

- Many exporters need to share a long fixed pipeline (header, body, footer in the same order): add **Template Method** inside a base class or helper.
- Output is built stepwise with lots of state (EPUB manifest, spine, zip entries): give that exporter an internal **Builder**.
- You add many other operations over the document tree: switch to **Visitor**.

Start with Strategy plus the registry. It is the smallest thing that handles your growth.
