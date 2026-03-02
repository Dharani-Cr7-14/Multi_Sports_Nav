/**
 * Mock Data for Multi-Sport Navigation Portal
 * 
 * This file contains sample data for sports and competitions.
 * In production, this would be fetched from an API.
 */

import type { Sport, Competition, Match } from '../types';

// Sports data with icons and colors
export const sportsData: Sport[] = [
  {
    id: 'soccer',
    name: 'Soccer',
    slug: 'soccer',
    icon: '⚽',
    color: '#10b981',
    gradient: 'from-green-500 to-emerald-600',
    liveMatches: 12,
    totalCompetitions: 45,
    description: 'The world\'s most popular sport'
  },
  {
    id: 'tennis',
    name: 'Tennis',
    slug: 'tennis',
    icon: '🎾',
    color: '#f59e0b',
    gradient: 'from-yellow-500 to-amber-600',
    liveMatches: 5,
    totalCompetitions: 28,
    description: 'Professional tennis tournaments worldwide'
  },
  {
    id: 'basketball',
    name: 'Basketball',
    slug: 'basketball',
    icon: '🏀',
    color: '#ef4444',
    gradient: 'from-orange-500 to-red-600',
    liveMatches: 8,
    totalCompetitions: 32,
    description: 'NBA, EuroLeague, and more'
  },
  {
    id: 'cricket',
    name: 'Cricket',
    slug: 'cricket',
    icon: '🏏',
    color: '#3b82f6',
    gradient: 'from-blue-500 to-indigo-600',
    liveMatches: 3,
    totalCompetitions: 18,
    description: 'International and domestic cricket'
  },
  {
    id: 'american-football',
    name: 'American Football',
    slug: 'american-football',
    icon: '🏈',
    color: '#8b5cf6',
    gradient: 'from-purple-500 to-violet-600',
    liveMatches: 0,
    totalCompetitions: 12,
    description: 'NFL, College Football, and more'
  },
  {
    id: 'ice-hockey',
    name: 'Ice Hockey',
    slug: 'ice-hockey',
    icon: '🏒',
    color: '#0ea5e9',
    gradient: 'from-cyan-500 to-blue-600',
    liveMatches: 4,
    totalCompetitions: 22,
    description: 'NHL and international hockey'
  },
  {
    id: 'rugby',
    name: 'Rugby',
    slug: 'rugby',
    icon: '🏉',
    color: '#ec4899',
    gradient: 'from-pink-500 to-rose-600',
    liveMatches: 0,
    totalCompetitions: 15,
    description: 'Rugby Union and Rugby League'
  }
];

// Competitions data organized by sport
export const competitionsData: Competition[] = [
  // Soccer Competitions
  {
    id: 'premier-league',
    name: 'Premier League',
    slug: 'premier-league',
    sportId: 'soccer',
    country: 'England',
    countryCode: 'GB',
    logo: '🏴󠁧󠁢󠁥󠁮󠁧󠁿',
    liveMatches: 3,
    totalMatches: 380,
    popularity: 98,
    recentEngagement: 15420,
    tier: 'premium'
  },
  {
    id: 'la-liga',
    name: 'La Liga',
    slug: 'la-liga',
    sportId: 'soccer',
    country: 'Spain',
    countryCode: 'ES',
    logo: '🇪🇸',
    liveMatches: 2,
    totalMatches: 380,
    popularity: 95,
    recentEngagement: 12350,
    tier: 'premium'
  },
  {
    id: 'bundesliga',
    name: 'Bundesliga',
    slug: 'bundesliga',
    sportId: 'soccer',
    country: 'Germany',
    countryCode: 'DE',
    logo: '🇩🇪',
    liveMatches: 2,
    totalMatches: 306,
    popularity: 92,
    recentEngagement: 10280,
    tier: 'premium'
  },
  {
    id: 'serie-a',
    name: 'Serie A',
    slug: 'serie-a',
    sportId: 'soccer',
    country: 'Italy',
    countryCode: 'IT',
    logo: '🇮🇹',
    liveMatches: 1,
    totalMatches: 380,
    popularity: 90,
    recentEngagement: 9870,
    tier: 'premium'
  },
  {
    id: 'ligue-1',
    name: 'Ligue 1',
    slug: 'ligue-1',
    sportId: 'soccer',
    country: 'France',
    countryCode: 'FR',
    logo: '🇫🇷',
    liveMatches: 2,
    totalMatches: 380,
    popularity: 88,
    recentEngagement: 8540,
    tier: 'premium'
  },
  {
    id: 'champions-league',
    name: 'UEFA Champions League',
    slug: 'champions-league',
    sportId: 'soccer',
    country: 'Europe',
    countryCode: 'EU',
    logo: '🏆',
    liveMatches: 2,
    totalMatches: 125,
    popularity: 99,
    recentEngagement: 25600,
    tier: 'premium'
  },
  {
    id: 'eredivisie',
    name: 'Eredivisie',
    slug: 'eredivisie',
    sportId: 'soccer',
    country: 'Netherlands',
    countryCode: 'NL',
    logo: '🇳🇱',
    liveMatches: 0,
    totalMatches: 306,
    popularity: 75,
    recentEngagement: 4320,
    tier: 'standard'
  },
  {
    id: 'mls',
    name: 'MLS',
    slug: 'mls',
    sportId: 'soccer',
    country: 'USA',
    countryCode: 'US',
    logo: '🇺🇸',
    liveMatches: 0,
    totalMatches: 306,
    popularity: 72,
    recentEngagement: 5680,
    tier: 'standard'
  },

  // Tennis Competitions
  {
    id: 'australian-open',
    name: 'Australian Open',
    slug: 'australian-open',
    sportId: 'tennis',
    country: 'Australia',
    countryCode: 'AU',
    logo: '🇦🇺',
    liveMatches: 2,
    totalMatches: 256,
    popularity: 96,
    recentEngagement: 18500,
    tier: 'premium'
  },
  {
    id: 'french-open',
    name: 'French Open',
    slug: 'french-open',
    sportId: 'tennis',
    country: 'France',
    countryCode: 'FR',
    logo: '🇫🇷',
    liveMatches: 0,
    totalMatches: 256,
    popularity: 94,
    recentEngagement: 16200,
    tier: 'premium'
  },
  {
    id: 'wimbledon',
    name: 'Wimbledon',
    slug: 'wimbledon',
    sportId: 'tennis',
    country: 'England',
    countryCode: 'GB',
    logo: '🏴󠁧󠁢󠁥󠁮󠁧󠁿',
    liveMatches: 0,
    totalMatches: 256,
    popularity: 98,
    recentEngagement: 22400,
    tier: 'premium'
  },
  {
    id: 'us-open',
    name: 'US Open',
    slug: 'us-open',
    sportId: 'tennis',
    country: 'USA',
    countryCode: 'US',
    logo: '🇺🇸',
    liveMatches: 3,
    totalMatches: 256,
    popularity: 95,
    recentEngagement: 19800,
    tier: 'premium'
  },
  {
    id: 'atp-finals',
    name: 'ATP Finals',
    slug: 'atp-finals',
    sportId: 'tennis',
    country: 'Italy',
    countryCode: 'IT',
    logo: '🇮🇹',
    liveMatches: 0,
    totalMatches: 15,
    popularity: 88,
    recentEngagement: 8900,
    tier: 'premium'
  },

  // Basketball Competitions
  {
    id: 'nba',
    name: 'NBA',
    slug: 'nba',
    sportId: 'basketball',
    country: 'USA',
    countryCode: 'US',
    logo: '🇺🇸',
    liveMatches: 4,
    totalMatches: 1230,
    popularity: 98,
    recentEngagement: 28500,
    tier: 'premium'
  },
  {
    id: 'euroleague',
    name: 'EuroLeague',
    slug: 'euroleague',
    sportId: 'basketball',
    country: 'Europe',
    countryCode: 'EU',
    logo: '🇪🇺',
    liveMatches: 2,
    totalMatches: 180,
    popularity: 85,
    recentEngagement: 7800,
    tier: 'premium'
  },
  {
    id: 'ncaa-basketball',
    name: 'NCAA Basketball',
    slug: 'ncaa-basketball',
    sportId: 'basketball',
    country: 'USA',
    countryCode: 'US',
    logo: '🎓',
    liveMatches: 2,
    totalMatches: 5000,
    popularity: 82,
    recentEngagement: 12500,
    tier: 'standard'
  },
  {
    id: 'acb',
    name: 'Liga ACB',
    slug: 'acb',
    sportId: 'basketball',
    country: 'Spain',
    countryCode: 'ES',
    logo: '🇪🇸',
    liveMatches: 0,
    totalMatches: 306,
    popularity: 75,
    recentEngagement: 4200,
    tier: 'standard'
  },

  // Cricket Competitions
  {
    id: 'ipl',
    name: 'Indian Premier League',
    slug: 'ipl',
    sportId: 'cricket',
    country: 'India',
    countryCode: 'IN',
    logo: '🇮🇳',
    liveMatches: 1,
    totalMatches: 74,
    popularity: 97,
    recentEngagement: 32000,
    tier: 'premium'
  },
  {
    id: 'bbl',
    name: 'Big Bash League',
    slug: 'bbl',
    sportId: 'cricket',
    country: 'Australia',
    countryCode: 'AU',
    logo: '🇦🇺',
    liveMatches: 1,
    totalMatches: 61,
    popularity: 85,
    recentEngagement: 8500,
    tier: 'premium'
  },
  {
    id: 'the-hundred',
    name: 'The Hundred',
    slug: 'the-hundred',
    sportId: 'cricket',
    country: 'England',
    countryCode: 'GB',
    logo: '🏴󠁧󠁢󠁥󠁮󠁧󠁿',
    liveMatches: 1,
    totalMatches: 34,
    popularity: 78,
    recentEngagement: 5600,
    tier: 'standard'
  },
  {
    id: 'icc-world-cup',
    name: 'ICC World Cup',
    slug: 'icc-world-cup',
    sportId: 'cricket',
    country: 'International',
    countryCode: 'UN',
    logo: '🏆',
    liveMatches: 0,
    totalMatches: 48,
    popularity: 99,
    recentEngagement: 45000,
    tier: 'premium'
  },

  // American Football Competitions
  {
    id: 'nfl',
    name: 'NFL',
    slug: 'nfl',
    sportId: 'american-football',
    country: 'USA',
    countryCode: 'US',
    logo: '🇺🇸',
    liveMatches: 0,
    totalMatches: 272,
    popularity: 98,
    recentEngagement: 35000,
    tier: 'premium'
  },
  {
    id: 'ncaa-football',
    name: 'NCAA Football',
    slug: 'ncaa-football',
    sportId: 'american-football',
    country: 'USA',
    countryCode: 'US',
    logo: '🎓',
    liveMatches: 0,
    totalMatches: 900,
    popularity: 88,
    recentEngagement: 18500,
    tier: 'standard'
  },
  {
    id: 'cfl',
    name: 'CFL',
    slug: 'cfl',
    sportId: 'american-football',
    country: 'Canada',
    countryCode: 'CA',
    logo: '🇨🇦',
    liveMatches: 0,
    totalMatches: 81,
    popularity: 55,
    recentEngagement: 2100,
    tier: 'regional'
  },

  // Ice Hockey Competitions
  {
    id: 'nhl',
    name: 'NHL',
    slug: 'nhl',
    sportId: 'ice-hockey',
    country: 'USA/Canada',
    countryCode: 'US',
    logo: '🇺🇸',
    liveMatches: 3,
    totalMatches: 1312,
    popularity: 95,
    recentEngagement: 22000,
    tier: 'premium'
  },
  {
    id: 'khl',
    name: 'KHL',
    slug: 'khl',
    sportId: 'ice-hockey',
    country: 'Russia',
    countryCode: 'RU',
    logo: '🇷🇺',
    liveMatches: 1,
    totalMatches: 672,
    popularity: 75,
    recentEngagement: 5800,
    tier: 'standard'
  },
  {
    id: 'shl',
    name: 'SHL',
    slug: 'shl',
    sportId: 'ice-hockey',
    country: 'Sweden',
    countryCode: 'SE',
    logo: '🇸🇪',
    liveMatches: 0,
    totalMatches: 416,
    popularity: 68,
    recentEngagement: 3200,
    tier: 'standard'
  },

  // Rugby Competitions
  {
    id: 'six-nations',
    name: 'Six Nations',
    slug: 'six-nations',
    sportId: 'rugby',
    country: 'Europe',
    countryCode: 'EU',
    logo: '🏆',
    liveMatches: 0,
    totalMatches: 15,
    popularity: 88,
    recentEngagement: 12500,
    tier: 'premium'
  },
  {
    id: 'rugby-championship',
    name: 'The Rugby Championship',
    slug: 'rugby-championship',
    sportId: 'rugby',
    country: 'Southern Hemisphere',
    countryCode: 'UN',
    logo: '🌍',
    liveMatches: 0,
    totalMatches: 12,
    popularity: 85,
    recentEngagement: 9800,
    tier: 'premium'
  },
  {
    id: 'premiership-rugby',
    name: 'Premiership Rugby',
    slug: 'premiership-rugby',
    sportId: 'rugby',
    country: 'England',
    countryCode: 'GB',
    logo: '🏴󠁧󠁢󠁥󠁮󠁧󠁿',
    liveMatches: 0,
    totalMatches: 198,
    popularity: 78,
    recentEngagement: 5400,
    tier: 'standard'
  },
  {
    id: 'super-rugby',
    name: 'Super Rugby',
    slug: 'super-rugby',
    sportId: 'rugby',
    country: 'Pacific',
    countryCode: 'UN',
    logo: '🌏',
    liveMatches: 0,
    totalMatches: 91,
    popularity: 75,
    recentEngagement: 4800,
    tier: 'standard'
  }
];

// Sample matches data
export const matchesData: Match[] = [
  // Premier League matches
  {
    id: 'pl-match-1',
    competitionId: 'premier-league',
    homeTeam: 'Manchester United',
    awayTeam: 'Liverpool',
    homeScore: 2,
    awayScore: 1,
    status: 'live',
    startTime: '2026-02-26T15:00:00Z',
    minute: 67
  },
  {
    id: 'pl-match-2',
    competitionId: 'premier-league',
    homeTeam: 'Arsenal',
    awayTeam: 'Chelsea',
    homeScore: 1,
    awayScore: 1,
    status: 'live',
    startTime: '2026-02-26T15:00:00Z',
    minute: 45
  },
  {
    id: 'pl-match-3',
    competitionId: 'premier-league',
    homeTeam: 'Manchester City',
    awayTeam: 'Tottenham',
    homeScore: 0,
    awayScore: 0,
    status: 'live',
    startTime: '2026-02-26T17:30:00Z',
    minute: 12
  },

  // UEFA Champions League matches
  {
    id: 'ucl-match-1',
    competitionId: 'champions-league',
    homeTeam: 'Real Madrid',
    awayTeam: 'Bayern Munich',
    homeScore: 2,
    awayScore: 2,
    status: 'live',
    startTime: '2026-02-26T20:00:00Z',
    minute: 78
  },
  {
    id: 'ucl-match-2',
    competitionId: 'champions-league',
    homeTeam: 'Barcelona',
    awayTeam: 'Paris Saint-Germain',
    homeScore: 3,
    awayScore: 1,
    status: 'live',
    startTime: '2026-02-26T20:00:00Z',
    minute: 65
  },
  {
    id: 'ucl-match-3',
    competitionId: 'champions-league',
    homeTeam: 'Manchester City',
    awayTeam: 'Inter Milan',
    homeScore: 0,
    awayScore: 0,
    status: 'upcoming',
    startTime: '2026-02-27T20:00:00Z'
  },
  {
    id: 'ucl-match-4',
    competitionId: 'champions-league',
    homeTeam: 'Arsenal',
    awayTeam: 'Borussia Dortmund',
    homeScore: 0,
    awayScore: 0,
    status: 'upcoming',
    startTime: '2026-02-27T20:00:00Z'
  },
  {
    id: 'ucl-match-5',
    competitionId: 'champions-league',
    homeTeam: 'AC Milan',
    awayTeam: 'Atlético Madrid',
    homeScore: 0,
    awayScore: 0,
    status: 'upcoming',
    startTime: '2026-03-04T20:00:00Z'
  },
  {
    id: 'ucl-match-6',
    competitionId: 'champions-league',
    homeTeam: 'Liverpool',
    awayTeam: 'Napoli',
    homeScore: 2,
    awayScore: 0,
    status: 'finished',
    startTime: '2026-02-25T20:00:00Z'
  },
  {
    id: 'ucl-match-7',
    competitionId: 'champions-league',
    homeTeam: 'Chelsea',
    awayTeam: 'Ajax',
    homeScore: 4,
    awayScore: 4,
    status: 'finished',
    startTime: '2026-02-25T20:00:00Z'
  },

  // NBA matches
  {
    id: 'nba-match-1',
    competitionId: 'nba',
    homeTeam: 'Lakers',
    awayTeam: 'Celtics',
    homeScore: 98,
    awayScore: 102,
    status: 'live',
    startTime: '2026-02-26T20:00:00Z',
    minute: 36
  },
  {
    id: 'nba-match-2',
    competitionId: 'nba',
    homeTeam: 'Warriors',
    awayTeam: 'Bucks',
    homeScore: 88,
    awayScore: 85,
    status: 'live',
    startTime: '2026-02-26T22:30:00Z',
    minute: 28
  },

  // La Liga matches
  {
    id: 'laliga-match-1',
    competitionId: 'la-liga',
    homeTeam: 'Real Madrid',
    awayTeam: 'Sevilla',
    homeScore: 3,
    awayScore: 0,
    status: 'live',
    startTime: '2026-02-26T21:00:00Z',
    minute: 52
  },
  {
    id: 'laliga-match-2',
    competitionId: 'la-liga',
    homeTeam: 'Atletico Madrid',
    awayTeam: 'Valencia',
    homeScore: 1,
    awayScore: 1,
    status: 'live',
    startTime: '2026-02-26T19:00:00Z',
    minute: 88
  },

  // Bundesliga matches
  {
    id: 'bundesliga-match-1',
    competitionId: 'bundesliga',
    homeTeam: 'Bayern Munich',
    awayTeam: 'RB Leipzig',
    homeScore: 2,
    awayScore: 1,
    status: 'live',
    startTime: '2026-02-26T18:30:00Z',
    minute: 71
  },
  {
    id: 'bundesliga-match-2',
    competitionId: 'bundesliga',
    homeTeam: 'Borussia Dortmund',
    awayTeam: 'Bayer Leverkusen',
    homeScore: 0,
    awayScore: 0,
    status: 'upcoming',
    startTime: '2026-02-27T18:30:00Z'
  },

  // Serie A matches
  {
    id: 'seriea-match-1',
    competitionId: 'serie-a',
    homeTeam: 'Juventus',
    awayTeam: 'AC Milan',
    homeScore: 1,
    awayScore: 2,
    status: 'live',
    startTime: '2026-02-26T20:45:00Z',
    minute: 34
  },

  // Australian Open matches
  {
    id: 'ao-match-1',
    competitionId: 'australian-open',
    homeTeam: 'C. Alcaraz',
    awayTeam: 'N. Djokovic',
    homeScore: 2,
    awayScore: 1,
    status: 'live',
    startTime: '2026-02-26T09:00:00Z',
    minute: 0
  },
  {
    id: 'ao-match-2',
    competitionId: 'australian-open',
    homeTeam: 'J. Sinner',
    awayTeam: 'D. Medvedev',
    homeScore: 1,
    awayScore: 1,
    status: 'live',
    startTime: '2026-02-26T11:00:00Z',
    minute: 0
  },

  // US Open Tennis matches
  {
    id: 'uso-match-1',
    competitionId: 'us-open',
    homeTeam: 'I. Swiatek',
    awayTeam: 'A. Sabalenka',
    homeScore: 1,
    awayScore: 0,
    status: 'live',
    startTime: '2026-02-26T19:00:00Z',
    minute: 0
  },
  {
    id: 'uso-match-2',
    competitionId: 'us-open',
    homeTeam: 'C. Gauff',
    awayTeam: 'E. Rybakina',
    homeScore: 0,
    awayScore: 0,
    status: 'live',
    startTime: '2026-02-26T21:00:00Z',
    minute: 0
  },
  {
    id: 'uso-match-3',
    competitionId: 'us-open',
    homeTeam: 'R. Nadal',
    awayTeam: 'A. Zverev',
    homeScore: 0,
    awayScore: 0,
    status: 'upcoming',
    startTime: '2026-02-27T20:00:00Z'
  },

  // IPL matches
  {
    id: 'ipl-match-1',
    competitionId: 'ipl',
    homeTeam: 'Mumbai Indians',
    awayTeam: 'Chennai Super Kings',
    homeScore: 185,
    awayScore: 142,
    status: 'live',
    startTime: '2026-02-26T14:00:00Z',
    minute: 0
  },
  {
    id: 'ipl-match-2',
    competitionId: 'ipl',
    homeTeam: 'Royal Challengers',
    awayTeam: 'Kolkata Knight Riders',
    homeScore: 0,
    awayScore: 0,
    status: 'upcoming',
    startTime: '2026-02-27T19:30:00Z'
  },

  // NHL matches
  {
    id: 'nhl-match-1',
    competitionId: 'nhl',
    homeTeam: 'Toronto Maple Leafs',
    awayTeam: 'Boston Bruins',
    homeScore: 3,
    awayScore: 2,
    status: 'live',
    startTime: '2026-02-26T19:00:00Z',
    minute: 45
  },
  {
    id: 'nhl-match-2',
    competitionId: 'nhl',
    homeTeam: 'Edmonton Oilers',
    awayTeam: 'Colorado Avalanche',
    homeScore: 4,
    awayScore: 4,
    status: 'live',
    startTime: '2026-02-26T21:00:00Z',
    minute: 52
  },
  {
    id: 'nhl-match-3',
    competitionId: 'nhl',
    homeTeam: 'New York Rangers',
    awayTeam: 'Vegas Golden Knights',
    homeScore: 1,
    awayScore: 2,
    status: 'live',
    startTime: '2026-02-26T20:00:00Z',
    minute: 38
  },

  // === UPCOMING MATCHES FOR ALL COMPETITIONS ===

  // Premier League upcoming
  {
    id: 'pl-match-4',
    competitionId: 'premier-league',
    homeTeam: 'Newcastle United',
    awayTeam: 'Brighton',
    homeScore: 0,
    awayScore: 0,
    status: 'upcoming',
    startTime: '2026-02-27T20:00:00Z'
  },
  {
    id: 'pl-match-5',
    competitionId: 'premier-league',
    homeTeam: 'Aston Villa',
    awayTeam: 'West Ham',
    homeScore: 0,
    awayScore: 0,
    status: 'upcoming',
    startTime: '2026-02-28T15:00:00Z'
  },
  {
    id: 'pl-match-6',
    competitionId: 'premier-league',
    homeTeam: 'Everton',
    awayTeam: 'Crystal Palace',
    homeScore: 0,
    awayScore: 0,
    status: 'upcoming',
    startTime: '2026-03-01T15:00:00Z'
  },

  // La Liga upcoming
  {
    id: 'laliga-match-3',
    competitionId: 'la-liga',
    homeTeam: 'Barcelona',
    awayTeam: 'Real Betis',
    homeScore: 0,
    awayScore: 0,
    status: 'upcoming',
    startTime: '2026-02-27T21:00:00Z'
  },
  {
    id: 'laliga-match-4',
    competitionId: 'la-liga',
    homeTeam: 'Real Sociedad',
    awayTeam: 'Athletic Bilbao',
    homeScore: 0,
    awayScore: 0,
    status: 'upcoming',
    startTime: '2026-02-28T18:00:00Z'
  },
  {
    id: 'laliga-match-5',
    competitionId: 'la-liga',
    homeTeam: 'Villarreal',
    awayTeam: 'Getafe',
    homeScore: 0,
    awayScore: 0,
    status: 'upcoming',
    startTime: '2026-03-01T16:00:00Z'
  },

  // Bundesliga upcoming
  {
    id: 'bundesliga-match-3',
    competitionId: 'bundesliga',
    homeTeam: 'Frankfurt',
    awayTeam: 'Wolfsburg',
    homeScore: 0,
    awayScore: 0,
    status: 'upcoming',
    startTime: '2026-02-28T15:30:00Z'
  },
  {
    id: 'bundesliga-match-4',
    competitionId: 'bundesliga',
    homeTeam: 'Stuttgart',
    awayTeam: 'Union Berlin',
    homeScore: 0,
    awayScore: 0,
    status: 'upcoming',
    startTime: '2026-03-01T18:00:00Z'
  },

  // Serie A upcoming
  {
    id: 'seriea-match-2',
    competitionId: 'serie-a',
    homeTeam: 'Inter Milan',
    awayTeam: 'Roma',
    homeScore: 0,
    awayScore: 0,
    status: 'upcoming',
    startTime: '2026-02-27T20:45:00Z'
  },
  {
    id: 'seriea-match-3',
    competitionId: 'serie-a',
    homeTeam: 'Napoli',
    awayTeam: 'Lazio',
    homeScore: 0,
    awayScore: 0,
    status: 'upcoming',
    startTime: '2026-02-28T18:00:00Z'
  },
  {
    id: 'seriea-match-4',
    competitionId: 'serie-a',
    homeTeam: 'Atalanta',
    awayTeam: 'Fiorentina',
    homeScore: 0,
    awayScore: 0,
    status: 'upcoming',
    startTime: '2026-03-01T15:00:00Z'
  },

  // Ligue 1 upcoming
  {
    id: 'ligue1-match-1',
    competitionId: 'ligue-1',
    homeTeam: 'Paris Saint-Germain',
    awayTeam: 'Marseille',
    homeScore: 0,
    awayScore: 0,
    status: 'upcoming',
    startTime: '2026-02-27T21:00:00Z'
  },
  {
    id: 'ligue1-match-2',
    competitionId: 'ligue-1',
    homeTeam: 'Lyon',
    awayTeam: 'Monaco',
    homeScore: 0,
    awayScore: 0,
    status: 'upcoming',
    startTime: '2026-02-28T21:00:00Z'
  },

  // NBA upcoming
  {
    id: 'nba-match-3',
    competitionId: 'nba',
    homeTeam: 'Miami Heat',
    awayTeam: 'Philadelphia 76ers',
    homeScore: 0,
    awayScore: 0,
    status: 'upcoming',
    startTime: '2026-02-27T19:30:00Z'
  },
  {
    id: 'nba-match-4',
    competitionId: 'nba',
    homeTeam: 'Denver Nuggets',
    awayTeam: 'Phoenix Suns',
    homeScore: 0,
    awayScore: 0,
    status: 'upcoming',
    startTime: '2026-02-28T21:00:00Z'
  },
  {
    id: 'nba-match-5',
    competitionId: 'nba',
    homeTeam: 'Brooklyn Nets',
    awayTeam: 'Chicago Bulls',
    homeScore: 0,
    awayScore: 0,
    status: 'upcoming',
    startTime: '2026-03-01T20:00:00Z'
  },

  // EuroLeague upcoming
  {
    id: 'euroleague-match-1',
    competitionId: 'euroleague',
    homeTeam: 'Real Madrid',
    awayTeam: 'Fenerbahce',
    homeScore: 0,
    awayScore: 0,
    status: 'upcoming',
    startTime: '2026-02-27T20:00:00Z'
  },
  {
    id: 'euroleague-match-2',
    competitionId: 'euroleague',
    homeTeam: 'Barcelona',
    awayTeam: 'Olympiacos',
    homeScore: 0,
    awayScore: 0,
    status: 'upcoming',
    startTime: '2026-02-28T21:00:00Z'
  },

  // Australian Open upcoming
  {
    id: 'ao-match-3',
    competitionId: 'australian-open',
    homeTeam: 'D. Medvedev',
    awayTeam: 'A. De Minaur',
    homeScore: 0,
    awayScore: 0,
    status: 'upcoming',
    startTime: '2026-02-27T09:00:00Z'
  },
  {
    id: 'ao-match-4',
    competitionId: 'australian-open',
    homeTeam: 'I. Swiatek',
    awayTeam: 'M. Keys',
    homeScore: 0,
    awayScore: 0,
    status: 'upcoming',
    startTime: '2026-02-27T11:00:00Z'
  },

  // Wimbledon upcoming
  {
    id: 'wimbledon-match-1',
    competitionId: 'wimbledon',
    homeTeam: 'C. Alcaraz',
    awayTeam: 'J. Sinner',
    homeScore: 0,
    awayScore: 0,
    status: 'upcoming',
    startTime: '2026-06-28T14:00:00Z'
  },
  {
    id: 'wimbledon-match-2',
    competitionId: 'wimbledon',
    homeTeam: 'N. Djokovic',
    awayTeam: 'D. Medvedev',
    homeScore: 0,
    awayScore: 0,
    status: 'upcoming',
    startTime: '2026-06-29T14:00:00Z'
  },

  // IPL upcoming
  {
    id: 'ipl-match-3',
    competitionId: 'ipl',
    homeTeam: 'Delhi Capitals',
    awayTeam: 'Sunrisers Hyderabad',
    homeScore: 0,
    awayScore: 0,
    status: 'upcoming',
    startTime: '2026-02-28T19:30:00Z'
  },
  {
    id: 'ipl-match-4',
    competitionId: 'ipl',
    homeTeam: 'Punjab Kings',
    awayTeam: 'Rajasthan Royals',
    homeScore: 0,
    awayScore: 0,
    status: 'upcoming',
    startTime: '2026-03-01T15:30:00Z'
  },

  // NHL upcoming
  {
    id: 'nhl-match-4',
    competitionId: 'nhl',
    homeTeam: 'Pittsburgh Penguins',
    awayTeam: 'Washington Capitals',
    homeScore: 0,
    awayScore: 0,
    status: 'upcoming',
    startTime: '2026-02-27T19:00:00Z'
  },
  {
    id: 'nhl-match-5',
    competitionId: 'nhl',
    homeTeam: 'Tampa Bay Lightning',
    awayTeam: 'Florida Panthers',
    homeScore: 0,
    awayScore: 0,
    status: 'upcoming',
    startTime: '2026-02-28T20:00:00Z'
  },

  // NFL upcoming (preseason/exhibition)
  {
    id: 'nfl-match-1',
    competitionId: 'nfl',
    homeTeam: 'Kansas City Chiefs',
    awayTeam: 'San Francisco 49ers',
    homeScore: 0,
    awayScore: 0,
    status: 'upcoming',
    startTime: '2026-09-10T20:20:00Z'
  },
  {
    id: 'nfl-match-2',
    competitionId: 'nfl',
    homeTeam: 'Dallas Cowboys',
    awayTeam: 'Philadelphia Eagles',
    homeScore: 0,
    awayScore: 0,
    status: 'upcoming',
    startTime: '2026-09-13T16:25:00Z'
  }
];

// Helper function to get sports by ID
export const getSportById = (id: string): Sport | undefined => {
  return sportsData.find(sport => sport.id === id || sport.slug === id);
};

// Helper function to get competitions by sport ID
export const getCompetitionsBySportId = (sportId: string): Competition[] => {
  return competitionsData.filter(comp => comp.sportId === sportId);
};

// Helper function to get competition by ID
export const getCompetitionById = (id: string): Competition | undefined => {
  return competitionsData.find(comp => comp.id === id || comp.slug === id);
};

// Helper function to get matches by competition ID
export const getMatchesByCompetitionId = (competitionId: string): Match[] => {
  return matchesData.filter(match => match.competitionId === competitionId);
};

// Get all unique countries from competitions
export const getUniqueCountries = (): string[] => {
  const countries = new Set(competitionsData.map(comp => comp.country));
  return Array.from(countries).sort();
};

// Get unique countries for a specific sport
export const getCountriesBySport = (sportId: string): string[] => {
  const competitions = getCompetitionsBySportId(sportId);
  const countries = new Set(competitions.map(comp => comp.country));
  return Array.from(countries).sort();
};
