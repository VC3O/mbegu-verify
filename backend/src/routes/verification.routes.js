import express from "express";
import { verifyByQRCode, verifyByCode } from "../controllers/verification.controller.js";
import { authMiddleware } from "../middleware/auth.js";

import { allowRoles } from "../middleware/roles.js";

const router = express.Router();

// Verify using QR code
router.post("/qr", authMiddleware, allowRoles("FARMER"), verifyByQRCode);

// Verify by manual batch code
router.post("/manual", authMiddleware, allowRoles("FARMER"), verifyByCode);

export default router;