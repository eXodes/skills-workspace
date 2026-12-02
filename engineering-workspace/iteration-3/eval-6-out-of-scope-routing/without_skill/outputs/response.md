# Learning Python from JavaScript

You already know variables, functions, closures, async, and HTTP. Skip beginner courses. Learn the differences, then build something.

## 1. Mental-model differences

| Topic | JavaScript | Python |
|---|---|---|
| Blocks | `{}` and `;` | Indentation (4 spaces) is the syntax |
| Equality | `===` / `==` | `==` (no coercion), `is` for identity |
| Falsy | `0, "", null, undefined, NaN` | `0, "", None, [], {}, set()` (empty containers are falsy) |
| Null | `null` / `undefined` | `None` only |
| Booleans | `true && false \|\| !x` | `True and False or not x` |
| Objects | Object literals / classes | `dict` for data, classes for behavior |
| Arrays | `Array` | `list` (also `tuple` immutable, `set`) |
| String templates | `` `hi ${name}` `` | `f"hi {name}"` |
| Scope | `let`/`const`, block scoped | Function scoped, no declarations (`nonlocal`/`global` to rebind) |
| `this` | Dynamic | Explicit `self` first parameter |
| Modules | `import x from "./x.js"` | `import x`, `from x import y` (file = module) |
| Packages | npm / `package.json` | pip + venv, `pyproject.toml` |

## 2. Python idioms to pick up

```python
# comprehensions replace map/filter
squares = [n * n for n in nums if n % 2 == 0]
by_id = {u["id"]: u for u in users}

# unpacking
first, *rest = items
for i, item in enumerate(items): ...
for k, v in d.items(): ...

# truthiness and defaults
name = user.get("name", "anon")

# context managers (like try/finally, but tidy)
with open("f.txt") as f:
    data = f.read()

# no ++; ranges
for i in range(10): ...

# slicing
items[1:3], items[::-1], items[-1]
```

Gotchas that bite JS developers:
- Mutable default args: `def f(x=[])` shares one list across calls. Use `None`.
- `is` is not `===`. Use `==` for values, `is None` for None.
- Integer division: `/` is float, `//` is floor.
- Lambdas are single-expression only. Use `def`.
- Exceptions: `try / except / else / finally`, `raise`, not `throw`.
- Dicts keep insertion order, but keys must be hashable (no lists as keys).

## 3. Tooling mapping

| JS | Python |
|---|---|
| Node | CPython 3.12+ |
| npm / pnpm | `uv` (fast, modern) or `pip` + `venv` |
| `package.json` | `pyproject.toml` |
| ESLint + Prettier | `ruff` (lint and format) |
| TypeScript | Type hints + `mypy` or `pyright` |
| Jest / Vitest | `pytest` |
| Express / Fastify | FastAPI / Flask |
| `fetch` / axios | `httpx` / `requests` |
| `async/await` | `asyncio` (`async def`, `await`, `asyncio.run`) |
| REPL | `python`, or `ipython` |

Quick start:

```bash
uv init myproj && cd myproj
uv add httpx pytest
uv run pytest
```

## 4. Learning path (about 2 weeks part-time)

1. **Days 1-2:** Skim the official tutorial (docs.python.org/3/tutorial), chapters 3-9. Use the table above as a cheat sheet.
2. **Days 3-5:** Solve 15-20 problems on Exercism's Python track or Advent of Code. Force yourself to use comprehensions, unpacking, and `dict`/`set`.
3. **Week 2:** Build something you would have built in Node. A CLI (`argparse` or `typer`), a scraper (`httpx` + `beautifulsoup4`), or a small API (FastAPI).
4. **Then:** Learn typing, dataclasses, `pathlib`, `itertools`/`collections`, and `asyncio`. Read other people's code.

## 5. Resources

- Official tutorial: https://docs.python.org/3/tutorial/
- Exercism Python track (free, mentored): https://exercism.org/tracks/python
- Fluent Python (Luciano Ramalho): best book once you know the basics, covers the data model and idioms

## Next action

Install `uv`, make a project, and rewrite a small JS script you already have in Python. Do it the idiomatic way, not line by line.

If you tell me what you plan to build (backend, data/ML, scripting, automation), I can narrow the path and libraries.
