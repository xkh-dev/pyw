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

- The backend verifies Telegram `initData` on every request, then checks that the user may access the requested board or item. The frontend never decides access.
- Cloudflare verifies `initData` with a secret derived from the bot token, stored as a Worker secret.
- Business rules are written once, in shared modules. Adapters only store and read data.
- Cloudflare is temporary. No Cloudflare-specific code outside its adapter.
- We don't store real production data in Cloudflare, so moving to Serverless needs no data migration.

## Telegram Serverless limits to plan for

- JavaScript and the platform SDK only. No npm packages at runtime.
- SQLite without foreign keys. The backend checks relations itself.
- Scheduled jobs run in UTC. The Plan → Memory change converts from the board's timezone.
- Delayed tasks run at most 24 hours ahead and don't retry. Use a recurring scheduled job for the Memory change.

## Localisation

All interface text lives in a string catalogue. English first.
