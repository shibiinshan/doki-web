import * as React from "react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

interface ScoreBarProps {
  score: number;
  label: string;
  trend?: "up" | "down" | "neutral";
  trendValue?: string;
  className?: string;
}

const ScoreBar = ({ score, label, trend = "neutral", trendValue, className }: ScoreBarProps) => {
  const getScoreColor = (score: number) => {
    if (score >= 80) return "bg-score-excellent";
    if (score >= 60) return "bg-score-good";
    if (score >= 40) return "bg-score-warning";
    return "bg-score-low";
  };

  const getTrendIcon = () => {
    switch (trend) {
      case "up":
        return <TrendingUp className="w-4 h-4 text-score-excellent" />;
      case "down":
        return <TrendingDown className="w-4 h-4 text-score-low" />;
      default:
        return <Minus className="w-4 h-4 text-muted-foreground" />;
    }
  };

  return (
    <div className={cn("space-y-2", className)}>
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-foreground">{label}</span>
        <div className="flex items-center gap-2">
          <span className="text-2xl font-bold text-foreground">{score}</span>
          <div className="flex items-center gap-1">
            {getTrendIcon()}
            {trendValue && (
              <span className={cn(
                "text-xs font-medium",
                trend === "up" && "text-score-excellent",
                trend === "down" && "text-score-low",
                trend === "neutral" && "text-muted-foreground"
              )}>
                {trendValue}
              </span>
            )}
          </div>
        </div>
      </div>
      <div className="h-3 bg-muted rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${score}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
          className={cn("h-full rounded-full", getScoreColor(score))}
        />
      </div>
    </div>
  );
};

export { ScoreBar };
