import { PrismaClient } from "@prisma/client";

// Create ONE instance to avoid connection overload
export const prisma = new PrismaClient();
