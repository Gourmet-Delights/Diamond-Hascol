import { NavLink } from "react-router-dom";

const Sidebar = ({ brand, title, links }) => (
  <aside
    style={{
      background: "#111827",
      color: "#e5e7eb",
      minHeight: "100vh",
      padding: "20px",
      position: "sticky",
      top: 0
    }}
  >
    <div style={{ marginBottom: 26 }}>
      <div style={{ fontWeight: 800, fontSize: 20, letterSpacing: -0.5 }}>{brand}</div>
      <div style={{ color: "#9ca3af", fontSize: 12, textTransform: "uppercase" }}>{title}</div>
    </div>
    <div style={{ display: "grid", gap: 6 }}>
      {links.map((link) => (
        <NavLink
          key={link.to}
          to={link.to}
          style={({ isActive }) => ({
            padding: "10px 12px",
            borderRadius: 10,
            fontWeight: 600,
            color: isActive ? "#fff" : "#d1d5db",
            background: isActive ? "linear-gradient(120deg, #4f46e5, #6366f1)" : "transparent",
            transition: "all 160ms ease",
            textDecoration: "none"
          })}
        >
          {link.label}
        </NavLink>
      ))}
    </div>
  </aside>
);

export default Sidebar;

