import express from "express";
import dotenv from "dotenv";
import helmet from "helmet";

dotenv.config();

const app = express();

// middlewares

app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//routes

app.get("/health", (req, res) => {
    res.status(200).json({
        status: "ok",
        timestamp: new Date().toString(),
    });
});

app.get("/", (req, res) => {
    res.json({
        message: "Welcome to Multi-Tenant Organization API",
        version: "1.0.0",
    });
});

export default app;
