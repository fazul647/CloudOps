
const mongoose = require("mongoose");

const incidentSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Incident title is required"],
      trim: true,
    },

    description: {
      type: String,
      required: [true, "Incident description is required"],
    },

    priority: {
      type: String,
      enum: ["Low", "Medium", "High", "Critical"],
      default: "Medium",
    },

    category: {
      type: String,
      enum: [
        "Infrastructure",
        "Network",
        "Application",
        "Database",
        "Security",
        "Other",
      ],
      default: "Other",
    },

    status: {
      type: String,
      enum: ["Open", "In Progress", "Resolved"],
      default: "Open",
    },

    assignedTo: {
      type: String,
      trim: true,
      default: "Unassigned",
    },

    resolutionNotes: {
      type: String,
      default: "",
    },

    history: [
      {
        action: {
          type: String,
          required: true,
        },
        changedAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],
  },
  {
    timestamps: true,
  }
);

const Incident = mongoose.model("Incident", incidentSchema);

module.exports = Incident;
