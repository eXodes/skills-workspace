# Document export: which pattern?

**Short answer: Strategy** (one exporter class per format, picked at runtime), with a **Visitor** over the document tree if your document model is stable. Add **Template Method** only if the exporters turn out to share a real skeleton.

---

## 1. The problem to avoid

The naive version is one `DocumentExporter` with `if (format == PDF) ... else if (format == HTML) ...` inside `renderHeader`, `renderBody`, `renderImage`, `renderTable`. That is the **Switch Statements** smell. Adding DOCX and EPUB means editing every method (**Shotgun Surgery**), and the class grows into a **Large Class**. Fix: **Replace Conditional with Polymorphism**, which leads to Strategy.

## 2. Why Strategy fits

- Same job (export a document), interchangeable algorithms (PDF, HTML, Markdown, later DOCX, EPUB).
- The caller picks the format at runtime, from a user choice.
- Adding a format = adding one class. Nothing existing changes (Open/Closed).
- Uses composition, so no deep inheritance tree.

## 3. Structure

```
interface DocumentExporter {
  export(doc: Document): Bytes
}

class PdfExporter      implements DocumentExporter { ... }
class HtmlExporter     implements DocumentExporter { ... }
class MarkdownExporter implements DocumentExporter { ... }
// later: DocxExporter, EpubExporter

class ExportService {
  exporters: Map<Format, DocumentExporter>   // registry, no switch
  export(doc, format) { return exporters[format].export(doc) }
}
```

Each exporter owns its own logic for headers, body text, images and tables. Format-specific code stays in one place.

## 4. Handling the four element types

Each format needs different logic for headers, body, images and tables. There are two reasonable ways to organise that, depending on what changes more often.

**Option A: Visitor (recommended if the document model is stable)**
Your document is a tree: `Heading`, `Paragraph`, `Image`, `Table`. Each node has `accept(visitor)`. Each exporter is a visitor with `visitHeading`, `visitParagraph`, `visitImage`, `visitTable`.
- Pro: new formats = new visitor, no node classes touched. Fits your "format might grow" requirement exactly.
- Con: adding a new node type (say `Footnote`) means updating every visitor. Do not use it if the element set changes often.

**Option B: Template Method (if exporters share a skeleton)**
An abstract `BaseExporter` defines `export()` as a fixed sequence (open, headers, body, images, tables, close) with abstract steps that subclasses fill in.
- Pro: removes duplicated flow across exporters.
- Con: inheritance coupling, and Liskov problems if one format (e.g. Markdown, which has no real "page") needs to skip or bend a step.
- Note: Template Method uses inheritance, Strategy uses composition. You can combine them: Strategy as the outer shape, Template Method inside for shared steps.

**My pick:** Strategy + Visitor. Start with plain Strategy and a `switch` on node type inside each exporter. Move to Visitor once you have three or more formats and the switches start to repeat.

## 5. What to watch out for

- **Do not over-build.** With three formats and a fixed element set, plain Strategy is enough. Visitor and Template Method are optional upgrades, not day-one requirements.
- **Prefer a registry over a switch** for picking the exporter, or you reintroduce the smell one level up. A simple Factory Method or a map is fine. Abstract Factory is overkill here (one product family).
- **Keep the document model format-agnostic.** No HTML or PDF concepts inside `Document`. Otherwise every new format leaks back into the model.
- **Shared helpers, not shared base class.** Escaping, image decoding and table-width calculation can live in small utility classes the exporters call (composition over inheritance).
- **Format quirks are real.** EPUB needs packaging (zip, manifest), PDF needs pagination. Expect `export()` to need an options object. Use **Introduce Parameter Object** rather than long parameter lists. If options get complex, **Builder** can assemble the output step by step.
- **Languages with first-class functions:** a map of `format -> function` can replace the Strategy classes. Same idea, less ceremony.

## 6. Other things worth checking

- If the same document will later go through more than export (validate, count words, index), Visitor pays off even more.
- If exporters need to be wrapped with extras like logging or caching, **Decorator** around `DocumentExporter` handles that without touching them.

---

**Reference files read:** `references/pattern-selection-guide.md`, `references/design-patterns.md` (Strategy, Template Method, Visitor, Builder, Bridge entries).
