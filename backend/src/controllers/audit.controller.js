import { getAuditLog } from "../services/audit.service.js";

export async function fetchAuditLog(req, res, next) {
    try {
        const log = await getAuditLog();

        res.json({
            status: "success",
            data: log
        });

    }
    catch (err) {
        next(err);
    }
}
