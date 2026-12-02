
import 'dotenv/config';
import express from "express";
import cors from "cors";
import connectDB from './Configs/mongodb.js';
import userRouter from './Routes/userRoutes.js';

const PORT = process.env.PORT || 4000;

const app = express();

app.use(express.json());
app.use(cors());

// Database connection
await connectDB();

// Test route
app.get("/", (req, res) => {
    res.send("API Working");
});

// User routes
app.use('/api/user', userRouter);

// Local development only
if (!process.env.VERCEL) {
    app.listen(PORT, () => {
        console.log("Server is running on port " + PORT);
    });
}

// Export Express app for Vercel
export default app;


