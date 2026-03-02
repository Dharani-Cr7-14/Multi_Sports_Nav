/**
 * LoginPage Component
 * 
 * Stunning, premium login page with advanced visual effects.
 * Features:
 * - Aurora Borealis animated background
 * - Floating 3D particles and stars
 * - Animated gradient mesh
 * - Glassmorphism card with animated border
 * - Email/Password login with validation
 * - Show/Hide password toggle
 * - Remember Me checkbox
 * - Google login button
 * - Premium micro-interactions
 * - Responsive design
 */

import { useState, useEffect, useMemo } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { GoogleLogin } from '@react-oauth/google';
import type { CredentialResponse } from '@react-oauth/google';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/Toast';

// Generate particles for background
const generateParticles = (count: number) => {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 4 + 1,
    duration: Math.random() * 20 + 10,
    delay: Math.random() * 5,
  }));
};

// Stars data for twinkling effect
const generateStars = (count: number) => {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 2 + 0.5,
    duration: Math.random() * 3 + 2,
    delay: Math.random() * 3,
  }));
};

function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, googleLogin, isAuthenticated } = useAuth();
  const { showToast } = useToast();

  // Form state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [shake, setShake] = useState(false);
  const [loginSuccess, setLoginSuccess] = useState(false);
  const [focusedInput, setFocusedInput] = useState<string | null>(null);

  // Dark mode state
  const [isDarkMode, setIsDarkMode] = useState(true);

  // Generate particles and stars once
  const particles = useMemo(() => generateParticles(50), []);
  const stars = useMemo(() => generateStars(100), []);

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      const from = (location.state as { from?: { pathname: string } })?.from?.pathname || '/sports/nav';
      navigate(from, { replace: true });
    }
  }, [isAuthenticated, navigate, location]);

  // Toggle dark mode
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Validate form
  const validateForm = (): boolean => {
    const newErrors: { email?: string; password?: string } = {};

    // Email validation
    if (!email) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Please enter a valid email';
    }

    // Password validation
    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      setShake(true);
      setTimeout(() => setShake(false), 500);
      return;
    }

    setIsLoading(true);
    setErrors({});

    try {
      const result = await login(email, password, rememberMe);

      if (result.success) {
        setLoginSuccess(true);
        showToast('Welcome back! Redirecting...', 'success');
        
        // Delay navigation for success animation
        setTimeout(() => {
          const from = (location.state as { from?: { pathname: string } })?.from?.pathname || '/sports/nav';
          navigate(from, { replace: true });
        }, 1500);
      } else {
        setShake(true);
        setTimeout(() => setShake(false), 500);
        setErrors({ password: result.error || 'Invalid credentials' });
        showToast(result.error || 'Login failed', 'error');
      }
    } catch (error) {
      setShake(true);
      setTimeout(() => setShake(false), 500);
      showToast('An error occurred. Please try again.', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  // Handle Google login success
  const handleGoogleSuccess = async (credentialResponse: CredentialResponse) => {
    if (!credentialResponse.credential) {
      showToast('Google login failed - no credential', 'error');
      return;
    }

    setIsLoading(true);
    try {
      const result = await googleLogin(credentialResponse.credential);
      
      if (result.success) {
        setLoginSuccess(true);
        showToast('Welcome! Signing in with Google...', 'success');
        
        setTimeout(() => {
          const from = (location.state as { from?: { pathname: string } })?.from?.pathname || '/sports/nav';
          navigate(from, { replace: true });
        }, 1500);
      } else {
        showToast(result.error || 'Google login failed', 'error');
      }
    } catch (error) {
      showToast('Google login failed', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  // Handle Google login error
  const handleGoogleError = () => {
    showToast('Google login failed. Please try again.', 'error');
  };

  return (
    <div className={`min-h-screen relative overflow-hidden transition-colors duration-500 ${
      isDarkMode 
        ? 'bg-[#0a0118]' 
        : 'bg-gradient-to-br from-slate-100 via-white to-blue-50'
    }`}>
      
      {/* Cosmic Nebula Background */}
      <div className="absolute inset-0">
        {/* Deep space base gradient */}
        <div 
          className="absolute inset-0"
          style={{
            background: isDarkMode
              ? `
                radial-gradient(ellipse 80% 50% at 20% 40%, rgba(120, 0, 255, 0.25) 0%, transparent 50%),
                radial-gradient(ellipse 60% 40% at 80% 20%, rgba(255, 0, 128, 0.2) 0%, transparent 50%),
                radial-gradient(ellipse 50% 60% at 50% 80%, rgba(0, 200, 255, 0.15) 0%, transparent 50%),
                radial-gradient(ellipse 100% 100% at 50% 50%, rgba(20, 0, 50, 1) 0%, rgba(10, 1, 24, 1) 100%)
              `
              : 'radial-gradient(ellipse at 50% 0%, rgba(120, 119, 198, 0.2) 0%, transparent 50%)',
          }}
        />
        
        {/* Animated aurora waves */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Primary aurora wave - cyan/teal */}
          <motion.div
            animate={{
              y: [0, -80, 0],
              x: [0, 60, 0],
              scale: [1, 1.3, 1],
              rotate: [0, 5, 0],
            }}
            transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -top-1/2 -left-1/2 w-[200%] h-[100%]"
            style={{
              background: isDarkMode
                ? 'linear-gradient(135deg, rgba(0, 255, 200, 0.15) 0%, rgba(0, 150, 255, 0.2) 30%, rgba(100, 0, 255, 0.15) 60%, transparent 100%)'
                : 'linear-gradient(135deg, rgba(100, 200, 255, 0.1) 0%, rgba(150, 150, 255, 0.1) 50%, transparent 100%)',
              filter: 'blur(80px)',
            }}
          />
          
          {/* Secondary aurora wave - purple/pink */}
          <motion.div
            animate={{
              y: [0, 60, 0],
              x: [0, -80, 0],
              scale: [1, 1.2, 1],
              rotate: [0, -8, 0],
            }}
            transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut', delay: 3 }}
            className="absolute -top-1/4 -right-1/2 w-[180%] h-[120%]"
            style={{
              background: isDarkMode
                ? 'linear-gradient(225deg, rgba(255, 0, 150, 0.12) 0%, rgba(150, 50, 255, 0.18) 40%, rgba(50, 100, 255, 0.1) 70%, transparent 100%)'
                : 'linear-gradient(225deg, rgba(200, 100, 255, 0.08) 0%, rgba(100, 200, 255, 0.1) 50%, transparent 100%)',
              filter: 'blur(100px)',
            }}
          />

          {/* Third aurora wave - blue/indigo */}
          <motion.div
            animate={{
              y: [0, -40, 0],
              x: [0, 40, 0],
              scale: [1.1, 1, 1.1],
            }}
            transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut', delay: 7 }}
            className="absolute top-1/4 -left-1/4 w-[150%] h-[80%]"
            style={{
              background: isDarkMode
                ? 'linear-gradient(45deg, rgba(50, 50, 255, 0.12) 0%, rgba(100, 0, 200, 0.15) 50%, transparent 100%)'
                : 'linear-gradient(45deg, rgba(100, 150, 255, 0.1) 0%, transparent 100%)',
              filter: 'blur(70px)',
            }}
          />
        </div>

        {/* Animated mesh gradient blobs */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{
              scale: [1, 1.5, 1],
              x: [-100, 100, -100],
              y: [-50, 50, -50],
            }}
            transition={{ duration: 30, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-0 left-0 w-[600px] h-[600px] rounded-full"
            style={{
              background: isDarkMode
                ? 'radial-gradient(circle, rgba(139, 92, 246, 0.3) 0%, rgba(139, 92, 246, 0) 70%)'
                : 'radial-gradient(circle, rgba(139, 92, 246, 0.15) 0%, transparent 70%)',
              filter: 'blur(60px)',
            }}
          />
          <motion.div
            animate={{
              scale: [1.2, 1, 1.2],
              x: [50, -100, 50],
              y: [100, -50, 100],
            }}
            transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut', delay: 5 }}
            className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full"
            style={{
              background: isDarkMode
                ? 'radial-gradient(circle, rgba(236, 72, 153, 0.25) 0%, rgba(236, 72, 153, 0) 70%)'
                : 'radial-gradient(circle, rgba(236, 72, 153, 0.1) 0%, transparent 70%)',
              filter: 'blur(50px)',
            }}
          />
          <motion.div
            animate={{
              scale: [1, 1.3, 1],
              x: [0, -80, 0],
              y: [0, 80, 0],
            }}
            transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut', delay: 10 }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full"
            style={{
              background: isDarkMode
                ? 'radial-gradient(circle, rgba(6, 182, 212, 0.25) 0%, rgba(6, 182, 212, 0) 70%)'
                : 'radial-gradient(circle, rgba(6, 182, 212, 0.1) 0%, transparent 70%)',
              filter: 'blur(40px)',
            }}
          />
        </div>

        {/* Subtle grid overlay with perspective */}
        {isDarkMode && (
          <div 
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage: `
                linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
              `,
              backgroundSize: '60px 60px',
              maskImage: 'linear-gradient(to bottom, transparent 0%, black 30%, black 70%, transparent 100%)',
              WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 30%, black 70%, transparent 100%)',
            }}
          />
        )}
      </div>

      {/* Floating particles with varied colors */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {particles.map((particle) => {
          const colors = [
            'rgba(139, 92, 246, 0.6)',
            'rgba(236, 72, 153, 0.6)',
            'rgba(6, 182, 212, 0.6)',
            'rgba(59, 130, 246, 0.6)',
            'rgba(255, 255, 255, 0.8)',
          ];
          const color = colors[particle.id % colors.length];
          return (
            <motion.div
              key={particle.id}
              className="absolute rounded-full"
              style={{
                left: `${particle.x}%`,
                top: `${particle.y}%`,
                width: particle.size,
                height: particle.size,
                background: isDarkMode ? color : `rgba(100, 150, 255, 0.3)`,
                boxShadow: isDarkMode ? `0 0 ${particle.size * 2}px ${color}` : 'none',
              }}
              animate={{
                y: [0, -300, 0],
                x: [0, (Math.random() - 0.5) * 100, 0],
                opacity: [0, 1, 0],
                scale: [0.5, 1, 0.5],
              }}
              transition={{
                duration: particle.duration,
                repeat: Infinity,
                delay: particle.delay,
                ease: 'easeInOut',
              }}
            />
          );
        })}
      </div>

      {/* Shooting stars */}
      {isDarkMode && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={`shooting-${i}`}
              className="absolute w-[100px] h-[2px]"
              style={{
                left: `${10 + i * 20}%`,
                top: `${5 + i * 10}%`,
                background: 'linear-gradient(90deg, rgba(255,255,255,0.8), transparent)',
                borderRadius: '2px',
              }}
              animate={{
                x: [0, 300],
                y: [0, 150],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 4 + Math.random() * 3,
                repeatDelay: 8 + Math.random() * 5,
                ease: 'easeOut',
              }}
            />
          ))}
        </div>
      )}

      {/* Twinkling stars with glow */}
      {isDarkMode && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {stars.map((star) => (
            <motion.div
              key={`star-${star.id}`}
              className="absolute rounded-full"
              style={{
                left: `${star.x}%`,
                top: `${star.y}%`,
                width: star.size,
                height: star.size,
                background: 'white',
                boxShadow: `0 0 ${star.size * 3}px rgba(255, 255, 255, 0.8)`,
              }}
              animate={{
                opacity: [0.3, 1, 0.3],
                scale: [1, 1.5, 1],
              }}
              transition={{
                duration: star.duration,
                repeat: Infinity,
                delay: star.delay,
                ease: 'easeInOut',
              }}
            />
          ))}
        </div>
      )}

      {/* Enhanced glowing orbs */}
      <motion.div 
        className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full"
        style={{
          background: isDarkMode 
            ? 'radial-gradient(circle, rgba(99, 102, 241, 0.4) 0%, rgba(99, 102, 241, 0.1) 40%, transparent 70%)'
            : 'radial-gradient(circle, rgba(99, 102, 241, 0.2) 0%, transparent 70%)',
          filter: 'blur(80px)',
        }}
        animate={{
          scale: [1, 1.3, 1],
          x: [0, 80, 0],
          y: [0, -60, 0],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div 
        className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full"
        style={{
          background: isDarkMode 
            ? 'radial-gradient(circle, rgba(236, 72, 153, 0.35) 0%, rgba(236, 72, 153, 0.1) 40%, transparent 70%)'
            : 'radial-gradient(circle, rgba(236, 72, 153, 0.15) 0%, transparent 70%)',
          filter: 'blur(70px)',
        }}
        animate={{
          scale: [1, 1.4, 1],
          x: [0, -60, 0],
          y: [0, 50, 0],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut', delay: 4 }}
      />
      <motion.div 
        className="absolute top-1/2 right-1/3 w-[400px] h-[400px] rounded-full"
        style={{
          background: isDarkMode 
            ? 'radial-gradient(circle, rgba(16, 185, 129, 0.35) 0%, rgba(16, 185, 129, 0.1) 40%, transparent 70%)'
            : 'radial-gradient(circle, rgba(16, 185, 129, 0.15) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
        animate={{
          scale: [1, 1.2, 1],
          x: [0, 50, 0],
          y: [0, -70, 0],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut', delay: 8 }}
      />
      {/* Extra cyan orb */}
      <motion.div 
        className="absolute top-1/3 right-1/4 w-[350px] h-[350px] rounded-full"
        style={{
          background: isDarkMode 
            ? 'radial-gradient(circle, rgba(6, 182, 212, 0.3) 0%, rgba(6, 182, 212, 0.1) 40%, transparent 70%)'
            : 'radial-gradient(circle, rgba(6, 182, 212, 0.15) 0%, transparent 70%)',
          filter: 'blur(50px)',
        }}
        animate={{
          scale: [1.1, 1, 1.1],
          x: [0, -40, 0],
          y: [0, 40, 0],
        }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
      />

      {/* Floating geometric shapes */}
      {isDarkMode && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={`shape-${i}`}
              className="absolute border border-white/10 rounded-lg"
              style={{
                left: `${15 + i * 15}%`,
                top: `${20 + (i % 3) * 25}%`,
                width: `${30 + i * 10}px`,
                height: `${30 + i * 10}px`,
                transform: `rotate(${i * 15}deg)`,
              }}
              animate={{
                rotate: [i * 15, i * 15 + 180, i * 15 + 360],
                y: [0, -30, 0],
                opacity: [0.1, 0.3, 0.1],
              }}
              transition={{
                duration: 20 + i * 2,
                repeat: Infinity,
                ease: 'linear',
              }}
            />
          ))}
        </div>
      )}

      {/* Dark/Light mode toggle */}
      <motion.button
        whileHover={{ scale: 1.1, rotate: 15 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsDarkMode(!isDarkMode)}
        className={`absolute top-6 right-6 w-14 h-14 rounded-2xl backdrop-blur-xl border shadow-2xl flex items-center justify-center transition-all z-20 ${
          isDarkMode 
            ? 'bg-white/5 border-white/10 text-yellow-400 shadow-yellow-500/20' 
            : 'bg-white/80 border-white/50 text-indigo-600 shadow-indigo-500/20'
        }`}
      >
        <motion.span
          key={isDarkMode ? 'sun' : 'moon'}
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 200 }}
          className="text-2xl"
        >
          {isDarkMode ? '☀️' : '🌙'}
        </motion.span>
      </motion.button>

      {/* Main content */}
      <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className={`w-full max-w-md ${shake ? 'animate-shake' : ''}`}
        >
          {/* Premium glassmorphism card with animated border */}
          <div className="relative group">
            {/* Animated gradient border */}
            <div 
              className="absolute -inset-[1px] rounded-[28px] opacity-75 group-hover:opacity-100 transition-opacity duration-500"
              style={{
                background: 'linear-gradient(135deg, #3b82f6, #8b5cf6, #ec4899, #3b82f6)',
                backgroundSize: '300% 300%',
                animation: 'gradientRotate 4s linear infinite',
              }}
            />
            
            {/* Card background */}
            <div className={`relative backdrop-blur-2xl rounded-[27px] shadow-2xl overflow-hidden ${
              isDarkMode 
                ? 'bg-[#0c0a1d]/80 shadow-black/50' 
                : 'bg-white/90 shadow-indigo-500/10'
            }`}>
              
              {/* Inner glow effect */}
              <div 
                className="absolute inset-0 opacity-50 pointer-events-none"
                style={{
                  background: isDarkMode
                    ? 'radial-gradient(ellipse at 50% 0%, rgba(139, 92, 246, 0.15) 0%, transparent 50%)'
                    : 'radial-gradient(ellipse at 50% 0%, rgba(139, 92, 246, 0.1) 0%, transparent 50%)',
                }}
              />
              
              {/* Success overlay */}
              <AnimatePresence>
                {loginSuccess && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 z-50 flex items-center justify-center backdrop-blur-md"
                    style={{
                      background: 'radial-gradient(circle, rgba(16, 185, 129, 0.3) 0%, rgba(0,0,0,0.9) 100%)',
                    }}
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', damping: 12 }}
                      className="flex flex-col items-center gap-4"
                    >
                      <motion.div
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ delay: 0.2, type: 'spring', damping: 10 }}
                        className="relative"
                      >
                        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-emerald-400 to-green-600 flex items-center justify-center shadow-2xl shadow-green-500/50">
                          <motion.svg
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ delay: 0.4, duration: 0.5 }}
                            className="w-12 h-12 text-white"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={3}
                          >
                            <motion.path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M5 13l4 4L19 7"
                            />
                          </motion.svg>
                        </div>
                        {/* Ripple effect */}
                        {[...Array(3)].map((_, i) => (
                          <motion.div
                            key={i}
                            className="absolute inset-0 rounded-full border-2 border-green-400"
                            initial={{ scale: 1, opacity: 0.5 }}
                            animate={{ scale: 2, opacity: 0 }}
                            transition={{
                              delay: 0.5 + i * 0.2,
                              duration: 1,
                              repeat: Infinity,
                              repeatDelay: 0.5,
                            }}
                          />
                        ))}
                      </motion.div>
                      <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                        className="text-white font-bold text-xl"
                      >
                        Welcome Back!
                      </motion.p>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="relative p-8 sm:p-10">
                {/* Logo and branding */}
                <div className="text-center mb-8">
                  <motion.div 
                    className="inline-block mb-5"
                    whileHover={{ scale: 1.05 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                  >
                    <div className="relative">
                      {/* Logo glow */}
                      <motion.div
                        className="absolute -inset-4 rounded-3xl blur-2xl"
                        style={{
                          background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.6), rgba(139, 92, 246, 0.6))',
                        }}
                        animate={{
                          scale: [1, 1.2, 1],
                          opacity: [0.5, 0.8, 0.5],
                        }}
                        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                      />
                      
                      {/* Logo container */}
                      <motion.div 
                        className="relative w-20 h-20 mx-auto rounded-2xl flex items-center justify-center shadow-2xl"
                        style={{
                          background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 50%, #ec4899 100%)',
                        }}
                        animate={{ rotate: [0, 5, -5, 0] }}
                        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                      >
                        <motion.span 
                          className="text-4xl"
                          animate={{ scale: [1, 1.1, 1] }}
                          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                        >
                          ⚡
                        </motion.span>
                      </motion.div>
                    </div>
                  </motion.div>
                  
                  <motion.h1 
                    className={`text-3xl font-bold mb-2 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    SportNav
                  </motion.h1>
                  <motion.p 
                    className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    Where Every Sport Comes Alive
                  </motion.p>
                </div>

                {/* Login form */}
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Email input */}
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                      Email
                    </label>
                    <div className="relative group">
                      {/* Input glow on focus */}
                      <motion.div
                        className="absolute -inset-0.5 rounded-xl opacity-0 blur transition-opacity duration-300"
                        style={{
                          background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
                          opacity: focusedInput === 'email' ? 0.5 : 0,
                        }}
                      />
                      <div 
                        className={`relative flex items-center rounded-xl border transition-all duration-300 overflow-hidden ${
                          isDarkMode ? 'border-[#2d2d44]' : 'border-gray-300'
                        } ${focusedInput === 'email' ? (isDarkMode ? 'border-indigo-500 shadow-lg shadow-indigo-500/30' : 'border-blue-500 shadow-md') : ''}
                        ${errors.email ? 'border-red-500' : ''}`}
                        style={{ backgroundColor: isDarkMode ? '#1a1a2e' : '#ffffff' }}
                      >
                        <div 
                          className={`pl-4 py-4 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}
                          style={{ backgroundColor: isDarkMode ? '#1a1a2e' : '#ffffff' }}
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                          </svg>
                        </div>
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          onFocus={() => setFocusedInput('email')}
                          onBlur={() => setFocusedInput(null)}
                          placeholder="user@sportnav.com"
                          autoComplete="off"
                          style={{
                            backgroundColor: isDarkMode ? '#1a1a2e' : '#ffffff',
                            WebkitBoxShadow: isDarkMode ? '0 0 0 1000px #1a1a2e inset' : 'none',
                            WebkitTextFillColor: isDarkMode ? '#ffffff' : '#111827',
                          }}
                          className="flex-1 px-3 py-4 rounded-r-xl outline-none autofill-override"
                        />
                      </div>
                    </div>
                    <AnimatePresence>
                      {errors.email && (
                        <motion.p
                          initial={{ opacity: 0, y: -5, height: 0 }}
                          animate={{ opacity: 1, y: 0, height: 'auto' }}
                          exit={{ opacity: 0, y: -5, height: 0 }}
                          className="mt-2 text-sm text-red-400 flex items-center gap-1"
                        >
                          <span>⚠️</span> {errors.email}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </motion.div>

                  {/* Password input */}
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 }}
                  >
                    <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                      Password
                    </label>
                    <div className="relative group">
                      <motion.div
                        className="absolute -inset-0.5 rounded-xl opacity-0 blur transition-opacity duration-300"
                        style={{
                          background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
                          opacity: focusedInput === 'password' ? 0.5 : 0,
                        }}
                      />
                      <div 
                        className={`relative flex items-center rounded-xl border transition-all duration-300 overflow-hidden ${
                          isDarkMode ? 'border-[#2d2d44]' : 'border-gray-300'
                        } ${focusedInput === 'password' ? (isDarkMode ? 'border-purple-500 shadow-lg shadow-purple-500/30' : 'border-purple-500 shadow-md') : ''}
                        ${errors.password ? 'border-red-500' : ''}`}
                        style={{ backgroundColor: isDarkMode ? '#1a1a2e' : '#ffffff' }}
                      >
                        <div 
                          className={`pl-4 py-4 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}
                          style={{ backgroundColor: isDarkMode ? '#1a1a2e' : '#ffffff' }}
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                          </svg>
                        </div>
                        <input
                          type={showPassword ? 'text' : 'password'}
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          onFocus={() => setFocusedInput('password')}
                          onBlur={() => setFocusedInput(null)}
                          placeholder="Enter your password"
                          autoComplete="off"
                          style={{
                            backgroundColor: isDarkMode ? '#1a1a2e' : '#ffffff',
                            WebkitBoxShadow: isDarkMode ? '0 0 0 1000px #1a1a2e inset' : 'none',
                            WebkitTextFillColor: isDarkMode ? '#ffffff' : '#111827',
                          }}
                          className="flex-1 px-3 py-4 outline-none autofill-override"
                        />
                        <motion.button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          className={`pr-4 transition-colors ${
                            isDarkMode ? 'text-gray-400 hover:text-white' : 'text-gray-500 hover:text-gray-900'
                          }`}
                        >
                          {showPassword ? (
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                            </svg>
                          ) : (
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                            </svg>
                          )}
                        </motion.button>
                      </div>
                    </div>
                    <AnimatePresence>
                      {errors.password && (
                        <motion.p
                          initial={{ opacity: 0, y: -5, height: 0 }}
                          animate={{ opacity: 1, y: 0, height: 'auto' }}
                          exit={{ opacity: 0, y: -5, height: 0 }}
                          className="mt-2 text-sm text-red-400 flex items-center gap-1"
                        >
                          <span>⚠️</span> {errors.password}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </motion.div>

                  {/* Remember me & Forgot password */}
                  <motion.div 
                    className="flex items-center justify-between"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                  >
                    <label className="flex items-center gap-3 cursor-pointer group">
                      <div className="relative">
                        <input
                          type="checkbox"
                          checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                        className="sr-only"
                      />
                        <motion.div 
                          className={`w-5 h-5 rounded-md border-2 transition-all duration-300 flex items-center justify-center ${
                            rememberMe 
                              ? 'bg-gradient-to-br from-blue-500 to-purple-500 border-transparent' 
                              : isDarkMode 
                                ? 'border-white/20 group-hover:border-blue-400' 
                                : 'border-gray-300 group-hover:border-blue-400'
                          }`}
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                        >
                          <AnimatePresence>
                            {rememberMe && (
                              <motion.svg
                                initial={{ scale: 0, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 0, opacity: 0 }}
                                className="w-3 h-3 text-white"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth={3}
                              >
                                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                              </motion.svg>
                            )}
                          </AnimatePresence>
                        </motion.div>
                      </div>
                      <span className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                        Remember me
                      </span>
                    </label>
                    
                    <Link 
                      to="#" 
                      className="text-sm text-blue-400 hover:text-blue-300 transition-colors hover:underline"
                    >
                      Forgot password?
                    </Link>
                  </motion.div>

                  {/* Login button */}
                  <motion.button
                    type="submit"
                    disabled={isLoading}
                    whileHover={{ scale: isLoading ? 1 : 1.02, y: isLoading ? 0 : -2 }}
                    whileTap={{ scale: isLoading ? 1 : 0.98 }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 }}
                    className="w-full py-4 rounded-xl font-semibold text-white shadow-2xl transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed relative overflow-hidden group"
                    style={{
                      background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 50%, #ec4899 100%)',
                      boxShadow: '0 10px 40px -10px rgba(139, 92, 246, 0.5)',
                    }}
                  >
                    {/* Shimmer effect */}
                    <motion.div 
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full"
                      animate={{ x: ['calc(-100%)', 'calc(200%)'] }}
                      transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
                    />
                    
                    {/* Button glow on hover */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" 
                      style={{
                        background: 'linear-gradient(135deg, #60a5fa 0%, #a78bfa 50%, #f472b6 100%)',
                      }}
                    />
                    
                    <span className="relative flex items-center justify-center gap-3">
                      {isLoading ? (
                        <>
                          <motion.div
                            className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                          />
                          <span>Signing in...</span>
                        </>
                      ) : (
                        <>
                          <span className="text-lg">Sign In</span>
                          <motion.span
                            animate={{ x: [0, 5, 0] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                            className="text-xl"
                          >
                            →
                          </motion.span>
                        </>
                      )}
                    </span>
                  </motion.button>
                </form>

                {/* Divider */}
                <motion.div 
                  className="flex items-center gap-4 my-8"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8 }}
                >
                  <div className={`flex-1 h-px ${isDarkMode ? 'bg-gradient-to-r from-transparent via-white/20 to-transparent' : 'bg-gradient-to-r from-transparent via-gray-300 to-transparent'}`} />
                  <span className={`text-xs font-medium px-4 ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`}>OR</span>
                  <div className={`flex-1 h-px ${isDarkMode ? 'bg-gradient-to-r from-transparent via-white/20 to-transparent' : 'bg-gradient-to-r from-transparent via-gray-300 to-transparent'}`} />
                </motion.div>

                {/* Google login button */}
                <motion.div 
                  className="flex justify-center"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.9 }}
                >
                  <GoogleLogin
                    onSuccess={handleGoogleSuccess}
                    onError={handleGoogleError}
                    theme={isDarkMode ? 'filled_black' : 'outline'}
                    size="large"
                    width="340"
                    text="continue_with"
                    shape="rectangular"
                  />
                </motion.div>

                {/* Register link */}
                <motion.p 
                  className={`mt-8 text-center text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1 }}
                >
                  Don't have an account?{' '}
                  <Link to="/signup" className="font-semibold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent hover:from-blue-300 hover:to-purple-300 transition-all">
                    Create one
                  </Link>
                </motion.p>
              </div>
            </div>
          </div>

          {/* Bottom text */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className={`text-center text-xs mt-8 ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`}
          >
            By signing in, you agree to our{' '}
            <Link to="#" className="text-blue-400 hover:text-blue-300 hover:underline transition-colors">Terms</Link>
            {' '}and{' '}
            <Link to="#" className="text-blue-400 hover:text-blue-300 hover:underline transition-colors">Privacy Policy</Link>
          </motion.p>
        </motion.div>
      </div>

      {/* Enhanced CSS animations */}
      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
          20%, 40%, 60%, 80% { transform: translateX(5px); }
        }
        .animate-shake {
          animation: shake 0.5s cubic-bezier(0.36, 0.07, 0.19, 0.97) both;
        }
        @keyframes gradientRotate {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        @keyframes pulse-glow {
          0%, 100% { opacity: 0.5; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.1); }
        }
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        @keyframes twinkle {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 1; }
        }
        /* Autofill override styles */
        input:-webkit-autofill,
        input:-webkit-autofill:hover,
        input:-webkit-autofill:focus,
        input:-webkit-autofill:active {
          -webkit-box-shadow: 0 0 0 1000px #1a1a2e inset !important;
          -webkit-text-fill-color: #ffffff !important;
          transition: background-color 5000s ease-in-out 0s;
        }
        .autofill-override::placeholder {
          color: #6b7280;
        }
      `}</style>
    </div>
  );
}

export default LoginPage;
