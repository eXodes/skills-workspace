# Learning Python coming from JavaScript

None of the engineering reference files cover language learning, so this is general guidance. You already know the hard parts (async, closures, dynamic typing, JSON, HTTP). You're mostly learning syntax and idioms.

## Mental model shifts

| JavaScript | Python |
| --- | --- |
| `{}` blocks, `;` | Indentation is syntax (4 spaces) |
| `const` / `let` | Plain assignment, no declaration |
| `null` / `undefined` | `None` |
| `true` / `false` | `True` / `False` |
| `===` / `&&` / `\|\|` / `!` | `==` / `and` / `or` / `not` |
| Object / Array / Set / Map | `dict` / `list` / `set` / `dict` |
| Template literal `` `hi ${x}` `` | f-string `f"hi {x}"` |
| `arr.map(fn)` | List comprehension `[fn(x) for x in arr]` |
| `arr.filter(...)` | `[x for x in arr if cond]` |
| Arrow fn `x => x*2` | `lambda x: x*2` (prefer `def`) |
| `for...of` | `for x in items:` |
| Destructuring | Unpacking: `a, b = pair`, `a, *rest = items` |
| `async`/`await` | `async`/`await` with `asyncio` (explicit event loop) |
| `npm` / `package.json` | `pip` or `uv` / `pyproject.toml` |
| Closures, `this` | Closures work the same, `self` is explicit |

## Gotchas for JS devs

- **Truthiness:** `[]`, `{}`, `""`, `0`, `None` are falsy. Empty list is falsy (unlike JS).
- **Mutable default args:** `def f(x=[])` shares one list across calls. Use `None` and create inside.
- **Everything is by reference**, same as JS objects, but ints and strings are immutable.
- **No block scope:** variables in `if`/`for` leak into the function. Only functions and modules scope.
- **`is` vs `==`:** use `==` for values, `is` only for `None`.
- **Integer division:** `/` always gives float, `//` is floor division.
- **Errors:** `try/except/finally`, not `try/catch`. Exceptions are used for control flow far more than in JS.

## Plan (about 2 weeks part-time)

1. **Days 1-2, syntax:** Official tutorial at https://docs.python.org/3/tutorial/ (skim; you know the concepts). Use a REPL (`python3`) or `uv run`.
2. **Days 3-5, idioms:** comprehensions, generators, `with` context managers, decorators, `dataclasses`, `pathlib`, `collections`.
3. **Week 2, tooling:** `uv` (or `venv` + `pip`), `ruff` (lint/format), `pytest`, type hints with `mypy` or `pyright`.
4. **Then build something real**, a CLI, a small API (FastAPI), or a script that replaces something you'd normally write in Node.

## Resources

- *Python Tutorial*, docs.python.org (free, accurate)
- *Fluent Python* (Ramalho), best book for idiomatic Python once basics click
- Real Python (realpython.com) for focused topic articles

## Next action

Port a small JS project you already know (a CLI, a scraper, an API client) to Python. Having a known answer lets you focus on the language, not the problem.

---
Reference files read: none (request is out of scope for all engineering references; only `SKILL.md` was read for routing).
