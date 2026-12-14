# Scratch2Build — Week 7 Node.js, fs/promises & Modular Express Lab

## What is this?

In the Session 14 offline "Build" workshop, you will build a persistent, modular Activity API with Node.js, non-blocking `node:fs/promises` and Express controllers, all on **PORT 8000**. The goal is to practise the raw Node.js runtime, file persistence without blocking the event loop, and separating routes from controllers.

## Lab Details

| Item | Detail |
| --- | --- |
| Milestone | Milestone 2 · Week 7 (Session 14, offline) |
| Runtime and stack | Node.js v18+ (ES Modules) · `node:fs/promises` · Express 4 |
| Server port | `PORT = 8000` (`http://localhost:8000`) |
| Governance | 100% hands-off mentoring · feature branch Pull Requests |
| Attendance | QR check-in closes strictly 2 hours after the lab |

> **Port standardization:** Session 13 covered the backend concepts quickly, so `Code Examples/` includes three runnable pre-session demos. They bridge the raw Node.js runtime, non-blocking `node:fs/promises` and modular controllers before you build on `PORT = 8000`. Stop every running server with `Ctrl + C` before starting the next demo or block, so port 8000 never collides.

## Repository Structure

```text
.
├── README.md
├── .gitignore
├── package.json
├── .github/
│   └── pull_request_template.md
├── Code Examples/
│   ├── README.md
│   ├── 01-node-raw-runtime.js
│   ├── 02-fs-promises-storage.js
│   ├── 03-express-modular-server.js
│   ├── data/
│   │   └── workshops.json
│   ├── controllers/
│   │   └── workshopController.js
│   └── routes/
│       └── workshopRoutes.js
├── Block 1/
│   ├── README.md
│   ├── server.js
│   ├── data/
│   │   └── activities.json
│   ├── controllers/
│   │   ├── activityController.starter.js
│   │   └── activityController.js
│   └── routes/
│       └── activityRoutes.js
└── Block 2/
    ├── README.md
    ├── loggerMiddleware.js
    ├── challenge-server.js
    └── capstone-server-blueprint.js
```

| Folder | What is inside | When |
| --- | --- | --- |
| [`Code Examples/`](Code%20Examples/) | Watch-only pre-session bridge demos: raw Node.js runtime, `fs/promises` storage, modular Express | 00:10 – 00:25 |
| [`Block 1/`](Block%201/) | Core hands-on lab: persistent modular Activity API | 00:25 – 01:05 |
| [`Block 2/`](Block%202/) | Extension challenge (logger middleware) and capstone squad sync | 01:05 – 01:20 |

## How to submit your work

### 1. Fork the repository

Click the **Fork** button on GitHub to create your own copy of this repository.

### 2. Clone your fork

```bash
git clone <YOUR_FORK_URL>
cd scratch2build_session_14
npm install
```

Replace `<YOUR_FORK_URL>` with the URL of your own fork.

### 3. Create your branch

```bash
git checkout main
git pull origin main
git checkout -b feature/yourname-activity-api
```

Replace `yourname` with your own name, using lowercase letters and hyphens if needed.

### 4. Copy the Block 1 starter

```bash
cp "Block 1/controllers/activityController.starter.js" "Block 1/controllers/activityController.js"
```

### 5. Complete the blocks

Follow the README inside [`Block 1/`](Block%201/), then the one inside [`Block 2/`](Block%202/).

### 6. Commit and push your changes

```bash
git add "Block 1" "Block 2"
git commit -m "<your descriptive commit message>"
git push -u origin feature/yourname-activity-api
```

### 7. Open a Pull Request

Open a Pull Request from your fork's `feature/yourname-activity-api` branch to the original repository's `main` branch.

Make sure the base repository is `FCAI-E-Club-Tech-Committee/scratch2build_session_14`. Use the Pull Request template and briefly explain what you changed.

### 8. Review feedback

If a reviewer requests changes, update your code and push to the same branch. Your existing Pull Request will include the new commits.

## End-of-Session Sign-Off Checklist (01:20 – 01:30)

- [ ] Verify that created records persist in `Block 1/data/activities.json` across a server restart on `PORT 8000`
- [ ] Push `feature/yourname-activity-api` and open your Pull Request targeting `main`
- [ ] Scan the Lab QR Attendance & CSAT Form before the strict 2-hour cutoff

## Extra challenge (if you finish early)

In Block 1, filter `GET /api/activities` by `req.query.category` when it is provided.

## Getting help

Mentoring in this lab is 100% hands-off: mentors guide you, but they never type on your machine. When you are blocked, follow the 4-Step Unblocking Rule:

1. Read the **Terminal / HTTP error**.
2. Inspect the request and response in **Thunder Client**.
3. Check the **Express docs**.
4. Post a structured **Expected vs. Actual** log in Discord.
