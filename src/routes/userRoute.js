import express from "express";
import { registerUser,loginUser } from "../controllers/user.controller.js";

const router = express.Router();

/**
 * @openapi
 * /users/register:
 *   post:
 *     tags:
 *       - Authentication
 *     summary: Register a new user account
 *     description: Creates a new user with email, role, and a strong password.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/RegistrationPayload'
 *           example:
 *             email: "demo@example.com"
 *             role: "0"  # Example roles: 0 - Admin, 1 - Teacher, 2 - Student
 *             password: "Demo@12345"
 *     responses:
 *       '201':
 *         description: User successfully created.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Registration successful.
 *                 user:
 *                   $ref: '#/components/schemas/UserResponse'
 *       '400':
 *         description: Invalid input, missing fields, or email already in use.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: Email address is already in use.
 */
/**
 * @openapi
 * /users/login:
 *   post:
 *     tags:
 *       - Authentication
 *     summary: Log in an existing user
 *     description: Authenticates a user using their email and password and returns a JWT token.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '/components/schemas/LoginPayload'
 *           example:
 *             email: "demo@example.com"
 *             password: "Demo@12345"
 *     responses:
 *       '200':
 *         description: User successfully logged in.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '/components/schemas/LoginResponse'
 *       '400':
 *         description: Invalid credentials or missing fields.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: Invalid email or password.
 *       '401':
 *         description: Unauthorized access.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Unauthorized.
 */

router.post("/register", registerUser);

router.post("/login", loginUser);
// router.get("/", getAllUsers);

export default router;
