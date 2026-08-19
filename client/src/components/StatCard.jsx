function StatCard({ title, value, subtitle, icon: Icon }) {
  return (
    <div className="stat-card">
      <div className="stat-card-top">
        <div className="stat-icon">
          <Icon size={20} />
        </div>
      </div>

      <h2>{value}</h2>

      <p className="stat-title">{title}</p>

      {subtitle && <span className="stat-subtitle">{subtitle}</span>}
    </div>
  );
}

export default StatCard;