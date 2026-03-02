/**
 * Multi-Sport Navigation Portal - Type Definitions
 * 
 * These interfaces define the structure of our data models
 * used throughout the application.
 */

// Sport type definition
export interface Sport {
  id: string;
  name: string;
  slug: string;
  icon: string;
  color: string;
  gradient: string;
  liveMatches: number;
  totalCompetitions: number;
  description: string;
}

// Competition type definition
export interface Competition {
  id: string;
  name: string;
  slug: string;
  sportId: string;
  country: string;
  countryCode: string;
  logo: string;
  liveMatches: number;
  totalMatches: number;
  popularity: number; // 0-100 scale
  recentEngagement: number; // Recent interaction count
  tier: 'premium' | 'standard' | 'regional';
}

// Match type definition
export interface Match {
  id: string;
  competitionId: string;
  homeTeam: string;
  awayTeam: string;
  homeScore: number;
  awayScore: number;
  status: 'live' | 'upcoming' | 'finished';
  startTime: string;
  minute?: number;
}

// User interaction tracking for AI ranking
export interface UserInteraction {
  sportId: string;
  competitionId?: string;
  timestamp: number;
  action: 'view' | 'click' | 'hover';
  duration?: number; // Time spent in milliseconds
}

// AI Ranking data structure
export interface RankingData {
  sportRankings: SportRanking[];
  competitionRankings: CompetitionRanking[];
  lastUpdated: number;
}

// Sport ranking for AI feature
export interface SportRanking {
  sportId: string;
  score: number;
  clickCount: number;
  totalTimeSpent: number;
  liveMatchBonus: number;
  preferenceBonus: number;
}

// Competition ranking for AI feature
export interface CompetitionRanking {
  competitionId: string;
  score: number;
  liveActivityScore: number;
  popularityScore: number;
  engagementScore: number;
}

// Recently visited item
export interface RecentlyVisited {
  type: 'sport' | 'competition';
  id: string;
  name: string;
  slug: string;
  icon?: string;
  timestamp: number;
}

// Filter state for competitions
export interface FilterState {
  searchQuery: string;
  selectedCountry: string | null;
  showLiveOnly: boolean;
  sortBy: 'popularity' | 'name' | 'live' | 'ai-ranked';
}

// Theme type
export type Theme = 'light' | 'dark' | 'system';

// Breadcrumb item
export interface BreadcrumbItem {
  label: string;
  path: string;
  isActive: boolean;
}

// API Response wrapper
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  error?: string;
}

// Loading state
export interface LoadingState {
  isLoading: boolean;
  error: string | null;
}
