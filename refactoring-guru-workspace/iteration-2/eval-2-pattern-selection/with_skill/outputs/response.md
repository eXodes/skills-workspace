# Document export: pick Visitor, with a small registry for selection

## Recommendation

**Visitor** over a document tree. Each export format is one visitor class. Use a plain lookup map to pick the visitor by format name.

## Why it fits

Your two axes of change:

- **Formats** (PDF, HTML, Markdown, later DOCX, EPUB) grow often.
- **Element types** (header, body text, image, table) are stable.

Visitor suits this case: operations change often, the object structure rarely. Adding DOCX means adding one class. No existing element or exporter changes (Open/Closed).

Without a pattern you get a **Switch Statements** smell: `if format == "pdf" ... elif "html" ...` inside every element's render logic. Every new format would also cause **Shotgun Surgery**, touching every element.

## Structure

```
Document            // holds a list of Element
  elements: Element[]
  accept(v: ExportVisitor) -> for each element: element.accept(v)

interface Element { accept(v: ExportVisitor) }
  Header(level, text)     accept(v) { v.visitHeader(this) }
  Paragraph(text)         accept(v) { v.visitParagraph(this) }
  Image(src, alt)         accept(v) { v.visitImage(this) }
  Table(rows)             accept(v) { v.visitTable(this) }

interface ExportVisitor
  visitHeader(h)
  visitParagraph(p)
  visitImage(i)
  visitTable(t)
  result() -> bytes/string

class PdfExporter      implements ExportVisitor
class HtmlExporter     implements ExportVisitor
class MarkdownExporter implements ExportVisitor
// later: DocxExporter, EpubExporter

exporters = { pdf: PdfExporter, html: HtmlExporter, md: MarkdownExporter }

export(doc, format):
  v = new exporters[format]()
  doc.accept(v)
  return v.result()
```

Each exporter holds its own state (output buffer, PDF cursor, EPUB manifest) across the traversal. Visitor lets you accumulate state naturally.

## Trade-offs

- **Adding an element type** (say, Footnote) forces you to update every visitor. Fine if elements stay stable. If they won't, Visitor is the wrong choice.
- Visitor needs elements to expose enough data. That can loosen encapsulation a little.
- **Nested content** (tables with cells that hold paragraphs) fits well. Make Table and Cell Composite nodes, and have visitors recurse.

## Alternatives considered

| Option | Verdict |
|---|---|
| **Strategy** (one `Exporter` interface with `export(doc)`) | Simpler, and fine if the per-element logic is small. But each exporter must then re-implement document traversal and a type switch, which brings back the Switch Statements smell. |
| **Template Method** (base `Exporter` with abstract `renderHeader`, `renderBody`...) | Works and is simple. It uses inheritance, so you get one subclass per format and a fixed algorithm skeleton. Choose it if traversal order is identical everywhere and you want it centralised. Visitor's `Document.accept` already does that. |
| **Abstract Factory** | Overkill. You have no families of related products to keep compatible. |

If you want the lightest option and elements are few, Template Method is the fallback. Visitor is better when you expect more formats and want each format fully self-contained.

## Things to watch

- **Don't over-build now.** With 3 formats, a Visitor is justified because you already expect 2 more. If you only ever had 2, a plain function per format would do.
- Image handling differs a lot (embed base64 in HTML, link in Markdown, bundle in EPUB). Keep asset resolution inside each visitor, or pass a shared asset resolver in through its constructor.
- Shared helpers (escaping, heading numbering) belong in small utility functions or a base class. Don't duplicate them across visitors (**Duplicate Code**).
