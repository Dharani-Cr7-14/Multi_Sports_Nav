/**
 * AuthContext - Authentication State Management
 * 
 * Provides authentication state and methods throughout the app.
 * Stores user session in localStorage for persistence.
 * Supports both email/password and Google OAuth login.
 */

import { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';

// User interface
interface User {
  email: string;
  name: string;
  avatar?: string;
  provider?: 'email' | 'google';
}

// Google credential response (decoded JWT payload)
interface GoogleUserInfo {
  email: string;
  name: string;
  picture?: string;
  given_name?: string;
  family_name?: string;
}

// Auth context interface
interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string, rememberMe?: boolean) => Promise<{ success: boolean; error?: string }>;
  signup: (name: string, email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  googleLogin: (credential: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
}

// Mock credentials for demo
const MOCK_CREDENTIALS = {
  email: 'user@sportnav.com',
  password: '123456',
  user: {
    email: 'user@sportnav.com',
    name: 'SportNav User',
    avatar: '👤',
    provider: 'email' as const
  }
};

// Decode JWT token to get user info
function decodeJWT(token: string): GoogleUserInfo | null {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );
    return JSON.parse(jsonPayload);
  } catch (error) {
    console.error('Error decoding JWT:', error);
    return null;
  }
}

// Create context
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Auth Provider Component
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check for existing session on mount
  useEffect(() => {
    const checkAuth = () => {
      try {
        const storedUser = localStorage.getItem('sportnav_user');
        const sessionUser = sessionStorage.getItem('sportnav_user');
        
        if (storedUser) {
          setUser(JSON.parse(storedUser));
        } else if (sessionUser) {
          setUser(JSON.parse(sessionUser));
        }
      } catch (error) {
        console.error('Error checking auth:', error);
        localStorage.removeItem('sportnav_user');
        sessionStorage.removeItem('sportnav_user');
      } finally {
        setIsLoading(false);
      }
    };

    // Simulate checking auth state
    setTimeout(checkAuth, 500);
  }, []);

  // Login function
  const login = async (
    email: string, 
    password: string, 
    rememberMe: boolean = false
  ): Promise<{ success: boolean; error?: string }> => {
    try {
      const response = await fetch('http://localhost:5001/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (data.success) {
        const userData: User = {
          email: data.user.email,
          name: data.user.name,
          avatar: data.user.avatar || '👤',
          provider: data.user.provider
        };
        setUser(userData);
        
        if (rememberMe) {
          localStorage.setItem('sportnav_user', JSON.stringify(userData));
        } else {
          sessionStorage.setItem('sportnav_user', JSON.stringify(userData));
        }
        
        return { success: true };
      }

      return { success: false, error: data.error || 'Invalid email or password' };
    } catch (error) {
      console.error('Login error:', error);
      
      // Fallback to mock credentials for demo when server is down
      if (email === MOCK_CREDENTIALS.email && password === MOCK_CREDENTIALS.password) {
        const userData = MOCK_CREDENTIALS.user;
        setUser(userData);
        
        if (rememberMe) {
          localStorage.setItem('sportnav_user', JSON.stringify(userData));
        } else {
          sessionStorage.setItem('sportnav_user', JSON.stringify(userData));
        }
        
        return { success: true };
      }
      
      return { success: false, error: 'Unable to connect to server' };
    }
  };

  // Signup function
  const signup = async (
    name: string,
    email: string, 
    password: string
  ): Promise<{ success: boolean; error?: string }> => {
    try {
      const response = await fetch('http://localhost:5001/api/auth/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await response.json();

      if (data.success) {
        return { success: true };
      }

      return { success: false, error: data.error || 'Signup failed' };
    } catch (error) {
      console.error('Signup error:', error);
      return { success: false, error: 'Unable to connect to server. Please try again.' };
    }
  };

  // Google Login function
  const googleLogin = async (credential: string): Promise<{ success: boolean; error?: string }> => {
    try {
      // Decode the JWT to get user info
      const googleUser = decodeJWT(credential);
      
      if (!googleUser) {
        return { success: false, error: 'Failed to decode Google credentials' };
      }

      // Create user object from Google data
      const userData: User = {
        email: googleUser.email,
        name: googleUser.name || googleUser.given_name || 'Google User',
        avatar: googleUser.picture,
        provider: 'google'
      };

      setUser(userData);
      
      // Always remember Google logins
      localStorage.setItem('sportnav_user', JSON.stringify(userData));
      
      return { success: true };
    } catch (error) {
      console.error('Google login error:', error);
      return { success: false, error: 'Google login failed' };
    }
  };

  // Logout function
  const logout = () => {
    setUser(null);
    localStorage.removeItem('sportnav_user');
    sessionStorage.removeItem('sportnav_user');
  };

  const value: AuthContextType = {
    user,
    isAuthenticated: !!user,
    isLoading,
    login,
    signup,
    googleLogin,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

// Custom hook to use auth context
export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

export default AuthContext;
