import userModel from "../models/user.model.js";
import jwt from "jsonwebtoken"
import bcrypt from "bcryptjs"
import { json } from "express";

// To register new user
const registerUser = async (req, res) => {
    try {
        // Accessing the fields from req.body
        const { fullName, email, password } = req.body;

        // 1. Validating user
        if (!fullName?.trim() || !email?.trim() || !password) {
            return res.status(400).json({
                message: "All fields are required."
            });
        }

        if (password.length < 8) {
            return res.status(400).json({
                message: "Password must be at least 8 characters long."
            });
        }

        // Normalizing the email
        const normalizedEmail = email.trim().toLowerCase();

        // 2. Checking if user already exists
        const userAlreadyExists = await userModel.findOne({ email: normalizedEmail });

        if (userAlreadyExists) {
            return res.status(409).json({
                message: "User already exists."
            });
        }

        // 3. Hashing the password
        const hashedPassword = await bcrypt.hash(password, 10);

        // 4. Creating new user
        const user = await userModel.create({
            fullName: fullName.trim(),
            email: normalizedEmail,
            password: hashedPassword
        });

        // 5. Generating JWT
        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        // 6. Sending token via cookie
        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: 24 * 60 * 60 * 1000
        });

        // 7. Sending final response
        res.status(201).json({
            message: "User registered successfully",
            user: {
                id: user._id,
                fullName: user.fullName,
                email: user.email

            }
        });

    } catch (error) {
        console.error("Registration error:", error);

        res.status(500).json({
            message: "Internal server error."
        });
    }
};

// To login existing user
const loginUser = async (req, res) => {
    try {
        // Accessing the fields from req.body
        const { email, password } = req.body;

        // 1. Validating user (email & password)
        if (!email?.trim() || !password) {
            return res.status(400).json({
                message: "All fields are required."
            });
        }

        if (password.length < 8) {
            return res.status(400).json({
                message: "Password must be at least 8 characters long."
            });
        }

        // Normalizing the email
        const normalizedEmail = email.trim().toLowerCase();

        // 2.  Finding the user in Database
        const user = await userModel.findOne({ email: normalizedEmail });

        if (!user) {
            return res.status(404).json({
                message: "Invalid email or password."
            });
        }

        // 3. Comparing passwords
        const isPasswordValid = await bcrypt.compare(password, user.password);

        if (!isPasswordValid) {
            return res.status(401).json({
                message: "Invalid email or password."
            });
        }

        // 4. Generating JWT
        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        // 5. Sending token via cookie
        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: 24 * 60 * 60 * 1000
        });

        // 6. Sending final response
        res.status(200).json({
            message: "User Logged in successfully",
            user: {
                id: user._id,
                fullName: user.fullName,
                email: user.email
            }
        });


    } catch (error) {
        console.error("Login error:", error);

        res.status(500).json({
            message: "Internal server error."
        });
    }
}

// To get profile of user
const getUserProfile = async (req, res) => {
    try {
        // 1. Getting user ID from req.user
        const userId = req.user;

        // 2. Finding user in MongoDB
        const user = await userModel.findById(userId);

        // 3. Checking whether user exists
        if (!user) {
            return res.status(404).json({
                message: "User does not exist."
            });
        }

        // 4. Returning user profile
        res.status(200).json({
            message: "User retrieved successfully.",
            user: {
                id: user._id,
                fullName: user.fullName,
                email: user.email
            }
        })

    } catch (error) {
        console.error("Error getting the user:", error);

        return res.status(500).json({
            message: "Unable to get user profile."
        })
    }
}

const logoutUser = async (req, res) => {
    try {
        // 1. Clear the authentication cookie
        res.clearCookie("token", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax"
        });

        // 2. Send successful logout response
        res.status(200).json({
            message: "User logged out successfully."
        });

    } catch (error) {
        console.error("Error in logging out user:", error);

        return res.status(500).json({
            message: "Unable to logout the user."
        });
    }
}

export { registerUser, loginUser, getUserProfile, logoutUser };