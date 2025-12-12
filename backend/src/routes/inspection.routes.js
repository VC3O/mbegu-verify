import express from "express";
import { submitInspection, listPendingBatches, getBatchInspections, listMyInspections } from "../controllers/inspection.controller.js";
import { authMiddleware } from "../middleware/auth.js";

import { allowRoles } from "../middleware/roles.js";

const router = express.Router();

// Inspection (AGENTS ONLY)
router.post("/submit", authMiddleware, allowRoles("AGENT"), submitInspection);

// Only agents should see pending batches
router.get("/pending", authMiddleware, allowRoles("AGENT"), listPendingBatches);

// Agent: View their own inspection history
router.get("/my", authMiddleware, allowRoles("AGENT"), listMyInspections);

// Get inspection history for a batch (agents and suppliers allowed)
router.get("/:batchId", authMiddleware, allowRoles("AGENT", "SUPPLIER"), getBatchInspections);


export default router;
