import app from './src/app.js';
import connectDB from './src/db/db.js'
import dotenv from 'dotenv';

dotenv.config();

// ensuring to connect to DB before starting the server
const startServer = async () => {
    try {
        await connectDB();

        app.listen(process.env.PORT, () => {
            console.log(`Server is running on http://localhost:${process.env.PORT}`);
        })
    } catch (error) {
        console.error('Server Startup Failed: ', error.message);
        process.exit(1);
    }
}

startServer();
