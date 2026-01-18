import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Share2,
  User,
  Clock,
  AlertCircle,
  CheckCircle2,
  ArrowRight,
  Lightbulb,
  Users,
  TrendingUp
} from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { AppLayout } from "@/components/layout/AppLayout";
import { DokiCard } from "@/components/ui/DokiCard";
import { ScoreBar } from "@/components/ui/ScoreBar";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const mockTasks = [
  {
    id: 1,
    title: "Update API documentation",
    priority: "medium",
    suggestedAssignee: "Ravi",
    reason: "Ravi has availability — ideal match for this task.",
    estimatedTime: "2 hours"
  },
  {
    id: 2,
    title: "Fix CSS bug in dashboard",
    priority: "low",
    suggestedAssignee: "Sara",
    reason: "This routine task can be delegated.",
    estimatedTime: "1 hour"
  },
  {
    id: 3,
    title: "Review PR #456",
    priority: "high",
    suggestedAssignee: "Mike",
    reason: "Split task into 2 parts and delegate the simpler half.",
    estimatedTime: "30 min"
  },
];

const mockTeamMembers = [
  { id: 1, name: "Ravi Kumar", role: "Frontend Dev", capacity: 65, avatar: "RK" },
  { id: 2, name: "Sara Chen", role: "Full Stack", capacity: 45, avatar: "SC" },
  { id: 3, name: "Mike Johnson", role: "Backend Dev", capacity: 80, avatar: "MJ" },
  { id: 4, name: "Lisa Park", role: "DevOps", capacity: 30, avatar: "LP" },
];

const DelegationPage = () => {
  const [delegatedTasks, setDelegatedTasks] = useState<number[]>([]);

  const delegateTask = (taskId: number) => {
    setDelegatedTasks(prev => [...prev, taskId]);
  };

  return (
    <AppLayout>
      <div className="relative min-h-[calc(100vh-4rem)] overflow-hidden">
        {/* Immersive Background */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-[20%] w-[500px] h-[500px] bg-primary/5 blur-[120px] rounded-full animate-slow-drift" />
          <div className="absolute bottom-[20%] right-[-5%] w-[400px] h-[400px] bg-primary/3 blur-[100px] rounded-full animate-soft-pulse" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative z-10 p-4 sm:p-5 lg:p-6 pb-24 lg:pb-8 space-y-4"
        >
          <PageHeader
            title="Delegation"
            description="Balance workload and optimize team capacity"
          />

          {/* Workload Alert */}
          <DokiCard variant="glass" hover={false} className="border-primary/20 bg-primary/5 p-4 sm:p-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 ring-1 ring-primary/20">
                  <AlertCircle className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-[10px] font-black text-primary/70 uppercase tracking-widest mb-0.5">Workload Optimization</p>
                  <h3 className="text-lg font-bold text-foreground tracking-tight">Capacity Warning</h3>
                  <p className="text-sm text-muted-foreground mt-0.5 font-medium">
                    Your team has available bandwidth. Consider delegating 3 tasks to improve flow.
                  </p>
                </div>
              </div>
              <Button className="gradient-primary text-primary-foreground shadow-md h-9 px-5 rounded-xl text-xs font-bold shrink-0">
                Auto-Delegate
                <ArrowRight className="w-3.5 h-3.5 ml-2" />
              </Button>
            </div>
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-2xl -mr-16 -mt-16 rounded-full" />
          </DokiCard>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Tasks to Delegate */}
            <div className="lg:col-span-8 space-y-4">
              <div className="flex items-center gap-2 px-1 mb-1">
                <div className="w-7 h-7 rounded-lg bg-primary/5 flex items-center justify-center">
                  <Share2 className="w-3.5 h-3.5 text-primary" />
                </div>
                <h3 className="text-sm font-black text-muted-foreground uppercase tracking-[0.2em]">Pending Delegation</h3>
              </div>
              <div className="space-y-3">
                {mockTasks.map((task, index) => (
                  <motion.div
                    key={task.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <DokiCard
                      variant="glass"
                      hover={!delegatedTasks.includes(task.id)}
                      className={cn(
                        "p-4 border-border/10 rounded-2xl group transition-all",
                        delegatedTasks.includes(task.id) && "opacity-40"
                      )}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-1.5">
                            <h3 className={cn(
                              "text-sm font-bold text-foreground tracking-tight",
                              delegatedTasks.includes(task.id) && "line-through text-muted-foreground"
                            )}>
                              {task.title}
                            </h3>
                            <span className={cn(
                              "px-2 py-0.5 rounded-lg text-[9px] font-black uppercase tracking-wider",
                              task.priority === "high" && "bg-score-low/10 text-score-low border border-score-low/20",
                              task.priority === "medium" && "bg-score-warning/10 text-score-warning border border-score-warning/20",
                              task.priority === "low" && "bg-score-good/10 text-score-good border border-score-good/20"
                            )}>
                              {task.priority}
                            </span>
                          </div>
                          <div className="flex flex-wrap items-center gap-4 text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                            <span className="flex items-center gap-1.5">
                              <User className="w-3.5 h-3.5" />
                              Best Match: <span className="text-primary">{task.suggestedAssignee}</span>
                            </span>
                            <span className="flex items-center gap-1.5">
                              <Clock className="w-3.5 h-3.5" />
                              {task.estimatedTime}
                            </span>
                          </div>
                          <div className="mt-2.5 p-2.5 rounded-xl bg-white/5 border border-border/10 flex items-start gap-2 backdrop-blur-sm">
                            <Lightbulb className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                            <p className="text-[11px] font-medium text-foreground/80 leading-relaxed">{task.reason}</p>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          {delegatedTasks.includes(task.id) ? (
                            <div className="flex items-center text-primary font-black text-[10px] uppercase tracking-widest bg-primary/5 px-3 py-1.5 rounded-xl border border-primary/20">
                              <CheckCircle2 className="w-3.5 h-3.5 mr-1.5" />
                              Moved
                            </div>
                          ) : (
                            <>
                              <Button variant="ghost" size="sm" className="h-8 rounded-lg text-[10px] font-black uppercase tracking-widest text-muted-foreground hover:bg-white/5">
                                Modify
                              </Button>
                              <Button
                                size="sm"
                                className="gradient-primary text-primary-foreground h-8 rounded-lg text-[10px] font-black uppercase tracking-widest shadow-sm"
                                onClick={() => delegateTask(task.id)}
                              >
                                Delegate
                              </Button>
                            </>
                          )}
                        </div>
                      </div>
                    </DokiCard>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Team Capacity & Stats */}
            <div className="lg:col-span-4 space-y-5">
              <div className="space-y-4">
                <div className="flex items-center gap-2 px-1">
                  <div className="w-7 h-7 rounded-lg bg-muted/50 flex items-center justify-center">
                    <Users className="w-3.5 h-3.5 text-muted-foreground" />
                  </div>
                  <h3 className="text-sm font-black text-muted-foreground uppercase tracking-[0.2em]">Network Capacity</h3>
                </div>
                <div className="space-y-2.5">
                  {mockTeamMembers.map((member, index) => (
                    <motion.div
                      key={member.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <DokiCard variant="glass" hover={false} className="p-3.5 border-border/10 rounded-2xl">
                        <div className="flex items-center gap-3 mb-2.5">
                          <div className="w-9 h-9 rounded-full bg-primary/5 flex items-center justify-center border border-primary/10">
                            <span className="text-xs font-black text-primary">{member.avatar}</span>
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-bold text-foreground truncate">{member.name}</p>
                            <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">{member.role}</p>
                          </div>
                        </div>
                        <div className="space-y-1.5">
                          <div className="flex justify-between text-[10px] font-black uppercase tracking-widest">
                            <span className="text-muted-foreground">Availability</span>
                            <span className={cn(
                              member.capacity >= 70 && "text-primary",
                              member.capacity >= 40 && member.capacity < 70 && "text-score-warning",
                              member.capacity < 40 && "text-score-low"
                            )}>
                              {member.capacity}%
                            </span>
                          </div>
                          <div className="h-1.5 bg-muted/30 rounded-full overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${member.capacity}%` }}
                              transition={{ duration: 0.5, delay: index * 0.1 }}
                              className={cn(
                                "h-full rounded-full",
                                member.capacity >= 70 && "bg-primary",
                                member.capacity >= 40 && member.capacity < 70 && "bg-score-warning",
                                member.capacity < 40 && "bg-score-low"
                              )}
                            />
                          </div>
                        </div>
                      </DokiCard>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Delegation Stats */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 px-1">
                  <div className="w-7 h-7 rounded-lg bg-primary/5 flex items-center justify-center">
                    <TrendingUp className="w-3.5 h-3.5 text-primary" />
                  </div>
                  <h3 className="text-sm font-black text-muted-foreground uppercase tracking-[0.2em]">Efficiency</h3>
                </div>
                <DokiCard variant="glass" hover={false} className="p-4 border-primary/20 bg-primary/5 rounded-2xl">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs font-black text-foreground uppercase tracking-widest">Leverage Score</span>
                  </div>
                  <ScoreBar
                    score={62}
                    label=""
                    trend="up"
                    trendValue="+5%"
                  />
                  <p className="text-[11px] text-muted-foreground mt-3 font-medium leading-relaxed italic">
                    "Optimizing workload distribution could accelerate current OKR cycle by 15%."
                  </p>
                </DokiCard>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AppLayout>
  );
};

export default DelegationPage;
