import SectionHeader from "../../components/SectionHeader.jsx";

const DeliveryProfile = () => (
  <div className="panel-card fade-card">
    <SectionHeader title="Profile" description="Delivery boy profile & contact." />
    <div style={{ display: "grid", gap: 10 }}>
      <input defaultValue="Ravi Kumar" style={inputStyle} />
      <input defaultValue="+91 99999 001" style={inputStyle} />
      <input defaultValue="MH 12 AB 1234" style={inputStyle} />
      <button className="btn btn-primary">Update</button>
    </div>
  </div>
);

const inputStyle = {
  padding: 12,
  borderRadius: 10,
  border: "1px solid var(--border)",
  fontSize: 14
};

export default DeliveryProfile;

