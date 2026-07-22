import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import api from "../api/api";
const CATEGORY_COLORS = {
  "Veg":       { bg: "#f0fdf4", color: "#15803d", border: "#bbf7d0", dot: "#22c55e" },
  "Non-Veg":   { bg: "#fef2f2", color: "#b91c1c", border: "#fecaca", dot: "#ef4444" },
  "Snacks":    { bg: "#fffbeb", color: "#b45309", border: "#fde68a", dot: "#f59e0b" },
  "Beverages": { bg: "#eff6ff", color: "#1d4ed8", border: "#bfdbfe", dot: "#3b82f6" },
  "Desserts":  { bg: "#fdf4ff", color: "#7e22ce", border: "#e9d5ff", dot: "#a855f7" },
};

function Cart() {
  const navigate = useNavigate();
  const currentUser = JSON.parse(localStorage.getItem("currentUser")) || {};
  const cartKey = currentUser.email ? `cart_${currentUser.email}` : "cart_guest";

  const [cart, setCart] = useState(JSON.parse(localStorage.getItem(cartKey)) || []);
  const [trainNumber, setTrainNumber] = useState("");
  const [coach, setCoach] = useState("");
  const [seatNumber, setSeatNumber] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [deliveryType, setDeliveryType] = useState("Seat Delivery");
  const [placing, setPlacing] = useState(false);
  const [removingIndex, setRemovingIndex] = useState(null);

  const removeItem = (indexToRemove) => {
    setRemovingIndex(indexToRemove);
    setTimeout(() => {
      const updatedCart = cart.filter((_, i) => i !== indexToRemove);
      setCart(updatedCart);
      localStorage.setItem(cartKey, JSON.stringify(updatedCart));
      setRemovingIndex(null);
    }, 280);
  };

  const clearCart = () => {
    setCart([]);
    localStorage.setItem(cartKey, JSON.stringify([]));
  };

  const total = cart.reduce((sum, item) => sum + Number(item.price), 0);

  // Group items by vendor for display
  const grouped = cart.reduce((acc, item, idx) => {
    const key = item.vendorEmail || "unknown";
    if (!acc[key]) acc[key] = { outletName: item.outletName, station: item.station, items: [] };
    acc[key].items.push({ ...item, _idx: idx });
    return acc;
  }, {});

  const placeOrder = async () => {
    if (!trainNumber || !coach || !seatNumber || !phoneNumber) {
      alert("Please fill all delivery details");
      return;
    }
    setPlacing(true);
    try {
      const groupedOrders = {};
      cart.forEach((item) => {
        if (!groupedOrders[item.vendorEmail]) groupedOrders[item.vendorEmail] = [];
        groupedOrders[item.vendorEmail].push(item);
      });

      for (const vendorEmail in groupedOrders) {
        const vendorItems = groupedOrders[vendorEmail];
        const vendorTotal = vendorItems.reduce((sum, item) => sum + Number(item.price), 0);
        await api.post("/api/orders/add", {
          customerEmail: currentUser.email,
          vendorEmail,
          trainNumber,
          coach,
          seatNumber,
          phoneNumber,
          deliveryType,
          items: vendorItems,
          total: vendorTotal,
          status: "Pending",
          createdAt: new Date().toLocaleString(),
        });
      }

      localStorage.setItem(cartKey, JSON.stringify([]));
      setCart([]);
      alert("Orders Placed Successfully!");
    } catch (error) {
      console.log(error);
      alert("Failed to place order");
    } finally {
      setPlacing(false);
    }
  };

  const inputStyle = {
    border: "1.5px solid #e2e8f0",
    borderRadius: "10px",
    padding: "12px 16px",
    fontSize: "14px",
    fontFamily: "'DM Sans', sans-serif",
    color: "#1a2332",
    outline: "none",
    background: "#fafbfc",
    width: "100%",
    transition: "border-color 0.2s, background 0.2s",
  };

  const deliveryIcons = {
    "Seat Delivery": "💺",
    "Train Gate Delivery": "🚪",
    "Platform Pickup": "🏃",
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@400;500;600;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #f0f2f5; font-family: 'DM Sans', sans-serif; }
        input:focus, select:focus { border-color: #1a4f7a !important; background: #fff !important; box-shadow: 0 0 0 3px rgba(26,79,122,0.08); }
        select { appearance: none; background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%237a8899' d='M6 8L1 3h10z'/%3E%3C/svg%3E"); background-repeat: no-repeat; background-position: right 14px center; cursor: pointer; }
        @keyframes popIn { from { opacity:0; transform:scale(0.96) translateY(8px); } to { opacity:1; transform:scale(1) translateY(0); } }
        @keyframes fadeOut { from { opacity:1; transform:scale(1); } to { opacity:0; transform:scale(0.94) translateX(20px); } }
        .cart-item { animation: popIn 0.28s cubic-bezier(.4,0,.2,1); }
        .cart-item.removing { animation: fadeOut 0.28s cubic-bezier(.4,0,.2,1) forwards; }
        .remove-btn:hover { background: #dc2626 !important; }
        .place-btn:hover:not(:disabled) { background: #d97706 !important; transform: translateY(-1px); box-shadow: 0 6px 20px rgba(245,158,11,0.35) !important; }
        .place-btn:disabled { opacity: 0.6; cursor: not-allowed; }
        .nav-btn:hover { background: rgba(255,255,255,0.18) !important; }
        .back-btn:hover { background: #f1f5f9 !important; }
        .clear-btn:hover { background: #fef2f2 !important; color: #dc2626 !important; border-color: #fecaca !important; }
      `}</style>

      <div style={{ minHeight: "100vh", background: "#f0f2f5" }}>

        {/* Navbar */}
        <nav style={{
          background: "linear-gradient(95deg, #1a2e45 0%, #0f1e2e 100%)",
          padding: "0 40px", height: "68px",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          boxShadow: "0 4px 24px rgba(0,0,0,0.18)",
          position: "sticky", top: 0, zIndex: 100,
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div style={{
              width: "36px", height: "36px", borderRadius: "10px",
              background: "linear-gradient(135deg, #3b82f6, #1d4ed8)",
              display: "flex", alignItems: "center", justifyContent: "center", fontSize: "18px",
            }}>🚂</div>
            <span style={{ color: "#fff", fontFamily: "'DM Serif Display', serif", fontSize: "22px", letterSpacing: "-0.3px" }}>
              RailAahar
            </span>
          </div>
          <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
            {currentUser.email && (
              <div style={{ background: "rgba(255,255,255,0.08)", borderRadius: "20px", padding: "6px 14px", color: "#8aadcc", fontSize: "13px", fontWeight: "600" }}>
                👤 {currentUser.email.split("@")[0]}
              </div>
            )}
            <button onClick={() => navigate("/passenger")} className="nav-btn" style={{
              background: "rgba(255,255,255,0.12)", color: "#fff",
              border: "1px solid rgba(255,255,255,0.15)", borderRadius: "10px",
              padding: "9px 20px", fontWeight: "600", fontSize: "14px",
              cursor: "pointer", fontFamily: "'DM Sans', sans-serif", transition: "background 0.18s",
            }}>← Back to Menu</button>
          </div>
        </nav>

        <div style={{ maxWidth: "960px", margin: "0 auto", padding: "36px 40px" }}>

          {/* Page header */}
          <div style={{ marginBottom: "28px" }}>
            <h1 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "40px", color: "#1a2332", letterSpacing: "-0.8px", marginBottom: "6px" }}>
              Your Cart 🛒
            </h1>
            <p style={{ color: "#7a8899", fontSize: "15px" }}>
              {cart.length === 0 ? "Nothing here yet" : `${cart.length} item${cart.length !== 1 ? "s" : ""} from ${Object.keys(grouped).length} vendor${Object.keys(grouped).length !== 1 ? "s" : ""}`}
            </p>
          </div>

          {cart.length === 0 ? (
            /* Empty state */
            <div style={{
              background: "#fff", borderRadius: "24px",
              padding: "80px 40px", textAlign: "center",
              boxShadow: "0 2px 16px rgba(0,0,0,0.06)",
            }}>
              <div style={{ fontSize: "64px", marginBottom: "20px" }}>🍽️</div>
              <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "28px", color: "#1a2332", marginBottom: "10px" }}>
                Your cart is empty
              </h2>
              <p style={{ color: "#7a8899", fontSize: "15px", marginBottom: "28px" }}>
                Search for a train and add some delicious food to get started.
              </p>
              <button onClick={() => navigate("/passenger")} style={{
                background: "#1a2e45", color: "#fff",
                border: "none", borderRadius: "12px",
                padding: "13px 28px", fontWeight: "700",
                fontSize: "15px", cursor: "pointer",
                fontFamily: "'DM Sans', sans-serif",
              }}>
                Browse Food →
              </button>
            </div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: "24px", alignItems: "start" }}>

              {/* LEFT — Cart items grouped by vendor */}
              <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                {Object.entries(grouped).map(([vendorEmail, group]) => (
                  <div key={vendorEmail} style={{
                    background: "#fff", borderRadius: "20px",
                    overflow: "hidden", boxShadow: "0 2px 12px rgba(0,0,0,0.07)",
                  }}>
                    {/* Vendor header */}
                    <div style={{
                      background: "linear-gradient(95deg, #1a2e45, #1a4f7a)",
                      padding: "14px 22px",
                      display: "flex", alignItems: "center", gap: "10px",
                    }}>
                      <span style={{ fontSize: "18px" }}>🏪</span>
                      <div>
                        <div style={{ color: "#fff", fontWeight: "700", fontSize: "15px" }}>
                          {group.outletName || vendorEmail}
                        </div>
                        <div style={{ color: "#8aadcc", fontSize: "12px" }}>📍 {group.station}</div>
                      </div>
                    </div>

                    {/* Items */}
                    <div style={{ padding: "8px 0" }}>
                      {group.items.map((item) => {
                        const cc = CATEGORY_COLORS[item.category] || CATEGORY_COLORS["Snacks"];
                        const isRemoving = removingIndex === item._idx;
                        return (
                          <div key={item._idx} className={`cart-item${isRemoving ? " removing" : ""}`} style={{
                            display: "flex", alignItems: "center", gap: "16px",
                            padding: "14px 22px",
                            borderBottom: "1px solid #f1f5f9",
                          }}>
                            <img
                              src={item.image} alt={item.name}
                              style={{ width: "72px", height: "72px", objectFit: "cover", borderRadius: "12px", flexShrink: 0 }}
                            />
                            <div style={{ flex: 1, minWidth: 0 }}>
                              <h3 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "18px", color: "#1a2332", marginBottom: "5px" }}>
                                {item.name}
                              </h3>
                              {item.category && (
                                <span style={{
                                  background: cc.bg, color: cc.color,
                                  border: `1px solid ${cc.border}`,
                                  borderRadius: "20px", padding: "2px 10px",
                                  fontSize: "11px", fontWeight: "700",
                                  display: "inline-flex", alignItems: "center", gap: "4px",
                                }}>
                                  <span style={{ width: "5px", height: "5px", borderRadius: "50%", background: cc.dot, display: "inline-block" }} />
                                  {item.category}
                                </span>
                              )}
                            </div>
                            <div style={{ display: "flex", alignItems: "center", gap: "16px", flexShrink: 0 }}>
                              <span style={{ fontFamily: "'DM Serif Display', serif", fontSize: "22px", color: "#1a4f7a", fontWeight: "400" }}>
                                ₹{item.price}
                              </span>
                              <button
                                onClick={() => removeItem(item._idx)}
                                className="remove-btn"
                                style={{
                                  background: "#fef2f2", color: "#ef4444",
                                  border: "1.5px solid #fecaca",
                                  borderRadius: "8px", padding: "7px 14px",
                                  fontWeight: "700", fontSize: "13px",
                                  cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
                                  transition: "background 0.18s, color 0.18s",
                                }}
                              >
                                Remove
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}

                {/* Clear cart */}
                <div style={{ display: "flex", justifyContent: "flex-end" }}>
                  <button onClick={clearCart} className="clear-btn" style={{
                    background: "#fff", color: "#7a8899",
                    border: "1.5px solid #e2e8f0",
                    borderRadius: "10px", padding: "9px 20px",
                    fontWeight: "600", fontSize: "13px",
                    cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
                    transition: "all 0.18s",
                  }}>
                    🗑️ Clear Cart
                  </button>
                </div>
              </div>

              {/* RIGHT — Delivery details + order summary */}
              <div style={{ display: "flex", flexDirection: "column", gap: "20px", position: "sticky", top: "88px" }}>

                {/* Delivery details */}
                <div style={{
                  background: "#fff", borderRadius: "20px",
                  padding: "24px", boxShadow: "0 2px 12px rgba(0,0,0,0.07)",
                }}>
                  <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "20px", color: "#1a2332", marginBottom: "18px" }}>
                    Delivery Details
                  </h2>

                  <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                    {[
                      { placeholder: "Phone Number", value: phoneNumber, setter: setPhoneNumber, type: "tel", icon: "📱" },
                      { placeholder: "Train Number", value: trainNumber, setter: setTrainNumber, type: "text", icon: "🚂" },
                      { placeholder: "Coach (e.g. B2, S3)", value: coach, setter: setCoach, type: "text", icon: "🚃" },
                      { placeholder: "Seat Number", value: seatNumber, setter: setSeatNumber, type: "text", icon: "💺" },
                    ].map(({ placeholder, value, setter, type, icon }) => (
                      <div key={placeholder} style={{ position: "relative" }}>
                        <span style={{
                          position: "absolute", left: "13px", top: "50%", transform: "translateY(-50%)",
                          fontSize: "15px", pointerEvents: "none",
                        }}>{icon}</span>
                        <input
                          type={type}
                          placeholder={placeholder}
                          value={value}
                          onChange={e => setter(e.target.value)}
                          style={{ ...inputStyle, paddingLeft: "38px" }}
                        />
                      </div>
                    ))}

                    {/* Delivery type */}
                    <div style={{ position: "relative" }}>
                      <span style={{
                        position: "absolute", left: "13px", top: "50%", transform: "translateY(-50%)",
                        fontSize: "15px", pointerEvents: "none",
                      }}>
                        {deliveryIcons[deliveryType]}
                      </span>
                      <select
                        value={deliveryType}
                        onChange={e => setDeliveryType(e.target.value)}
                        style={{ ...inputStyle, paddingLeft: "38px" }}
                      >
                        <option value="Seat Delivery">Seat Delivery</option>
                        <option value="Train Gate Delivery">Train Gate Delivery</option>
                        <option value="Platform Pickup">Platform Pickup</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Order summary */}
                <div style={{
                  background: "#fff", borderRadius: "20px",
                  padding: "24px", boxShadow: "0 2px 12px rgba(0,0,0,0.07)",
                }}>
                  <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "20px", color: "#1a2332", marginBottom: "18px" }}>
                    Order Summary
                  </h2>

                  <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginBottom: "16px" }}>
                    {cart.map((item, i) => (
                      <div key={i} style={{ display: "flex", justifyContent: "space-between", fontSize: "14px", color: "#4a5568" }}>
                        <span style={{ flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", marginRight: "12px" }}>
                          {item.name}
                        </span>
                        <span style={{ fontWeight: "600", flexShrink: 0 }}>₹{item.price}</span>
                      </div>
                    ))}
                  </div>

                  <div style={{ borderTop: "1.5px solid #e2e8f0", paddingTop: "16px", display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
                    <span style={{ fontFamily: "'DM Serif Display', serif", fontSize: "20px", color: "#1a2332" }}>Total</span>
                    <span style={{ fontFamily: "'DM Serif Display', serif", fontSize: "26px", color: "#1a4f7a" }}>₹{total}</span>
                  </div>
                    
                  <button
                    onClick={() => navigate("/checkout")}
                    disabled={placing}
                    className="place-btn"
                    style={{
                      background: "#f59e0b", color: "#1a2332",
                      border: "none", borderRadius: "12px",
                      padding: "14px", fontWeight: "700",
                      fontSize: "15px", cursor: "pointer",
                      fontFamily: "'DM Sans', sans-serif",
                      width: "100%",
                      display: "flex", alignItems: "center", justifyContent: "center", gap: "8px",
                      boxShadow: "0 4px 14px rgba(245,158,11,0.25)",
                      transition: "all 0.18s",
                    }}
                  >
                    {placing ? (
                      <>
                        <span style={{ animation: "spin 1s linear infinite", display: "inline-block" }}>⟳</span>
                        Placing Order…
                      </>
                    ) : (
                      <>🎉 Place Order — ₹{total}</>
                    )}
                  </button>
                </div>

              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default Cart;