// Handles any request to a route that doesn't exist. Example: GET /wrong-url

export function notFound(req, res, next) {
    res.status(404).json({
        status: "fail",
        message: "Route not found",
    });
}

