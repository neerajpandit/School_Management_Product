import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import jwt from "jsonwebtoken";
import { userAuth } from "../models/userAuth.Model.js";
import { Student } from "../models/student.Model.js";


export const verifyStudentJWT = async (req, res, next) => {
    try {
        const token =
            req.cookies?.accessToken ||
            req.cookies?.token || // in case you store as token
            req.header("Authorization")?.replace("Bearer ", "");

        if (!token) {
            return res.status(401).json({
                success: false,
                statusCode: 401,
                message: "Unauthorized request. Token missing",
            });
        }

        let decodedToken;
        try {
            decodedToken = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
        } catch (err) {
            return res.status(401).json({
                success: false,
                statusCode: 401,
                message: "Invalid or expired access token",
            });
        }

        const user = await userAuth
            .findById(decodedToken?.userId)
            .select("-password -refreshToken");

        if (!user) {
            return res.status(401).json({
                success: false,
                statusCode: 401,
                message: "User not found or invalid access token",
            });
        }
        const decodedRole = String(decodedToken.role);
        const userRole = String(user.role);

        if (decodedRole !== "3" || userRole !== "3") {
            return res.status(403).json({
                success: false,
                statusCode: 403,
                message: "You are not authorized to perform this action",
            });
        }

        req.user = user;
        next();
    } catch (error) {
        return res.status(500).json({
            success: false,
            statusCode: 500,
            message:
                error?.message || "Something went wrong while verifying token",
        });
    }
};


export const verifyJWT = asyncHandler(async (req, res, next) => {
    try {
        const token = req.cookies?.token || req.cookies?.accessToken ||
            req.header("Authorization")?.replace("Bearer ", "");

        if (!token) {
            return res
                .status(401)
                .json({
                    success: false,
                    statusCode: 401,
                    message: "Unauthorized request",
                });
        }

        const decodedToken = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
        
        const user = await userAuth
            .findById(decodedToken?._id || decodedToken?.userId)
            .select("-password -refreshToken");

        if (!user) {
            return res
                .status(401)
                .json({
                    success: false,
                    statusCode: 401,
                    message: "Invalid access token",
                });
        }

        req.user = user;
        next();
    } catch (error) {
        return res.status(401).json({
            success: false,
            statusCode: 401,
            message: error?.message || "Invalid access token",
        });
    }
});


export const isInstitute = asyncHandler(async (req, res, next) => {
    try {
        const user = req.user; // Get user information attached to the request

        // Check if the user is an admin
        if (user.role !== "2") {
            throw new ApiError(
                403,
                "You are not authorized to perform this action"
            );
        }

        next(); // User is admin, proceed to the next middleware or route handler
    } catch (error) {
        next(error); // Pass any errors to the error handler middleware
    }
});

export const isAdmin = asyncHandler(async (req, res, next) => {
    try {
        const user = req.user; // Get user information attached to the request

        // Check if the user is an admin
        if (user.role !== "1" && user.role !== "0") {
            throw new ApiError(
                403,
                "You are not authorized to perform this action"
            );
        }

        next(); // User is admin, proceed to the next middleware or route handler
    } catch (error) {
        next(error); // Pass any errors to the error handler middleware
    }
});

export const isSuperAdmin = asyncHandler(async (req, res, next) => {
    try {
        const user = req.user; // Get user information attached to the request

        // Check if the user is an admin
        if (user.role !== "0") {
            throw new ApiError(
                403,
                "You are not authorized to perform this action its only for superadmin"
            );
        }

        next(); // User is admin, proceed to the next middleware or route handler
    } catch (error) {
        next(error); // Pass any errors to the error handler middleware
    }
});
