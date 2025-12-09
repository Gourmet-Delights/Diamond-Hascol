import SectionHeader from "../../components/SectionHeader.jsx";
import DataTable from "../../components/DataTable.jsx";
import { deliveryBoys } from "../../data/mockData.js";

const AdminDelivery = () => (
  <div>
    <SectionHeader
      title="Delivery Boys"
      description="Assign orders, track active status and performance."
      actions={<button className="btn btn-primary">Assign Delivery Boy</button>}
    />
    <DataTable
      columns={[
        { key: "name", label: "Name" },
        { key: "phone", label: "Phone" },
        { key: "vehicleNumber", label: "Vehicle" },
        { key: "activeStatus", label: "Active" }
      ]}
      rows={deliveryBoys.map((d) => ({ ...d, activeStatus: d.activeStatus ? "Yes" : "No" }))}
    />
  </div>
);

export default AdminDelivery;

