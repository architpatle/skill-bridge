import express from 'express';
import registerUser from "../controllers/auth.controller.js";

const authRouter = express.Router();

// User registration
authRouter.post("/register", registerUser);

export default authRouter;