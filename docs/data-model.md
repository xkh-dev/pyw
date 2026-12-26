# Data model

Status: draft. Exact fields and types are set when the schema is built.

## Tables

| Table | Holds | Shared or personal |
|---|---|---|
| `users` | Telegram user ID, name, settings | Personal |
| `boards` | Name, colour, owner, reference timezone | Shared |
| `board_members` | Who belongs to which board, role | Shared |
| `items` | Ideas, Plans and Memories | Shared |
| `item_preferences` | Pins, routes | Personal |

No foreign keys, because Telegram Serverless doesn't support them. The backend checks relations.

## Items

One table for all three states:

| State | Rule |
|---|---|
| Idea | No date |
| Plan | Has a date that hasn't passed |
| Memory | The date has passed |

Fields: ID, board ID, creator ID, emoji (required), title, date, start time, duration, place name, address, map links, note, archived, created and updated timestamps.

An internal `type` field may be kept for later. It isn't required and isn't shown.

## Copies

- Making a Plan from an Idea creates a new item. The Idea stays.
- Planning a Memory again creates a new Plan. The Memory stays.
- There's no action that turns a Memory into an Idea.

## Lifecycle

A Plan stays a Plan for its whole date. At 00:00 the next day, it becomes a Memory, using the board's reference timezone.

Open: how the reference timezone is set. To be decided before the schema.

## Saving

- A new item starts as an unsaved draft.
- The default emoji alone doesn't save it.
- The first real edit saves it. After that, edits save automatically.
- A saved item isn't deleted just because its fields are empty.

## Personal data

Pins and routes (leave-by and travel time) belong to one user. The place is shared; the way to get there is personal.

## Export

If a Plan has no duration, export uses 2 hours.
