const express = require("express");
const router = express.Router();
const User = require("../models/User");
const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET || 'supersecret123';
const auth = (req, res, next) => {
  const token = req.header('x-auth-token');
  if (!token) return res.status(401).json({msg: "No token, auth denied"});
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded.user;
    next();
  } catch (e) {
    res.status(400).json({msg: "Token is not valid"});
  }
};

// Add mentee goal
router.post("/goals", auth, async (req, res) => {
  try {
    const { title } = req.body;
    const user = await User.findById(req.user.id);
    user.goals.push({ title, progress: 0, status: 'pending' });
    await user.save();
    res.json(user.goals);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update mentee goal progress
router.put("/goals/:goalId", auth, async (req, res) => {
  try {
    const { progress, status } = req.body;
    const user = await User.findById(req.user.id);
    const goal = user.goals.id(req.params.goalId);
    if(goal) {
        if(progress !== undefined) goal.progress = progress;
        if(status !== undefined) goal.status = status;
        await user.save();
        res.json(user.goals);
    } else {
        res.status(404).json({ msg: "Goal not found"});
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Rate a mentor
router.post("/:mentorId/rate", auth, async (req, res) => {
  try {
    const { rating } = req.body; // 1-5
    const mentor = await User.findById(req.params.mentorId);
    if(!mentor || mentor.role !== 'mentor') return res.status(404).json({msg: 'Mentor not found'});
    
    mentor.ratingTotal += rating;
    mentor.ratingCount += 1;
    await mentor.save();
    
    res.json({ averageRating: mentor.ratingTotal / mentor.ratingCount });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get user profile (for checking full details without auth constraints on self)
router.get("/:id", auth, async (req, res) => {
    try {
        const user = await User.findById(req.params.id).select('-password');
        res.json(user);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
