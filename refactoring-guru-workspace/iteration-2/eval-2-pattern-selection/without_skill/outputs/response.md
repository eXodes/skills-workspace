## Short answer

Use **Strategy** (one exporter per format) combined with a **Visitor-style walk** (or Builder) over a format-agnostic document model. Skip a big `switch (format)`.

Your axes of change:

- **Formats grow** (DOCX, EPUB): this is the axis you want cheap.
- **Element types are stable** (header, body text, image, table): this is the axis you can afford to make expensive.

When new operations (formats) are added often and the element set rarely changes, Visitor fits well. Each format becomes one class, and adding DOCX touches nothing that exists.

## Structure

```
Document (model)  -->  walks elements  -->  Renderer (interface)
                                              |- PdfRenderer
                                              |- HtmlRenderer
                                              |- MarkdownRenderer
                                              |- (later) DocxRenderer, EpubRenderer
```

### 1. Format-agnostic document model

```ts
type Block =
  | { type: 'heading'; level: number; text: string }
  | { type: 'paragraph'; text: string }
  | { type: 'image'; src: string; alt?: string }
  | { type: 'table'; header: string[]; rows: string[][] };

interface Doc { title: string; blocks: Block[] }
```

### 2. Renderer interface (the Visitor/Strategy contract)

```ts
interface Renderer {
  begin(doc: Doc): void;
  heading(b: Extract<Block, { type: 'heading' }>): void;
  paragraph(b: Extract<Block, { type: 'paragraph' }>): void;
  image(b: Extract<Block, { type: 'image' }>): void;
  table(b: Extract<Block, { type: 'table' }>): void;
  end(): Uint8Array | string; // the finished artifact
}
```

Each format implements these four methods and keeps its own state (a PDF page cursor, an HTML string buffer, and so on). Format-specific logic for headers, body text, images and tables lives in exactly one class per format.

### 3. One shared walker

```ts
function exportDoc(doc: Doc, r: Renderer) {
  r.begin(doc);
  for (const b of doc.blocks) {
    switch (b.type) {
      case 'heading':   r.heading(b); break;
      case 'paragraph': r.paragraph(b); break;
      case 'image':     r.image(b); break;
      case 'table':     r.table(b); break;
    }
  }
  return r.end();
}
```

With a TypeScript discriminated union plus an exhaustiveness check (`const _: never = b`), adding a new block type produces compile errors in every renderer. That is the Visitor trade-off, and the compiler makes it safe.

### 4. Registry to pick the strategy

```ts
const renderers = {
  pdf: () => new PdfRenderer(),
  html: () => new HtmlRenderer(),
  md: () => new MarkdownRenderer(),
} satisfies Record<string, () => Renderer>;

export const exportAs = (doc: Doc, fmt: keyof typeof renderers) =>
  exportDoc(doc, renderers[fmt]());
```

Adding DOCX or EPUB means writing `DocxRenderer`, then adding one line to the registry. No existing code changes (Open/Closed).

## Why this and not the alternatives

| Option | Verdict |
|---|---|
| `if/switch` on format inside each element handler | Every new format edits every handler. This is the shotgun-surgery problem you are trying to avoid. |
| Plain Strategy, one `export(doc)` method per format | Fine, but each exporter re-implements the traversal. The shared walker removes that duplication. |
| Template Method (abstract base class) | Works, but inheritance couples formats to the base class. Prefer composition here. |
| Builder | Close cousin. Use the name Builder if the renderer's main job is assembling a complex product step by step (PDF and EPUB are like this). The structure is the same as above. |
| Visitor with `accept()` on every element class | Classic form, needed in languages without discriminated unions. In TS, JS or Python, a `switch` on a tagged union does the same job with less ceremony. |

## Caveats

- **Adding a new block type** (say, code blocks or footnotes) touches every renderer. If element types start changing as often as formats, Visitor stops paying off. Then reconsider, for example by giving each element a `render(ctx)` method with per-format overrides.
- **Shared logic** (escaping, image fetching, table column widths) goes in plain helper functions or a small shared module that renderers call. Don't put it in a base class.
- **Binary vs text outputs**: PDF, DOCX and EPUB are binary or zip-based, while HTML and Markdown are text. Having `end()` return `Uint8Array | string`, or always a `Blob`/`Buffer`, keeps the caller uniform.
- **Inline formatting** (bold, links) inside paragraphs: model it as inline nodes now, not as raw strings, or each renderer will end up parsing it differently.
- **Don't over-build**: with three formats, the interface, the walker and the registry are all you need. No factories, abstract factories or plugin systems until a fourth or fifth format shows you need them.
