"use client";

import { Eye as LucideEye } from "lucide-react";
import { motion } from "framer-motion";

const AnimatedEye = () => {
  return (
    <motion.div
      animate={{ y: [0, -10, 0], rotate: [0, 5, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      className="absolute top-32 left-10 text-white/20"
    >
      <LucideEye className="w-12 h-12 md:w-16 md:h-16" />
    </motion.div>
  );
};

export default AnimatedEye;
