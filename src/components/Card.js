"use client";

import { motion } from "framer-motion";
import clsx from "clsx";

export default function Card({ children, className = "", ...props }) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className={clsx("card", className)}
      {...props}
    >
      {children}
    </motion.div>
  );
}
