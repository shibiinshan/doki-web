import React from "react";
import { motion } from "framer-motion";
import {
  BarChart3,
  Target,
  Users,
  Share2,
  TrendingUp,
  TrendingDown,
  Calendar,
  Clock,
  CheckCircle2,
  ArrowRight
} from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { AppLayout } from "@/components/layout/AppLayout";
import { DokiCard } from "@/components/ui/DokiCard";
import { ScoreBar } from "@/components/ui/ScoreBar";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const weeklyData = {
  focusScore: { current: 78, previous: 72, change: "+8%" },
  collaborationScore: { current: 85, previous: 82, change: "+4%" },
  delegationScore: { current: 62, previous: 58, change: "+7%" },
  deepWorkHours: 18.5,
  meetingsAttended: 12,
  tasksDelegated: 5,
  focusStreakDays: 3,
};

const weeklyBreakdown = [
  { day: "Mon", focus: 4.2, meetings: 2, delegated: 1 },
  { day: "Tue", focus: 3.8, meetings: 3, delegated: 0 },
  { day: "Wed", focus: 5.1, meetings: 1, delegated: 2 },
  { day: "Thu", focus: 3.2, meetings: 4, delegated: 1 },
  { day: "Fri", focus: 2.2, meetings: 2, delegated: 1 },
];

const achievements = [
  { id: 1, title: "Focus Champion", description: "3 consecutive days of 4+ hour focus", icon: Target, earned: true },
  { id: 2, title: "Team Player", description: "Attended all standup meetings", icon: Users, earned: true },
  { id: 3, title: "Delegation Master", description: "Delegated 10 tasks this month", icon: Share2, earned: false },
];

const InsightsPage = () => {
  const maxFocus = Math.max(...weeklyBreakdown.map(d => d.focus));

  return (
    <AppLayout>
      <div className="relative min-h-[calc(100vh-4rem)] overflow-hidden">
        {/* Immersive Background */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-[10%] left-[-5%] w-[450px] h-[450px] bg-primary/5 blur-[120px] rounded-full animate-soft-pulse" />
          <div className="absolute bottom-0 right-[15%] w-[500px] h-[500px] bg-primary/3 blur-[100px] rounded-full animate-slow-drift" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative z-10 p-4 sm:p-5 lg:p-6 pb-24 lg:pb-8 space-y-4"
        >
          <PageHeader
            title="Weekly Insights"
            description="Intelligence snapshot for Dec 23 - Dec 29"
          >
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Calendar className="w-4 h-4 mr-2" />
                This Week
              </Button>
              <Button variant="ghost" size="sm">
                Export
              </Button>
            </div>
          </PageHeader>

          {/* Score Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <DokiCard variant="glass" hover={false} className="p-4 border-primary/20 bg-primary/5">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center border border-primary/10">
                    <Target className="w-4.5 h-4.5 text-primary" />
                  </div>
                  <span className="text-sm font-black text-foreground uppercase tracking-widest">Focus</span>
                </div>
                <div className="flex items-center gap-1 text-[11px] text-primary font-black uppercase">
                  <TrendingUp className="w-3.5 h-3.5" />
                  {weeklyData.focusScore.change}
                </div>
              </div>
              <div className="text-3xl font-bold text-foreground tracking-tight">{weeklyData.focusScore.current}</div>
              <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mt-1">vs {weeklyData.focusScore.previous} baseline</p>
            </DokiCard>

            <DokiCard variant="glass" hover={false} className="p-4 border-blue-500/20 bg-blue-500/5">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-blue-500/10 flex items-center justify-center border border-blue-500/10">
                    <Users className="w-4.5 h-4.5 text-blue-500" />
                  </div>
                  <span className="text-sm font-black text-foreground uppercase tracking-widest">Team</span>
                </div>
                <div className="flex items-center gap-1 text-[11px] text-blue-500 font-black uppercase">
                  <TrendingUp className="w-3.5 h-3.5" />
                  {weeklyData.collaborationScore.change}
                </div>
              </div>
              <div className="text-3xl font-bold text-foreground tracking-tight">{weeklyData.collaborationScore.current}</div>
              <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mt-1">vs {weeklyData.collaborationScore.previous} baseline</p>
            </DokiCard>

            <DokiCard variant="glass" hover={false} className="p-4 border-purple-500/20 bg-purple-500/5">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-purple-500/10 flex items-center justify-center border border-purple-500/10">
                    <Share2 className="w-4.5 h-4.5 text-purple-500" />
                  </div>
                  <span className="text-sm font-black text-foreground uppercase tracking-widest">Leverage</span>
                </div>
                <div className="flex items-center gap-1 text-[11px] text-purple-500 font-black uppercase">
                  <TrendingUp className="w-3.5 h-3.5" />
                  {weeklyData.delegationScore.change}
                </div>
              </div>
              <div className="text-3xl font-bold text-foreground tracking-tight">{weeklyData.delegationScore.current}</div>
              <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mt-1">vs {weeklyData.delegationScore.previous} baseline</p>
            </DokiCard>
          </div>

          {/* Weekly Stats Block */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <DokiCard variant="glass" hover={false} className="text-center p-3.5 border-border/10">
              <div className="w-8 h-8 rounded-lg bg-primary/5 flex items-center justify-center mx-auto mb-2 text-primary">
                <Clock className="w-4 h-4" />
              </div>
              <p className="text-xl font-bold text-foreground tracking-tight">{weeklyData.deepWorkHours}h</p>
              <p className="text-[9px] font-black text-muted-foreground uppercase tracking-widest">Flow Time</p>
            </DokiCard>
            <DokiCard variant="glass" hover={false} className="text-center p-3.5 border-border/10">
              <div className="w-8 h-8 rounded-lg bg-blue-500/5 flex items-center justify-center mx-auto mb-2 text-blue-500">
                <Users className="w-4 h-4" />
              </div>
              <p className="text-xl font-bold text-foreground tracking-tight">{weeklyData.meetingsAttended}</p>
              <p className="text-[9px] font-black text-muted-foreground uppercase tracking-widest">Syncs</p>
            </DokiCard>
            <DokiCard variant="glass" hover={false} className="text-center p-3.5 border-border/10">
              <div className="w-8 h-8 rounded-lg bg-purple-500/5 flex items-center justify-center mx-auto mb-2 text-purple-500">
                <Share2 className="w-4 h-4" />
              </div>
              <p className="text-xl font-bold text-foreground tracking-tight">{weeklyData.tasksDelegated}</p>
              <p className="text-[9px] font-black text-muted-foreground uppercase tracking-widest">Moved Items</p>
            </DokiCard>
            <DokiCard variant="glass" hover={false} className="text-center p-3.5 border-border/10">
              <div className="w-8 h-8 rounded-lg bg-primary/5 flex items-center justify-center mx-auto mb-2 text-primary">
                <Target className="w-4 h-4" />
              </div>
              <p className="text-xl font-bold text-foreground tracking-tight">{weeklyData.focusStreakDays}d</p>
              <p className="text-[9px] font-black text-muted-foreground uppercase tracking-widest">Momentum</p>
            </DokiCard>
          </div>

          {/* Chart Section */}
          <DokiCard variant="glass" hover={false} className="p-5 border-border/10 rounded-2xl">
            <div className="flex items-center gap-2 mb-6 px-1">
              <div className="w-7 h-7 rounded-lg bg-primary/5 flex items-center justify-center">
                <BarChart3 className="w-3.5 h-3.5 text-primary" />
              </div>
              <h3 className="text-sm font-black text-muted-foreground uppercase tracking-[0.2em]">Flow Activity</h3>
            </div>
            <div className="flex items-end justify-between gap-3 h-32 px-2">
              {weeklyBreakdown.map((day, index) => (
                <motion.div
                  key={day.day}
                  initial={{ height: 0 }}
                  animate={{ height: `${(day.focus / maxFocus) * 100}%` }}
                  transition={{ duration: 0.8, ease: "easeOut", delay: index * 0.05 }}
                  className="flex-1 flex flex-col items-center gap-2 group"
                >
                  <div
                    className="w-full rounded-t-xl gradient-primary opacity-80 group-hover:opacity-100 transition-opacity shadow-sm relative overflow-hidden"
                    style={{ height: '100%' }}
                  >
                    <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-20 transition-opacity" />
                  </div>
                  <span className="text-[10px] font-black font-mono text-muted-foreground uppercase tracking-widest">{day.day}</span>
                </motion.div>
              ))}
            </div>
          </DokiCard>

          {/* Achievements Grid */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 px-1">
              <div className="w-7 h-7 rounded-lg bg-primary/5 flex items-center justify-center">
                <Target className="w-3.5 h-3.5 text-primary" />
              </div>
              <h3 className="text-sm font-black text-muted-foreground uppercase tracking-[0.2em]">Professional Milestones</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {achievements.map((achievement, index) => (
                <motion.div
                  key={achievement.id}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <DokiCard
                    variant="glass"
                    hover={achievement.earned}
                    className={cn(
                      "p-4 border-border/10 rounded-2xl group transition-all",
                      !achievement.earned && "opacity-40 grayscale-[0.5]"
                    )}
                  >
                    <div className="flex items-start gap-4">
                      <div className={cn(
                        "w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 shadow-sm",
                        achievement.earned ? "gradient-primary text-white" : "bg-muted text-muted-foreground"
                      )}>
                        <achievement.icon className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="text-sm font-bold text-foreground tracking-tight">{achievement.title}</h4>
                          {achievement.earned && <CheckCircle2 className="w-3.5 h-3.5 text-primary" />}
                        </div>
                        <p className="text-[11px] font-medium text-muted-foreground mt-1 leading-relaxed">{achievement.description}</p>
                      </div>
                    </div>
                  </DokiCard>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </AppLayout>
  );
};

export default InsightsPage;
