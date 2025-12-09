import SectionHeader from "../../components/SectionHeader.jsx";

const UserProfile = () => (
  <div className="panel-card fade-card">
    <SectionHeader title="Profile" description="Manage personal details." />
    <div style={{ display: "grid", gap: 10 }}>
      <input placeholder="Full name" style={inputStyle} defaultValue="Aamir Khan" />
      <input placeholder="Phone" style={inputStyle} defaultValue="+91 98765 00010" />
      <input placeholder="Email" style={inputStyle} defaultValue="aamir@example.com" />
      <input placeholder="Address" style={inputStyle} defaultValue="Mumbai, India" />
      <button className="btn btn-primary">Update Profile</button>
    </div>
  </div>
);

const inputStyle = {
  padding: 12,
  borderRadius: 10,
  border: "1px solid var(--border)",
  fontSize: 14
};

export default UserProfile;

