const express = require("express");
const cors = require("cors");
const path = require("path");
const connectDB = require("./config/db");
const incidentRoutes = require("./routes/incidentRoutes");

require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/incidents", incidentRoutes);

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "CloudOps API is running",
  });
});

// Keep unknown API requests as JSON 404s instead of returning the React app.
app.use("/api", (req, res) => {
  res.status(404).json({
    success: false,
    message: "API route not found",
  });
});

// Serve the built React app from this same Express service.
const clientDist = path.join(__dirname, "../client/dist");

app.use(express.static(clientDist));

// Let React Router handle direct visits and page refreshes.
app.use((req, res, next) => {
  if (req.method === "GET" && !req.path.startsWith("/api")) {
    return res.sendFile(path.join(clientDist, "index.html"));
  }

  next();
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(CloudOps server running on port ${PORT});
  });
};

startServer();
