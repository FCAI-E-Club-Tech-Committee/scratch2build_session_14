/**
 * Block 2 — Track A: Custom Request Logger Middleware
 *
 * TODO: Export requestLogger(req, res, next)
 *  1. Record `const start = Date.now();`
 *  2. Attach a `res.on("finish", ...)` listener that logs:
 *     `[${new Date().toISOString()}] ${req.method} ${req.originalUrl} -> ${res.statusCode} (${ms}ms)`
 *  3. Call `next()` so the request continues to your routes.
 */
export function requestLogger(req, res, next) {
  // Your implementation here...
  const starttime=Date.now();
  res.on("finish",()=>{
    const ms=Date.now()-starttime;
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl} -> ${res.statusCode} (${ms}ms)`);});
  next();
}
