import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "./Buttons";
import Logo from "../assets/logo.png";

function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      animate={{
        top: scrolled ? 30 : 10,
      }}
      transition={{ duration: 0.4, ease: "easeInOut" }}
      className="fixed left-0 right-0 max-w-6xl mx-auto z-50 px-4"
    >
      <nav className="bg-white/80 backdrop-blur-md border border-gray-200 shadow-sm rounded-2xl">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">

          <div className="flex items-center space-x-2">
            <img src={Logo} alt="Brand logo" width="130" />

            <span className="hidden md:inline-block text-xs font-medium uppercase tracking-wider text-amber-700 border border-amber-200 bg-amber-50 px-2 py-1 rounded-full">
              Pressana Infra
            </span>
          </div>

          <div className="hidden md:flex items-center space-x-8 text-md font-medium">
            <a href="#home" className="hover:text-primary transition">Home</a>
            <a href="#about" className="hover:text-primary transition">About</a>
            <a href="#features" className="hover:text-primary transition">Features</a>
            <a href="#contact" className="hover:text-primary transition">Contact</a>
          </div>

          <Button title={"Enquire Now"} />

        </div>
      </nav>
    </motion.header>
  );
}

export default Header;