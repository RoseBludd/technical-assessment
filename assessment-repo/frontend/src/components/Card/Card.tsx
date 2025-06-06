"use client";

import { Wallet, ArrowUp, ArrowDown } from "lucide-react";
import { motion } from "framer-motion";
import React from "react";

interface RevenueCardProps {
  title: string;
  value: string | number;
  change: number;
  period?: string;
  icon?: React.ReactNode;
  className?: string;
  theme: string;
}

const Card = ({
  title,
  value,
  change = 10,
  period = "vs last month",
  icon = <Wallet className="h-5 w-5" />,
  className = "",
  theme
}: RevenueCardProps) => {
  const isPositive = change >= 0;
  const changeColor = isPositive ? "text-green-600" : "text-red-600";
  const bgColor = isPositive ? "bg-green-50" : "bg-red-50";
  const iconColor = isPositive ? "text-green-500" : "text-red-500";
  const borderColor = isPositive ? "border-green-100" : "border-red-100";
  const bottomBarColor = isPositive ? "bg-green-500" : "bg-red-500";

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`group relative overflow-hidden rounded-xl border ${theme === 'light' ? 'bg-white' : 'bg-gray-800'}  text-black shadow-sm transition-all hover:shadow-md ${borderColor} ${className}`}
    >
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-transparent via-transparent to-transparent group-hover:via-green-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      <div className="p-6">
        <div className="flex items-center justify-between">
          <h3 className={`text-sm font-medium ${theme === 'light' ? 'text-gray-500' : 'text-white'}`}>{title}</h3>
          <motion.div
            whileHover={{ scale: 1.05 }}
            className={`rounded-full p-2 ${bgColor} ${iconColor} transition-colors`}
          >
            {icon}
          </motion.div>
        </div>

        <div className="mt-4">
          <p className={`text-2xl font-bold tracking-tight ${theme === 'light' ? '' : 'text-white'}`}>
            {title === 'Total Revenue' ? `$ ${value}` : value}
          </p>
          <div className="mt-3 flex items-center">
            <div
              className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ${bgColor} ${changeColor}`}
            >
              {isPositive ? (
                <ArrowUp className="h-3 w-3 mr-1" />
              ) : (
                <ArrowDown className="h-3 w-3 mr-1" />
              )}
              {change >= 0 ? `+${change}%` : `${change}%`}
            </div>
            <span className={`ml-2 text-xs  ${theme === 'light' ? 'text-gray-500' : 'text-gray-200'}`}>{period}</span>
          </div>
        </div>
      </div>

      <motion.div
        className={`absolute bottom-0 left-0 right-0 h-1 ${bottomBarColor}`}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        style={{ transformOrigin: "left" }}
      />
    </motion.div>
  );
};

export default Card;
