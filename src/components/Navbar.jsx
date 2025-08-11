import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function Navbar() {
  const menuItems = ["Home", "Educations", "Skills", "Projects", "Blog", "Contact"];
  const [showNavbar, setShowNavbar] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > lastScrollY) {
        setShowNavbar(false); // scrolling down → hide
      } else {
        setShowNavbar(true); // scrolling up → show
      }
      setLastScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <motion.header
      initial={{ y: 0, opacity: 1 }}
      animate={{
        y: showNavbar ? 0 : -100, // slide up when hiding
        opacity: showNavbar ? 1 : 0,
      }}
      transition={{ duration: 0.4, ease: "easeInOut" }}
      className="fixed top-0 left-0 w-full z-50 px-8 py-4 flex justify-between items-center
                 bg-[#0E0E0E]/80 backdrop-blur-md shadow-lg border-b border-white/10"
      style={{
        boxShadow: "0 8px 20px rgba(0,0,0,0.3)", // 3D floating effect
      }}
    >
      <div className="text-lg font-bold">Logo</div>
      <nav className="flex gap-8">
        {menuItems.map((item) => (
          <a
            key={item}
            href="#"
            className={`text-sm ${
              item === "Home"
                ? "text-yellow-400 border-b-2 border-yellow-400 pb-1"
                : "hover:text-yellow-400"
            }`}
          >
            {item}
          </a>
        ))}
      </nav>
    </motion.header>
  );
}
