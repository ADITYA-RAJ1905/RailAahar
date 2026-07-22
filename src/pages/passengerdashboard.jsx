import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import api from "../api/api";
const CATEGORY_COLORS = {
  "Veg":       { bg: "#f0fdf4", color: "#15803d", border: "#bbf7d0", dot: "#22c55e" },
  "Non-Veg":   { bg: "#fef2f2", color: "#b91c1c", border: "#fecaca", dot: "#ef4444" },
  "Snacks":    { bg: "#fffbeb", color: "#b45309", border: "#fde68a", dot: "#f59e0b" },
  "Beverages": { bg: "#eff6ff", color: "#1d4ed8", border: "#bfdbfe", dot: "#3b82f6" },
  "Desserts":  { bg: "#fdf4ff", color: "#7e22ce", border: "#e9d5ff", dot: "#a855f7" },
};

export default function PassengerDashboard() {
  const [trainNumber, setTrainNumber] = useState("");
  const [cart, setCart] = useState([]);
  const [trainData, setTrainData] = useState(null);
  const [foods, setFoods] = useState([]);
  const [searching, setSearching] = useState(false);
  const [addedId, setAddedId] = useState(null);
  const [activeCategory, setActiveCategory] = useState("All");
  const navigate = useNavigate();
  const [
  selectedStation,
  setSelectedStation
] = useState("");

const [
  selectedVendor,
  setSelectedVendor
] = useState(null);
  const stations = ["New Delhi", "Ghaziabad", "Kanpur", "Lucknow", "Prayagraj"];

  const currentUser = JSON.parse(localStorage.getItem("currentUser")) || {};

  useEffect(() => {
    const fetchFoods = async () => {
      try {
        const response = await api.get("/api/foods");
        setFoods(response.data);
      } catch (error) { console.log(error); }
    };
    fetchFoods();

    const cartKey = `cart_${currentUser.email}`;
    const existing = JSON.parse(localStorage.getItem(cartKey)) || [];
    setCart(existing);
  }, []);
  const searchTrain = async () => {
    if (!trainNumber.trim()) return;
    setSearching(true);
    try {
      const response = await api.get(`/api/trains/${trainNumber}`);
      setTrainData(response.data);
    } catch (error) {
      alert("Train not found");
    } finally {
      setSearching(false);
    }
  };

  // Foods that belong to the train's route stations (only when a train is searched)
  const routeFoods = trainData
    ? foods.filter(food =>
        trainData.trainRoute.some(station =>
          station.stationName.toLowerCase().includes(food.station.toLowerCase())
        )
      )
    : [];

  // Vendors at the selected station — match in both directions to handle partial names
  const stationVendors = selectedStation
    ? routeFoods.filter(food => {
        const s = selectedStation.toLowerCase();
        const f = food.station.toLowerCase();
        return s.includes(f) || f.includes(s);
      })
    : [];

  const uniqueVendors = [
    ...new Map(
      stationVendors.map(vendor => [vendor.vendorEmail, vendor])
    ).values()
  ];

  // Vendor's food items when a vendor is selected
  const vendorFoods = selectedVendor
    ? routeFoods.filter(food => food.vendorEmail === selectedVendor)
    : [];

  const categories = ["All", ...Array.from(new Set(routeFoods.map(f => f.category).filter(Boolean)))];

  // Food grid always shows full route foods (filtered by category); vendor selection doesn't hide them
  const sourceFoods = routeFoods;

  const displayedFoods = activeCategory === "All"
    ? sourceFoods
    : sourceFoods.filter(f => f.category === activeCategory);

  const addToCart = (food) => {
    if (!currentUser?.email) { alert("Please login first"); return; }
    const cartKey = `cart_${currentUser.email}`;
    const existingCart = JSON.parse(localStorage.getItem(cartKey)) || [];
    const cartItem = {

    _id: food._id,

    id: food.id,

    vendorEmail: food.vendorEmail,

    outletName: food.outletName,

    station: food.station,

    name: food.name,

    price: food.price,

    quantity: food.quantity,

    category: food.category

};
    const updatedCart = [...existingCart, cartItem];
    localStorage.setItem(cartKey, JSON.stringify(updatedCart));
    setCart(updatedCart);
    setAddedId(food.id);
    setTimeout(() => setAddedId(null), 1500);
  };

  const inputStyle = {
    border: "1.5px solid #e2e8f0",
    borderRadius: "10px",
    padding: "13px 18px",
    fontSize: "15px",
    fontFamily: "'DM Sans', sans-serif",
    color: "#1a2332",
    outline: "none",
    background: "#fafbfc",
    transition: "border-color 0.2s",
    flex: 1,
  };


  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@400;500;600;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #f0f2f5; font-family: 'DM Sans', sans-serif; }
        input:focus { border-color: #1a4f7a !important; background: #fff !important; }
        .food-card { transition: transform 0.22s cubic-bezier(.4,0,.2,1), box-shadow 0.22s; }
        .food-card:hover { transform: translateY(-5px); box-shadow: 0 12px 32px rgba(0,0,0,0.13) !important; }
        .add-btn { transition: background 0.18s, transform 0.15s; }
        .add-btn:hover { transform: scale(1.04); }
        .nav-btn { transition: background 0.18s, transform 0.15s; }
        .nav-btn:hover { transform: scale(1.03); }
        .station-pill { transition: background 0.18s, transform 0.15s, color 0.18s; }
        .station-pill:hover { background: #1a2e45 !important; color: #fff !important; transform: translateY(-2px); }
        .cat-pill { transition: all 0.18s; cursor: pointer; }
        .cat-pill:hover { opacity: 0.85; }
        .search-btn { transition: background 0.18s; }
        .search-btn:hover { background: #163d5c !important; }
        @keyframes popIn { from { opacity:0; transform:scale(0.92) translateY(10px); } to { opacity:1; transform:scale(1) translateY(0); } }
        .pop-in { animation: popIn 0.3s cubic-bezier(.4,0,.2,1); }
      `}</style>

      <div style={{ minHeight: "100vh", background: "#f0f2f5" }}>

        {/* Navbar */}
        <nav style={{
          background: "linear-gradient(95deg, #1a2e45 0%, #0f1e2e 100%)",
          padding: "0 40px",
          height: "68px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          boxShadow: "0 4px 24px rgba(0,0,0,0.18)",
          position: "sticky", top: 0, zIndex: 100,
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div style={{
              width: "36px", height: "36px", borderRadius: "10px",
              background: "linear-gradient(135deg, #3b82f6, #1d4ed8)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "18px",
            }}>🚂</div>
            <span style={{
              color: "#fff", fontFamily: "'DM Serif Display', serif",
              fontSize: "22px", letterSpacing: "-0.3px",
            }}>RailAahar</span>
          </div>

          <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
            {currentUser.email && (
              <div style={{
                background: "rgba(255,255,255,0.08)", borderRadius: "20px",
                padding: "6px 14px", color: "#8aadcc", fontSize: "13px", fontWeight: "600",
              }}>
                👤 {currentUser.email.split("@")[0]}
              </div>
            )}
            <button
              onClick={() => navigate("/myorders")}
              className="nav-btn"
              style={{
                background: "rgba(255,255,255,0.12)", color: "#fff",
                border: "1px solid rgba(255,255,255,0.15)",
                borderRadius: "10px", padding: "9px 20px",
                fontWeight: "600", fontSize: "14px", cursor: "pointer",
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              My Orders
            </button>
            <button
              onClick={() => navigate("/cart")}
              className="nav-btn"
              style={{
                background: "#f59e0b", color: "#1a2332",
                border: "none", borderRadius: "10px",
                padding: "9px 20px", fontWeight: "700",
                fontSize: "14px", cursor: "pointer",
                fontFamily: "'DM Sans', sans-serif",
                display: "flex", alignItems: "center", gap: "7px",
              }}
            >
              🛒 Cart
              {cart.length > 0 && (
                <span style={{
                  background: "#1a2332", color: "#fff",
                  borderRadius: "50%", width: "20px", height: "20px",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "11px", fontWeight: "800",
                }}>{cart.length}</span>
              )}
            </button>
          </div>
        </nav>

        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "36px 40px" }}>

          {/* Hero welcome */}
          <div style={{
            background: "linear-gradient(115deg, #1a2e45 0%, #1a4f7a 100%)",
            borderRadius: "24px",
            padding: "40px 48px",
            marginBottom: "32px",
            position: "relative",
            overflow: "hidden",
          }}>
            <div style={{
              position: "absolute", right: "-20px", top: "-30px",
              fontSize: "120px", opacity: "0.06", transform: "rotate(-15deg)",
              userSelect: "none",
            }}>🚂</div>
            <h2 style={{
              fontFamily: "'DM Serif Display', serif",
              fontSize: "36px", color: "#fff",
              fontWeight: "400", letterSpacing: "-0.8px", marginBottom: "8px",
            }}>
              Welcome back{currentUser.email ? `, ${currentUser.email.split("@")[0]}` : ""}! 👋
            </h2>
            <p style={{ color: "#8aadcc", fontSize: "16px", maxWidth: "480px" }}>
              Order fresh food from local vendors at upcoming stations — delivered right to your seat.
            </p>

            <div style={{ display: "flex", gap: "20px", marginTop: "28px" }}>
              {[
                { icon: "🍽️", label: "Items Available", value: foods.length },
                { icon: "🚉", label: "Stations", value: stations.length },
                { icon: "🛒", label: "In Cart", value: cart.length },
              ].map(({ icon, label, value }) => (
                <div key={label} style={{
                  background: "rgba(255,255,255,0.08)",
                  borderRadius: "14px", padding: "16px 22px",
                  border: "1px solid rgba(255,255,255,0.1)",
                  minWidth: "120px",
                }}>
                  <div style={{ fontSize: "22px", marginBottom: "6px" }}>{icon}</div>
                  <div style={{ color: "#fff", fontWeight: "800", fontSize: "22px", fontFamily: "'DM Serif Display', serif" }}>{value}</div>
                  <div style={{ color: "#5a7a9a", fontSize: "12px", fontWeight: "600", letterSpacing: "0.06em", textTransform: "uppercase" }}>{label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Train Search */}
          <div style={{
            background: "#fff", borderRadius: "20px",
            padding: "32px", boxShadow: "0 2px 16px rgba(0,0,0,0.06)",
            marginBottom: "28px",
          }}>
            <h3 style={{
              fontFamily: "'DM Serif Display', serif",
              fontSize: "22px", color: "#1a2332", marginBottom: "6px",
            }}>Find Your Train</h3>
            <p style={{ color: "#7a8899", fontSize: "14px", marginBottom: "20px" }}>
              Enter your train number to see food available at upcoming stops
            </p>

            <div style={{ display: "flex", gap: "12px" }}>
              <input
                type="text"
                placeholder="e.g. 12017"
                value={trainNumber}
                onChange={e => setTrainNumber(e.target.value)}
                onKeyDown={e => e.key === "Enter" && searchTrain()}
                style={inputStyle}
              />
              <button
                onClick={searchTrain}
                className="search-btn"
                style={{
                  background: "#1a2e45", color: "#fff",
                  border: "none", borderRadius: "10px",
                  padding: "13px 28px", fontWeight: "700",
                  fontSize: "15px", cursor: "pointer",
                  fontFamily: "'DM Sans', sans-serif",
                  display: "flex", alignItems: "center", gap: "8px",
                  whiteSpace: "nowrap",
                }}
              >
                {searching ? (
                  <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <span style={{ animation: "spin 1s linear infinite", display: "inline-block" }}>⟳</span> Searching…
                  </span>
                ) : "🔍 Search Train"}
              </button>
            </div>

            {trainData && (
              <div className="pop-in" style={{
                marginTop: "20px",
                background: "#f8fafc",
                borderRadius: "14px",
                padding: "20px 24px",
                border: "1.5px solid #e2e8f0",
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "14px" }}>
                  <div style={{
                    background: "#1a2e45", color: "#fff",
                    borderRadius: "10px", padding: "8px 14px",
                    fontWeight: "800", fontSize: "14px",
                  }}>🚂 {trainNumber}</div>
                  <div>
                    <div style={{ fontWeight: "800", fontSize: "17px", color: "#1a2332" }}>{trainData.trainName}</div>
                    <div style={{ fontSize: "13px", color: "#7a8899" }}>{trainData.route}</div>
                  </div>
                </div>
                <div style={{ fontSize: "12px", fontWeight: "700", color: "#7a8899", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "10px" }}>Route Stops</div>
                <div
  style={{
    display: "flex",
    flexWrap: "wrap",
    gap: "8px"
  }}
>

  {trainData.trainRoute.map(
    (station, i) => (

      <button

        key={i}

        onClick={() => {

          setSelectedStation(
            station.stationName
          );

          setSelectedVendor(
            null
          );

        }}

        style={{
          background:
            selectedStation ===
            station.stationName

              ? "#dbeafe"

              : "#fff",

          border:
            "1.5px solid #e2e8f0",

          borderRadius:
            "20px",

          padding:
            "5px 14px",

          fontSize:
            "13px",

          fontWeight:
            "600",

          color:
            "#374151",

          cursor:
            "pointer"
        }}

      >

        {i + 1 <
          trainData.trainRoute.length && (

          <span
            style={{
              color:
                "#cbd5e1",

              marginRight:
                "4px"
            }}
          >
            ◉
          </span>

        )}

        {station.stationName}

      </button>

    )
  )}

</div>
              </div>
            )}
          </div>

          {/* Station Vendors Panel — appears when a station is clicked */}
          {selectedStation && (
            <div className="pop-in" style={{
              background: "#fff",
              borderRadius: "20px",
              padding: "28px 32px",
              marginBottom: "28px",
              boxShadow: "0 2px 16px rgba(0,0,0,0.07)",
              border: "1.5px solid #e2e8f0",
            }}>
              {/* Panel header */}
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "20px" }}>
                <div>
                  <h3 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "22px", color: "#1a2332", marginBottom: "4px" }}>
                    🏪 Vendors at {selectedStation}
                  </h3>
                  <p style={{ color: "#7a8899", fontSize: "13px" }}>
                    {uniqueVendors.length} vendor{uniqueVendors.length !== 1 ? "s" : ""} available · click one to see their menu
                  </p>
                </div>
                {selectedVendor && (
                  <button
                    onClick={() => setSelectedVendor(null)}
                    style={{
                      background: "#f1f5f9", border: "1.5px solid #e2e8f0",
                      borderRadius: "8px", padding: "7px 14px",
                      fontSize: "13px", fontWeight: "600", cursor: "pointer",
                      color: "#1a4f7a", fontFamily: "'DM Sans', sans-serif",
                    }}
                  >
                    ← All Vendors
                  </button>
                )}
              </div>

              {uniqueVendors.length === 0 ? (
                <p style={{ color: "#7a8899", fontSize: "14px" }}>No vendors found at this station.</p>
              ) : (
                <>
                  {/* Vendor cards */}
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginBottom: selectedVendor ? "28px" : "0" }}>
                    {uniqueVendors.map((vendor, index) => {
                      const isSelected = selectedVendor === vendor.vendorEmail;
                      return (
                        <button
                          key={index}
                          onClick={() => setSelectedVendor(isSelected ? null : vendor.vendorEmail)}
                          style={{
                            background: isSelected ? "#1a2e45" : "#f8fafc",
                            color: isSelected ? "#fff" : "#1a2332",
                            border: isSelected ? "2px solid #1a2e45" : "1.5px solid #e2e8f0",
                            borderRadius: "14px", padding: "14px 20px",
                            textAlign: "left", cursor: "pointer",
                            fontFamily: "'DM Sans', sans-serif",
                            minWidth: "180px",
                            transition: "all 0.18s",
                          }}
                        >
                          <div style={{ fontWeight: "700", fontSize: "15px", marginBottom: "4px" }}>
                            🏪 {vendor.outletName || vendor.vendorEmail}
                          </div>
                          <div style={{ fontSize: "12px", opacity: 0.65 }}>
                            📍 {vendor.station}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Vendor's menu — shown inline when a vendor is selected */}
                  {selectedVendor && (
                    <div className="pop-in">
                      <div style={{
                        borderTop: "1.5px solid #e2e8f0",
                        paddingTop: "24px",
                        marginBottom: "16px",
                      }}>
                        <h4 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "19px", color: "#1a2332", marginBottom: "4px" }}>
                          Menu — {uniqueVendors.find(v => v.vendorEmail === selectedVendor)?.outletName || selectedVendor}
                        </h4>
                        <p style={{ color: "#7a8899", fontSize: "13px" }}>{vendorFoods.length} item{vendorFoods.length !== 1 ? "s" : ""}</p>
                      </div>

                      {vendorFoods.length === 0 ? (
                        <p style={{ color: "#7a8899", fontSize: "14px" }}>No items listed for this vendor.</p>
                      ) : (
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px" }}>
                          {vendorFoods.map((food, idx) => {
                            const cc = CATEGORY_COLORS[food.category] || CATEGORY_COLORS["Snacks"];
                            const isAdded = addedId === food.id;
                            return (
                              <div key={idx} className="food-card" style={{
                                background: "#f8fafc", borderRadius: "16px",
                                overflow: "hidden", boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
                                border: "1.5px solid #e2e8f0",
                              }}>
                                <div style={{ position: "relative" }}>
                                  <img src={food.image} alt={food.name}
                                    style={{ height: "150px", width: "100%", objectFit: "cover", display: "block" }} />
                                  {food.category && (
                                    <span style={{
                                      position: "absolute", top: "10px", left: "10px",
                                      background: cc.bg, color: cc.color, border: `1px solid ${cc.border}`,
                                      borderRadius: "20px", padding: "3px 10px",
                                      fontSize: "10px", fontWeight: "700",
                                      display: "flex", alignItems: "center", gap: "4px",
                                    }}>
                                      <span style={{ width: "5px", height: "5px", borderRadius: "50%", background: cc.dot, display: "inline-block" }} />
                                      {food.category}
                                    </span>
                                  )}
                                </div>
                                <div style={{ padding: "14px 16px" }}>
                                  <h4 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "17px", color: "#1a2332", marginBottom: "10px" }}>
                                    {food.name}
                                  </h4>
                                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                                   <span
  style={{
    fontFamily: "'DM Serif Display', serif",
    fontSize: "20px",
    color: "#1a4f7a"
  }}
>
  ₹{food.price}
</span>

{
  food.quantity > 0 ? (

    <p className="text-green-600 font-semibold mt-2">
      Available: {food.quantity}
    </p>

  ) : (

    <p className="text-red-600 font-bold mt-2">
      🔴 Out Of Stock
    </p>

  )
}

<button

  disabled={food.quantity <= 0}

  onClick={() => addToCart(food)}

  className="add-btn"

  style={{

    background:

      food.quantity <= 0

        ? "#9ca3af"

        : isAdded

        ? "#22c55e"

        : "#f59e0b",

    color:

      food.quantity <= 0

        ? "#ffffff"

        : isAdded

        ? "#ffffff"

        : "#1a2332",

    border: "none",

    borderRadius: "8px",

    padding: "7px 16px",

    fontWeight: "700",

    fontSize: "13px",

    cursor:

      food.quantity <= 0

        ? "not-allowed"

        : "pointer",

    fontFamily: "'DM Sans', sans-serif",

    opacity:

      food.quantity <= 0

        ? 0.7

        : 1

  }}

>

  {

    food.quantity <= 0

      ? "Out Of Stock"

      : isAdded

      ? "✓ Added!"

      : "+ Add"

  }

</button>
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  )}
                </>
              )}
            </div>
          )}
          {/* Food Section */}
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "20px" }}>
              <div>
                <h3 style={{
                  fontFamily: "'DM Serif Display', serif",
                  fontSize: "28px", color: "#1a2332", marginBottom: "4px",
                }}>
                  {trainData ? "All Food on Your Route" : "All Food Items"}
                </h3>
                <p style={{ color: "#7a8899", fontSize: "14px" }}>
                  {displayedFoods.length} item{displayedFoods.length !== 1 ? "s" : ""} found
                </p>
              </div>
            </div>

            {/* Category Filter Pills */}
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "24px" }}>
              {categories.map(cat => {
                const isActive = cat === activeCategory;
                const cc = cat !== "All" ? CATEGORY_COLORS[cat] : null;
                return (
                  <button
                    key={cat}
                    className="cat-pill"
                    onClick={() => setActiveCategory(cat)}
                    style={{
                      padding: "7px 18px",
                      borderRadius: "20px",
                      border: isActive ? "none" : "1.5px solid #e2e8f0",
                      background: isActive ? "#1a2e45" : "#fff",
                      color: isActive ? "#fff" : "#4a5568",
                      fontWeight: "600",
                      fontSize: "13px",
                      fontFamily: "'DM Sans', sans-serif",
                      cursor: "pointer",
                      display: "flex", alignItems: "center", gap: "6px",
                    }}
                  >
                    {cc && <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: cc.dot, display: "inline-block" }} />}
                    {cat}
                  </button>
                );
              })}
            </div>

            {displayedFoods.length === 0 ? (
              <div style={{
                background: "#fff", borderRadius: "20px", padding: "64px",
                textAlign: "center", color: "#7a8899",
                boxShadow: "0 2px 16px rgba(0,0,0,0.06)",
              }}>
                <div style={{ fontSize: "48px", marginBottom: "16px" }}>🍽️</div>
                <h4 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "20px", color: "#1a2332", marginBottom: "8px" }}>
                  No items found
                </h4>
                <p style={{ margin: 0 }}>Try a different category or search for another train.</p>
              </div>
            ) : (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px" }}>
                {displayedFoods.map((food, index) => {
                  const cc = CATEGORY_COLORS[food.category] || CATEGORY_COLORS["Snacks"];
                  const isAdded = addedId === food.id;
                  return (
                    <div key={index} className="food-card" style={{
                      background: "#fff",
                      borderRadius: "20px",
                      overflow: "hidden",
                      boxShadow: "0 2px 12px rgba(0,0,0,0.07)",
                    }}>
                      <div style={{ position: "relative" }}>
                        <img
                          src={food.image} alt={food.name}
                          style={{ height: "190px", width: "100%", objectFit: "cover", display: "block" }}
                        />
                        {food.category && (
                          <span style={{
                            position: "absolute", top: "12px", left: "12px",
                            background: cc.bg, color: cc.color,
                            border: `1px solid ${cc.border}`,
                            borderRadius: "20px", padding: "4px 12px",
                            fontSize: "11px", fontWeight: "700",
                            display: "flex", alignItems: "center", gap: "5px",
                          }}>
                            <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: cc.dot, display: "inline-block" }} />
                            {food.category}
                          </span>
                        )}
                        <p className="text-green-600 font-semibold">
Available :
{food.quantity}
</p>
                        {food.deliveryType && (
                          <span style={{
                            position: "absolute", top: "12px", right: "12px",
                            background: "rgba(26,30,45,0.75)",
                            backdropFilter: "blur(6px)",
                            color: "#fff",
                            borderRadius: "20px", padding: "4px 11px",
                            fontSize: "11px", fontWeight: "600",
                          }}>
                            🚚 {food.deliveryType}
                          </span>
                        )}
                      </div>

                      <div style={{ padding: "18px 20px" }}>
                        <h4 style={{
                          fontFamily: "'DM Serif Display', serif",
                          fontSize: "20px", color: "#1a2332",
                          fontWeight: "400", marginBottom: "6px",
                        }}>{food.name}</h4>
                        <div style={{ fontSize: "13px", color: "#7a8899", marginBottom: "14px" }}>
                          📍 {food.station}
                        </div>

                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                          <span style={{
                            fontFamily: "'DM Serif Display', serif",
                            fontSize: "24px", color: "#1a4f7a",
                          }}>₹{food.price}</span>

                          <button

  disabled={food.quantity <= 0}

  onClick={() => addToCart(food)}

  className="add-btn"

  style={{
    background:
      food.quantity <= 0
        ? "#9ca3af"
        : isAdded
        ? "#22c55e"
        : "#f59e0b",

    color:
      food.quantity <= 0
        ? "#fff"
        : isAdded
        ? "#fff"
        : "#1a2332",

    border: "none",

    borderRadius: "10px",

    padding: "9px 20px",

    fontWeight: "700",

    fontSize: "14px",

    cursor:
      food.quantity <= 0
        ? "not-allowed"
        : "pointer",

    fontFamily: "'DM Sans', sans-serif",

    display: "flex",

    alignItems: "center",

    gap: "6px",

    minWidth: "100px",

    justifyContent: "center",

    opacity:
      food.quantity <= 0
        ? 0.7
        : 1
  }}

>

{
  food.quantity <= 0
    ? "Out Of Stock"
    : isAdded
    ? "✓ Added!"
    : "+ Add"
}

</button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

        </div>
      </div>
    </>
  );
}