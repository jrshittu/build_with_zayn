---
name: buildwithzayn
description: >
  BuildWithZayn is a kid-facing coding curriculum site for ages 6–16 that teaches
  keyboard and mouse skills, ScratchJr, Kodu, Scratch, web development, Canva,
  GitHub, HTML/CSS/JS, p5.js, Python, and AI. Use this skill whenever you are
  authoring lessons, quizzes, interactive activities, or example projects for
  BuildWithZayn, or whenever content must conform to its skill tree, build levels,
  age bands, mastery rules, or safety guidelines. Use it to validate that new
  content fits an existing Build Level and skill ID before writing it.
---

# BuildWithZayn — Site Skill Specification

This file is the single source of truth for **what BuildWithZayn teaches, in what order, to whom, and how it is assessed.** All lesson content, quizzes, interactive activities, and project briefs must trace back to a skill ID defined here.

---

## 1. Site Identity

| Field | Value |
| :--- | :--- |
| **Name** | BuildWithZayn |
| **Tagline** | Make it. Try it. Share it. |
| **Owner** | Zayn (BuildWithZayn) |
| **Companion site** | KitoLab Kids — https://zayneee-creator.github.io/kitolab/ |
| **Primary audience** | Kids aged 6–16 |
| **Secondary audience** | Parents and guardians |
| **Core promise** | Every level ends with something real the child can open, play, or share. |
| **Positioning** | The structured, interactive "learn by doing" engine; KitoLab is the showcase and enrolment front door. |

---

## 2. Audience & Age Bands

Content must declare a target band. UI adapts per band (see §8).

| Band | Ages | Reading level | UI mode | Session length |
| :--- | :--- | :--- | :--- | :--- |
| **Sprout** | 6–8 | Pre-reader / early reader | `fun` | 10–15 min |
| **Explorer** | 8–11 | Confident reader | `balanced` | 20–30 min |
| **Builder** | 11–14 | Reads technical text | `balanced` | 30–45 min |
| **Maker** | 13–16 | Independent | `pro` | 45–90 min |

---

## 3. Skill ID Convention

Every skill has a stable, dot-separated ID: `domain.topic.skill`

- Domains: `key`, `mouse`, `jr`, `kodu`, `scratch`, `canva`, `sites`, `html`, `css`, `git`, `js`, `p5`, `py`, `ai`, `app`
- IDs are **never reused or renamed** once published.
- Every lesson, quiz item, and activity must reference at least one skill ID.

Example: `scratch.control.loops`, `py.core.functions`, `ai.data.training`.

---

## 4. Build Levels

Levels are sequential by default. A learner unlocks the next level when **all gate skills** in the current level reach mastery ≥ 0.80 (see §7).

---

### Level 0 — Foundations
**Ages:** 6–8 · **Band:** Sprout · **Prerequisite:** none
**Goal:** Comfort with the physical inputs before any coding.

| Skill ID | Skill | Activity type |
| :--- | :--- | :--- |
| `key.home_row` | Find home-row keys without looking | Typing drill |
| `key.letters` | Type all letters accurately | Typing drill |
| `key.numbers` | Type numbers and simple punctuation | Typing drill |
| `key.shortcuts` | Use Ctrl/Cmd+C, V, Z, S | Shortcut challenge |
| `mouse.click` | Single and double click with control | Target game |
| `mouse.drag` | Drag and drop accurately | Drag-drop puzzle |
| `mouse.menu` | Right-click to open a menu | Context-menu hunt |
| `mouse.scroll` | Scroll to find hidden content | Scroll maze |
| `digital.files` | Save, find, and reopen a file | File mission |

**Gate skills:** `key.home_row`, `mouse.drag`, `digital.files`
**Deliverable:** A "Foundations Badge" + a saved digital drawing.
**Quiz:** 10 items, 60% to pass (Sprout band uses generous thresholds).

---

### Level 1 — First Encounters
**Ages:** 6–9 · **Band:** Sprout / Explorer · **Prerequisite:** Level 0
**Goal:** Sequencing and event-driven thinking through blocks.

**ScratchJr**
| Skill ID | Skill |
| :--- | :--- |
| `jr.sequence` | Order blocks to make a character act |
| `jr.events` | Start on tap / on flag |
| `jr.loops` | Repeat an action |
| `jr.characters` | Add, move, and resize characters |
| `jr.story` | Build a multi-page story |

**Kodu**
| Skill ID | Skill |
| :--- | :--- |
| `kodu.world` | Add terrain and characters |
| `kodu.when_do` | Write a when/do rule |
| `kodu.movement` | Path following and controls |
| `kodu.scoring` | Add a score or win condition |

**Gate skills:** `jr.sequence`, `kodu.when_do`
**Deliverable:** An animated ScratchJr story **or** a playable Kodu mini-game.
**Quiz:** 8 items, 70% to pass.

---

### Level 2 — Block Building
**Ages:** 8–11 · **Band:** Explorer · **Prerequisite:** Level 1
**Goal:** Variables, conditionals, and full game loops.

**Scratch**
| Skill ID | Skill |
| :--- | :--- |
| `scratch.sprites` | Sprites, costumes, backdrops |
| `scratch.motion` | Coordinates, glide, bounce |
| `scratch.looks` | Costume changes, speech, effects |
| `scratch.sound` | Play and record sounds |
| `scratch.events` | Broadcasts and message passing |
| `scratch.control.loops` | Repeat, forever, repeat-until |
| `scratch.control.conditionals` | If / if-else |
| `scratch.sensing` | Touching, key pressed, ask/answer |
| `scratch.variables` | Create and use variables |
| `scratch.operators` | Math, comparisons, random |
| `scratch.clones` | Clone sprites and manage them |
| `scratch.debug` | Find and fix a broken script |

**Canva**
| Skill ID | Skill |
| :--- | :--- |
| `canva.layout` | Layout and hierarchy |
| `canva.text` | Typography choices |
| `canva.poster` | Design a poster |
| `canva.slides` | Build a short presentation |

**Gate skills:** `scratch.control.loops`, `scratch.control.conditionals`, `scratch.variables`
**Deliverable:** A playable Scratch game with a score and at least two levels.
**Quiz:** 12 items, 75% to pass.

---

### Level 3 — Web & Text Bridge
**Ages:** 10–12 · **Band:** Explorer / Builder · **Prerequisite:** Level 2
**Goal:** Publish on the web and cross from blocks to text.

**Google Sites**
| Skill ID | Skill |
| :--- | :--- |
| `sites.structure` | Pages and navigation |
| `sites.embed` | Embed media and projects |
| `sites.publish` | Publish and share a link |

**HTML**
| Skill ID | Skill |
| :--- | :--- |
| `html.structure` | Doctype, html, head, body |
| `html.text` | Headings, paragraphs, lists |
| `html.links` | Anchor tags and relative paths |
| `html.images` | Images and alt text |
| `html.semantics` | header, main, section, footer |

**CSS**
| Skill ID | Skill |
| :--- | :--- |
| `css.selectors` | Element, class, id |
| `css.color` | Color, background, contrast |
| `css.text` | Font, size, weight, spacing |
| `css.box` | Margin, padding, border, box model |
| `css.layout` | Flexbox basics |

**GitHub**
| Skill ID | Skill |
| :--- | :--- |
| `git.repo` | Create and understand a repository |
| `git.commit` | Make and describe a commit |
| `git.pages` | Publish with GitHub Pages |

**Gate skills:** `html.structure`, `css.selectors`, `git.pages`
**Deliverable:** A live personal portfolio website.
**Quiz:** 15 items, 75% to pass.

---

### Level 4 — Text Fluency
**Ages:** 11–14 · **Band:** Builder / Maker · **Prerequisite:** Level 3
**Goal:** Write, run, and debug real code.

**JavaScript**
| Skill ID | Skill |
| :--- | :--- |
| `js.variables` | let/const, types |
| `js.conditionals` | if / else / switch |
| `js.loops` | for, while |
| `js.functions` | Declare, call, return |
| `js.arrays` | Index, push, iterate |
| `js.objects` | Properties and nesting |
| `js.dom` | Query and change elements |
| `js.events` | Listeners and handlers |
| `js.debug` | Console and error reading |

**p5.js**
| Skill ID | Skill |
| :--- | :--- |
| `p5.setup_draw` | Canvas lifecycle |
| `p5.shapes` | Shapes and color |
| `p5.animation` | Frame-based motion |
| `p5.input` | Mouse and keyboard |
| `p5.random` | Randomness and noise |
| `p5.arrays` | Particle and object arrays |

**Python**
| Skill ID | Skill |
| :--- | :--- |
| `py.syntax` | Indentation and print |
| `py.variables` | Types and casting |
| `py.input` | Reading user input |
| `py.conditionals` | if / elif / else |
| `py.loops` | for, while, range |
| `py.functions` | def, arguments, return |
| `py.lists` | Lists and iteration |
| `py.turtle` | Turtle graphics |

**Gate skills:** `js.functions`, `js.loops`, `py.functions`
**Deliverable:** One interactive web app **and** one Python project.
**Quiz:** 20 items, 80% to pass.

---

### Level 5 — Specialization
**Ages:** 13–16 · **Band:** Maker · **Prerequisite:** Level 4
**Goal:** Ship something ambitious. Learner picks a track.

**Track A — AI & Data**
| Skill ID | Skill |
| :--- | :--- |
| `ai.data.collect` | Gather and label examples |
| `ai.data.train` | Train a simple classifier |
| `ai.data.test` | Test and measure accuracy |
| `ai.data.bias` | Spot bias and weak data |
| `ai.prompt` | Prompting as a creation tool |
| `py.data.json` | Read and write JSON |
| `py.data.api` | Call an API |

**Track B — App Development**
| Skill ID | Skill |
| :--- | :--- |
| `app.plan` | Wireframe and user flow |
| `app.build` | Build screens and navigation |
| `app.state` | Store and update data |
| `app.ship` | Publish and share |

**Track C — Creative Code**
| Skill ID | Skill |
| :--- | :--- |
| `p5.classes` | Classes and instances |
| `p5.sound` | Audio and rhythm |
| `p5.export` | Save and share output |
| `py.project` | Multi-file Python project |

**Gate skills:** any two `ai.*` **or** `app.ship` **or** `p5.classes`
**Deliverable:** A trained AI model, a shipped app, or a data-driven creative project.
**Quiz:** 20 items, 80% to pass.

---

## 5. Activity Types Catalog

Every interactive element on the site must be one of these types. Use the exact `type` key in content JSON.

| `type` | Description | Best for |
| :--- | :--- | :--- |
| `typing_drill` | Timed key practice with accuracy scoring | `key.*` |
| `mouse_target` | Click/drag targets with precision scoring | `mouse.*` |
| `drag_drop` | Arrange items into correct order or slots | Sequencing, `jr.sequence` |
| `parsons` | Order scrambled lines of code | `js.*`, `py.*`, `html.*`, `css.*` |
| `predict_run` | Guess output, then run it | `js.*`, `py.*`, `p5.*` |
| `spot_bug` | Find the bug in a snippet | `scratch.debug`, `js.debug` |
| `fill_blank` | Complete a line of code | All text domains |
| `code_stepper` | Step through code line-by-line with visible state | `js.*`, `py.*`, `p5.*` |
| `mcq_quiz` | Multiple-choice check for understanding | All |
| `build_challenge` | Open-ended project brief with a checklist | Level deliverables |
| `short_answer` | Free-text explanation | Presenting / reflection |

---

## 6. Interactive Feature Rules

1. **Every lesson ends with one activity.** No lesson is video-only or text-only.
2. **Every level ends with one `build_challenge`.**
3. **No dead ends.** Every activity has a hint button (max 2 hints) and a "try again" path.
4. **Code execution** runs through a sandboxed runner (Judge0 or WebContainers). Never eval user code in the main page context.
5. **Sprout band** activities must be completable with minimal reading — icons and audio prompts required.
6. **Parsons and `predict_run` are mandatory** in Levels 3 and 4 to bridge blocks → text.

---

## 7. Mastery & Progression Rules

Use Bayesian Knowledge Tracing (BKT) per skill ID.

| Rule | Value |
| :--- | :--- |
| Initial mastery prior | 0.15 |
| Mastery threshold to unlock gate | **0.80** |
| Passing quiz score (Sprout) | 60% |
| Passing quiz score (Explorer) | 75% |
| Passing quiz score (Builder/Maker) | 80% |
| Retake cooldown | none — unlimited retakes |
| Retake variation | pull 50% new items from the bank |
| Hint penalty | −0.05 mastery per hint used |
| Unlock behaviour | level unlocks when **all** gate skills ≥ 0.80 |

**Progress milestones** (parent-facing, mirrors KitoLab's cadence):

- **Week 03** — "A first look": learner has completed at least 3 activities.
- **Week 07** — "A project to open": learner has a live link or shareable artifact.
- **Week 10** — "Demo Day": `build_challenge` submitted and a `short_answer` reflection written.

---

## 8. Age-Adaptive UI Modes

Set via `data-ui-mode="fun|balanced|pro"` on `<html>`.

| Mode | Typography | Color | Motion | Chrome |
| :--- | :--- | :--- | :--- | :--- |
| `fun` | 18px+, rounded display font | High saturation, playful | Gentle bounce, celebratory confetti | Large icon buttons, audio prompts |
| `balanced` | 16px, mixed display/body | Brand palette | Subtle transitions | Icon + label |
| `pro` | 15px, mono for code | Neutral + accent | Minimal, fast | Compact toolbar, keyboard shortcuts |

---

## 9. Content Authoring Rules

### Tone
- Second person, present tense: "You build a game." Not "Students will be able to…"
- Short sentences. One idea per sentence.
- Name the artifact, not the concept: "a playable game," not "conditional logic."

### Safety
- **No personal data collection from children** without a parent-facing consent step.
- **No external links** in student-facing content without an interstitial warning.
- **No public student profiles** without a parent account and explicit opt-in.
- AI features: no open-ended chat with minors; use guided prompts with canned hints only.
- AI projects must include an explicit `ai.data.bias` lesson before training a model.

### Accessibility
- WCAG 2.1 AA minimum contrast.
- All images need alt text. All activities keyboard-navigable.
- Typing drills must not require correct spelling to score.
- Provide a reduced-motion path for every animated element.

### Localisation
- Currency, phone, and contact details default to KitoLab's: `08141301044`, `jrshittu@gmail.com`.

---

## 10. Technical Architecture

| Layer | Choice |
| :--- | :--- |
| Frontend | React + Vite + TypeScript |
| Styling | CSS custom properties (drives UI modes) |
| Code editor | Monaco Editor |
| Code execution | Judge0 (sandboxed) or WebContainers |
| Backend | Node.js (Fastify) |
| Database | PostgreSQL + Prisma |
| Auth | OIDC; parent-managed child profiles |
| Hosting | GitHub Pages for static content, managed backend for progress |
| AI | LLM API for hint generation only — never raw chat for minors |

---

## 11. Content File Schema

Every lesson/activity is a JSON file validated against this shape.

```json
{
  "id": "L2-scratch-variables-01",
  "level": 2,
  "band": "explorer",
  "title": "Keep score with variables",
  "skills": ["scratch.variables", "scratch.operators"],
  "minutes": 25,
  "tools": ["Scratch"],
  "objective": "Make a variable that counts points and shows it on screen.",
  "steps": [
    { "type": "text", "body": "Open Scratch and start a new project." },
    { "type": "image", "src": "/img/L2/scratch-var-01.png", "alt": "Scratch variables menu open" }
  ],
  "activity": {
    "type": "parsons",
    "prompt": "Put these blocks in order so the score goes up by 1.",
    "items": ["when sprite clicked", "set score to 0", "forever", "change score by 1"]
  },
  "quiz": [
    {
      "type": "mcq",
      "question": "Where do you create a new variable?",
      "options": ["Motion menu", "Variables menu", "Sound menu"],
      "answer": 1
    }
  ],
  "deliverable": "A game that shows a score.",
  "parentNote": "This week your child learns to track a number that changes over time."
}

# SKILL.md

Below is a complete `SKILL.md` for BuildWithZayn. It is written in the Agent Skills format (YAML frontmatter + markdown body), so it works **both** as an agent skill file and as the canonical spec your site reads from. Drop it in the repo root.

```markdown
---
name: buildwithzayn
description: >
  BuildWithZayn is a kid-facing coding curriculum site for ages 6–16 that teaches
  keyboard and mouse skills, ScratchJr, Kodu, Scratch, web development, Canva,
  GitHub, HTML/CSS/JS, p5.js, Python, and AI. Use this skill whenever you are
  authoring lessons, quizzes, interactive activities, or example projects for
  BuildWithZayn, or whenever content must conform to its skill tree, build levels,
  age bands, mastery rules, or safety guidelines. Use it to validate that new
  content fits an existing Build Level and skill ID before writing it.
---

# BuildWithZayn — Site Skill Specification

This file is the single source of truth for **what BuildWithZayn teaches, in what order, to whom, and how it is assessed.** All lesson content, quizzes, interactive activities, and project briefs must trace back to a skill ID defined here.

---

## 1. Site Identity

| Field | Value |
| :--- | :--- |
| **Name** | BuildWithZayn |
| **Tagline** | Make it. Try it. Share it. |
| **Owner** | Zayn (BuildWithZayn) |
| **Companion site** | KitoLab Kids — https://zayneee-creator.github.io/kitolab/ |
| **Primary audience** | Kids aged 6–16 |
| **Secondary audience** | Parents and guardians |
| **Core promise** | Every level ends with something real the child can open, play, or share. |
| **Positioning** | The structured, interactive "learn by doing" engine; KitoLab is the showcase and enrolment front door. |

---

## 2. Audience & Age Bands

Content must declare a target band. UI adapts per band (see §8).

| Band | Ages | Reading level | UI mode | Session length |
| :--- | :--- | :--- | :--- | :--- |
| **Sprout** | 6–8 | Pre-reader / early reader | `fun` | 10–15 min |
| **Explorer** | 8–11 | Confident reader | `balanced` | 20–30 min |
| **Builder** | 11–14 | Reads technical text | `balanced` | 30–45 min |
| **Maker** | 13–16 | Independent | `pro` | 45–90 min |

---

## 3. Skill ID Convention

Every skill has a stable, dot-separated ID: `domain.topic.skill`

- Domains: `key`, `mouse`, `jr`, `kodu`, `scratch`, `canva`, `sites`, `html`, `css`, `git`, `js`, `p5`, `py`, `ai`, `app`
- IDs are **never reused or renamed** once published.
- Every lesson, quiz item, and activity must reference at least one skill ID.

Example: `scratch.control.loops`, `py.core.functions`, `ai.data.training`.

---

## 4. Build Levels

Levels are sequential by default. A learner unlocks the next level when **all gate skills** in the current level reach mastery ≥ 0.80 (see §7).

---

### Level 0 — Foundations
**Ages:** 6–8 · **Band:** Sprout · **Prerequisite:** none
**Goal:** Comfort with the physical inputs before any coding.

| Skill ID | Skill | Activity type |
| :--- | :--- | :--- |
| `key.home_row` | Find home-row keys without looking | Typing drill |
| `key.letters` | Type all letters accurately | Typing drill |
| `key.numbers` | Type numbers and simple punctuation | Typing drill |
| `key.shortcuts` | Use Ctrl/Cmd+C, V, Z, S | Shortcut challenge |
| `mouse.click` | Single and double click with control | Target game |
| `mouse.drag` | Drag and drop accurately | Drag-drop puzzle |
| `mouse.menu` | Right-click to open a menu | Context-menu hunt |
| `mouse.scroll` | Scroll to find hidden content | Scroll maze |
| `digital.files` | Save, find, and reopen a file | File mission |

**Gate skills:** `key.home_row`, `mouse.drag`, `digital.files`
**Deliverable:** A "Foundations Badge" + a saved digital drawing.
**Quiz:** 10 items, 60% to pass (Sprout band uses generous thresholds).

---

### Level 1 — First Encounters
**Ages:** 6–9 · **Band:** Sprout / Explorer · **Prerequisite:** Level 0
**Goal:** Sequencing and event-driven thinking through blocks.

**ScratchJr**
| Skill ID | Skill |
| :--- | :--- |
| `jr.sequence` | Order blocks to make a character act |
| `jr.events` | Start on tap / on flag |
| `jr.loops` | Repeat an action |
| `jr.characters` | Add, move, and resize characters |
| `jr.story` | Build a multi-page story |

**Kodu**
| Skill ID | Skill |
| :--- | :--- |
| `kodu.world` | Add terrain and characters |
| `kodu.when_do` | Write a when/do rule |
| `kodu.movement` | Path following and controls |
| `kodu.scoring` | Add a score or win condition |

**Gate skills:** `jr.sequence`, `kodu.when_do`
**Deliverable:** An animated ScratchJr story **or** a playable Kodu mini-game.
**Quiz:** 8 items, 70% to pass.

---

### Level 2 — Block Building
**Ages:** 8–11 · **Band:** Explorer · **Prerequisite:** Level 1
**Goal:** Variables, conditionals, and full game loops.

**Scratch**
| Skill ID | Skill |
| :--- | :--- |
| `scratch.sprites` | Sprites, costumes, backdrops |
| `scratch.motion` | Coordinates, glide, bounce |
| `scratch.looks` | Costume changes, speech, effects |
| `scratch.sound` | Play and record sounds |
| `scratch.events` | Broadcasts and message passing |
| `scratch.control.loops` | Repeat, forever, repeat-until |
| `scratch.control.conditionals` | If / if-else |
| `scratch.sensing` | Touching, key pressed, ask/answer |
| `scratch.variables` | Create and use variables |
| `scratch.operators` | Math, comparisons, random |
| `scratch.clones` | Clone sprites and manage them |
| `scratch.debug` | Find and fix a broken script |

**Canva**
| Skill ID | Skill |
| :--- | :--- |
| `canva.layout` | Layout and hierarchy |
| `canva.text` | Typography choices |
| `canva.poster` | Design a poster |
| `canva.slides` | Build a short presentation |

**Gate skills:** `scratch.control.loops`, `scratch.control.conditionals`, `scratch.variables`
**Deliverable:** A playable Scratch game with a score and at least two levels.
**Quiz:** 12 items, 75% to pass.

---

### Level 3 — Web & Text Bridge
**Ages:** 10–12 · **Band:** Explorer / Builder · **Prerequisite:** Level 2
**Goal:** Publish on the web and cross from blocks to text.

**Google Sites**
| Skill ID | Skill |
| :--- | :--- |
| `sites.structure` | Pages and navigation |
| `sites.embed` | Embed media and projects |
| `sites.publish` | Publish and share a link |

**HTML**
| Skill ID | Skill |
| :--- | :--- |
| `html.structure` | Doctype, html, head, body |
| `html.text` | Headings, paragraphs, lists |
| `html.links` | Anchor tags and relative paths |
| `html.images` | Images and alt text |
| `html.semantics` | header, main, section, footer |

**CSS**
| Skill ID | Skill |
| :--- | :--- |
| `css.selectors` | Element, class, id |
| `css.color` | Color, background, contrast |
| `css.text` | Font, size, weight, spacing |
| `css.box` | Margin, padding, border, box model |
| `css.layout` | Flexbox basics |

**GitHub**
| Skill ID | Skill |
| :--- | :--- |
| `git.repo` | Create and understand a repository |
| `git.commit` | Make and describe a commit |
| `git.pages` | Publish with GitHub Pages |

**Gate skills:** `html.structure`, `css.selectors`, `git.pages`
**Deliverable:** A live personal portfolio website.
**Quiz:** 15 items, 75% to pass.

---

### Level 4 — Text Fluency
**Ages:** 11–14 · **Band:** Builder / Maker · **Prerequisite:** Level 3
**Goal:** Write, run, and debug real code.

**JavaScript**
| Skill ID | Skill |
| :--- | :--- |
| `js.variables` | let/const, types |
| `js.conditionals` | if / else / switch |
| `js.loops` | for, while |
| `js.functions` | Declare, call, return |
| `js.arrays` | Index, push, iterate |
| `js.objects` | Properties and nesting |
| `js.dom` | Query and change elements |
| `js.events` | Listeners and handlers |
| `js.debug` | Console and error reading |

**p5.js**
| Skill ID | Skill |
| :--- | :--- |
| `p5.setup_draw` | Canvas lifecycle |
| `p5.shapes` | Shapes and color |
| `p5.animation` | Frame-based motion |
| `p5.input` | Mouse and keyboard |
| `p5.random` | Randomness and noise |
| `p5.arrays` | Particle and object arrays |

**Python**
| Skill ID | Skill |
| :--- | :--- |
| `py.syntax` | Indentation and print |
| `py.variables` | Types and casting |
| `py.input` | Reading user input |
| `py.conditionals` | if / elif / else |
| `py.loops` | for, while, range |
| `py.functions` | def, arguments, return |
| `py.lists` | Lists and iteration |
| `py.turtle` | Turtle graphics |

**Gate skills:** `js.functions`, `js.loops`, `py.functions`
**Deliverable:** One interactive web app **and** one Python project.
**Quiz:** 20 items, 80% to pass.

---

### Level 5 — Specialization
**Ages:** 13–16 · **Band:** Maker · **Prerequisite:** Level 4
**Goal:** Ship something ambitious. Learner picks a track.

**Track A — AI & Data**
| Skill ID | Skill |
| :--- | :--- |
| `ai.data.collect` | Gather and label examples |
| `ai.data.train` | Train a simple classifier |
| `ai.data.test` | Test and measure accuracy |
| `ai.data.bias` | Spot bias and weak data |
| `ai.prompt` | Prompting as a creation tool |
| `py.data.json` | Read and write JSON |
| `py.data.api` | Call an API |

**Track B — App Development**
| Skill ID | Skill |
| :--- | :--- |
| `app.plan` | Wireframe and user flow |
| `app.build` | Build screens and navigation |
| `app.state` | Store and update data |
| `app.ship` | Publish and share |

**Track C — Creative Code**
| Skill ID | Skill |
| :--- | :--- |
| `p5.classes` | Classes and instances |
| `p5.sound` | Audio and rhythm |
| `p5.export` | Save and share output |
| `py.project` | Multi-file Python project |

**Gate skills:** any two `ai.*` **or** `app.ship` **or** `p5.classes`
**Deliverable:** A trained AI model, a shipped app, or a data-driven creative project.
**Quiz:** 20 items, 80% to pass.

---

## 5. Activity Types Catalog

Every interactive element on the site must be one of these types. Use the exact `type` key in content JSON.

| `type` | Description | Best for |
| :--- | :--- | :--- |
| `typing_drill` | Timed key practice with accuracy scoring | `key.*` |
| `mouse_target` | Click/drag targets with precision scoring | `mouse.*` |
| `drag_drop` | Arrange items into correct order or slots | Sequencing, `jr.sequence` |
| `parsons` | Order scrambled lines of code | `js.*`, `py.*`, `html.*`, `css.*` |
| `predict_run` | Guess output, then run it | `js.*`, `py.*`, `p5.*` |
| `spot_bug` | Find the bug in a snippet | `scratch.debug`, `js.debug` |
| `fill_blank` | Complete a line of code | All text domains |
| `code_stepper` | Step through code line-by-line with visible state | `js.*`, `py.*`, `p5.*` |
| `mcq_quiz` | Multiple-choice check for understanding | All |
| `build_challenge` | Open-ended project brief with a checklist | Level deliverables |
| `short_answer` | Free-text explanation | Presenting / reflection |

---

## 6. Interactive Feature Rules

1. **Every lesson ends with one activity.** No lesson is video-only or text-only.
2. **Every level ends with one `build_challenge`.**
3. **No dead ends.** Every activity has a hint button (max 2 hints) and a "try again" path.
4. **Code execution** runs through a sandboxed runner (Judge0 or WebContainers). Never eval user code in the main page context.
5. **Sprout band** activities must be completable with minimal reading — icons and audio prompts required.
6. **Parsons and `predict_run` are mandatory** in Levels 3 and 4 to bridge blocks → text.

---

## 7. Mastery & Progression Rules

Use Bayesian Knowledge Tracing (BKT) per skill ID.

| Rule | Value |
| :--- | :--- |
| Initial mastery prior | 0.15 |
| Mastery threshold to unlock gate | **0.80** |
| Passing quiz score (Sprout) | 60% |
| Passing quiz score (Explorer) | 75% |
| Passing quiz score (Builder/Maker) | 80% |
| Retake cooldown | none — unlimited retakes |
| Retake variation | pull 50% new items from the bank |
| Hint penalty | −0.05 mastery per hint used |
| Unlock behaviour | level unlocks when **all** gate skills ≥ 0.80 |

**Progress milestones** (parent-facing, mirrors KitoLab's cadence):

- **Week 03** — "A first look": learner has completed at least 3 activities.
- **Week 07** — "A project to open": learner has a live link or shareable artifact.
- **Week 10** — "Demo Day": `build_challenge` submitted and a `short_answer` reflection written.

---

## 8. Age-Adaptive UI Modes

Set via `data-ui-mode="fun|balanced|pro"` on `<html>`.

| Mode | Typography | Color | Motion | Chrome |
| :--- | :--- | :--- | :--- | :--- |
| `fun` | 18px+, rounded display font | High saturation, playful | Gentle bounce, celebratory confetti | Large icon buttons, audio prompts |
| `balanced` | 16px, mixed display/body | Brand palette | Subtle transitions | Icon + label |
| `pro` | 15px, mono for code | Neutral + accent | Minimal, fast | Compact toolbar, keyboard shortcuts |

---

## 9. Content Authoring Rules

### Tone
- Second person, present tense: "You build a game." Not "Students will be able to…"
- Short sentences. One idea per sentence.
- Name the artifact, not the concept: "a playable game," not "conditional logic."

### Safety
- **No personal data collection from children** without a parent-facing consent step.
- **No external links** in student-facing content without an interstitial warning.
- **No public student profiles** without a parent account and explicit opt-in.
- AI features: no open-ended chat with minors; use guided prompts with canned hints only.
- AI projects must include an explicit `ai.data.bias` lesson before training a model.

### Accessibility
- WCAG 2.1 AA minimum contrast.
- All images need alt text. All activities keyboard-navigable.
- Typing drills must not require correct spelling to score.
- Provide a reduced-motion path for every animated element.

### Localisation
- Currency, phone, and contact details default to KitoLab's: `08141301044`, `jrshittu@gmail.com`.

---

## 10. Technical Architecture

| Layer | Choice |
| :--- | :--- |
| Frontend | React + Vite + TypeScript |
| Styling | CSS custom properties (drives UI modes) |
| Code editor | Monaco Editor |
| Code execution | Judge0 (sandboxed) or WebContainers |
| Backend | Node.js (Fastify) |
| Database | PostgreSQL + Prisma |
| Auth | OIDC; parent-managed child profiles |
| Hosting | GitHub Pages for static content, managed backend for progress |
| AI | LLM API for hint generation only — never raw chat for minors |

---

## 11. Content File Schema

Every lesson/activity is a JSON file validated against this shape.

```json
{
  "id": "L2-scratch-variables-01",
  "level": 2,
  "band": "explorer",
  "title": "Keep score with variables",
  "skills": ["scratch.variables", "scratch.operators"],
  "minutes": 25,
  "tools": ["Scratch"],
  "objective": "Make a variable that counts points and shows it on screen.",
  "steps": [
    { "type": "text", "body": "Open Scratch and start a new project." },
    { "type": "image", "src": "/img/L2/scratch-var-01.png", "alt": "Scratch variables menu open" }
  ],
  "activity": {
    "type": "parsons",
    "prompt": "Put these blocks in order so the score goes up by 1.",
    "items": ["when sprite clicked", "set score to 0", "forever", "change score by 1"]
  },
  "quiz": [
    {
      "type": "mcq",
      "question": "Where do you create a new variable?",
      "options": ["Motion menu", "Variables menu", "Sound menu"],
      "answer": 1
    }
  ],
  "deliverable": "A game that shows a score.",
  "parentNote": "This week your child learns to track a number that changes over time."
}
```

**Required keys:** `id`, `level`, `band`, `title`, `skills`, `minutes`, `objective`, `activity`, `deliverable`.
**Validation:** `skills` must all exist in §4. `activity.type` must exist in §5. `band` must match the level's band.

---

## 12. Repository Structure

```
buildwithzayn/
├── SKILL.md                 ← this file
├── content/
│   ├── level-0/
│   ├── level-1/
│   ├── level-2/
│   ├── level-3/
│   ├── level-4/
│   └── level-5/
├── content/schema/
│   └── lesson.schema.json
├── src/
│   ├── components/activities/   ← one folder per §5 type
│   ├── components/quiz/
│   ├── lib/bkt.ts
│   ├── lib/progress.ts
│   └── styles/tokens.css        ← UI mode custom properties
└── public/img/
```

---

## 13. Roadmap

| Phase | Scope |
| :--- | :--- |
| **1 — MVP** | Levels 0–2 content, `mcq_quiz` + `drag_drop` + `typing_drill` + `mouse_target`, no login |
| **2 — Interactive core** | Monaco + Judge0, `parsons`, `predict_run`, `code_stepper` for Levels 3–4 |
| **3 — Personalisation** | Accounts, BKT mastery, level gating, UI modes |
| **4 — AI & portfolio** | Hint tutor, portfolio export, Level 5 tracks |

---

## 14. Do / Don't

**Do**
- Reference at least one skill ID in every piece of content.
- End every level with a shareable artifact.
- Name the deliverable in the lesson's first sentence.
- Use the exact activity `type` keys from §5.
- Validate content against `lesson.schema.json` before merge.

**Don't**
- Introduce a tool not listed in §4 without adding a skill ID first.
- Put a learner in front of code without a hint path.
- Publish a child's real name, photo, or location anywhere public.
- Use open-ended AI chat with a minor.
- Rename or reuse a published skill ID.
```

**A few notes on choices I made:**

- **The frontmatter doubles as an agent skill.** If you later wire an AI content generator to this repo, it can load `SKILL.md` and refuse to produce a lesson that references a nonexistent skill ID.
- **Skill IDs are the load-bearing part.** Because they're stable and atomic, they map 1:1 onto BKT knowledge components, which is what makes the `0.80` gate in §7 actually implementable rather than aspirational.
- **Level 3 is the bridge, not Level 4.** Parsons, `predict_run`, and the HTML/CSS pair are what carry a kid across the block-to-text gap — so the gate skills there are deliberately text-based (`html.structure`, `css.selectors`) even though the level still leans on Google Sites.
- **The `ai.data.bias` skill is a prerequisite for training a model**, not an optional extra — that's the safest ordering for a site aimed at minors.

