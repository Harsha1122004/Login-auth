import React from "react";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";

const Home = () => {
  const handleLogout = async () => {
    await signOut(auth);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Welcome 🎉</h1>
      <p>You are logged in successfully!</p>
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
};

export default Home;
