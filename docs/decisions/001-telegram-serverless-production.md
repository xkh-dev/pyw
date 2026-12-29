# 001 · Telegram Serverless for production

## Status

Accepted

## Date

26.12.2026

## Context

pyw lives inside Telegram. We need a backend, a database and scheduled jobs without running our own servers.

## Options

- Telegram Serverless
- A general cloud provider
- Our own server

## Decision

Use Telegram Serverless as the production backend: endpoints, bot, SQLite and scheduled jobs.

## Consequences

- One platform for the bot, Mini App and data.
- Access is behind a waitlist, so development starts on another backend (see 002).
- SQLite without foreign keys, schedules in UTC, no npm packages at runtime.
- Pricing and limits aren't published yet.
