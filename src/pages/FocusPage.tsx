import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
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
import { PageHeader } from "@/components/layout/PageHeader";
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
  const [isZenMode, setIsZenMode] = useState(false);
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

  const currentTask = tasks.find(t => !t.completed) || tasks[0];
  const progress = ((90 * 60 - timeLeft) / (90 * 60)) * 100;

  return (
    <AppLayout>
      <div className="relative min-h-[calc(100vh-4rem)] mb-30 overflow-hidden">
        {/* Immersive Background Elements */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-[-10%] right-[-10%] w-[60%] h-[60%] rounded-full bg-primary/5 blur-[120px] animate-slow-drift" />
          <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-primary/10 blur-[100px] animate-slow-drift" style={{ animationDelay: '-5s' }} />
        </div>

        <div className="relative z-10 p-4 sm:p-6 lg:p-8 pb-24 lg:pb-8 max-w-7xl mx-auto">
          <AnimatePresence mode="wait">
            {!isZenMode ? (
              <motion.div
                key="normal"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="space-y-8"
              >
                <PageHeader
                  title="Focus Mode"
                  description="Deep work, minimize interruptions"
                >
                  <div className="flex items-center gap-2.5">
                    <Button
                      variant="outline"
                      onClick={() => setNotificationsOff(!notificationsOff)}
                      className={cn(
                        "gap-2 h-9 px-3.5 rounded-xl transition-all text-xs font-bold",
                        notificationsOff && "bg-primary/5 border-primary/20 text-primary"
                      )}
                    >
                      {notificationsOff ? <BellOff className="w-3.5 h-3.5" /> : <Bell className="w-3.5 h-3.5" />}
                      <span className="hidden sm:inline">{notificationsOff ? "Muted" : "Quiet Mode"}</span>
                    </Button>
                    <Button
                      onClick={() => setIsZenMode(true)}
                      className="gap-2 h-9 px-4 rounded-xl gradient-primary shadow-md text-xs font-bold"
                    >
                      <Target className="w-3.5 h-3.5" />
                      Zen Mode
                    </Button>
                  </div>
                </PageHeader>

                {/* Main Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  {/* Timer Side */}
                  <div className="lg:col-span-12 xl:col-span-12">
                    <DokiCard variant="glass" hover={false} className="relative overflow-hidden py-10 flex flex-col items-center justify-center border-border/20">
                      <div className="relative z-10 text-center space-y-6">
                        <div className="relative inline-flex items-center justify-center">
                          <svg className="w-56 h-56 -rotate-90">
                            <circle
                              cx="112"
                              cy="112"
                              r="104"
                              stroke="currentColor"
                              strokeWidth="3"
                              fill="none"
                              className="text-muted/20"
                            />
                            <motion.circle
                              cx="112"
                              cy="112"
                              r="104"
                              stroke="currentColor"
                              strokeWidth="3"
                              fill="none"
                              strokeLinecap="round"
                              className="text-primary"
                              style={{ filter: 'drop-shadow(0 0 6px hsl(var(--primary) / 0.3))' }}
                              initial={{ strokeDasharray: "653 653", strokeDashoffset: 653 }}
                              animate={{ strokeDashoffset: 653 - (653 * progress) / 100 }}
                              transition={{ duration: 0.5 }}
                            />
                          </svg>
                          <div className="absolute flex flex-col items-center">
                            <span className="text-6xl font-bold tracking-tighter text-foreground tabular-nums">
                              {formatTime(timeLeft)}
                            </span>
                            <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em] mt-2">
                              {isActive ? "Flow State" : "Deep Work"}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center justify-center gap-4">
                          <Button
                            variant="outline"
                            size="icon"
                            className="w-12 h-12 rounded-xl border-primary/10 hover:bg-primary/5 transition-all"
                            onClick={() => setTimeLeft(90 * 60)}
                          >
                            <RotateCcw className="w-5 h-5 text-primary" />
                          </Button>
                          <Button
                            size="lg"
                            className={cn(
                              "w-20 h-20 rounded-full text-primary-foreground shadow-xl transition-all",
                              isActive ? "bg-score-warning hover:bg-score-warning/90 shadow-score-warning/10" : "gradient-primary shadow-primary/20"
                            )}
                            onClick={() => setIsActive(!isActive)}
                          >
                            {isActive ? <Pause className="w-8 h-8" /> : <Play className="w-8 h-8 ml-1" />}
                          </Button>
                          <div className="w-12 h-12" />
                        </div>
                      </div>

                      {/* Purely decorative background element for the card */}
                      <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-3xl rounded-full" />
                      <div className="absolute bottom-0 left-0 w-32 h-32 bg-primary/5 blur-3xl rounded-full" />
                    </DokiCard>
                  </div>

                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  {/* Focus Tasks */}
                  <div className="lg:col-span-12 xl:col-span-7 space-y-4">
                    <div className="flex items-center justify-between px-1">
                      <h3 className="text-lg font-bold text-foreground tracking-tight">Focus Stack</h3>
                      <span className="text-[9px] font-black text-muted-foreground uppercase tracking-[0.2em] bg-muted/50 px-2.5 py-1 rounded-lg">
                        {tasks.filter(t => t.completed).length}/{tasks.length} Done
                      </span>
                    </div>
                    <div className="space-y-2.5">
                      {tasks.map((task, index) => (
                        <motion.div
                          key={task.id}
                          layout
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.05 }}
                        >
                          <DokiCard
                            variant={task.completed ? "default" : "glass"}
                            hover={!task.completed}
                            onClick={() => toggleTask(task.id)}
                            className={cn(
                              "p-3.5 flex items-center gap-3.5 group transition-all rounded-xl border-border/10",
                              task.completed && "opacity-40"
                            )}
                          >
                            <div className={cn(
                              "w-8 h-8 rounded-lg flex items-center justify-center transition-all",
                              task.completed ? "bg-primary/5" : "bg-muted group-hover:bg-primary/5"
                            )}>
                              {task.completed ? (
                                <CheckCircle2 className="w-4 h-4 text-primary" />
                              ) : (
                                <Circle className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                              )}
                            </div>
                            <div className="flex-1">
                              <p className={cn(
                                "font-bold text-sm text-foreground transition-all",
                                task.completed && "line-through text-muted-foreground"
                              )}>
                                {task.title}
                              </p>
                              <div className="flex items-center gap-2 mt-0.5 text-[10px] text-muted-foreground font-bold uppercase tracking-wider">
                                <span>{task.duration}</span>
                              </div>
                            </div>
                          </DokiCard>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Suggestions & Stats */}
                  <div className="lg:col-span-12 xl:col-span-5 space-y-6">
                    <div className="space-y-3">
                      <div className="flex items-center gap-2.5 px-1">
                        <div className="w-8 h-8 rounded-lg bg-primary/5 flex items-center justify-center">
                          <Lightbulb className="w-4 h-4 text-primary" />
                        </div>
                        <h3 className="text-lg font-bold text-foreground tracking-tight">Insight</h3>
                      </div>
                      <DokiCard variant="glass" className="p-5 border-primary/5 relative overflow-hidden rounded-xl">
                        <p className="text-sm text-foreground/80 font-medium italic relative z-10 leading-relaxed">
                          "{mockSuggestions[0]}"
                        </p>
                        <Target className="absolute -bottom-4 -right-4 w-20 h-20 text-primary/5 -rotate-12" />
                      </DokiCard>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <DokiCard variant="glass" className="p-5 text-center rounded-xl border-border/10">
                        <p className="text-2xl font-black text-primary tracking-tighter">3h 45m</p>
                        <p className="text-[9px] font-black text-muted-foreground uppercase tracking-widest mt-1">Deep Work</p>
                      </DokiCard>
                      <DokiCard variant="glass" className="p-5 text-center rounded-xl border-border/10">
                        <p className="text-2xl font-black text-primary tracking-tighter">3</p>
                        <p className="text-[9px] font-black text-muted-foreground uppercase tracking-widest mt-1">Milestones</p>
                      </DokiCard>
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="zen"
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="fixed inset-0 z-[100] flex flex-col items-center justify-center p-6 bg-background/80 backdrop-blur-3xl"
              >
                {/* Immersive background for Zen Mode */}
                <div className="absolute inset-0 -z-10 pointer-events-none opacity-40">
                  <div className="absolute top-[20%] left-[10%] w-[60%] h-[60%] rounded-full bg-primary/20 blur-[150px] animate-slow-drift" />
                  <div className="absolute bottom-[20%] right-[10%] w-[50%] h-[50%] rounded-full bg-primary/10 blur-[120px] animate-soft-pulse" />
                </div>

                <div className="max-w-xl w-full flex flex-col items-center space-y-10">
                  {/* Zen Timer */}
                  <div className="text-center space-y-2">
                    <motion.h2
                      initial={{ y: -20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      className="text-7xl sm:text-[9rem] font-black tracking-tighter text-foreground tabular-nums select-none"
                    >
                      {formatTime(timeLeft)}
                    </motion.h2>
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.5 }}
                      className="flex items-center justify-center gap-2.5 text-primary"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                      <span className="text-[10px] font-black uppercase tracking-[0.4em] font-sans">Flow State</span>
                    </motion.div>
                  </div>

                  {/* Active Task in Zen Mode */}
                  <motion.div
                    initial={{ y: 15, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.8 }}
                    className="w-full max-w-lg"
                  >
                    <DokiCard variant="glass" className="p-6 text-center glass-effect-focus border-none rounded-2xl shadow-2xl">
                      <p className="text-muted-foreground font-black uppercase tracking-[0.2em] text-[9px] mb-2.5">Active Focus</p>
                      <h3 className="text-xl font-bold text-foreground leading-snug max-w-md mx-auto">
                        {currentTask?.title || "Focusing..."}
                      </h3>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => toggleTask(currentTask.id)}
                        className="mt-6 hover:bg-primary/5 text-primary font-black text-[10px] uppercase tracking-widest transition-all h-10 px-6 rounded-xl border border-primary/10"
                      >
                        <CheckCircle2 className="w-4 h-4 mr-2" />
                        Complete Goal
                      </Button>
                    </DokiCard>
                  </motion.div>

                  {/* Zen Controls */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.2 }}
                    className="flex flex-col items-center gap-6"
                  >
                    <div className="flex items-center gap-10">
                      <button
                        onClick={() => setIsActive(!isActive)}
                        className="group flex flex-col items-center gap-2.5"
                      >
                        <div className="w-16 h-16 rounded-full border border-primary/10 flex items-center justify-center group-hover:bg-primary/5 group-hover:border-primary/30 transition-all">
                          {isActive ? <Pause className="w-6 h-6 text-primary" /> : <Play className="w-6 h-6 text-primary ml-0.5" />}
                        </div>
                        <span className="text-[9px] font-black uppercase tracking-widest text-muted-foreground">{isActive ? "Pause" : "Play"}</span>
                      </button>

                      <button
                        onClick={() => setIsZenMode(false)}
                        className="group flex flex-col items-center gap-2.5"
                      >
                        <div className="w-16 h-16 rounded-full border border-primary/10 flex items-center justify-center group-hover:bg-primary/5 group-hover:border-primary/30 transition-all">
                          <RotateCcw className="w-6 h-6 text-primary" />
                        </div>
                        <span className="text-[9px] font-black uppercase tracking-widest text-muted-foreground">Exit</span>
                      </button>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </AppLayout>
  );
};

export default FocusPage;
