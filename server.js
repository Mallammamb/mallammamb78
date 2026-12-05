
import express from "express";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Allow the server to receive JSON data
app.use(express.json());

// Connect the frontend files
app.use(express.static("public"));

// Test route
app.get("/api/health", (req, res) => {
    res.json({
        status: "success",
        message: "AI Learning Companion backend is running!"
    });
});

// Start the server
app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});
