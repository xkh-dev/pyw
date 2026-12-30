# Design system

Reference: [Figma · pyw · Structure (greyscale)](https://www.figma.com/design/ZAIBLDabGdQ262BMKpJVQr/pyw?node-id=19-2)
See also [Design direction](design-direction.md).

The structure is decided. Colours, shadows and final styling come later, so everything uses tokens.

## Tokens

| Token | Now (light) | Dark (temporary) | Later |
|---|---|---|---|
| `surface-page` | #F2F2F7 | #000000 | — |
| `surface-card` | #FFFFFF | #1C1C1E | board tint |
| `ink` | #1C1C1E | #F2F2F7 | board ink |
| `ink-muted` | #8E8E93 | #98989D | — |
| `panel` | #F2F2F7 | #2C2C2E | — |
| `elevation-card` | neutral, soft | dark shadow + hairline | to decide |

Light, dark and system themes use the same token names. Dark values are temporary until final styling is decided.

## Type

- Inter — titles and text. Titles 24 px, Semi Bold.
- JetBrains Mono — times, dates, labels.

## ItemCard

One component, two layouts:

- **Plan** — next to the date rail.
- **Idea** — full width.

Height follows the content. Empty fields take no space.

Parts, in order:

1. Top row — time, or the Memory tag
2. Title, max 2 lines
3. Emoji — top right, 44 px, no background
4. Note — max 3 lines
5. Getting there panel — leave-by and travel time, address, map buttons bottom right

The leave-by and travel times are personal; the address is shared. The 2GIS and Yandex buttons keep their brand colours.

States: Memory (tag and muted text), Pinned (in the Pinned section).

## Plans tab

- A one-week calendar on top. It expands to a month and pushes the feed down.
- A dotted background.
- A date rail on the left: each date shows once, with that day's cards stacked next to it.
- Empty days show only the date, in light grey. Tapping one creates a Plan for that day.

## Ideas tab

- A plain background, no dots.
- A Memories card above the Pinned section. It shows recent Memory titles, or "Your past Plans become Memories." Tapping it opens the Memories screen.
- Pulling down on the Ideas list also opens the Memories screen.
- Memories sit above Ideas because they're where new Ideas come from.
- A Pinned section, then all Ideas.

## Board selector

| Tab | Look |
|---|---|
| All | Neutral, no board colour. Always first |
| Boards | Their board colour and colour name |
| Forwarded (later) | Telegram's forward icon, no name |

A new board opens empty, with actions for the current Space (+ Add Plan or + Add Idea) and an invite action. People create a board with the plus button in the top right (see decision 005).
