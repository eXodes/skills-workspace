# Skills Workspace

A repository for building and evaluating **agent skills** — reusable prompt modules that give agents specialised expertise for specific domains.

## What is a skill?

A skill is a `SKILL.md` file (with optional supporting reference files) that an agent loads to gain focused, deep knowledge about a topic. Skills tell the agent _when to activate_, _how to reason_, and _what reference material to consult_.

Skills are installed at `~/.agents/skills/<skill-name>/` and packaged as `.skill` zip archives for distribution.

## Skills

| Skill                                     | Purpose                                                                                              | Benchmark           |
| ----------------------------------------- | ---------------------------------------------------------------------------------------------------- | ------------------- |
| [**artifact-apps**](#artifact-apps)       | Claude artifact desktop apps: permission tiers, desktop API, gotchas                                 | 100% vs 9% (+91pp)  |
| [**design**](#design)                     | Design workflow: critiques, UX copy, research synthesis, developer handoff                           | 100% vs 89% (+11pp) |
| [**engineering**](#engineering)           | Software engineering guidance: standups, code review, architecture, debugging, deployment, incidents | 100% vs 92% (+8pp)  |
| [**pdf-viewer**](#pdf-viewer)             | Interactive PDF viewer: annotate, fill forms, sign, stamp — with live visual feedback                | 100% vs 32% (+68pp) |
| [**refactoring-guru**](#refactoring-guru) | Refactoring techniques, code smells, and design patterns from the Refactoring Guru catalogs            | 100% vs 91% (+9pp) |
| [**refactoring-ui**](#refactoring-ui)     | UI and visual design using the Refactoring UI knowledge base                                         | 90% vs 80% (+11pp)  |
| [**strudel**](#strudel)                   | JavaScript live coding music in Strudel (Tidal Cycles port)                                          | 100% vs 100% (+0pp) |

Benchmarks are the latest iteration (one run per eval, model `claude-sonnet-5-5`). `pdf-viewer`, `strudel`, `design` and `refactoring-ui` ran several evals per agent context, so their baselines are slightly less isolated.

---

### artifact-apps

Builds Claude artifacts that install as desktop apps: menu bar and tray tools, floating widgets, global shortcuts, notifications, local files. Does **not** handle ordinary artifact pages, other runtime capabilities, visual design, or Electron/Tauri/native code.

**References**: permissions, api, without-full-access, gotchas  
**Packaged**: `artifact-apps-workspace/artifact-apps.skill`  
**Benchmark** (iteration 3, claude-sonnet-5-5): 100% with skill vs. 9% without (+91pp) across 4 evals, one run each. Iteration 2: 90% vs. 19%.

---

### design

Design workflow specialist: design critique, accessibility review, UX copy, research synthesis, developer handoff and design-system audits. Reference files load per task.

**Benchmark** (iteration 3, claude-sonnet-5-5): 100% with skill vs. 89% without (+11pp) across 4 evals, below the +20pp target. Iteration 2: 100% vs. 94%.

---

### engineering

Software engineering guidance and best practices. Routes to specialised references depending on task type.

**References**: standup, code-review, architecture, system-design, debug, deploy-checklist, incident-response, tech-debt, testing-strategy, documentation  
**Packaged**: `engineering-workspace/engineering.skill` (15.2KB)  
**Benchmark** (iteration 3, claude-sonnet-5-5): 100% with skill vs. 92% without (+8pp) across 6 evals, below the +20pp target. Iteration 2 matched.

---

### pdf-viewer

Interactive PDF viewer skill. Opens documents in a live viewer and supports annotation, form-filling, and signature placement with real-time visual feedback. Does **not** trigger for pure text extraction or summarisation — routes those to the native Read tool.

**MCP server**: [`@modelcontextprotocol/server-pdf`](https://github.com/modelcontextprotocol/ext-apps/tree/main/examples/pdf-server) — the MCP Apps PDF server this skill is built for. Add to your MCP client config:

```json
{
  "mcpServers": {
    "pdf": {
      "command": "npx",
      "args": [
        "-y",
        "@modelcontextprotocol/server-pdf",
        "--stdio"
      ]
    }
  }
}
```

**Tools exposed**: `list_pdfs`, `display_pdf`, `interact` (navigate, annotate, search, extract, fill forms, save)  
**References**: view-pdf (core API), open, annotate, fill-form, sign  
**Packaged**: `pdf-viewer-workspace/pdf-viewer.skill` (8KB)  
**Benchmark** (iteration 3, claude-sonnet-5-5): 100% with skill vs. 32% without (+68pp) across 5 evals (iteration 2: 100% vs. 28%). The PDFs in the prompts do not exist, so runs describe the planned tool calls.

---

### refactoring-guru

Code quality and design patterns advisor using the Refactoring Guru knowledge base. Identifies named code smells, recommends canonical refactoring techniques, and selects design patterns with reasoning.

**References**: 6 technique-group files (66 refactorings), 3 pattern-category files (22 patterns), smell-to-technique, pattern-selection  
**Packaged**: `refactoring-guru-workspace/refactoring-guru.skill` (36KB)  
**Benchmark** (3 iterations, claude-sonnet-5-5, 6 evals): 100% with skill vs. 91% without (+9pp) in every iteration. The baseline already handles these prompts well; the skill adds canonical vocabulary and consistent trade-off and step structure.

---

### refactoring-ui

UI and visual design advisor using the Refactoring UI knowledge base. Addresses visual hierarchy, colour palettes, typography, spacing, shadows, and empty states. Does **not** handle frontend framework implementation, CSS debugging, or animations.

**Packaged**: `refactoring-ui-workspace/refactoring-ui.skill`  
**Benchmark** (iteration 3, claude-sonnet-5-5): 90% with skill vs. 80% without (+11pp) across all 21 evals. Iterations 1 and 2 ran the same 21 evals: 96% vs. 82% (+14pp) and 98% vs. 77% (+21pp). Below the +20pp target in two of three runs: most of the gap is the `hsl()` assertion, since the baseline uses hex or rgb and some with-skill runs did too.

---

### strudel

JavaScript live coding music expert for Strudel (Tidal Cycles port). Covers mini-notation, patterns, samples, synths, effects, and euclidean rhythms. Does **not** handle general JavaScript, DAWs, or music theory outside Strudel code.

**Packaged**: `strudel-workspace/strudel.skill`  
**Benchmark** (iteration 3, claude-sonnet-5-5): 100% with skill vs. 100% without (+0pp) across 8 evals. The baseline now answers every question correctly, so these evals no longer separate the skill (iteration 2: +6pp).

---

## Repository structure

Each skill lives in two sibling directories:

```
skills-workspace/
├── <skill-name>/               # Skill source files (installable)
│   ├── SKILL.md                # Skill definition: metadata, workflow, instructions
│   └── references/             # Supporting knowledge files loaded on demand
│
└── <skill-name>-workspace/     # Development workspace (not installed)
    ├── <skill-name>.skill      # Packaged skill (zip archive)
    ├── README.md               # File index + benchmark summary
    ├── evals/
    │   └── evals.json          # Evaluation prompts and assertions
    ├── trigger-evals.json      # Trigger detection test cases
    ├── iteration-*/            # Benchmark results per iteration
    │   ├── benchmark.md        # Pass rate summary
    │   ├── benchmark.json      # Full machine-readable results
    │   └── eval-*/             # Per-eval run outputs + grading
    └── run_loop.log            # Description optimiser session log
```

## Skill file format

Each `SKILL.md` starts with a YAML front matter block:

```yaml
---
name: skill-name
description: >
  One-paragraph description used by the agent to decide when to trigger this skill.
  Should cover the exact scenarios this skill handles and explicitly exclude what it doesn't.
---
```

The body contains the agent instructions: workflow steps, vocabulary, reference file index, output format, and tone guidelines.

## Developing a skill

1. **Create source files** — `<skill-name>/SKILL.md` plus any `references/*.md` knowledge files
2. **Write evals** — `evals/evals.json` with prompts, expected outputs, and assertions; `trigger-evals.json` for trigger detection
3. **Benchmark** — run evals with and without the skill to measure the improvement delta
4. **Iterate** — refine the skill instructions based on benchmark failures
5. **Package** — zip the skill directory into a `.skill` archive for distribution

## Installing skills

### Claude Code plugin marketplace

Each skill is published as its own plugin. In a Claude Code session:

```
/plugin marketplace add eXodes/skills-workspace
/plugin install engineering@skills
```

The remaining options use the `npx skills` CLI or manual copying.

### Install all skills

```bash
npx skills add eXodes/skills-workspace
```

### Install a specific skill

```bash
npx skills add eXodes/skills-workspace -s pdf-viewer
```

| Skill                | Install                                                      |
| -------------------- | ------------------------------------------------------------ |
| **artifact-apps**    | `npx skills add eXodes/skills-workspace -s artifact-apps`    |
| **engineering**      | `npx skills add eXodes/skills-workspace -s engineering`      |
| **pdf-viewer**       | `npx skills add eXodes/skills-workspace -s pdf-viewer`       |
| **refactoring-guru** | `npx skills add eXodes/skills-workspace -s refactoring-guru` |
| **refactoring-ui**   | `npx skills add eXodes/skills-workspace -s refactoring-ui`   |
| **strudel**          | `npx skills add eXodes/skills-workspace -s strudel`          |

### List available skills

```bash
npx skills add eXodes/skills-workspace -l
```

### Manual installation

```bash
# From source
cp -r <skill-name> ~/.agents/skills/

# From packaged archive
unzip <skill-name>-workspace/<skill-name>.skill -d ~/.agents/skills/<skill-name>/
```
