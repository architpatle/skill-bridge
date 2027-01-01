import express from 'express';
import { registerUser, loginUser } from "../controllers/auth.controller.js";

const authRouter = express.Router();

// User registration
authRouter.post("/register", registerUser);

// User Login
authRouter.post("/login", loginUser)

export default authRouter;