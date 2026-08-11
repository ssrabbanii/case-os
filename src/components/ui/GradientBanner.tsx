"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

export function GradientBanner({
  title,
  description,
  actions,
  variant = "soft",
  className,
  children,
}: {
  title: string;
  description?: string;
  actions?: React.ReactNode;
  variant?: "soft" | "insight" | "warm" | "hero";
  className?: string;
  children?: React.ReactNode;
}) {
  const bg =
    variant === "insight"
      ? "gradient-insight text-white"
      : variant === "warm"
        ? "gradient-warm text-white"
        : variant === "hero"
          ? "gradient-hero text-foreground"
          : "gradient-soft-banner text-foreground";

  const isLight = variant === "soft" || variant === "hero";

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className={cn(
        "relative overflow-hidden rounded-[24px] p-6 sm:p-8",
        bg,
        className
      )}
    >
      <div className="absolute inset-0 opacity-40">
        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/30 blur-3xl" />
        <div className="absolute -bottom-12 left-10 h-36 w-36 rounded-full bg-white/20 blur-3xl" />
      </div>
      <div className="relative z-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <h2
            className={cn(
              "text-xl font-bold tracking-tight sm:text-2xl",
              isLight ? "text-foreground" : "text-white"
            )}
          >
            {title}
          </h2>
          {description && (
            <p
              className={cn(
                "mt-2 text-sm sm:text-[15px]",
                isLight ? "text-muted" : "text-white/85"
              )}
            >
              {description}
            </p>
          )}
          {actions && <div className="mt-5 flex flex-wrap gap-2">{actions}</div>}
        </div>
        {children}
      </div>
    </motion.div>
  );
}
