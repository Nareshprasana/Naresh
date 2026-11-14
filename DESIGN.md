# DESIGN SYSTEM — NARESH PRASANNA J
## Architectural & Swiss Editorial Engineering Portfolio

---

### 1. Design Direction & Philosophy

The portfolio of Naresh Prasanna J embodies an **Editorial Engineering Publication**. It marries the functional discipline of Swiss typography with the precision of architectural blueprints and modern systems engineering publications.

#### Core Principles
1. **Content as Architecture**: Information hierarchy is defined by typographic scale, disciplined grid rules, and precise whitespace rather than decorative containers.
2. **Strict Color Discipline**: Exclusively three brand colors are utilized. No rainbow gradients, no extraneous brand accents, and no gratuitous glassmorphism.
3. **Engineered Clarity**: Technical capabilities and experiences are treated as structured indices and case studies, reflecting technical competence, rigor, and intentionality.
4. **Honest Feedback**: Form submissions honestly explain their client-side mailto routing, project statuses are accurately noted as "IN DEVELOPMENT", and real metrics from production experience are prioritized.

---

### 2. Color System

The palette strictly implements three primary brand colors with derived neutral scale tokens for borders, surfaces, and accessible contrast.

| Token | Hex | Role | Usage |
| :--- | :--- | :--- | :--- |
| `--color-primary` | `#172A3A` | **Deep Navy** | Primary headings, high-contrast text, navigation bar text, architectural borders, footer background |
| `--color-secondary` | `#E8E5DC` | **Warm Stone** | Main viewport background, content surface canvas, technical badge fills, reading areas |
| `--color-accent` | `#F06449` | **Vermilion** | Active navigation markers, primary CTA button, section numbering indices, status indicators, critical links |

#### Derived Semantic Tokens
- `--color-primary-muted`: `#354A5C` (secondary copy, captions, timeline dates)
- `--color-primary-subtle`: `#6B7F91` (metadata, small section tags, input placeholders)
- `--color-border-stone`: `rgba(23, 42, 58, 0.14)` (fine technical grid rules, column dividers)
- `--color-border-stone-strong`: `rgba(23, 42, 58, 0.28)` (active borders, input focus states)
- `--color-surface-stone-card`: `#DFDBCF` (slightly deeper stone for panel surfaces and technical diagrams)
- `--color-accent-hover`: `#D84F35` (hover state for vermilion actions)
- `--color-accent-subtle`: `rgba(240, 100, 73, 0.12)` (status badge background for in-development markers)

---

### 3. Typography System

The typography pairs an authoritative geometric grotesque for editorial headlines, a highly legible humanist sans-serif for body reading, and an authentic monospace typeface for system telemetry and technical parameters.

- **Display & Headings**: `Space Grotesk`, sans-serif (Tight letter-spacing: `-0.03em`, line heights: `1.05 – 1.15`, weights: 600, 700)
- **Body & Editorial Reading**: `DM Sans`, sans-serif (Neutral, balanced rhythm, line heights: `1.6 – 1.7`, weights: 400, 500)
- **Technical Metadata & Telemetry**: `IBM Plex Mono`, monospace (Section indices, category numbers, tech stacks, dates, metrics, weights: 400, 500, 600)

#### Scale & Hierarchy
- **Editorial Hero Headline**: `clamp(2.75rem, 6.5vw, 5.5rem)` / Weight 700 / Leading `1.02` / Space Grotesk
- **Section Headline (H2)**: `clamp(2rem, 3.8vw, 3.25rem)` / Weight 700 / Leading `1.1` / Space Grotesk
- **Sub-headline & Case Study Title (H3)**: `1.5rem – 2rem` / Weight 600 / Leading `1.2`
- **Section Super-Index (`01 / ABOUT`)**: `0.8125rem (13px)` / Weight 600 / Monospace / Uppercase / Letter spacing `0.15em` / Vermilion accent
- **Body Large**: `1.125rem (18px)` / Weight 400 / Leading `1.65` / DM Sans
- **Body Standard**: `0.9375rem (15px)` / Weight 400 / Leading `1.6` / DM Sans
- **Metadata & Tags**: `0.8125rem (13px)` / Weight 500 / IBM Plex Mono

---

### 4. Architectural Grid & Layout System

- **Container**: Max width `1320px`, centered with fluid side margins (`1.5rem` mobile, `3rem` tablet, `4rem` desktop).
- **Asymmetric Composition**: 12-column baseline grid with asymmetric splitting:
  - Hero: `7 cols` editorial typography + `5 cols` architectural systems schematic.
  - Section headers: Left rail `3 cols` (Index + Title) + Right rail `9 cols` (Deep content).
  - Case Studies: `5 cols` narrative/focus areas + `7 cols` system schematic/telemetry breakdown.
- **Horizontal & Vertical Rulers**: Hairline borders (`1px solid var(--color-border-stone)`) inspired by classic Swiss publication design and architectural blueprints.

---

### 5. Component Standards

#### Buttons
- **Primary CTA**: Solid Vermilion (`#F06449`), text in Warm Stone/White (`#FFFFFF`), bold uppercase or title case, sharp or subtle 2px corner radius, zero blur shadows.
- **Secondary CTA**: Deep Navy border (`1.5px solid #172A3A`), transparent fill, Deep Navy text, instant hover fill to `#172A3A` with Warm Stone text.
- **Inline Text Links**: Monospace or sans-serif with vermilion underline or vermilion hover arrow (`→`).

#### Section Headers
- Format: `[INDEX] / [SECTION NAME]` in vermilion monospace, followed by large display title in Deep Navy, separated by a structural hairline border.

#### Status Badges
- Format: `● IN DEVELOPMENT` or `● 2025–2026` with a live monospace marker.

#### Technical Schematics & Diagrams
- Custom SVG vector schematics constructed with Deep Navy geometry, Warm Stone fills, and Vermilion pulse points, illustrating LangGraph orchestration, API gateway routing, and distributed workers.

---

### 6. Animation & Interaction Rules

- **Restraint**: All motion must serve readability. Absolutely no continuous spinning gears, particle starfields, or mouse-trailing sparks.
- **Transitions**: Fast, crisp easing (`cubic-bezier(0.16, 1, 0.3, 1)`) with durations under `350ms`.
- **Accessibility**: Full compliance with `@media (prefers-reduced-motion: reduce)`.
- **Active Navigation**: IntersectionObserver updates the active section indicator without page stutter.

---

### 7. Responsive Breakpoints
- `sm`: `640px` (single column stacked view, mobile navigation drawer)
- `md`: `768px` (2-column layout begins)
- `lg`: `1024px` (asymmetric 12-column editorial grid active)
- `xl`: `1280px` (full architectural width with structural margin guides)

