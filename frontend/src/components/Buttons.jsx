import React from "react";
import { motion } from "framer-motion";

export const Button = ({ title }) => {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="bg-primary text-white px-5 py-2 rounded-full text-sm font-medium shadow-md hover:bg-primary-foreground transition"
    >
      {title}
    </motion.button>
  );
};
