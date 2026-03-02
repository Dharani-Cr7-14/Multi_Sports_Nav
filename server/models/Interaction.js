const mongoose = require('mongoose');

const interactionSchema = new mongoose.Schema({
  // User identifier (can be session ID or user ID)
  userId: {
    type: String,
    required: true,
    index: true
  },
  
  // Sport ID
  sportId: {
    type: String,
    required: true,
    index: true
  },
  
  // Optional competition ID
  competitionId: {
    type: String,
    default: null
  },
  
  // Type of interaction
  type: {
    type: String,
    enum: ['view', 'click', 'favorite', 'time_spent'],
    required: true
  },
  
  // Duration in milliseconds (for time_spent type)
  duration: {
    type: Number,
    default: 0
  },
  
  // Timestamp
  timestamp: {
    type: Date,
    default: Date.now,
    index: true
  }
}, {
  timestamps: true
});

// Compound index for efficient queries
interactionSchema.index({ userId: 1, sportId: 1, timestamp: -1 });
interactionSchema.index({ userId: 1, competitionId: 1, timestamp: -1 });

module.exports = mongoose.model('Interaction', interactionSchema);
