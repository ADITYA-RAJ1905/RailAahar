const express = require("express");
const Razorpay = require("razorpay");

const router = express.Router();
const crypto = require("crypto");

const Food = require("../models/Food");
const Order = require("../models/Order");
const Vendor = require("../models/Vendor");
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET
});

// ✅ Test Route
router.get("/", (req, res) => {
  res.send("Payment Route Working");
});

// ✅ Create Razorpay Order
router.post("/create-order", async (req, res) => {

  try {

    const options = {
      amount: req.body.amount * 100,
      currency: "INR",
      receipt: "receipt_" + Date.now()
    };

    const order = await razorpay.orders.create(options);

    res.json(order);

  } catch (err) {

    console.log(err);

    res.status(500).json({
      message: err.message
    });

  }

});
router.post("/verify", async (req, res) => {
    console.log("========== VERIFY CALLED ==========");
    console.log(req.body);
    try {

        const {

    razorpay_order_id,

    razorpay_payment_id,

    razorpay_signature,

    cart,

    currentUser,

    trainNumber,

    coach,

    seatNumber,

    phoneNumber,

    deliveryType

} = req.body;
        const generatedSignature = crypto

            .createHmac(

                "sha256",

                process.env.RAZORPAY_KEY_SECRET

            )

            .update(

                razorpay_order_id +

                "|" +

                razorpay_payment_id

            )

            .digest("hex");

        if (

            generatedSignature !==

            razorpay_signature

        )
        {

            return res.status(400).json({

                success: false,

                message:

                "Payment Verification Failed"

            });

        }
        const groupedOrders = {};

cart.forEach(item => {

    if (!groupedOrders[item.vendorEmail]) {

        groupedOrders[item.vendorEmail] = [];

    }

    groupedOrders[item.vendorEmail].push(item);

});

for (const vendorEmail in groupedOrders) {

    const vendorItems = groupedOrders[vendorEmail];

    const vendorTotal = vendorItems.reduce(

        (sum, item) =>

            sum + Number(item.price),

        0

    );

    await Order.create({

    customerEmail: currentUser.email,

    vendorEmail,

    trainNumber,

    coach,

    seatNumber,

    phoneNumber,

    deliveryType,

    items: vendorItems,

    total: vendorTotal,

    status: "Pending",

    paymentStatus: "Paid",

    paymentId: razorpay_payment_id,

    createdAt: new Date()

});
}
        

        res.json({

            success: true,

            message:

            "Payment Verified"

        });

    }

    catch(err){

        console.log(err);

        res.status(500).json({

            message: err.message

        });

    }

});
module.exports = router;