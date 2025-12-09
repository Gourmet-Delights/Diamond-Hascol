import { useMemo, useState } from "react";
import SectionHeader from "../../components/SectionHeader.jsx";

const priceMap = { Small: 640, Medium: 920, Large: 1250 };

const UserBookOrder = () => {
  const [type, setType] = useState("Medium");
  const [qty, setQty] = useState(1);
  const [payment, setPayment] = useState("COD");
  const total = useMemo(() => priceMap[type] * qty, [type, qty]);

  return (
    <div className="panel-card fade-card">
      <SectionHeader title="Book LPG Cylinder" description="Auto price + total calculation." />
      <div style={{ display: "grid", gap: 14 }}>
        <Select label="Cylinder Type" value={type} onChange={setType} options={Object.keys(priceMap)} />
        <NumberInput label="Quantity" value={qty} onChange={setQty} />
        <Display label="Unit Price" value={`₹${priceMap[type].toLocaleString()}`} />
        <Display label="Total Amount" value={`₹${total.toLocaleString()}`} highlight />
        <Select label="Payment Method" value={payment} onChange={setPayment} options={["COD", "Online"]} />
        <label className="muted">Delivery Date</label>
        <input type="date" style={inputStyle} />
        <button className="btn btn-primary">Confirm Order</button>
      </div>
    </div>
  );
};

const Select = ({ label, value, onChange, options }) => (
  <div>
    <label className="muted">{label}</label>
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      style={{ ...inputStyle, cursor: "pointer" }}
    >
      {options.map((opt) => (
        <option key={opt}>{opt}</option>
      ))}
    </select>
  </div>
);

const NumberInput = ({ label, value, onChange }) => (
  <div>
    <label className="muted">{label}</label>
    <input
      type="number"
      min={1}
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
      style={inputStyle}
    />
  </div>
);

const Display = ({ label, value, highlight }) => (
  <div
    style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "12px 14px",
      border: "1px dashed var(--border)",
      borderRadius: 12,
      background: highlight ? "#eef2ff" : "#fff"
    }}
  >
    <div className="muted">{label}</div>
    <div style={{ fontWeight: 800 }}>{value}</div>
  </div>
);

const inputStyle = {
  padding: 12,
  borderRadius: 10,
  border: "1px solid var(--border)",
  fontSize: 14
};

export default UserBookOrder;

