## Recommendation: Strategy

Use **Strategy**. Each export format is one interchangeable algorithm for the same task ("render this document"). Adding DOCX or EPUB means adding one class. Nothing existing changes.

## Structure

```
interface DocumentExporter {
  header(doc.header): Output
  body(paragraph): Output
  image(image): Output
  table(table): Output
  finish(parts): bytes          // assemble final file
}

class PdfExporter      implements DocumentExporter { ... }
class HtmlExporter     implements DocumentExporter { ... }
class MarkdownExporter implements DocumentExporter { ... }
// later: DocxExporter, EpubExporter

class ExportService {
  constructor(exporters: Map<format, DocumentExporter>)
  export(doc, format) {
    exporter = exporters.get(format)
    parts = doc.blocks.map(b => dispatch(b, exporter))
    return exporter.finish(parts)
  }
}
```

- The client (UI/API) picks the format. `ExportService` is the context and never branches on format.
- The format-to-exporter lookup is a plain map. Skip a factory class. Without the map you would end up with `if (format == "pdf") ... else if ...`, which is the switch you are trying to avoid.
- Where the format-specific logic lives: each exporter owns its headers, body text, images and tables. All PDF knowledge stays in `PdfExporter`.

## Why not the alternatives

- **Template Method** (abstract `Exporter` with a fixed skeleton, subclasses fill in steps): fits if all formats really share the same step order. It uses inheritance and fixes the choice at class level. Use it only to pull genuinely duplicated skeleton code up. Do not make it the main design. You can combine the two: Strategy for the family, with a small shared base class if duplication shows up.
- **Visitor**: it fits "many operations over a stable set of element types", and exporters are such operations. But it needs double dispatch (`accept`/`visit`) on every element class. It also makes adding a new element type (say, footnotes) touch every exporter, which is the same cost the plain Strategy has. Choose Visitor only if the document is a real tree (nested sections, Composite) and you want traversal separated from the model. For a flat list of blocks, a `switch` on block type inside the service is simpler.
- **Factory Method / Abstract Factory**: these solve how to create exporters, not how they differ. The map above covers creation.

## Trade-offs

- One class per format. That is the point, but it is more files than a single `switch`.
- Adding a new element type (for example footnotes) means adding a method to the interface and every exporter. Keep the element set small and stable.
- Clients must know which format to ask for. That is fine here, since the user chooses.
- If your language has first-class functions and the logic per format were small, plain functions in a map would do. With four element types per format, classes are justified.

## Overkill check

With only 3 formats that never grow, a `switch` in one function would be enough. You expect DOCX and EPUB, and each format has real logic in four areas. That makes Strategy worth it.

## How to start

1. Build `HtmlExporter` first, behind the interface.
2. Add Markdown and PDF.
3. Add the map and `ExportService`.
4. Test each exporter against the same sample document.
