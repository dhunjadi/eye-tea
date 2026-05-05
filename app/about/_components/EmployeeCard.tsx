"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import PortraitPlaceholder from "../../../public/portrait-placeholder.jpg";

type EmployeeCardProps = {
  name: string;
  position: string;
};

const EmployeeCard = ({ name, position }: EmployeeCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{
        duration: 0.5,
        ease: "easeInOut",
      }}
      className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all group"
    >
      <div className="relative overflow-hidden aspect-square">
        <Image
          src={PortraitPlaceholder}
          alt={name}
          fill
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>
      <div className="p-6">
        <h4 className="font-bold text-lg mb-1">{name}</h4>
        <p className="text-muted-foreground text-sm">{position}</p>
      </div>
    </motion.div>
  );
};

export default EmployeeCard;
