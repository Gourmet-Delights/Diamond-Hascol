import { Routes, Route, Navigate } from "react-router-dom";
import BaseLayout from "./layouts/BaseLayout.jsx";
import AdminDashboard from "./pages/admin/AdminDashboard.jsx";
import AdminCustomers from "./pages/admin/AdminCustomers.jsx";
import AdminOrders from "./pages/admin/AdminOrders.jsx";
import AdminDelivery from "./pages/admin/AdminDelivery.jsx";
import AdminAnalytics from "./pages/admin/AdminAnalytics.jsx";
import AdminSettings from "./pages/admin/AdminSettings.jsx";
import AdminLogin from "./pages/admin/AdminLogin.jsx";
import UserLogin from "./pages/user/UserLogin.jsx";
import UserSignup from "./pages/user/UserSignup.jsx";
import UserDashboard from "./pages/user/UserDashboard.jsx";
import UserBookOrder from "./pages/user/UserBookOrder.jsx";
import UserTrackOrder from "./pages/user/UserTrackOrder.jsx";
import UserOrders from "./pages/user/UserOrders.jsx";
import UserProfile from "./pages/user/UserProfile.jsx";
import DeliveryLogin from "./pages/delivery/DeliveryLogin.jsx";
import DeliveryDashboard from "./pages/delivery/DeliveryDashboard.jsx";
import DeliveryProfile from "./pages/delivery/DeliveryProfile.jsx";
import Landing from "./pages/Landing.jsx";

const App = () => (
  <Routes>
    <Route path="/" element={<Landing />} />

    <Route path="/admin/login" element={<AdminLogin />} />
    <Route
      path="/admin"
      element={<BaseLayout role="admin" title="Admin Console" />}
    >
      <Route index element={<Navigate to="dashboard" replace />} />
      <Route path="dashboard" element={<AdminDashboard />} />
      <Route path="customers" element={<AdminCustomers />} />
      <Route path="orders" element={<AdminOrders />} />
      <Route path="delivery" element={<AdminDelivery />} />
      <Route path="analytics" element={<AdminAnalytics />} />
      <Route path="settings" element={<AdminSettings />} />
    </Route>

    <Route path="/user/login" element={<UserLogin />} />
    <Route path="/user/signup" element={<UserSignup />} />
    <Route path="/user" element={<BaseLayout role="user" title="User Portal" />}>
      <Route index element={<Navigate to="dashboard" replace />} />
      <Route path="dashboard" element={<UserDashboard />} />
      <Route path="book" element={<UserBookOrder />} />
      <Route path="track" element={<UserTrackOrder />} />
      <Route path="orders" element={<UserOrders />} />
      <Route path="profile" element={<UserProfile />} />
    </Route>

    <Route path="/delivery/login" element={<DeliveryLogin />} />
    <Route path="/delivery" element={<BaseLayout role="delivery" title="Delivery Panel" />}>
      <Route index element={<Navigate to="tasks" replace />} />
      <Route path="tasks" element={<DeliveryDashboard />} />
      <Route path="profile" element={<DeliveryProfile />} />
    </Route>

    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
);

export default App;

