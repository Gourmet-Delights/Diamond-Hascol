import { NavLink, Outlet, useLocation } from "react-router-dom";
import Sidebar from "../components/Sidebar.jsx";
import Topbar from "../components/Topbar.jsx";
import "../styles/global.css";

const navConfig = {
  admin: [
    { to: "/admin/dashboard", label: "Dashboard" },
    { to: "/admin/customers", label: "Customers" },
    { to: "/admin/orders", label: "Orders" },
    { to: "/admin/delivery", label: "Delivery Boys" },
    { to: "/admin/analytics", label: "Analytics" },
    { to: "/admin/settings", label: "Settings" }
  ],
  user: [
    { to: "/user/dashboard", label: "Dashboard" },
    { to: "/user/book", label: "Book Order" },
    { to: "/user/track", label: "Track Order" },
    { to: "/user/orders", label: "Order History" },
    { to: "/user/profile", label: "Profile" }
  ],
  delivery: [
    { to: "/delivery/tasks", label: "My Deliveries" },
    { to: "/delivery/profile", label: "Profile" }
  ]
};

const BaseLayout = ({ role, title }) => {
  const location = useLocation();
  const items = navConfig[role] || [];

  return (
    <div className="app-shell">
      <Sidebar brand="DIAMOND" title={title} links={items} />
      <div style={{ background: "var(--bg)" }}>
        <Topbar role={role} path={location.pathname} />
        <main style={{ padding: "20px", animation: "fadeIn 280ms ease" }}>
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default BaseLayout;

