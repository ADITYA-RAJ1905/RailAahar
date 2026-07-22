const mongoose = require("mongoose");

const trainSchema = new mongoose.Schema({

  trainNumber: String,

  trainName: String,

  route: String,

  trainRoute: Array

});

module.exports =
  mongoose.model(
    "Train",
    trainSchema
  );