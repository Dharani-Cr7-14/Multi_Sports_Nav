/**
 * TrendingSports Component
 * 
 * Displays trending sports with live activity.
 */

import { Link } from 'react-router-dom';
import { useSports } from '../context/SportContext';

export function TrendingSports() {
  const { trendingSports, trackInteraction, addToRecentlyVisited } = useSports();

  if (trendingSports.length === 0) {
    return null;
  }

  return (
    <section className="mb-10">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
          <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center text-xl shadow-lg shadow-orange-500/25">
            🔥
          </span>
          <span>Trending Now</span>
        </h2>
        <span className="text-sm text-gray-500 dark:text-gray-400">
          Based on live activity
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {trendingSports.map((sport, index) => (
          <Link
            key={sport.id}
            to={`/sports/nav/${sport.slug}`}
            onClick={() => {
              trackInteraction(sport.id, undefined, 'click');
              addToRecentlyVisited({
                type: 'sport',
                id: sport.id,
                name: sport.name,
                slug: sport.slug,
                icon: sport.icon
              });
            }}
            className={`
              relative overflow-hidden rounded-3xl p-6
              bg-gradient-to-br ${sport.gradient}
              text-white
              shadow-xl shadow-gray-900/10
              transform hover:-translate-y-2 hover:scale-[1.02]
              transition-all duration-500 ease-out
              group
            `}
          >
            {/* Animated background overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-white/10" />
            
            {/* Animated shine effect */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            </div>

            {/* Rank badge */}
            <div className="absolute top-4 right-4">
              <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-lg font-bold border border-white/30 shadow-lg">
                #{index + 1}
              </div>
            </div>

            {/* Live pulse */}
            <div className="relative flex items-center gap-2 mb-4">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-white"></span>
              </span>
              <span className="text-sm font-bold tracking-wide opacity-90">
                {sport.liveMatches} LIVE MATCHES
              </span>
            </div>

            {/* Content */}
            <div className="relative">
              <span className="text-5xl group-hover:scale-110 group-hover:-rotate-6 transition-transform duration-500 inline-block mb-3">
                {sport.icon}
              </span>
              <h3 className="text-2xl font-bold mb-1">{sport.name}</h3>
              <p className="text-sm opacity-80 flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
                {sport.totalCompetitions} competitions
              </p>
            </div>

            {/* Decorative elements */}
            <div className="absolute -bottom-8 -right-8 w-32 h-32 rounded-full bg-white/10 blur-2xl group-hover:scale-150 transition-transform duration-700" />
            <div className="absolute -top-4 -left-4 w-20 h-20 rounded-full bg-white/5 blur-xl" />
            
            {/* Arrow indicator */}
            <div className="absolute bottom-4 right-4 w-8 h-8 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center opacity-0 translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
