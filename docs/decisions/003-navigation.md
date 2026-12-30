# 003 · Navigation

## Status

Accepted

## Date

26.12.2026

## Context

pyw has two bars: Spaces (Ideas, Plans, Settings) and boards (All, then each board). Swiping should feel natural and change one thing at a time.

## Options

- One fixed sequence through every board and Space
- Swipe changes the board; Space changes at the edge

## Decision

- A swipe changes the board within the current Space.
- At the edge board, the next swipe changes the Space and keeps that edge board.
- One swipe changes one bar.
- A tap changes only the tapped bar.

## Examples

Boards: All, Blue, Green, Red.

From Blue · Plans:
- swipe left: All · Plans → All · Ideas
- swipe right: Green · Plans → Red · Plans → Settings

From All · Ideas:
- swipe right: Blue · Ideas → Green · Ideas → Red · Ideas → Red · Plans → Settings

## Consequences

- Where a swipe leads depends on where you are.
- Both bars always show the current position.
