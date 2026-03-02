/**
 * CompetitionCard Component
 * 
 * Displays a competition card with logo, name, country,
 * live match count and tier indicator.
 */

import { Link } from 'react-router-dom';
import type { Competition } from '../types';
import { useSports } from '../context/SportContext';
import { getSportById } from '../data/mockData';

interface CompetitionCardProps {
  competition: Competition;
  sportSlug: string;
}

export function CompetitionCard({ competition, sportSlug }: CompetitionCardProps) {
  const { trackInteraction, addToRecentlyVisited } = useSports();
  const sport = getSportById(sportSlug);
  const hasLiveMatches = competition.liveMatches > 0;

  const handleClick = () => {
    if (sport) {
      trackInteraction(sport.id, competition.id, 'click');
    }
    addToRecentlyVisited({
      type: 'competition',
      id: competition.id,
      name: competition.name,
      slug: competition.slug,
      icon: competition.logo
    });
  };

  return (
    <Link
      to={`/sports/nav/${sportSlug}/${competition.slug}`}
      onClick={handleClick}
      className={`
        group relative block overflow-hidden rounded-3xl
        bg-white dark:bg-dark-100/80
        backdrop-blur-sm
        border border-gray-100/80 dark:border-gray-800/50
        shadow-lg shadow-gray-200/50 dark:shadow-none
        hover:shadow-2xl hover:shadow-primary-500/10
        transition-all duration-500 ease-out
        transform hover:-translate-y-2 hover:scale-[1.01]
        focus-ring
        ${hasLiveMatches ? 'ring-2 ring-accent-green/30 ring-offset-2 ring-offset-white dark:ring-offset-dark-300' : ''}
      `}
    >
      {/* Gradient overlay on hover */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-[0.03] transition-opacity duration-500 bg-gradient-to-br from-primary-500 to-accent-purple" />

      {/* Live glow effect */}
      {hasLiveMatches && (
        <div className="absolute inset-0 bg-gradient-to-br from-accent-green/5 to-transparent" />
      )}

      <div className="relative p-6">
        {/* Top badges row */}
        <div className="flex items-center justify-between mb-4">
          {/* Tier indicator */}
          {competition.tier === 'premium' ? (
            <span className="text-xs font-bold px-3 py-1.5 rounded-xl bg-gradient-to-r from-yellow-400 to-amber-500 text-white shadow-lg shadow-amber-500/25">
              ⭐ Premium
            </span>
          ) : (
            <span className="text-xs font-medium px-3 py-1.5 rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400">
              Standard
            </span>
          )}

          {/* Popularity indicator */}
          <div className="flex items-center gap-2">
            <PopularityIndicator popularity={competition.popularity} />
            <span className="text-xs text-gray-400">{competition.popularity}%</span>
          </div>
        </div>

        <div className="flex items-start gap-5">
          {/* Logo */}
          <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-gradient-to-br from-gray-50 to-gray-100 dark:from-dark-200 dark:to-dark-300 flex items-center justify-center text-4xl group-hover:scale-110 group-hover:-rotate-3 transition-all duration-500 shadow-inner">
            {competition.logo}
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            {/* Competition name */}
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1.5 truncate group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-300">
              {competition.name}
            </h3>

            {/* Country */}
            <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mb-4">
              <span className="text-lg">{getCountryFlag(competition.countryCode)}</span>
              <span className="font-medium">{competition.country}</span>
            </div>

            {/* Stats row */}
            <div className="flex items-center gap-3 flex-wrap">
              {hasLiveMatches ? (
                <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-accent-green/10 border border-accent-green/20 text-accent-green text-xs font-bold">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-green opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-green"></span>
                  </span>
                  {competition.liveMatches} Live Now
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gray-100 dark:bg-gray-800 text-xs text-gray-500 dark:text-gray-400">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {competition.totalMatches} matches
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Hover arrow */}
      <div className="absolute right-5 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-x-4 group-hover:translate-x-0">
        <div className="w-10 h-10 rounded-xl bg-primary-500/10 dark:bg-primary-500/20 flex items-center justify-center">
          <svg className="w-5 h-5 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>

      {/* Bottom gradient line */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-500 to-accent-purple transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
    </Link>
  );
}

// Popularity indicator component
function PopularityIndicator({ popularity }: { popularity: number }) {
  const bars = 5;
  const filledBars = Math.ceil((popularity / 100) * bars);
  
  return (
    <div className="flex items-center gap-0.5" title={`Popularity: ${popularity}%`}>
      {Array.from({ length: bars }).map((_, i) => (
        <div
          key={i}
          className={`
            w-1 rounded-full transition-all duration-300
            ${i < filledBars 
              ? 'bg-primary-500 h-3' 
              : 'bg-gray-200 dark:bg-gray-700 h-2'}
          `}
          style={{ 
            height: i < filledBars ? `${8 + (i * 2)}px` : '6px',
            opacity: i < filledBars ? 1 : 0.5
          }}
        />
      ))}
    </div>
  );
}

// Helper function to get country flag emoji
function getCountryFlag(countryCode: string): string {
  const flags: Record<string, string> = {
    'GB': '🇬🇧',
    'ES': '🇪🇸',
    'DE': '🇩🇪',
    'IT': '🇮🇹',
    'FR': '🇫🇷',
    'NL': '🇳🇱',
    'US': '🇺🇸',
    'AU': '🇦🇺',
    'IN': '🇮🇳',
    'CA': '🇨🇦',
    'RU': '🇷🇺',
    'SE': '🇸🇪',
    'EU': '🇪🇺',
    'UN': '🌍'
  };
  return flags[countryCode] || '🏳️';
}

// Skeleton loader for CompetitionCard
export function CompetitionCardSkeleton() {
  return (
    <div className="rounded-2xl p-5 bg-white dark:bg-dark-100 border border-gray-100 dark:border-gray-800">
      <div className="flex items-start gap-4">
        <div className="skeleton w-14 h-14 rounded-xl" />
        <div className="flex-1">
          <div className="skeleton h-5 w-3/4 rounded mb-2" />
          <div className="skeleton h-4 w-1/2 rounded mb-3" />
          <div className="skeleton h-5 w-20 rounded-full" />
        </div>
      </div>
    </div>
  );
}
