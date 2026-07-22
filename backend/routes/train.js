const express = require("express");
const router = express.Router();

const Train =
  require("../models/train");

router.get(
  "/:trainNumber",
  async (req, res) => {

    try {

      const train =
        await Train.findOne({
          trainNumber:
            req.params.trainNumber
        });

      res.json(train);

    } catch (error) {

      res.status(500).json({
        message: error.message
      });

    }

  }
);

module.exports = router;