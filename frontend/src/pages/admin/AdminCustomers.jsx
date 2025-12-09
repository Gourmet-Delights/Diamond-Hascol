import SectionHeader from "../../components/SectionHeader.jsx";
import DataTable from "../../components/DataTable.jsx";
import ModalShell from "../../components/ModalShell.jsx";
import { customers } from "../../data/mockData.js";

const AdminCustomers = () => (
  <div>
    <SectionHeader
      title="Customers"
      description="Manage customer list, addresses, and contact details."
      actions={<button className="btn btn-primary">Add Customer</button>}
    />
    <DataTable
      columns={[
        { key: "name", label: "Name" },
        { key: "phone", label: "Phone" },
        { key: "email", label: "Email" },
        { key: "address", label: "Address" }
      ]}
      rows={customers}
    />
    <ModalShell
      title="Add Customer (UI only)"
      footer={
        <>
          <button className="btn btn-ghost">Cancel</button>
          <button className="btn btn-primary">Save</button>
        </>
      }
    >
      <div style={{ display: "grid", gap: 10 }}>
        <input placeholder="Full name" style={inputStyle} />
        <input placeholder="Phone" style={inputStyle} />
        <input placeholder="Email" style={inputStyle} />
        <input placeholder="Address" style={inputStyle} />
      </div>
    </ModalShell>
  </div>
);

const inputStyle = {
  padding: 12,
  borderRadius: 10,
  border: "1px solid var(--border)",
  fontSize: 14
};

export default AdminCustomers;

