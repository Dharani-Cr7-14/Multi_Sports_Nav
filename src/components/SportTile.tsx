/**
 * SportTile Component
 * 
 * Displays a sport card with icon, name, live match count,
 * and visual indicators for active matches.
 */

import { Link } from 'react-router-dom';
import type { Sport } from '../types';
import { useSports } from '../context/SportContext';

interface SportTileProps {
  sport: Sport;
  isRanked?: boolean;
  rank?: number;
}

export function SportTile({ sport, isRanked = false, rank }: SportTileProps) {
  const { trackInteraction, addToRecentlyVisited } = useSports();
  const hasLiveMatches = sport.liveMatches > 0;

  const handleClick = () => {
    trackInteraction(sport.id, undefined, 'click');
    addToRecentlyVisited({
      type: 'sport',
      id: sport.id,
      name: sport.name,
      slug: sport.slug,
      icon: sport.icon
    });
  };

  return (
    <Link
      to={`/sports/nav/${sport.slug}`}
      onClick={handleClick}
      className={`
        group relative block overflow-hidden rounded-3xl
        bg-white dark:bg-dark-100/80
        backdrop-blur-sm
        border border-gray-100/80 dark:border-gray-800/50
        shadow-lg shadow-gray-200/50 dark:shadow-none
        hover:shadow-2xl hover:shadow-primary-500/10 dark:hover:shadow-primary-500/5
        transition-all duration-500 ease-out
        transform hover:-translate-y-3 hover:scale-[1.02]
        focus-ring
        ${hasLiveMatches ? 'ring-2 ring-red-500/40 ring-offset-2 ring-offset-white dark:ring-offset-dark-300' : ''}
      `}
    >
      {/* Gradient overlay on hover */}
      <div 
        className={`
          absolute inset-0 opacity-0 group-hover:opacity-100 
          transition-all duration-500
          bg-gradient-to-br ${sport.gradient}
        `}
        style={{opacity: 0}}
      />
      <div 
        className={`
          absolute inset-0 opacity-0 group-hover:opacity-[0.08]
          transition-all duration-500
          bg-gradient-to-br ${sport.gradient}
        `}
      />

      {/* Card content with padding */}
      <div className="relative p-6">
        {/* Top row with rank badge and live indicator */}
        <div className="flex items-center justify-between mb-4">
          {/* Rank badge for AI-ranked view */}
          {isRanked && rank && rank <= 3 ? (
            <div className={`
              w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold text-white shadow-lg
              ${rank === 1 ? 'bg-gradient-to-br from-yellow-400 to-amber-500 shadow-amber-500/30' : ''}
              ${rank === 2 ? 'bg-gradient-to-br from-gray-300 to-gray-400 shadow-gray-400/30' : ''}
              ${rank === 3 ? 'bg-gradient-to-br from-amber-600 to-amber-700 shadow-amber-700/30' : ''}
            `}>
              #{rank}
            </div>
          ) : (
            <div className="w-8" />
          )}

          {/* Live indicator */}
          {hasLiveMatches && (
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-red-500 text-white shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
              </span>
              <span className="text-[10px] font-bold tracking-wide uppercase">Live</span>
            </div>
          )}
        </div>

        {/* Sport icon with animated background */}
        <div className="relative mb-5">
          <div className={`
            absolute -inset-2 rounded-2xl opacity-0 group-hover:opacity-100
            bg-gradient-to-br ${sport.gradient}
            blur-xl transition-all duration-500
          `} style={{opacity: 'var(--hover-opacity, 0)'}} />
          <div 
            className={`
              relative text-6xl
              transform transition-all duration-500 
              group-hover:scale-110 group-hover:-rotate-6
            `}
          >
            {sport.icon}
          </div>
        </div>

        {/* Sport name */}
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-300">
          {sport.name}
        </h3>

        {/* Description */}
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-5 line-clamp-2 leading-relaxed">
          {sport.description}
        </p>

        {/* Stats row */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
            <span>{sport.totalCompetitions} competitions</span>
          </div>
          
          {hasLiveMatches ? (
            <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-red-500 text-white">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-white"></span>
              </span>
              {sport.liveMatches} Live
            </span>
          ) : (
            <span className="px-3 py-1 rounded-full text-xs font-medium bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400">
              No Live
            </span>
          )}
        </div>
      </div>

      {/* Bottom gradient line */}
      <div 
        className={`
          absolute bottom-0 left-0 right-0 h-1.5 
          bg-gradient-to-r ${sport.gradient}
          transform scale-x-0 group-hover:scale-x-100
          transition-transform duration-500 origin-left
        `}
      />

      {/* Arrow indicator */}
      <div className="absolute right-4 top-1/2 -translate-y-1/2 opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500">
        <div className="w-10 h-10 rounded-xl bg-primary-500/10 dark:bg-primary-500/20 flex items-center justify-center">
          <svg className="w-5 h-5 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>
    </Link>
  );
}

// Skeleton loader for SportTile
export function SportTileSkeleton() {
  return (
    <div className="rounded-3xl p-6 bg-white dark:bg-dark-100/80 border border-gray-100/80 dark:border-gray-800/50 shadow-lg shadow-gray-200/50 dark:shadow-none">
      <div className="flex justify-between mb-4">
        <div className="skeleton w-8 h-8 rounded-xl" />
        <div className="skeleton w-16 h-6 rounded-full" />
      </div>
      <div className="skeleton w-16 h-16 rounded-xl mb-5" />
      <div className="skeleton h-6 w-2/3 rounded-lg mb-2" />
      <div className="skeleton h-4 w-full rounded mb-1" />
      <div className="skeleton h-4 w-4/5 rounded mb-5" />
      <div className="flex justify-between">
        <div className="skeleton h-4 w-28 rounded" />
        <div className="skeleton h-6 w-16 rounded-full" />
      </div>
    </div>
  );
}
