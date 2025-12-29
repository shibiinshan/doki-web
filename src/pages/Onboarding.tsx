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

const integrations = [
  { id: "google-calendar", label: "Google Calendar", icon: "📅", connected: false },
  { id: "outlook", label: "Outlook Calendar", icon: "📆", connected: false },
  { id: "jira", label: "Jira", icon: "📋", connected: false },
  { id: "github", label: "GitHub", icon: "🐙", connected: false },
  { id: "gitlab", label: "GitLab", icon: "🦊", connected: false },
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
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="text-center space-y-8"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="w-24 h-24 mx-auto rounded-2xl gradient-primary flex items-center justify-center shadow-glow"
            >
              <Sparkles className="w-12 h-12 text-primary-foreground" />
            </motion.div>
            <div className="space-y-4">
              <h1 className="text-4xl font-bold text-foreground">Welcome to Doki</h1>
              <p className="text-lg text-muted-foreground max-w-md mx-auto">
                Your AI-powered productivity companion. Let's set up your workspace to help you focus better, 
                collaborate smarter, and delegate effectively.
              </p>
            </div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap justify-center gap-3"
            >
              {["Smart Focus Blocks", "Meeting Intelligence", "Task Delegation"].map((feature, i) => (
                <span
                  key={feature}
                  className="px-4 py-2 rounded-full bg-secondary text-secondary-foreground text-sm font-medium"
                >
                  {feature}
                </span>
              ))}
            </motion.div>
          </motion.div>
        );

      case 1:
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-8"
          >
            <div className="text-center space-y-2">
              <h2 className="text-3xl font-bold text-foreground">What's your role?</h2>
              <p className="text-muted-foreground">This helps Doki personalize your experience</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {roles.map((role) => (
                <motion.button
                  key={role.id}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedRole(role.id)}
                  className={cn(
                    "p-6 rounded-xl border-2 text-left transition-all",
                    selectedRole === role.id
                      ? "border-primary bg-primary/5 shadow-md"
                      : "border-border hover:border-primary/50 bg-card"
                  )}
                >
                  <role.icon className={cn(
                    "w-8 h-8 mb-3",
                    selectedRole === role.id ? "text-primary" : "text-muted-foreground"
                  )} />
                  <h3 className="font-semibold text-foreground">{role.label}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{role.description}</p>
                </motion.button>
              ))}
            </div>
          </motion.div>
        );

      case 2:
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-8"
          >
            <div className="text-center space-y-2">
              <h2 className="text-3xl font-bold text-foreground">When do you focus best?</h2>
              <p className="text-muted-foreground">We'll protect your peak productivity hours</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {focusTimes.map((time) => (
                <motion.button
                  key={time.id}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedFocusTime(time.id)}
                  className={cn(
                    "p-6 rounded-xl border-2 text-center transition-all",
                    selectedFocusTime === time.id
                      ? "border-primary bg-primary/5 shadow-md"
                      : "border-border hover:border-primary/50 bg-card"
                  )}
                >
                  <time.icon className={cn(
                    "w-10 h-10 mx-auto mb-3",
                    selectedFocusTime === time.id ? "text-primary" : "text-muted-foreground"
                  )} />
                  <h3 className="font-semibold text-foreground">{time.label}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{time.time}</p>
                </motion.button>
              ))}
            </div>

            <div className="space-y-4 bg-card rounded-xl p-6 border border-border">
              <div className="flex items-center justify-between">
                <span className="font-medium text-foreground">Ideal meeting hours per day</span>
                <span className="text-2xl font-bold text-primary">{meetingHours}h</span>
              </div>
              <input
                type="range"
                min="0"
                max="6"
                value={meetingHours}
                onChange={(e) => setMeetingHours(Number(e.target.value))}
                className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-primary"
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>0h</span>
                <span>6h+</span>
              </div>
            </div>
          </motion.div>
        );

      case 3:
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-8"
          >
            <div className="text-center space-y-2">
              <h2 className="text-3xl font-bold text-foreground">Connect your tools</h2>
              <p className="text-muted-foreground">Doki works better with your existing workflow</p>
            </div>
            <div className="space-y-3">
              {integrations.map((integration) => (
                <motion.button
                  key={integration.id}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => toggleIntegration(integration.id)}
                  className={cn(
                    "w-full p-4 rounded-xl border-2 flex items-center justify-between transition-all",
                    connectedIntegrations.includes(integration.id)
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-primary/50 bg-card"
                  )}
                >
                  <div className="flex items-center gap-4">
                    <span className="text-2xl">{integration.icon}</span>
                    <span className="font-medium text-foreground">{integration.label}</span>
                  </div>
                  {connectedIntegrations.includes(integration.id) ? (
                    <CheckCircle2 className="w-6 h-6 text-primary" />
                  ) : (
                    <span className="px-4 py-1.5 rounded-full bg-secondary text-secondary-foreground text-sm font-medium">
                      Connect
                    </span>
                  )}
                </motion.button>
              ))}
            </div>
            <p className="text-center text-sm text-muted-foreground">
              You can always connect more tools later in Settings
            </p>
          </motion.div>
        );

      case 4:
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-8"
          >
            <div className="text-center space-y-2">
              <h2 className="text-3xl font-bold text-foreground">Team setup</h2>
              <p className="text-muted-foreground">Help Doki understand your team context</p>
            </div>
            <div className="space-y-6 bg-card rounded-xl p-6 border border-border">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-foreground">Team name</label>
                <input
                  type="text"
                  value={teamName}
                  onChange={(e) => setTeamName(e.target.value)}
                  placeholder="e.g., Product Engineering"
                  className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-medium text-foreground">Manager (optional)</label>
                <select className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring">
                  <option value="">Select your manager</option>
                  <option value="1">Jane Smith</option>
                  <option value="2">Mike Johnson</option>
                  <option value="3">Sarah Williams</option>
                </select>
              </div>
            </div>
            <div className="text-center p-6 rounded-xl bg-doki-green-light border border-primary/20">
              <CheckCircle2 className="w-12 h-12 text-primary mx-auto mb-3" />
              <h3 className="font-semibold text-foreground mb-1">You're all set!</h3>
              <p className="text-sm text-muted-foreground">
                Doki is ready to help you work smarter
              </p>
            </div>
          </motion.div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Progress bar */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-muted z-50">
        <motion.div
          className="h-full gradient-primary"
          initial={{ width: 0 }}
          animate={{ width: `${((step + 1) / totalSteps) * 100}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>

      {/* Header */}
      <header className="flex items-center justify-between p-4 sm:p-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-primary-foreground" />
          </div>
          <span className="font-bold text-foreground">Doki</span>
        </div>
        <span className="text-sm text-muted-foreground">
          Step {step + 1} of {totalSteps}
        </span>
      </header>

      {/* Content */}
      <main className="flex-1 flex items-center justify-center p-4 sm:p-6">
        <div className="w-full max-w-2xl">
          <AnimatePresence mode="wait">
            {renderStep()}
          </AnimatePresence>
        </div>
      </main>

      {/* Footer */}
      <footer className="p-4 sm:p-6 border-t border-border bg-card/50">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <Button
            variant="ghost"
            onClick={handleBack}
            disabled={step === 0}
            className={cn(step === 0 && "invisible")}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <Button
            onClick={handleNext}
            disabled={!canProceed()}
            className="gradient-primary text-primary-foreground shadow-glow hover:opacity-90"
          >
            {step === totalSteps - 1 ? "Get Started" : "Continue"}
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </footer>
    </div>
  );
};

export default Onboarding;
