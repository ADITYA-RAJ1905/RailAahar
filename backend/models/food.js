const mongoose = require("mongoose");

const foodSchema = new mongoose.Schema({
  id: Number,

  vendorEmail: String,
  outletName: String,

platformNumber: String,
quantity: {
    type: Number,
    default: 0
  },
phoneNumber: String,
  name: String,
  price: String,
  image: String,
  station: String,
  category: String,
  deliveryType: String
});

module.exports = mongoose.model("Food", foodSchema);