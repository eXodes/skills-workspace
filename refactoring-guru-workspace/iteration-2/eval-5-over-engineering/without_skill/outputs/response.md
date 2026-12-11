No, that's over-engineered. Three settings from one JSON file needs one function.

## Why each piece doesn't earn its place

- **AbstractConfigFactory + Json/Yaml subclasses**: you have one format and no plans for another. This is a hierarchy with one real implementation and one imaginary one. If YAML ever shows up, swapping the parser inside one function is a ten-minute change.
- **ConfigBuilder + Director**: Builder is for objects with many optional parameters or multi-step construction. Three fields don't qualify, and a Director only makes sense when you have several recipes for building the same thing. An object literal with defaults covers it.
- **Singleton**: this is the worst of the three. It's global mutable state, it makes tests awkward (you have to reset it between cases), and it hides the dependency. Load once at startup and pass the result to what needs it. In Node, a module is already a singleton if you really want one.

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

Call `loadConfig` once in your entry point and pass the result down.

## Worth adding (cheap, and it matters)

- **Validation**: this is a trust boundary. Check types, since `timeoutMs: "5000"` will bite later. A small schema (zod, or a few `typeof` checks) is enough.
- **Clear errors**: a missing file or malformed JSON should say which file and why, not dump a stack trace.

## When the patterns would make sense

- **Factory/strategy**: when a second format is real. Then pick the parser by file extension. Still a function, not a class hierarchy.
- **Builder**: when config grows to many options with complex assembly.
- **Singleton**: basically never for this. Pass the config in.

Start with the function. Refactor when a requirement shows up, not before.
