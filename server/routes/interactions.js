const express = require('express');
const router = express.Router();
const Interaction = require('../models/Interaction');

// Track an interaction
router.post('/', async (req, res) => {
  try {
    const { userId, sportId, competitionId, type, duration } = req.body;
    
    const interaction = new Interaction({
      userId,
      sportId,
      competitionId,
      type,
      duration
    });
    
    await interaction.save();
    res.status(201).json({ success: true, interaction });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get interactions for a user
router.get('/user/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const { limit = 100 } = req.query;
    
    const interactions = await Interaction
      .find({ userId })
      .sort({ timestamp: -1 })
      .limit(parseInt(limit));
    
    res.json({ success: true, interactions });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get AI rankings for a user
router.get('/rankings/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    
    // Aggregate interactions to calculate rankings
    const rankings = await Interaction.aggregate([
      { $match: { userId } },
      {
        $group: {
          _id: '$sportId',
          clicks: {
            $sum: { $cond: [{ $eq: ['$type', 'click'] }, 1, 0] }
          },
          views: {
            $sum: { $cond: [{ $eq: ['$type', 'view'] }, 1, 0] }
          },
          favorites: {
            $sum: { $cond: [{ $eq: ['$type', 'favorite'] }, 1, 0] }
          },
          totalTimeSpent: {
            $sum: { $cond: [{ $eq: ['$type', 'time_spent'] }, '$duration', 0] }
          },
          lastInteraction: { $max: '$timestamp' }
        }
      },
      {
        $addFields: {
          // AI Ranking Score calculation
          score: {
            $add: [
              { $multiply: ['$clicks', 0.30] },      // 30% weight
              { $multiply: ['$views', 0.20] },       // 20% weight
              { $multiply: ['$favorites', 0.15] },   // 15% weight
              { $multiply: [{ $divide: ['$totalTimeSpent', 60000] }, 0.25] }, // 25% weight (minutes)
              // Recency bonus (10% weight) - calculated separately
            ]
          }
        }
      },
      { $sort: { score: -1 } }
    ]);
    
    res.json({ success: true, rankings });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Batch track multiple interactions
router.post('/batch', async (req, res) => {
  try {
    const { interactions } = req.body;
    
    if (!Array.isArray(interactions)) {
      return res.status(400).json({ success: false, error: 'interactions must be an array' });
    }
    
    const result = await Interaction.insertMany(interactions);
    res.status(201).json({ success: true, count: result.length });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Delete old interactions (cleanup)
router.delete('/cleanup', async (req, res) => {
  try {
    const { daysOld = 30 } = req.query;
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - parseInt(daysOld));
    
    const result = await Interaction.deleteMany({
      timestamp: { $lt: cutoffDate }
    });
    
    res.json({ success: true, deletedCount: result.deletedCount });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;
