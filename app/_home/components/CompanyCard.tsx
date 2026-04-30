"use client";

import React from "react";
import { motion } from "framer-motion";
import { Building } from "lucide-react";

type CompanyCardProps = {
  companyName: string;
  index: number;
};

const CompanyCard = ({ companyName, index }: CompanyCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ scale: 1.1 }}
      className="flex flex-col justify-center items-center bg-white p-6 rounded-xl text-center shadow-sm"
    >
      <span className="text-4xl mb-2">
        <Building />
      </span>
      <span className="text-sm font-semibold">{companyName}</span>
    </motion.div>
  );
};

export default CompanyCard;
