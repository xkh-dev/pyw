# 002 · Cloudflare for development

## Status

Accepted

## Date

26.12.2026

## Context

Serverless access is pending. We want a real shared backend to test with several people on their phones now.

## Options

- Browser storage only
- A backend on a personal computer
- Cloudflare Workers + D1
- A Postgres provider

## Decision

Use Cloudflare Workers + D1 (free plan) as the temporary development backend. Users sign in through verified Telegram `initData`. The app talks to it only through the API contract.

## Consequences

- Always online, reachable from any phone.
- SQLite, close to Serverless.
- A second adapter is needed later for Serverless. Business rules stay shared.
- No real production data is stored, so there's nothing to migrate.
- Stay on the free plan with no payment card.
