## Short answer

Use **Strategy**: one exporter per format, all behind a common interface. Add a small **Factory** (a registry or map) to pick the exporter by format name. If your document is a tree of node types (heading, paragraph, image, table), the exporter works like a **Visitor**. That is how you handle "different logic for headers, body, images, tables".

## Why this fits

- Each format is a family of interchangeable algorithms with the same input (a document) and a different output (bytes).
- Adding DOCX or EPUB means adding one class. You don't touch existing exporters or the calling code (Open/Closed).
- It replaces the `if format == "pdf" ... elif format == "html" ...` chains that otherwise spread through your code.

## Structure

```ts
// Document model: format-agnostic
type Node =
  | { type: "heading"; level: number; text: string }
  | { type: "paragraph"; text: string }
  | { type: "image"; src: string; alt?: string }
  | { type: "table"; rows: string[][] };

interface Document { title: string; nodes: Node[] }

// Strategy interface: one method per element type
interface Exporter {
  readonly format: string;
  begin(doc: Document): void;
  heading(n: Extract<Node, { type: "heading" }>): void;
  paragraph(n: Extract<Node, { type: "paragraph" }>): void;
  image(n: Extract<Node, { type: "image" }>): void;
  table(n: Extract<Node, { type: "table" }>): void;
  finish(): Uint8Array | string;
}

// Shared traversal lives in one place (Template Method style)
function export_(doc: Document, exporter: Exporter) {
  exporter.begin(doc);
  for (const n of doc.nodes) exporter[n.type](n as any);
  return exporter.finish();
}

// Concrete strategies
class MarkdownExporter implements Exporter { /* ... */ }
class HtmlExporter implements Exporter { /* ... */ }
class PdfExporter implements Exporter { /* ... */ }

// Registry (simple factory)
const exporters = new Map<string, () => Exporter>([
  ["md", () => new MarkdownExporter()],
  ["html", () => new HtmlExporter()],
  ["pdf", () => new PdfExporter()],
]);

export function exportDocument(doc: Document, format: string) {
  const make = exporters.get(format);
  if (!make) throw new Error(`Unsupported format: ${format}`);
  return export_(doc, make());
}
```

Adding EPUB: write `EpubExporter` and register it with one line. Nothing else changes.

## Trade-offs and variations

- **Strategy with one `export(doc)` method per format** is the simplest option. Each class walks the document itself. Pick this if you only have 3 to 5 formats and little shared traversal. The cost is that every format repeats the loop.
- **Per-element methods (above)** give you compile-time checks that each new format handles every element type. The cost is that adding a new element type (say, "code block" or "footnote") means touching every exporter. This is the usual Visitor trade-off: easy to add formats, harder to add node types. Formats are your stated axis of growth, so it fits.
- **Builder** also fits if the output is assembled step by step (PDF page layout, EPUB packaging). It is optional. You can use a builder inside an exporter when the output object is complex.
- **Template Method / base class** is useful for sharing code. For example, HTML and EPUB both emit XHTML, so `EpubExporter` can compose or reuse `HtmlExporter` for body content and add the packaging. Prefer composition over inheritance here.
- Don't use a big `switch` on format, and don't make `Document` itself know how to export (`doc.toPdf()`). That ties the model to every format.

## Practical tips

- Keep the document model free of any format knowledge.
- Put format-specific dependencies (a PDF library, a zip library for EPUB) inside their own exporter so the others don't need them.
- Test each exporter with the same sample document and compare output against stored snapshots.
