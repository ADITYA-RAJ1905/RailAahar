const express = require("express");
const router = express.Router();

const User = require("../models/user");

router.post("/google-login", async (req, res) => {
  try {

    const { name, email, role, photo } = req.body;

    let user = await User.findOne({ email });

    if (!user) {
      user = new User({
        name,
        email,
        role,
        photo
      });

      await user.save();
    }

    res.status(200).json({
      message: "Login Successful",
      user
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error"
    });
  }
});

module.exports = router;