# 005 · Adding boards

Status: open
Date: 2026-12-29

## Context

People need a way to create a new board. They also need to learn that more than one board is possible. Most people won't need many boards.

## Options

### 1 · + Board as the last tab in the board bar (rejected)

The + Board tab is always last in the board bar and is part of the swipe sequence. Reaching it opens an unsaved draft board with a random colour name. The draft is saved when the first item is added; otherwise it's discarded.

What we liked:
- It's easy to discover. People see where boards come from as soon as they reach the end of the bar.
- It's consistent with Ideas and Plans: a draft costs nothing until something is added.

Why we rejected it:
- People can create boards they don't need. Each time they reach the end of the bar, an empty board opens, and it's easy to add something to it by accident.
- It keeps suggesting more boards, when most people need only one or a few.
- It breaks Space switching for new users. With one board, + Board becomes the edge board, so a swipe can no longer move straight between Ideas and Plans.

### 2 · A button outside the board bar

For example, next to the bar. It's always visible, but it takes space on every screen.

### 3 · An option in the add button

The add button that creates Ideas and Plans also offers New board. This keeps all creation in one place, but it's harder to discover.

### 4 · Other ideas to explore

- A hint in the empty state, or after the first few items
- An option in Settings or in the board menu
- Inviting a friend, which can suggest creating a shared board

## Decision

Not yet. We keep the draft rule from option 1: a new board is saved only when its first item is added or the owner creates an invite. The entry point is a common plus button on the right top corner.

## Open question

How do we show people they can add more boards, without pushing them to make boards they don't need?

## Consequences

- The board bar has only All, the boards and (later) Forwarded.
- Navigation stays as in 003: the last real board is the edge board.
