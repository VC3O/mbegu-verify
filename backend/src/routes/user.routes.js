import express from "express";
import { registerUser, loginUser } from "../controllers/user.controller.js";

const router = express.Router();

// Registration route
router.post("/register", registerUser);

// Login route
router.post("/login", loginUser);

// Listing users (ADMIN ONLY)
//router.get("/all", authMiddleware, allowRoles("ADMIN"), getAllUsers);

export default router;