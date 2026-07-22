import { useState, useEffect } from "react";
import axios from "axios";
import api from "../api/api";
const NAV_ITEMS = [
  { id: "profile", label: "Profile", icon: "👤" },
  { id: "menu", label: "Add Item", icon: "🍽️" },
  { id: "orders", label: "Orders", icon: "📦" },
  { id: "catalogue", label: "Menu", icon: "📋" },
];

function StatCard({ icon, label, value, accent }) {
  return (
    <div style={{
      background: "#fff",
      borderRadius: "16px",
      padding: "20px 24px",
      display: "flex",
      alignItems: "center",
      gap: "16px",
      boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
      borderLeft: `4px solid ${accent}`,
    }}>
      <span style={{ fontSize: "28px" }}>{icon}</span>
      <div>
        <div style={{ fontSize: "22px", fontWeight: "800", color: "#1a2332", fontFamily: "'DM Serif Display', serif" }}>{value}</div>
        <div style={{ fontSize: "12px", color: "#7a8899", fontWeight: "600", letterSpacing: "0.08em", textTransform: "uppercase" }}>{label}</div>
      </div>
    </div>
  );
}

function SectionHeader({ title, subtitle }) {
  return (
    <div style={{ marginBottom: "28px" }}>
      <h2 style={{
        fontFamily: "'DM Serif Display', serif",
        fontSize: "28px",
        fontWeight: "400",
        color: "#1a2332",
        margin: 0,
        letterSpacing: "-0.5px",
      }}>{title}</h2>
      {subtitle && <p style={{ margin: "4px 0 0", color: "#7a8899", fontSize: "14px" }}>{subtitle}</p>}
    </div>
  );
}

export default function VendorDashboard() {
  const [activeTab, setActiveTab] = useState("profile");
  const [category, setCategory] = useState("");
  const [orders, setOrders] = useState([]);
  const [foodName, setFoodName] = useState("");
  const [deliveryType, setDeliveryType] = useState("");
  const [price, setPrice] = useState("");
  const [showActiveOrders, setShowActiveOrders] = useState(true);
  const [showCompletedOrders, setShowCompletedOrders] = useState(false);
  const [outletName, setOutletName] = useState("");
  const [platformNumber, setPlatformNumber] = useState("");
  const [shopNumber, setShopNumber] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [vendorProfile, setVendorProfile] = useState(null);
  const [image, setImage] = useState("");
  const [station, setStation] = useState("");
  const [foods, setFoods] = useState([]);
  const [profileSaved, setProfileSaved] = useState(false);
  const [foodAdded, setFoodAdded] = useState(false);
  const [quantity, setQuantity] = useState("");
  const activeOrders = orders.filter(order => !order.deliveryConfirmed);
  const completedOrders = orders.filter(order => order.deliveryConfirmed);

  useEffect(() => {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    const fetchProfile = async () => {
      try {
        const response = await api.get(`/api/vendor/${currentUser.email}`);
        if (response.data) {
          setVendorProfile(response.data);
          setOutletName(response.data.outletName || "");
          setStation(response.data.stationName || "");
          setPlatformNumber(response.data.platformNumber || "");
          setShopNumber(response.data.shopNumber || "");
          setPhoneNumber(response.data.phoneNumber || "");
        }
      } catch (error) { console.log(error); }
    };
    fetchProfile();

    const fetchFoods = async () => {
      try {
            const currentUser =
      JSON.parse(
        localStorage.getItem("currentUser")
      );

    const response =
      await api.get(
        "/api/foods"
      );

    const vendorFoods =
      response.data.filter(
        food =>
          food.vendorEmail ===
          currentUser.email
      );

    setFoods(vendorFoods);
      } catch (error) { console.log(error); }
    };
    fetchFoods();

    const fetchOrders = async () => {
      try {
        const currentUser =
          JSON.parse(
            localStorage.getItem(
              "currentUser"
            )
          );

        const response =
          await api.get(
            "/api/orders"
          );

        const vendorOrders =
          response.data.filter(
            order =>
              order.vendorEmail ===
              currentUser.email
          );

        setOrders(vendorOrders);
      } catch (error) { console.log(error); }
    };
    fetchOrders();
  }, []);

  const addFood = async () => {
    if (!foodName || !price || !image || !station || !category) {
      alert("Please fill all fields");
      return;
    }
    const currentUser =
  JSON.parse(
    localStorage.getItem("currentUser")
  );

    const newFood = {
  id: Date.now(),

  vendorEmail: currentUser.email,

  outletName,

  platformNumber,

  phoneNumber,

  name: foodName,

  price,
  quantity: Number(quantity), 
  image,

  station,

  category,

  deliveryType
};
    const updatedFoods = [...foods, newFood];
    setFoods(updatedFoods);
    await api.post("/api/foods/add", newFood);
    const response = await api.get(
  "/api/foods"
);

const vendorFoods =
  response.data.filter(
    food =>
      food.vendorEmail ===
      currentUser.email
  );

setFoods(vendorFoods);
    setFoodName(""); setPrice(""); setImage("");
    setFoodAdded(true);
    setTimeout(() => setFoodAdded(false), 2500);
  };

  const deleteFood = async (id) => {

  try {

    await api.delete(
      `/api/foods/${id}`
    );

    setFoods(
      foods.filter(
        food => food.id !== id
      )
    );

  } catch(error) {

    console.log(error);

  }

};

  const updateOrderStatus = async (orderId, newStatus) => {
    await api.put(`/api/orders/${orderId}`, { status: newStatus });
    const response = await api.get("/api/orders");
    setOrders(response.data);
  };

  const saveProfile = async () => {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    await api.post("/api/vendor/save", {
      email: currentUser.email, outletName, stationName: station,
      platformNumber, shopNumber, phoneNumber
    });
    setProfileSaved(true);
    setTimeout(() => setProfileSaved(false), 2500);
  };

  const inputStyle = {
    border: "1.5px solid #e2e8f0",
    borderRadius: "10px",
    padding: "12px 16px",
    fontSize: "15px",
    fontFamily: "'DM Sans', sans-serif",
    color: "#1a2332",
    outline: "none",
    width: "100%",
    boxSizing: "border-box",
    background: "#fafbfc",
    transition: "border-color 0.2s",
  };

  const STATUS_COLORS = {
    Pending: { bg: "#fff7ed", color: "#c2410c", border: "#fed7aa" },
    Preparing: { bg: "#eff6ff", color: "#1d4ed8", border: "#bfdbfe" },
    Ready: { bg: "#f0fdf4", color: "#15803d", border: "#bbf7d0" },
    Delivered: { bg: "#f0fdf4", color: "#15803d", border: "#bbf7d0" },
    Cancelled: { bg: "#fef2f2", color: "#b91c1c", border: "#fecaca" },
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@400;500;600;700&display=swap');
        * { box-sizing: border-box; }
        body { margin: 0; background: #f0f2f5; font-family: 'DM Sans', sans-serif; }
        input:focus, select:focus { border-color: #1a4f7a !important; background: #fff !important; }
        .nav-item { transition: all 0.2s; }
        .nav-item:hover { background: rgba(255,255,255,0.12) !important; }
        .nav-item.active { background: rgba(255,255,255,0.18) !important; }
        .food-card:hover { transform: translateY(-3px); box-shadow: 0 8px 24px rgba(0,0,0,0.12) !important; }
        .food-card { transition: transform 0.2s, box-shadow 0.2s; }
        .del-btn:hover { background: #dc2626 !important; }
        .save-btn:hover { background: #163d5c !important; }
        .add-btn:hover { background: #163d5c !important; }
        .toast { animation: slideIn 0.3s ease; }
        @keyframes slideIn { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #c8d0dc; border-radius: 3px; }
      `}</style>

      <div style={{ minHeight: "100vh", display: "flex", background: "#f0f2f5" }}>

        {/* Sidebar */}
        <aside style={{
          width: "240px", minHeight: "100vh",
          background: "linear-gradient(170deg, #1a2e45 0%, #0f1e2e 100%)",
          display: "flex", flexDirection: "column",
          position: "sticky", top: 0, height: "100vh",
          boxShadow: "4px 0 24px rgba(0,0,0,0.15)",
        }}>
          {/* Logo area */}
          <div style={{ padding: "32px 24px 24px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "6px" }}>
              <div style={{
                width: "36px", height: "36px", borderRadius: "10px",
                background: "linear-gradient(135deg, #3b82f6, #1d4ed8)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "18px",
              }}>🚂</div>
              <span style={{ color: "#fff", fontFamily: "'DM Serif Display', serif", fontSize: "18px", letterSpacing: "-0.3px" }}>RailFood</span>
            </div>
            <p style={{ color: "#5a7a9a", fontSize: "11px", fontWeight: "600", letterSpacing: "0.1em", textTransform: "uppercase", margin: 0 }}>Vendor Panel</p>
          </div>

          {/* Nav */}
          <nav style={{ padding: "0 12px", flex: 1 }}>
            {NAV_ITEMS.map(item => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`nav-item${activeTab === item.id ? " active" : ""}`}
                style={{
                  width: "100%", display: "flex", alignItems: "center", gap: "12px",
                  padding: "12px 14px", borderRadius: "10px", border: "none",
                  background: activeTab === item.id ? "rgba(255,255,255,0.18)" : "transparent",
                  color: activeTab === item.id ? "#fff" : "#8aadcc",
                  fontSize: "14px", fontWeight: "600", cursor: "pointer",
                  fontFamily: "'DM Sans', sans-serif", marginBottom: "2px",
                  textAlign: "left",
                  borderLeft: activeTab === item.id ? "3px solid #3b82f6" : "3px solid transparent",
                }}
              >
                <span style={{ fontSize: "18px" }}>{item.icon}</span>
                {item.label}
              </button>
            ))}
          </nav>

          {/* Bottom stats */}
          <div style={{ padding: "20px 16px 28px", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
            <div style={{ background: "rgba(255,255,255,0.06)", borderRadius: "12px", padding: "14px" }}>
              <div style={{ color: "#5a7a9a", fontSize: "11px", fontWeight: "600", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "8px" }}>Today</div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <div style={{ textAlign: "center" }}>
                  <div style={{ color: "#fff", fontSize: "20px", fontWeight: "800" }}>{activeOrders.length}</div>
                  <div style={{ color: "#5a7a9a", fontSize: "10px" }}>Active</div>
                </div>
                <div style={{ textAlign: "center" }}>
                  <div style={{ color: "#4ade80", fontSize: "20px", fontWeight: "800" }}>{completedOrders.length}</div>
                  <div style={{ color: "#5a7a9a", fontSize: "10px" }}>Done</div>
                </div>
                <div style={{ textAlign: "center" }}>
                  <div style={{ color: "#60a5fa", fontSize: "20px", fontWeight: "800" }}>{foods.length}</div>
                  <div style={{ color: "#5a7a9a", fontSize: "10px" }}>Items</div>
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Main content */}
        <main style={{ flex: 1, padding: "36px 40px", overflowY: "auto" }}>

          {/* Top bar */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "32px" }}>
            <div>
              <h1 style={{
                fontFamily: "'DM Serif Display', serif",
                fontSize: "34px", fontWeight: "400",
                color: "#1a2332", margin: 0, letterSpacing: "-0.8px",
              }}>
                {activeTab === "profile" && "Vendor Profile"}
                {activeTab === "menu" && "Add Food Item"}
                {activeTab === "orders" && "Order Management"}
                {activeTab === "catalogue" && "Your Menu"}
              </h1>
              <p style={{ color: "#7a8899", fontSize: "14px", margin: "4px 0 0" }}>
                {activeTab === "profile" && "Manage your outlet details and contact info"}
                {activeTab === "menu" && "Add new items to your railway food menu"}
                {activeTab === "orders" && "Track and update customer orders"}
                {activeTab === "catalogue" && `${foods.length} items listed on your menu`}
              </p>
            </div>
            {outletName && (
              <div style={{
                background: "#fff", borderRadius: "12px", padding: "10px 18px",
                boxShadow: "0 2px 10px rgba(0,0,0,0.07)", display: "flex", alignItems: "center", gap: "10px",
              }}>
                <div style={{
                  width: "36px", height: "36px", borderRadius: "50%",
                  background: "linear-gradient(135deg, #1a4f7a, #3b82f6)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: "#fff", fontWeight: "700", fontSize: "15px",
                }}>
                  {outletName[0]?.toUpperCase()}
                </div>
                <div>
                  <div style={{ fontWeight: "700", fontSize: "14px", color: "#1a2332" }}>{outletName}</div>
                  <div style={{ fontSize: "12px", color: "#7a8899" }}>{station}</div>
                </div>
              </div>
            )}
          </div>

          {/* PROFILE TAB */}
          {activeTab === "profile" && (
            <div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "16px", marginBottom: "32px" }}>
                <StatCard icon="🏪" label="Outlet" value={outletName || "—"} accent="#3b82f6" />
                <StatCard icon="📍" label="Station" value={station || "—"} accent="#f59e0b" />
                <StatCard icon="📞" label="Phone" value={phoneNumber || "—"} accent="#10b981" />
              </div>

              <div style={{ background: "#fff", borderRadius: "20px", padding: "36px", boxShadow: "0 2px 16px rgba(0,0,0,0.06)" }}>
                <SectionHeader title="Outlet Information" subtitle="These details will be shown to customers ordering from you" />

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
                  {[
                    { label: "Outlet Name", placeholder: "e.g. Sharma Ji Ka Dhaba", value: outletName, setter: setOutletName, icon: "🏪" },
                    { label: "Station Name", placeholder: "e.g. New Delhi", value: station, setter: setStation, icon: "🚉" },
                    { label: "Platform Number", placeholder: "e.g. 4", value: platformNumber, setter: setPlatformNumber, icon: "🛤️" },
                    { label: "Shop Number", placeholder: "e.g. A-12", value: shopNumber, setter: setShopNumber, icon: "🔢" },
                  ].map(({ label, placeholder, value, setter, icon }) => (
                    <div key={label}>
                      <label style={{ display: "block", fontWeight: "600", fontSize: "13px", color: "#4a5568", marginBottom: "8px", letterSpacing: "0.03em" }}>
                        {icon} {label}
                      </label>
                      <input
                        type="text" placeholder={placeholder} value={value}
                        onChange={e => setter(e.target.value)}
                        style={inputStyle}
                      />
                    </div>
                  ))}

                  <div>
                    <label style={{ display: "block", fontWeight: "600", fontSize: "13px", color: "#4a5568", marginBottom: "8px" }}>
                      📞 Phone Number
                    </label>
                    <input
                      type="text" placeholder="e.g. +91 98765 43210"
                      value={phoneNumber} onChange={e => setPhoneNumber(e.target.value)}
                      style={inputStyle}
                    />
                  </div>
                </div>

                <div style={{ marginTop: "28px", display: "flex", alignItems: "center", gap: "16px" }}>
                  <button
                    onClick={saveProfile}
                    className="save-btn"
                    style={{
                      background: "#1a2e45", color: "#fff", border: "none",
                      borderRadius: "10px", padding: "13px 32px",
                      fontSize: "15px", fontWeight: "700", cursor: "pointer",
                      fontFamily: "'DM Sans', sans-serif", transition: "background 0.2s",
                    }}
                  >
                    Save Profile
                  </button>
                  {profileSaved && (
                    <span className="toast" style={{
                      background: "#d1fae5", color: "#065f46", padding: "8px 16px",
                      borderRadius: "8px", fontSize: "14px", fontWeight: "600",
                    }}>✓ Profile saved successfully!</span>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* ADD FOOD TAB */}
          {activeTab === "menu" && (
            <div style={{ background: "#fff", borderRadius: "20px", padding: "36px", boxShadow: "0 2px 16px rgba(0,0,0,0.06)" }}>
              <SectionHeader title="New Food Item" subtitle="Fill in the details below to add an item to your menu" />

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "20px" }}>
                {[
                  { label: "Food Name", placeholder: "e.g. Paneer Tikka", value: foodName, setter: setFoodName, type: "text", icon: "🍽️" },
                  { label: "Price (₹)", placeholder: "e.g. 120", value: price, setter: setPrice, type: "number", icon: "💰" },
                ].map(({ label, placeholder, value, setter, type, icon }) => (
                  <div key={label}>
                    <label style={{ display: "block", fontWeight: "600", fontSize: "13px", color: "#4a5568", marginBottom: "8px" }}>
                      {icon} {label}
                    </label>
                    <input
                      type={type} placeholder={placeholder} value={value}
                      onChange={e => setter(e.target.value)}
                      style={inputStyle}
                    />
                  </div>
                ))}

                <div>
                  <label style={{ display: "block", fontWeight: "600", fontSize: "13px", color: "#4a5568", marginBottom: "8px" }}>
                    📷 Food Image
                  </label>
                  <input
                    type="file" accept="image/*" capture="environment"
                    onChange={e => {
                      const file = e.target.files[0];
                      if (!file) return;
                      const reader = new FileReader();
                      reader.onloadend = () => setImage(reader.result);
                      reader.readAsDataURL(file);
                    }}
                    style={{ ...inputStyle, padding: "10px 14px", cursor: "pointer" }}
                  />
                  {image && (
                    <div style={{ marginTop: "10px" }}>
                      <img src={image} alt="Preview" style={{ width: "80px", height: "60px", objectFit: "cover", borderRadius: "8px", border: "2px solid #e2e8f0" }} />
                    </div>
                  )}
                </div>

                <div>
                  <label style={{ display: "block", fontWeight: "600", fontSize: "13px", color: "#4a5568", marginBottom: "8px" }}>
                    🏷️ Category
                  </label>
                  <select value={category} onChange={e => setCategory(e.target.value)} style={inputStyle}>
                    <option value="">Select Category</option>
                    {["Veg", "Non-Veg", "Snacks", "Beverages", "Desserts"].map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
                    <input
    type="number"
    placeholder="Quantity"

    value={quantity}

    onChange={(e)=>
        setQuantity(e.target.value)
    }

    className="..."
/>
                <div>
                  <label style={{ display: "block", fontWeight: "600", fontSize: "13px", color: "#4a5568", marginBottom: "8px" }}>
                    🚚 Delivery Type
                  </label>
                  <select value={deliveryType} onChange={e => setDeliveryType(e.target.value)} style={inputStyle}>
                    <option value="">Select Delivery Type</option>
                    <option value="Seat Delivery">Seat Delivery</option>
                    <option value="Train Gate Delivery">Train Gate Delivery</option>
                    <option value="Platform Pickup">Platform Pickup</option>
                  </select>
                </div>

                <div>
                  <label style={{ display: "block", fontWeight: "600", fontSize: "13px", color: "#4a5568", marginBottom: "8px" }}>
                    🚉 Station
                  </label>
                  <input
                    type="text" placeholder="e.g. Howrah Junction" value={station}
                    onChange={e => setStation(e.target.value)}
                    style={inputStyle}
                  />
                </div>
              </div>

              <div style={{ marginTop: "28px", display: "flex", alignItems: "center", gap: "16px" }}>
                <button
                  onClick={addFood}
                  className="add-btn"
                  style={{
                    background: "#1a2e45", color: "#fff", border: "none",
                    borderRadius: "10px", padding: "13px 32px",
                    fontSize: "15px", fontWeight: "700", cursor: "pointer",
                    fontFamily: "'DM Sans', sans-serif", transition: "background 0.2s",
                    display: "flex", alignItems: "center", gap: "8px",
                  }}
                >
                  <span>+ Add Food Item</span>
                </button>
                {foodAdded && (
                  <span className="toast" style={{
                    background: "#d1fae5", color: "#065f46", padding: "8px 16px",
                    borderRadius: "8px", fontSize: "14px", fontWeight: "600",
                  }}>✓ Item added to menu!</span>
                )}
              </div>
            </div>
          )}

          {/* ORDERS TAB */}
          {activeTab === "orders" && (
            <div>
              {/* Active Orders */}
              <div style={{ marginBottom: "32px" }}>
                <button
                  onClick={() => setShowActiveOrders(!showActiveOrders)}
                  style={{
                    background: "none", border: "none", cursor: "pointer",
                    display: "flex", alignItems: "center", gap: "12px",
                    fontFamily: "'DM Serif Display', serif", fontSize: "24px",
                    color: "#1a2332", marginBottom: "16px", padding: 0,
                  }}
                >
                  <span style={{
                    width: "32px", height: "32px", borderRadius: "8px",
                    background: "#eff6ff", color: "#1d4ed8",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "13px", fontFamily: "'DM Sans', sans-serif", fontWeight: "700",
                  }}>{activeOrders.length}</span>
                  Active Orders
                  <span style={{ fontSize: "16px", color: "#7a8899" }}>{showActiveOrders ? "▾" : "▸"}</span>
                </button>

                {showActiveOrders && (
                  activeOrders.length === 0 ? (
                    <div style={{
                      background: "#fff", borderRadius: "16px", padding: "48px",
                      textAlign: "center", color: "#7a8899", boxShadow: "0 2px 12px rgba(0,0,0,0.05)",
                    }}>
                      <div style={{ fontSize: "40px", marginBottom: "12px" }}>📭</div>
                      <p style={{ margin: 0, fontWeight: "600" }}>No active orders right now</p>
                    </div>
                  ) : (
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                      {activeOrders.map(order => {
                        const sc = STATUS_COLORS[order.status] || STATUS_COLORS.Pending;
                        return (
                          <div key={order._id} style={{
                            background: "#fff", borderRadius: "16px",
                            padding: "24px", boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
                            borderTop: "3px solid #3b82f6",
                          }}>
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "16px" }}>
                              <div>
                                <div style={{ fontWeight: "800", fontSize: "16px", color: "#1a2332" }}>
                                  Order #{order._id.slice(-6)}
                                </div>
                                <div style={{ fontSize: "13px", color: "#7a8899", marginTop: "2px" }}>{order.customerEmail}</div>
                              </div>
                              <span style={{
                                padding: "4px 12px", borderRadius: "20px", fontSize: "12px", fontWeight: "700",
                                background: sc.bg, color: sc.color, border: `1px solid ${sc.border}`,
                              }}>{order.status}</span>
                            </div>

                            <div style={{
                              background: "#f8fafc", borderRadius: "10px", padding: "14px", marginBottom: "14px",
                              display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px",
                            }}>
                              {[
                                ["🚂 Train", order.trainNumber],
                                ["🪑 Coach", order.coach],
                                ["💺 Seat", order.seatNumber],
                                ["📞 Phone", order.phoneNumber],
                                ["🚚 Delivery", order.deliveryType],
                              ].map(([k, v]) => (
                                <div key={k} style={{ fontSize: "13px" }}>
                                  <span style={{ color: "#7a8899" }}>{k}: </span>
                                  <span style={{ fontWeight: "600", color: "#1a2332" }}>{v}</span>
                                </div>
                              ))}
                            </div>

                            <div style={{ marginBottom: "14px" }}>
                              <div style={{ fontWeight: "700", fontSize: "13px", color: "#4a5568", marginBottom: "6px" }}>Items Ordered</div>
                              {order.items.map((item, i) => (
                                <div key={i} style={{
                                  display: "flex", justifyContent: "space-between",
                                  padding: "4px 0", fontSize: "14px", borderBottom: "1px dashed #f0f0f0",
                                }}>
                                  <span style={{ color: "#374151" }}>• {item.name}</span>
                                  <span style={{ fontWeight: "700", color: "#1a2332" }}>₹{item.price}</span>
                                </div>
                              ))}
                              <div style={{
                                display: "flex", justifyContent: "space-between",
                                marginTop: "8px", paddingTop: "8px",
                                borderTop: "2px solid #e2e8f0",
                                fontWeight: "800", fontSize: "15px",
                              }}>
                                <span>Total</span>
                                <span style={{ color: "#1a4f7a" }}>₹{order.total}</span>
                              </div>
                            </div>

                            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                              <select
                                value={order.status}
                                onChange={e => updateOrderStatus(order._id, e.target.value)}
                                style={{ ...inputStyle, width: "auto", fontSize: "13px", padding: "8px 12px", background: "#fff" }}
                              >
                                {["Pending", "Preparing", "Ready", "Delivered", "Cancelled"].map(s => (
                                  <option key={s} value={s}>{s}</option>
                                ))}
                              </select>
                              <div style={{ fontSize: "12px", color: "#a0aec0" }}>
                                {new Date(order.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )
                )}
              </div>

              {/* Completed Orders */}
              <div>
                <button
                  onClick={() => setShowCompletedOrders(!showCompletedOrders)}
                  style={{
                    background: "none", border: "none", cursor: "pointer",
                    display: "flex", alignItems: "center", gap: "12px",
                    fontFamily: "'DM Serif Display', serif", fontSize: "24px",
                    color: "#1a2332", marginBottom: "16px", padding: 0,
                  }}
                >
                  <span style={{
                    width: "32px", height: "32px", borderRadius: "8px",
                    background: "#f0fdf4", color: "#15803d",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "13px", fontFamily: "'DM Sans', sans-serif", fontWeight: "700",
                  }}>{completedOrders.length}</span>
                  Completed Orders
                  <span style={{ fontSize: "16px", color: "#7a8899" }}>{showCompletedOrders ? "▾" : "▸"}</span>
                </button>

                {showCompletedOrders && (
                  completedOrders.length === 0 ? (
                    <div style={{
                      background: "#fff", borderRadius: "16px", padding: "48px",
                      textAlign: "center", color: "#7a8899", boxShadow: "0 2px 12px rgba(0,0,0,0.05)",
                    }}>
                      <div style={{ fontSize: "40px", marginBottom: "12px" }}>✅</div>
                      <p style={{ margin: 0, fontWeight: "600" }}>No completed orders yet</p>
                    </div>
                  ) : (
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "16px" }}>
                      {completedOrders.map(order => (
                        <div key={order._id} style={{
                          background: "#fff", borderRadius: "14px",
                          padding: "20px", boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
                          borderLeft: "3px solid #22c55e",
                        }}>
                          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px" }}>
                            <div style={{ fontWeight: "800", fontSize: "15px", color: "#1a2332" }}>
                              #{order._id.slice(-6)}
                            </div>
                            <span style={{
                              background: "#f0fdf4", color: "#15803d",
                              padding: "3px 10px", borderRadius: "20px",
                              fontSize: "11px", fontWeight: "700", border: "1px solid #bbf7d0",
                            }}>✓ Completed</span>
                          </div>
                          <div style={{ fontSize: "13px", color: "#7a8899", marginBottom: "4px" }}>{order.customerEmail}</div>
                          <div style={{ fontWeight: "800", color: "#1a4f7a", fontSize: "16px" }}>₹{order.total}</div>
                        </div>
                      ))}
                    </div>
                  )
                )}
              </div>
            </div>
          )}

          {/* CATALOGUE TAB */}
          {activeTab === "catalogue" && (
            <div>
              {foods.length === 0 ? (
                <div style={{
                  background: "#fff", borderRadius: "20px", padding: "64px",
                  textAlign: "center", color: "#7a8899", boxShadow: "0 2px 16px rgba(0,0,0,0.06)",
                }}>
                  <div style={{ fontSize: "52px", marginBottom: "16px" }}>🍽️</div>
                  <h3 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "22px", color: "#1a2332", margin: "0 0 8px" }}>Menu is empty</h3>
                  <p style={{ margin: 0 }}>Go to "Add Item" to start adding food to your menu.</p>
                </div>
              ) : (
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px" }}>
                  {foods.map(food => (
                    <div key={food.id} className="food-card" style={{
                      background: "#fff", borderRadius: "18px",
                      overflow: "hidden", boxShadow: "0 2px 12px rgba(0,0,0,0.07)",
                    }}>
                      <div style={{ position: "relative" }}>
                        <img
                          src={food.image} alt={food.name}
                          style={{ height: "180px", width: "100%", objectFit: "cover", display: "block" }}
                        />
                        <div style={{
                          position: "absolute", top: "10px", right: "10px",
                          background: food.category === "Veg" ? "#22c55e" : food.category === "Non-Veg" ? "#ef4444" : "#f59e0b",
                          color: "#fff", padding: "3px 10px", borderRadius: "20px",
                          fontSize: "11px", fontWeight: "700",
                        }}>{food.category}</div>
                      </div>
                      <div style={{ padding: "18px" }}>
                        <h3 style={{
                          fontFamily: "'DM Serif Display', serif",
                          fontSize: "19px", fontWeight: "400", color: "#1a2332",
                          margin: "0 0 6px",
                        }}>{food.name}</h3>
                        <div style={{ fontSize: "13px", color: "#7a8899", marginBottom: "4px" }}>📍 {food.station}</div>
                        {food.deliveryType && (
                          <div style={{ fontSize: "12px", color: "#a0aec0", marginBottom: "14px" }}>🚚 {food.deliveryType}</div>
                        )}
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                          <span style={{
                            fontFamily: "'DM Serif Display', serif",
                            fontSize: "22px", color: "#1a4f7a", fontWeight: "400",
                          }}>₹{food.price}</span>
                          <button
                            onClick={() => deleteFood(food.id)}
                            className="del-btn"
                            style={{
                              background: "#fee2e2", color: "#dc2626", border: "none",
                              borderRadius: "8px", padding: "7px 14px",
                              fontSize: "13px", fontWeight: "700", cursor: "pointer",
                              fontFamily: "'DM Sans', sans-serif", transition: "background 0.2s",
                            }}
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

        </main>
      </div>
    </>
  );
}