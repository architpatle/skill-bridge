import express from 'express';

const app = express();

//Middlewares
app.use(express.json());

//Test Route
app.get('/', (req, res) => {
    res.status(200).json({
        success: true,
        Message: "Skillbridge API running"
    });
});

export default app;