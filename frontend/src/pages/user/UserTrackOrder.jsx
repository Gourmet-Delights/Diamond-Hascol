import OrderStepper from "../../components/OrderStepper.jsx";
import SectionHeader from "../../components/SectionHeader.jsx";

const UserTrackOrder = () => (
  <div>
    <SectionHeader title="Track Order" description="Live multi-step tracking" />
    <OrderStepper activeIndex={2} />
    <div className="panel-card fade-card" style={{ marginTop: 14 }}>
      <div style={{ fontWeight: 700 }}>Order DI-1021</div>
      <div className="muted">Assigned to Ravi Kumar · ETA Today 5:00 PM</div>
      <button className="btn btn-primary" style={{ marginTop: 10 }}>
        Download Invoice (UI)
      </button>
    </div>
  </div>
);

export default UserTrackOrder;

