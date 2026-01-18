import { useState } from 'react';
import { useNavigate, useLocation, Navigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, EyeOff, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { useGoogleLogin } from '@react-oauth/google';
import { ModeToggle } from '@/components/mode-toggle';

type AuthMode = 'signup' | 'login';

const AuthPage = () => {
  const [mode, setMode] = useState<AuthMode>('signup');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { login, signup, user, continueWithGoogle, forgotPassword, sendMagicLink } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const { toast } = useToast();

  const googleLogin = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      setIsSubmitting(true);
      try {
        const userInfoResponse = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
          headers: { Authorization: `Bearer ${tokenResponse.access_token}` },
        });
        const userInfo = await userInfoResponse.json();

        const result = await continueWithGoogle({
          email: userInfo.email,
          name: userInfo.name,
          picture: userInfo.picture
        });

        if (result.error) {
          toast({ title: "Google login failed", description: result.error, variant: "destructive" });
        } else {
          toast({ title: "Welcome!", description: "Successfully logged in with Google" });
        }
      } catch (e) {
        console.error(e);
        toast({ title: "Error", description: "Failed to fetch Google profile", variant: "destructive" });
      } finally {
        setIsSubmitting(false);
      }
    },
    onError: () => {
      toast({ title: "Error", description: "Google login failed", variant: "destructive" });
    }
  });

  const from = (location.state as { from?: { pathname: string } })?.from?.pathname || '/dashboard';

  if (user) {
    return <Navigate to={from} replace />;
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
      toast({ title: "Account created!", description: "Let's set up your workspace" });
      navigate('/onboarding', { replace: true });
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

  return (
    <div className="min-h-screen bg-background relative flex items-center justify-center p-4 overflow-hidden">
      {/* Premium Mesh Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] rounded-full bg-primary/20 blur-[120px] animate-float opacity-50 dark:opacity-30" />
        <div className="absolute top-[20%] -right-[5%] w-[35%] h-[35%] rounded-full bg-doki-green-light/20 blur-[100px] animate-pulse-glow opacity-40 dark:opacity-20" style={{ animationDelay: '1s' }} />
        <div className="absolute -bottom-[10%] left-[20%] w-[45%] h-[45%] rounded-full bg-primary/15 blur-[130px] animate-float opacity-50 dark:opacity-25" style={{ animationDelay: '2s' }} />
      </div>

      <div className="absolute top-6 right-6 z-50">
        <ModeToggle />
      </div>

      <AnimatePresence mode="wait">
        {mode === 'signup' ? (
          <motion.div
            key="signup"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
            className="w-full max-w-sm mx-auto relative z-10"
          >
            {/* AUTH BOX - Glassmorphism */}
            <div className="glass-effect rounded-[2rem] p-8 shadow-2xl space-y-6">
              {/* Header */}
              <div className="flex flex-col items-center gap-4 text-center">
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-glow overflow-hidden bg-white dark:bg-card"
                >
                  <img
                    src="/icon.ico.jpeg"
                    alt="Doki Icon"
                    className="w-full h-full object-cover"
                  />
                </motion.div>
                <div className="space-y-1">
                  <h1 className="text-2xl font-bold tracking-tight text-gradient inline-block">
                    Sign up to Doki
                  </h1>
                  <p className="text-muted-foreground text-sm">Start your productivity journey</p>
                </div>
              </div>

              <form onSubmit={handleSignup} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="signup-name">Full name</Label>
                  <Input
                    id="signup-name"
                    placeholder="John Doe"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="h-12 bg-background/50 border-border/50 focus:bg-background transition-all"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="signup-email">Work email</Label>
                  <Input
                    id="signup-email"
                    type="email"
                    placeholder="name@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-12 bg-background/50 border-border/50 focus:bg-background transition-all"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="signup-password">Password</Label>
                  <div className="relative">
                    <Input
                      id="signup-password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="h-12 pr-12 bg-background/50 border-border/50 focus:bg-background transition-all"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors p-2"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                <Button type="submit" className="w-full h-12 text-base font-semibold shadow-lg shadow-primary/20" disabled={isSubmitting}>
                  {isSubmitting ? 'Creating account...' : 'Create account'}
                </Button>
              </form>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-border/50"></span>
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-card px-2 text-muted-foreground">Or sign up with</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Button
                  variant="outline"
                  className="h-12 bg-background/50 border-border/50 hover:bg-background transition-all flex items-center justify-center gap-2"
                  onClick={() => googleLogin()}
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                  </svg>
                  Google
                </Button>
                <Button
                  variant="outline"
                  className="h-12 bg-background/50 border-border/50 hover:bg-background transition-all flex items-center justify-center gap-2"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24">
                    <path fill="#00A4EF" d="M11.4 24H0V12.6h11.4V24z" />
                    <path fill="#FFB900" d="M24 24H12.6V12.6H24V24z" />
                    <path fill="#F25022" d="M11.4 11.4H0V0h11.4v11.4z" />
                    <path fill="#7FBA00" d="M24 11.4H12.6V0H24v11.4z" />
                  </svg>
                  Microsoft
                </Button>
              </div>

              <p className="text-center text-sm text-muted-foreground pt-2">
                Already have an account?{' '}
                <button
                  onClick={() => setMode('login')}
                  className="text-primary font-bold hover:underline transition-all"
                >
                  Log in
                </button>
              </p>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="login"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
            className="w-full max-w-sm mx-auto relative z-10"
          >
            {/* AUTH BOX - Glassmorphism */}
            <div className="glass-effect rounded-[2rem] p-8 shadow-2xl space-y-6">
              {/* Header */}
              <div className="flex flex-col items-center gap-4 text-center">
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-glow overflow-hidden bg-white dark:bg-card"
                >
                  <img
                    src="/icon.ico.jpeg"
                    alt="Doki Icon"
                    className="w-full h-full object-cover"
                  />
                </motion.div>
                <div className="space-y-2">
                  <h1 className="text-2xl font-bold tracking-tight text-gradient inline-block">
                    Welcome Back
                  </h1>
                  <p className="text-muted-foreground">Log in to your workspace</p>
                </div>
              </div>

              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="login-email">Email</Label>
                  <Input
                    id="login-email"
                    type="email"
                    placeholder="name@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-12 bg-background/50 border-border/50 focus:bg-background transition-all"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <Label htmlFor="login-password">Password</Label>
                    <button
                      type="button"
                      onClick={async () => {
                        if (!email) {
                          toast({ title: "Email required", description: "Please enter your email address first", variant: "destructive" });
                          return;
                        }
                        const res = await forgotPassword(email);
                        if (res.error) {
                          toast({ title: "Error", description: res.error, variant: "destructive" });
                        } else {
                          toast({ title: "Success", description: res.message });
                        }
                      }}
                      className="text-xs font-medium text-primary hover:underline transition-all"
                    >
                      Forgot password?
                    </button>
                  </div>
                  <div className="relative">
                    <Input
                      id="login-password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="h-12 pr-12 bg-background/50 border-border/50 focus:bg-background transition-all"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors p-2"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                <Button type="submit" className="w-full h-12 text-base font-semibold shadow-lg shadow-primary/20" disabled={isSubmitting}>
                  {isSubmitting ? 'Logging in...' : 'Continue'}
                </Button>
              </form>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-border/50"></span>
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-card px-2 text-muted-foreground">Or continue with</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Button
                  variant="outline"
                  className="h-12 bg-background/50 border-border/50 hover:bg-background transition-all flex items-center justify-center gap-2"
                  onClick={() => googleLogin()}
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                  </svg>
                  Google
                </Button>
                <Button
                  variant="outline"
                  className="h-12 bg-background/50 border-border/50 hover:bg-background transition-all flex items-center justify-center gap-2"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24">
                    <path fill="#00A4EF" d="M11.4 24H0V12.6h11.4V24z" />
                    <path fill="#FFB900" d="M24 24H12.6V12.6H24V24z" />
                    <path fill="#F25022" d="M11.4 11.4H0V0h11.4v11.4z" />
                    <path fill="#7FBA00" d="M24 11.4H12.6V0H24v11.4z" />
                  </svg>
                  Microsoft
                </Button>
              </div>

              <div className="text-center space-y-4 pt-2">
                <button
                  onClick={async () => {
                    if (!email) {
                      toast({ title: "Email required", description: "Please enter your email address first", variant: "destructive" });
                      return;
                    }
                    const res = await sendMagicLink(email);
                    if (res.error) {
                      toast({ title: "Error", description: res.error, variant: "destructive" });
                    } else {
                      toast({ title: "Success", description: res.message });
                    }
                  }}
                  className="text-sm font-medium text-primary hover:underline hover:text-primary/80 transition-all block w-full"
                >
                  Sign in with magic link
                </button>

                <p className="text-sm text-muted-foreground">
                  Don't have an account?{' '}
                  <button onClick={() => setMode('signup')} className="text-primary font-bold hover:underline transition-all">
                    Sign up
                  </button>
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence >
    </div >
  );
};

export default AuthPage;
