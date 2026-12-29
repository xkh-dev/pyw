# 004 · One Items table

## Status

Accepted

## Date

Date: 26.12.2026

## Context

Ideas, Plans and Memories share almost every field.

## Options

- Three tables
- One table, the state decided by the date

## Decision

One Items table. The date decides the state. Making a Plan from an Idea or a Memory creates a copy.

## Consequences

- One ItemCard component with two layouts.
- Plan → Memory is a rule, not a move between tables.
- Personal data lives in a separate table.
