## Recommendation: Strategy, one exporter class per format

Each format is a different algorithm for the same task (turn a document into bytes). Strategy puts each variant in its own class behind one interface. Adding DOCX or EPUB then means adding a class, not editing existing code (Open/Closed).

```ts
interface Exporter {
  header(h: Heading): string;
  body(p: Paragraph): string;
  image(i: Image): string;
  table(t: Table): string;
  finish(parts: string[]): Uint8Array;   // wrap, zip, paginate, etc.
}

class HtmlExporter implements Exporter { /* ... */ }
class MarkdownExporter implements Exporter { /* ... */ }
class PdfExporter implements Exporter { /* ... */ }

class DocumentExporter {                 // the context
  constructor(private exporter: Exporter) {}
  export(doc: Document): Uint8Array {
    const parts = doc.blocks.map(b => {
      switch (b.type) {
        case "heading":   return this.exporter.header(b);
        case "paragraph": return this.exporter.body(b);
        case "image":     return this.exporter.image(b);
        case "table":     return this.exporter.table(b);
      }
    });
    return this.exporter.finish(parts);
  }
}

// Selection: one lookup, not a per-format switch spread around the code
const exporters = { pdf: new PdfExporter(), html: new HtmlExporter(), md: new MarkdownExporter() };
new DocumentExporter(exporters[format]).export(doc);
```

Adding EPUB: write `EpubExporter`, register it in the map. Nothing else changes.

## Why this fits

- The axis that will grow is formats. The set of block types (heading, paragraph, image, table) is small and stable.
- Each format's logic for headers, images and tables stays together in one file, not scattered across `if (format === ...)` branches in four methods.
- Strategies are independent and chosen by the caller, which is what you have (the user picks a format).

## Ruled out

- **Template Method** (abstract `Exporter` base class with overridable steps): fine if formats share a lot of skeleton, but yours differ in every step, so you would inherit little. It also locks you into inheritance. Reasonable alternative if you later find a shared pipeline (for example HTML and EPUB are both HTML underneath).
- **Visitor**: the textbook fit when the operations grow and the element classes rarely change, and that is your shape. Use it if your document is already a tree of node classes (`Heading`, `Table`, ...), because `exporter.visit(node)` replaces the `switch` above. Cost: adding a new block type means touching every exporter, and you need `accept` methods on every node. For four block types, Strategy with a switch is less ceremony.
- **Factory Method / Abstract Factory**: these answer "which object do I create", not "how do I vary the algorithm". A plain map (above) already does the selection.
- **Builder**: only worth it if document assembly is complex per format. Revisit it for EPUB, which is a zip of several files.

## Trade-offs

- The `switch` on block type lives in `DocumentExporter`, once. If block types start growing too, move to Visitor.
- Strategy is overkill with two stable formats. At three, with two more planned, it is justified.
- In a language with function values you can skip the classes and register `{ header, body, image, table }` objects per format. Keep a class when an exporter holds state (PDF page layout, image caching).

## Steps

1. Pick the smallest format (Markdown) and write `MarkdownExporter` plus `DocumentExporter` around it. Add a test with a sample document.
2. Add HTML. Extract anything shared (escaping, image path handling) into plain helper functions, not a base class.
3. Add PDF, then the map lookup.
4. If a `switch (format)` already exists in your code, replace it by moving each branch into its exporter (Extract Method, Move Method, then Replace Conditional with Polymorphism). Run tests between steps.
