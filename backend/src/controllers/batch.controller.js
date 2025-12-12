// Handles API requests for Batch operations

import { createBatch, getSupplierBatches, getBatchById } from "../services/batch.service.js";
import { generateQRCode } from "../utils/qrGenerator.js";
import { prisma } from "../utils/prismaClient.js";
import { v4 as uuidv4 } from "uuid";

// Create a new batch (Supplier only)
export async function registerBatch(req, res, next) {
    try {
        const { variety, quantity } = req.body;

        // Supplier ID form JWT
        const supplierId = req.user.id;

        // Generate a unique batch code
        const batchCode = uuidv4();

        // Generate QR code based on batchCode
        const qrCode = await generateQRCode(batchCode);

        const batch = await createBatch({
            supplierId,
            variety,
            quantity,
            batchCode,
            qrCode,
        });

        res.status(201).json({
            status: "success",
            data: batch,
        });
    }
    catch (err) {
        next(err);
    }
}

// Get all batches for supplier
export async function getMyBatches(req, res, next) {
    try {
        const supplierId = req.user.id;

        const batches = await getSupplierBatches(supplierId);

        res.json({
            status: "success",
            data: batches,
        });
    }
    catch (err) {
        next(err);
    }
}


export async function getBatchDetails(req, res, next) {
    try {
        const { id } = req.params;

        const batch = await getBatchById(id);

        if (!batch) {
            return res.status(404).json({
                status: "fail",
                message: "Batch not found"
            });
        }

        res.json({
            status: "success",
            data: batch
        });

    }
    catch (err) {
        next(err);
    }
}


export async function getBatchByIdController(req, res, next) {
    try {
        const { id } = req.params;

        const batch = await getBatchById(id);

        if (!batch) {
            return res.status(404).json({
                status: "fail",
                message: "Batch not found",
            });
        }

        res.json({
            status: "success",
            data: batch,
        });
    }
    catch (err) {
        next(err);
    }
}
