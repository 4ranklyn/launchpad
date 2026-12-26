# DESIGN.md — Exposed Frame v3 (`franklyn.page`)

> Direction and token reference for **the frank's launchpad** (`franklyn.page`).
> Built on **Exposed Frame v3**: Yeezus editorial minimalism (`Z-0` flat surface, crisp 1px hairlines, zero shadows/glass/glows) + Apple HIG ergonomics (`44×44px` minimum touch targets, `2px` focus rings) + Material 3 Expressive (`Z-2` interactive spring motion and pill-to-squircle press morph).

Dial: ENERGY 2 / RHYTHM 1 / MOTION 2

---

## 1. Identity & Dials

- **Reading this as:** Personal launchpad, portfolio, and essay index for Jasson Franklyn Wang (`@franklynical`) targeting engineering/PM peers and hiring managers, in an Exposed Frame editorial-ledger style.
- **ENERGY 2 (Balanced):** Sculptural expanded display wordmark (`Google Sans Flex`, `wght 850`, `wdth 125`), stark monochrome surfaces, and a high-contrast split accent (`#FFCC00` primary CTA + `#005FCC` / `#4FA0FF` links). No gradients, no glows, no decorative cards.
- **RHYTHM 1 (Uniform Ledger):** All five main sections on `/` intentionally share a single hairline-row ledger grammar (`border-t` section divider + `ef-headline-lg` heading + hairline rows) so credentials, builds, thoughts, education, and stack scan as one cohesive editorial index rather than disconnected marketing blocks.
- **MOTION 2 (Purposeful Transitions):** Spring-eased (`360ms cubic-bezier(0.22, 1.25, 0.36, 1)`) expandable drawers and `160ms` pill-to-squircle active press morph on buttons. Strictly click/tap/keyboard triggered (never hover-triggered layout shifts, zero ambient/endless loops, full `prefers-reduced-motion: reduce` disablement).

---

## 2. Color System

Palette is capped at neutrals + 1 brand primary (`#FFCC00`) + 1 semantic link/focus accent (`#005FCC` light / `#4FA0FF` dark), plus semantic error/success states. All text pairs meet WCAG AA (`>= 4.5:1` normal text, `>= 3:1` large text) in both light and dark modes.

| Token | Light Mode | Dark Mode | Role |
|---|---|---|---|
| `--surface` | `#FFFFFF` | `#0D0D0F` | Primary page canvas (`Z-0`) |
| `--on-surface` | `#0A0A0A` | `#F4F4F5` | Primary ink & headings |
| `--on-surface-variant` | `#525252` | `#A1A1AA` | Secondary copy, dates, captions |
| `--surface-container-low` | `#F7F7F8` | `#141417` | Subtle media frame fill |
| `--surface-container` | `#EFEFF1` | `#1C1C21` | Hover fill for secondary/tertiary controls |
| `--outline` | `#D4D4D8` | `#2E2E36` | Structural 1px section & row hairlines |
| `--outline-control` | `#71717A` | `#8E8E98` | Interactive control borders & drawer rules |
| `--outline-strong` | `#18181B` | `#E4E4E7` | High-emphasis borders & blockquotes |
| `--primary` / `--on-primary` | `#FFCC00` / `#0A0A0A` | `#FFCC00` / `#0A0A0A` | Primary CTA button, expanded `+` cue, text selection |
| `--accent` / `--focus-ring` | `#005FCC` | `#4FA0FF` | Inline/nav links, title hover, keyboard focus outline |
| `--error` | `#BA1A1A` | `#FFB4AB` | Error labels (404 page) |

- **Theme mode:** Follows OS `prefers-color-scheme` strictly (no manual toggle chrome). Both light and dark tokens are maintained and WCAG AA verified.

---

## 3. Typography

- **Primary Sans (`Google Sans Flex`):** Chosen for its optical size (`opsz`), width (`wdth`), and weight (`wght`) variable axes, allowing a single family to span the ultra-wide sculptural hero wordmark (`wght 850, wdth 125`), crisp structural headings (`wght 680, wdth 108`), clean body copy (`wght 400–440, wdth 100`), and condensed Swiss-ledger metadata stamps (`12px, wght 550, wdth 75, letter-spacing 0.10em, uppercase`).
- **Editorial Accent (`Oranienbaum`, 400 regular strictly, no faux bold/italic):** Used sparingly for human-voice framing (`hello, i am`, `(experience, public phenomenon, etc)`, essay blockquotes, and sign-off) to introduce editorial warmth against the utilitarian sans ledger.

---

## 4. One-Line Visual Rationales (R-31)

- **Flat `Z-0` hairline rows instead of cards:** Keeps the portfolio fast to scan like an editorial index and eliminates generic SaaS card-grid clutter.
- **Split `#FFCC00` + `#005FCC` / `#4FA0FF` accents:** Separates primary actions/active states (warm yellow) from navigational links/focus rings (electric blue) so neither loses hierarchy.
- **Condensed uppercase `12px` (`wdth 75`, `0.10em` tracking) metadata labels:** Acts as a Swiss-ledger date/category stamp that stays visually subordinate to titles without introducing extra colors or pills.
- **Inline link arrows (`↗` external, `→` internal):** Signals link destination type directly after the final word of the link text (external tab vs. internal route) without detaching on multi-line titles.
- **Click/tap/keyboard-only drawers with right-pinned `+` cue:** Prevents desktop hover layout shifts while keeping long credential/project details one deliberate tap away and closable with `Escape`.
- **Pill-to-squircle active morph (`9999px -> 12px`) on `.ef-btn`:** Provides tactile Material 3 Expressive press feedback without relying on drop shadows or scale-bounce animations.
- **Global `44×44px` minimum touch targets:** Ensures comfortable one-handed thumb navigation on mobile across all nav links, drawer toggles, and theme controls.
