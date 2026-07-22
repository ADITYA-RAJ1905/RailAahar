const mongoose = require("mongoose");
const fs = require("fs");

const Train = require("./models/train");

require("dotenv").config();

const mongoose = require("mongoose");
const fs = require("fs");

const Train = require("./models/train");

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.error(err));

async function importData() {

  const exp =
    JSON.parse(
      fs.readFileSync(
        "../dataset/EXP-TRAINS.json",
        "utf8"
      )
    );

  const pass =
    JSON.parse(
      fs.readFileSync(
        "../dataset/PASS-TRAINS.json",
        "utf8"
      )
    );

  const sf =
    JSON.parse(
      fs.readFileSync(
        "../dataset/SF-TRAINS.json",
        "utf8"
      )
    );

  await Train.insertMany([
    ...exp,
    ...pass,
    ...sf
  ]);

  console.log("Imported Successfully");

  process.exit();
}

importData();