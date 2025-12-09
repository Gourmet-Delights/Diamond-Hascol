import { Link } from "react-router-dom";

const UserSignup = () => (
  <div className="auth-wrapper">
    <div className="panel-card fade-card auth-card">
      <div className="badge">User</div>
      <h2>Create Account</h2>
      <input placeholder="Name" style={inputStyle} />
      <input placeholder="Phone" style={inputStyle} />
      <input placeholder="Email" style={inputStyle} />
      <input type="password" placeholder="Password" style={inputStyle} />
      <button className="btn btn-primary" style={{ width: "100%" }}>
        Sign up (UI)
      </button>
      <div className="muted">
        Already registered? <Link to="/user/login">Login</Link>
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

export default UserSignup;

