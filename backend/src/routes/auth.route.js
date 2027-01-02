import express from 'express';
import { registerUser, loginUser, getUserProfile, logoutUser } from "../controllers/auth.controller.js";
import { authMiddleware } from '../middlewares/auth.middleware.js';

const authRouter = express.Router();

// User registration
authRouter.post("/register", registerUser);

// User login
authRouter.post("/login", loginUser);

// Get user profile
authRouter.get("/profile", authMiddleware, getUserProfile);

// User logout
authRouter.post("/logout", logoutUser)


export default authRouter;