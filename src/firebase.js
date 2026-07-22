import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCnjMOqBq7-e_oQv3oj163FpMnncvf7V9s",
  authDomain: "railaahar-d3577.firebaseapp.com",
  projectId: "railaahar-d3577",
  storageBucket: "railaahar-d3577.firebasestorage.app",
  messagingSenderId: "282220924899",
  appId: "1:282220924899:web:d25f7765a35f0122e29ad6",
  measurementId: "G-S861XLXS9E"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export const provider = new GoogleAuthProvider();