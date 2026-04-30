"use client";

import { motion } from "framer-motion";
import { Coffee as LucideCoffee } from "lucide-react";

const AnimatedCoffee = () => {
  return (
    <motion.div
      animate={{ y: [0, 10, 0], rotate: [0, -5, 0] }}
      transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      className="absolute bottom-32 right-10 text-white/20"
    >
      <LucideCoffee className="w-12 h-12 md:w-16 md:h-16" />
    </motion.div>
  );
};

export default AnimatedCoffee;
