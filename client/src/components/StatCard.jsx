
function StatCard({ title, value, icon, color }) {
  return (
    <div className="stat-card">

      <div className="stat-card-info">
        <p>{title}</p>
        <h2>{value}</h2>
      </div>

      <div
        className="stat-card-icon"
        style={{
          backgroundColor: `${color}20`,
          color: color,
        }}
      >
        {icon}
      </div>

    </div>
  );
}

export default StatCard;
