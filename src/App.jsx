import React from "react";
import Navbar from "./components/Navbar";
import Home from "./components/Homepage";

export default function App() {
  return (
    <div className="bg-[#0E0E0E] text-white min-h-screen font-sans">
      <Navbar />
      <Home />
    </div>
  );
}
