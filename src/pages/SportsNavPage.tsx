/**
 * SportsNav Page (Home)
 * 
 * Main sports navigation page displaying all sports
 * with AI-driven ranking and trending sections.
 */

import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  SportTile, 
  SportTileSkeleton,
  RecentlyVisited, 
  TrendingSports,
  Breadcrumb
} from '../components';
import { useSports } from '../context/SportContext';

type ViewMode = 'all' | 'ai-ranked';

export function SportsNavPage() {
  const { sports, rankedSports, getRankingData } = useSports();
  const rankingData = getRankingData();
  const [viewMode, setViewMode] = useState<ViewMode>('ai-ranked');
  const [isLoading, setIsLoading] = useState(true);

  // Simulate loading state
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const displayedSports = viewMode === 'ai-ranked' ? rankedSports : sports;

  return (
    <div className="page-enter">
      <Breadcrumb />
      
      {/* Hero Section - Sports Arena Style */}
      <section className="relative mb-12 rounded-[2rem] overflow-hidden">
        {/* Stadium lights effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a1a2e] via-[#16213e] to-[#0f3460]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(120,119,198,0.3),transparent)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_120%,rgba(16,185,129,0.15),transparent)]" />
        
        {/* Animated stadium wave lines */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-accent-green/10 to-transparent" />
          <svg className="absolute bottom-0 left-0 right-0 w-full h-20 opacity-20" viewBox="0 0 1440 100" preserveAspectRatio="none">
            <path fill="rgba(16,185,129,0.3)" d="M0,50 C360,100 720,0 1080,50 C1260,75 1380,25 1440,50 L1440,100 L0,100 Z">
              <animate attributeName="d" dur="5s" repeatCount="indefinite" values="M0,50 C360,100 720,0 1080,50 C1260,75 1380,25 1440,50 L1440,100 L0,100 Z;M0,50 C360,0 720,100 1080,50 C1260,25 1380,75 1440,50 L1440,100 L0,100 Z;M0,50 C360,100 720,0 1080,50 C1260,75 1380,25 1440,50 L1440,100 L0,100 Z" />
            </path>
          </svg>
        </div>

        {/* Glowing sports balls - positioned to avoid text overlap */}
        <div className="absolute top-6 right-[5%] text-5xl floating-icon opacity-40 drop-shadow-[0_0_20px_rgba(255,255,255,0.2)]">⚽</div>
        <div className="absolute bottom-16 right-[15%] text-4xl floating-icon opacity-35 drop-shadow-[0_0_15px_rgba(255,165,0,0.3)]" style={{animationDelay: '1s'}}>🏀</div>
        <div className="absolute top-1/4 right-[3%] text-3xl floating-icon opacity-30 drop-shadow-[0_0_12px_rgba(200,255,0,0.2)]" style={{animationDelay: '2s'}}>🎾</div>
        
        {/* Subtle particles */}
        <div className="particles opacity-50">
          <div className="particle" style={{background: 'radial-gradient(circle, rgba(255,255,255,0.4) 0%, transparent 70%)'}}></div>
          <div className="particle" style={{background: 'radial-gradient(circle, rgba(16,185,129,0.4) 0%, transparent 70%)'}}></div>
          <div className="particle" style={{background: 'radial-gradient(circle, rgba(139,92,246,0.4) 0%, transparent 70%)'}}></div>
        </div>
        
        {/* Content */}
        <div className="relative z-10 p-8 md:p-12 lg:p-16">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="max-w-2xl">
              {/* Live badge with heartbeat */}
              <div className="flex items-center gap-3 mb-6">
                <div className="relative">
                  <span className="text-5xl drop-shadow-[0_0_30px_rgba(255,215,0,0.6)] heartbeat">⚡</span>
                </div>
                <span className="px-5 py-2 rounded-full bg-accent-green/20 text-accent-green text-sm font-bold backdrop-blur-md border border-accent-green/40 flex items-center gap-2 shadow-[0_0_30px_rgba(16,185,129,0.3)]">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-green opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-accent-green"></span>
                  </span>
                  LIVE SPORTS
                </span>
                <span className="px-4 py-2 rounded-full bg-white/10 text-white/90 text-sm font-medium backdrop-blur-md border border-white/20">
                  🔥 Trending Now
                </span>
              </div>
              
              {/* Main headline with glow */}
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-black text-white mb-5 tracking-tight leading-[1.15]">
                <span className="drop-shadow-[0_0_20px_rgba(255,255,255,0.2)]">Your Ultimate</span><br />
                <span className="bg-gradient-to-r from-accent-green via-emerald-400 to-teal-400 bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(16,185,129,0.4)]">Sports Arena</span>
              </h1>
              
              {/* Subheadline */}
              <p className="text-xl text-white/80 mb-8 leading-relaxed max-w-xl">
                Experience the thrill of <span className="text-accent-green font-semibold">live matches</span>, 
                explore <span className="text-yellow-400 font-semibold">competitions</span>, and never miss 
                a moment with <span className="text-purple-400 font-semibold">AI-powered</span> personalization.
              </p>
              
              {/* Action words */}
              <div className="flex flex-wrap gap-3 mb-6">
                <span className="px-4 py-2.5 rounded-full bg-gradient-to-r from-primary-500/20 to-primary-600/10 border border-primary-400/30 text-white text-sm font-medium shadow-lg shadow-primary-500/10">
                  ⚡ Real-time Scores
                </span>
                <span className="px-4 py-2.5 rounded-full bg-gradient-to-r from-yellow-500/20 to-amber-500/10 border border-yellow-400/30 text-white text-sm font-medium shadow-lg shadow-yellow-500/10">
                  🏆 All Competitions
                </span>
                <span className="px-4 py-2.5 rounded-full bg-gradient-to-r from-purple-500/20 to-violet-500/10 border border-purple-400/30 text-white text-sm font-medium shadow-lg shadow-purple-500/10">
                  🤖 Smart Rankings
                </span>
              </div>
            </div>

            {/* Stats Dashboard */}
            <div className="flex flex-col gap-4">
              {/* Main stats cards */}
              <div className="flex gap-4">
                <div className="relative overflow-hidden bg-gradient-to-br from-white/15 to-white/5 backdrop-blur-xl rounded-3xl p-6 border border-white/20 min-w-[150px] group hover:scale-105 transition-transform duration-300">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative">
                    <div className="text-5xl font-black text-white mb-1 drop-shadow-lg">{sports.length}</div>
                    <div className="text-sm text-white/60 font-medium uppercase tracking-wider">Sports</div>
                  </div>
                  <div className="absolute -top-2 -right-2 text-3xl opacity-20">🎯</div>
                </div>
                
                <div className="relative overflow-hidden bg-gradient-to-br from-accent-green/30 to-accent-green/10 backdrop-blur-xl rounded-3xl p-6 border border-accent-green/40 min-w-[150px] group hover:scale-105 transition-transform duration-300 shadow-[0_0_40px_rgba(16,185,129,0.2)]">
                  <div className="absolute inset-0 bg-gradient-to-br from-accent-green/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative">
                    <div className="text-5xl font-black text-accent-green mb-1 flex items-center gap-2 drop-shadow-lg">
                      {sports.reduce((sum, s) => sum + s.liveMatches, 0)}
                      <span className="relative flex h-4 w-4">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-green opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-4 w-4 bg-accent-green shadow-[0_0_10px_rgba(16,185,129,0.8)]"></span>
                      </span>
                    </div>
                    <div className="text-sm text-accent-green/80 font-bold uppercase tracking-wider">Live Now</div>
                  </div>
                  <div className="absolute -top-2 -right-2 text-3xl opacity-30">📺</div>
                </div>
              </div>
              
              {/* Trophy showcase */}
              <div className="bg-gradient-to-r from-yellow-500/20 via-amber-500/15 to-orange-500/20 backdrop-blur-xl rounded-2xl px-5 py-3 border border-yellow-500/30 flex items-center justify-center gap-3">
                <span className="text-2xl">🥇</span>
                <span className="text-2xl">🥈</span>
                <span className="text-2xl">🥉</span>
                <span className="text-sm text-yellow-400/90 font-semibold ml-2">Top Competitions</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Bottom gradient fade */}
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-gray-50 dark:from-dark-300 to-transparent" />
      </section>

      {/* Recently Visited */}
      <RecentlyVisited />

      {/* Trending Sports */}
      <TrendingSports />

      {/* Sports Grid Section */}
      <section>
        {/* Section header with view toggle */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              All Sports
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              {viewMode === 'ai-ranked' 
                ? '🤖 Ranked by AI based on your preferences'
                : 'Browse all available sports'}
            </p>
          </div>

          {/* View mode toggle */}
          <div className="flex items-center gap-2 p-1 bg-gray-100 dark:bg-dark-200 rounded-xl">
            <button
              onClick={() => setViewMode('ai-ranked')}
              className={`
                px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300
                ${viewMode === 'ai-ranked'
                  ? 'bg-white dark:bg-dark-100 text-primary-600 dark:text-primary-400 shadow-sm'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'}
              `}
            >
              🤖 AI Ranked
            </button>
            <button
              onClick={() => setViewMode('all')}
              className={`
                px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300
                ${viewMode === 'all'
                  ? 'bg-white dark:bg-dark-100 text-primary-600 dark:text-primary-400 shadow-sm'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'}
              `}
            >
              📋 All Sports
            </button>
          </div>
        </div>

        {/* Sports Grid */}
        {isLoading ? (
          <div className="sport-grid">
            {Array.from({ length: 7 }).map((_, i) => (
              <SportTileSkeleton key={i} />
            ))}
          </div>
        ) : (
          <div className="sport-grid">
            {displayedSports.map((sport, index) => (
              <div key={sport.id} className="stagger-item" style={{animationDelay: `${index * 0.1}s`}}>
                <SportTile 
                  sport={sport} 
                  isRanked={viewMode === 'ai-ranked'}
                  rank={viewMode === 'ai-ranked' ? index + 1 : undefined}
                />
              </div>
            ))}
          </div>
        )}
      </section>

      {/* AI Ranking Info */}
      {viewMode === 'ai-ranked' && (
        <div className="mt-10 p-6 rounded-2xl bg-gradient-to-r from-primary-50 to-accent-purple/10 dark:from-primary-900/20 dark:to-accent-purple/10 border border-primary-100 dark:border-primary-800/30">
          <div className="flex items-start gap-4 mb-6">
            <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-white dark:bg-dark-100 flex items-center justify-center text-2xl shadow-md">
              🤖
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                AI-Powered Ranking
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Sports are ranked based on your interaction history, time spent, live match activity, 
                and recent engagement. The more you explore, the more personalized your experience becomes!
              </p>
            </div>
          </div>

          {/* Sports Interaction List */}
          <div className="bg-white/60 dark:bg-dark-100/60 rounded-xl p-4 backdrop-blur-sm">
            <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-4 flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-primary-100 dark:bg-primary-900/50 flex items-center justify-center text-xs">📊</span>
              Your Interaction Rankings
            </h4>
            <div className="space-y-3">
              {rankedSports.map((sport, index) => {
                const sportRanking = rankingData.sportRankings.find(r => r.sportId === sport.id);
                const score = sportRanking?.score || 0;
                const normalizedScore = Math.min(Math.round(score), 100);
                
                return (
                  <Link
                    key={sport.id}
                    to={`/sports/nav/${sport.id}`}
                    className="flex items-center gap-3 p-3 rounded-xl bg-white dark:bg-dark-200 hover:bg-primary-50 dark:hover:bg-dark-300 transition-all duration-200 group cursor-pointer border border-gray-100 dark:border-dark-300"
                  >
                    {/* Rank Badge */}
                    <div className={`
                      flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm
                      ${index === 0 ? 'bg-gradient-to-br from-yellow-400 to-amber-500 text-white shadow-lg' : ''}
                      ${index === 1 ? 'bg-gradient-to-br from-gray-300 to-gray-400 text-white' : ''}
                      ${index === 2 ? 'bg-gradient-to-br from-amber-600 to-amber-700 text-white' : ''}
                      ${index > 2 ? 'bg-gray-100 dark:bg-dark-300 text-gray-600 dark:text-gray-400' : ''}
                    `}>
                      {index + 1}
                    </div>

                    {/* Sport Icon */}
                    <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-gradient-to-br from-primary-100 to-primary-50 dark:from-primary-900/50 dark:to-primary-800/30 flex items-center justify-center text-xl">
                      {sport.icon}
                    </div>

                    {/* Sport Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-gray-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                          {sport.name}
                        </span>
                        {sport.liveMatches > 0 && (
                          <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-accent-green/10 text-accent-green animate-pulse">
                            {sport.liveMatches} Live
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                        {sport.totalCompetitions} competitions
                      </p>
                    </div>

                    {/* Score Bar */}
                    <div className="flex-shrink-0 w-28">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs text-gray-400">Score</span>
                        <span className="text-xs font-semibold text-primary-600 dark:text-primary-400">{normalizedScore}%</span>
                      </div>
                      <div className="h-2 rounded-full bg-gray-100 dark:bg-dark-300 overflow-hidden">
                        <div 
                          className="h-full rounded-full bg-gradient-to-r from-primary-400 to-primary-600 transition-all duration-500"
                          style={{ width: `${normalizedScore}%` }}
                        />
                      </div>
                    </div>

                    {/* Arrow */}
                    <div className="flex-shrink-0 text-gray-400 group-hover:text-primary-500 group-hover:translate-x-1 transition-all">
                      →
                    </div>
                  </Link>
                );
              })}
            </div>
            
            {/* Legend */}
            <div className="mt-4 pt-4 border-t border-gray-200 dark:border-dark-300 flex flex-wrap items-center gap-4 text-xs text-gray-500 dark:text-gray-400">
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded bg-gradient-to-br from-yellow-400 to-amber-500"></span>
                Most Engaged
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded bg-gradient-to-r from-primary-400 to-primary-600"></span>
                Interaction Score
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-accent-green animate-pulse"></span>
                Live Matches
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
