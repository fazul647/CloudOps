import { useCallback, useEffect, useState } from "react";
import API from "../services/api";
import CreateIncident from "../components/CreateIncident";
import EditIncident from "../components/EditIncident";

function Incidents() {
  const [showForm, setShowForm] = useState(false);
  const [incidents, setIncidents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedIncident, setSelectedIncident] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  // Fetch all incidents from the backend
  const fetchIncidents = useCallback(async () => {
    try {
      const response = await API.get("/incidents");
      setIncidents(response.data.data);
      setError("");
    } catch (err) {
      console.error(err);
      setError("Unable to load incidents.");
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch incidents when the page loads
  useEffect(() => {
    fetchIncidents();
  }, [fetchIncidents]);

  // Search and filter incidents
  const filteredIncidents = incidents.filter((incident) => {
    const matchesSearch =
      (incident.title || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
      (incident.assignedTo || "")
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

    const matchesPriority =
      priorityFilter === "All" || incident.priority === priorityFilter;

    const matchesStatus =
      statusFilter === "All" || incident.status === statusFilter;

    return matchesSearch && matchesPriority && matchesStatus;
  });

  if (loading) {
    return <p>Loading incidents...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div className="incidents-page">
      <div className="dashboard-heading">
        <h2>All Incidents</h2>
        <p>View and monitor all reported incidents.</p>

        <button className="btn-primary" onClick={() => setShowForm(true)}>+ Create Incident</button>
      </div>

      {showForm && (
        <CreateIncident
          onClose={() => setShowForm(false)}
          onIncidentCreated={fetchIncidents}
        />
      )}

      {selectedIncident && (
        <EditIncident
          incident={selectedIncident}
          onClose={() => setSelectedIncident(null)}
          onIncidentUpdated={fetchIncidents}
        />
      )}

      {/* Search and Filter Controls */}
      <div className="incident-filters">
        <input
          type="text"
          placeholder="Search by title or engineer..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <select
          value={priorityFilter}
          onChange={(e) => setPriorityFilter(e.target.value)}
        >
          <option value="All">All Priorities</option>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
          <option value="Critical">Critical</option>
        </select>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="All">All Statuses</option>
          <option value="Open">Open</option>
          <option value="In Progress">In Progress</option>
          <option value="Resolved">Resolved</option>
        </select>
      </div>

      {/* Incidents Table */}
      <div className="incidents-table-container">
        <table className="incidents-table">
          <thead>
            <tr>
              <th>Incident</th>
              <th>Priority</th>
              <th>Category</th>
              <th>Status</th>
              <th>Assigned To</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredIncidents.length === 0 ? (
              <tr>
                <td colSpan="6">No matching incidents found.</td>
              </tr>
            ) : (
              filteredIncidents.map((incident) => (
                <tr key={incident._id}>
                  <td>{incident.title}</td>
                  <td>
                    <span
                      className={`priority-badge ${incident.priority.toLowerCase()}`}
                    >
                      {incident.priority}
                    </span>
                  </td>
                  <td>{incident.category}</td>
                  <td>
                    <span
                      className={`status-badge ${incident.status
                        .toLowerCase()
                        .replace(" ", "-")}`}
                    >
                      {incident.status}
                    </span>
                  </td>
                  <td>{incident.assignedTo}</td>
                  <td>
                    <button
                      className="btn-edit"
                      onClick={() => setSelectedIncident(incident)}
                    >
                      Edit
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Incidents;
