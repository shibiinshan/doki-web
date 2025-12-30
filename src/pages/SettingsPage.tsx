import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  Settings, 
  User, 
  Bell, 
  Link, 
  Shield, 
  Palette,
  Moon,
  Sun,
  CheckCircle2,
  ChevronRight,
  LogOut
} from "lucide-react";
import { AppLayout } from "@/components/layout/AppLayout";
import { DokiCard } from "@/components/ui/DokiCard";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";
import { useAuth } from "@/contexts/AuthContext";

const integrations = [
  { id: "google-calendar", name: "Google Calendar", icon: "📅", connected: true },
  { id: "jira", name: "Jira", icon: "📋", connected: true },
  { id: "github", name: "GitHub", icon: "🐙", connected: false },
  { id: "slack", name: "Slack", icon: "💬", connected: false },
];

const SettingsPage = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  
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
    navigate('/auth', { replace: true });
  };

  return (
    <AppLayout>
      <div className="p-4 sm:p-6 lg:p-8 pb-24 lg:pb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6 max-w-3xl"
        >
          {/* Header */}
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-foreground">Settings</h1>
            <p className="text-muted-foreground">Manage your preferences and integrations</p>
          </div>

          {/* Profile Section */}
          <DokiCard variant="elevated" hover={false}>
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="text-xl font-bold text-primary">
                  {user?.name?.charAt(0).toUpperCase() || user?.email?.charAt(0).toUpperCase() || 'U'}
                </span>
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-foreground">{user?.name || 'User'}</h3>
                <p className="text-sm text-muted-foreground">{user?.email}</p>
              </div>
              <Button variant="outline" size="sm">
                Edit Profile
              </Button>
            </div>
          </DokiCard>

          {/* Work Preferences */}
          <div>
            <h2 className="text-lg font-semibold text-foreground mb-4">Work Preferences</h2>
            <DokiCard variant="default" hover={false} className="divide-y divide-border p-0">
              <div className="p-4 flex items-center justify-between">
                <div>
                  <p className="font-medium text-foreground">Best Focus Time</p>
                  <p className="text-sm text-muted-foreground">When you do your best deep work</p>
                </div>
                <select 
                  value={preferences.focusTime}
                  onChange={(e) => setPreferences({...preferences, focusTime: e.target.value})}
                  className="px-3 py-2 rounded-lg border border-input bg-background text-foreground text-sm"
                >
                  <option value="morning">Morning</option>
                  <option value="afternoon">Afternoon</option>
                  <option value="evening">Evening</option>
                </select>
              </div>
              <div className="p-4 flex items-center justify-between">
                <div>
                  <p className="font-medium text-foreground">Meeting Limit</p>
                  <p className="text-sm text-muted-foreground">Ideal meetings per day</p>
                </div>
                <select 
                  value={preferences.meetingLimit}
                  onChange={(e) => setPreferences({...preferences, meetingLimit: Number(e.target.value)})}
                  className="px-3 py-2 rounded-lg border border-input bg-background text-foreground text-sm"
                >
                  {[1, 2, 3, 4, 5, 6].map(n => (
                    <option key={n} value={n}>{n} hours</option>
                  ))}
                </select>
              </div>
              <div className="p-4 flex items-center justify-between">
                <div>
                  <p className="font-medium text-foreground">Auto-Delegate</p>
                  <p className="text-sm text-muted-foreground">Automatically suggest delegations when overloaded</p>
                </div>
                <Switch 
                  checked={preferences.autoDelegate}
                  onCheckedChange={(checked) => setPreferences({...preferences, autoDelegate: checked})}
                />
              </div>
            </DokiCard>
          </div>

          {/* Notifications */}
          <div>
            <h2 className="text-lg font-semibold text-foreground mb-4">Notifications</h2>
            <DokiCard variant="default" hover={false} className="divide-y divide-border p-0">
              <div className="p-4 flex items-center justify-between">
                <div>
                  <p className="font-medium text-foreground">Focus Reminders</p>
                  <p className="text-sm text-muted-foreground">Get reminded about focus blocks</p>
                </div>
                <Switch 
                  checked={notifications.focusReminders}
                  onCheckedChange={(checked) => setNotifications({...notifications, focusReminders: checked})}
                />
              </div>
              <div className="p-4 flex items-center justify-between">
                <div>
                  <p className="font-medium text-foreground">Meeting Alerts</p>
                  <p className="text-sm text-muted-foreground">Notifications about meeting conflicts</p>
                </div>
                <Switch 
                  checked={notifications.meetingAlerts}
                  onCheckedChange={(checked) => setNotifications({...notifications, meetingAlerts: checked})}
                />
              </div>
              <div className="p-4 flex items-center justify-between">
                <div>
                  <p className="font-medium text-foreground">Delegation Suggestions</p>
                  <p className="text-sm text-muted-foreground">When tasks can be delegated</p>
                </div>
                <Switch 
                  checked={notifications.delegationSuggestions}
                  onCheckedChange={(checked) => setNotifications({...notifications, delegationSuggestions: checked})}
                />
              </div>
              <div className="p-4 flex items-center justify-between">
                <div>
                  <p className="font-medium text-foreground">Weekly Report</p>
                  <p className="text-sm text-muted-foreground">Summary of your productivity</p>
                </div>
                <Switch 
                  checked={notifications.weeklyReport}
                  onCheckedChange={(checked) => setNotifications({...notifications, weeklyReport: checked})}
                />
              </div>
            </DokiCard>
          </div>

          {/* Integrations */}
          <div>
            <h2 className="text-lg font-semibold text-foreground mb-4">Integrations</h2>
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
                      <span className="text-2xl">{integration.icon}</span>
                      <div>
                        <p className="font-medium text-foreground">{integration.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {integration.connected ? "Connected" : "Not connected"}
                        </p>
                      </div>
                    </div>
                    {integration.connected ? (
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-5 h-5 text-focus" />
                        <Button variant="ghost" size="sm">Disconnect</Button>
                      </div>
                    ) : (
                      <Button variant="outline" size="sm">Connect</Button>
                    )}
                  </div>
                </DokiCard>
              ))}
            </div>
          </div>

          {/* Danger Zone */}
          <div>
            <h2 className="text-lg font-semibold text-foreground mb-4">Account</h2>
            <DokiCard variant="default" hover={false} className="border-destructive/30">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <LogOut className="w-5 h-5 text-destructive" />
                  <div>
                    <p className="font-medium text-foreground">Sign Out</p>
                    <p className="text-sm text-muted-foreground">Log out of your account</p>
                  </div>
                </div>
                <Button variant="destructive" size="sm" onClick={handleSignOut}>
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

export default SettingsPage;
