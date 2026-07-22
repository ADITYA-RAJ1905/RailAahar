import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword
} from "firebase/auth";

import { auth, provider } from "../firebase";

import axios from "axios";
import api from "../api/api";
function Login() {

  const [role, setRole] = useState("passenger");

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  // =========================
  // Manual Login
  // =========================
  const handleLogin = async () => {

    try {

      setMessage("");

      const result = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      console.log(result.user);
      const user = result.user;

localStorage.setItem(
  "currentUser",
  JSON.stringify({
    email: user.email,
    role: role
  })
);
      if (role === "passenger") {
        navigate("/passenger");
      } else {
        navigate("/vendor");
      }

    } catch (error) {

      console.log(error);

      if (error.code === "auth/user-not-found") {
        setMessage("User does not exist");
      }

      else if (error.code === "auth/wrong-password") {
        setMessage("Incorrect password");
      }
      else if (error.code === "auth/invalid-email") {
        setMessage("Please enter a valid email address");
      }
      else if (error.code === "auth/invalid-credential") {
        setMessage("Invalid email or password");
      }

      else {
        setMessage(error.message);
      }
    }
    
  };

  // =========================
  // Manual Signup
  // =========================
  const handleSignup = async () => {

    try {

      setMessage("");

      const result = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      const user = result.user;

localStorage.setItem(
  "currentUser",
  JSON.stringify({
    email: user.email,
    role: role
  })
);
      await api.post(
        "/api/auth/google-login",
        {
          name: user.email,
          email: user.email,
          role: role,
          photo: ""
        }
      );

      console.log(result.user);

      setMessage("Account created successfully!");

      if (role === "passenger") {
        navigate("/passenger");
      } else {
        navigate("/vendor");
      }

    } catch (error) {

      console.log(error);

      if (error.code === "auth/email-already-in-use") {
        setMessage("User already exists");
      }

      else if (error.code === "auth/weak-password") {
        setMessage("Password should be at least 6 characters");
      }
      else if (error.code === "auth/invalid-email") {
        setMessage("Please enter a valid email address");
      }
      else {
        setMessage(error.message);
      }
    }
   
  };

  // =========================
  // Google Login
  // =========================
  const handleGoogleLogin = async () => {

    try {

      setMessage("");

      const result = await signInWithPopup(auth, provider);

      const user = result.user;

localStorage.setItem(
  "currentUser",
  JSON.stringify({
    email: user.email,
    role: role
  })
);
      await api.post(
        "/api/auth/google-login",
        {
          name: user.displayName,
          email: user.email,
          role: role,
          photo: user.photoURL
        }
      );

      if (role === "passenger") {
        navigate("/passenger");
      } else {
        navigate("/vendor");
      }

    } catch (error) {
      if (error.code === "auth/invalid-email") {
        setMessage("Please enter a valid email address");
      }
      console.log(error);

      setMessage(error.message);
    }
    
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 px-4">

      <div className="bg-white shadow-2xl rounded-3xl w-full max-w-5xl grid md:grid-cols-2 overflow-hidden">

        {/* Left Side */}
        <div className="bg-[#0B3C5D] text-white p-12 flex flex-col justify-center">

          <h1 className="text-5xl font-black leading-tight">
            Welcome to RailAhaar
          </h1>

          <p className="mt-6 text-slate-200 text-lg">
            Smart railway food ordering platform for passengers and vendors.
          </p>

        </div>

        {/* Right Side */}
        <div className="p-10 md:p-14">

          <h2 className="text-4xl font-black text-slate-800">
            Login
          </h2>

          <div className="mt-8 space-y-5">

            {/* Error / Success Message */}
            {message && (
              <p className="text-center font-medium text-red-500">
                {message}
              </p>
            )}

            {/* Email */}
            <input
              type="email"
              placeholder="Enter Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-slate-300 rounded-2xl px-5 py-4 outline-none focus:border-[#0B3C5D]"
            />

            {/* Password */}
            <input
              type="password"
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-slate-300 rounded-2xl px-5 py-4 outline-none focus:border-[#0B3C5D]"
            />

            {/* Role */}
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full border border-slate-300 rounded-2xl px-5 py-4 outline-none focus:border-[#0B3C5D]"
            >
              <option value="passenger">Passenger</option>
              <option value="vendor">Vendor</option>
            </select>

            {/* Login Button */}
            <button
              onClick={handleLogin}
              className="w-full bg-[#FFC857] hover:brightness-105 transition py-4 rounded-2xl font-bold text-lg"
            >
              Login
            </button>

            {/* Signup Button */}
            <button
              onClick={handleSignup}
              className="w-full bg-[#0B3C5D] text-white py-4 rounded-2xl font-bold text-lg"
            >
              Sign Up
            </button>

            {/* Google Login */}
            <button
              onClick={handleGoogleLogin}
              className="w-full border border-slate-300 py-4 rounded-2xl font-semibold mt-4 hover:bg-slate-50 transition"
            >
              Continue with Google
            </button>

          </div>

        </div>
      </div>
    </div>
  );
}

export default Login;