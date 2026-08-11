"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

export function Card({
  children,
  className,
  hover = false,
  delay = 0,
  onClick,
}: {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  delay?: number;
  onClick?: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay }}
      whileHover={hover ? { y: -3 } : undefined}
      onClick={onClick}
      className={cn(
        "rounded-[20px] border border-border bg-white p-5 shadow-[var(--shadow-soft)]",
        hover &&
          "cursor-pointer transition-all hover:border-accent/35 hover:shadow-[var(--shadow-lift)]",
        className
      )}
    >
      {children}
    </motion.div>
  );
}

export function SectionLabel({
  title,
  action,
  description,
}: {
  title: string;
  action?: React.ReactNode;
  description?: string;
}) {
  return (
    <div className="mb-4 flex items-end justify-between gap-3">
      <div>
        <h3 className="text-lg font-semibold text-foreground">{title}</h3>
        {description && (
          <p className="mt-1 text-sm text-muted">{description}</p>
        )}
      </div>
      {action}
    </div>
  );
}
