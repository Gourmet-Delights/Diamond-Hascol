import StatCard from "../../components/StatCard.jsx";
import SectionHeader from "../../components/SectionHeader.jsx";
import OrderStepper from "../../components/OrderStepper.jsx";

const UserDashboard = () => (
  <div>
    <SectionHeader
      title="Welcome to DIAMOND"
      description="Book LPG cylinders and track deliveries."
      actions={<button className="btn btn-primary">Book Cylinder</button>}
    />
    <div className="grid-3">
      <StatCard title="Active Orders" value="2" pill="1 arriving today" />
      <StatCard title="Total Spent" value="₹12,540" />
      <StatCard title="Preferred Type" value="Medium" />
    </div>
    <div style={{ marginTop: 16 }}>
      <SectionHeader title="Tracking" description="Multi-step progress" />
      <OrderStepper activeIndex={3} />
    </div>
  </div>
);

export default UserDashboard;

