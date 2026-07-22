const express = require("express");
const router = express.Router();

const Vendor =
require("../models/vendor");

router.post(
  "/save",
  async (req, res) => {

    try {

      const vendor =
        await Vendor.findOneAndUpdate(

          {
            email:
            req.body.email
          },

          req.body,

          {
            upsert: true,
            new: true
          }

        );

      res.json(vendor);

    } catch (error) {

      res.status(500).json({
        message: error.message
      });

    }

  }
);

router.get(
  "/:email",
  async (req, res) => {

    try {

      const vendor =
        await Vendor.findOne({

          email:
          req.params.email

        });

      res.json(vendor);

    } catch (error) {

      res.status(500).json({
        message: error.message
      });

    }

  }
);

module.exports = router;