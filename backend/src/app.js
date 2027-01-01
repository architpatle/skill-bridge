import express from 'express';
import authRouter from './routes/auth.route.js';

const app = express();

//Middlewares
app.use(express.json());

//Test Route
app.get('/', (req, res) => {
    res.status(200).json({
        success: true,
        message: "Skillbridge API running"
    });
});

// Routes
app.use("/api/auth", authRouter);

export default app;