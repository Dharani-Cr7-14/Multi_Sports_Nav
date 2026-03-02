/**
 * CompetitionPage
 * 
 * Displays competition details with live matches placeholder.
 */

import { useEffect, useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { Breadcrumb } from '../components';
import { useSports } from '../context/SportContext';
import { getSportById, getCompetitionById, getMatchesByCompetitionId } from '../data/mockData';
import type { Match } from '../types';

export function CompetitionPage() {
  const { sportId, competitionId } = useParams<{ sportId: string; competitionId: string }>();
  const { trackInteraction, trackTimeSpent } = useSports();
  const [isLoading, setIsLoading] = useState(true);

  const sport = sportId ? getSportById(sportId) : null;
  const competition = competitionId ? getCompetitionById(competitionId) : null;
  const matches = competitionId ? getMatchesByCompetitionId(competitionId) : [];

  // Track time spent on page
  useEffect(() => {
    const startTime = Date.now();
    return () => {
      const duration = Date.now() - startTime;
      if (sportId && competitionId) {
        trackTimeSpent(sportId, duration, competitionId);
      }
    };
  }, [sportId, competitionId, trackTimeSpent]);

  // Track page view
  useEffect(() => {
    if (sportId && competitionId) {
      trackInteraction(sportId, competitionId, 'view');
    }
  }, [sportId, competitionId, trackInteraction]);

  // Simulate loading
  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => setIsLoading(false), 500);
    return () => clearTimeout(timer);
  }, [competitionId]);

  // Handle invalid IDs
  if (!sportId || !competitionId || (!isLoading && (!sport || !competition))) {
    return <Navigate to="/sports/nav" replace />;
  }

  const liveMatches = matches.filter(m => m.status === 'live');
  const upcomingMatches = matches.filter(m => m.status === 'upcoming');
  const finishedMatches = matches.filter(m => m.status === 'finished');

  return (
    <div className="page-enter">
      <Breadcrumb />

      {/* Competition Header */}
      {competition && sport && (
        <header className="mb-8">
          <Link 
            to={`/sports/nav/${sportId}`}
            className="inline-flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 hover:text-primary-500 transition-colors mb-4"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to {sport.name}
          </Link>

          <div className="relative overflow-hidden rounded-3xl p-8 bg-gradient-to-br from-gray-900 to-gray-800">
            {/* Background decoration */}
            <div className="absolute inset-0 opacity-10">
              <div className={`absolute inset-0 bg-gradient-to-br ${sport.gradient}`} />
            </div>
            <div className="absolute -top-20 -right-20 w-60 h-60 rounded-full bg-white/5 blur-3xl" />

            <div className="relative flex flex-col md:flex-row items-start md:items-center gap-6">
              {/* Competition logo */}
              <div className="w-20 h-20 rounded-2xl bg-white flex items-center justify-center text-5xl shadow-xl">
                {competition.logo}
              </div>

              {/* Competition info */}
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  {competition.liveMatches > 0 && (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent-green/20 text-accent-green text-sm font-semibold">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-green opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-green"></span>
                      </span>
                      {competition.liveMatches} Live Now
                    </span>
                  )}
                  {competition.tier === 'premium' && (
                    <span className="px-3 py-1 rounded-full bg-gradient-to-r from-yellow-400 to-amber-500 text-white text-sm font-medium">
                      Premium
                    </span>
                  )}
                </div>

                <h1 className="text-3xl font-bold text-white mb-2">
                  {competition.name}
                </h1>

                <div className="flex items-center gap-4 text-gray-400">
                  <span className="flex items-center gap-2">
                    <span className="text-xl">{sport.icon}</span>
                    {sport.name}
                  </span>
                  <span>•</span>
                  <span>{competition.country}</span>
                  <span>•</span>
                  <span>{competition.totalMatches} Total Matches</span>
                </div>
              </div>

              {/* Stats */}
              <div className="flex gap-4">
                <StatCard label="Popularity" value={`${competition.popularity}%`} />
                <StatCard label="Engagement" value={formatNumber(competition.recentEngagement)} />
              </div>
            </div>
          </div>
        </header>
      )}

      {/* Live Matches Section */}
      <section className="mb-8">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-green opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-accent-green"></span>
          </span>
          Live Matches
        </h2>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Array.from({ length: 2 }).map((_, i) => (
              <MatchCardSkeleton key={i} />
            ))}
          </div>
        ) : liveMatches.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {liveMatches.map(match => (
              <MatchCard key={match.id} match={match} />
            ))}
          </div>
        ) : (
          <div className="p-8 rounded-2xl bg-gray-50 dark:bg-dark-200 text-center">
            <p className="text-gray-500 dark:text-gray-400">
              No live matches at the moment. Check back later!
            </p>
          </div>
        )}
      </section>

      {/* Upcoming Matches Section */}
      <section className="mb-8">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
          📅 Upcoming Matches
        </h2>

        {upcomingMatches.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {upcomingMatches.map(match => (
              <MatchCard key={match.id} match={match} />
            ))}
          </div>
        ) : (
          <div className="p-6 rounded-2xl border-2 border-dashed border-gray-200 dark:border-gray-700 text-center">
            <p className="text-gray-500 dark:text-gray-400">
              No upcoming matches scheduled
            </p>
          </div>
        )}
      </section>

      {/* Recent Results Section */}
      {finishedMatches.length > 0 && (
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
            ✅ Recent Results
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {finishedMatches.map(match => (
              <MatchCard key={match.id} match={match} />
            ))}
          </div>
        </section>
      )}

      {/* Placeholder for more content */}
      <section className="p-8 rounded-2xl bg-gradient-to-r from-gray-50 to-gray-100 dark:from-dark-200 dark:to-dark-100 border border-gray-200 dark:border-gray-700">
        <div className="text-center">
          <span className="text-4xl mb-4 block">🏟️</span>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            Full Match Details Coming Soon
          </h3>
          <p className="text-gray-500 dark:text-gray-400 max-w-md mx-auto">
            This is a placeholder for the full match listing feature. 
            In production, this would show detailed match information, statistics, and live updates.
          </p>
        </div>
      </section>
    </div>
  );
}

// Stat card component
function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="px-4 py-3 rounded-xl bg-white/10 backdrop-blur-sm text-center min-w-[80px]">
      <div className="text-xl font-bold text-white">{value}</div>
      <div className="text-xs text-gray-400">{label}</div>
    </div>
  );
}

// Match card component
function MatchCard({ match }: { match: Match }) {
  const isLive = match.status === 'live';

  return (
    <div className={`
      relative overflow-hidden rounded-2xl bg-white dark:bg-dark-100 border border-gray-100 dark:border-gray-800
      shadow-sm hover:shadow-lg transition-shadow duration-300
      ${isLive ? 'ring-2 ring-accent-green/30' : ''}
    `}>
      {/* Header with time/status */}
      <div className={`
        px-5 py-3 flex items-center justify-between
        ${isLive 
          ? 'bg-gradient-to-r from-accent-green/10 to-transparent' 
          : 'bg-gray-50 dark:bg-dark-200/50'}
      `}>
        {isLive ? (
          <div className="flex items-center gap-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-green opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-accent-green"></span>
            </span>
            <span className="text-sm font-bold text-accent-green">LIVE</span>
          </div>
        ) : (
          <span className="text-sm text-gray-500 dark:text-gray-400">
            {formatMatchTime(match.startTime)}
          </span>
        )}
        
        {isLive && (
          <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-accent-green/15 border border-accent-green/20">
            <svg className="w-3.5 h-3.5 text-accent-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="text-xs font-bold text-accent-green">{match.minute}'</span>
          </div>
        )}
      </div>

      {/* Match content */}
      <div className="p-5">
        {/* Home Team */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-dark-200 flex items-center justify-center text-sm">
              🏠
            </div>
            <span className="font-semibold text-gray-900 dark:text-white truncate">
              {match.homeTeam}
            </span>
          </div>
          <div className={`
            w-12 h-12 rounded-xl flex items-center justify-center text-2xl font-bold
            ${isLive 
              ? 'bg-accent-green/10 text-accent-green' 
              : 'bg-gray-100 dark:bg-dark-200 text-gray-600 dark:text-gray-300'}
          `}>
            {match.homeScore}
          </div>
        </div>

        {/* VS divider */}
        <div className="flex items-center gap-3 mb-4">
          <div className="flex-1 h-px bg-gray-200 dark:bg-gray-700"></div>
          <span className="text-xs font-medium text-gray-400 dark:text-gray-500">VS</span>
          <div className="flex-1 h-px bg-gray-200 dark:bg-gray-700"></div>
        </div>

        {/* Away Team */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-dark-200 flex items-center justify-center text-sm">
              ✈️
            </div>
            <span className="font-semibold text-gray-900 dark:text-white truncate">
              {match.awayTeam}
            </span>
          </div>
          <div className={`
            w-12 h-12 rounded-xl flex items-center justify-center text-2xl font-bold
            ${isLive 
              ? 'bg-accent-green/10 text-accent-green' 
              : 'bg-gray-100 dark:bg-dark-200 text-gray-600 dark:text-gray-300'}
          `}>
            {match.awayScore}
          </div>
        </div>
      </div>
    </div>
  );
}

// Match card skeleton
function MatchCardSkeleton() {
  return (
    <div className="p-5 rounded-2xl bg-white dark:bg-dark-100 border border-gray-100 dark:border-gray-800">
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="skeleton h-5 w-32 rounded" />
          <div className="skeleton h-6 w-8 rounded" />
        </div>
        <div className="flex items-center justify-between">
          <div className="skeleton h-5 w-28 rounded" />
          <div className="skeleton h-6 w-8 rounded" />
        </div>
      </div>
      <div className="mt-4 pt-3 border-t border-gray-100 dark:border-gray-800">
        <div className="skeleton h-4 w-20 rounded" />
      </div>
    </div>
  );
}

// Helper functions
function formatNumber(num: number): string {
  if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
  if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
  return num.toString();
}

function formatMatchTime(isoString: string): string {
  const date = new Date(isoString);
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}
