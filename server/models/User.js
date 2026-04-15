const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['mentor', 'mentee'], required: true },
  bio: { type: String, default: "" },
  skills: [String], // for mentors
  interests: [String], // for mentees
  availability: [String], // e.g., ["Monday 10am", "Tuesday 2pm"]
  matches: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  ratingTotal: { type: Number, default: 0 },
  ratingCount: { type: Number, default: 0 },
  goals: [{ 
    title: String, 
    progress: Number, // 0-100 percentage
    status: { type: String, enum: ['pending', 'in-progress', 'completed'], default: 'pending' }
  }]
}, { timestamps: true });

module.exports = mongoose.model("User", UserSchema);
