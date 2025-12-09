import DataTable from "../../components/DataTable.jsx";
import SectionHeader from "../../components/SectionHeader.jsx";
import { orders } from "../../data/mockData.js";

const UserOrders = () => (
  <div>
    <SectionHeader
      title="Order History"
      description="View your previous LPG bookings."
      actions={<button className="btn btn-primary">Export (UI)</button>}
    />
    <DataTable
      columns={[
        { key: "orderNumber", label: "Order #" },
        { key: "cylinderType", label: "Type" },
        { key: "quantity", label: "Qty" },
        { key: "paymentStatus", label: "Payment" },
        { key: "orderStatus", label: "Status" },
        { key: "deliveryDate", label: "Delivery" }
      ]}
      rows={orders}
    />
  </div>
);

export default UserOrders;

