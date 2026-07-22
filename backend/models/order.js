const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  customerEmail: String,
  items: Array,
  total: Number,
  trainNumber: String,
coach: String,
seatNumber: String,
deliveryType: String,
phoneNumber: String,
vendorEmail: String,
deliveryConfirmed: {
  type: Boolean,
  default: false
},
  status: {
    type: String,
    default: "Pending"
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Order", orderSchema);