// Handles verification logic for batches

import { prisma } from "../utils/prismaClient.js";

// Log a verification attempt (useful for auditing & analytics)
export async function logVerification(data) {
    return prisma.verification.create({
        data: {
            userId: data.userId,
            batchId: data.batchId,
            method: data.method,
        },
    });
}

// Find batch by QR code (used during scanning)
export async function findBatchByQRCode(qrValue) {
    return prisma.batch.findFirst({
        where: { qrCode: qrValue },
        include: { supplier: true }, // Fetch supplier relation
    });
}

// Find batch by batchCode (manual verification)
export async function findBatchByBatchCode(code) {
    return prisma.batch.findUnique({
        where: { batchCode: code },
        include: { supplier: true },
    });
}