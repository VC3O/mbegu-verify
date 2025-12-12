// Handles API endpoints for inspections

import { createInspection, getInspectionsForBatch, updateBatchStatus, getPendingInspections, getBatchWithDetails, getInspectionsByAgent } from "../services/inspection.service.js";

// Agent submits inspection
export async function submitInspection(req, res, next) {
    try {
        const agentId = req.user.id;
        const { batchId, notes, photoUrl, status } = req.body;

        // Validate status
        if (!["APPROVED", "REJECTED"].includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid inspection status. Must be APPROVED or REJECTED"
            });
        }

        // Create inspection record
        await createInspection({
            batchId,
            agentId,
            notes,
            photoUrl,
            status
        });

        // Update batch verificationStatus
        await updateBatchStatus(batchId, status.toLowerCase());

        // Fetch updated batch (with supplier + inspections)
        const updatedBatch = await getBatchWithDetails(batchId);

        return res.json({
            success: true,
            message: "Inspection submitted successfully",
            batch: updatedBatch
        });

    } catch (err) {
        next(err);
    }
}

// Fetch all pending batches for inspection
export async function listPendingBatches(req, res, next) {
    try {
        const data = await getPendingInspections();

        res.json({
            status: "success",
            data
        });
    }
    catch (err) {
        next(err);
    }
}

// Fetch inspection history for a batch
export async function getBatchInspections(req, res, next) {
    try {
        const { batchId } = req.params;

        const inspections = await getInspectionsForBatch(batchId);

        res.json({
            status: "success",
            data: inspections,
        });
    }
    catch (err) {
        next(err);
    }
}

// Fetch inspection history for an agent
export async function listMyInspections(req, res, next) {
    try {
        const agentId = req.user.id;

        const data = await getInspectionsByAgent(agentId);

        res.json({
            status: "success",
            data
        });

    }
    catch (err) {
        next(err);
    }
}
