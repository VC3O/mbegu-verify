import { prisma } from "../utils/prismaClient.js";

export async function getAuditLog() {
    // Fetch verifications
    const verifications = await prisma.verification.findMany({
        include: {
            user: { select: { id: true, name: true, role: true } },
            batch: { select: { id: true, variety: true, batchCode: true } }
        },
        orderBy: { timestamp: "desc" }   // FIXED
    });

    // Fetch inspections
    const inspections = await prisma.inspection.findMany({
        include: {
            agent: { select: { id: true, name: true, role: true } },
            batch: { select: { id: true, variety: true, batchCode: true } }
        },
        orderBy: { createdAt: "desc" }
    });

    // Fetch batch creations
    const batches = await prisma.batch.findMany({
        include: {
            supplier: { select: { id: true, name: true, role: true } }
        },
        orderBy: { createdAt: "desc" }
    });

    // Normalize into consistent fields
    const auditEvents = [
        ...verifications.map(v => ({
            type: "VERIFICATION",
            user: v.user,
            batch: v.batch,
            method: v.method,
            createdAt: v.timestamp     // FIXED
        })),

        ...inspections.map(i => ({
            type: "INSPECTION",
            user: i.agent,
            batch: i.batch,
            status: i.status,
            createdAt: i.createdAt
        })),

        ...batches.map(b => ({
            type: "BATCH_CREATED",
            user: b.supplier,
            batch: {
                id: b.id,
                variety: b.variety,
                batchCode: b.batchCode
            },
            createdAt: b.createdAt
        }))
    ];

    // Sort unified audit log
    return auditEvents.sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
    );
}
