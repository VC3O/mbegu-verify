import express from "express";
import { registerBatch, getMyBatches, getBatchDetails, getBatchByIdController } from "../controllers/batch.controller.js";
import { authMiddleware } from "../middleware/auth.js";

import { allowRoles } from "../middleware/roles.js";

const router = express.Router();

// Create batch (supplier only)
router.post("/create", authMiddleware, allowRoles("SUPPLIER"), registerBatch);

// Get all batches for logged-in supplier
router.get("/mine", authMiddleware, allowRoles("SUPPLIER"), getMyBatches)

// GET single batch by ID
router.get("/:id", authMiddleware, allowRoles("SUPPLIER", "AGENT"), getBatchByIdController);

export default router;