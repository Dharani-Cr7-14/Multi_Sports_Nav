/**
 * ProtectedRoute Component
 * 
 * Wraps routes that require authentication.
 * Redirects to login page if user is not authenticated.
 * Shows loading state while checking auth status.
 */

import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { isAuthenticated, isLoading } = useAuth();
  const location = useLocation();

  // Show loading spinner while checking auth
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-dark-300 via-dark-300 to-dark-400">
        <div className="flex flex-col items-center gap-4">
          {/* Animated Logo */}
          <div className="relative">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500 via-primary-600 to-accent-purple flex items-center justify-center text-white text-2xl shadow-2xl shadow-primary-500/50 animate-pulse">
              ⚡
            </div>
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-purple opacity-50 blur-xl animate-pulse" />
          </div>
          
          {/* Loading text */}
          <div className="text-white font-medium">Loading...</div>
          
          {/* Loading bar */}
          <div className="w-48 h-1 bg-gray-700 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-primary-500 to-accent-purple rounded-full"
              style={{
                animation: 'loadingBar 1.5s ease-in-out infinite'
              }}
            />
          </div>
        </div>
        
        <style>{`
          @keyframes loadingBar {
            0% { width: 0%; margin-left: 0%; }
            50% { width: 60%; margin-left: 20%; }
            100% { width: 0%; margin-left: 100%; }
          }
        `}</style>
      </div>
    );
  }

  // Redirect to login if not authenticated
  if (!isAuthenticated) {
    // Save the attempted URL for redirecting after login
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Render the protected content
  return <>{children}</>;
}

export default ProtectedRoute;
