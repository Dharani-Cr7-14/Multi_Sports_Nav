/**
 * Toast Notification Component
 * 
 * Displays toast notifications with different styles.
 * Supports success, error, warning, and info types.
 * Auto-dismisses after a configurable duration.
 */

import { useState, useEffect, createContext, useContext } from 'react';
import type { ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Toast types
type ToastType = 'success' | 'error' | 'warning' | 'info';

// Toast interface
interface Toast {
  id: string;
  message: string;
  type: ToastType;
  duration?: number;
}

// Toast context interface
interface ToastContextType {
  showToast: (message: string, type?: ToastType, duration?: number) => void;
}

// Create context
const ToastContext = createContext<ToastContextType | undefined>(undefined);

// Toast icons by type
const toastIcons: Record<ToastType, string> = {
  success: '✓',
  error: '✕',
  warning: '⚠',
  info: 'ℹ'
};

// Toast colors by type
const toastColors: Record<ToastType, string> = {
  success: 'from-purple-500 to-indigo-600',
  error: 'from-red-500 to-rose-600',
  warning: 'from-yellow-500 to-amber-600',
  info: 'from-blue-500 to-primary-600'
};

// Toast background by type (for glassmorphism)
const toastBg: Record<ToastType, string> = {
  success: 'bg-purple-500/10 border-purple-500/30',
  error: 'bg-red-500/10 border-red-500/30',
  warning: 'bg-yellow-500/10 border-yellow-500/30',
  info: 'bg-blue-500/10 border-blue-500/30'
};

// Individual Toast component
function ToastItem({ toast, onDismiss }: { toast: Toast; onDismiss: (id: string) => void }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onDismiss(toast.id);
    }, toast.duration || 4000);

    return () => clearTimeout(timer);
  }, [toast, onDismiss]);

  return (
    <motion.div
      initial={{ opacity: 0, y: -20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.95 }}
      className={`
        relative flex items-center gap-3 px-5 py-4 rounded-2xl border backdrop-blur-xl
        shadow-lg shadow-black/20 ${toastBg[toast.type]}
      `}
    >
      {/* Icon */}
      <div className={`
        w-8 h-8 rounded-xl flex items-center justify-center text-white text-sm font-bold
        bg-gradient-to-br ${toastColors[toast.type]} shadow-lg
      `}>
        {toastIcons[toast.type]}
      </div>
      
      {/* Message */}
      <p className="text-white font-medium pr-8">{toast.message}</p>
      
      {/* Close button */}
      <button
        onClick={() => onDismiss(toast.id)}
        className="absolute top-1/2 right-3 -translate-y-1/2 w-6 h-6 rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
      >
        ✕
      </button>
      
      {/* Progress bar */}
      <motion.div
        initial={{ scaleX: 1 }}
        animate={{ scaleX: 0 }}
        transition={{ duration: (toast.duration || 4000) / 1000, ease: 'linear' }}
        className={`
          absolute bottom-0 left-0 right-0 h-1 rounded-b-2xl origin-left
          bg-gradient-to-r ${toastColors[toast.type]}
        `}
      />
    </motion.div>
  );
}

// Toast Provider Component
export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const showToast = (message: string, type: ToastType = 'info', duration: number = 4000) => {
    const id = Math.random().toString(36).substring(7);
    setToasts(prev => [...prev, { id, message, type, duration }]);
  };

  const dismissToast = (id: string) => {
    setToasts(prev => prev.filter(toast => toast.id !== id));
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      
      {/* Toast container */}
      <div className="fixed top-4 right-4 z-[100] flex flex-col gap-3 max-w-md">
        <AnimatePresence mode="sync">
          {toasts.map(toast => (
            <ToastItem key={toast.id} toast={toast} onDismiss={dismissToast} />
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

// Custom hook to use toast
export function useToast() {
  const context = useContext(ToastContext);
  if (context === undefined) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
}

export default ToastContext;
