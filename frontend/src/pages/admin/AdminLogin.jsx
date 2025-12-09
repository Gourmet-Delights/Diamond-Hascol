import { Link } from "react-router-dom";

const AdminLogin = () => (
  <div
    style={{
      minHeight: "100vh",
      display: "grid",
      placeItems: "center",
      background: "linear-gradient(135deg, #4f46e5 0%, #6366f1 60%, #a5b4fc 100%)",
      padding: 20
    }}
  >
    <div className="panel-card fade-card" style={{ width: "min(480px, 95vw)" }}>
      <div className="badge">Admin</div>
      <h2>Login to DIAMOND</h2>
      <div style={{ display: "grid", gap: 10 }}>
        <input placeholder="Email" style={inputStyle} />
        <input placeholder="Password" type="password" style={inputStyle} />
        <button className="btn btn-primary" style={{ width: "100%" }}>
          Login
        </button>
        <Link to="/">Back to landing</Link>
      </div>
    </div>
  </div>
);

const inputStyle = {
  padding: 12,
  borderRadius: 10,
  border: "1px solid var(--border)",
  fontSize: 14
};

export default AdminLogin;

