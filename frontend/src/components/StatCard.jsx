const StatCard = ({ title, value, pill, accent = "var(--primary)" }) => (
  <div
    className="panel-card fade-card"
    style={{
      display: "grid",
      gap: 6,
      borderColor: "var(--border)",
      borderRadius: "16px"
    }}
  >
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ color: "var(--muted)", fontWeight: 600 }}>{title}</div>
      {pill && (
        <span className="badge" style={{ background: "#eef2ff", color: accent }}>
          {pill}
        </span>
      )}
    </div>
    <div style={{ fontSize: 28, fontWeight: 800 }}>{value}</div>
  </div>
);

export default StatCard;

