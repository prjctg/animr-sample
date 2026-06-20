# Contributing to animr-sample

## Adding a new sample

### 1. Pick a category folder

| Folder | Use when |
|--------|----------|
| `vanilla/` | No external libraries |
| `shadertoy/` | GLSL shader via `animr-shadertoy` |
| `threejs/` | Three.js 3D scene |
| `d3/`, `gsap/`, `p5js/`, `animejs/`, `pixijs/` | That specific library |

If your library isn't listed, add a new top-level category folder following the same pattern.

### 2. Name the sample folder

Use zero-padded sequential number + kebab-case description:

```
vanilla/07-word-bounce/
threejs/03-starfield/
```

### 3. Create the required files

```
{name}.js        # ES module — all logic
{name}.css       # optional — scoped CSS (:host, shadow DOM)
{name}.html      # optional — HTML/SVG template
{name}.yaml      # required — packaged YAML for upload
README.md        # required — metadata + description
```

### 4. Write the module

Follow the [G API authoring reference](https://prjctg.github.io/docs/developer/intro).

Rules:
- Register all `G.on` / `G.off` calls inside `default()` only.
- Call `G.map` / `G.forEach` / `G.iterator` inside `G.TYPE.INIT` handler only.
- Always handle `G.TYPE.SEEK` and `G.TYPE.UNINIT` — wipe all live DOM/canvas state.
- Import external libraries via CDN ESM URL. No build step, no npm.
- Keep it focused on the integration pattern, not library fundamentals.

### 5. Package as YAML

The `.yaml` file must have exactly this shape:

```yaml
"t": |-
  c
"j": |
  // your JS here (verbatim — no backtick wrapping)
"s": |
  /* your CSS here */
"h": |
  <!-- your HTML here -->
```

- Use `|-` for `t` (strips trailing newline).
- Use `|` for `j`, `s`, `h` (preserves newlines).
- Content under each key is indented 2 spaces.
- Omit `s` or `h` if they are empty.

### 6. Write the README

Use this template:

```markdown
# {Sample Name}

One-sentence description.

## About
- **Difficulty**: Beginner | Intermediate | Advanced
- **Tags**: comma, separated, tags
- **G API**: G.on(INIT), G.on(SYL), G.off(LINE), G.randGen, ...
- **JS lines**: ~N
- **External libs**: none | Three.js vX.Y | animr-shadertoy | ...

## What this demonstrates

Two or three sentences explaining the animr integration technique, not the
library. What G API events are used, why, and what effect they drive.

## Key code

Short snippet (10–20 lines) showing the most important part.

## Further reading

- [Link to relevant section of authoring reference](...)
- [Library docs](https://...) — for library-specific questions
```

### 7. Update the root README

Add your sample to the table in the correct category section of [README.md](README.md).

---

## Difficulty criteria

| Level | Lines of JS | G API events | State complexity |
|-------|-------------|--------------|-----------------|
| Beginner | < 50 | 2–3 | None or trivial |
| Intermediate | 50–120 | Full lifecycle (INIT + events + SEEK) | Flat map or array |
| Advanced | 120+ | Multi-subscription, offsets, G.off | State machine, complex math |

## Tags

Use these tags consistently in README metadata:

`beat-reaction`, `syl-highlight`, `line-display`, `karaoke`, `canvas-2d`, `svg`, `dom`,
`particles`, `glsl`, `threejs`, `d3`, `gsap`, `p5js`, `animejs`, `pixijs`,
`multi-stream`, `config`, `seek-safe`, `game`, `physics`, `generative`
