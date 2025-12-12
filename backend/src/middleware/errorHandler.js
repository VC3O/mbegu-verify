// Catches all errors in the app and sends a clean response. It also prevents the server from crashing when an error happens.

export function errorHandler(err, req, res, next) {
    console.error("❌ Error:", err);

    res.status(err.statusCode || 500).json({
        status: "error",
        message: err.message || "Internal Server Error",
    });
}