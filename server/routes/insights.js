const express = require('express');
const Activity = require('../models/Activity');
const auth = require('../middleware/auth');

const router = express.Router();

router.get('/summary', auth, async (req, res) => {
  try {
    const activities = await Activity.find({ userId: req.userId });
    const totalEmissions = activities.reduce((sum, act) => sum + act.totalEmissions, 0);
    
    const byCategory = {};
    activities.forEach(act => {
      byCategory[act.category] = (byCategory[act.category] || 0) + act.totalEmissions;
    });

    const oneWeekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    const weeklyActivities = activities.filter(act => new Date(act.date) > oneWeekAgo);
    const weeklyTotal = weeklyActivities.reduce((sum, act) => sum + act.totalEmissions, 0);

    res.json({ totalEmissions, byCategory, weeklyTotal, activityCount: activities.length });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/tips', auth, async (req, res) => {
  try {
    const activities = await Activity.find({ userId: req.userId });
    
    const byCategory = {};
    activities.forEach(act => {
      byCategory[act.category] = (byCategory[act.category] || 0) + act.totalEmissions;
    });

    const tips = [];
    
    if ((byCategory.food || 0) > 50) {
      tips.push({
        category: 'food',
        tip: 'Consider reducing meat consumption. Vegetarian meals have 90% lower emissions!',
        priority: 'high'
      });
    }
    
    if ((byCategory.transport || 0) > 50) {
      tips.push({
        category: 'transport',
        tip: 'Try carpooling or public transit. Bus travel emits 58% less CO2 than driving alone.',
        priority: 'high'
      });
    }
    
    if ((byCategory.energy || 0) > 30) {
      tips.push({
        category: 'energy',
        tip: 'Switch to renewable energy sources or improve home insulation.',
        priority: 'medium'
      });
    }

    res.json(tips);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/community-average', async (req, res) => {
  try {
    const allActivities = await Activity.find();
    const totalEmissions = allActivities.reduce((sum, act) => sum + act.totalEmissions, 0);
    const userCount = new Set(allActivities.map(act => act.userId.toString())).size;
    const communityAverage = userCount > 0 ? totalEmissions / userCount : 0;
    res.json({ communityAverage });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;