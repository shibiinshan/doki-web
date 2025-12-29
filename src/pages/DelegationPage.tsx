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
      <div className="p-4 sm:p-6 lg:p-8 pb-24 lg:pb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          {/* Header */}
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-foreground">Delegation</h1>
            <p className="text-muted-foreground">Distribute tasks and balance workload</p>
          </div>

          {/* Workload Alert */}
          <DokiCard variant="delegation" hover={false}>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-delegation/20 flex items-center justify-center shrink-0">
                  <AlertCircle className="w-6 h-6 text-delegation" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">You're overloaded</h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    Consider delegating 3 tasks to balance your workload. Your team has capacity!
                  </p>
                </div>
              </div>
              <Button className="bg-delegation text-primary-foreground hover:bg-delegation/90 shrink-0">
                Auto-Delegate
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </DokiCard>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Tasks to Delegate */}
            <div className="lg:col-span-2">
              <h2 className="text-lg font-semibold text-foreground mb-4">Tasks to Delegate</h2>
              <div className="space-y-4">
                {mockTasks.map((task, index) => (
                  <motion.div
                    key={task.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <DokiCard 
                      variant={delegatedTasks.includes(task.id) ? "default" : "elevated"} 
                      hover={false}
                      className={cn(
                        delegatedTasks.includes(task.id) && "opacity-60"
                      )}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className={cn(
                              "font-semibold text-foreground",
                              delegatedTasks.includes(task.id) && "line-through"
                            )}>
                              {task.title}
                            </h3>
                            <span className={cn(
                              "px-2 py-0.5 rounded text-xs font-medium capitalize",
                              task.priority === "high" && "bg-score-low/10 text-score-low",
                              task.priority === "medium" && "bg-score-warning/10 text-score-warning",
                              task.priority === "low" && "bg-score-good/10 text-score-good"
                            )}>
                              {task.priority}
                            </span>
                          </div>
                          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <User className="w-4 h-4" />
                              Suggested: <span className="text-delegation font-medium">{task.suggestedAssignee}</span>
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="w-4 h-4" />
                              {task.estimatedTime}
                            </span>
                          </div>
                          <div className="mt-3 p-3 rounded-lg bg-delegation/10 flex items-start gap-2">
                            <Lightbulb className="w-4 h-4 text-delegation shrink-0 mt-0.5" />
                            <p className="text-sm text-foreground">{task.reason}</p>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          {delegatedTasks.includes(task.id) ? (
                            <Button variant="ghost" size="sm" disabled className="text-focus">
                              <CheckCircle2 className="w-4 h-4 mr-1" />
                              Delegated
                            </Button>
                          ) : (
                            <>
                              <Button variant="outline" size="sm">
                                Edit
                              </Button>
                              <Button 
                                size="sm" 
                                className="bg-delegation text-primary-foreground hover:bg-delegation/90"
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

            {/* Team Capacity */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Users className="w-5 h-5 text-muted-foreground" />
                <h2 className="text-lg font-semibold text-foreground">Team Capacity</h2>
              </div>
              <div className="space-y-4">
                {mockTeamMembers.map((member, index) => (
                  <motion.div
                    key={member.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <DokiCard variant="default" hover={false} className="p-4">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 rounded-full bg-delegation/10 flex items-center justify-center">
                          <span className="text-sm font-semibold text-delegation">{member.avatar}</span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-foreground truncate">{member.name}</p>
                          <p className="text-xs text-muted-foreground">{member.role}</p>
                        </div>
                      </div>
                      <div className="space-y-1">
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Capacity</span>
                          <span className={cn(
                            "font-medium",
                            member.capacity >= 70 && "text-score-good",
                            member.capacity >= 40 && member.capacity < 70 && "text-score-warning",
                            member.capacity < 40 && "text-score-low"
                          )}>
                            {member.capacity}% available
                          </span>
                        </div>
                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${member.capacity}%` }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className={cn(
                              "h-full rounded-full",
                              member.capacity >= 70 && "bg-score-good",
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

              {/* Delegation Score */}
              <DokiCard variant="elevated" hover={false} className="mt-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-delegation/10 flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-delegation" />
                  </div>
                  <span className="font-semibold text-foreground">Delegation Score</span>
                </div>
                <ScoreBar 
                  score={62} 
                  label="" 
                  trend="up"
                  trendValue="+5%"
                />
                <p className="text-sm text-muted-foreground mt-3">
                  Delegating more could accelerate OKR progress by 15%.
                </p>
              </DokiCard>
            </div>
          </div>
        </motion.div>
      </div>
    </AppLayout>
  );
};

export default DelegationPage;
