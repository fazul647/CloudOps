
import { useState } from "react";
import API from "../services/api";
function CreateIncident({ onClose, onIncidentCreated }) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    priority: "Medium",
    category: "Infrastructure",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

const handleSubmit = async (event) => {
  event.preventDefault();

  try {
    await API.post("/incidents", formData);

    alert("Incident created successfully!");

    onIncidentCreated();
    onClose();
  } catch (error) {
    console.error("Error creating incident:", error);

    alert(
      error.response?.data?.message || "Failed to create incident."
    );
  }
};

  return (
    <div className="incident-form-container">
      <h2>Create New Incident</h2>

      <form onSubmit={handleSubmit}>
        <label>Incident Title</label>
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Enter incident title"
          required
        />

        <label>Description</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Describe the incident"
          required
        />

        <label>Priority</label>
        <select
          name="priority"
          value={formData.priority}
          onChange={handleChange}
        >
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
          <option value="Critical">Critical</option>
        </select>

        <label>Category</label>
        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
        >
          <option value="Infrastructure">Infrastructure</option>
          <option value="Network">Network</option>
          <option value="Application">Application</option>
          <option value="Database">Database</option>
          <option value="Security">Security</option>
          <option value="Other">Other</option>
        </select>

        <div className="form-actions">
          <button type="submit">Create Incident</button>
          <button type="button" onClick={onClose}>Cancel</button>
        </div>
      </form>
    </div>
  );
}

export default CreateIncident;
