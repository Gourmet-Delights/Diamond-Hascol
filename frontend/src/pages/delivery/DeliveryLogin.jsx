import { Link } from "react-router-dom";

const DeliveryLogin = () => (
  <div className="auth-wrapper">
    <div className="panel-card fade-card auth-card">
      <div className="badge">Delivery Boy</div>
      <h2>Login</h2>
      <input placeholder="Email" style={inputStyle} />
      <input type="password" placeholder="Password" style={inputStyle} />
      <button className="btn btn-primary" style={{ width: "100%" }}>
        Login
      </button>
      <div className="muted">
        Back to <Link to="/">Landing</Link>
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

export default DeliveryLogin;

