
import { useEffect, useState } from "react";
import {
  Layers,
  AlertCircle,
  AlertTriangle,
  CheckCircle,
} from "lucide-react";

import API from "../services/api";
import StatCard from "../components/StatCard";

function Dashboard() {
  const [stats, setStats] = useState({
    totalIncidents: 0,
    openIncidents: 0,
    criticalIncidents: 0,
    resolvedIncidents: 0,
  });
  const [recentIncidents, setRecentIncidents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [engineers, setEngineers] = useState([]);
  const [incidentsError, setIncidentsError] = useState("");

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await API.get("/incidents/stats");
        setStats(response.data);
      } catch (err) {
        setError("Unable to load dashboard statistics.");
        console.error(err);
      }

      try {
        const incidentsResponse = await API.get("/incidents");
        const incidents = incidentsResponse.data.data;

        setRecentIncidents(incidents.slice(0, 5));

        // Unique names (ignoring case), without blanks or "Unassigned"
        const names = new Map();
        incidents.forEach(({ assignedTo }) => {
          const name = (assignedTo || "").trim();
          const key = name.toLowerCase();
          if (key && key !== "unassigned" && !names.has(key)) {
            names.set(key, name);
          }
        });
        setEngineers([...names.values()].sort((x, y) => x.localeCompare(y)));
      } catch (err) {
        setIncidentsError("Unable to load incidents.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return <p>Loading dashboard...</p>;
  }

  if (error) {
    return <p>{error} Please check whether the backend is running.</p>;
  }

  return (
    <div className="dashboard">
      <div className="dashboard-heading">
        <h2>Dashboard Overview</h2>
        <p>Monitor and manage your cloud incidents.</p>
      </div>

      <div className="stats-grid">
        <StatCard
          title="Total Incidents"
          value={stats.totalIncidents}
          icon={<Layers size={24} />}
          color="#2563eb"
        />

        <StatCard
          title="Open Incidents"
          value={stats.openIncidents}
          icon={<AlertCircle size={24} />}
          color="#d97706"
        />

        <StatCard
          title="Critical Incidents"
          value={stats.criticalIncidents}
          icon={<AlertTriangle size={24} />}
          color="#dc2626"
        />

        <StatCard
          title="Resolved Incidents"
          value={stats.resolvedIncidents}
          icon={<CheckCircle size={24} />}
          color="#16a34a"
        />
      </div>
      <div className="recent-incidents">
        <h2>Recent Incidents</h2>
        <p>Latest reported incidents in CloudOps.</p>

        {incidentsError ? (
          <p>{incidentsError}</p>
        ) : recentIncidents.length === 0 ? (
          <p>No recent incidents available.</p>
        ) : (
          <div className="table-scroll">
            <table className="incidents-table">
              <thead>
                <tr>
                  <th>Incident</th>
                  <th>Priority</th>
                  <th>Status</th>
                  <th>Assigned To</th>
                </tr>
              </thead>

              <tbody>
                {recentIncidents.map((incident) => (
                  <tr key={incident._id}>
                    <td>{incident.title}</td>
                    <td>
                      <span className={`priority-badge ${(incident.priority || "").toLowerCase()}`}>
                        {incident.priority}
                      </span>
                    </td>
                    <td>
                      <span className={`status-badge ${(incident.status || "").toLowerCase().replace(" ", "-")}`}>
                        {incident.status}
                      </span>
                    </td>
                    <td>{incident.assignedTo}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <section className="engineers-section">
        <h2>Engineers</h2>
        {incidentsError ? (
          <p>{incidentsError}</p>
        ) : engineers.length === 0 ? (
          <p>No engineers assigned yet.</p>
        ) : (
          <ul className="engineer-list">
            {engineers.map((name) => (
              <li key={name}>
                <span className="engineer-avatar" aria-hidden="true">
                  {name.charAt(0).toUpperCase()}
                </span>
                {name}
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

export default Dashboard;
