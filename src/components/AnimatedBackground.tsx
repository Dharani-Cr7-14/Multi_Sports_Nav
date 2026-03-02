/**
 * AnimatedBackground Component
 * 
 * A decorative animated background with floating shapes
 * and gradient effects for visual appeal.
 */

interface AnimatedBackgroundProps {
  variant?: 'default' | 'sports' | 'minimal';
}

export function AnimatedBackground({ variant = 'default' }: AnimatedBackgroundProps) {
  if (variant === 'minimal') {
    return (
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary-400/5 rounded-full blur-3xl morph-blob" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent-purple/5 rounded-full blur-3xl morph-blob" style={{animationDelay: '4s'}} />
      </div>
    );
  }

  if (variant === 'sports') {
    return (
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        {/* Gradient blobs */}
        <div className="absolute top-20 -right-20 w-72 h-72 bg-primary-400/5 rounded-full blur-3xl morph-blob" />
        <div className="absolute bottom-20 -left-20 w-64 h-64 bg-accent-purple/5 rounded-full blur-3xl morph-blob" style={{animationDelay: '4s'}} />
        <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-accent-green/3 rounded-full blur-3xl morph-blob" style={{animationDelay: '2s'}} />
        
        {/* Floating sports emojis */}
        <div className="absolute top-[10%] left-[5%] text-6xl opacity-[0.03] floating-icon">⚽</div>
        <div className="absolute top-[20%] right-[10%] text-5xl opacity-[0.03] floating-icon" style={{animationDelay: '1s'}}>🏀</div>
        <div className="absolute bottom-[30%] left-[15%] text-7xl opacity-[0.03] floating-icon" style={{animationDelay: '2s'}}>🎾</div>
        <div className="absolute bottom-[20%] right-[5%] text-5xl opacity-[0.03] floating-icon" style={{animationDelay: '3s'}}>🏈</div>
        <div className="absolute top-[50%] left-[3%] text-4xl opacity-[0.03] floating-icon" style={{animationDelay: '4s'}}>🏏</div>
        <div className="absolute top-[15%] left-[50%] text-5xl opacity-[0.03] floating-icon" style={{animationDelay: '5s'}}>🎯</div>
      </div>
    );
  }

  // Default variant
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* Primary gradient orbs */}
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-br from-primary-400/20 to-transparent rounded-full blur-3xl morph-blob" />
      <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-accent-purple/20 to-transparent rounded-full blur-3xl morph-blob" style={{animationDelay: '4s'}} />
      <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-gradient-to-bl from-accent-green/10 to-transparent rounded-full blur-3xl morph-blob" style={{animationDelay: '2s'}} />
      
      {/* Grid pattern overlay */}
      <div 
        className="absolute inset-0 opacity-[0.015] dark:opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(14, 165, 233, 0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(14, 165, 233, 0.3) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px'
        }}
      />
      
      {/* Floating particles */}
      <div className="particles">
        <div className="particle" style={{width: '6px', height: '6px', background: 'radial-gradient(circle, rgba(14, 165, 233, 0.4) 0%, transparent 70%)'}}></div>
        <div className="particle" style={{width: '8px', height: '8px', background: 'radial-gradient(circle, rgba(139, 92, 246, 0.4) 0%, transparent 70%)'}}></div>
        <div className="particle" style={{width: '5px', height: '5px', background: 'radial-gradient(circle, rgba(16, 185, 129, 0.4) 0%, transparent 70%)'}}></div>
        <div className="particle" style={{width: '7px', height: '7px', background: 'radial-gradient(circle, rgba(14, 165, 233, 0.3) 0%, transparent 70%)'}}></div>
      </div>

      {/* Subtle animated lines */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.02]" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--color-primary-500)" stopOpacity="0" />
            <stop offset="50%" stopColor="var(--color-primary-500)" stopOpacity="1" />
            <stop offset="100%" stopColor="var(--color-primary-500)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <line x1="0" y1="50%" x2="100%" y2="50%" stroke="url(#lineGrad)" strokeWidth="1">
          <animate attributeName="y1" values="0%;100%;0%" dur="20s" repeatCount="indefinite" />
          <animate attributeName="y2" values="100%;0%;100%" dur="20s" repeatCount="indefinite" />
        </line>
      </svg>
    </div>
  );
}

export default AnimatedBackground;
