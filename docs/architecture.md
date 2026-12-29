# Architecture

pyw is one application with two interchangeable backends: Cloudflare for development, Telegram Serverless for production.

## Parts

| Part | Job |
|---|---|
| React + Vite | The interface |
| Telegram Mini App SDK | Telegram user data, theme, buttons, haptics |
| Shared modules | Business rules, validation, permissions, lifecycle |
| API contract | The operations the interface asks for |
| Cloudflare adapter | Workers + D1. Development and testing |
| Serverless adapter | Telegram Serverless + SQLite. Production, later |
| GitHub | Source of truth |
| Google AI Studio | Building tool. Not part of the running app |

## Flow

```mermaid
flowchart LR
  U[Telegram user] --> M[pyw Mini App]
  M -->|initData| B[Backend adapter]
  B --> A[Verify initData]
  A --> P[Check board membership]
  P --> R[Shared rules]
  R --> D[(SQLite)]
```

## Environments

| Branch | Backend | Used for |
|---|---|---|
| `ai-studio` | Cloudflare dev | Daily work |
| `main` | Cloudflare test | Phones and friends |
| later | Telegram Serverless | Production |

## Rules

- Every request comes from a verified Telegram user. The adapter does the check:
  - Cloudflare verifies Mini App `initData` with a secret derived from the bot token, stored as a Worker secret.
  - Telegram Serverless uses the verified caller context the platform provides.
- After that, the backend checks that the user may access the requested board or item. The frontend never decides access.
- Business rules are written once, in shared modules. Adapters only verify users, store data and read it.
- Shared modules are plain JavaScript with no dependencies. Provider-specific code and dependencies live only inside their adapter.
- Cloudflare is temporary. No Cloudflare-specific code outside its adapter.
- We don't store real production data in Cloudflare, so moving to Serverless needs no data migration.

## Item state

An item's state (Idea, Plan, Memory) isn't stored. It's worked out from the item's date and the board's timezone each time the item is read. No scheduled job is needed for Plan → Memory.

## Telegram Serverless limits to plan for

- JavaScript and the platform SDK only. No npm packages at runtime.
- SQLite without foreign keys. The backend checks relations itself.
- Scheduled jobs run in UTC, and delayed tasks run at most 24 hours ahead with no retry. Keep this in mind for future features such as reminders.

## Localisation

All interface text lives in a string catalogue. English first.
