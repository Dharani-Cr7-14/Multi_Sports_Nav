/**
 * RecentlyVisited Component
 * 
 * Displays horizontally scrollable list of recently visited items.
 */

import { Link } from 'react-router-dom';
import { useSports } from '../context/SportContext';
import type { RecentlyVisited as RecentlyVisitedType } from '../types';

export function RecentlyVisited() {
  const { recentlyVisited, clearRecentlyVisited } = useSports();

  if (recentlyVisited.length === 0) {
    return null;
  }

  return (
    <section className="mb-10">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-3">
          <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center text-lg shadow-lg shadow-blue-500/25">
            🕐
          </span>
          <span>Recently Visited</span>
        </h2>
        <button
          onClick={clearRecentlyVisited}
          className="text-sm text-gray-500 dark:text-gray-400 hover:text-red-500 dark:hover:text-red-400 transition-colors flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-500/10"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
          Clear all
        </button>
      </div>

      <div className="recently-visited">
        {recentlyVisited.map((item, index) => (
          <RecentlyVisitedItem key={`${item.type}-${item.id}`} item={item} index={index} />
        ))}
      </div>
    </section>
  );
}

interface RecentlyVisitedItemProps {
  item: RecentlyVisitedType;
  index: number;
}

function RecentlyVisitedItem({ item, index }: RecentlyVisitedItemProps) {
  const getPath = () => {
    if (item.type === 'sport') {
      return `/sports/nav/${item.slug}`;
    }
    // For competitions, we need to find the sport
    // This is simplified - in production, we'd store the sport slug too
    return `/sports/nav`;
  };

  return (
    <Link
      to={getPath()}
      className="flex-shrink-0 flex items-center gap-3 px-5 py-3 rounded-2xl bg-white dark:bg-dark-100/80 border border-gray-100/80 dark:border-gray-800/50 hover:border-primary-300 dark:hover:border-primary-700 hover:shadow-lg hover:shadow-primary-500/5 transition-all duration-300 group"
      style={{ animationDelay: `${index * 50}ms` }}
    >
      <span className="text-2xl group-hover:scale-110 group-hover:-rotate-6 transition-transform duration-300">
        {item.icon}
      </span>
      <div>
        <span className="text-sm font-semibold text-gray-800 dark:text-gray-200 whitespace-nowrap block">
          {item.name}
        </span>
        <span className="text-xs text-gray-400 dark:text-gray-500 capitalize">
          {item.type}
        </span>
      </div>
      <svg className="w-4 h-4 text-gray-300 dark:text-gray-600 group-hover:text-primary-500 group-hover:translate-x-1 transition-all ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
      </svg>
    </Link>
  );
}
