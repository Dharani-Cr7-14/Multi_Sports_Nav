const express = require('express');
const router = express.Router();

// Mock data - In production, this would come from MongoDB
const sportsData = [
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

// Get all sports
router.get('/', (req, res) => {
  res.json({ success: true, sports: sportsData });
});

// Get sport by ID
router.get('/:id', (req, res) => {
  const sport = sportsData.find(s => s.id === req.params.id || s.slug === req.params.id);
  
  if (!sport) {
    return res.status(404).json({ success: false, error: 'Sport not found' });
  }
  
  res.json({ success: true, sport });
});

// Get live matches count
router.get('/stats/live', (req, res) => {
  const totalLive = sportsData.reduce((sum, s) => sum + s.liveMatches, 0);
  res.json({ success: true, totalLive });
});

module.exports = router;
