// Logs every incoming request: methos, route and time. This helps with debugging and monitoring.

export function requestLogger(req, res, next) {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next(); // Move to the next middleware or route
}