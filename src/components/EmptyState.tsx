/**
 * EmptyState Component
 * 
 * Displays illustrated empty states for various scenarios.
 */

interface EmptyStateProps {
  type: 'no-results' | 'no-competitions' | 'no-matches' | 'error';
  title?: string;
  description?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
}

export function EmptyState({ type, title, description, action }: EmptyStateProps) {
  const content = getEmptyStateContent(type, title, description);

  return (
    <div className="empty-state animate-fade-in">
      {/* Illustration */}
      <div className="relative mb-6">
        <div className="w-32 h-32 rounded-full bg-gradient-to-br from-gray-100 to-gray-200 dark:from-dark-200 dark:to-dark-100 flex items-center justify-center">
          <span className="text-6xl">{content.icon}</span>
        </div>
        {/* Decorative dots */}
        <div className="absolute -top-2 -right-2 w-4 h-4 rounded-full bg-primary-200 dark:bg-primary-900" />
        <div className="absolute -bottom-1 -left-3 w-3 h-3 rounded-full bg-accent-purple/30" />
      </div>

      {/* Text content */}
      <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
        {content.title}
      </h3>
      <p className="text-gray-500 dark:text-gray-400 max-w-sm mb-6">
        {content.description}
      </p>

      {/* Action button */}
      {action && (
        <button onClick={action.onClick} className="btn-primary">
          {action.label}
        </button>
      )}
    </div>
  );
}

function getEmptyStateContent(
  type: EmptyStateProps['type'], 
  customTitle?: string, 
  customDescription?: string
) {
  const defaults = {
    'no-results': {
      icon: '🔍',
      title: 'No results found',
      description: 'Try adjusting your search or filters to find what you\'re looking for.'
    },
    'no-competitions': {
      icon: '🏆',
      title: 'No competitions available',
      description: 'There are currently no active competitions for this sport.'
    },
    'no-matches': {
      icon: '⚽',
      title: 'No live matches',
      description: 'Check back later for upcoming matches and live events.'
    },
    'error': {
      icon: '😕',
      title: 'Something went wrong',
      description: 'We couldn\'t load the content. Please try again.'
    }
  };

  const defaultContent = defaults[type];
  return {
    icon: defaultContent.icon,
    title: customTitle || defaultContent.title,
    description: customDescription || defaultContent.description
  };
}

// Simple loading spinner
export function LoadingSpinner({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const sizeClasses = {
    sm: 'w-5 h-5',
    md: 'w-8 h-8',
    lg: 'w-12 h-12'
  };

  return (
    <div className="flex items-center justify-center">
      <div 
        className={`${sizeClasses[size]} border-2 border-primary-200 dark:border-primary-900 border-t-primary-500 rounded-full animate-spin`}
      />
    </div>
  );
}

// Full page loading state
export function PageLoading() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] animate-fade-in">
      <LoadingSpinner size="lg" />
      <p className="mt-4 text-gray-500 dark:text-gray-400">Loading...</p>
    </div>
  );
}
