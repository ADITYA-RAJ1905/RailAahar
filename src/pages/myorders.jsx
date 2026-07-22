import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import api from "../api/api";
const STATUS_STYLES = {
  "Pending":   { bg: "#fffbeb", color: "#b45309", border: "#fde68a", dot: "#f59e0b", icon: "⏳" },
  "Accepted":  { bg: "#eff6ff", color: "#1d4ed8", border: "#bfdbfe", dot: "#3b82f6", icon: "✅" },
  "Preparing": { bg: "#fdf4ff", color: "#7e22ce", border: "#e9d5ff", dot: "#a855f7", icon: "👨‍🍳" },
  "On the Way":{ bg: "#f0fdf4", color: "#15803d", border: "#bbf7d0", dot: "#22c55e", icon: "🚴" },
  "Delivered": { bg: "#f0fdf4", color: "#15803d", border: "#bbf7d0", dot: "#22c55e", icon: "📦" },
};

const CATEGORY_COLORS = {
  "Veg":       { bg: "#f0fdf4", color: "#15803d", border: "#bbf7d0", dot: "#22c55e" },
  "Non-Veg":   { bg: "#fef2f2", color: "#b91c1c", border: "#fecaca", dot: "#ef4444" },
  "Snacks":    { bg: "#fffbeb", color: "#b45309", border: "#fde68a", dot: "#f59e0b" },
  "Beverages": { bg: "#eff6ff", color: "#1d4ed8", border: "#bfdbfe", dot: "#3b82f6" },
  "Desserts":  { bg: "#fdf4ff", color: "#7e22ce", border: "#e9d5ff", dot: "#a855f7" },
};

export default function MyOrders() {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedOrder, setExpandedOrder] = useState(null);

  const currentUser = JSON.parse(localStorage.getItem("currentUser")) || {};

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await api.get("/api/orders");
        const myOrders = response.data.filter(o => o.customerEmail === currentUser.email);
        // Most recent first
        setOrders(myOrders.reverse());
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  const confirmDelivery = async (orderId) => {
    try {
      await api.put(`/api/orders/confirm/${orderId}`);
      setOrders(orders.map(o => o._id === orderId ? { ...o, deliveryConfirmed: true } : o));
    } catch (error) {
      console.log(error);
    }
  };

  const activeOrders = orders.filter(o => !o.deliveryConfirmed);
  const completedOrders = orders.filter(o => o.deliveryConfirmed);

  const OrderCard = ({ order, isCompleted }) => {
    const ss = STATUS_STYLES[order.status] || STATUS_STYLES["Pending"];
    const isExpanded = expandedOrder === order._id;

    return (
      <div style={{
        background: "#fff",
        borderRadius: "20px",
        overflow: "hidden",
        boxShadow: "0 2px 12px rgba(0,0,0,0.07)",
        border: isCompleted ? "1.5px solid #bbf7d0" : "1.5px solid #e2e8f0",
        transition: "box-shadow 0.2s",
      }}>
        {/* Card header */}
        <div style={{
          background: isCompleted
            ? "linear-gradient(95deg, #14532d, #15803d)"
            : "linear-gradient(95deg, #1a2e45, #1a4f7a)",
          padding: "16px 22px",
          display: "flex", alignItems: "center", justifyContent: "space-between",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div style={{
              background: "rgba(255,255,255,0.15)", borderRadius: "10px",
              padding: "8px 12px", fontWeight: "800", fontSize: "13px",
              color: "#fff", fontFamily: "'DM Sans', sans-serif",
              letterSpacing: "0.04em",
            }}>
              #{order._id.slice(-6).toUpperCase()}
            </div>
            <div>
              <div style={{ color: "#fff", fontWeight: "700", fontSize: "15px" }}>
                {order.outletName || order.vendorEmail}
              </div>
              <div style={{ color: "#8aadcc", fontSize: "12px" }}>
                🚂 {order.trainNumber} &nbsp;·&nbsp; 🚃 {order.coach} &nbsp;·&nbsp; 💺 {order.seatNumber}
              </div>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            {isCompleted ? (
              <span style={{
                background: "rgba(255,255,255,0.15)", color: "#fff",
                borderRadius: "20px", padding: "5px 14px",
                fontSize: "12px", fontWeight: "700",
              }}>✓ Delivered</span>
            ) : (
              <span style={{
                background: ss.bg, color: ss.color,
                border: `1px solid ${ss.border}`,
                borderRadius: "20px", padding: "5px 12px",
                fontSize: "12px", fontWeight: "700",
                display: "inline-flex", alignItems: "center", gap: "5px",
              }}>
                <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: ss.dot, display: "inline-block" }} />
                {ss.icon} {order.status}
              </span>
            )}
            <button
              onClick={() => setExpandedOrder(isExpanded ? null : order._id)}
              style={{
                background: "rgba(255,255,255,0.12)", color: "#fff",
                border: "1px solid rgba(255,255,255,0.2)",
                borderRadius: "8px", padding: "6px 12px",
                fontSize: "12px", fontWeight: "600",
                cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
                transition: "background 0.18s",
              }}
            >
              {isExpanded ? "Hide ▲" : "Details ▼"}
            </button>
          </div>
        </div>

        {/* Summary row */}
        <div style={{
          padding: "16px 22px",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          borderBottom: isExpanded ? "1px solid #f1f5f9" : "none",
        }}>
          <div style={{ display: "flex", gap: "20px" }}>
            <div>
              <div style={{ fontSize: "11px", color: "#7a8899", fontWeight: "700", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: "2px" }}>Items</div>
              <div style={{ fontSize: "15px", color: "#1a2332", fontWeight: "600" }}>{order.items?.length || 0} item{order.items?.length !== 1 ? "s" : ""}</div>
            </div>
            <div>
              <div style={{ fontSize: "11px", color: "#7a8899", fontWeight: "700", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: "2px" }}>Delivery</div>
              <div style={{ fontSize: "15px", color: "#1a2332", fontWeight: "600" }}>{order.deliveryType || "Seat Delivery"}</div>
            </div>
            <div>
              <div style={{ fontSize: "11px", color: "#7a8899", fontWeight: "700", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: "2px" }}>Ordered</div>
              <div style={{ fontSize: "15px", color: "#1a2332", fontWeight: "600" }}>{order.createdAt}</div>
            </div>
          </div>
          <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: "26px", color: "#1a4f7a" }}>
            ₹{order.total}
          </div>
        </div>

        {/* Expanded items */}
        {isExpanded && (
          <div style={{ padding: "16px 22px", background: "#fafbfc" }}>
            <div style={{ fontSize: "12px", fontWeight: "700", color: "#7a8899", textTransform: "uppercase", letterSpacing: "0.07em", marginBottom: "12px" }}>
              Order Items
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {order.items?.map((item, i) => {
                const cc = CATEGORY_COLORS[item.category] || CATEGORY_COLORS["Snacks"];
                return (
                  <div key={i} style={{
                    display: "flex", alignItems: "center", gap: "14px",
                    background: "#fff", borderRadius: "12px", padding: "12px 16px",
                    border: "1px solid #e2e8f0",
                  }}>
                    {item.image && (
                      <img src={item.image} alt={item.name}
                        style={{ width: "52px", height: "52px", objectFit: "cover", borderRadius: "8px", flexShrink: 0 }} />
                    )}
                    <div style={{ flex: 1 }}>
                      <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: "16px", color: "#1a2332", marginBottom: "4px" }}>
                        {item.name}
                      </div>
                      {item.category && (
                        <span style={{
                          background: cc.bg, color: cc.color, border: `1px solid ${cc.border}`,
                          borderRadius: "20px", padding: "2px 9px",
                          fontSize: "10px", fontWeight: "700",
                          display: "inline-flex", alignItems: "center", gap: "4px",
                        }}>
                          <span style={{ width: "4px", height: "4px", borderRadius: "50%", background: cc.dot, display: "inline-block" }} />
                          {item.category}
                        </span>
                      )}
                    </div>
                    <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: "18px", color: "#1a4f7a" }}>
                      ₹{item.price}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Confirm delivery button */}
            {order.status === "Delivered" && !order.deliveryConfirmed && (
              <div style={{
                marginTop: "16px", padding: "16px",
                background: "#f0fdf4", borderRadius: "12px",
                border: "1.5px solid #bbf7d0",
                display: "flex", alignItems: "center", justifyContent: "space-between",
              }}>
                <div>
                  <div style={{ fontWeight: "700", fontSize: "14px", color: "#14532d", marginBottom: "2px" }}>Food delivered?</div>
                  <div style={{ fontSize: "13px", color: "#15803d" }}>Confirm to complete this order</div>
                </div>
                <button
                  onClick={() => confirmDelivery(order._id)}
                  style={{
                    background: "#22c55e", color: "#fff",
                    border: "none", borderRadius: "10px",
                    padding: "10px 22px", fontWeight: "700",
                    fontSize: "14px", cursor: "pointer",
                    fontFamily: "'DM Sans', sans-serif",
                    boxShadow: "0 4px 12px rgba(34,197,94,0.3)",
                  }}
                >
                  ✓ Yes, Delivered!
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@400;500;600;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #f0f2f5; font-family: 'DM Sans', sans-serif; }
        .nav-btn:hover { background: rgba(255,255,255,0.18) !important; }
        @keyframes popIn { from { opacity:0; transform:translateY(10px); } to { opacity:1; transform:translateY(0); } }
        .order-card { animation: popIn 0.3s cubic-bezier(.4,0,.2,1) both; }
        @keyframes spin { to { transform: rotate(360deg); } }
        .spinner { animation: spin 0.9s linear infinite; display: inline-block; }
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
            <button onClick={() => navigate("/cart")} className="nav-btn" style={{
              background: "#f59e0b", color: "#1a2332",
              border: "none", borderRadius: "10px",
              padding: "9px 20px", fontWeight: "700", fontSize: "14px",
              cursor: "pointer", fontFamily: "'DM Sans', sans-serif", transition: "background 0.18s",
            }}>🛒 Cart</button>
          </div>
        </nav>

        <div style={{ maxWidth: "860px", margin: "0 auto", padding: "36px 40px" }}>

          {/* Page header */}
          <div style={{ marginBottom: "32px" }}>
            <h1 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "40px", color: "#1a2332", letterSpacing: "-0.8px", marginBottom: "6px" }}>
              My Orders
            </h1>
            <p style={{ color: "#7a8899", fontSize: "15px" }}>
              {loading ? "Loading your orders…" : `${activeOrders.length} active · ${completedOrders.length} completed`}
            </p>
          </div>

          {loading ? (
            <div style={{ textAlign: "center", padding: "80px", color: "#7a8899" }}>
              <div className="spinner" style={{ fontSize: "36px", marginBottom: "16px" }}>⟳</div>
              <p style={{ fontSize: "15px" }}>Fetching your orders…</p>
            </div>
          ) : orders.length === 0 ? (
            <div style={{
              background: "#fff", borderRadius: "24px", padding: "80px 40px",
              textAlign: "center", boxShadow: "0 2px 16px rgba(0,0,0,0.06)",
            }}>
              <div style={{ fontSize: "64px", marginBottom: "20px" }}>🍽️</div>
              <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "28px", color: "#1a2332", marginBottom: "10px" }}>
                No orders yet
              </h2>
              <p style={{ color: "#7a8899", fontSize: "15px", marginBottom: "28px" }}>
                Search for a train and order food to your seat!
              </p>
              <button onClick={() => navigate("/passenger")} style={{
                background: "#1a2e45", color: "#fff", border: "none",
                borderRadius: "12px", padding: "13px 28px",
                fontWeight: "700", fontSize: "15px", cursor: "pointer",
                fontFamily: "'DM Sans', sans-serif",
              }}>
                Browse Food →
              </button>
            </div>
          ) : (
            <>
              {/* Active orders */}
              {activeOrders.length > 0 && (
                <div style={{ marginBottom: "40px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px" }}>
                    <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "26px", color: "#1a2332" }}>
                      Active Orders
                    </h2>
                    <span style={{
                      background: "#fffbeb", color: "#b45309",
                      border: "1px solid #fde68a",
                      borderRadius: "20px", padding: "3px 12px",
                      fontSize: "13px", fontWeight: "700",
                    }}>
                      {activeOrders.length} in progress
                    </span>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                    {activeOrders.map((order, i) => (
                      <div key={order._id} className="order-card" style={{ animationDelay: `${i * 0.06}s` }}>
                        <OrderCard order={order} isCompleted={false} />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Completed orders */}
              {completedOrders.length > 0 && (
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px" }}>
                    <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "26px", color: "#1a2332" }}>
                      Order History
                    </h2>
                    <span style={{
                      background: "#f0fdf4", color: "#15803d",
                      border: "1px solid #bbf7d0",
                      borderRadius: "20px", padding: "3px 12px",
                      fontSize: "13px", fontWeight: "700",
                    }}>
                      {completedOrders.length} completed
                    </span>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                    {completedOrders.map((order, i) => (
                      <div key={order._id} className="order-card" style={{ animationDelay: `${i * 0.06}s` }}>
                        <OrderCard order={order} isCompleted={true} />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </>
  );
}