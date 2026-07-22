const express = require("express");
const router = express.Router();

const Food = require("../models/food");

router.post("/add", async (req, res) => {

  try {

    const food = new Food(req.body);

    await food.save();

    res.status(201).json(food);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});

router.get("/", async (req, res) => {

  try {

    const foods = await Food.find();

    res.json(foods);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});
router.put("/decrease/:id", async (req, res) => {

  try {

    const { quantity } = req.body;

    const food = await Food.findOneAndUpdate(

      {
        _id: req.params.id,

        quantity: { $gte: quantity }   // only update if enough stock
      },

      {
        $inc: {
          quantity: -quantity
        }
      },

      {
        new: true
      }

    );

    if (!food) {

      return res.status(400).json({
        message: "Insufficient Stock"
      });

    }

    res.json(food);

  }

  catch (err) {

    res.status(500).json({
      message: err.message
    });

  }

});
router.delete("/:id", async (req,res) => {

  try {

    await Food.deleteOne({
      id: req.params.id
    });

    res.json({
      message: "Deleted"
    });

  } catch(error) {

    res.status(500).json({
      message: error.message
    });

  }

});
module.exports = router;