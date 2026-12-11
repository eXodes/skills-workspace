No, that's over-engineering. Three settings from one JSON file needs one function.

## Why each piece doesn't earn its place

- **AbstractConfigFactory + Json/Yaml subclasses**: the factory exists to swap formats. You have one format and no plans for another. A YamlConfigFactory with no caller is dead code. If YAML ever shows up, extracting a parser then is a 10-minute refactor.
- **ConfigBuilder + Director**: Builder pays off when construction has many optional parameters or multiple representations. Three fields with defaults is an object literal. A Director only makes sense when you have several reusable build recipes. You have none.
- **Singleton**: this is the worst of the three. It is global mutable state that makes tests order-dependent, and it hides the dependency (callers reach for `Config.instance` instead of declaring what they need). "Load once" is already solved by calling the function once in `main` and passing the result down.

## What to write instead

```ts
import { readFileSync } from "node:fs";

export interface Config {
  apiUrl: string;
  timeoutMs: number;
  verbose: boolean;
}

const defaults: Config = { apiUrl: "http://localhost:3000", timeoutMs: 5000, verbose: false };

export function loadConfig(path: string): Config {
  const raw = JSON.parse(readFileSync(path, "utf8"));
  const config = { ...defaults, ...raw };
  if (typeof config.apiUrl !== "string") throw new Error("config: apiUrl must be a string");
  if (typeof config.timeoutMs !== "number") throw new Error("config: timeoutMs must be a number");
  if (typeof config.verbose !== "boolean") throw new Error("config: verbose must be a boolean");
  return config;
}
```

In `main`, call `const config = loadConfig(path)` once and pass `config` to whatever needs it.

- **Validation stays.** A config file is a trust boundary, so check types and fail with a clear message. If it grows, swap the checks for zod or similar.
- **Testing is trivial.** Pass a different path, or split out a `parseConfig(text)` if you want to test without touching the filesystem.
- **Passing it explicitly** gives you everything a Singleton would, without the global state.

## When to revisit

- **A second format shows up**: branch on file extension inside `loadConfig`, or split out a `parse` step. A factory is still unnecessary at two formats.
- **Config grows to 15+ fields with layered sources** (file, env, flags): then a small layering function is justified. Still not a Builder/Director.
- **Real need for runtime reload or shared mutable state**: reconsider then, with a concrete requirement.

Rule of thumb: patterns solve problems you have. Don't pre-pay for flexibility you've said you don't need.
