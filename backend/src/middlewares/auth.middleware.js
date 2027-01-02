import jwt from "jsonwebtoken";

const authMiddleware = async (req, res, next) => {
    try {
        // 1. Extracting token from cookies
        const { token } = req.cookies;

        // 2. Checking whether the token exists
        if (!token) {
            return res.status(401).json({
                message: "Authentication is required."
            });
        }

        // 3. Verifying the token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // 4. Extracting userId from decoded token
        const userId = decoded.id;

        // 5. Attaching userId to req.user
        req.user = userId;

        // 6. Calling the next()
        next();
            
    } catch (error) {
        console.error("Authentication error:", error);

        res.status(401).json({
            message: "Invalid or expired authentication token."
        });
    }
}

export { authMiddleware }