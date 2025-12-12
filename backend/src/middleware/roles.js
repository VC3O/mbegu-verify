// Middleware to restrict actions by user role

export function allowRoles(...allowedRoles) {
    return (req, res, next) => {
        const userRole = req.user.role;

        if (!allowedRoles.includes(userRole)) {
            return res.status(403).json({
                status: "fail",
                message: "You are not authorized to access this resource",
            });
        }

        next();
    };
}
