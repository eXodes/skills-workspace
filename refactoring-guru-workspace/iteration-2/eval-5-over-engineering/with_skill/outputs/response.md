No, skip all three. For three settings from one JSON file, this is over-engineering. The plan adds about six classes and gets you nothing you will use.

## Why each piece doesn't fit

- **AbstractConfigFactory + Json/Yaml subclasses.** This is Abstract Factory, which exists for *families of matching products*. You have one product (a config) and one format (JSON). It is Speculative Generality: you pay now for a YAML future you said you don't plan. If YAML ever shows up, adding a parser behind a function is a ten-minute change.
- **ConfigBuilder + Director.** Builder is for objects with many optional constructor parameters or step-by-step assembly. Three fields is not that. The Director only helps when you have several recipes for the same product, and you have none.
- **Singleton.** It hides the dependency and makes tests awkward, because every test shares or has to reset global state. Load once at startup and pass the object to whoever needs it.

## What to write instead

```ts
type Config = { apiUrl: string; timeoutMs: number; verbose: boolean };

const defaults: Config = { apiUrl: "http://localhost:3000", timeoutMs: 5000, verbose: false };

export function loadConfig(path: string): Config {
  const raw = JSON.parse(readFileSync(path, "utf8"));
  return { ...defaults, ...raw };
}

// main
const config = loadConfig(configPath);
runCli(config);
```

- Defaults cover optional fields, which is the only job Builder would have done here.
- Validate at this boundary (missing `apiUrl`, `timeoutMs` not a number) and throw a clear error. That is the one piece of real logic worth adding.
- Pass `config` as a parameter or constructor argument. That gives you a single instance without Singleton, and tests just pass a literal object.

## When to revisit

- **A second format shows up.** Pick the parser by file extension inside `loadConfig`. That is a two-branch conditional, and it is fine.
- **Many formats or sources** with real variation (files, env, remote). Then consider Strategy, or simply a map of `extension -> parse function`. Still no factory hierarchy.
- **Many optional fields with complex construction.** Then Builder or Introduce Parameter Object earns its place.

**Trade-off:** the plain function gives up nothing today. If requirements change, extracting a seam later (Extract Method, then a pattern if needed) is cheap, and you will know the real shape of the variation instead of guessing it.
