const Topbar = ({ role, path }) => {
  const niceRole =
    role === "admin" ? "Administrator" : role === "delivery" ? "Delivery Boy" : "Customer";
  return (
    <header
      className="panel-card"
      style={{
        margin: "20px 20px 0",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        position: "sticky",
        top: 0,
        zIndex: 12,
        backdropFilter: "blur(6px)"
      }}
    >
      <div>
        <div style={{ fontSize: 14, color: "var(--muted)" }}>Welcome back</div>
        <div style={{ fontSize: 18, fontWeight: 700 }}>{niceRole} Panel</div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <span className="badge">Path: {path}</span>
        <button className="btn btn-ghost">Dark Mode</button>
        <button className="btn btn-primary">Notifications</button>
      </div>
    </header>
  );
};

export default Topbar;

