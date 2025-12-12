// Handles inspection CRUD operations

import { prisma } from "../utils/prismaClient.js";

// Create a new inspection entry
export async function createInspection(data) {
	return prisma.inspection.create({
		data: {
			batchId: data.batchId,
			agentId: data.agentId,
			notes: data.notes,
			photoUrl: data.photoUrl,
			status: data.status,
		},
	});
}

// Fetch all inspections for a batch
export async function getInspectionsForBatch(batchId) {
	return prisma.inspection.findMany({
		where: { batchId },
		orderBy: { createdAt: "desc" },
	});
}

// Update batch verification status
export async function updateBatchStatus(batchId, status) {
	return prisma.batch.update({
		where: { id: batchId },
		data: { verificationStatus: status },
	});
}

// Fetch all batches requiring inspection (pending)
export async function getPendingInspections() {
	return prisma.batch.findMany({
		where: { verificationStatus: "pending" },
		include: {
			supplier: {
				select: { name: true, email: true }
			},
			inspections: true
		},
		orderBy: { createdAt: "desc" }
	});
}

// Fetch batch with supplier + inspections (for Agent detail refresh)
export async function getBatchWithDetails(batchId) {
	return prisma.batch.findUnique({
		where: { id: batchId },
		include: {
			supplier: { select: { name: true, email: true } },
			inspections: {
				include: {
					agent: { select: { name: true, email: true } }
				}
			}
		}
	});
}

// Fetch inspections submitted by a specific agent
export async function getInspectionsByAgent(agentId) {
	return prisma.inspection.findMany({
		where: { agentId },
		include: {
			batch: {
				include: {
					supplier: { select: { name: true } }
				}
			}
		},
		orderBy: { createdAt: "desc" }
	});
}
