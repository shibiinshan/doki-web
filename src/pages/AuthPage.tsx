import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Eye, EyeOff, Check, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

type AuthStep = 'signup' | 'login' | 'setup-team' | 'connect-tools' | 'setup-preferences' | 'choose-plan';

const integrations = [
  { id: 'jira', label: 'Jira', description: 'Project tracking', icon: '🔷' },
  { id: 'outlook', label: 'Outlook', description: 'Microsoft 365', icon: '📧' },
  { id: 'github', label: 'GitHub', description: 'Code repository', icon: '🐙' },
  { id: 'trello', label: 'Trello', description: 'Task management', icon: '📋' },
];

const workDays = ['Mo', 'Tu', 'We', 'Th', 'Fr'];

const AuthPage = () => {
  const [step, setStep] = useState<AuthStep>('signup');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Onboarding state
  const [teamName, setTeamName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [teamSize, setTeamSize] = useState('');
  const [connectedIntegrations, setConnectedIntegrations] = useState<string[]>(['jira', 'outlook', 'github']);
  const [enableDeskBooking, setEnableDeskBooking] = useState(true);
  const [selectedWorkDays, setSelectedWorkDays] = useState(['Mo', 'Tu', 'We', 'Th', 'Fr']);
  const [selectedPlan, setSelectedPlan] = useState<'free' | 'paid'>('free');
  
  const { login, signup, user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const { toast } = useToast();

  const from = (location.state as { from?: { pathname: string } })?.from?.pathname || '/dashboard';

  if (user) {
    navigate(from, { replace: true });
    return null;
  }

  const validateEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateEmail(email)) {
      toast({ title: "Invalid email", description: "Please enter a valid email address", variant: "destructive" });
      return;
    }

    if (password.length < 6) {
      toast({ title: "Password too short", description: "Password must be at least 6 characters", variant: "destructive" });
      return;
    }

    setIsSubmitting(true);
    const result = await signup(email, password, name);
    setIsSubmitting(false);

    if (result.error) {
      toast({ title: "Signup failed", description: result.error, variant: "destructive" });
    } else {
      setStep('setup-team');
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateEmail(email)) {
      toast({ title: "Invalid email", description: "Please enter a valid email address", variant: "destructive" });
      return;
    }

    setIsSubmitting(true);
    const result = await login(email, password);
    setIsSubmitting(false);

    if (result.error) {
      toast({ title: "Login failed", description: result.error, variant: "destructive" });
    } else {
      toast({ title: "Welcome back!", description: "You have successfully logged in" });
      navigate(from, { replace: true });
    }
  };

  const handleOnboardingComplete = () => {
    localStorage.setItem("doki-onboarded", "true");
    toast({ title: "Account created!", description: "Welcome to Doki" });
    navigate('/dashboard', { replace: true });
  };

  const toggleIntegration = (id: string) => {
    setConnectedIntegrations(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const toggleWorkDay = (day: string) => {
    setSelectedWorkDays(prev => 
      prev.includes(day) ? prev.filter(d => d !== day) : [...prev, day]
    );
  };

  const getStepNumber = () => {
    const steps: AuthStep[] = ['setup-team', 'connect-tools', 'setup-preferences', 'choose-plan'];
    return steps.indexOf(step) + 1;
  };

  const totalOnboardingSteps = 4;

  const renderContent = () => {
    switch (step) {
      case 'signup':
        return (
          <motion.div
            key="signup"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="w-full max-w-sm mx-auto"
          >
            <div className="mb-8">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                  <Play className="w-4 h-4 text-primary-foreground fill-primary-foreground" />
                </div>
                <span className="font-bold text-xl text-foreground">Doki</span>
              </div>
              <h1 className="text-2xl font-bold text-foreground">Sign up to Doki</h1>
            </div>

            <form onSubmit={handleSignup} className="space-y-4">
              <div>
                <Label htmlFor="name" className="text-muted-foreground text-sm">Full name</Label>
                <Input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-1 border-border"
                  required
                />
              </div>
              
              <div>
                <Label htmlFor="email" className="text-muted-foreground text-sm">Work email</Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1 border-border"
                  required
                />
              </div>

              <div>
                <div className="flex justify-between">
                  <Label htmlFor="password" className="text-muted-foreground text-sm">Password</Label>
                </div>
                <div className="relative mt-1">
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pr-10 border-border"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <Button type="submit" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? 'Creating account...' : 'Create account'}
              </Button>
            </form>

            <div className="my-6 flex items-center gap-3">
              <div className="flex-1 h-px bg-border" />
              <span className="text-muted-foreground text-sm">or</span>
              <div className="flex-1 h-px bg-border" />
            </div>

            <div className="space-y-3">
              <Button variant="outline" className="w-full justify-center gap-2">
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                Sign up with Google
              </Button>
              <Button variant="outline" className="w-full justify-center gap-2">
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="#00A4EF" d="M11.4 24H0V12.6h11.4V24z"/>
                  <path fill="#FFB900" d="M24 24H12.6V12.6H24V24z"/>
                  <path fill="#F25022" d="M11.4 11.4H0V0h11.4v11.4z"/>
                  <path fill="#7FBA00" d="M24 11.4H12.6V0H24v11.4z"/>
                </svg>
                Sign up with Microsoft
              </Button>
            </div>

            <p className="mt-6 text-center text-sm text-muted-foreground">
              Already have an account?{' '}
              <button onClick={() => setStep('login')} className="text-primary font-medium hover:underline">
                Log in
              </button>
            </p>
          </motion.div>
        );

      case 'login':
        return (
          <motion.div
            key="login"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="w-full max-w-sm mx-auto"
          >
            <div className="bg-card border border-border rounded-2xl p-8">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                  <Play className="w-4 h-4 text-primary-foreground fill-primary-foreground" />
                </div>
                <span className="font-bold text-xl text-foreground">Doki</span>
              </div>
              <h1 className="text-2xl font-bold text-foreground mb-6">Log in</h1>

              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <Label htmlFor="login-email" className="text-muted-foreground text-sm">Email</Label>
                  <Input
                    id="login-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-1 border-border"
                    required
                  />
                </div>

                <div>
                  <div className="flex justify-between">
                    <Label htmlFor="login-password" className="text-muted-foreground text-sm">Password</Label>
                    <button type="button" className="text-sm text-primary hover:underline">
                      Forgot password?
                    </button>
                  </div>
                  <div className="relative mt-1">
                    <Input
                      id="login-password"
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="pr-10 border-border"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                <Button type="submit" className="w-full" disabled={isSubmitting}>
                  {isSubmitting ? 'Logging in...' : 'Continue'}
                </Button>
              </form>

              <div className="mt-4 text-center">
                <button className="text-sm text-primary hover:underline">
                  Request magic link
                </button>
              </div>

              <div className="my-6 flex items-center gap-3">
                <div className="flex-1 h-px bg-border" />
                <span className="text-muted-foreground text-sm">or</span>
                <div className="flex-1 h-px bg-border" />
              </div>

              <div className="space-y-3">
                <Button variant="outline" className="w-full justify-center gap-2">
                  <svg className="w-5 h-5" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                  Log in with Google
                </Button>
                <Button variant="outline" className="w-full justify-center gap-2">
                  <svg className="w-5 h-5" viewBox="0 0 24 24">
                    <path fill="#00A4EF" d="M11.4 24H0V12.6h11.4V24z"/>
                    <path fill="#FFB900" d="M24 24H12.6V12.6H24V24z"/>
                    <path fill="#F25022" d="M11.4 11.4H0V0h11.4v11.4z"/>
                    <path fill="#7FBA00" d="M24 11.4H12.6V0H24v11.4z"/>
                  </svg>
                  Log in with Microsoft
                </Button>
              </div>

              <p className="mt-6 text-center text-sm text-muted-foreground">
                Don't have an account?{' '}
                <button onClick={() => setStep('signup')} className="text-primary font-medium hover:underline">
                  Sign up
                </button>
              </p>
            </div>
          </motion.div>
        );

      case 'setup-team':
        return (
          <motion.div
            key="setup-team"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="w-full max-w-sm mx-auto"
          >
            <div className="bg-card border border-border rounded-2xl p-8">
              <button onClick={() => setStep('signup')} className="mb-4 text-muted-foreground hover:text-foreground">
                <ArrowLeft className="w-5 h-5" />
              </button>
              
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                  <Play className="w-4 h-4 text-primary-foreground fill-primary-foreground" />
                </div>
                <span className="font-bold text-xl text-foreground">Doki</span>
              </div>
              
              <h1 className="text-2xl font-bold text-foreground mb-1">Setup your team</h1>
              <p className="text-muted-foreground text-sm mb-6">Step {getStepNumber()} of {totalOnboardingSteps}</p>

              <div className="space-y-4">
                <div>
                  <Label className="text-muted-foreground text-sm">Team name</Label>
                  <Input
                    value={teamName}
                    onChange={(e) => setTeamName(e.target.value)}
                    className="mt-1 border-border"
                    placeholder="Product Team"
                  />
                </div>
                
                <div>
                  <Label className="text-muted-foreground text-sm">Company name (optional)</Label>
                  <Input
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    className="mt-1 border-border"
                    placeholder="Acme Inc"
                  />
                </div>

                <div>
                  <Label className="text-muted-foreground text-sm">Team size</Label>
                  <select 
                    value={teamSize}
                    onChange={(e) => setTeamSize(e.target.value)}
                    className="mt-1 w-full px-3 py-2 rounded-md border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  >
                    <option value="">Select team size</option>
                    <option value="1-5">1-5 people</option>
                    <option value="6-10">6-10 people</option>
                    <option value="11-25">11-25 people</option>
                    <option value="26-50">26-50 people</option>
                    <option value="50+">50+ people</option>
                  </select>
                </div>

                <Button onClick={() => setStep('connect-tools')} className="w-full mt-6">
                  Continue
                </Button>
              </div>
            </div>
          </motion.div>
        );

      case 'connect-tools':
        return (
          <motion.div
            key="connect-tools"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="w-full max-w-sm mx-auto"
          >
            <div className="bg-card border border-border rounded-2xl p-8">
              <button onClick={() => setStep('setup-team')} className="mb-4 text-muted-foreground hover:text-foreground">
                <ArrowLeft className="w-5 h-5" />
              </button>
              
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                  <Play className="w-4 h-4 text-primary-foreground fill-primary-foreground" />
                </div>
                <span className="font-bold text-xl text-foreground">Doki</span>
              </div>
              
              <h1 className="text-2xl font-bold text-foreground mb-1">Connect your team</h1>
              <p className="text-muted-foreground text-sm mb-6">Step {getStepNumber()} of {totalOnboardingSteps}</p>
              <p className="text-muted-foreground text-sm mb-6">Connect the tools your team already uses</p>

              <div className="space-y-3">
                {integrations.map((integration) => (
                  <div
                    key={integration.id}
                    className="flex items-center justify-between p-4 rounded-xl border border-border bg-background"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xl">{integration.icon}</span>
                      <div>
                        <p className="font-medium text-foreground">{integration.label}</p>
                        <p className="text-xs text-muted-foreground">{integration.description}</p>
                      </div>
                    </div>
                    <Switch
                      checked={connectedIntegrations.includes(integration.id)}
                      onCheckedChange={() => toggleIntegration(integration.id)}
                    />
                  </div>
                ))}
              </div>

              <Button onClick={() => setStep('setup-preferences')} className="w-full mt-6">
                Continue
              </Button>
            </div>
          </motion.div>
        );

      case 'setup-preferences':
        return (
          <motion.div
            key="setup-preferences"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="w-full max-w-sm mx-auto"
          >
            <div className="bg-card border border-border rounded-2xl p-8">
              <button onClick={() => setStep('connect-tools')} className="mb-4 text-muted-foreground hover:text-foreground">
                <ArrowLeft className="w-5 h-5" />
              </button>
              
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                  <Play className="w-4 h-4 text-primary-foreground fill-primary-foreground" />
                </div>
                <span className="font-bold text-xl text-foreground">Doki</span>
              </div>
              
              <h1 className="text-2xl font-bold text-foreground mb-1">Setup desk booking</h1>
              <p className="text-muted-foreground text-sm mb-6">Step {getStepNumber()} of {totalOnboardingSteps}</p>

              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-foreground">Enable desk booking</span>
                  <Switch
                    checked={enableDeskBooking}
                    onCheckedChange={setEnableDeskBooking}
                  />
                </div>

                <div>
                  <Label className="text-muted-foreground text-sm">Maximum desks per week</Label>
                  <select className="mt-1 w-full px-3 py-2 rounded-md border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring">
                    <option value="3">3 desks</option>
                    <option value="5">5 desks</option>
                    <option value="unlimited">Unlimited</option>
                  </select>
                </div>

                <div>
                  <Label className="text-muted-foreground text-sm mb-3 block">Work days</Label>
                  <div className="flex gap-2">
                    {workDays.map((day) => (
                      <button
                        key={day}
                        onClick={() => toggleWorkDay(day)}
                        className={cn(
                          "w-10 h-10 rounded-full text-sm font-medium transition-colors",
                          selectedWorkDays.includes(day)
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted text-muted-foreground hover:bg-muted/80"
                        )}
                      >
                        {day}
                      </button>
                    ))}
                  </div>
                </div>

                <Button onClick={() => setStep('choose-plan')} className="w-full mt-6">
                  Continue
                </Button>
              </div>
            </div>
          </motion.div>
        );

      case 'choose-plan':
        return (
          <motion.div
            key="choose-plan"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="w-full max-w-sm mx-auto"
          >
            <div className="bg-card border border-border rounded-2xl p-8">
              <button onClick={() => setStep('setup-preferences')} className="mb-4 text-muted-foreground hover:text-foreground">
                <ArrowLeft className="w-5 h-5" />
              </button>
              
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                  <Play className="w-4 h-4 text-primary-foreground fill-primary-foreground" />
                </div>
                <span className="font-bold text-xl text-foreground">Doki</span>
              </div>
              
              <h1 className="text-2xl font-bold text-foreground mb-1">Choose account type</h1>
              <p className="text-muted-foreground text-sm mb-6">Step {getStepNumber()} of {totalOnboardingSteps}</p>

              <div className="space-y-4">
                <button
                  onClick={() => setSelectedPlan('free')}
                  className={cn(
                    "w-full p-4 rounded-xl border-2 text-left transition-all",
                    selectedPlan === 'free' ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"
                  )}
                >
                  <h3 className="font-semibold text-foreground mb-1">Free</h3>
                  <p className="text-sm text-muted-foreground mb-3">For a team lead</p>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                      Desk booking, workweek scheduling
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                      1 floor plan
                    </li>
                  </ul>
                  {selectedPlan === 'free' && (
                    <Button className="w-full mt-4" onClick={handleOnboardingComplete}>
                      Select
                    </Button>
                  )}
                </button>

                <button
                  onClick={() => setSelectedPlan('paid')}
                  className={cn(
                    "w-full p-4 rounded-xl border-2 text-left transition-all",
                    selectedPlan === 'paid' ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"
                  )}
                >
                  <h3 className="font-semibold text-foreground mb-1">Paid</h3>
                  <p className="text-sm text-muted-foreground mb-3">Paid company</p>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                      For VP or admin
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                      Admin roles, analytics
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                      Multiple floor plans
                    </li>
                  </ul>
                  {selectedPlan === 'paid' && (
                    <Button className="w-full mt-4" variant="secondary" onClick={handleOnboardingComplete}>
                      Select
                    </Button>
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <AnimatePresence mode="wait">
        {renderContent()}
      </AnimatePresence>
    </div>
  );
};

export default AuthPage;
