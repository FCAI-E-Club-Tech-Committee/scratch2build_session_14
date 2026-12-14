# Code Examples – Node.js Runtime, fs/promises & Modular Express

Watch-only pre-session bridge demos (00:10 – 00:25). Session 13 covered the backend concepts quickly, so these three demos explain how Node.js works under the hood before Express abstracts it away.

---

## Table of Contents

- [Files](#files)
- [How to Run](#how-to-run)
- [Examples](#examples)

---

## Files

| # | File | Concept | Used in |
| --- | --- | --- | --- |
| 1 | `01-node-raw-runtime.js` | Process info and a raw `node:http` server on PORT 8000 | Pre-session bridge |
| 2 | `02-fs-promises-storage.js` | Non-blocking `readFile` / `writeFile` with `node:fs/promises` | Pre-session bridge |
| 3 | `03-express-modular-server.js` | Express app mounting `express.json()` and a modular router | Pre-session bridge |
| – | `data/workshops.json` | Persistent JSON file store mutated by Demo 2 and Demo 3 | Demos 2 and 3 |
| – | `controllers/workshopController.js` | Business logic and `fs/promises` file persistence | Demo 3 |
| – | `routes/workshopRoutes.js` | Thin Express Router mapping URLs to the controller | Demo 3 |

## How to Run

1. Run `npm install` once from the repository root.
2. Start one demo with its npm script:

   | Demo | Command |
   | --- | --- |
   | Demo 1 | `npm run demo1:raw` |
   | Demo 2 | `npm run demo2:fs` |
   | Demo 3 | `npm run demo3:express` |

3. Stop every running server with `Ctrl + C` before starting the next demo or block, so port 8000 never collides.

---

## Examples

### 1. Raw Node.js Runtime & Native HTTP Server

**What it shows:** Unlike browser JavaScript, which has `window` and `document`, Node.js executes on the server through the V8 engine and the libuv event loop. It provides OS-level modules such as `node:process` and `node:http`. Without Express, you must manually inspect `req.method` and `req.url`, and set raw response headers.

**Expected result:** The runtime information (Node version, PID and working directory) is logged. The server listens on `http://localhost:8000/api/runtime`. `GET /api/runtime` answers `200` with JSON, and every other route answers `404` with a JSON error.

### 2. Non-Blocking File Persistence with `node:fs/promises`

**What it shows:** In-memory arrays are wiped every time the server restarts. Synchronous file calls such as `fs.readFileSync` freeze the single-threaded event loop for all concurrent users. `node:fs/promises` (`readFile` and `writeFile` with `async/await`) delegates disk I/O to libuv worker threads while keeping the server responsive.

**Expected result:** The demo logs three steps: dispatching the async `readFile()`, loading the persisted workshops from disk, and persisting the updated array to `Code Examples/data/workshops.json`.

### 3. Modular Controllers + Express Router

**What it shows:** Separation of concerns. Routes only map HTTP verbs and URL paths to handler functions. Controllers own input validation, business rules, `fs/promises` persistence and HTTP status codes (`200`, `201`, `400`, `500`).

**Expected result:** The Express app listens on `http://localhost:8000`, with `express.json()` parsing request bodies and the router mounted at `/api/workshops`. `GET /api/workshops` lists the workshops, and `POST /api/workshops` creates one.
