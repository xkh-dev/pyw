# Design direction

This document explains how pyw should look and feel, and why. Exact visual tokens, measurements and component specifications live in [design-system.md](design-system.md).

When the two documents disagree, `design-system.md` takes precedence for implementation details. The design direction explains the intention behind those details.

**Visual reference:** [Figma · pyw · Structure (greyscale)](https://www.figma.com/design/ZAIBLDabGdQ262BMKpJVQr/pyw?node-id=19-2)

## Character

pyw is a Telegram companion, not a productivity app that happens to open inside Telegram. Borrow Telegram's interface language, not its whole appearance.

- Calm, light and familiar.
- Compact, but never crowded.
- Friendly and personal, not corporate.
- Ideas are possibilities, not unfinished tasks. Nothing should look like a backlog or a to-do list.
- The interface should feel natural and familiar to Telegram users without copying Telegram's branding or screens.

## What we take from Telegram

| Telegram | pyw |
| :--- | :--- |
| Chat folders | The board bar: horizontal, quiet and easy to switch. |
| Bottom tabs | The Spaces bar: three stable destinations with a restrained active state. |
| Schedule Message | Calendar, date and time pickers in bottom sheets. |
| Settings | Grouped rows and familiar native-feeling controls. |
| Light and dark themes | Both designed deliberately, never just inverted. |

We use Telegram's interaction conventions where they make sense, but pyw has its own visual identity.

## Navigation

- **Spaces bar:** Ideas (lightbulb), Plans (calendar), Settings (gear). Plans opens first.
- **Board bar:** All, followed by individual boards. A plus button sits at the top right.
- Both bars stay pinned while the main content scrolls.
- The board bar and Spaces bar are separate navigation layers.
- Swiping changes the selected board within the current Space. The Space changes only when you swipe past the edge board, as described in ADR-003.
- Tapping a board changes the board within the current Space. Tapping a Space changes the Space while preserving the selected board.

See [ADR-003 · Navigation](decisions/003-navigation.md).

## Plans

Plans is the initial Space when the app opens.

- A week calendar expands inline to a month and pushes the feed down.
- The calendar keeps a stable height so changing months does not make the screen jump.
- The Plans background has a subtle dotted pattern.
- The date rail sits to the left of the cards. Each date appears once, with that day's cards stacked beside it.
- Empty dates appear in light grey on the dotted background. Tapping an empty date creates a Plan for that date.
- Empty date groups are intentional interactive elements, not accidental placeholders.
- Earlier dates appear first.
- On each date, timed Plans appear in chronological order, followed by untimed Plans.
- Today is marked clearly but quietly.
- The calendar and chronological feed form one continuous scrollable content area.

## Ideas

Ideas is a separate Space for collecting possibilities, not managing unfinished tasks.

- The background is plain, without the dotted pattern used in Plans.
- The Memories card (💾) appears at the top when relevant, quieter than regular Idea cards.
- It shows recent Memory titles, or the text "Your past Plans become Memories."
- Tapping the Memories card opens Memories. Pulling down from the top also opens Memories.
- Ideas are arranged into a Pinned section followed by all other Ideas.
- Pins are personal to each user.
- The newest pinned Idea appears first.
- Pins have no drag-and-drop reordering.
- Cards are full width and have no shadow.
- The screen offers a contextual Add Idea action rather than an empty-state message.

## Memories

Memories preserve past Plans.

- Memories use the same general date-based structure as Plans, with a muted visual appearance and a Memory tag.
- They are accessed from the Memories card in Ideas, not from a bottom navigation tab.
- The main action is Plan.
- Planning from a Memory creates an independent Plan copy. It does not change the original Memory.

## Cards

Cards adapt to their content. A card shows only what it has.

- Empty fields take no space.
- There are no placeholder rows.
- Card height is determined by populated content.
- Board colour is an accent, not a solid fill. Cards in All should remain calm and easy to scan.

### Emoji and title

- Emoji is a native emoji, 44 px, positioned at the top right, without a background.
- Do not replace emoji with images, illustrations, decorative artwork or generated covers.
- Title is optional and uses 24 px Inter Semi Bold.
- Time and date use JetBrains Mono and a 24-hour format.
- Notes use a comfortable reading size and are quieter than the title.

### Getting there

The Getting there panel may contain:

- Leave-by time.
- Travel duration.
- Address.
- 2GIS and Yandex buttons.

The two map actions are brand-coloured buttons positioned at the bottom right of the panel.

The route is personal; the place is shared. The user's origin and travel information must remain private to that user, while the destination is shared with the board.

### Card states

The six card states in the Figma reference (states 1–6) demonstrate how cards adapt from the simplest to the fullest content configuration.

Use these states as the visual reference for card composition. Do not force all cards into one fixed structure or height.

## Empty states

Never display generic "Nothing here" messages.

Offer the next relevant action in the centre of the screen, with a friendly, contextual touch inspired by Telegram's empty chats.

Examples:
- Plans: Add a Plan.
- Ideas: Save an idea.

The action should feel like an invitation, not an instruction.

## Surfaces and themes

Keep the following surfaces visually distinct:

- Page background.
- Cards.
- Panels inside cards.
- Selected controls.
- Board-colour accents.
- Secondary text.

Light and dark themes should preserve the same visual hierarchy. Both need deliberate colour and surface decisions; dark mode is not simply an inverted light theme.

The dotted background belongs to Plans. Ideas uses a plain background. Do not apply the Plans background indiscriminately across the app.

## Not decided yet

- Final board colours and overall palette.
- Shadows and their use across components.
- How the board accent appears on a card: edge, tint or marker.
- Pressed and selected states for cards.
- The full item editing screen.
- Exact visual treatment of Memories beyond its muted appearance and Memory tag.

Do not invent final specifications for these elements without an agreed design decision.

## Related

- [Design system](design-system.md)
- [ADR-003 · Navigation](decisions/003-navigation.md)
- [ADR-005 · Adding boards](decisions/005-adding-boards.md)
