const express = require("express");
const router = express.Router();
const Session = require("../models/Session");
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

// Create a session
router.post("/", auth, async (req, res) => {
  try {
    const { date, time, topic, participants } = req.body;
    const session = new Session({
      date,
      time,
      topic,
      participants: [...participants, req.user.id],
      meetingLink: `https://meet.mock.webrtc/${Math.random().toString(36).substring(7)}` // mockup WebRTC integration link
    });
    await session.save();
    res.json(session);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get user's sessions
router.get("/", auth, async (req, res) => {
    try {
        const sessions = await Session.find({ participants: req.user.id }).populate('participants', 'name email role');
        res.json(sessions);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
