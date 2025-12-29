import * as React from "react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface DokiCardProps {
  variant?: "default" | "elevated" | "glass" | "focus" | "collaboration" | "delegation";
  hover?: boolean;
  className?: string;
  children?: React.ReactNode;
  onClick?: () => void;
}

const DokiCard = ({ className, variant = "default", hover = true, children, onClick }: DokiCardProps) => {
  const variants = {
    default: "bg-card border border-border",
    elevated: "bg-card border border-border shadow-md",
    glass: "glass-effect",
    focus: "bg-focus-bg border-2 border-focus/30",
    collaboration: "bg-collaboration-bg border-2 border-collaboration/30",
    delegation: "bg-delegation-bg border-2 border-delegation/30",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      onClick={onClick}
      className={cn(
        "rounded-xl p-6 transition-all duration-300",
        variants[variant],
        hover && "hover:shadow-lg hover:-translate-y-1 cursor-pointer",
        className
      )}
    >
      {children}
    </motion.div>
  );
};

export { DokiCard };
