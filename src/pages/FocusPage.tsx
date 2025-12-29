import React, { useState } from "react";
import { motion } from "framer-motion";
import { 
  Target, 
  Clock, 
  Play, 
  Pause, 
  RotateCcw,
  CheckCircle2,
  Circle,
  Lightbulb,
  Bell,
  BellOff
} from "lucide-react";
import { AppLayout } from "@/components/layout/AppLayout";
import { DokiCard } from "@/components/ui/DokiCard";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const mockFocusTasks = [
  { id: 1, title: "Complete API integration", duration: "45 min", completed: false },
  { id: 2, title: "Review pull requests", duration: "30 min", completed: true },
  { id: 3, title: "Write unit tests", duration: "60 min", completed: false },
  { id: 4, title: "Update documentation", duration: "20 min", completed: false },
];

const mockSuggestions = [
  "You have a 1 hr 45 min window. Recommended → Focus.",
  "Meeting-heavy day. Try 90 mins Focus in the afternoon.",
  "Your focus streak is 3 days! Keep it up.",
];

const FocusPage = () => {
  const [isActive, setIsActive] = useState(false);
  const [timeLeft, setTimeLeft] = useState(90 * 60); // 90 minutes in seconds
  const [tasks, setTasks] = useState(mockFocusTasks);
  const [notificationsOff, setNotificationsOff] = useState(false);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const toggleTask = (id: number) => {
    setTasks(tasks.map(t => 
      t.id === id ? { ...t, completed: !t.completed } : t
    ));
  };

  const progress = ((90 * 60 - timeLeft) / (90 * 60)) * 100;

  return (
    <AppLayout>
      <div className="p-4 sm:p-6 lg:p-8 pb-24 lg:pb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-foreground">Focus Mode</h1>
              <p className="text-muted-foreground">Deep work, minimize interruptions</p>
            </div>
            <Button
              variant="outline"
              onClick={() => setNotificationsOff(!notificationsOff)}
              className={cn(
                "gap-2",
                notificationsOff && "bg-focus/10 border-focus text-focus"
              )}
            >
              {notificationsOff ? <BellOff className="w-4 h-4" /> : <Bell className="w-4 h-4" />}
              {notificationsOff ? "Quiet" : "Notifications"}
            </Button>
          </div>

          {/* Timer Card */}
          <DokiCard variant="focus" hover={false} className="text-center py-12">
            <div className="relative inline-flex items-center justify-center">
              {/* Progress Ring */}
              <svg className="w-48 h-48 -rotate-90">
                <circle
                  cx="96"
                  cy="96"
                  r="88"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="none"
                  className="text-muted"
                />
                <motion.circle
                  cx="96"
                  cy="96"
                  r="88"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="none"
                  strokeLinecap="round"
                  className="text-focus"
                  initial={{ strokeDasharray: "553 553", strokeDashoffset: 553 }}
                  animate={{ strokeDashoffset: 553 - (553 * progress) / 100 }}
                  transition={{ duration: 0.5 }}
                />
              </svg>
              <div className="absolute flex flex-col items-center">
                <span className="text-5xl font-bold text-foreground">{formatTime(timeLeft)}</span>
                <span className="text-sm text-muted-foreground mt-1">
                  {isActive ? "Focus time remaining" : "Ready to focus"}
                </span>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-center gap-4 mt-8">
              <Button
                variant="outline"
                size="icon"
                className="w-12 h-12 rounded-full"
                onClick={() => setTimeLeft(90 * 60)}
              >
                <RotateCcw className="w-5 h-5" />
              </Button>
              <Button
                size="lg"
                className={cn(
                  "w-20 h-20 rounded-full text-primary-foreground shadow-glow",
                  isActive ? "bg-score-warning hover:bg-score-warning/90" : "gradient-primary"
                )}
                onClick={() => setIsActive(!isActive)}
              >
                {isActive ? <Pause className="w-8 h-8" /> : <Play className="w-8 h-8 ml-1" />}
              </Button>
              <div className="w-12 h-12" /> {/* Spacer for balance */}
            </div>
          </DokiCard>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Focus Tasks */}
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">Focus Tasks</h3>
              <div className="space-y-3">
                {tasks.map((task, index) => (
                  <motion.div
                    key={task.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <DokiCard 
                      variant={task.completed ? "default" : "elevated"} 
                      hover={false}
                      className={cn(
                        "p-4 flex items-center gap-4",
                        task.completed && "opacity-60"
                      )}
                    >
                      <button onClick={() => toggleTask(task.id)}>
                        {task.completed ? (
                          <CheckCircle2 className="w-6 h-6 text-focus" />
                        ) : (
                          <Circle className="w-6 h-6 text-muted-foreground" />
                        )}
                      </button>
                      <div className="flex-1">
                        <p className={cn(
                          "font-medium text-foreground",
                          task.completed && "line-through"
                        )}>
                          {task.title}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Clock className="w-4 h-4" />
                        <span className="text-sm">{task.duration}</span>
                      </div>
                    </DokiCard>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Suggestions */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Lightbulb className="w-5 h-5 text-focus" />
                <h3 className="text-lg font-semibold text-foreground">Focus Suggestions</h3>
              </div>
              <div className="space-y-3">
                {mockSuggestions.map((suggestion, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <DokiCard variant="focus" hover={false} className="p-4">
                      <div className="flex items-start gap-3">
                        <Target className="w-5 h-5 text-focus shrink-0 mt-0.5" />
                        <p className="text-sm text-foreground">{suggestion}</p>
                      </div>
                    </DokiCard>
                  </motion.div>
                ))}
              </div>

              {/* Stats */}
              <DokiCard variant="elevated" hover={false} className="mt-6">
                <h4 className="font-semibold text-foreground mb-4">Today's Focus Stats</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 rounded-lg bg-focus-bg">
                    <p className="text-3xl font-bold text-focus">3h 45m</p>
                    <p className="text-sm text-muted-foreground">Deep work</p>
                  </div>
                  <div className="text-center p-4 rounded-lg bg-focus-bg">
                    <p className="text-3xl font-bold text-focus">3</p>
                    <p className="text-sm text-muted-foreground">Tasks completed</p>
                  </div>
                </div>
              </DokiCard>
            </div>
          </div>
        </motion.div>
      </div>
    </AppLayout>
  );
};

export default FocusPage;
