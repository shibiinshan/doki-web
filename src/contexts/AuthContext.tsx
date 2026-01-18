import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface User {
  id: string;
  email: string;
  name?: string;
  avatar?: string;
}

interface GoogleUser {
  email: string;
  name?: string;
  picture?: string;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<{ error?: string }>;
  signup: (email: string, password: string, name?: string) => Promise<{ error?: string }>;
  continueWithGoogle: (googleUser: GoogleUser) => Promise<{ error?: string }>;
  forgotPassword: (email: string) => Promise<{ error?: string; message?: string }>;
  sendMagicLink: (email: string) => Promise<{ error?: string; message?: string }>;
  logout: () => void;
  updateProfile: (data: { name?: string; email?: string; avatar?: string }) => Promise<{ error?: string }>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const USERS_KEY = 'doki_users';
const SESSION_KEY = 'doki_session';

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const session = localStorage.getItem(SESSION_KEY);
    if (session) {
      try {
        setUser(JSON.parse(session));
      } catch {
        localStorage.removeItem(SESSION_KEY);
      }
    }
    setIsLoading(false);
  }, []);

  const getUsers = (): Record<string, { password?: string; name?: string; avatar?: string; type?: 'google' | 'email' }> => {
    try {
      return JSON.parse(localStorage.getItem(USERS_KEY) || '{}');
    } catch {
      return {};
    }
  };

  const login = async (email: string, password: string): Promise<{ error?: string }> => {
    const trimmedEmail = email.trim().toLowerCase();
    const users = getUsers();

    if (!users[trimmedEmail]) {
      return { error: 'No account found with this email' };
    }

    if (users[trimmedEmail].type === 'google') {
      return { error: 'Please log in with Google' };
    }

    if (users[trimmedEmail].password !== password) {
      return { error: 'Incorrect password' };
    }

    const loggedInUser: User = {
      id: trimmedEmail,
      email: trimmedEmail,
      name: users[trimmedEmail].name,
      avatar: users[trimmedEmail].avatar
    };

    setUser(loggedInUser);
    localStorage.setItem(SESSION_KEY, JSON.stringify(loggedInUser));
    return {};
  };

  const signup = async (email: string, password: string, name?: string): Promise<{ error?: string }> => {
    const trimmedEmail = email.trim().toLowerCase();
    const users = getUsers();

    if (users[trimmedEmail]) {
      return { error: 'An account with this email already exists' };
    }

    if (password.length < 6) {
      return { error: 'Password must be at least 6 characters' };
    }

    users[trimmedEmail] = { password, name, type: 'email' };
    localStorage.setItem(USERS_KEY, JSON.stringify(users));

    const newUser: User = {
      id: trimmedEmail,
      email: trimmedEmail,
      name,
    };

    setUser(newUser);
    localStorage.setItem(SESSION_KEY, JSON.stringify(newUser));
    return {};
  };

  const continueWithGoogle = async (googleUser: GoogleUser): Promise<{ error?: string }> => {
    try {
      const { email, name, picture } = googleUser;

      if (!email) return { error: 'Google login failed: No email found' };

      const trimmedEmail = email.toLowerCase();
      const users = getUsers();

      // Update or Create user
      users[trimmedEmail] = {
        ...users[trimmedEmail],
        name: name || users[trimmedEmail]?.name,
        avatar: picture || users[trimmedEmail]?.avatar,
        type: users[trimmedEmail]?.password ? users[trimmedEmail].type : 'google'
      };

      localStorage.setItem(USERS_KEY, JSON.stringify(users));

      const loggedInUser: User = {
        id: trimmedEmail,
        email: trimmedEmail,
        name: name || users[trimmedEmail]?.name,
        avatar: picture || users[trimmedEmail]?.avatar
      };

      setUser(loggedInUser);
      localStorage.setItem(SESSION_KEY, JSON.stringify(loggedInUser));
      return {};

    } catch (e) {
      console.error("Google Login Error", e);
      return { error: 'Failed to process Google login' };
    }
  };

  const forgotPassword = async (email: string): Promise<{ error?: string; message?: string }> => {
    const trimmedEmail = email.trim().toLowerCase();
    const users = getUsers();

    if (!users[trimmedEmail]) {
      return { error: 'No account found with this email' };
    }

    if (users[trimmedEmail].type === 'google') {
      return { error: 'This account uses Google Sign-In. Please reset your password with Google.' };
    }

    // Mock sending email
    console.log(`Sending password reset to ${trimmedEmail}`);
    return { message: 'Password reset link sent to your email' };
  };

  const sendMagicLink = async (email: string): Promise<{ error?: string; message?: string }> => {
    const trimmedEmail = email.trim().toLowerCase();
    // We don't expose user existence for magic links usually, but for this mock we might as well check
    // Actually, magic links often sign you up if you don't exist.
    // For now, let's just say we sent it.

    console.log(`Sending magic link to ${trimmedEmail}`);
    return { message: 'Magic link sent to your email' };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(SESSION_KEY);
  };

  const updateProfile = async (data: { name?: string; email?: string; avatar?: string }): Promise<{ error?: string }> => {
    if (!user) return { error: 'No user logged in' };

    const users = getUsers();
    const currentUserEmail = user.email.toLowerCase();

    // If changing email, check if new email already exists
    if (data.email && data.email.toLowerCase() !== currentUserEmail) {
      if (users[data.email.toLowerCase()]) {
        return { error: 'Email already in use' };
      }
    }

    // Update user data in the big users object
    if (users[currentUserEmail]) {
      // If email is changing, we need to move the record
      if (data.email && data.email.toLowerCase() !== currentUserEmail) {
        const newEmail = data.email.toLowerCase();
        users[newEmail] = {
          ...users[currentUserEmail],
          name: data.name ?? users[currentUserEmail].name,
          avatar: data.avatar ?? users[currentUserEmail].avatar
        };
        delete users[currentUserEmail];
      } else {
        users[currentUserEmail] = {
          ...users[currentUserEmail],
          name: data.name !== undefined ? data.name : users[currentUserEmail].name,
          avatar: data.avatar !== undefined ? data.avatar : users[currentUserEmail].avatar,
        };
      }
      localStorage.setItem(USERS_KEY, JSON.stringify(users));
    }

    // Update session
    const updatedUser = { ...user, ...data };
    if (data.email) updatedUser.id = data.email.toLowerCase(); // ID is email in this simple app

    setUser(updatedUser);
    localStorage.setItem(SESSION_KEY, JSON.stringify(updatedUser));

    return {};
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, signup, continueWithGoogle, forgotPassword, sendMagicLink, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
