// import { User } from "../models/user.model.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { registerUserSchema } from "../validation/userValidation.js";
import {User} from "../models/user.model.js";


export const registerUser = asyncHandler(async (req, res) => {
    try {
        //Here Joi validation function is used
        const { error } = registerUserSchema.validate(req.body, {
          abortEarly: false,
        });
        if (error) {
          return res.status(400).json({
            success: false,
            statusCode: 400,
            message: "Validation failed",
            errors: error.details.map((err) => err.message),
          });
        }

        // Get user details from request body
        const { email, password, role } = req.body;
        // Check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({
                success: false,
                statusCode: 400,
                message: "User with this email already exists",
            });
        }
        // Create new user
        const newUser = new User({
            email,
            plainPassword:password,
            password,
            role
        });
        await newUser.save();
        res.status(201).json({
            success: true,
            statusCode: 201,
            message: "User registered successfully",
            data: newUser,
        });
    } catch (error) {
        console.error("Error in registerUser:", error);
        res.status(500).json({
            success: false,
            statusCode: 500,
            message: "Internal server error",
            error: error.message,
        });
    }
});

export const loginUser = asyncHandler(async (req, res) => {
    // Login logic to be implemented
    res.status(200).json({
        success: true,
        message: "Login endpoint hit",
    });
});