const express = require("express");

const app = express();

const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
    res.send("Hello! Welcome to my DevOps CI/CD Internship Project.");
});

app.get("/health", (req, res) => {
    res.json({
        status: "Healthy",
        message: "Node.js application is running successfully"
    });
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});