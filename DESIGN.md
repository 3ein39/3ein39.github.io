# Design

The visual identity of husseinhany.dev. Read this before changing how anything
looks, and keep it up to date when the identity changes.

## Idea

Precision found in nature. Seeds in a sunflower head sit 137.5° apart (the
golden angle), and that single rule produces perfect, gap-free packing. The site
borrows that idea: one strict rule, applied calmly, produces the whole look.

The site is a portfolio first. Notes (the blog) are a secondary section for
occasional, interactive, editorial posts.

## Colour

Dark is the primary theme. Every colour is a CSS variable in
`assets/css/main.css` and a Tailwind colour in `tailwind.config.ts`, so
components never hard-code hex values.

| Token    | Name   | Dark      | Light     | Job |
| -------- | ------ | --------- | --------- | --- |
| `page`   | Abyss  | `#030705` | `#F3F7F5` | Page background |
| `raised` | Canopy | `#0A120E` | `#FFFFFF` | Cards, menus, anything above the page |
| `line`   | Root   | `#17241D` | `#D6E0DA` | Hairlines and borders |
| `ink`    | Mist   | `#E3EDE8` | `#07110C` | Main text |
| `muted`  | Lichen | `#8FA39A` | `#4B5E55` | Supporting text |
| `signal` | Cyan   | `#22D3EE` | `#00B8D9` (text `#00758C`) | The only colour that is clickable: links, buttons, focus |
| `pollen` | Pollen | `#F2B441` | `#F5A400` (text `#975A00`) | Numbers, dates, measurements, highlights |
| `coral`  | Coral  | `#FF7262` | `#FF5A45` (text `#D12E1A`) | Editorial emphasis: quotes, warnings, illustrations |

In light mode each accent has two values: the bright one for fills (buttons,
seeds, dots, rails, illustrations) and a deeper one for text, as Tailwind's
`signal-ink`, `pollen-ink` and `coral-ink`. Bright colours can't be readable
text on a light page, and the deep ones alone made the light theme look dull.
In dark mode both values are the same. Buttons in both themes are a bright
fill with dark text.

Rules:
- Cyan means "you can act on this". Never use it for decoration.
- Pollen marks data. Coral marks editorial moments. Neither is clickable.
- Illustrations may use all three accents, always on `page` or `raised`.
- No gradients, glows, glass or drop shadows except the one shadow under
  floating menus.

## Type

- **Space Grotesk** for all Latin text, headings and body (400, 500, 600).
- **IBM Plex Sans Arabic** for all Arabic text (400, 500, 600).
- Headings: tight tracking (-0.03em), 600. Body: 16–18px, line-height 1.6,
  lines under 75 characters.
- No all-caps labels, no monospace data labels, no accenting a single word in a
  headline, no `→` appended to links, no middle-dot-joined metadata.

## Shape and layout

- Slightly rounded: 10px for cards, 8px for buttons and inputs, 4px for tags.
- Fairly dense. Left-aligned (right-aligned in Arabic). No visible grid lines.
- Structure carries meaning: a timeline is a line, a list is a list. No
  numbered markers unless the content is a sequence.

## Signature

The seed field in the hero: a golden-angle spiral of dots around the profile
photo, coloured with the three accents. It grows once on page load (the only
non-interactive motion on the page), and the visitor can turn the angle with a
small control and watch the packing break into spokes, then snap it back.
Project illustrations come from the same family of growth patterns (tree rings,
leaf veins, spirals).

## Motion

- One orchestrated moment: the seed field growing in the hero (GSAP).
- Everything else moves only in answer to the visitor: opening, toggling,
  scrolling progress, interactive explainers in notes.
- `prefers-reduced-motion` turns all of it off; content is never hidden behind
  an animation.

## Notes (blog)

Written in Markdown with Nuxt Content. Posts can embed interactive Vue
components (explainers, steppers, toggles) next to the sentence that introduces
them, plus callouts (`::callout{type="tip"}`): cyan for tips, pollen for notes, coral for warnings.
