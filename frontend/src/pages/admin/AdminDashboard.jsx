import StatCard from "../../components/StatCard.jsx";
import DataTable from "../../components/DataTable.jsx";
import SectionHeader from "../../components/SectionHeader.jsx";
import { orders } from "../../data/mockData.js";

const AdminDashboard = () => (
  <div>
    <SectionHeader
      title="Admin Dashboard"
      description="Overview of DIAMOND operations."
      actions={<button className="btn btn-primary">New Order</button>}
    />

    <div className="grid-3">
      <StatCard title="Total Revenue Today" value="₹45,200" pill="+12% vs yesterday" />
      <StatCard title="Total Orders" value="182" pill="23 pending" />
      <StatCard title="Pending Deliveries" value="18" pill="5 overdue" accent="#f59e0b" />
      <StatCard title="Pending Payments" value="₹12,400" />
      <StatCard title="Online vs Cash" value="62% / 38%" />
      <StatCard title="Active Delivery Boys" value="12 / 15" pill="80% online" />
    </div>

    <div style={{ marginTop: 18 }}>
      <SectionHeader title="Recent Orders" description="Multi-step tracking per order." />
      <DataTable
        columns={[
          { key: "orderNumber", label: "Order #" },
          { key: "customer", label: "Customer" },
          { key: "cylinderType", label: "Type" },
          { key: "paymentMethod", label: "Payment" },
          { key: "orderStatus", label: "Status" },
          { key: "assignedDeliveryBoy", label: "Delivery Boy" },
          { key: "deliveryDate", label: "Delivery" }
        ]}
        rows={orders}
      />
    </div>
  </div>
);

export default AdminDashboard;

