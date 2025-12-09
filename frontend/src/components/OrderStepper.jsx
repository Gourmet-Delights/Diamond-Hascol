const steps = [
  "Order Placed",
  "Admin Reviewing",
  "Assigned to Delivery Boy",
  "Out for Delivery",
  "Delivered"
];

const OrderStepper = ({ activeIndex = 2 }) => (
  <div className="panel-card fade-card" style={{ padding: "16px 18px" }}>
    <div style={{ display: "grid", gridTemplateColumns: `repeat(${steps.length}, 1fr)`, gap: 10 }}>
      {steps.map((label, idx) => {
        const active = idx <= activeIndex;
        return (
          <div key={label} style={{ textAlign: "center" }}>
            <div
              style={{
                margin: "0 auto 8px",
                width: 36,
                height: 36,
                borderRadius: 14,
                background: active ? "var(--primary)" : "#e5e7eb",
                color: active ? "#fff" : "#6b7280",
                display: "grid",
                placeItems: "center",
                fontWeight: 700,
                transition: "all 160ms ease"
              }}
            >
              {idx + 1}
            </div>
            <div style={{ fontWeight: 600, fontSize: 13, color: active ? "#111827" : "#6b7280" }}>
              {label}
            </div>
          </div>
        );
      })}
    </div>
  </div>
);

export default OrderStepper;

