import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  ArrowRight,
  ArrowLeft,
  Code,
  Briefcase,
  Users,
  LineChart,
  Sun,
  Sunset,
  Moon,
  Calendar,
  CheckCircle2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const roles = [
  { id: "engineer", label: "Engineer", icon: Code, description: "Software development & technical work" },
  { id: "manager", label: "Manager", icon: Briefcase, description: "Team leadership & project management" },
  { id: "designer", label: "Designer", icon: LineChart, description: "Product & visual design" },
  { id: "other", label: "Other", icon: Users, description: "Other professional role" },
];

const focusTimes = [
  { id: "morning", label: "Morning", icon: Sun, time: "6 AM - 12 PM" },
  { id: "afternoon", label: "Afternoon", icon: Sunset, time: "12 PM - 6 PM" },
  { id: "evening", label: "Evening", icon: Moon, time: "6 PM - 12 AM" },
];

import {
  GoogleCalendarIconV2,
  OutlookCalendarIcon,
  JiraIconFinal,
  GitHubIcon,
  GitLabIcon
} from "@/components/BrandIcons";

const integrations = [
  { id: "google-calendar", label: "Google Calendar", icon: GoogleCalendarIconV2, connected: false },
  { id: "outlook", label: "Outlook Calendar", icon: OutlookCalendarIcon, connected: false },
  { id: "jira", label: "Jira", icon: JiraIconFinal, connected: false },
  { id: "github", label: "GitHub", icon: GitHubIcon, connected: false },
  { id: "gitlab", label: "GitLab", icon: GitLabIcon, connected: false },
];

const Onboarding = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [selectedRole, setSelectedRole] = useState<string | null>(null);
  const [selectedFocusTime, setSelectedFocusTime] = useState<string | null>(null);
  const [meetingHours, setMeetingHours] = useState(3);
  const [connectedIntegrations, setConnectedIntegrations] = useState<string[]>([]);
  const [teamName, setTeamName] = useState("");

  const totalSteps = 5;

  const handleNext = () => {
    if (step < totalSteps - 1) {
      setStep(step + 1);
    } else {
      // Complete onboarding
      localStorage.setItem("doki-onboarded", "true");
      navigate("/dashboard");
    }
  };

  const handleBack = () => {
    if (step > 0) {
      setStep(step - 1);
    }
  };

  const toggleIntegration = (id: string) => {
    setConnectedIntegrations(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const canProceed = () => {
    switch (step) {
      case 0: return true;
      case 1: return selectedRole !== null;
      case 2: return selectedFocusTime !== null;
      case 3: return true;
      case 4: return true;
      default: return true;
    }
  };

  const renderStep = () => {
    switch (step) {
      case 0:
        return (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="text-center space-y-8 py-2"
          >
            <motion.div
              initial={{ scale: 0, rotate: -20 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{
                type: "spring",
                stiffness: 260,
                damping: 20,
                delay: 0.1
              }}
              className="w-24 h-24 mx-auto rounded-[2rem] bg-white dark:bg-card flex items-center justify-center shadow-glow p-1"
            >
              <img
                src="/icon.ico.jpeg"
                alt="App icon"
                className="w-16 h-16 object-contain rounded-[1.5rem]"
              />
            </motion.div>

            <div className="space-y-3">
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-gradient pb-1">
                Welcome to Doki
              </h1>
              <p className="text-base sm:text-lg text-muted-foreground max-w-lg mx-auto leading-relaxed">
                Your AI-powered productivity companion. Let's craft the perfect workspace for your focus and team.
              </p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-wrap justify-center gap-3"
            >
              {[
                { text: "Smart Focus", color: "bg-primary/10 text-primary border-primary/20" },
                { text: "Deep Work", color: "bg-primary/10 text-primary border-primary/20" },
                { text: "Team Flow", color: "bg-primary/10 text-primary border-primary/20" }
              ].map((feature, i) => (
                <span
                  key={feature.text}
                  className={cn(
                    "px-6 py-2.5 rounded-2xl border text-sm font-bold tracking-wide",
                    feature.color
                  )}
                >
                  {feature.text}
                </span>
              ))}
            </motion.div>
          </motion.div>
        );

      case 1:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-8 py-2"
          >
            <div className="text-center space-y-2">
              <h2 className="text-2xl font-bold tracking-tight text-foreground">What's your role?</h2>
              <p className="text-sm text-muted-foreground font-medium">This helps Doki personalize your deep work experience</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {roles.map((role) => (
                <motion.button
                  key={role.id}
                  whileHover={{ y: -2, scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => setSelectedRole(role.id)}
                  className={cn(
                    "p-5 rounded-[1.5rem] border-2 text-left transition-all duration-300 relative overflow-hidden group",
                    selectedRole === role.id
                      ? "border-primary bg-primary/10 shadow-lg shadow-primary/10"
                      : "border-border/50 hover:border-primary/30 bg-background/50 backdrop-blur-sm"
                  )}
                >
                  <div className={cn(
                    "w-10 h-10 rounded-xl flex items-center justify-center mb-3 transition-all",
                    selectedRole === role.id ? "bg-primary text-white" : "bg-muted text-muted-foreground group-hover:bg-primary/10 group-hover:text-primary"
                  )}>
                    <role.icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-base text-foreground tracking-tight">{role.label}</h3>
                  <p className="text-xs text-muted-foreground mt-1 font-medium leading-relaxed">{role.description}</p>
                </motion.button>
              ))}
            </div>
          </motion.div>
        );

      case 2:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-8 py-2"
          >
            <div className="text-center space-y-2">
              <h2 className="text-2xl font-bold tracking-tight text-foreground">Your Peak Hours</h2>
              <p className="text-sm text-muted-foreground font-medium">When do you focus best? We'll protect these hours.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {focusTimes.map((time) => (
                <motion.button
                  key={time.id}
                  whileHover={{ y: -2, scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => setSelectedFocusTime(time.id)}
                  className={cn(
                    "p-5 rounded-[1.5rem] border-2 text-center transition-all duration-300 bg-background/50 backdrop-blur-sm",
                    selectedFocusTime === time.id
                      ? "border-primary shadow-lg shadow-primary/10"
                      : "border-border/50 hover:border-primary/30"
                  )}
                >
                  <div className={cn(
                    "w-10 h-10 mx-auto rounded-xl flex items-center justify-center mb-3 transition-all",
                    selectedFocusTime === time.id ? "bg-primary text-white" : "bg-muted text-muted-foreground"
                  )}>
                    <time.icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-sm text-foreground">{time.label}</h3>
                  <p className="text-[10px] font-bold text-muted-foreground mt-0.5 uppercase tracking-widest">{time.time}</p>
                </motion.button>
              ))}
            </div>

            <div className="space-y-5 bg-card/40 rounded-[1.5rem] p-6 border border-border/50 relative overflow-hidden">
              <div className="flex items-center justify-between relative z-10">
                <div className="space-y-0.5">
                  <span className="font-bold text-foreground uppercase tracking-widest text-[10px]">Meeting Threshold</span>
                  <p className="text-xs text-muted-foreground font-medium">Daily limit for non-focus work</p>
                </div>
                <span className="text-2xl font-black text-primary tabular-nums">{meetingHours}h</span>
              </div>
              <input
                type="range"
                min="0"
                max="6"
                value={meetingHours}
                onChange={(e) => setMeetingHours(Number(e.target.value))}
                className="w-full h-1.5 bg-muted rounded-lg appearance-none cursor-pointer accent-primary"
              />
              <div className="flex justify-between text-[9px] font-bold text-muted-foreground uppercase tracking-[0.2em]">
                <span>Deep Work Only</span>
                <span>Hyper-Social</span>
              </div>
            </div>
          </motion.div>
        );

      case 3:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-8 py-2"
          >
            <div className="text-center space-y-2">
              <h2 className="text-2xl font-bold tracking-tight text-foreground">Connect Tools</h2>
              <p className="text-sm text-muted-foreground font-medium">Sync your workflow to supercharge Doki's AI.</p>
            </div>
            <div className="space-y-2">
              {integrations.map((integration) => (
                <motion.button
                  key={integration.id}
                  whileHover={{ x: 2 }}
                  whileTap={{ scale: 0.995 }}
                  onClick={() => toggleIntegration(integration.id)}
                  className={cn(
                    "w-full p-4 rounded-xl border flex items-center justify-between transition-all duration-300",
                    connectedIntegrations.includes(integration.id)
                      ? "border-primary bg-primary/10 shadow-lg shadow-primary/5"
                      : "border-border/50 hover:border-primary/20 bg-background/50 backdrop-blur-sm"
                  )}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-white dark:bg-card flex items-center justify-center shadow-md p-1.5">
                      <integration.icon className="w-full h-full object-contain" />
                    </div>
                    <div className="text-left">
                      <span className="font-bold text-sm text-foreground block">{integration.label}</span>
                      <span className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider">
                        {connectedIntegrations.includes(integration.id) ? "Connected" : "Click to connect"}
                      </span>
                    </div>
                  </div>
                  {connectedIntegrations.includes(integration.id) ? (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="w-6 h-6 rounded-full bg-primary flex items-center justify-center text-white"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                    </motion.div>
                  ) : (
                    <span className="px-4 py-1.5 rounded-lg bg-muted text-muted-foreground text-[10px] font-bold uppercase tracking-widest hover:bg-primary/10 hover:text-primary transition-colors">
                      Connect
                    </span>
                  )}
                </motion.button>
              ))}
            </div>
          </motion.div>
        );

      case 4:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-8 py-2"
          >
            <div className="text-center space-y-2">
              <h2 className="text-2xl font-bold tracking-tight text-foreground">Team Context</h2>
              <p className="text-sm text-muted-foreground font-medium">Help Doki understand where you fit in.</p>
            </div>
            <div className="space-y-5 bg-card/40 rounded-[2rem] p-7 border border-border/50 backdrop-blur-sm">
              <div className="space-y-2">
                <label className="block text-[10px] font-bold text-muted-foreground uppercase tracking-widest px-1">Team Name</label>
                <input
                  type="text"
                  value={teamName}
                  onChange={(e) => setTeamName(e.target.value)}
                  placeholder="e.g., Creative Engineering"
                  className="w-full px-5 py-3.5 rounded-xl border border-border/50 bg-background/50 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all font-medium text-sm"
                />
              </div>
              <div className="space-y-2">
                <label className="block text-[10px] font-bold text-muted-foreground uppercase tracking-widest px-1">Manager (optional)</label>
                <div className="relative">
                  <select className="w-full px-5 py-3.5 rounded-xl border border-border/50 bg-background/50 text-foreground focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all font-medium appearance-none text-sm">
                    <option value="">Choose a leader</option>
                    <option value="1">Jane Smith</option>
                    <option value="2">Mike Johnson</option>
                    <option value="3">Sarah Williams</option>
                  </select>
                  <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-muted-foreground font-bold text-xs">↓</div>
                </div>
              </div>
            </div>
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-center p-6 rounded-[2rem] bg-primary/10 border border-primary/20 relative overflow-hidden"
            >
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-white mx-auto mb-3 shadow-lg shadow-primary/30">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-1 tracking-tight">You're All Set!</h3>
                <p className="text-xs text-muted-foreground font-medium">
                  Your journey to deep work starts now.
                </p>
              </div>

              <Sparkles className="absolute -top-4 -right-4 w-20 h-20 text-primary/5 rotate-12" />
              <Sparkles className="absolute -bottom-4 -left-4 w-14 h-14 text-primary/5 -rotate-12" />
            </motion.div>
          </motion.div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden flex flex-col">
      {/* Immersive Background Blobs */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{
            x: [0, 40, 0],
            y: [0, -30, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -top-[10%] -right-[10%] w-[60%] h-[60%] rounded-full bg-primary/10 blur-[120px]"
        />
        <motion.div
          animate={{
            x: [0, -30, 0],
            y: [0, 50, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -bottom-[10%] -left-[10%] w-[50%] h-[50%] rounded-full bg-primary/10 blur-[100px]"
        />
      </div>

      {/* Progress bar */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-muted/30 z-50">
        <motion.div
          className="h-full gradient-primary shadow-glow"
          initial={{ width: 0 }}
          animate={{ width: `${((step + 1) / totalSteps) * 100}%` }}
          transition={{ duration: 0.5, ease: "circOut" }}
        />
      </div>

      {/* Header */}
      <header className="relative z-10 flex items-center justify-between p-4 sm:p-6 sm:px-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white dark:bg-card flex items-center justify-center shadow-lg p-0.5">
            <img
              src="/icon.ico.jpeg"
              alt="App icon"
              className="w-full h-full object-contain rounded-lg"
            />
          </div>
          <span className="text-xl font-bold tracking-tight text-gradient">Doki</span>
        </div>
        <div className="px-4 py-1.5 rounded-full glass-effect-focus border-none">
          <span className="text-xs font-bold text-primary uppercase tracking-widest">
            Step {step + 1} of {totalSteps}
          </span>
        </div>
      </header>

      {/* Content */}
      <main className="relative z-10 flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-lg">
          <div className="glass-effect rounded-[2rem] p-6 sm:p-10 shadow-2xl relative overflow-hidden">
            {/* Subtle inner card glow */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-3xl rounded-full" />
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-primary/5 blur-3xl rounded-full" />

            <AnimatePresence mode="wait">
              {renderStep()}
            </AnimatePresence>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 p-4 sm:p-8">
        <div className="max-w-lg mx-auto flex items-center justify-between">
          <Button
            variant="ghost"
            onClick={handleBack}
            disabled={step === 0}
            className={cn(
              "rounded-xl h-10 px-5 text-sm font-bold transition-all",
              step === 0 && "invisible shadow-none"
            )}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <Button
            onClick={handleNext}
            disabled={!canProceed()}
            className="rounded-xl h-10 px-6 gradient-primary text-primary-foreground text-sm font-bold shadow-glow hover:opacity-90 active:scale-95 transition-all"
          >
            {step === totalSteps - 1 ? "Start Journey" : "Continue"}
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </footer>
    </div>
  );
};

export default Onboarding;
