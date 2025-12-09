const SectionHeader = ({ title, description, actions }) => (
  <div
    style={{
      display: "flex",
      flexWrap: "wrap",
      gap: 10,
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 14
    }}
  >
    <div>
      <div style={{ fontSize: 22, fontWeight: 800 }}>{title}</div>
      {description && <div className="muted">{description}</div>}
    </div>
    {actions && <div style={{ display: "flex", gap: 8 }}>{actions}</div>}
  </div>
);

export default SectionHeader;

