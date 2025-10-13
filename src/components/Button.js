"use client";

import { motion } from "framer-motion";
import clsx from "clsx";

export default function Button({ children, variant = "primary", className = "", ...props }) {
  const variants = {
    primary: "btn btn-primary",
    outline: "btn btn-outline",
    accent: "btn btn-accent",
  };
  return (
    <motion.button
      whileTap={{ scale: 0.97 }}
      className={clsx(variants[variant], className)}
      {...props}
    >
      {children}
    </motion.button>
  );
}
