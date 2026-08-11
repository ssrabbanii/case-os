"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export function AnimatedNumber({ value }: { value: number }) {
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const start = display;
    const diff = value - start;
    if (diff === 0) return;
    const steps = 18;
    let i = 0;
    const id = setInterval(() => {
      i++;
      setDisplay(Math.round(start + (diff * i) / steps));
      if (i >= steps) clearInterval(id);
    }, 30);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  return (
    <motion.span key={value} initial={{ opacity: 0.6 }} animate={{ opacity: 1 }}>
      {display.toLocaleString()}
    </motion.span>
  );
}
