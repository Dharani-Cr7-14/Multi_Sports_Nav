/**
 * App Component
 * 
 * Main application component with routing configuration.
 * All routes are nested under /sports/nav as per requirements.
 * Protected routes require authentication.
 */

import { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Header, AnimatedBackground, ProtectedRoute } from './components';
import { SportsNavPage, SportDetailPage, CompetitionPage, LoginPage } from './pages';
import SignupPage from './pages/SignupPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);
  
  return null;
}

function FloatingButtons() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const { pathname } = useLocation();
  const isHome = pathname === '/sports/nav' || pathname === '/sports/nav/';

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-6 right-6 flex flex-col gap-3 z-40">
      {/* Scroll to top button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="w-12 h-12 rounded-2xl bg-white dark:bg-dark-100 border border-gray-200 dark:border-gray-700 shadow-lg hover:shadow-xl flex items-center justify-center text-gray-600 dark:text-gray-300 hover:text-primary-500 dark:hover:text-primary-400 transition-all duration-300 hover:-translate-y-1"
          aria-label="Scroll to top"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
          </svg>
        </button>
      )}
      
      {/* Quick home button when not on home */}
      {!isHome && (
        <a
          href="/sports/nav"
          className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-600 shadow-lg shadow-primary-500/30 hover:shadow-xl hover:shadow-primary-500/40 flex items-center justify-center text-white transition-all duration-300 hover:-translate-y-1 hover:scale-105"
          aria-label="Go to home"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>
        </a>
      )}
    </div>
  );
}

function App() {
  const location = useLocation();
  const isAuthPage = location.pathname === '/login' || location.pathname === '/signup';

  // Auth pages have their own layout
  if (isAuthPage) {
    return (
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
      </Routes>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-primary-50/20 dark:from-dark-300 dark:via-dark-300 dark:to-dark-400 transition-colors duration-500">
      {/* Animated background decorations */}
      <AnimatedBackground variant="sports" />
      
      <ScrollToTop />
      <Header />
      
      <main className="container-app py-8">
        <Routes>
          {/* Redirect root to /sports/nav */}
          <Route path="/" element={<Navigate to="/sports/nav" replace />} />
          
          {/* Main sports navigation route - Protected */}
          <Route path="/sports/nav" element={
            <ProtectedRoute>
              <SportsNavPage />
            </ProtectedRoute>
          } />
          
          {/* Sport detail page: /sports/nav/:sportId - Protected */}
          <Route path="/sports/nav/:sportId" element={
            <ProtectedRoute>
              <SportDetailPage />
            </ProtectedRoute>
          } />
          
          {/* Competition page: /sports/nav/:sportId/:competitionId - Protected */}
          <Route path="/sports/nav/:sportId/:competitionId" element={
            <ProtectedRoute>
              <CompetitionPage />
            </ProtectedRoute>
          } />
          
          {/* Login route */}
          <Route path="/login" element={<LoginPage />} />
          
          {/* Signup route */}
          <Route path="/signup" element={<SignupPage />} />
          
          {/* Catch-all redirect */}
          <Route path="*" element={<Navigate to="/sports/nav" replace />} />
        </Routes>
      </main>

      {/* Floating buttons */}
      <FloatingButtons />

      {/* Footer */}
      <footer className="relative overflow-hidden border-t border-gray-200/50 dark:border-gray-800/50 py-8 mt-16">
        {/* Background decoration */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-gray-50/30 dark:to-dark-400/30" />
        
        <div className="container-app relative">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-center">
            {/* Logo and tagline */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 via-primary-600 to-accent-purple flex items-center justify-center text-white text-lg shadow-lg shadow-primary-500/25">
                ⚡
              </div>
              <div>
                <span className="font-bold text-gray-900 dark:text-white">SportNav</span>
                <span className="text-gray-400 mx-2">•</span>
                <span className="text-sm text-gray-500 dark:text-gray-400">Multi-Sport Navigation Portal</span>
              </div>
            </div>
          </div>
          
          {/* Copyright */}
          <div className="mt-4 text-center text-sm text-gray-400 dark:text-gray-500">
            Built with React, TypeScript & Tailwind CSS • {new Date().getFullYear()}
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
