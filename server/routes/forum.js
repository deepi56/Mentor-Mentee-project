const express = require("express");
const router = express.Router();
const ForumPost = require("../models/ForumPost");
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

// Get all forum posts
router.get("/", auth, async (req, res) => {
  try {
    const posts = await ForumPost.find().sort({ createdAt: -1 }).populate('userId', 'name role');
    res.json(posts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create forum post
router.post("/", auth, async (req, res) => {
  try {
    const { title, content } = req.body;
    const post = new ForumPost({
      title,
      content,
      userId: req.user.id
    });
    await post.save();
    res.json(post);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Reply to forum post
router.post("/:id/reply", auth, async (req, res) => {
  try {
    const { content } = req.body;
    const post = await ForumPost.findById(req.params.id);
    if (!post) return res.status(404).json({ msg: "Post not found" });

    post.replies.push({ content, userId: req.user.id });
    await post.save();
    res.json(post);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get specific forum post
router.get("/:id", auth, async (req, res) => {
    try {
        const post = await ForumPost.findById(req.params.id)
            .populate('userId', 'name role')
            .populate('replies.userId', 'name role');
        res.json(post);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
