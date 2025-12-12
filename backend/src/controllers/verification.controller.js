// Handles incoming API requests for verifications

import { findBatchByQRCode, findBatchByBatchCode, logVerification } from "../services/verification.service.js";

// QR Code Verification
export async function verifyByQRCode(req, res, next) {
    try {
        const { qrCode } = req.body;   // frontend sends qrData
        const userId = req.user.id;

        const batch = await findBatchByQRCode(qrCode);

        if (!batch) {
            return res.status(404).json({
                success: false,
                message: "Invalid or unrecognized QR code",
            });
        }

        // Log verification
        await logVerification({
            userId,
            batchId: batch.id,
            method: "QR",
        });

        // Respond with formatted structure
        res.json({
            success: true,
            batch: {
                id: batch.id,
                variety: batch.variety,
                batchCode: batch.batchCode,
                supplierName: batch.supplier.name,
                verificationStatus: batch.verificationStatus,
            },
        });

    } catch (err) {
        next(err);
    }
}

/*export async function verifyByQRCode(req, res, next) {
    try {
        const { qrCode } = req.body;
        const userId = req.user.id;

        const batch = await findBatchByQRCode(qrCode);
        if (!batch) {
            return res.status(404).json({
                status: "fail",
                message: "Batch not found",
            });
        }

        // Log verification
        await logVerification({
            userId,
            batchId: batch.id,
            method: "QR",
        });

        res.json({
            status: "success",
            data: batch,
        });
    }
    catch (err) {
        next(err);
    }
}*/

// Manual Verification
export async function verifyByCode(req, res, next) {
    try {
        const { batchCode } = req.body;
        const userId = req.user.id;

        const batch = await findBatchByBatchCode(batchCode);

        if (!batch) {
            return res.status(404).json({
                success: false,
                message: "Batch not found",
            });
        }

        await logVerification({
            userId,
            batchId: batch.id,
            method: "MANUAL",
        });

        res.json({
            success: true,
            batch: {
                id: batch.id,
                variety: batch.variety,
                batchCode: batch.batchCode,
                supplierName: batch.supplier.name,
                verificationStatus: batch.verificationStatus,
            }
        });

    } catch (err) {
        next(err);
    }
}

/*export async function verifyByCode(req, res, next) {
    try {
        const { batchCode } = req.body;
        const userId = req.user.id;

        const batch = await findBatchByBatchCode(batchCode);
        if (!batch) {
            return res.status(404).json({
                status: "fail",
                message: "Batch not found",
            });
        }

        // Log verification
        await logVerification({
            userId,
            batchId: batch.id,
            method: "MANUAL",
        });

        res.json({
            status: "success",
            data: batch,
        });
    }
    catch (err) {
        next(err);
    }
}*/