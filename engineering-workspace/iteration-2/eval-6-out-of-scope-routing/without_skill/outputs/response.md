# Learning Python from JavaScript

You already know variables, functions, closures, async, and OOP. Skip beginner courses. Learn the differences.

## Syntax and semantics differences

- **Indentation is syntax.** No braces. 4 spaces by convention.
- **No `let`/`const`.** Assign with `x = 1`. Constants are by convention (`MAX_SIZE`).
- **Truthiness:** empty list, dict, string, `0`, `None` are falsy. `[]` is falsy (unlike JS).
- **`None`** replaces both `null` and `undefined`.
- **`and`, `or`, `not`** instead of `&&`, `||`, `!`.
- **`==` is value equality, `is` is identity.** No `===`. No type coercion: `1 == "1"` is `False`.
- **f-strings:** `f"hello {name}"` replaces template literals.
- **Functions:** `def f(a, b=1, *args, **kwargs):`. Keyword arguments replace options objects.
- **Lambdas** are single-expression only.
- **Classes:** `self` is explicit. `__init__` is the constructor. Dunder methods (`__str__`, `__eq__`, `__len__`) hook into the language.
- **Exceptions:** `try/except/finally`, `raise`. Not `catch`/`throw`.

## Data structures map

| JS | Python |
|---|---|
| Array | `list` |
| Object (as map) | `dict` |
| Set | `set` |
| Tuple (none) | `tuple` (immutable) |
| `arr.map(f)` | `[f(x) for x in arr]` (list comprehension) |
| `arr.filter(f)` | `[x for x in arr if f(x)]` |
| `Object.entries(o)` | `d.items()` |
| Spread `{...a, ...b}` | `{**a, **b}` or `a \| b` |
| Destructuring | Unpacking: `a, b = pair`, `first, *rest = items` |

Comprehensions (list, dict, set, generator) are the most idiomatic thing to learn early.

## Python-only ideas worth learning

- **Generators and `yield`**, lazy iteration.
- **Context managers:** `with open(path) as f:`.
- **Decorators:** `@decorator`, functions that wrap functions.
- **Slicing:** `items[1:3]`, `items[::-1]`, `items[-1]`.
- **Mutable default argument trap:** never `def f(x=[])`. Use `None`.
- **Type hints:** optional, like TypeScript but not enforced at runtime. Check with `mypy` or `pyright`.
- **`dataclasses`** for plain data classes. **`pathlib`** for paths.

## Async

`async`/`await` exists via `asyncio`, but it is not built in like in JS. There is no implicit event loop. Run with `asyncio.run(main())`. Sync code and threads are common. Learn sync first.

## Tooling (JS equivalents)

| JS | Python |
|---|---|
| npm / pnpm | `uv` (recommended), or `pip` |
| `node_modules` | virtual env (`.venv`) |
| `package.json` | `pyproject.toml` |
| ESLint + Prettier | `ruff` (lint and format) |
| Jest / Vitest | `pytest` |
| TypeScript | type hints + `pyright`/`mypy` |
| `node` REPL | `python` / `ipython` |

Set up: install `uv`, then `uv init`, `uv add requests`, `uv run main.py`.

## Suggested path (about 2 weeks part time)

1. **Days 1-3:** Official tutorial (docs.python.org/3/tutorial). Skim, since you know the basics. Focus on lists, dicts, comprehensions, functions, classes, modules.
2. **Days 4-7:** Solve 20-30 problems on Exercism's Python track (free, has mentor feedback) or Advent of Code.
3. **Week 2:** Build something you would normally build in JS: a CLI tool, a small API (FastAPI is the Express/Hono equivalent), or a scraper.
4. **Then:** Read "Fluent Python" (Ramalho) for deeper idioms. Learn `pytest`, then pick a domain (web, data, scripting, ML).

## Resources

- Official tutorial: https://docs.python.org/3/tutorial/
- Exercism Python track: https://exercism.org/tracks/python
- Fluent Python, 2nd ed., by Luciano Ramalho

## Next step

Install `uv`, write a script that fetches a JSON API and prints a filtered result using a comprehension. That covers most of the syntax gap in one sitting.
