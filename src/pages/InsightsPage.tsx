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
      <div className="p-4 sm:p-6 lg:p-8 pb-24 lg:pb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-foreground">Weekly Insights</h1>
              <p className="text-muted-foreground">Dec 23 - Dec 29, 2024</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Calendar className="w-4 h-4 mr-2" />
                This Week
              </Button>
              <Button variant="ghost" size="sm">
                Export
              </Button>
            </div>
          </div>

          {/* Score Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <DokiCard variant="focus" hover={false}>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-focus/20 flex items-center justify-center">
                    <Target className="w-5 h-5 text-focus" />
                  </div>
                  <span className="font-semibold text-foreground">Focus</span>
                </div>
                <div className="flex items-center gap-1 text-sm text-focus font-medium">
                  <TrendingUp className="w-4 h-4" />
                  {weeklyData.focusScore.change}
                </div>
              </div>
              <div className="text-4xl font-bold text-foreground mb-2">{weeklyData.focusScore.current}</div>
              <p className="text-sm text-muted-foreground">vs {weeklyData.focusScore.previous} last week</p>
            </DokiCard>

            <DokiCard variant="collaboration" hover={false}>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-collaboration/20 flex items-center justify-center">
                    <Users className="w-5 h-5 text-collaboration" />
                  </div>
                  <span className="font-semibold text-foreground">Collaboration</span>
                </div>
                <div className="flex items-center gap-1 text-sm text-collaboration font-medium">
                  <TrendingUp className="w-4 h-4" />
                  {weeklyData.collaborationScore.change}
                </div>
              </div>
              <div className="text-4xl font-bold text-foreground mb-2">{weeklyData.collaborationScore.current}</div>
              <p className="text-sm text-muted-foreground">vs {weeklyData.collaborationScore.previous} last week</p>
            </DokiCard>

            <DokiCard variant="delegation" hover={false}>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-delegation/20 flex items-center justify-center">
                    <Share2 className="w-5 h-5 text-delegation" />
                  </div>
                  <span className="font-semibold text-foreground">Delegation</span>
                </div>
                <div className="flex items-center gap-1 text-sm text-delegation font-medium">
                  <TrendingUp className="w-4 h-4" />
                  {weeklyData.delegationScore.change}
                </div>
              </div>
              <div className="text-4xl font-bold text-foreground mb-2">{weeklyData.delegationScore.current}</div>
              <p className="text-sm text-muted-foreground">vs {weeklyData.delegationScore.previous} last week</p>
            </DokiCard>
          </div>

          {/* Weekly Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <DokiCard variant="elevated" hover={false} className="text-center p-4">
              <Clock className="w-6 h-6 text-focus mx-auto mb-2" />
              <p className="text-2xl font-bold text-foreground">{weeklyData.deepWorkHours}h</p>
              <p className="text-xs text-muted-foreground">Deep Work</p>
            </DokiCard>
            <DokiCard variant="elevated" hover={false} className="text-center p-4">
              <Users className="w-6 h-6 text-collaboration mx-auto mb-2" />
              <p className="text-2xl font-bold text-foreground">{weeklyData.meetingsAttended}</p>
              <p className="text-xs text-muted-foreground">Meetings</p>
            </DokiCard>
            <DokiCard variant="elevated" hover={false} className="text-center p-4">
              <Share2 className="w-6 h-6 text-delegation mx-auto mb-2" />
              <p className="text-2xl font-bold text-foreground">{weeklyData.tasksDelegated}</p>
              <p className="text-xs text-muted-foreground">Delegated</p>
            </DokiCard>
            <DokiCard variant="elevated" hover={false} className="text-center p-4">
              <Target className="w-6 h-6 text-primary mx-auto mb-2" />
              <p className="text-2xl font-bold text-foreground">{weeklyData.focusStreakDays}</p>
              <p className="text-xs text-muted-foreground">Day Streak</p>
            </DokiCard>
          </div>

          {/* Chart */}
          <DokiCard variant="elevated" hover={false}>
            <h3 className="text-lg font-semibold text-foreground mb-6">Focus Hours by Day</h3>
            <div className="flex items-end justify-between gap-2 h-40">
              {weeklyBreakdown.map((day, index) => (
                <motion.div
                  key={day.day}
                  initial={{ height: 0 }}
                  animate={{ height: `${(day.focus / maxFocus) * 100}%` }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex-1 flex flex-col items-center gap-2"
                >
                  <div 
                    className="w-full rounded-t-lg gradient-primary"
                    style={{ height: '100%' }}
                  />
                  <span className="text-xs text-muted-foreground">{day.day}</span>
                </motion.div>
              ))}
            </div>
          </DokiCard>

          {/* Achievements */}
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-4">Achievements</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {achievements.map((achievement, index) => (
                <motion.div
                  key={achievement.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <DokiCard 
                    variant={achievement.earned ? "elevated" : "default"} 
                    hover={false}
                    className={cn(!achievement.earned && "opacity-50")}
                  >
                    <div className="flex items-start gap-4">
                      <div className={cn(
                        "w-12 h-12 rounded-xl flex items-center justify-center shrink-0",
                        achievement.earned ? "gradient-primary" : "bg-muted"
                      )}>
                        <achievement.icon className={cn(
                          "w-6 h-6",
                          achievement.earned ? "text-primary-foreground" : "text-muted-foreground"
                        )} />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-semibold text-foreground">{achievement.title}</h4>
                          {achievement.earned && <CheckCircle2 className="w-4 h-4 text-focus" />}
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">{achievement.description}</p>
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
