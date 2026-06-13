import { config } from 'dotenv'
import express from 'express'
import { connectDB } from './dbConfig.js'
import router from './Routes/routes.js'
const app = express()
config()


let port = process.env.PORT || 3000;


app.use(express.json())
app.use("/api/github",router)

const startServer = async () => {
    try {
        await connectDB();
    } catch (err) {
        console.error("Database connection failed at startup:", err.message);
        console.error("The server will still start, but requests may fail until the database is available.");
    }

    app.listen(port, () => {
        console.log(`Server is running @http://localhost:${port}`);
    });
};

startServer();

