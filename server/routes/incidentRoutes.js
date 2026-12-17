const express = require("express");

const router = express.Router();

const {
  createIncident,
  getIncidents,
  getIncidentById,
  updateIncident,
  getIncidentStats,
  getIncidentHistory,
} = require("../controllers/incidentController");

// Dashboard statistics
router.get("/stats", getIncidentStats);

// Create incident
router.post("/", createIncident);

// Get all incidents
router.get("/", getIncidents);
router.get("/:id/history", getIncidentHistory);
// Get incident by ID
router.get("/:id", getIncidentById);

// Update incident
router.patch("/:id", updateIncident);


module.exports = router;
