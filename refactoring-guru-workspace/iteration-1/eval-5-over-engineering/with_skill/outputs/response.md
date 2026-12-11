No, skip all of it. For three settings from one JSON file, this plan adds a lot of structure and no benefit.

**What each piece costs you**

- **AbstractConfigFactory + JsonConfigFactory + YamlConfigFactory:** you only use JSON and have no YAML plans. That is a factory hierarchy for one product, and the YamlConfigFactory would be speculative code that nobody tests. If YAML ever shows up, adding it then is a small change: Extract Method on the parse step, or Replace Conditional with Polymorphism if a real second format has to coexist.
- **ConfigBuilder + Director:** Builder pays off when an object has many optional parameters or is assembled in steps (a telescoping constructor). Three fields is neither. The Director adds a second class to coordinate a one-step build.
- **Singleton:** it hides a global dependency, makes tests awkward (you cannot easily swap or reset the config), and gains nothing here. Load the config once at startup and pass the object to whatever needs it.

**What to write instead**

```ts
type Config = { apiUrl: string; timeoutMs: number; verbose: boolean };

const defaults: Config = { apiUrl: "http://localhost:3000", timeoutMs: 5000, verbose: false };

export function loadConfig(path: string): Config {
  const raw = JSON.parse(readFileSync(path, "utf8"));
  return { ...defaults, ...raw };
}

// in main()
const config = loadConfig(configPath);
run(config);
```

One function, one type, no extra classes. Add validation (a type check on `timeoutMs`, say) inside `loadConfig` if you want bad files to fail early. Tests call `loadConfig` with a fixture path, or you construct a `Config` literal directly, so you need no singleton reset.

**When to revisit**

- A second format (YAML, TOML) gets a real user: extract the parse step, then pick a parser by file extension. A small function is enough, with no factory.
- The config grows to many optional fields with complex defaults: that is when Builder starts to earn its place.
- Something truly needs one shared instance: pass it in explicitly before reaching for Singleton.

The test for any pattern is whether it makes an expected change easier. Here the changes you fear (YAML, many fields) are not coming, so building for them is cost with no payoff.
