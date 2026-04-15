const express = require("express");
const router = express.Router();
const User = require("../models/User");
const Match = require("../models/Match");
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

// Advanced Matching Algorithm: Jaccard Index
function jaccardSimilarity(set1, set2) {
  const intersection = new Set([...set1].filter(x => set2.has(x)));
  const union = new Set([...set1, ...set2]);
  return intersection.size / (union.size || 1);
}

// Get Matches using AI logic (Jaccard Index)
router.get("/mentors", auth, async (req, res) => {
  try {
    const mentee = await User.findById(req.user.id);
    if (mentee.role !== 'mentee') return res.status(400).json({msg: "Only mentees can match with mentors"});

    const menteeInterests = new Set(mentee.interests.map(i => i.toLowerCase()));

    const mentors = await User.find({ role: 'mentor' }).select('-password');
    
    // Sort mentors by jaccard index similarity
    let recommendations = mentors.map(mentor => {
      const mentorSkills = new Set(mentor.skills.map(s => s.toLowerCase()));
      const score = jaccardSimilarity(menteeInterests, mentorSkills);
      return { mentor, score };
    });

    // filter by score > 0 conceptually or just return sorted
    recommendations = recommendations.sort((a, b) => b.score - a.score);

    res.json(recommendations);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Request a match
router.post("/request", auth, async (req, res) => {
  try {
    const { mentorId } = req.body;
    const match = new Match({
      mentorId,
      menteeId: req.user.id,
      status: 'pending'
    });
    await match.save();
    res.json(match);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get received requests for mentor
router.get("/requests", auth, async (req, res) => {
  try {
    if (req.user.role === 'mentor') {
        const requests = await Match.find({ mentorId: req.user.id }).populate('menteeId', '-password');
        res.json(requests);
    } else {
        const requests = await Match.find({ menteeId: req.user.id }).populate('mentorId', '-password');
        res.json(requests);
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Handle Match Status
router.put("/:id/status", auth, async (req, res) => {
    try {
        const match = await Match.findById(req.params.id);
        if(!match) return res.status(404).json({msg: 'Match not found'});
        
        match.status = req.body.status; // 'accepted' or 'rejected'
        await match.save();
        res.json(match);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Delete a Match Request
router.delete("/:id", auth, async (req, res) => {
    try {
        const match = await Match.findById(req.params.id);
        if (!match) return res.status(404).json({ msg: 'Match not found' });
        
        // Ensure only the mentee who requested or mentor can delete it
        if (match.menteeId.toString() !== req.user.id && match.mentorId.toString() !== req.user.id) {
            return res.status(401).json({ msg: 'Not authorized' });
        }

        await Match.findByIdAndDelete(req.params.id);
        res.json({ msg: 'Request removed' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
