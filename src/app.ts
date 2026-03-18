import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import  getCorsOptions  from "./config/corsConfig";
import getHelmetConfig from "./config/helmetConfig";

dotenv.config();

const app = express();

// Middleware
app.use(express.json());
app.use(cors(getCorsOptions));
app.use(helmet());
app.use(morgan("dev"));

// Test route (VERY IMPORTANT)
app.get("/", (req, res) => {
    res.send("API is working 🚀");
});

// Health route (for marks)
app.get("/api/v1/health", (req, res) => {
    res.json({
        status: "OK",
        uptime: process.uptime(),
        timestamp: new Date().toISOString(),
    });
});

export default app;