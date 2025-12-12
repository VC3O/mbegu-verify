import express from "express";
import { fetchAuditLog } from "../controllers/audit.controller.js";
import { authMiddleware } from "../middleware/auth.js";
import { allowRoles } from "../middleware/roles.js";

const router = express.Router();

router.get("/", authMiddleware, allowRoles("ADMIN"), fetchAuditLog);

export default router;
