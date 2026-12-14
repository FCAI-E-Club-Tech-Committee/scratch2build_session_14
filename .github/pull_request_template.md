## Node.js & Express Lab - Session 14 Offline Workshop

### What did you work on?

Briefly describe the changes you made.

### Checklist

* [ ] Created my own branch using the required naming format (`feature/yourname-activity-api`).
* [ ] Completed Block 1: `activityController.js` with `fs/promises` persistence and validation.
* [ ] Completed Block 2: Track A (`loggerMiddleware.js` and `challenge-server.js`) and Track B (squad capstone backend core).
* [ ] Created records persist in `Block 1/data/activities.json` after a server restart on PORT 8000.
* [ ] Scanned the Lab QR Attendance & CSAT Form before the 2-hour cutoff.

### Tests

Tick each request you tested on PORT 8000 and write the result you got.

| Done | Request | Expected | My result |
| --- | --- | --- | --- |
| [ ] | `GET /api/activities` | `200 OK` with `{ "count": 2, "data": [ ... ] }` | |
| [ ] | `GET /api/activities/999` | `404 Not Found` with `{ "error": "Activity not found" }` | |
| [ ] | `POST /api/activities` with `{ "title": "Git Drill" }` | `400 Bad Request` with `{ "error": "Validation failed..." }` | |
| [ ] | `POST /api/activities` with a valid body, then restart the server | `201 Created`, and the record survives `Ctrl + C` and a reboot | |

### Screenshots

Add screenshots of your Thunder Client / curl results and your terminal output.

### Bug Report

Fill this in only if you got stuck. Follow the 4-Step Unblocking Rule:

1. Read the **Terminal / HTTP error**.
2. Inspect the request and response in **Thunder Client**.
3. Check the **Express docs**.
4. Post a structured **Expected vs. Actual** log in Discord.

**Error message:**

**Expected:**

**Actual:**

### Questions or Problems

Mention any problems you faced or anything you need help with.
