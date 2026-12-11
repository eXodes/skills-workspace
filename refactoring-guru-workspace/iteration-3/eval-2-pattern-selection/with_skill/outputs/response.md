## Recommendation: Strategy, one exporter class per format

Your code has one job (export a document) with several interchangeable ways to do it (PDF, HTML, Markdown, later DOCX and EPUB). That is the textbook case for **Strategy**. Adding a format means adding a class. Nothing existing gets edited, so the Open/Closed benefit is the point here.

### Structure

```
interface DocumentExporter {
    export(doc: Document): bytes
}

class PdfExporter      implements DocumentExporter { ... }
class HtmlExporter     implements DocumentExporter { ... }
class MarkdownExporter implements DocumentExporter { ... }
// later: DocxExporter, EpubExporter

class ExportService {
    exporters: Map<format, DocumentExporter>
    export(doc, format) { return exporters[format].export(doc) }
}
```

- `ExportService` is the context. Callers pass a format name and never see a concrete exporter.
- The format-to-exporter lookup is a plain map. A Factory Method or Abstract Factory is not needed for this.
- Each exporter owns its own header, body, image and table logic. The `if format == "pdf"` branches never exist in shared code.

### Handling "different logic for headers, body, images, tables"

Two sensible ways to organize the inside of an exporter:

1. **Walk the document, one method per element kind.** If your `Document` is a list or tree of typed nodes (heading, paragraph, image, table), give each exporter `renderHeader`, `renderBody`, `renderImage`, `renderTable`. This is a lightweight **Visitor**: the element set is small and stable, and the operations (formats) are what grow, which is exactly when Visitor pays off. Your one cost is that adding a new element type later (say, lists or footnotes) means touching every exporter.
2. **Shared skeleton, varying steps (Template Method).** If every format follows the same sequence (front matter, then headers, then body, then closing), put that sequence in an abstract base class and let each format override the steps. It removes duplicated orchestration, but it ties you to inheritance and a fixed skeleton. EPUB, which is packaged as a zip of XHTML files, may not fit the skeleton cleanly.

Start with option 1 without the full double-dispatch `accept(visitor)` machinery. A `switch` on node type inside each exporter, or plain polymorphism if you control the node classes, is enough until you have a reason to add more.

### What I ruled out

- **Plain if/else or switch on format:** works for three formats, but you have already said the list will grow, and each new format would edit every branch.
- **Bridge:** only worth it if the document types themselves also vary (invoices vs. reports) and you want both hierarchies to evolve independently. Add it if that happens.
- **Abstract Factory:** it is for families of objects that must match. Here one exporter per format covers it.
- **Builder:** relevant only if assembling the output object step by step is the hard part. It is not what varies in your problem.

### Trade-offs

- More classes and one level of indirection compared with a switch. With only 2 or 3 stable formats, a switch would be fine. Your DOCX and EPUB plans are what justify the pattern.
- Common helpers (escaping text, resolving image paths) will start being duplicated across exporters. Pull them into shared utility functions or a small helper class, not a base class, unless you go with the Template Method approach.
- If your language has first-class functions, a `Map<format, (doc) => bytes>` is a valid Strategy with less ceremony. Use classes once the exporters need their own helpers or state.

### Next step

Write `HtmlExporter` first. It is the easiest to eyeball and will show what the `DocumentExporter` interface really needs before you commit it for PDF or EPUB.
