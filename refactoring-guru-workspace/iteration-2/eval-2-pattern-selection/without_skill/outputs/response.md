# Document export: Strategy + Visitor

## Short answer

Use **Strategy** (one exporter class per format) and let each exporter **walk the document's elements** to render them. Put the walking behind a **Visitor** only if the element types are stable and the formats keep growing. They are, so Visitor fits here.

If you want one pattern, pick **Visitor**. The document structure (header, paragraph, image, table) is fixed. The operations (export to PDF, HTML, Markdown, DOCX, EPUB) are what grow. Visitor makes adding a format a new class and nothing else.

## Why not the alternatives

- **if/switch on format**: every new format edits every method. This is the "change 10 files for one feature" problem.
- **Inheritance (`PdfDocument extends Document`)**: couples the model to output formats. Cannot export one document to two formats without conversion.
- **Template Method alone**: fine for the shared skeleton (header, body, footer), but it does not cover per-element logic well by itself.
- **Abstract Factory**: only worth it if each format needs a family of collaborating objects (a PDF font manager plus a PDF page layout). Overkill until proven.

## Structure

```
Document (model, knows nothing about formats)
  elements: Element[]            // Heading, Paragraph, Image, Table

Element
  accept(visitor): void

Visitor / Exporter (interface)
  visitHeading(h)
  visitParagraph(p)
  visitImage(i)
  visitTable(t)
  result(): Buffer | string

PdfExporter, HtmlExporter, MarkdownExporter   // later: DocxExporter, EpubExporter
```

```ts
interface Exporter {
  heading(h: Heading): void;
  paragraph(p: Paragraph): void;
  image(i: Image): void;
  table(t: Table): void;
  finish(): Uint8Array | string;
}

class Heading   { constructor(public level: number, public text: string) {}
                  accept(e: Exporter) { e.heading(this); } }
class Paragraph { constructor(public text: string) {}
                  accept(e: Exporter) { e.paragraph(this); } }
class Image     { constructor(public src: string, public alt: string) {}
                  accept(e: Exporter) { e.image(this); } }
class Table     { constructor(public rows: string[][]) {}
                  accept(e: Exporter) { e.table(this); } }

type Element = Heading | Paragraph | Image | Table;

class MarkdownExporter implements Exporter {
  private out: string[] = [];
  heading(h: Heading)     { this.out.push(`${"#".repeat(h.level)} ${h.text}`); }
  paragraph(p: Paragraph) { this.out.push(p.text); }
  image(i: Image)         { this.out.push(`![${i.alt}](${i.src})`); }
  table(t: Table) {
    const [head, ...rest] = t.rows;
    this.out.push(
      `| ${head.join(" | ")} |`,
      `| ${head.map(() => "---").join(" | ")} |`,
      ...rest.map(r => `| ${r.join(" | ")} |`),
    );
  }
  finish() { return this.out.join("\n\n"); }
}

// Registry keeps the caller free of "which class?" branching.
const exporters = {
  md: () => new MarkdownExporter(),
  html: () => new HtmlExporter(),
  pdf: () => new PdfExporter(),
} satisfies Record<string, () => Exporter>;

function exportDocument(doc: Document, format: keyof typeof exporters) {
  const exporter = exporters[format]();
  doc.elements.forEach(el => el.accept(exporter));
  return exporter.finish();
}
```

Adding DOCX: write `DocxExporter`, add one line to the registry. Nothing else changes.

## Trade-off to know about

Visitor flips the extension axis:

| You add... | Cost |
|---|---|
| A new format (DOCX, EPUB) | One new class. Easy. |
| A new element type (Footnote, CodeBlock) | New method on the interface and on every exporter. Painful. |

You said formats grow, and your element set (header, body, images, tables) sounds stable, so the trade favors Visitor. If you expect many new element types, use **Strategy** instead: each exporter gets a whole `Document` and does its own traversal, with a small shared helper for common work.

## Practical notes

- **Shared skeleton**: if formats share the same ordering logic (front matter, body, footer), put it in a small **Template Method** base class and let subclasses fill the steps. Do not add it until two exporters actually duplicate code.
- **Stateful output**: PDF and EPUB need a builder-style target (page buffer, zip archive). The exporter owns that state, which is why `finish()` exists. Create a new exporter per export so state never leaks between runs.
- **Images**: let each exporter decide embed vs link (HTML links, PDF and EPUB embed). Keep the fetch/resize step outside the exporters so it is not repeated five times.
- **Test**: one fixture document, one snapshot per format. Adding a format means adding one snapshot.
- **Skip for now**: a plugin system, config objects, and abstract factories. Add them when a third-party format request appears.
