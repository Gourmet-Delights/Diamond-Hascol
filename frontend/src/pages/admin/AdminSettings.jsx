import SectionHeader from "../../components/SectionHeader.jsx";

const AdminSettings = () => (
  <div className="panel-card fade-card">
    <SectionHeader title="Settings" description="Cylinder types & pricing (UI only)" />
    <div style={{ display: "grid", gap: 12 }}>
      <SettingRow label="Small Cylinder Price" value="₹640" />
      <SettingRow label="Medium Cylinder Price" value="₹920" />
      <SettingRow label="Large Cylinder Price" value="₹1250" />
      <SettingRow label="Invoice Branding" value="DIAMOND LPG Pvt. Ltd." />
    </div>
  </div>
);

const SettingRow = ({ label, value }) => (
  <div
    style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "12px 14px",
      border: "1px solid var(--border)",
      borderRadius: 12
    }}
  >
    <div>
      <div style={{ fontWeight: 700 }}>{label}</div>
      <div className="muted">Editable UI slot</div>
    </div>
    <button className="btn btn-ghost">{value}</button>
  </div>
);

export default AdminSettings;

