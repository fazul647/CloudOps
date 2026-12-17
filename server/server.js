
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const incidentRoutes = require("./routes/incidentRoutes");
require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use("/api/incidents", incidentRoutes);
// Test route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to CloudOps API",
  });
});

// Server port
const PORT = process.env.PORT || 5000;

// Start server
const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`CloudOps server running on port ${PORT}`);
  });
};

startServer();
