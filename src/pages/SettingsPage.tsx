import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  LogOut,
  Sun,
  Moon,
  Monitor,
} from "lucide-react";
import {
  FaGoogle,
  FaJira,
  FaGithub,
  FaSlack,
} from "react-icons/fa";

import { PageHeader } from "@/components/layout/PageHeader";
import { AppLayout } from "@/components/layout/AppLayout";
import { DokiCard } from "@/components/ui/DokiCard";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import { useAuth } from "@/contexts/AuthContext";
import { useTheme } from "@/components/theme-provider";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

/* -------------------- INTEGRATIONS -------------------- */
const INITIAL_INTEGRATIONS = [
  {
    id: "google-calendar",
    name: "Google Calendar",
    icon: FaGoogle,
    color: "text-red-500",
    connected: true,
  },
  {
    id: "jira",
    name: "Jira",
    icon: FaJira,
    color: "text-blue-600",
    connected: true,
  },
  {
    id: "github",
    name: "GitHub",
    icon: FaGithub,
    color: "text-gray-900 dark:text-gray-200",
    connected: false,
  },
  {
    id: "slack",
    name: "Slack",
    icon: FaSlack,
    color: "text-pink-500",
    connected: false,
  },
];

/* -------------------- PAGE -------------------- */
const SettingsPage = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { theme, setTheme } = useTheme();
  const { toast } = useToast();

  const [integrations, setIntegrations] = useState(() => {
    const saved = localStorage.getItem("doki-integrations");
    if (saved) {
      const parsed = JSON.parse(saved);
      // Map icons back because they aren't serializable
      return INITIAL_INTEGRATIONS.map(defaultInt => ({
        ...defaultInt,
        connected: parsed.find((p: any) => p.id === defaultInt.id)?.connected ?? defaultInt.connected
      }));
    }
    return INITIAL_INTEGRATIONS;
  });

  React.useEffect(() => {
    const stateToSave = integrations.map(({ id, connected }) => ({ id, connected }));
    localStorage.setItem("doki-integrations", JSON.stringify(stateToSave));
  }, [integrations]);

  const handleToggleIntegration = (id: string) => {
    setIntegrations(prev => prev.map(int => {
      if (int.id === id) {
        const newStatus = !int.connected;
        toast({
          title: newStatus ? "Connected" : "Disconnected",
          description: `${int.name} has been ${newStatus ? "connected" : "disconnected"}.`,
        });
        return { ...int, connected: newStatus };
      }
      return int;
    }));
  };

  const [notifications, setNotifications] = useState({
    focusReminders: true,
    meetingAlerts: true,
    delegationSuggestions: true,
    weeklyReport: true,
  });

  const [preferences, setPreferences] = useState({
    focusTime: "morning",
    meetingLimit: 4,
    autoDelegate: false,
  });

  const handleSignOut = () => {
    logout();
    navigate("/auth", { replace: true });
  };

  return (
    <AppLayout>
      <div className="p-4 sm:p-6 lg:p-8 pb-24 lg:pb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6 max-w-3xl"
        >
          <PageHeader
            title="Settings"
            description="Manage your preferences and integrations"
          />

          <DokiCard variant="elevated" hover={false} className="p-0 overflow-hidden">
            <div className="p-6 flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-primary/10 overflow-hidden flex items-center justify-center">
                {user?.avatar ? (
                  <img src={user.avatar} alt="Profile" className="w-full h-full object-cover" />
                ) : (
                  <span className="text-xl font-bold text-primary">
                    {user?.name?.charAt(0)?.toUpperCase() ||
                      user?.email?.charAt(0)?.toUpperCase() ||
                      "U"}
                  </span>
                )}
              </div>

              <div className="flex-1">
                <h3 className="text-lg font-semibold text-foreground">
                  {user?.name || "User"}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {user?.email}
                </p>
              </div>

              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline" size="sm">
                    Edit Profile
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Edit Profile</DialogTitle>
                    <DialogDescription>
                      Make changes to your profile here. Click save when you're done.
                    </DialogDescription>
                  </DialogHeader>
                  <EditProfileForm />
                </DialogContent>
              </Dialog>
            </div>

            {/* Bottom Bar */}
            {/* <div className="bg-muted/30 p-4 border-t border-border">
              <div className="flex items-center gap-3 px-3 py-2">
                <div className="w-9 h-9 rounded-full bg-primary/10 overflow-hidden flex items-center justify-center">
                  {user?.avatar ? (
                    <img src={user.avatar} alt="Profile" className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-sm font-semibold text-primary">
                      {user?.name?.charAt(0)?.toUpperCase() || "U"}
                    </span>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate"> {user?.name}</p>
                  <p className="text-xs text-muted-foreground truncate">Engineer</p>
                </div>
              </div>
            </div> */}
          </DokiCard>

          {/* ---------------- WORK PREFERENCES ---------------- */}
          <div>
            <h2 className="text-lg font-semibold mb-4">Work Preferences</h2>

            <DokiCard className="p-0 divide-y" hover={false}>
              <div className="p-4 flex items-center justify-between">
                <div>
                  <p className="font-medium">Best Focus Time</p>
                  <p className="text-sm text-muted-foreground">
                    When you do your best deep work
                  </p>
                </div>
                <select
                  value={preferences.focusTime}
                  onChange={(e) =>
                    setPreferences({
                      ...preferences,
                      focusTime: e.target.value,
                    })
                  }
                  className="px-3 py-2 rounded-lg border bg-background"
                >
                  <option value="morning">Morning</option>
                  <option value="afternoon">Afternoon</option>
                  <option value="evening">Evening</option>
                </select>
              </div>

              <div className="p-4 flex items-center justify-between">
                <div>
                  <p className="font-medium">Meeting Limit</p>
                  <p className="text-sm text-muted-foreground">
                    Ideal meetings per day
                  </p>
                </div>
                <select
                  value={preferences.meetingLimit}
                  onChange={(e) =>
                    setPreferences({
                      ...preferences,
                      meetingLimit: Number(e.target.value),
                    })
                  }
                  className="px-3 py-2 rounded-lg border bg-background"
                >
                  {[1, 2, 3, 4, 5, 6].map((n) => (
                    <option key={n} value={n}>
                      {n} hours
                    </option>
                  ))}
                </select>
              </div>

              <div className="p-4 flex items-center justify-between">
                <div>
                  <p className="font-medium">Auto-Delegate</p>
                  <p className="text-sm text-muted-foreground">
                    Suggest delegations when overloaded
                  </p>
                </div>
                <Switch
                  checked={preferences.autoDelegate}
                  onCheckedChange={(checked) =>
                    setPreferences({
                      ...preferences,
                      autoDelegate: checked,
                    })
                  }
                />
              </div>
            </DokiCard>
          </div>

          {/* ---------------- APPEARANCE ---------------- */}
          <div>
            <h2 className="text-lg font-semibold mb-4">Appearance</h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <button
                onClick={() => setTheme("light")}
                className={cn(
                  "flex flex-col items-center gap-3 p-4 rounded-xl border-2 transition-all",
                  theme === "light"
                    ? "border-primary bg-primary/5 ring-2 ring-primary/20"
                    : "border-border hover:border-primary/50 bg-card"
                )}
              >
                <div className={cn(
                  "w-10 h-10 rounded-lg flex items-center justify-center",
                  theme === "light" ? "bg-primary/20 text-primary" : "bg-muted text-muted-foreground"
                )}>
                  <Sun className="w-6 h-6" />
                </div>
                <div className="text-center">
                  <p className="font-medium">Light</p>
                  <p className="text-xs text-muted-foreground">Classic white mode</p>
                </div>
              </button>

              <button
                onClick={() => setTheme("dark")}
                className={cn(
                  "flex flex-col items-center gap-3 p-4 rounded-xl border-2 transition-all",
                  theme === "dark"
                    ? "border-primary bg-primary/5 ring-2 ring-primary/20"
                    : "border-border hover:border-primary/50 bg-card"
                )}
              >
                <div className={cn(
                  "w-10 h-10 rounded-lg flex items-center justify-center",
                  theme === "dark" ? "bg-primary/20 text-primary" : "bg-muted text-muted-foreground"
                )}>
                  <Moon className="w-6 h-6" />
                </div>
                <div className="text-center">
                  <p className="font-medium">Dark</p>
                  <p className="text-xs text-muted-foreground">Easy on the eyes</p>
                </div>
              </button>

              <button
                onClick={() => setTheme("system")}
                className={cn(
                  "flex flex-col items-center gap-3 p-4 rounded-xl border-2 transition-all",
                  theme === "system"
                    ? "border-primary bg-primary/5 ring-2 ring-primary/20"
                    : "border-border hover:border-primary/50 bg-card"
                )}
              >
                <div className={cn(
                  "w-10 h-10 rounded-lg flex items-center justify-center",
                  theme === "system" ? "bg-primary/20 text-primary" : "bg-muted text-muted-foreground"
                )}>
                  <Monitor className="w-6 h-6" />
                </div>
                <div className="text-center">
                  <p className="font-medium">System</p>
                  <p className="text-xs text-muted-foreground">Follow device settings</p>
                </div>
              </button>
            </div>
          </div>

          {/* ---------------- NOTIFICATIONS ---------------- */}
          <div>
            <h2 className="text-lg font-semibold mb-4">Notifications</h2>

            <DokiCard className="p-0 divide-y" hover={false}>
              {Object.entries(notifications).map(([key, value]) => (
                <div
                  key={key}
                  className="p-4 flex items-center justify-between"
                >
                  <p className="font-medium capitalize">
                    {key.replace(/([A-Z])/g, " $1")}
                  </p>
                  <Switch
                    checked={value}
                    onCheckedChange={(checked) =>
                      setNotifications({
                        ...notifications,
                        [key]: checked,
                      })
                    }
                  />
                </div>
              ))}
            </DokiCard>
          </div>

          {/* ---------------- INTEGRATIONS ---------------- */}
          <div>
            <h2 className="text-lg font-semibold mb-4">Integrations</h2>

            <div className="space-y-3">
              {integrations.map((integration) => (
                <DokiCard
                  key={integration.id}
                  variant={integration.connected ? "elevated" : "default"}
                  hover={false}
                  className="p-4"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                        <integration.icon
                          className={cn("w-5 h-5", integration.color)}
                        />
                      </div>

                      <div>
                        <p className="font-medium">
                          {integration.name}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {integration.connected
                            ? "Connected"
                            : "Not connected"}
                        </p>
                      </div>
                    </div>

                    {integration.connected ? (
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-5 h-5 text-focus" />
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleToggleIntegration(integration.id)}
                        >
                          Disconnect
                        </Button>
                      </div>
                    ) : (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleToggleIntegration(integration.id)}
                      >
                        Connect
                      </Button>
                    )}
                  </div>
                </DokiCard>
              ))}
            </div>
          </div>

          {/* ---------------- ACCOUNT ---------------- */}
          <div>
            <h2 className="text-lg font-semibold mb-4">Account</h2>

            <DokiCard className="border-destructive/30" hover={false}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <LogOut className="w-5 h-5 text-destructive" />
                  <div>
                    <p className="font-medium">Sign Out</p>
                    <p className="text-sm text-muted-foreground">
                      Log out of your account
                    </p>
                  </div>
                </div>

                <Button
                  variant="destructive"
                  size="sm"
                  onClick={handleSignOut}
                >
                  Sign Out
                </Button>
              </div>
            </DokiCard>
          </div>
        </motion.div>
      </div>
    </AppLayout>
  );
};


const EditProfileForm = () => {
  const { user, updateProfile } = useAuth();
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [avatar, setAvatar] = useState(user?.avatar || "");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatar(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess(false);
    setIsLoading(true);

    try {
      const res = await updateProfile({ name, email, avatar });
      if (res.error) {
        setError(res.error);
      } else {
        setSuccess(true);
      }
    } catch (err) {
      setError("Failed to update profile");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && <div className="text-sm text-destructive">{error}</div>}
      {success && <div className="text-sm text-green-600">Profile updated successfully!</div>}

      <div className="space-y-2">
        <Label>Profile Picture</Label>
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-muted overflow-hidden flex items-center justify-center border">
            {avatar ? (
              <img src={avatar} alt="Preview" className="w-full h-full object-cover" />
            ) : (
              <span className="text-xs text-muted-foreground">No Img</span>
            )}
          </div>
          <Input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="w-full"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="name">Name</Label>
        <Input
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Your email"
          type="email"
        />
      </div>
      <DialogFooter>
        <Button type="submit" disabled={isLoading}>
          {isLoading ? "Saving..." : "Save changes"}
        </Button>
      </DialogFooter>
    </form>
  );
};

export default SettingsPage;
