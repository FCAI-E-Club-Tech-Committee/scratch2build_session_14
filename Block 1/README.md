# Block 1 – Persistent Modular Activity API

> **Duration:** 40 minutes (00:25 – 01:05) · **Goal:** complete `activityController.js` using non-blocking `node:fs/promises` persistence backed by `data/activities.json`, served by `server.js` on PORT 8000.

---

## Table of Contents

- [What You Will Learn](#what-you-will-learn)
- [Files](#files)
- [Before You Start](#before-you-start)
- [Steps](#steps)
- [Expected Result](#expected-result)
- [Done Checklist](#done-checklist)
- [Common Errors](#common-errors)
- [Extra Challenge](#extra-challenge)
- [Getting Help](#getting-help)

---

## What You Will Learn

- Reading and writing a JSON file with non-blocking `node:fs/promises`
- Validating input and returning the right HTTP status codes (`200`, `201`, `400`, `404`)
- Keeping routes thin and putting the logic in a controller
- Proving that data survives a server restart

## Files

| File | Purpose | Do you edit it? |
| --- | --- | --- |
| `data/activities.json` | Seed JSON file store for FCAI Activities | No |
| `controllers/activityController.starter.js` | Starter template with structured TODOs | No |
| `controllers/activityController.js` | Your working controller (`fs/promises` + validation) | **Yes** |
| `routes/activityRoutes.js` | Express Router, pre-wired to `activityController.js` | No |
| `server.js` | Express entry point on PORT 8000, pre-wired | No |

## Before You Start

- Fork and clone the repository, then create your branch (see the main [README](../README.md#how-to-submit-your-work)).
- Run `npm install` and use Node.js v18 or newer.
- Stop every running server with `Ctrl + C`, so port 8000 never collides.

## Steps

### 1. Copy the starter

```bash
cp "Block 1/controllers/activityController.starter.js" "Block 1/controllers/activityController.js"
```

The starter already contains two helpers: `loadActivities()` reads and parses `activities.json` asynchronously, and `saveActivities(activities)` serializes and writes the updated array back.

### 2. TODO 1: `getAllActivities(req, res)`

- Load the activities with `await loadActivities()` inside `try/catch`.
- Optional bonus: filter by `req.query.category` if it is provided.
- Return HTTP `200` with `{ count: list.length, data: list }`.

### 3. TODO 2: `getActivityById(req, res)`

- Parse `Number(req.params.id)` and find the matching record in the loaded list.
- If it is not found, return HTTP `404` with `{ error: "Activity not found" }`.
- Otherwise return HTTP `200` with `{ data: activity }`.

### 4. TODO 3: `createActivity(req, res)`

- Validate `title` (non-empty string), `category` (non-empty string) and `seats` (number greater than 0).
- If it is invalid, return HTTP `400` with `{ error: "Validation failed..." }`.
- Load the current list, append the new record with an auto-incremented `id`, `await saveActivities()`, and return HTTP `201` with `{ message: "Activity created", data: newActivity }`.

### 5. Run the server

```bash
npm run block1
```

### 6. Verify with Thunder Client or curl on PORT 8000

Run every request in the table under [Expected Result](#expected-result).

## Expected Result

| Method and endpoint | Request / persistence action | Expected HTTP status and result |
| --- | --- | --- |
| `GET /api/activities` | Reads the seed records from `activities.json` | `200 OK` · `{ "count": 2, "data": [ ... ] }` |
| `GET /api/activities/999` | Non-existent numeric ID lookup | `404 Not Found` · `{ "error": "Activity not found" }` |
| `POST /api/activities` | `{ "title": "Git Drill" }` (invalid payload) | `400 Bad Request` · `{ "error": "Validation failed..." }` |
| `POST /api/activities` + restart | `{ "title": "Git Drill", "category": "Tools", "seats": 30 }` | `201 Created` · the record survives `Ctrl + C` and a server reboot |

## Done Checklist

- [ ] `GET /api/activities` returns `200` with `count` and `data`
- [ ] `GET /api/activities/999` returns `404` with `Activity not found`
- [ ] The invalid `POST` returns `400`
- [ ] The valid `POST` returns `201`, and the record is still there after a restart
- [ ] Work committed on `feature/yourname-activity-api`

## Common Errors

| Symptom | Where to look |
| --- | --- |
| Port 8000 collides with another running server | Stop every running server with `Ctrl + C` before starting the next demo or block |

## Extra Challenge

In `getAllActivities`, filter the list by `req.query.category` when it is provided.

## Getting Help

Mentoring is 100% hands-off: mentors guide you, but they never type on your machine. When you are blocked, follow the 4-Step Unblocking Rule in the main [README](../README.md#getting-help).
