export default function StatCard({ label, value, meta, variant, icon: Icon }) {
  return (
    <div className={`stat-card ${variant}`}>
      <div className="stat-card-top">
        <span className="stat-label">{label}</span>
        <span className="stat-icon" aria-hidden="true">
          <Icon size={20} />
        </span>
      </div>
      <div>
        <div className="stat-value">{value}</div>
        {meta && <div className="stat-meta">{meta}</div>}
      </div>
    </div>
  );
}
