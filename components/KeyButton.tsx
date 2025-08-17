"use client";
import React from "react";
import { motion } from "motion/react";

export default function KeyButton({
  className,
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <motion.div
      initial={{
        y: 0,
        scale: 1,
      }}
      whileHover={{
        y: 1,
        scale: 0.98,
      }}
      whileTap={{
        backgroundColor: "#ffffff",
      }}
      className={`h-12 w-12 bg-black flex justify-center items-center text-white rounded-xl text-[10px] shadow-md shadow-white p-2 hover:shadow-none transition duration-50 cursor-pointer ${className}`}
    >
      {children}
    </motion.div>
  );
}
