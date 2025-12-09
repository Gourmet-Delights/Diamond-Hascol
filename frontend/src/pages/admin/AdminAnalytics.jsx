import SectionHeader from "../../components/SectionHeader.jsx";
import StatCard from "../../components/StatCard.jsx";
import AnalyticsCharts from "../../components/AnalyticsCharts.jsx";

const AdminAnalytics = () => (
  <div>
    <SectionHeader
      title="DIAMOND Analytics"
      description="Financial and operational insights."
      actions={<button className="btn btn-primary">Export (UI)</button>}
    />

    <div className="grid-3">
      <StatCard title="Total Revenue Today" value="₹45,200" pill="↑12%" />
      <StatCard title="Total Orders" value="182" pill="↑5%" />
      <StatCard title="Pending Payments" value="₹12,400" />
      <StatCard title="Online vs Cash" value="62% / 38%" />
      <StatCard title="Delivery Performance" value="94% on-time" />
      <StatCard title="Demand Trend" value="Medium > Large > Small" />
    </div>

    <div style={{ marginTop: 18 }}>
      <AnalyticsCharts />
    </div>
  </div>
);

export default AdminAnalytics;

