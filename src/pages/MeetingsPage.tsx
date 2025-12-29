import React from "react";
import { motion } from "framer-motion";
import { 
  Calendar, 
  Clock, 
  Users, 
  AlertTriangle,
  CheckCircle2,
  XCircle,
  MessageSquare,
  Video,
  ArrowRight,
  Lightbulb
} from "lucide-react";
import { AppLayout } from "@/components/layout/AppLayout";
import { DokiCard } from "@/components/ui/DokiCard";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const mockMeetings = [
  { 
    id: 1, 
    title: "Daily Standup", 
    time: "10:00 AM", 
    duration: "15 min",
    participants: 5,
    hasAgenda: true,
    status: "upcoming",
    suggestion: null
  },
  { 
    id: 2, 
    title: "Design Review", 
    time: "2:00 PM", 
    duration: "1 hour",
    participants: 8,
    hasAgenda: false,
    status: "warning",
    suggestion: "This meeting may be low-value. Consider marking optional."
  },
  { 
    id: 3, 
    title: "Sprint Planning", 
    time: "4:00 PM", 
    duration: "2 hours",
    participants: 12,
    hasAgenda: true,
    status: "conflict",
    suggestion: "This meeting overlaps with your Focus block. Reschedule?"
  },
  { 
    id: 4, 
    title: "1:1 with Manager", 
    time: "5:30 PM", 
    duration: "30 min",
    participants: 2,
    hasAgenda: true,
    status: "async",
    suggestion: "This can be async. Suggest shared note instead."
  },
];

const mockInsights = [
  { label: "Meetings today", value: "4", color: "text-collaboration" },
  { label: "Total time", value: "3h 45m", color: "text-muted-foreground" },
  { label: "Recurring", value: "2", color: "text-delegation" },
  { label: "With agenda", value: "3/4", color: "text-focus" },
];

const MeetingsPage = () => {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case "upcoming":
        return <CheckCircle2 className="w-5 h-5 text-focus" />;
      case "warning":
        return <AlertTriangle className="w-5 h-5 text-score-warning" />;
      case "conflict":
        return <XCircle className="w-5 h-5 text-score-low" />;
      case "async":
        return <MessageSquare className="w-5 h-5 text-collaboration" />;
      default:
        return <Clock className="w-5 h-5 text-muted-foreground" />;
    }
  };

  const getStatusBg = (status: string) => {
    switch (status) {
      case "upcoming":
        return "border-l-focus";
      case "warning":
        return "border-l-score-warning";
      case "conflict":
        return "border-l-score-low";
      case "async":
        return "border-l-collaboration";
      default:
        return "border-l-muted";
    }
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
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-foreground">Meetings</h1>
              <p className="text-muted-foreground">Meeting intelligence and optimization</p>
            </div>
            <Button className="gradient-primary text-primary-foreground">
              <Video className="w-4 h-4 mr-2" />
              Schedule Meeting
            </Button>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {mockInsights.map((insight, index) => (
              <motion.div
                key={insight.label}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
              >
                <DokiCard variant="elevated" hover={false} className="text-center p-4">
                  <p className={cn("text-2xl sm:text-3xl font-bold", insight.color)}>{insight.value}</p>
                  <p className="text-xs sm:text-sm text-muted-foreground mt-1">{insight.label}</p>
                </DokiCard>
              </motion.div>
            ))}
          </div>

          {/* Today's Meetings */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Calendar className="w-5 h-5 text-muted-foreground" />
              <h2 className="text-lg font-semibold text-foreground">Today's Schedule</h2>
            </div>
            <div className="space-y-4">
              {mockMeetings.map((meeting, index) => (
                <motion.div
                  key={meeting.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <DokiCard 
                    variant="elevated" 
                    hover={false}
                    className={cn("border-l-4", getStatusBg(meeting.status))}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex items-start gap-4">
                        {getStatusIcon(meeting.status)}
                        <div>
                          <h3 className="font-semibold text-foreground">{meeting.title}</h3>
                          <div className="flex flex-wrap items-center gap-3 mt-1 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Clock className="w-4 h-4" />
                              {meeting.time}
                            </span>
                            <span>{meeting.duration}</span>
                            <span className="flex items-center gap-1">
                              <Users className="w-4 h-4" />
                              {meeting.participants}
                            </span>
                            {!meeting.hasAgenda && (
                              <span className="text-score-warning text-xs font-medium">No agenda</span>
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 ml-9 sm:ml-0">
                        <Button variant="outline" size="sm">
                          Details
                        </Button>
                        <Button variant="ghost" size="sm">
                          <ArrowRight className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>

                    {meeting.suggestion && (
                      <div className={cn(
                        "mt-4 p-3 rounded-lg flex items-start gap-3",
                        meeting.status === "warning" && "bg-score-warning/10",
                        meeting.status === "conflict" && "bg-score-low/10",
                        meeting.status === "async" && "bg-collaboration/10"
                      )}>
                        <Lightbulb className={cn(
                          "w-4 h-4 shrink-0 mt-0.5",
                          meeting.status === "warning" && "text-score-warning",
                          meeting.status === "conflict" && "text-score-low",
                          meeting.status === "async" && "text-collaboration"
                        )} />
                        <p className="text-sm text-foreground">{meeting.suggestion}</p>
                      </div>
                    )}
                  </DokiCard>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Meeting Tips */}
          <DokiCard variant="collaboration" hover={false}>
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-collaboration/20 flex items-center justify-center shrink-0">
                <Lightbulb className="w-6 h-6 text-collaboration" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">Meeting Best Practices</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-focus" />
                    Always include an agenda for meetings with more than 3 participants
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-focus" />
                    Consider async alternatives for information-sharing meetings
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-focus" />
                    Review recurring meetings monthly for continued relevance
                  </li>
                </ul>
              </div>
            </div>
          </DokiCard>
        </motion.div>
      </div>
    </AppLayout>
  );
};

export default MeetingsPage;
