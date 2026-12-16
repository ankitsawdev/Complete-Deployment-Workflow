
const express = require("express");

const app = express();

app.use(express.json());

// Home route
app.get("/", (req, res) => {
    res.status(200).json({
        message: "Welcome to DevOps Node API",
        status: "success"
    });
});

// Health check route
app.get("/health", (req, res) => {
    res.status(200).json({
        status: "UP",
        timestamp: new Date().toISOString()
    });
});


// API information route
app.get("/api/info", (req, res) => {
    res.status(200).json({
        name: "DevOps Node API",
        version: "1.0.0",
        environment: process.env.NODE_ENV || "development"
    });
});

module.exports = app;
