const express = require('express');
const Activity = require('../models/Activity');
const auth = require('../middleware/auth');

const router = express.Router();

const activityPresets = {
  food: [
    { name: 'Beef meal', co2: 27 },
    { name: 'Chicken meal', co2: 6.9 },
    { name: 'Vegetarian meal', co2: 2 },
    { name: 'Dairy product', co2: 1.23 }
  ],
  transport: [
    { name: 'Car travel (km)', co2: 0.21 },
    { name: 'Bus travel (km)', co2: 0.089 },
    { name: 'Flight (km)', co2: 0.255 }
  ],
  energy: [
    { name: 'Electricity (kWh)', co2: 0.92 },
    { name: 'Natural gas (therm)', co2: 5.3 },
    { name: 'Heating oil (gallon)', co2: 10.15 }
  ]
};

router.get('/presets', (req, res) => {
  res.json(activityPresets);
});

router.post('/', auth, async (req, res) => {
  try {
    const { category, activityName, co2Value, quantity } = req.body;
    const totalEmissions = co2Value * (quantity || 1);
    const activity = new Activity({
      userId: req.userId,
      category,
      activityName,
      co2Value,
      quantity: quantity || 1,
      totalEmissions
    });
    await activity.save();
    res.status(201).json(activity);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/', auth, async (req, res) => {
  try {
    const activities = await Activity.find({ userId: req.userId }).sort({ date: -1 });
    res.json(activities);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/category/:category', auth, async (req, res) => {
  try {
    const activities = await Activity.find({ 
      userId: req.userId, 
      category: req.params.category 
    }).sort({ date: -1 });
    res.json(activities);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.delete('/:id', auth, async (req, res) => {
  try {
    await Activity.findByIdAndDelete(req.params.id);
    res.json({ message: 'Activity deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;