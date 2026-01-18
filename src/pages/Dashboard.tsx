import React from "react";
import { motion } from "framer-motion";
import {
  Target,
  Users,
  Share2,
  TrendingUp,
  Clock,
  Lightbulb,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Calendar
} from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { AppLayout } from "@/components/layout/AppLayout";
import { DokiCard } from "@/components/ui/DokiCard";
import { ScoreBar } from "@/components/ui/ScoreBar";
import { ModeCard } from "@/components/ui/ModeCard";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useAuth } from "@/contexts/AuthContext";

// Mock data - would come from API
const mockData = {
  suggestedMode: "focus" as const,
  modeReason: "You have a 2-hour free block — ideal for Focus Mode.",
  focusScore: 78,
  focusTrend: "up" as const,
  focusTrendValue: "+8%",
  collaborationScore: 85,
  collaborationTrend: "up" as const,
  collaborationTrendValue: "+3%",
  delegationScore: 62,
  delegationTasks: [
    { id: 1, title: "Update documentation", assignee: "Ravi", priority: "medium" },
    { id: 2, title: "Code review for PR #234", assignee: "Sara", priority: "low" },
  ],
  aiSuggestions: [
    { id: 1, text: "You're overloaded — consider moving Sprint Review to next week.", type: "warning" },
    { id: 2, text: "Your focus time improved by 45 minutes this week!", type: "success" },
    { id: 3, text: "This meeting overlaps with Focus time. Consider rescheduling.", type: "info" },
  ],
  upcomingMeetings: [
    { id: 1, title: "Standup", time: "10:00 AM", duration: "15 min" },
    { id: 2, title: "Design Review", time: "2:00 PM", duration: "1 hour" },
  ],
};

const Dashboard = () => {
  const [activeMode, setActiveMode] = React.useState<string>(mockData.suggestedMode);
  const { user, logout } = useAuth();
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  const getGreeting = () => {
    const indiaTime = new Date().toLocaleString("en-US", {
      timeZone: "Asia/Kolkata",
      hour: "numeric",
      hour12: false,
    });

    const hour = Number(indiaTime);

    if (hour < 12) return "Good morning";
    if (hour < 18) return "Good afternoon";
    return "Good evening";
  };




  return (
    <AppLayout>
      <div className="relative min-h-[calc(100vh-4rem)] overflow-hidden">
        {/* Immersive Background */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-[10%] w-[500px] h-[500px] bg-primary/5 blur-[120px] rounded-full animate-slow-drift" />
          <div className="absolute bottom-[10%] left-[-5%] w-[400px] h-[400px] bg-primary/3 blur-[100px] rounded-full animate-soft-pulse" />
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="relative z-10 p-4 sm:p-5 lg:p-6 pb-24 lg:pb-8 space-y-4"
        >
          <PageHeader
            title={`${getGreeting()}, ${user?.name}`}
            description="Your personal productivity pulse for today"
          />

          {/* Suggested Mode Card */}
          <motion.div variants={itemVariants}>
            <DokiCard
              variant="focus"
              hover={false}
              className="relative overflow-hidden glass-effect border-primary/20 p-4 sm:p-5"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 bg-primary/10 ring-1 ring-primary/20">
                    <Target className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-primary/70 uppercase tracking-widest mb-1">Optimal State</p>
                    <h2 className="text-lg font-bold capitalize text-foreground tracking-tight">
                      Deep Focus Recommended
                    </h2>
                    <p className="text-sm text-muted-foreground mt-0.5 font-medium">{mockData.modeReason}</p>
                  </div>
                </div>
                <Button className="gradient-primary text-primary-foreground shadow-md h-9 px-5 rounded-xl text-xs font-bold shrink-0">
                  Activate Now
                  <ArrowRight className="w-3.5 h-3.5 ml-2" />
                </Button>
              </div>
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-2xl -mr-16 -mt-16 rounded-full" />
            </DokiCard>
          </motion.div>

          {/* Scores Grid */}
          <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <DokiCard variant="glass" hover={false} className="p-4.5 border-border/10">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-9 h-9 rounded-lg bg-primary/5 flex items-center justify-center">
                  <Target className="w-4.5 h-4.5 text-primary" />
                </div>
                <span className="text-sm font-black text-foreground uppercase tracking-widest">Focus</span>
              </div>
              <ScoreBar
                score={mockData.focusScore}
                label=""
                trend={mockData.focusTrend}
                trendValue={mockData.focusTrendValue}
              />
              <p className="text-[11px] text-muted-foreground mt-3 font-medium leading-relaxed">
                Your flow state duration increased by 8% this week.
              </p>
            </DokiCard>

            <DokiCard variant="glass" hover={false} className="p-4.5 border-border/10">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-9 h-9 rounded-lg bg-blue-500/5 flex items-center justify-center">
                  <Users className="w-4.5 h-4.5 text-blue-500" />
                </div>
                <span className="text-sm font-black text-foreground uppercase tracking-widest">Team</span>
              </div>
              <ScoreBar
                score={mockData.collaborationScore}
                label=""
                trend={mockData.collaborationTrend}
                trendValue={mockData.collaborationTrendValue}
              />
              <p className="text-[11px] text-muted-foreground mt-3 font-medium leading-relaxed">
                Response times and coordination remain exceptional.
              </p>
            </DokiCard>

            <DokiCard variant="glass" hover={false} className="p-4.5 border-border/10">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-9 h-9 rounded-lg bg-purple-500/5 flex items-center justify-center">
                  <Share2 className="w-4.5 h-4.5 text-purple-500" />
                </div>
                <span className="text-sm font-black text-foreground uppercase tracking-widest">Leverage</span>
              </div>
              <ScoreBar
                score={mockData.delegationScore}
                label=""
                trend="neutral"
              />
              <p className="text-[11px] text-muted-foreground mt-3 font-medium leading-relaxed">
                You have {mockData.delegationTasks.length} tasks ready for cross-team delegation.
              </p>
            </DokiCard>
          </motion.div>

          {/* Mode Selector & AI Suggestions */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {/* Mode Selector */}
            <motion.div variants={itemVariants}>
              <h3 className="text-sm font-black text-muted-foreground uppercase tracking-[0.2em] mb-3 px-1">Active States</h3>
              <div className="space-y-2">
                <ModeCard
                  mode="focus"
                  title="Focus Mode"
                  description="Mute noise, protect flow"
                  isActive={activeMode === "focus"}
                  onClick={() => setActiveMode("focus")}
                  className="rounded-2xl border-border/10"
                />
                <ModeCard
                  mode="collaboration"
                  title="Collaboration"
                  description="Team reviews & syncs"
                  isActive={activeMode === "collaboration"}
                  onClick={() => setActiveMode("collaboration")}
                  className="rounded-2xl border-border/10"
                />
                <ModeCard
                  mode="delegation"
                  title="Delegation"
                  description="Optimize team capacity"
                  isActive={activeMode === "delegation"}
                  onClick={() => setActiveMode("delegation")}
                  className="rounded-2xl border-border/10"
                />
              </div>
            </motion.div>

            {/* AI Suggestions & Upcoming */}
            <motion.div variants={itemVariants} className="space-y-5">
              {/* AI Suggestions */}
              <div>
                <div className="flex items-center gap-2 mb-3 px-1">
                  <div className="w-7 h-7 rounded-lg bg-primary/5 flex items-center justify-center">
                    <Lightbulb className="w-3.5 h-3.5 text-primary" />
                  </div>
                  <h3 className="text-sm font-black text-muted-foreground uppercase tracking-[0.2em]">Insights</h3>
                </div>
                <div className="space-y-2">
                  {mockData.aiSuggestions.map((suggestion, index) => (
                    <motion.div
                      key={suggestion.id}
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className={cn(
                        "p-3.5 rounded-xl border flex items-start gap-3 backdrop-blur-md transition-all",
                        suggestion.type === "warning" && "bg-score-warning/5 border-score-warning/20",
                        suggestion.type === "success" && "bg-score-excellent/5 border-score-excellent/20",
                        suggestion.type === "info" && "bg-blue-500/5 border-blue-500/20"
                      )}
                    >
                      {suggestion.type === "warning" && <AlertTriangle className="w-4 h-4 text-score-warning shrink-0" />}
                      {suggestion.type === "success" && <CheckCircle2 className="w-4 h-4 text-score-excellent shrink-0" />}
                      {suggestion.type === "info" && <Lightbulb className="w-4 h-4 text-blue-500 shrink-0" />}
                      <p className="text-xs font-medium text-foreground leading-snug">{suggestion.text}</p>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Upcoming Meetings */}
              <div>
                <div className="flex items-center gap-2 mb-3 px-1">
                  <div className="w-7 h-7 rounded-lg bg-muted/50 flex items-center justify-center">
                    <Calendar className="w-3.5 h-3.5 text-muted-foreground" />
                  </div>
                  <h3 className="text-sm font-black text-muted-foreground uppercase tracking-[0.2em]">Schedule</h3>
                </div>
                <DokiCard variant="glass" hover={false} className="p-0 overflow-hidden rounded-2xl border-border/10">
                  <div className="divide-y divide-border/10">
                    {mockData.upcomingMeetings.map((meeting) => (
                      <div key={meeting.id} className="p-3.5 flex items-center justify-between group hover:bg-white/5 transition-all">
                        <div>
                          <p className="text-sm font-bold text-foreground tracking-tight">{meeting.title}</p>
                          <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">{meeting.duration}</p>
                        </div>
                        <div className="flex items-center gap-2 text-primary font-black text-[10px] bg-primary/5 px-2.5 py-1 rounded-lg">
                          <Clock className="w-3.5 h-3.5" />
                          <span>{meeting.time}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </DokiCard>
              </div>
            </motion.div>
          </div>

          {/* Delegation Opportunities */}
          <motion.div variants={itemVariants}>
            <div className="flex items-center justify-between mb-3 px-1">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-purple-500/5 flex items-center justify-center">
                  <Share2 className="w-3.5 h-3.5 text-purple-500" />
                </div>
                <h3 className="text-sm font-black text-muted-foreground uppercase tracking-[0.2em]">Delegation</h3>
              </div>
              <Button variant="ghost" size="sm" className="text-[10px] font-black uppercase tracking-widest text-primary hover:bg-primary/5 h-8">
                View All Stack
                <ArrowRight className="w-3.5 h-3.5 ml-1" />
              </Button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {mockData.delegationTasks.map((task) => (
                <DokiCard key={task.id} variant="glass" className="p-4 rounded-2xl border-border/10 hover:border-primary/20 transition-all group">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h4 className="text-sm font-bold text-foreground tracking-tight">{task.title}</h4>
                      <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mt-1">
                        Best Fit: <span className="text-primary">{task.assignee}</span>
                      </p>
                    </div>
                    <span className={cn(
                      "px-2.5 py-1 rounded-lg text-[9px] font-black uppercase tracking-[0.15em]",
                      task.priority === "high" && "bg-score-low/10 text-score-low border border-score-low/20",
                      task.priority === "medium" && "bg-score-warning/10 text-score-warning border border-score-warning/20",
                      task.priority === "low" && "bg-score-good/10 text-score-good border border-score-good/20"
                    )}>
                      {task.priority}
                    </span>
                  </div>
                  <Button size="sm" className="w-full gradient-primary text-primary-foreground h-9 rounded-xl text-[10px] font-black uppercase tracking-[0.15em] shadow-sm transform group-hover:scale-[1.02] transition-all">
                    Delegate Goal
                  </Button>
                </DokiCard>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </AppLayout>
  );
};

export default Dashboard;
