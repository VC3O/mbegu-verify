// Handles HTTP requests for User operations

import { createUser, getUserByEmail } from "../services/user.service.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

// User registration
export async function registerUser(req, res, next) {
    try {
        const { name, email, phone, role, password } = req.body;

        // 1. Check if email already exists
        const existing = await getUserByEmail(email);
        if (existing) {
            return res.status(400).json({ message: "Email already in use" });
        }

        // 2. Create user
        const user = await createUser({ name, email, phone, role, password });

        // 3. Generate JWT token
        const token = jwt.sign(
            {
                id: user.id,
                email: user.email,
                role: user.role,
            },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        // 4. Return token + user object
        return res.status(201).json({
            status: "success",
            token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role,
            },
        });

    }
    catch (err) {
        next(err);
    }
}

// User login
export async function loginUser(req, res, next) {
    try {
        const { email, password } = req.body;

        const user = await getUserByEmail(email);
        if (!user) {
            return res.status(400).json({ message: "Invalid credentials" });
        }

        const match = await bcrypt.compare(password, user.password);
        if (!match) {
            return res.status(400).json({ message: "Invalid credentials" });
        }

        const token = jwt.sign(
            {
                id: user.id,
                email: user.email,
                role: user.role,
            },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.json({
            status: "success",
            token,
            user: {
                id: user.id,
                name: user.name,
                role: user.role,
            },
        });
    } catch (err) {
        next(err);
    }
}