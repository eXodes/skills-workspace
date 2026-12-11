No, skip all three. This is over-engineered for three settings from one JSON file.

**Why each one doesn't fit**

- **AbstractConfigFactory + JsonConfigFactory/YamlConfigFactory:** Abstract Factory exists for families of matching products. You have one product (`Config`) and one format. A YamlConfigFactory you will never write is Speculative Generality. If YAML ever shows up, adding a parser then costs about the same as the abstraction costs now.
- **ConfigBuilder + Director:** Builder is for objects with many optional parameters or multi-step assembly. Three fields don't qualify. A Director only pays off when you have several recipes for building the same thing, and you have none.
- **Singleton:** It hides a dependency behind global state and makes tests awkward, because you can't hand a test its own config. Load once at startup and pass the object in.

**What to write**

```ts
interface Config {
  apiUrl: string;
  timeoutMs: number;
  verbose: boolean;
}

const defaults: Config = { apiUrl: "https://api.example.com", timeoutMs: 5000, verbose: false };

function loadConfig(path: string): Config {
  const raw = JSON.parse(readFileSync(path, "utf8"));
  return { ...defaults, ...raw };
}

// main()
const config = loadConfig(configPath);
run(config);  // pass it down explicitly
```

That is one function and one type. If you need validation, add it inside `loadConfig` (check types, throw a clear error on bad input). That is a local change, not a new class.

**Trade-off**

You lose nothing you need today. Passing `config` as a parameter is slightly more typing than a global, but it keeps dependencies visible and tests simple.

**When to revisit**

- A second format becomes a real requirement: extract the parse step into a function chosen by file extension. Only if formats multiply and behave differently does Strategy or Factory Method earn its place.
- Config grows to a dozen or more fields with optional groups: consider Builder then, or Introduce Parameter Object style grouping.
- Several modules need the same settings and threading it through gets painful: that is a dependency-injection question, still not a Singleton.

Rule of thumb: build for the change you expect, not the one you can imagine.
