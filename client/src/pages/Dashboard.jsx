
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

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await API.get("/incidents/stats");
        setStats(response.data);
      } catch (err) {
        setError("Unable to load dashboard statistics.");
        console.error(err);
      } finally {
        setLoading(false);
      }
      const incidentsResponse = await API.get("/incidents");

setRecentIncidents(incidentsResponse.data.data.slice(0, 5));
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

  {recentIncidents.length === 0 ? (
    <p>No recent incidents available.</p>
  ) : (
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
            <td>{incident.priority}</td>
            <td>{incident.status}</td>
            <td>{incident.assignedTo}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )}
</div>
    </div>
  );
}

export default Dashboard;
