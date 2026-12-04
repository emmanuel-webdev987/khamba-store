import { BrowserRouter, Routes, Route } from "react-router-dom";
import DashboardLayout from "./layout/DashboardLayout";
import Dashboard1 from "./pages/Dashboard1";
import Dashboard2 from "./pages/Dashboard2";
import Dashboard3 from "./pages/Dashboard3";
import Orders from "./pages/Orders";
import Products from "./pages/Products";
import Categories from "./pages/Categories";
import Inventory from "./pages/Inventory";
import Customers from "./pages/Customers";
import Reviews from "./pages/Reviews";
import Discounts from "./pages/Discounts";
import Payments from "./pages/Payments";
import Analytics from "./pages/Analytics";
import Shipments from "./pages/Shipments";
import Returns from "./pages/Returns";
import AbandonedCarts from "./pages/AbandonedCarts";
import GiftCards from "./pages/GiftCards";
import Campaigns from "./pages/Campaigns";
import Coupons from "./pages/Coupons";
import EmailMarketing from "./pages/EmailMarketing";
import TeamMembers from "./pages/TeamMembers";
import Roles from "./pages/Roles";
import ActivityLogs from "./pages/ActivityLogs";
import Settings from "./pages/Settings";
import Integrations from "./pages/Integrations";
import Notifications from "./pages/Notifications";
import Help from "./pages/Help";
import Logout from "./pages/Logout";

function App() {
  return (
    <BrowserRouter basename="/khamba-store">
      <Routes>
        <Route path="/login" element={<Logout />} />

        <Route element={<DashboardLayout />}>
          <Route path="/" element={<Dashboard1 />} />
          <Route path="/dashboard2" element={<Dashboard2 />} />
          <Route path="/dashboard3" element={<Dashboard3 />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/products" element={<Products />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/inventory" element={<Inventory />} />
          <Route path="/customers" element={<Customers />} />
          <Route path="/reviews" element={<Reviews />} />
          <Route path="/discounts" element={<Discounts />} />
          <Route path="/payments" element={<Payments />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/shipments" element={<Shipments />} />
          <Route path="/returns" element={<Returns />} />
          <Route path="/abandoned-carts" element={<AbandonedCarts />} />
          <Route path="/gift-cards" element={<GiftCards />} />
          <Route path="/campaigns" element={<Campaigns />} />
          <Route path="/coupons" element={<Coupons />} />
          <Route path="/email" element={<EmailMarketing />} />
          <Route path="/team" element={<TeamMembers />} />
          <Route path="/roles" element={<Roles />} />
          <Route path="/activity" element={<ActivityLogs />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/integrations" element={<Integrations />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/help" element={<Help />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;