Reference files read: none. SKILL.md routes only engineering tasks (architecture, review, debug, deploy, docs, incidents, standup, system design, tech debt, testing). Learning a language is not covered by any reference, so I answered from general knowledge.

---

# Learning Python from JavaScript

You already know variables, functions, closures, async, and JSON. You mostly need to learn the differences, not programming. Plan on about 1 to 2 weeks of part-time practice to be productive.

## Mental model shifts

| JavaScript | Python |
| --- | --- |
| `{}` blocks, `;` | Indentation is syntax, `:` opens a block |
| `const` / `let` | Plain assignment, no declaration. Constants are by convention (`MAX_SIZE`) |
| `null` / `undefined` | `None` only |
| `===` / `==` | `==` (value), `is` (identity, use for `None`) |
| `&&` `\|\|` `!` | `and` `or` `not` |
| Truthiness: `[]` truthy | `[]`, `{}`, `""`, `0`, `None` all falsy |
| Array / Object / Map / Set | `list` / `dict` / `dict` / `set` (plus `tuple`, immutable) |
| Template literal `` `hi ${x}` `` | f-string `f"hi {x}"` |
| `arr.map(f).filter(g)` | List comprehension `[f(x) for x in xs if g(x)]` |
| Arrow functions | `lambda` (one expression only), prefer `def` |
| `class` + `this` | `class` + explicit `self`, `__init__` constructor |
| `import` / `export` | `import` / `from x import y`, every file is a module |
| `npm`, `package.json` | `pip` / `uv`, `pyproject.toml`, virtual environments |
| `try/catch` | `try/except` |
| `async/await` + Promises | `async/await` + `asyncio` (opt-in, not the default) |

## Gotchas that bite JS devs

- **Mutable default args**: `def f(x=[])` shares one list across calls. Use `None` and create inside.
- **No block scope**: variables from `if`/`for` leak to the enclosing function.
- **Everything is synchronous by default.** No event loop unless you opt in with `asyncio`.
- **Integers are arbitrary precision.** No `Number` precision cliff, and `//` is floor division.
- **Dict key order is insertion order** (3.7+), but keys must be hashable (lists can't be keys).
- **Always use a virtual environment** (`python -m venv .venv` or `uv venv`). Don't install into system Python.

## Learning path

1. **Setup (30 min):** install Python 3.12+, make a venv, install `uv` or use `pip`. Use VS Code with the Python extension or PyCharm.
2. **Syntax sprint (2 to 3 days):** read the official tutorial (docs.python.org/3/tutorial) quickly, skipping what you already know. Focus on: lists/dicts/sets, comprehensions, f-strings, `with` statements, generators, `*args/**kwargs`, `dataclasses`.
3. **Practice (3 to 5 days):** solve 15 to 20 problems on Exercism's Python track (free, with mentor-style feedback) or Advent of Code. Rewrite a small JS utility you already own in Python.
4. **Stdlib tour:** `pathlib`, `json`, `argparse`, `collections`, `itertools`, `datetime`, `subprocess`, `unittest`/`pytest`. Python's standard library is large, so check it before reaching for a package.
5. **Build one real thing (1 week):** pick by goal.
   - Scripting/automation: a CLI that processes files or calls an API (`requests`/`httpx`).
   - Web: FastAPI (feels like Express with type hints) or Flask.
   - Data/ML: `pandas`, `numpy`, Jupyter.
6. **Tooling and idioms:** type hints + `mypy`/`pyright`, `ruff` (lint + format), `pytest`. Read PEP 8 and "Fluent Python" (Ramalho) when you want to write Pythonic code, not JS in Python syntax.

## Good resources

- Official tutorial: https://docs.python.org/3/tutorial/
- Exercism Python track: https://exercism.org/tracks/python
- "Fluent Python", 2nd ed. (book, for after the basics)

## Next step

Tell me your target (web backend, scripting, data/ML) and I'll tailor the path and suggest a first project. I can also convert a JS snippet of yours into idiomatic Python as a side-by-side example.
