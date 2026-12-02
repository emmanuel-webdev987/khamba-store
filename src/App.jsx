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

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<DashboardLayout />}>
          <Route path="/" element={<Dashboard1 />} />
          <Route path="/dashboard2" element={<Dashboard2 />} />
          <Route path="/dashboard3" element={<Dashboard3 />} />
          <Route path="/orders" element={<Orders/>}/>
        <Route path="/products" element={<Products/>}/>
     <Route path="/categories" element={<Categories/>}/>
      <Route path="/inventory" element={<Inventory/>}/>
       <Route path="/customers" element={<Customers/>}/>
        <Route path="/reviews" element={<Reviews/>}/>
          <Route path="/discounts" element={<Discounts/>}/>
             <Route path="/payments" element={<Payments/>}/>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
export default App;