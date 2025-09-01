// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// Your Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyDPvYEDqD1yk9lbcQqMULqzJeRwvoutMUE",
  authDomain: "login-auth-506c1.firebaseapp.com",
  projectId: "login-auth-506c1",
  storageBucket: "login-auth-506c1.appspot.com", // corrected storage bucket
  messagingSenderId: "995341367221",
  appId: "1:995341367221:web:86e4fc8e02bef3b8ed8bfc",
  measurementId: "G-TQ4LS0H3FD"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// ✅ Auth instance (this is what we use for login/signup)
export const auth = getAuth(app);
