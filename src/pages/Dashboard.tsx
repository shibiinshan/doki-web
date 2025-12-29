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
import { AppLayout } from "@/components/layout/AppLayout";
import { DokiCard } from "@/components/ui/DokiCard";
import { ScoreBar } from "@/components/ui/ScoreBar";
import { ModeCard } from "@/components/ui/ModeCard";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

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

  return (
    <AppLayout>
      <div className="p-4 sm:p-6 lg:p-8 pb-24 lg:pb-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="space-y-6"
        >
          {/* Header */}
          <motion.div variants={itemVariants} className="space-y-1">
            <h1 className="text-2xl sm:text-3xl font-bold text-foreground">Good morning, John</h1>
            <p className="text-muted-foreground">Here's your productivity overview for today</p>
          </motion.div>

          {/* Suggested Mode Card */}
          <motion.div variants={itemVariants}>
            <DokiCard 
              variant="focus" 
              hover={false}
              className="relative overflow-hidden"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-xl flex items-center justify-center shrink-0 bg-focus/20">
                    <Target className="w-7 h-7 text-focus" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-1">Today's Suggested Mode</p>
                    <h2 className="text-2xl font-bold capitalize text-focus">
                      Focus Mode
                    </h2>
                    <p className="text-sm text-muted-foreground mt-1">{mockData.modeReason}</p>
                  </div>
                </div>
                <Button className="gradient-primary text-primary-foreground shadow-glow shrink-0">
                  Activate Mode
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </DokiCard>
          </motion.div>

          {/* Scores Grid */}
          <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <DokiCard variant="elevated" hover={false}>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-focus/10 flex items-center justify-center">
                  <Target className="w-5 h-5 text-focus" />
                </div>
                <span className="font-semibold text-foreground">Focus Score</span>
              </div>
              <ScoreBar 
                score={mockData.focusScore} 
                label="" 
                trend={mockData.focusTrend}
                trendValue={mockData.focusTrendValue}
              />
              <p className="text-sm text-muted-foreground mt-3">
                Your Focus score improved by 8% this week.
              </p>
            </DokiCard>

            <DokiCard variant="elevated" hover={false}>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-collaboration/10 flex items-center justify-center">
                  <Users className="w-5 h-5 text-collaboration" />
                </div>
                <span className="font-semibold text-foreground">Collaboration Score</span>
              </div>
              <ScoreBar 
                score={mockData.collaborationScore} 
                label="" 
                trend={mockData.collaborationTrend}
                trendValue={mockData.collaborationTrendValue}
              />
              <p className="text-sm text-muted-foreground mt-3">
                Your Collaboration score is strong today.
              </p>
            </DokiCard>

            <DokiCard variant="elevated" hover={false}>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-delegation/10 flex items-center justify-center">
                  <Share2 className="w-5 h-5 text-delegation" />
                </div>
                <span className="font-semibold text-foreground">Delegation Score</span>
              </div>
              <ScoreBar 
                score={mockData.delegationScore} 
                label="" 
                trend="neutral"
              />
              <p className="text-sm text-muted-foreground mt-3">
                You have {mockData.delegationTasks.length} tasks to delegate.
              </p>
            </DokiCard>
          </motion.div>

          {/* Mode Selector & AI Suggestions */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Mode Selector */}
            <motion.div variants={itemVariants}>
              <h3 className="text-lg font-semibold text-foreground mb-4">Work Mode</h3>
              <div className="space-y-3">
                <ModeCard
                  mode="focus"
                  title="Focus Mode"
                  description="Deep work, minimize interruptions, protect your flow"
                  isActive={activeMode === "focus"}
                  onClick={() => setActiveMode("focus")}
                />
                <ModeCard
                  mode="collaboration"
                  title="Collaboration Mode"
                  description="Meetings, team communication, reviews"
                  isActive={activeMode === "collaboration"}
                  onClick={() => setActiveMode("collaboration")}
                />
                <ModeCard
                  mode="delegation"
                  title="Delegation Mode"
                  description="Task distribution, team capacity management"
                  isActive={activeMode === "delegation"}
                  onClick={() => setActiveMode("delegation")}
                />
              </div>
            </motion.div>

            {/* AI Suggestions & Upcoming */}
            <motion.div variants={itemVariants} className="space-y-6">
              {/* AI Suggestions */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Lightbulb className="w-5 h-5 text-primary" />
                  <h3 className="text-lg font-semibold text-foreground">AI Suggestions</h3>
                </div>
                <div className="space-y-3">
                  {mockData.aiSuggestions.map((suggestion, index) => (
                    <motion.div
                      key={suggestion.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className={cn(
                        "p-4 rounded-lg border flex items-start gap-3",
                        suggestion.type === "warning" && "bg-score-warning/10 border-score-warning/30",
                        suggestion.type === "success" && "bg-score-excellent/10 border-score-excellent/30",
                        suggestion.type === "info" && "bg-collaboration/10 border-collaboration/30"
                      )}
                    >
                      {suggestion.type === "warning" && <AlertTriangle className="w-5 h-5 text-score-warning shrink-0" />}
                      {suggestion.type === "success" && <CheckCircle2 className="w-5 h-5 text-score-excellent shrink-0" />}
                      {suggestion.type === "info" && <Lightbulb className="w-5 h-5 text-collaboration shrink-0" />}
                      <p className="text-sm text-foreground">{suggestion.text}</p>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Upcoming Meetings */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Calendar className="w-5 h-5 text-muted-foreground" />
                  <h3 className="text-lg font-semibold text-foreground">Upcoming</h3>
                </div>
                <DokiCard variant="default" hover={false} className="p-0 divide-y divide-border">
                  {mockData.upcomingMeetings.map((meeting) => (
                    <div key={meeting.id} className="p-4 flex items-center justify-between">
                      <div>
                        <p className="font-medium text-foreground">{meeting.title}</p>
                        <p className="text-sm text-muted-foreground">{meeting.duration}</p>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Clock className="w-4 h-4" />
                        <span className="text-sm font-medium">{meeting.time}</span>
                      </div>
                    </div>
                  ))}
                </DokiCard>
              </div>
            </motion.div>
          </div>

          {/* Delegation Opportunities */}
          <motion.div variants={itemVariants}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-foreground">Delegation Opportunities</h3>
              <Button variant="ghost" size="sm" className="text-primary">
                View All
                <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {mockData.delegationTasks.map((task) => (
                <DokiCard key={task.id} variant="default">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-medium text-foreground">{task.title}</h4>
                      <p className="text-sm text-muted-foreground mt-1">
                        Suggested: <span className="text-primary font-medium">{task.assignee}</span>
                      </p>
                    </div>
                    <span className={cn(
                      "px-2 py-1 rounded text-xs font-medium capitalize",
                      task.priority === "high" && "bg-score-low/10 text-score-low",
                      task.priority === "medium" && "bg-score-warning/10 text-score-warning",
                      task.priority === "low" && "bg-score-good/10 text-score-good"
                    )}>
                      {task.priority}
                    </span>
                  </div>
                  <Button size="sm" className="mt-4 w-full gradient-primary text-primary-foreground">
                    Delegate Now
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
