// All database operations related to the User model

import { prisma } from "../utils/prismaClient.js";
import bcrypt from "bcrypt";

// Create a new user (registration)
export async function createUser(data) {
    const hashedPassword = await bcrypt.hash(data.password, 10);
    
    const user = await prisma.user.create({
        data: {
            name: data.name,
            email: data.email,
            phone: data.phone,
            password: hashedPassword,
            role: data.role,
        },
    });
    
    return user;
}

// Get user by email (for login)
export async function getUserByEmail(email) {
    return prisma.user.findUnique({
        where: { email },
    });
}

// Get user by ID
export async function getUserById(id) {
    return prisma.user.findUnique({
        where: { id },
    });
}

// Get all users (Admin only)
export async function getAllUsers() {
    return prisma.user.findMany();
}