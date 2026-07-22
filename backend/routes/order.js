const express = require("express");
const router = express.Router();

const Order = require("../models/Order");
const Food = require("../models/Food");
router.post("/add", async (req, res) => {

  try {

    console.log("REQ BODY:");
    console.log(req.body);

    // ---------- CHECK STOCK ----------

    for (const item of req.body.items) {

      const food = await Food.findById(item._id);

      if (!food) {

        return res.status(404).json({
          message: `${item.name} not found`
        });

      }

      if (food.quantity <= 0) {

        return res.status(400).json({
          message: `${food.name} is Out Of Stock`
        });

      }

    }

    // ---------- DECREASE STOCK ----------

    for (const item of req.body.items) {

      await Food.findByIdAndUpdate(

        item._id,

        {
          $inc: {
            quantity: -1
          }
        }

      );

    }

    // ---------- CREATE ORDER ----------

    const order = new Order(req.body);

    await order.save();

    res.status(201).json(order);

  }

  catch (error) {

    console.log(error);

    res.status(500).json({
      message: error.message
    });

  }

});

router.get("/", async (req, res) => {

  try {

    const orders = await Order.find();

    res.json(orders);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});
router.put("/:id", async (req, res) => {

  try {

    const order =
      await Order.findByIdAndUpdate(
        req.params.id,
        {
          status: req.body.status
        },
        {
          new: true
        }
      );

    res.json(order);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});
router.put(
  "/confirm/:id",
  async (req, res) => {

    try {

      const order =
        await Order.findByIdAndUpdate(
          req.params.id,
          {
            deliveryConfirmed: true
          },
          {
            new: true
          }
        );

      res.json(order);

    } catch (error) {

      res.status(500).json({
        message: error.message
      });

    }

  }
);
module.exports = router;