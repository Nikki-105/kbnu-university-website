"use client";

import { motion } from "framer-motion";
import { usePathname } from "next/navigation";

const pageVariants = {
  hidden: {
    opacity: 0,
    x: 45,
    filter: "blur(6px)",
  },
  enter: {
    opacity: 1,
    x: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1], // Smooth cubic-bezier ease
    },
  },
};

export default function Template({ children }) {
  const pathname = usePathname();

  return (
    <motion.div
      key={pathname}
      variants={pageVariants}
      initial="hidden"
      animate="enter"
      className="w-full"
    >
      {children}
    </motion.div>
  );
}
