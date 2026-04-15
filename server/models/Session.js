const mongoose = require("mongoose");

const SessionSchema = new mongoose.Schema({
  date: { type: Date, required: true },
  time: { type: String, required: true }, // HH:mm format
  topic: { type: String, required: true },
  participants: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  status: { type: String, enum: ['scheduled', 'completed', 'cancelled'], default: 'scheduled' },
  meetingLink: { type: String } // mock WebRTC link
}, { timestamps: true });

module.exports = mongoose.model("Session", SessionSchema);
