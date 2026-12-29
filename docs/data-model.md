# Data model

Status: draft. Exact fields and types are set when the schema is built.

## Tables

| Table | Holds | Shared or personal |
|---|---|---|
| `users` | Telegram user ID, name, settings | Personal |
| `boards` | Name, colour, owner, reference timezone | Shared |
| `board_members` | Who belongs to which board, role (owner or member) | Shared |
| `board_preferences` | Board order, default board, whether All is shown and where | Personal |
| `items` | Ideas, Plans and Memories | Shared |
| `item_preferences` | Pins, routes | Personal |

No foreign keys, because Telegram Serverless doesn't support them. The backend checks relations.

## Special boards

- **All** isn't stored. It's a view of every board the user is a member of.
- **Forwarded** (later) is a personal system board for forwarded content. It can't be renamed, recoloured or shared. It can be reordered and hidden.

## New boards

- Creating a board opens a new, unsaved draft with a random colour name. How people start this is open (see decision 005).
- The draft is saved when the first item is added, or when the owner creates an invite.
- If the user leaves without doing either, the draft is discarded.

## Items

One table for all three states. The state isn't stored; it's worked out from the date:

| State | Rule |
|---|---|
| Idea | No date |
| Plan | Has a date, up to the end of that day |
| Memory | From 00:00 the next day |

Fields: ID, board ID, creator ID, emoji (required), title, date, start time, duration, place name, address, map links, note, archived, created and updated timestamps.

An internal `type` field may be kept for later. It isn't required and isn't shown.

## Lifecycle

A Plan stays a Plan for its whole date. It becomes a Memory at 00:00 the next day, in the board's reference timezone.

The reference timezone is set when the board is created, from the creator's timezone. The owner can change it in board settings. It doesn't change when the owner travels.

## Saving

- A new item starts as an unsaved draft.
- The default emoji alone doesn't save it.
- The first real edit saves it. After that, edits save automatically.
- A saved item isn't deleted just because its fields are empty.

## Personal data

Pins and routes (leave-by and travel time) belong to one user. The place is shared; the way to get there is personal.

## Export

If a Plan has no duration, export uses 2 hours.
