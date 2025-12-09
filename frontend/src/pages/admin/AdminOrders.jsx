import SectionHeader from "../../components/SectionHeader.jsx";
import DataTable from "../../components/DataTable.jsx";
import OrderStepper from "../../components/OrderStepper.jsx";
import { orders } from "../../data/mockData.js";

const AdminOrders = () => (
  <div>
    <SectionHeader
      title="Orders"
      description="Approve, update statuses, assign delivery boys."
      actions={
        <>
          <button className="btn btn-ghost">Filter</button>
          <button className="btn btn-primary">Create Order</button>
        </>
      }
    />
    <div className="panel-card fade-card" style={{ marginBottom: 14 }}>
      <h4>Tracking Preview</h4>
      <OrderStepper activeIndex={2} />
    </div>
    <DataTable
      columns={[
        { key: "orderNumber", label: "Order #" },
        { key: "customer", label: "Customer" },
        { key: "cylinderType", label: "Type" },
        { key: "quantity", label: "Qty" },
        { key: "paymentStatus", label: "Payment" },
        { key: "orderStatus", label: "Status" },
        { key: "assignedDeliveryBoy", label: "Delivery Boy" }
      ]}
      rows={orders}
    />
  </div>
);

export default AdminOrders;

