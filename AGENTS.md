# Instructions for coding agents

## Read first

1. [docs/README.md](docs/README.md)
2. [docs/architecture.md](docs/architecture.md)
3. [docs/api-contract.md](docs/api-contract.md)
4. [docs/data-model.md](docs/data-model.md)
5. [docs/design-system.md](docs/design-system.md)
6. [docs/decisions/](docs/decisions/)

## How to work

- Work only on the `ai-studio` branch. Never change `main`.
- One task at a time. Before changing code, explain what you plan to change.
- Keep changes small. Don't touch files you weren't asked to change.
- Don't add a dependency without explaining why it's needed.
- If the docs are unclear or disagree with the code, stop and ask. Don't invent product behaviour.

## Architecture rules

- Business rules live in shared modules. Never put them in React components or provider-specific code.
- The frontend talks to the backend only through the operations in docs/api-contract.md.
- Cloudflare Workers and D1 are temporary development infrastructure. No Cloudflare-specific code outside the Cloudflare adapter.
- Don't add Firebase, Supabase or any other backend.
- Shared modules are plain JavaScript with no dependencies. Provider-specific dependencies are allowed only inside their adapter.
- AI Studio is the building tool, not a backend. Don't generate a Node.js server or use AI Studio's own backend or database features.

## Security rules

- Every request must come from a verified Telegram user, in every environment. The adapter decides how: Cloudflare verifies `initData`; Telegram Serverless uses its verified caller context.
- Never trust a user ID, board ID or item ID sent by the client. Check the caller's membership on every request.
- Don't create test logins, fake users or any other way to access data without Telegram sign-in.
- Previews may use static sample data that never touches the backend.
- Personal data (pins, routes) is never returned to other board members.
- Never commit secrets.

## Interface rules

- Use design tokens from docs/design-system.md. No hardcoded colours.
- All interface text goes through the string catalogue with stable keys. Use locale-aware date and time formatting.
- Follow the greyscale Figma reference for structure.

## When you finish a task

- Say what changed and why, in plain words.
- Say how to check it in Telegram.
- Update the docs if behaviour changed.
