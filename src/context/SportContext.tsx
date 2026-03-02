/**
 * Sport Context
 * 
 * Manages sports data, user interactions, and AI-based ranking.
 * Stores ranking data in localStorage for persistence.
 * 
 * AI RANKING ALGORITHM EXPLANATION:
 * ---------------------------------
 * The ranking system uses a weighted scoring algorithm that considers multiple factors:
 * 
 * 1. USER CLICKS (Weight: 30%)
 *    - Each click on a sport/competition increases its score
 *    - Recent clicks are weighted more heavily (decay factor applied)
 * 
 * 2. TIME SPENT (Weight: 25%)
 *    - Time spent viewing a sport/competition page
 *    - Longer engagement = higher score
 *    - Measured in milliseconds, normalized to a 0-100 scale
 * 
 * 3. LIVE MATCHES BONUS (Weight: 25%)
 *    - Sports with live matches get a significant boost
 *    - Formula: liveMatches * 5 (capped at 50 points)
 *    - This ensures active events are prominently displayed
 * 
 * 4. USER PREFERENCES (Weight: 20%)
 *    - Based on historical interaction patterns
 *    - Sports visited in the last 7 days get bonus points
 *    - Recency weighted: more recent = higher bonus
 * 
 * SCORE CALCULATION:
 * finalScore = (clickScore * 0.30) + (timeScore * 0.25) + (liveBonus * 0.25) + (prefBonus * 0.20)
 * 
 * A/B TESTING STRATEGY:
 * ---------------------
 * To implement A/B testing for the ranking algorithm:
 * 
 * 1. VARIANT A (Control): Current weighted algorithm
 * 2. VARIANT B: Pure popularity-based ranking (live matches + engagement only)
 * 3. VARIANT C: Personalized ranking (user behavior weighted 60%)
 * 
 * Implementation approach:
 * - Assign users to variants using a hash of their session ID
 * - Store variant assignment in localStorage
 * - Track metrics: Click-through rate, time on page, conversion to match view
 * - Use statistical significance testing (p < 0.05) before declaring winner
 * 
 * Metrics to track:
 * - Sports tile click rate
 * - Competition page visits
 * - Time spent per session
 * - Return user rate
 */

import { createContext, useContext, useEffect, useState, useCallback, type ReactNode } from 'react';
import type { 
  Sport, 
  Competition, 
  UserInteraction, 
  RankingData, 
  SportRanking,
  CompetitionRanking,
  RecentlyVisited 
} from '../types';
import { sportsData, competitionsData, getCompetitionsBySportId } from '../data/mockData';

// Ranking weights
const WEIGHTS = {
  CLICKS: 0.30,
  TIME_SPENT: 0.25,
  LIVE_MATCHES: 0.25,
  USER_PREFERENCE: 0.20
};

// Storage keys
const STORAGE_KEYS = {
  INTERACTIONS: 'multi-sport-interactions',
  RANKINGS: 'multi-sport-rankings',
  RECENTLY_VISITED: 'multi-sport-recent'
};

interface SportContextType {
  // Data
  sports: Sport[];
  rankedSports: Sport[];
  trendingSports: Sport[];
  recentlyVisited: RecentlyVisited[];
  
  // Competition methods
  getCompetitions: (sportId: string) => Competition[];
  getRankedCompetitions: (sportId: string) => Competition[];
  
  // Interaction tracking
  trackInteraction: (sportId: string, competitionId?: string, action?: 'view' | 'click' | 'hover') => void;
  trackTimeSpent: (sportId: string, duration: number, competitionId?: string) => void;
  
  // Recently visited
  addToRecentlyVisited: (item: Omit<RecentlyVisited, 'timestamp'>) => void;
  clearRecentlyVisited: () => void;
  
  // Rankings
  getRankingData: () => RankingData;
  refreshRankings: () => void;
}

const SportContext = createContext<SportContextType | undefined>(undefined);

export function SportProvider({ children }: { children: ReactNode }) {
  const [interactions, setInteractions] = useState<UserInteraction[]>([]);
  const [rankings, setRankings] = useState<RankingData>({
    sportRankings: [],
    competitionRankings: [],
    lastUpdated: Date.now()
  });
  const [recentlyVisited, setRecentlyVisited] = useState<RecentlyVisited[]>([]);

  // Load data from localStorage on mount
  useEffect(() => {
    const savedInteractions = localStorage.getItem(STORAGE_KEYS.INTERACTIONS);
    const savedRankings = localStorage.getItem(STORAGE_KEYS.RANKINGS);
    const savedRecent = localStorage.getItem(STORAGE_KEYS.RECENTLY_VISITED);

    if (savedInteractions) {
      setInteractions(JSON.parse(savedInteractions));
    }
    if (savedRankings) {
      setRankings(JSON.parse(savedRankings));
    }
    if (savedRecent) {
      setRecentlyVisited(JSON.parse(savedRecent));
    }
  }, []);

  // Save interactions to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.INTERACTIONS, JSON.stringify(interactions));
  }, [interactions]);

  // Save rankings to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.RANKINGS, JSON.stringify(rankings));
  }, [rankings]);

  // Save recently visited to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.RECENTLY_VISITED, JSON.stringify(recentlyVisited));
  }, [recentlyVisited]);

  /**
   * Calculate AI ranking score for a sport
   */
  const calculateSportScore = useCallback((sport: Sport): SportRanking => {
    const sportInteractions = interactions.filter(i => i.sportId === sport.id);
    const now = Date.now();
    const oneWeek = 7 * 24 * 60 * 60 * 1000;

    // Calculate click score with time decay
    const clickScore = sportInteractions
      .filter(i => i.action === 'click')
      .reduce((score, interaction) => {
        const age = now - interaction.timestamp;
        const decayFactor = Math.max(0, 1 - (age / oneWeek));
        return score + (10 * decayFactor);
      }, 0);

    // Calculate time spent score
    const totalTimeSpent = sportInteractions
      .filter(i => i.duration)
      .reduce((total, i) => total + (i.duration || 0), 0);
    const timeScore = Math.min(100, totalTimeSpent / 1000); // Normalize to 0-100

    // Live matches bonus
    const liveMatchBonus = Math.min(50, sport.liveMatches * 5);

    // User preference bonus (recent visits)
    const recentInteractions = sportInteractions.filter(i => (now - i.timestamp) < oneWeek);
    const preferenceBonus = Math.min(50, recentInteractions.length * 5);

    // Calculate final score
    const score = 
      (clickScore * WEIGHTS.CLICKS) +
      (timeScore * WEIGHTS.TIME_SPENT) +
      (liveMatchBonus * WEIGHTS.LIVE_MATCHES) +
      (preferenceBonus * WEIGHTS.USER_PREFERENCE);

    return {
      sportId: sport.id,
      score,
      clickCount: sportInteractions.filter(i => i.action === 'click').length,
      totalTimeSpent,
      liveMatchBonus,
      preferenceBonus
    };
  }, [interactions]);

  /**
   * Calculate AI ranking score for a competition
   */
  const calculateCompetitionScore = useCallback((competition: Competition): CompetitionRanking => {
    const compInteractions = interactions.filter(i => i.competitionId === competition.id);
    const now = Date.now();
    const oneWeek = 7 * 24 * 60 * 60 * 1000;

    // Live activity score (0-40)
    const liveActivityScore = Math.min(40, competition.liveMatches * 10);

    // Popularity score (0-30)
    const popularityScore = competition.popularity * 0.3;

    // Engagement score based on user interactions (0-30)
    const recentEngagement = compInteractions.filter(i => (now - i.timestamp) < oneWeek).length;
    const engagementScore = Math.min(30, recentEngagement * 3);

    const score = liveActivityScore + popularityScore + engagementScore;

    return {
      competitionId: competition.id,
      score,
      liveActivityScore,
      popularityScore,
      engagementScore
    };
  }, [interactions]);

  /**
   * Refresh all rankings
   */
  const refreshRankings = useCallback(() => {
    const sportRankings = sportsData.map(calculateSportScore);
    const competitionRankings = competitionsData.map(calculateCompetitionScore);

    setRankings({
      sportRankings,
      competitionRankings,
      lastUpdated: Date.now()
    });
  }, [calculateSportScore, calculateCompetitionScore]);

  // Refresh rankings when interactions change
  useEffect(() => {
    refreshRankings();
  }, [interactions, refreshRankings]);

  /**
   * Get sports sorted by AI ranking
   */
  const rankedSports = [...sportsData].sort((a, b) => {
    const rankA = rankings.sportRankings.find(r => r.sportId === a.id)?.score || 0;
    const rankB = rankings.sportRankings.find(r => r.sportId === b.id)?.score || 0;
    return rankB - rankA;
  });

  /**
   * Get trending sports (top 3 with highest live activity + engagement)
   */
  const trendingSports = [...sportsData]
    .filter(s => s.liveMatches > 0)
    .sort((a, b) => {
      const scoreA = a.liveMatches * 10 + (rankings.sportRankings.find(r => r.sportId === a.id)?.score || 0);
      const scoreB = b.liveMatches * 10 + (rankings.sportRankings.find(r => r.sportId === b.id)?.score || 0);
      return scoreB - scoreA;
    })
    .slice(0, 3);

  /**
   * Get competitions for a sport
   */
  const getCompetitions = useCallback((sportId: string): Competition[] => {
    return getCompetitionsBySportId(sportId);
  }, []);

  /**
   * Get competitions sorted by AI ranking
   */
  const getRankedCompetitions = useCallback((sportId: string): Competition[] => {
    const competitions = getCompetitionsBySportId(sportId);
    return [...competitions].sort((a, b) => {
      const rankA = rankings.competitionRankings.find(r => r.competitionId === a.id)?.score || 0;
      const rankB = rankings.competitionRankings.find(r => r.competitionId === b.id)?.score || 0;
      return rankB - rankA;
    });
  }, [rankings.competitionRankings]);

  /**
   * Track user interaction
   */
  const trackInteraction = useCallback((
    sportId: string, 
    competitionId?: string, 
    action: 'view' | 'click' | 'hover' = 'click'
  ) => {
    const newInteraction: UserInteraction = {
      sportId,
      competitionId,
      timestamp: Date.now(),
      action
    };
    setInteractions(prev => [...prev, newInteraction]);
  }, []);

  /**
   * Track time spent on a page
   */
  const trackTimeSpent = useCallback((
    sportId: string, 
    duration: number,
    competitionId?: string
  ) => {
    const newInteraction: UserInteraction = {
      sportId,
      competitionId,
      timestamp: Date.now(),
      action: 'view',
      duration
    };
    setInteractions(prev => [...prev, newInteraction]);
  }, []);

  /**
   * Add item to recently visited
   */
  const addToRecentlyVisited = useCallback((item: Omit<RecentlyVisited, 'timestamp'>) => {
    setRecentlyVisited(prev => {
      // Remove duplicate if exists
      const filtered = prev.filter(i => !(i.type === item.type && i.id === item.id));
      // Add new item at the beginning
      const updated = [{ ...item, timestamp: Date.now() }, ...filtered];
      // Keep only last 10 items
      return updated.slice(0, 10);
    });
  }, []);

  /**
   * Clear recently visited
   */
  const clearRecentlyVisited = useCallback(() => {
    setRecentlyVisited([]);
  }, []);

  /**
   * Get current ranking data
   */
  const getRankingData = useCallback((): RankingData => rankings, [rankings]);

  return (
    <SportContext.Provider value={{
      sports: sportsData,
      rankedSports,
      trendingSports,
      recentlyVisited,
      getCompetitions,
      getRankedCompetitions,
      trackInteraction,
      trackTimeSpent,
      addToRecentlyVisited,
      clearRecentlyVisited,
      getRankingData,
      refreshRankings
    }}>
      {children}
    </SportContext.Provider>
  );
}

export function useSports() {
  const context = useContext(SportContext);
  if (context === undefined) {
    throw new Error('useSports must be used within a SportProvider');
  }
  return context;
}
