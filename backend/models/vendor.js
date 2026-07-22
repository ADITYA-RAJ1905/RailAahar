const mongoose = require("mongoose");

const vendorSchema = new mongoose.Schema({

  email: String,

  outletName: String,

  stationName: String,

  platformNumber: String,

  shopNumber: String,

  phoneNumber: String

});

module.exports =
  mongoose.models.Vendor ||
  mongoose.model(
    "Vendor",
    vendorSchema
  );