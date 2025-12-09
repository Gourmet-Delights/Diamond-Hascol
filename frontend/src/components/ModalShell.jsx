const ModalShell = ({ title, children, footer }) => (
  <div
    style={{
      position: "fixed",
      inset: 0,
      background: "rgba(0,0,0,0.4)",
      display: "grid",
      placeItems: "center",
      zIndex: 99,
      animation: "fadeIn 180ms ease"
    }}
  >
    <div
      className="panel-card"
      style={{ width: "min(520px, 92vw)", transform: "translateY(-6px)", animation: "fadeIn 200ms ease" }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h3>{title}</h3>
        <span className="badge">Dialog</span>
      </div>
      <div style={{ padding: "6px 0 10px" }}>{children}</div>
      {footer && <div style={{ paddingTop: 12, display: "flex", gap: 10 }}>{footer}</div>}
    </div>
  </div>
);

export default ModalShell;

