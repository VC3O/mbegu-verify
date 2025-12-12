// Handles Batch CRUD operations

import { prisma } from "../utils/prismaClient.js";

export async function createBatch(data) {
    const batch = await prisma.batch.create({
        data: {
            supplierId: data.supplierId,
            variety: data.variety,
            quantity: data.quantity,
            batchCode: data.batchCode,
            qrCode: data.qrCode,
            verificationStatus: "pending",
        },
    });

    return batch;
}

export async function getSupplierBatches(supplierId) {
    return prisma.batch.findMany({
        where: { supplierId },
        include: {
            supplier: true,         // to show supplier info
            inspections: {          
                include: {
                    agent: {            // shows inspection agent name
                        select: { name: true, email: true }
                    }
                }
            }
        },
        orderBy: { createdAt: "desc" }
    });
}

export async function getBatchByCode(batchCode) {
    return prisma.batch.findUnique({
        where: { batchCode },
    });
}

export async function getBatchById(id) {
    return prisma.batch.findUnique({
        where: { id },
        include: {
            supplier: true,
            inspections: {
                include: {
                    agent: {
                        select: { name: true, email: true }
                    }
                }
            }
        }
    });
}