No, that's over-engineered. For three settings from one JSON file, skip all of it.

## Why each piece doesn't earn its place

- **AbstractConfigFactory + Json/Yaml subclasses**: a factory hierarchy exists to swap formats. You only use JSON and have no plans for YAML, so you'd be building (and maintaining) an extension point nobody will use. If YAML ever shows up, adding it then is a small change.
- **ConfigBuilder + Director**: Builder pays off when construction has many optional parts or multiple representations. Three fields with defaults don't need it. A Director adds a second class to encode "how to build", and there's only one way.
- **Singleton**: this is the worst of the three. It's global mutable state, it makes tests painful (you can't easily swap config per test), and it hides the dependency. Load once at startup and pass the object in.

## What to write instead

```ts
import { readFileSync } from "node:fs";

export interface Config {
  apiUrl: string;
  timeoutMs: number;
  verbose: boolean;
}

const defaults: Config = {
  apiUrl: "https://api.example.com",
  timeoutMs: 5000,
  verbose: false,
};

export function loadConfig(path: string): Config {
  const raw = JSON.parse(readFileSync(path, "utf8"));
  return { ...defaults, ...raw };
}
```

Call it once in `main()` and pass the result to whatever needs it.

- Plain function plus a type: no classes needed.
- Defaults live in one object.
- Tests just call `loadConfig(tmpPath)` or construct a `Config` literal directly.

## Worth adding (cheap, and real)

- **Validation** at the boundary: check types of the three fields (or use a small schema lib like zod if you already have it), and fail with a clear message naming the bad key.
- **Missing file** handling: decide whether it's an error or falls back to defaults.

## When to revisit

- Add a second format: add a `parse` step chosen by file extension. A one-line switch, not a factory hierarchy.
- Config grows to dozens of fields with complex assembly: consider a builder then.
- Need a shared instance: passing the object (or a module-level `const config = loadConfig(...)` at the entry point) covers it without a Singleton class.
