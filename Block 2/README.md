# Block 2 – Extension Middleware & Capstone Squad Sync

> **Duration:** 15 minutes (01:05 – 01:20) · **Goal:** add a custom request logger middleware to an Express server, and scaffold your squad's capstone backend core.

---

## Table of Contents

- [What You Will Learn](#what-you-will-learn)
- [Files](#files)
- [Before You Start](#before-you-start)
- [Steps](#steps)
- [Expected Result](#expected-result)
- [Done Checklist](#done-checklist)
- [Common Errors](#common-errors)
- [Getting Help](#getting-help)

---

## What You Will Learn

- Writing a custom Express middleware that measures request latency
- Mounting middleware above your routes
- Persisting `PATCH` and `DELETE` changes with `fs/promises`
- Scaffolding a standalone backend core for the squad capstone

## Files

| File | Purpose | Do you edit it? |
| --- | --- | --- |
| `loggerMiddleware.js` | Track A: custom request timestamp and latency logger | **Yes** |
| `challenge-server.js` | Track A: Express server wiring the logger plus `PATCH` / `DELETE` (PORT 8000) | **Yes** |
| `capstone-server-blueprint.js` | Track B: standalone backend core template for squad repos | Template for your squad repo |

## Before You Start

- Finish [Block 1](../Block%201/) first, and stay on the same branch.
- Stop every running server with `Ctrl + C`, so port 8000 never collides.

## Steps

### Track A – Custom Request Logger Middleware

1. In `loggerMiddleware.js`, export `requestLogger(req, res, next)`:
   - record `startTime = Date.now()`
   - attach a `res.on("finish", ...)` listener that prints `[ISO_TIMESTAMP] METHOD URL -> STATUS (ms)`
   - call `next()`
2. In `challenge-server.js` (PORT 8000), mount `requestLogger` **above** your routes.
3. Add `PATCH /api/activities/:id/seats` and `DELETE /api/activities/:id`, both persisted via `fs/promises`.
4. Run the server:

   ```bash
   npm run block2
   ```

### Track B – Squad Capstone Backend Core Sync

In your squad repository `squad-[name]-capstone`, scaffold:

- `server/src/server.js`, bound to `process.env.PORT || 8000`
- `server/src/routes/`
- `server/src/controllers/`
- `server/data/`

Use `node:fs/promises`, so your squad's API contract is ready for Week 8 frontend integration.

## Expected Result

- **Track A:** every request prints one log line in the format `[ISO_TIMESTAMP] METHOD URL -> STATUS (ms)`, and the `PATCH` and `DELETE` changes are saved through `fs/promises`.
- **Track B:** your squad repository has the `server/` structure above.

## Done Checklist

- [ ] `requestLogger` is exported, calls `next()`, and is mounted above the routes
- [ ] `PATCH /api/activities/:id/seats` and `DELETE /api/activities/:id` work and are persisted
- [ ] The squad capstone `server/` structure is scaffolded
- [ ] Work committed on `feature/yourname-activity-api`

## Common Errors

| Symptom | Where to look |
| --- | --- |
| Port 8000 collides with another running server | Stop every running server with `Ctrl + C` before starting the next demo or block |

## Getting Help

Mentoring is 100% hands-off: mentors guide you, but they never type on your machine. When you are blocked, follow the 4-Step Unblocking Rule in the main [README](../README.md#getting-help).
