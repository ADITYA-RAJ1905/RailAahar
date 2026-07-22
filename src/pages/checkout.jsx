import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useEffect } from "react";
import api from "../api/api";
function Checkout(){
const [trainNumber, setTrainNumber] = useState("");
const [coach, setCoach] = useState("");
const [seatNumber, setSeatNumber] = useState("");
const [phoneNumber, setPhoneNumber] = useState("");
const [deliveryType, setDeliveryType] = useState("Seat Delivery");
useEffect(() => {

  const script = document.createElement("script");

  script.src =
    "https://checkout.razorpay.com/v1/checkout.js";

  script.async = true;

  document.body.appendChild(script);

  return () => {

    document.body.removeChild(script);

  };

}, []);
const navigate = useNavigate();

const handlePayment = async () => {
  if (
    !trainNumber ||
    !coach ||
    !seatNumber ||
    !phoneNumber
) {
    alert("Please fill all delivery details");
    return;
} 
  try {

    const response = await api.post(

      "/api/payment/create-order",

      {
        amount: total
      }

    );

    const order = response.data;

    const options = {

      key: import.meta.env.VITE_RAZORPAY_KEY,

      amount: order.amount,

      currency: order.currency,

      name: "RailAahar",

      description: "Railway Food Order",

      image: "/logo.png",

      order_id: order.id,

      handler: async function (response) {

    try {

        const verify = await api.post(

            "/api/payment/verify",

            {
    razorpay_payment_id:
        response.razorpay_payment_id,

    razorpay_order_id:
        response.razorpay_order_id,

    razorpay_signature:
        response.razorpay_signature,

    cart,

    currentUser,

    trainNumber,

    coach,

    seatNumber,

    phoneNumber,

    deliveryType
}

        );

        console.log(verify.data);
        if (verify.data.success) {

    alert("Payment Successful!");

    localStorage.setItem(
        cartKey,
        JSON.stringify([])
    );

    navigate("/myorders");

}

    }

    catch(err){

        console.log(err);

    }

},

      prefill: {

        email: currentUser.email,

      },

      theme: {

        color: "#0B3C5D"

      }

    };
    
    if (!window.Razorpay) {

  alert("Razorpay SDK failed to load");

  return;

}

const paymentObject =
new window.Razorpay(options);

paymentObject.open();


  }

  catch(err){

    console.log(err);

  }

};
const currentUser =
JSON.parse(
localStorage.getItem("currentUser")
)||{};

const cartKey =
`cart_${currentUser.email}`;

const cart =
JSON.parse(
localStorage.getItem(cartKey)
)||[];

const total =
cart.reduce(
(sum,item)=>
sum+Number(item.price),
0
);
const inputStyle = {
  border: "1.5px solid #e2e8f0",
  borderRadius: "10px",
  padding: "12px 16px",
  fontSize: "14px",
  fontFamily: "'DM Sans', sans-serif",
  color: "#1a2332",
  outline: "none",
  background: "#fafbfc",
  width: "100%"
};

const deliveryIcons = {
  "Seat Delivery": "💺",
  "Train Gate Delivery": "🚪",
  "Platform Pickup": "🏃"
};
return(

<div
style={{
    maxWidth:"900px",
    margin:"40px auto",
    display:"grid",
    gridTemplateColumns:"1fr 380px",
    gap:"30px"
}}
>

<div
style={{
    background:"#fff",
    borderRadius:"18px",
    padding:"25px",
    boxShadow:"0 2px 12px rgba(0,0,0,.08)"
}}
>

<h2
style={{
fontSize:"28px",
fontWeight:"700",
marginBottom:"20px"
}}
>
Delivery Details
</h2>

<div
style={{
display:"flex",
flexDirection:"column",
gap:"15px"
}}
>

<input
placeholder="Phone Number"
value={phoneNumber}
onChange={(e)=>setPhoneNumber(e.target.value)}
style={inputStyle}
/>

<input
placeholder="Train Number"
value={trainNumber}
onChange={(e)=>setTrainNumber(e.target.value)}
style={inputStyle}
/>

<input
placeholder="Coach"
value={coach}
onChange={(e)=>setCoach(e.target.value)}
style={inputStyle}
/>

<input
placeholder="Seat Number"
value={seatNumber}
onChange={(e)=>setSeatNumber(e.target.value)}
style={inputStyle}
/>

<select
value={deliveryType}
onChange={(e)=>setDeliveryType(e.target.value)}
style={inputStyle}
>

<option value="Seat Delivery">
💺 Seat Delivery
</option>

<option value="Train Gate Delivery">
🚪 Train Gate Delivery
</option>

<option value="Platform Pickup">
🏃 Platform Pickup
</option>

</select>

</div>

</div>

<div
style={{
background:"#fff",
borderRadius:"18px",
padding:"25px",
boxShadow:"0 2px 12px rgba(0,0,0,.08)"
}}
>

<h2
style={{
fontSize:"28px",
fontWeight:"700",
marginBottom:"20px"
}}
>
Order Summary
</h2>

{
cart.map((item,i)=>(

<div
key={i}
style={{
display:"flex",
justifyContent:"space-between",
marginBottom:"12px"
}}
>

<span>
{item.name}
</span>

<span>
₹{item.price}
</span>

</div>

))
}

<hr
style={{
margin:"20px 0"
}}
/>

<div
style={{
display:"flex",
justifyContent:"space-between",
fontSize:"24px",
fontWeight:"700"
}}
>

<span>Total</span>

<span>
₹{total}
</span>

</div>

<button

onClick={handlePayment}

style={{
width:"100%",
marginTop:"25px",
background:"#FFC857",
padding:"15px",
border:"none",
borderRadius:"12px",
fontSize:"17px",
fontWeight:"700",
cursor:"pointer"
}}

>

Proceed To Pay

</button>

</div>

</div>
);

}

export default Checkout;