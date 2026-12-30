# API contract

The operations the interface asks the backend for. Both backends implement exactly these. Every operation requires a verified Telegram user; each adapter does the verification (see architecture.md).

Status: draft. Inputs, outputs and errors are filled in per operation as we build them.

## Common errors

- `unauthenticated` — the request doesn't come from a verified Telegram user
- `forbidden` — the user isn't a member of the board
- `not_found` — no such item or board, or the user can't see it
- `invalid` — the input breaks a rule

## User

| Operation | Does | Data |
|---|---|---|
| `getMe` | Returns the verified user and their settings | Personal |
| `updateSettings` | Theme, language | Personal |

## Boards

| Operation | Does | Permission |
|---|---|---|
| `listBoards` | Boards the user is a member of | Member |
| `createBoard` | Saves a draft board; the user becomes owner. Called on the first item or invite | Anyone |
| `updateBoard` | Name, colour, reference timezone | Owner |
| `listMembers` | Who is on the board | Member |
| `createInvite` | Invite link | Owner |
| `acceptInvite` | Join a board | Invite holder |
| `removeMember` | Remove someone from the board | Owner |

## Board preferences

| Operation | Does | Data |
|---|---|---|
| `getBoardPreferences` | Board order, default board, All shown and position | Personal |
| `updateBoardPreferences` | Change any of these | Personal |

## Items

| Operation | Does | Permission |
|---|---|---|
| `listItems` | Items in a board, or in All | Member |
| `getItem` | One item | Member |
| `createItem` | Saved on the first real edit | Member |
| `updateItem` | Autosave of changed fields | Member |
| `planFromItem` | Copies an Idea or Memory into a new Plan | Member |
| `archiveItem` / `restoreItem` | Hide or bring back | Member |

## Personal

| Operation | Does | Data |
|---|---|---|
| `pinItem` / `unpinItem` | Pin an Idea for this user only | Personal |
| `saveRoute` | Leave-by and travel time for this user | Personal |

Personal data is never returned to other members.
