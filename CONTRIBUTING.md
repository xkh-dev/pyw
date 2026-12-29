# Contributing

## Branches

- `main` — stable and reviewed. Deploys to the Cloudflare test environment. Never edited directly.
- `ai-studio` — working branch: the default branch and work in progress.
- Google AI Studio syncs only to the default branch, so it pushes here. Deploys to the Cloudflare dev environment. After each merge into `main`, it's recreated from `main`. Google AI Studio works on the default branch. Merge reviewed work into main through PRs.

## Workflow

1. Pick a task from the pyw project board.
2. Work on `ai-studio`.
3. When a meaningful piece is done, open a pull request into `main`.
4. Test it in Telegram on a phone before merging. If something couldn't be tested, write what and why in the pull request.

One pull request per meaningful unit: a screen, a flow, a backend operation. Not every small fix.

## Commits

Follow [.github/commit-instructions.md](.github/commit-instructions.md). Imperative, sentence case, no prefixes. Example: `Add board selector`.

## Docs

- Write a decision record when we choose between options.
- Update docs in the same pull request as the change.
- Follow [.github/instructions/docs.instructions.md](.github/instructions/docs.instructions.md).

## Secrets

Never commit tokens or keys. The bot token, the Cloudflare secrets and the Serverless CLI token stay outside the repo.
