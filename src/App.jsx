import { BrowserRouter, Routes, Route } from "react-router-dom";
import MyOrders from "./pages/myorders";
import Home from "./pages/home";
import Login from "./pages/login";
import PassengerDashboard from "./pages/passengerdashboard";
import VendorDashboard from "./pages/vendordashboard";
import Cart from "./pages/cart";
import Checkout from "./pages/checkout";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/passenger" element={<PassengerDashboard />} />
        <Route path="/vendor" element={<VendorDashboard />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/myorders" element={<MyOrders />} />
        <Route
path="/checkout"
element={<Checkout/>}
/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;