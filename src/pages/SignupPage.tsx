/**
 * SignupPage Component
 * 
 * Beautiful signup page matching the login page design.
 */

import { useState, useEffect, useMemo } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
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

function SignupPage() {
  const navigate = useNavigate();
  const { isAuthenticated, signup } = useAuth();
  const { showToast } = useToast();

  // Form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<{ name?: string; email?: string; password?: string; confirmPassword?: string; terms?: string }>({});
  const [shake, setShake] = useState(false);
  const [signupSuccess, setSignupSuccess] = useState(false);
  const [focusedInput, setFocusedInput] = useState<string | null>(null);

  // Dark mode state
  const [isDarkMode, setIsDarkMode] = useState(true);

  // Generate particles and stars once
  const particles = useMemo(() => generateParticles(50), []);
  const stars = useMemo(() => generateStars(100), []);

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/sports/nav', { replace: true });
    }
  }, [isAuthenticated, navigate]);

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
    const newErrors: { name?: string; email?: string; password?: string; confirmPassword?: string; terms?: string } = {};

    // Name validation
    if (!name.trim()) {
      newErrors.name = 'Name is required';
    } else if (name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }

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

    // Confirm password validation
    if (!confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    // Terms validation
    if (!agreeTerms) {
      newErrors.terms = 'You must agree to the terms';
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
      // Call the signup function from AuthContext
      const result = await signup(name, email, password);
      
      if (result.success) {
        setSignupSuccess(true);
        showToast('Account created successfully! Redirecting to login...', 'success');
        
        // Redirect to login after success animation
        setTimeout(() => {
          navigate('/login', { replace: true });
        }, 2000);
      } else {
        setShake(true);
        setTimeout(() => setShake(false), 500);
        showToast(result.error || 'Signup failed. Please try again.', 'error');
        if (result.error?.includes('email')) {
          setErrors({ email: result.error });
        }
      }
    } catch (error) {
      setShake(true);
      setTimeout(() => setShake(false), 500);
      showToast('An error occurred. Please try again.', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={`min-h-screen relative overflow-hidden transition-colors duration-500 ${
      isDarkMode 
        ? 'bg-[#0a0118]' 
        : 'bg-gradient-to-br from-slate-100 via-white to-blue-50'
    }`}>
      
      {/* Cosmic Nebula Background */}
      <div className="absolute inset-0">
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
        
        {/* Aurora waves */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{
              y: [0, -80, 0],
              x: [0, 60, 0],
              scale: [1, 1.3, 1],
              rotate: [0, 5, 0],
            }}
            transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -top-1/2 -left-1/2 w-[200%] h-full"
            style={{
              background: isDarkMode
                ? 'linear-gradient(135deg, rgba(0, 255, 200, 0.15) 0%, rgba(0, 150, 255, 0.2) 30%, rgba(100, 0, 255, 0.15) 60%, transparent 100%)'
                : 'linear-gradient(135deg, rgba(100, 200, 255, 0.1) 0%, transparent 100%)',
              filter: 'blur(80px)',
            }}
          />
          <motion.div
            animate={{
              y: [0, 60, 0],
              x: [0, -80, 0],
              scale: [1, 1.2, 1],
            }}
            transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut', delay: 3 }}
            className="absolute -top-1/4 -right-1/2 w-[180%] h-[120%]"
            style={{
              background: isDarkMode
                ? 'linear-gradient(225deg, rgba(255, 0, 150, 0.12) 0%, rgba(150, 50, 255, 0.18) 40%, transparent 100%)'
                : 'linear-gradient(225deg, rgba(200, 100, 255, 0.08) 0%, transparent 100%)',
              filter: 'blur(100px)',
            }}
          />
        </div>

        {/* Grid overlay */}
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

      {/* Floating particles */}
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
                opacity: [0, 1, 0],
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

      {/* Twinkling stars */}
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

      {/* Glowing orbs */}
      <motion.div 
        className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full"
        style={{
          background: isDarkMode 
            ? 'radial-gradient(circle, rgba(99, 102, 241, 0.4) 0%, transparent 70%)'
            : 'radial-gradient(circle, rgba(99, 102, 241, 0.2) 0%, transparent 70%)',
          filter: 'blur(80px)',
        }}
        animate={{
          scale: [1, 1.3, 1],
          x: [0, 80, 0],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div 
        className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full"
        style={{
          background: isDarkMode 
            ? 'radial-gradient(circle, rgba(236, 72, 153, 0.35) 0%, transparent 70%)'
            : 'radial-gradient(circle, rgba(236, 72, 153, 0.15) 0%, transparent 70%)',
          filter: 'blur(70px)',
        }}
        animate={{
          scale: [1, 1.4, 1],
          x: [0, -60, 0],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut', delay: 4 }}
      />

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
      <div className="relative z-10 min-h-screen flex items-center justify-center p-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className={`w-full max-w-md ${shake ? 'animate-shake' : ''}`}
        >
          {/* Premium glassmorphism card */}
          <div className="relative group">
            {/* Animated gradient border */}
            <div 
              className="absolute -inset-px rounded-[28px] opacity-75 group-hover:opacity-100 transition-opacity duration-500"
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
              
              {/* Inner glow */}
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
                {signupSuccess && (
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
                        Account Created!
                      </motion.p>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="relative p-8 sm:p-10">
                {/* Logo and branding */}
                <div className="text-center mb-6">
                  <motion.div 
                    className="inline-block mb-4"
                    whileHover={{ scale: 1.05 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                  >
                    <div className="relative">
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
                      
                      <motion.div 
                        className="relative w-16 h-16 mx-auto rounded-2xl flex items-center justify-center shadow-2xl"
                        style={{
                          background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 50%, #ec4899 100%)',
                        }}
                        animate={{ rotate: [0, 5, -5, 0] }}
                        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                      >
                        <motion.span 
                          className="text-3xl"
                          animate={{ scale: [1, 1.1, 1] }}
                          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                        >
                          ⚡
                        </motion.span>
                      </motion.div>
                    </div>
                  </motion.div>
                  
                  <motion.h1 
                    className="text-2xl font-bold mb-1 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    Create Account
                  </motion.h1>
                  <motion.p 
                    className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    Join SportNav today
                  </motion.p>
                </div>

                {/* Signup form */}
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Name input */}
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                      Full Name
                    </label>
                    <div className="relative group">
                      <motion.div
                        className="absolute -inset-0.5 rounded-xl opacity-0 blur transition-opacity duration-300"
                        style={{
                          background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
                          opacity: focusedInput === 'name' ? 0.5 : 0,
                        }}
                      />
                      <div 
                        className={`relative flex items-center rounded-xl border transition-all duration-300 overflow-hidden ${
                          isDarkMode ? 'border-[#2d2d44]' : 'border-gray-300'
                        } ${focusedInput === 'name' ? (isDarkMode ? 'border-indigo-500 shadow-lg shadow-indigo-500/30' : 'border-blue-500 shadow-md') : ''}
                        ${errors.name ? 'border-red-500' : ''}`}
                        style={{ backgroundColor: isDarkMode ? '#1a1a2e' : '#ffffff' }}
                      >
                        <div 
                          className={`pl-4 py-4 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}
                          style={{ backgroundColor: isDarkMode ? '#1a1a2e' : '#ffffff' }}
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                          </svg>
                        </div>
                        <input
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          onFocus={() => setFocusedInput('name')}
                          onBlur={() => setFocusedInput(null)}
                          placeholder="John Doe"
                          autoComplete="off"
                          style={{
                            backgroundColor: isDarkMode ? '#1a1a2e' : '#ffffff',
                            WebkitBoxShadow: isDarkMode ? '0 0 0 1000px #1a1a2e inset' : 'none',
                            WebkitTextFillColor: isDarkMode ? '#ffffff' : '#111827',
                          }}
                          className="flex-1 px-3 py-4 rounded-r-xl outline-none"
                        />
                      </div>
                    </div>
                    <AnimatePresence>
                      {errors.name && (
                        <motion.p
                          initial={{ opacity: 0, y: -5, height: 0 }}
                          animate={{ opacity: 1, y: 0, height: 'auto' }}
                          exit={{ opacity: 0, y: -5, height: 0 }}
                          className="mt-1 text-sm text-red-400 flex items-center gap-1"
                        >
                          <span>⚠️</span> {errors.name}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </motion.div>

                  {/* Email input */}
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.45 }}
                  >
                    <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                      Email
                    </label>
                    <div className="relative group">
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
                          placeholder="you@example.com"
                          autoComplete="off"
                          style={{
                            backgroundColor: isDarkMode ? '#1a1a2e' : '#ffffff',
                            WebkitBoxShadow: isDarkMode ? '0 0 0 1000px #1a1a2e inset' : 'none',
                            WebkitTextFillColor: isDarkMode ? '#ffffff' : '#111827',
                          }}
                          className="flex-1 px-3 py-4 rounded-r-xl outline-none"
                        />
                      </div>
                    </div>
                    <AnimatePresence>
                      {errors.email && (
                        <motion.p
                          initial={{ opacity: 0, y: -5, height: 0 }}
                          animate={{ opacity: 1, y: 0, height: 'auto' }}
                          exit={{ opacity: 0, y: -5, height: 0 }}
                          className="mt-1 text-sm text-red-400 flex items-center gap-1"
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
                          placeholder="••••••••"
                          autoComplete="off"
                          style={{
                            backgroundColor: isDarkMode ? '#1a1a2e' : '#ffffff',
                            WebkitBoxShadow: isDarkMode ? '0 0 0 1000px #1a1a2e inset' : 'none',
                            WebkitTextFillColor: isDarkMode ? '#ffffff' : '#111827',
                          }}
                          className="flex-1 px-3 py-4 rounded-r-xl outline-none"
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
                          className="mt-1 text-sm text-red-400 flex items-center gap-1"
                        >
                          <span>⚠️</span> {errors.password}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </motion.div>

                  {/* Confirm Password input */}
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.55 }}
                  >
                    <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                      Confirm Password
                    </label>
                    <div className="relative group">
                      <motion.div
                        className="absolute -inset-0.5 rounded-xl opacity-0 blur transition-opacity duration-300"
                        style={{
                          background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
                          opacity: focusedInput === 'confirmPassword' ? 0.5 : 0,
                        }}
                      />
                      <div 
                        className={`relative flex items-center rounded-xl border transition-all duration-300 overflow-hidden ${
                          isDarkMode ? 'border-[#2d2d44]' : 'border-gray-300'
                        } ${focusedInput === 'confirmPassword' ? (isDarkMode ? 'border-purple-500 shadow-lg shadow-purple-500/30' : 'border-purple-500 shadow-md') : ''}
                        ${errors.confirmPassword ? 'border-red-500' : ''}`}
                        style={{ backgroundColor: isDarkMode ? '#1a1a2e' : '#ffffff' }}
                      >
                        <div 
                          className={`pl-4 py-4 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}
                          style={{ backgroundColor: isDarkMode ? '#1a1a2e' : '#ffffff' }}
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                          </svg>
                        </div>
                        <input
                          type={showConfirmPassword ? 'text' : 'password'}
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                          onFocus={() => setFocusedInput('confirmPassword')}
                          onBlur={() => setFocusedInput(null)}
                          placeholder="••••••••"
                          autoComplete="off"
                          style={{
                            backgroundColor: isDarkMode ? '#1a1a2e' : '#ffffff',
                            WebkitBoxShadow: isDarkMode ? '0 0 0 1000px #1a1a2e inset' : 'none',
                            WebkitTextFillColor: isDarkMode ? '#ffffff' : '#111827',
                          }}
                          className="flex-1 px-3 py-4 rounded-r-xl outline-none"
                        />
                        <motion.button
                          type="button"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          className={`pr-4 transition-colors ${
                            isDarkMode ? 'text-gray-400 hover:text-white' : 'text-gray-500 hover:text-gray-900'
                          }`}
                        >
                          {showConfirmPassword ? (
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
                      {errors.confirmPassword && (
                        <motion.p
                          initial={{ opacity: 0, y: -5, height: 0 }}
                          animate={{ opacity: 1, y: 0, height: 'auto' }}
                          exit={{ opacity: 0, y: -5, height: 0 }}
                          className="mt-1 text-sm text-red-400 flex items-center gap-1"
                        >
                          <span>⚠️</span> {errors.confirmPassword}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </motion.div>

                  {/* Terms checkbox */}
                  <motion.div 
                    className="flex items-start gap-3"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                  >
                    <label className="flex items-start gap-3 cursor-pointer group">
                      <div className="relative mt-0.5">
                        <input
                          type="checkbox"
                          checked={agreeTerms}
                          onChange={(e) => setAgreeTerms(e.target.checked)}
                          className="sr-only"
                        />
                        <motion.div 
                          className={`w-5 h-5 rounded-md border-2 transition-all duration-300 flex items-center justify-center ${
                            agreeTerms 
                              ? 'bg-gradient-to-br from-blue-500 to-purple-500 border-transparent' 
                              : isDarkMode 
                                ? 'border-white/20 group-hover:border-blue-400' 
                                : 'border-gray-300 group-hover:border-blue-400'
                          } ${errors.terms ? 'border-red-500' : ''}`}
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                        >
                          <AnimatePresence>
                            {agreeTerms && (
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
                        I agree to the{' '}
                        <Link to="#" className="text-blue-400 hover:text-blue-300 hover:underline">Terms of Service</Link>
                        {' '}and{' '}
                        <Link to="#" className="text-blue-400 hover:text-blue-300 hover:underline">Privacy Policy</Link>
                      </span>
                    </label>
                  </motion.div>
                  <AnimatePresence>
                    {errors.terms && (
                      <motion.p
                        initial={{ opacity: 0, y: -5, height: 0 }}
                        animate={{ opacity: 1, y: 0, height: 'auto' }}
                        exit={{ opacity: 0, y: -5, height: 0 }}
                        className="text-sm text-red-400 flex items-center gap-1 -mt-2"
                      >
                        <span>⚠️</span> {errors.terms}
                      </motion.p>
                    )}
                  </AnimatePresence>

                  {/* Signup button */}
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
                          <span>Creating account...</span>
                        </>
                      ) : (
                        <>
                          <span className="text-lg">Create Account</span>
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

                {/* Login link */}
                <motion.p 
                  className={`mt-6 text-center text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8 }}
                >
                  Already have an account?{' '}
                  <Link to="/login" className="font-semibold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent hover:from-blue-300 hover:to-purple-300 transition-all">
                    Sign in
                  </Link>
                </motion.p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* CSS animations */}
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
      `}</style>
    </div>
  );
}

export default SignupPage;
