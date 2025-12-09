import { Link } from "react-router-dom";

const UserLogin = () => (
  <div className="auth-wrapper">
    <div className="panel-card fade-card auth-card">
      <div className="badge">User</div>
      <h2>Login</h2>
      <input placeholder="Email" style={inputStyle} />
      <input type="password" placeholder="Password" style={inputStyle} />
      <button className="btn btn-primary" style={{ width: "100%" }}>
        Login with Passport
      </button>
      <div className="muted">
        New here? <Link to="/user/signup">Create account</Link>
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

export default UserLogin;

