"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#F6C453] via-[#C9962C] to-[#E5AA38] origin-left z-50 shadow-[0_0_10px_rgba(246,196,83,0.8)]"
      style={{ scaleX }}
    />
  );
}
