/**
 * SportDetailPage
 * 
 * Displays competitions for a specific sport with filtering,
 * searching, and AI-based ranking.
 */

import { useState, useEffect, useMemo, useCallback } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import {
  CompetitionCard,
  CompetitionCardSkeleton,
  Breadcrumb,
  SearchBar,
  FilterDropdown,
  SortDropdown,
  EmptyState
} from '../components';
import { useSports } from '../context/SportContext';
import { getSportById, getCountriesBySport } from '../data/mockData';
import type { Competition } from '../types';

type SortOption = 'ai-ranked' | 'live' | 'popularity' | 'name';

export function SportDetailPage() {
  const { sportId } = useParams<{ sportId: string }>();
  const { getCompetitions, getRankedCompetitions, trackInteraction, trackTimeSpent } = useSports();
  
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCountry, setSelectedCountry] = useState<string | null>(null);
  const [showLiveOnly, setShowLiveOnly] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('ai-ranked');

  // Track time spent on page
  useEffect(() => {
    const startTime = Date.now();
    return () => {
      const duration = Date.now() - startTime;
      if (sportId) {
        trackTimeSpent(sportId, duration);
      }
    };
  }, [sportId, trackTimeSpent]);

  // Track page view
  useEffect(() => {
    if (sportId) {
      trackInteraction(sportId, undefined, 'view');
    }
  }, [sportId, trackInteraction]);

  // Simulate loading
  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => setIsLoading(false), 600);
    return () => clearTimeout(timer);
  }, [sportId]);

  const sport = sportId ? getSportById(sportId) : null;
  const allCompetitions = sportId ? getCompetitions(sportId) : [];
  const rankedCompetitions = sportId ? getRankedCompetitions(sportId) : [];
  const countries = sportId ? getCountriesBySport(sportId) : [];

  // Filter and sort competitions
  const filteredCompetitions = useMemo(() => {
    let competitions = sortBy === 'ai-ranked' ? rankedCompetitions : allCompetitions;

    // Apply search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      competitions = competitions.filter(comp => 
        comp.name.toLowerCase().includes(query) ||
        comp.country.toLowerCase().includes(query)
      );
    }

    // Apply country filter
    if (selectedCountry) {
      competitions = competitions.filter(comp => comp.country === selectedCountry);
    }

    // Apply live filter
    if (showLiveOnly) {
      competitions = competitions.filter(comp => comp.liveMatches > 0);
    }

    // Apply sorting
    switch (sortBy) {
      case 'live':
        competitions = [...competitions].sort((a, b) => b.liveMatches - a.liveMatches);
        break;
      case 'popularity':
        competitions = [...competitions].sort((a, b) => b.popularity - a.popularity);
        break;
      case 'name':
        competitions = [...competitions].sort((a, b) => a.name.localeCompare(b.name));
        break;
      // ai-ranked is already sorted
    }

    return competitions;
  }, [allCompetitions, rankedCompetitions, searchQuery, selectedCountry, showLiveOnly, sortBy]);

  // Group competitions by country for display when there are many
  const groupedCompetitions = useMemo(() => {
    if (filteredCompetitions.length <= 8) return null;
    
    const groups: Record<string, Competition[]> = {};
    filteredCompetitions.forEach(comp => {
      if (!groups[comp.country]) {
        groups[comp.country] = [];
      }
      groups[comp.country].push(comp);
    });
    return groups;
  }, [filteredCompetitions]);

  // Clear filters
  const clearFilters = useCallback(() => {
    setSearchQuery('');
    setSelectedCountry(null);
    setShowLiveOnly(false);
    setSortBy('ai-ranked');
  }, []);

  // Handle invalid sport ID
  if (!sportId || (!isLoading && !sport)) {
    return <Navigate to="/sports/nav" replace />;
  }

  const hasActiveFilters = searchQuery || selectedCountry || showLiveOnly;
  const liveCount = allCompetitions.filter(c => c.liveMatches > 0).length;

  return (
    <div className="page-enter">
      <Breadcrumb />

      {/* Sport Header */}
      {sport && (
        <header className="mb-10">
          {/* Hero banner */}
          <div className={`relative overflow-hidden rounded-3xl p-8 bg-gradient-to-br ${sport.gradient} mb-6`}>
            {/* Background decorations */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-white/20 via-transparent to-transparent" />
            <div className="absolute -top-20 -right-20 w-60 h-60 rounded-full bg-white/10 blur-3xl" />
            <div className="absolute -bottom-10 -left-10 w-40 h-40 rounded-full bg-black/10 blur-2xl" />
            
            {/* Floating sport icons */}
            <div className="absolute top-6 right-8 text-5xl opacity-20 animate-bounce" style={{animationDuration: '3s'}}>
              {sport.icon}
            </div>
            
            <div className="relative flex flex-col md:flex-row items-start md:items-center gap-6">
              {/* Sport icon */}
              <div className="w-20 h-20 rounded-3xl bg-white/20 backdrop-blur-md flex items-center justify-center text-5xl shadow-2xl border border-white/30">
                {sport.icon}
              </div>
              
              {/* Sport info */}
              <div className="flex-1">
                <h1 className="text-4xl font-extrabold text-white mb-2 tracking-tight">
                  {sport.name}
                </h1>
                <p className="text-white/80 text-lg max-w-lg">
                  {sport.description}
                </p>
              </div>

              {/* Quick stats */}
              <div className="flex gap-4">
                <div className="bg-white/15 backdrop-blur-md rounded-2xl p-4 border border-white/20 text-center min-w-[100px]">
                  <div className="text-3xl font-bold text-white">{allCompetitions.length}</div>
                  <div className="text-sm text-white/70">Competitions</div>
                </div>
                {liveCount > 0 && (
                  <div className="bg-accent-green/90 backdrop-blur-md rounded-2xl p-4 border border-accent-green text-center min-w-[100px] shadow-lg shadow-accent-green/30">
                    <div className="text-3xl font-bold text-white flex items-center justify-center gap-2">
                      {liveCount}
                      <span className="relative flex h-3 w-3">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-white"></span>
                      </span>
                    </div>
                    <div className="text-sm text-white/90 font-medium">Live Now</div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>
      )}

      {/* Filters Section */}
      <section className="mb-6 space-y-4">
        {/* Search and filters row */}
        <div className="flex flex-col lg:flex-row gap-4">
          <SearchBar 
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder={`Search ${sport?.name || ''} competitions...`}
            className="flex-1"
          />
          
          <div className="flex flex-wrap gap-3">
            <FilterDropdown
              label="Countries"
              value={selectedCountry}
              options={countries}
              onChange={setSelectedCountry}
            />
            
            <SortDropdown
              value={sortBy}
              onChange={(v) => setSortBy(v as SortOption)}
            />
          </div>
        </div>

        {/* Quick filters */}
        <div className="flex items-center gap-3 flex-wrap">
          <button
            onClick={() => setShowLiveOnly(!showLiveOnly)}
            className={`
              inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300
              ${showLiveOnly 
                ? 'bg-accent-green/20 text-accent-green border-2 border-accent-green/50' 
                : 'bg-gray-100 dark:bg-dark-200 text-gray-700 dark:text-gray-300 border-2 border-transparent hover:border-gray-200 dark:hover:border-gray-700'}
            `}
          >
            <span className="relative flex h-2 w-2">
              <span className={`${showLiveOnly ? 'animate-ping' : ''} absolute inline-flex h-full w-full rounded-full bg-accent-green opacity-75`}></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-green"></span>
            </span>
            Live Only
          </button>

          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="text-sm text-gray-500 dark:text-gray-400 hover:text-primary-500 transition-colors"
            >
              Clear all filters
            </button>
          )}

          <span className="text-sm text-gray-500 dark:text-gray-400 ml-auto">
            Showing {filteredCompetitions.length} of {allCompetitions.length} competitions
          </span>
        </div>
      </section>

      {/* Competitions Grid */}
      {isLoading ? (
        <div className="competition-grid">
          {Array.from({ length: 6 }).map((_, i) => (
            <CompetitionCardSkeleton key={i} />
          ))}
        </div>
      ) : filteredCompetitions.length === 0 ? (
        <EmptyState
          type={hasActiveFilters ? 'no-results' : 'no-competitions'}
          action={hasActiveFilters ? { label: 'Clear Filters', onClick: clearFilters } : undefined}
        />
      ) : groupedCompetitions ? (
        // Grouped view for many competitions
        <div className="space-y-8">
          {Object.entries(groupedCompetitions).map(([country, comps]) => (
            <div key={country}>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                {country}
                <span className="text-sm font-normal text-gray-500 dark:text-gray-400">
                  ({comps.length} competitions)
                </span>
              </h3>
              <div className="competition-grid">
                {comps.map((competition) => (
                  <CompetitionCard
                    key={competition.id}
                    competition={competition}
                    sportSlug={sportId!}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        // Regular grid for fewer competitions (centered clean layout)
        <div className={`
          ${filteredCompetitions.length <= 3 
            ? 'flex flex-wrap justify-center gap-5' 
            : 'competition-grid'}
        `}>
          {filteredCompetitions.map((competition) => (
            <CompetitionCard
              key={competition.id}
              competition={competition}
              sportSlug={sportId!}
            />
          ))}
        </div>
      )}

      {/* AI Ranking indicator */}
      {sortBy === 'ai-ranked' && filteredCompetitions.length > 0 && (
        <div className="mt-8 p-4 rounded-xl bg-gray-50 dark:bg-dark-200 text-center">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            🤖 Competitions ranked by AI based on live activity, popularity, and your engagement
          </p>
        </div>
      )}
    </div>
  );
}
