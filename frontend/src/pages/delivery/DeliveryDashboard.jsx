import SectionHeader from "../../components/SectionHeader.jsx";
import DataTable from "../../components/DataTable.jsx";
import { deliveries } from "../../data/mockData.js";

const DeliveryDashboard = () => (
  <div>
    <SectionHeader
      title="My Deliveries"
      description="Update status, call customers, mark payment."
      actions={<button className="btn btn-primary">View Route (UI)</button>}
    />
    <DataTable
      columns={[
        { key: "orderNumber", label: "Order #" },
        { key: "customer", label: "Customer" },
        { key: "address", label: "Address" },
        { key: "status", label: "Status" },
        { key: "paymentStatus", label: "Payment" }
      ]}
      rows={deliveries.map((d) => ({
        ...d,
        phone: undefined,
        actions: "Call / Update"
      }))}
    />
    <div className="panel-card fade-card" style={{ marginTop: 12 }}>
      <h4>Status Actions (UI only)</h4>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <button className="btn btn-primary">Picked</button>
        <button className="btn btn-primary">On The Way</button>
        <button className="btn btn-primary">Delivered</button>
        <button className="btn btn-ghost">Payment Received</button>
        <a className="btn btn-ghost" href="tel:+919876500010">
          Call Customer
        </a>
      </div>
    </div>
  </div>
);

export default DeliveryDashboard;

