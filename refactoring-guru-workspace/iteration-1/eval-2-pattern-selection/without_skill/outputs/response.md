# Recommendation: Strategy (plus a small registry), with Visitor or Builder for the traversal

## Short answer

Use **Strategy**. Each export format is one interchangeable strategy behind a common interface. Adding DOCX or EPUB then means adding one class, with no edits to existing exporters or to the calling code (Open/Closed Principle).

Your four concerns (headers, body text, images, tables) are the same for every format. Only the rendering differs. That points to a second pattern for walking the document.

## Structure

```
Document (format-neutral model: Heading, Paragraph, Image, Table nodes)
    |
    v
ExportService --uses--> DocumentExporter (interface)
                              ^
        +---------------------+---------------------+
   PdfExporter          HtmlExporter         MarkdownExporter   (later: DocxExporter, EpubExporter)
```

### 1. Format-neutral document model

Keep your document as plain data. It knows nothing about PDF, HTML or Markdown.

```ts
type Node =
  | { type: 'heading'; level: number; text: string }
  | { type: 'paragraph'; text: string }
  | { type: 'image'; src: string; alt?: string }
  | { type: 'table'; header: string[]; rows: string[][] };

interface Document { title: string; nodes: Node[] }
```

### 2. Strategy interface

```ts
interface DocumentExporter {
  readonly format: string;       // 'pdf' | 'html' | 'md' ...
  export(doc: Document): Promise<Uint8Array | string>;
}
```

### 3. Concrete strategies

Each exporter handles all node types its own way. Use a `switch` on `node.type`, or a Visitor if you want the compiler to force every exporter to handle every node type.

```ts
class HtmlExporter implements DocumentExporter {
  readonly format = 'html';
  async export(doc: Document) {
    return doc.nodes.map(n => this.render(n)).join('\n');
  }
  private render(n: Node): string {
    switch (n.type) {
      case 'heading':   return `<h${n.level}>${n.text}</h${n.level}>`;
      case 'paragraph': return `<p>${n.text}</p>`;
      case 'image':     return `<img src="${n.src}" alt="${n.alt ?? ''}">`;
      case 'table':     return renderHtmlTable(n);
    }
  }
}
```

### 4. Selecting the strategy (registry, not if/else)

```ts
class ExportService {
  private exporters = new Map<string, DocumentExporter>();
  register(e: DocumentExporter) { this.exporters.set(e.format, e); return this; }
  export(doc: Document, format: string) {
    const e = this.exporters.get(format);
    if (!e) throw new Error(`Unsupported format: ${format}`);
    return e.export(doc);
  }
}

const service = new ExportService()
  .register(new PdfExporter())
  .register(new HtmlExporter())
  .register(new MarkdownExporter());
```

Adding DOCX: write `DocxExporter`, add one `.register(...)` line.

## Which pattern for the traversal?

| Option | Use when | Trade-off |
|---|---|---|
| `switch` on node type inside each exporter | Few node types, they change rarely. Simplest, and it is the right default. | Adding a node type means touching every exporter (TypeScript's exhaustive `switch` will flag missing cases). |
| **Visitor** | Node types are stable, formats keep growing (your case). | A new format is one new visitor. A new node type touches every visitor. Some boilerplate (`accept`). |
| **Builder** | The output is built step by step and has a complex target structure (PDF pages, EPUB package, DOCX zip). | Extra layer, only worth it if assembly is non-trivial. |

For your situation, **Strategy + switch-per-exporter** is enough to start. Move to Visitor only if node types stay stable and you want compile-time guarantees across many formats.

## Optional: shared skeleton (Template Method)

If the exporters share the same steps (header, then body, then footer), put those in a base class and let subclasses override the format-specific pieces. Prefer composition (Strategy) first. Only add the base class if you see real duplication, since inheritance couples the exporters together.

## Pitfalls to avoid

- **No `if (format === 'pdf') ... else if ...` chains.** That is the smell Strategy removes.
- **Do not put format logic in the Document.** Keep the model neutral, otherwise every new format modifies it.
- **Do not build an abstract factory hierarchy.** A `Map` registry is enough.
- **Heavy dependencies** (PDF or DOCX libraries): keep each behind its exporter so the rest of the app never imports them. Lazy-load if bundle size matters.
- **Format-specific options** (page size, CSS theme): pass an options object into the exporter's constructor or `export()`, not through the shared interface's core signature.

## Summary

- **Strategy** for choosing the format (`DocumentExporter` per format).
- **Registry map** for lookup, so new formats are one class plus one registration.
- **Neutral document model** that exporters read.
- **Visitor** or exhaustive `switch` for handling headers, text, images and tables per format.
