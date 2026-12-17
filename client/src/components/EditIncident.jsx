
import { useState, useEffect } from "react";
import API from "../services/api";

function EditIncident({ incident, onClose, onIncidentUpdated }) {
  const [formData, setFormData] = useState({
    priority: incident.priority,
    status: incident.status,
    assignedTo: incident.assignedTo,
    resolutionNotes: incident.resolutionNotes || "",
  });

  const [history, setHistory] = useState([]);
  const [historyLoading, setHistoryLoading] = useState(true);

  // Fetch incident history
  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const response = await API.get(
          `/incidents/${incident._id}/history`
        );

        setHistory(response.data.data);
      } catch (error) {
        console.error("Error fetching incident history:", error);
      } finally {
        setHistoryLoading(false);
      }
    };

    fetchHistory();
  }, [incident._id]);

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
      await API.patch(`/incidents/${incident._id}`, formData);

      alert("Incident updated successfully!");

      onIncidentUpdated();
      onClose();
    } catch (error) {
      console.error("Error updating incident:", error);

      alert(
        error.response?.data?.message || "Failed to update incident."
      );
    }
  };

  return (
    <div className="incident-form-container">
      <h2>Update Incident</h2>

      <form onSubmit={handleSubmit}>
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

        <label>Status</label>
        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
        >
          <option value="Open">Open</option>
          <option value="In Progress">In Progress</option>
          <option value="Resolved">Resolved</option>
        </select>

        <label>Assigned Engineer</label>
        <input
          type="text"
          name="assignedTo"
          value={formData.assignedTo}
          onChange={handleChange}
          placeholder="Enter engineer name"
        />

        <label>Resolution Notes</label>
        <textarea
          name="resolutionNotes"
          value={formData.resolutionNotes}
          onChange={handleChange}
          placeholder="Enter resolution details"
        />

        <div className="form-actions">
          <button type="submit">Save Changes</button>
          <button type="button" onClick={onClose}>Cancel</button>
        </div>
      </form>

      <div className="incident-history">
        <h3>Incident History</h3>

        {historyLoading ? (
          <p>Loading history...</p>
        ) : history.length === 0 ? (
          <p>No history available.</p>
        ) : (
          <ul>
            {history.map((item) => (
              <li key={item._id}>
                <p>{item.action}</p>
                <small>
                  {new Date(item.changedAt).toLocaleString()}
                </small>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default EditIncident;
