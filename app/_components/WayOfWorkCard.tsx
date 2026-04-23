"use client";

import { motion } from "framer-motion";
import React from "react";

type WayOfWorkCardProps = {
  icon: React.ReactNode;
  title: string;
  description: string;
};

const WayOfWorkCard = ({ icon, title, description }: WayOfWorkCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -20 }}
      className="bg-muted p-6 rounded-xl text-center group hover:shadow-xl transition-all duration-300"
    >
      <div className="bg-linear-to-br from-primary to-secondary text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4  transition-transform">
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-muted-foreground">{description}</p>
    </motion.div>
  );
};

export default WayOfWorkCard;
