require("dotenv").config();
const authRoutes = require("./routes/auth");
const foodRoutes = require("./routes/food");
const express = require("express");
const mongoose = require("mongoose");
const orderRoutes = require("./routes/order");
const cors = require("cors");
require("dotenv").config();
const trainRoutes =
require("./routes/train");
const app = express();
const vendorRoutes =
require("./routes/vendor");
app.use(cors());
app.use(express.json({
  limit: "50mb"
}));
app.use(
  "/api/vendor",
  vendorRoutes
);
app.use(express.urlencoded({
  extended: true,
  limit: "50mb"
}));
app.use("/api/orders", orderRoutes);
app.use(
  "/api/trains",
  trainRoutes
);
app.use("/api/auth", authRoutes);
app.use("/api/foods", foodRoutes);
const paymentRoutes = require("./routes/payment");

app.use("/api/payment", paymentRoutes);
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log(err));

app.get("/", (req, res) => {
  res.send("Backend Running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});