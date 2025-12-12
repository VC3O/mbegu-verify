// Backend Entry Point
import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";

// Custom Middleware
import { requestLogger } from "./middleware/logger.js";
import { notFound } from "./middleware/notFound.js";
import { errorHandler } from "./middleware/errorHandler.js";


// Routes
import userRoutes from "./routes/user.routes.js";
import batchRoutes from "./routes/batch.routes.js";
import verificationRoutes from "./routes/verification.routes.js";
import inspectionRoutes from "./routes/inspection.routes.js";
import auditRoutes from "./routes/audit.routes.js";


// Create an Express application
const app = express();

// ------------ GLOBAL MIDDLEWARE ---------------- //

// Allows frontend to communicate with backend
app.use(cors());

// Allows backend to read JSON data in requests
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

// Log every request
app.use(requestLogger);

// ------------------- ROUTES -----------------------


// ----------------- HEALTH CHECK -------------------
app.get("/api/health", (req, res) => {
    res.json({
        status: "OK",
        message: "Mbegu Verify backend is running correctly 🚀",
        timestamp: new Date().toISOString(),
    });
});

// User routes (auth)
app.use("/api/users", userRoutes);

// Batch routes
app.use("/api/batches", batchRoutes);

// Verification routes
app.use("/api/verify", verificationRoutes);

// Inspection routes
app.use("/api/inspections", inspectionRoutes);

// Admin routes
app.use("/api/admin/audit", auditRoutes);

// 404 - Not Found (If no routes match)
app.use(notFound);

// Global error handler
app.use(errorHandler);


// ----------- START THE SERVER ------------- //

// Read the PORT from the environment variables. If not provided, use PORT 5000 as default.
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});