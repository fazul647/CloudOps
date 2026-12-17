
const Incident = require("../models/Incident");

// @desc    Create a new incident
// @route   POST /api/incidents
const createIncident = async (req, res) => {
  try {
    const incidentData = {
      ...req.body,
      history: [
        {
          action: "Incident created. Status: Open",
        },
      ],
    };

    const incident = await Incident.create(incidentData);

    res.status(201).json({
      success: true,
      message: "Incident created successfully",
      data: incident,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get all incidents
// @route   GET /api/incidents
const getIncidents = async (req, res) => {
  try {
    const incidents = await Incident.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: incidents.length,
      data: incidents,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get one incident by ID
// @route   GET /api/incidents/:id
const getIncidentById = async (req, res) => {
  try {
    const incident = await Incident.findById(req.params.id);

    if (!incident) {
      return res.status(404).json({
        success: false,
        message: "Incident not found",
      });
    }

    res.status(200).json({
      success: true,
      data: incident,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Update an incident
// @route   PATCH /api/incidents/:id

const updateIncident = async (req, res) => {
  try {
    const incident = await Incident.findById(req.params.id);

    if (!incident) {
      return res.status(404).json({
        success: false,
        message: "Incident not found",
      });
    }

    const changes = [];

    if (req.body.status && req.body.status !== incident.status) {
      changes.push(
        `Status changed from ${incident.status} to ${req.body.status}`
      );
    }

    if (
      req.body.priority &&
      req.body.priority !== incident.priority
    ) {
      changes.push(
        `Priority changed from ${incident.priority} to ${req.body.priority}`
      );
    }

    if (
      req.body.assignedTo &&
      req.body.assignedTo !== incident.assignedTo
    ) {
      changes.push(
        `Assigned engineer changed from ${incident.assignedTo} to ${req.body.assignedTo}`
      );
    }

    if (
      req.body.resolutionNotes &&
      req.body.resolutionNotes !== incident.resolutionNotes
    ) {
      changes.push("Resolution notes updated");
    }

    Object.assign(incident, req.body);

    changes.forEach((action) => {
      incident.history.push({ action });
    });

    await incident.save();

    res.status(200).json({
      success: true,
      message: "Incident updated successfully",
      data: incident,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};


// @desc    Get dashboard statistics
// @route   GET /api/incidents/stats
const getIncidentStats = async (req, res) => {
  try {
    const totalIncidents = await Incident.countDocuments();

    const openIncidents = await Incident.countDocuments({
      status: "Open",
    });

    const criticalIncidents = await Incident.countDocuments({
      priority: "Critical",
    });

    const resolvedIncidents = await Incident.countDocuments({
      status: "Resolved",
    });

    res.status(200).json({
      success: true,
      data: {
        totalIncidents,
        openIncidents,
        criticalIncidents,
        resolvedIncidents,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
// @desc    Get incident history
// @route   GET /api/incidents/:id/history
const getIncidentHistory = async (req, res) => {
  try {
    const incident = await Incident.findById(req.params.id);

    if (!incident) {
      return res.status(404).json({
        success: false,
        message: "Incident not found",
      });
    }

    const history = incident.history || [];

    res.status(200).json({
      success: true,
      count: history.length,
      data: history,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};


module.exports = {
  createIncident,
  getIncidents,
  getIncidentById,
  updateIncident,
  getIncidentStats,
  getIncidentHistory,
};
