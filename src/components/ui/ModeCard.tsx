import * as React from "react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { Target, Users, Share2, Check } from "lucide-react";

interface ModeCardProps {
  mode: "focus" | "collaboration" | "delegation";
  title: string;
  description: string;
  isActive?: boolean;
  onClick?: () => void;
  className?: string;
}

const ModeCard = ({ mode, title, description, isActive = false, onClick, className }: ModeCardProps) => {
  const modeConfig = {
    focus: {
      icon: Target,
      bgClass: "bg-focus-bg",
      borderClass: "border-focus",
      textClass: "text-focus",
      activeClass: "ring-4 ring-focus/30",
    },
    collaboration: {
      icon: Users,
      bgClass: "bg-collaboration-bg",
      borderClass: "border-collaboration",
      textClass: "text-collaboration",
      activeClass: "ring-4 ring-collaboration/30",
    },
    delegation: {
      icon: Share2,
      bgClass: "bg-delegation-bg",
      borderClass: "border-delegation",
      textClass: "text-delegation",
      activeClass: "ring-4 ring-delegation/30",
    },
  };

  const config = modeConfig[mode];
  const Icon = config.icon;

  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={cn(
        "relative w-full p-6 rounded-xl border-2 transition-all duration-300 text-left",
        config.bgClass,
        config.borderClass,
        isActive && config.activeClass,
        "hover:shadow-lg",
        className
      )}
    >
      {isActive && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className={cn(
            "absolute top-3 right-3 w-6 h-6 rounded-full flex items-center justify-center",
            mode === "focus" && "bg-focus",
            mode === "collaboration" && "bg-collaboration",
            mode === "delegation" && "bg-delegation"
          )}
        >
          <Check className="w-4 h-4 text-primary-foreground" />
        </motion.div>
      )}
      <div className="flex items-start gap-4">
        <div className={cn(
          "w-12 h-12 rounded-lg flex items-center justify-center",
          mode === "focus" && "bg-focus/20",
          mode === "collaboration" && "bg-collaboration/20",
          mode === "delegation" && "bg-delegation/20"
        )}>
          <Icon className={cn("w-6 h-6", config.textClass)} />
        </div>
        <div className="flex-1">
          <h3 className={cn("text-lg font-semibold", config.textClass)}>{title}</h3>
          <p className="text-sm text-muted-foreground mt-1">{description}</p>
        </div>
      </div>
    </motion.button>
  );
};

export { ModeCard };
