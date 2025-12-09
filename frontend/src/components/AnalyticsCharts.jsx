import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell
} from "recharts";
import { analyticsData } from "../data/mockData.js";

const colors = ["#4f46e5", "#6366f1", "#10b981", "#f59e0b"];

const AnalyticsCharts = () => (
  <div className="grid-3" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" }}>
    <div className="panel-card fade-card">
      <h3>Daily Revenue</h3>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={analyticsData.dailyRevenue}>
          <XAxis dataKey="day" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="value" fill="#4f46e5" radius={[10, 10, 4, 4]} />
        </BarChart>
      </ResponsiveContainer>
    </div>

    <div className="panel-card fade-card">
      <h3>Monthly Revenue</h3>
      <ResponsiveContainer width="100%" height={220}>
        <LineChart data={analyticsData.monthlyRevenue}>
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="value" stroke="#6366f1" strokeWidth={3} dot={{ r: 4 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>

    <div className="panel-card fade-card">
      <h3>Cylinder Demand</h3>
      <ResponsiveContainer width="100%" height={220}>
        <PieChart>
          <Pie data={analyticsData.cylinderDemand} dataKey="value" outerRadius={80} label>
            {analyticsData.cylinderDemand.map((entry, idx) => (
              <Cell key={entry.type} fill={colors[idx % colors.length]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  </div>
);

export default AnalyticsCharts;

