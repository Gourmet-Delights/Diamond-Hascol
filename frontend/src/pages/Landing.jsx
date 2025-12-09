import { Link } from "react-router-dom";

const Landing = () => (
  <div
    style={{
      minHeight: "100vh",
      background: "radial-gradient(circle at 20% 20%, #eef2ff, #f9fafb)",
      display: "grid",
      placeItems: "center",
      padding: 24
    }}
  >
    <div className="panel-card fade-card" style={{ maxWidth: 900, textAlign: "center" }}>
      <div className="badge">DIAMOND</div>
      <h1 style={{ fontSize: 36, marginTop: 10 }}>LPG Management System</h1>
      <p className="muted" style={{ maxWidth: 620, margin: "0 auto 22px" }}>
        Premium multi-panel experience for Admins, Customers, and Delivery teams.
        Session-auth ready, RBAC-aware, with polished analytics and tracking UI.
      </p>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center" }}>
        <Link className="btn btn-primary" to="/admin/login">
          Admin Panel
        </Link>
        <Link className="btn btn-primary" to="/user/login">
          User Panel
        </Link>
        <Link className="btn btn-primary" to="/delivery/login">
          Delivery Panel
        </Link>
      </div>
    </div>
  </div>
);

export default Landing;

