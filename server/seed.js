const mongoose = require('mongoose');
const User = require('./models/User');
const Session = require('./models/Session');

mongoose.connect("mongodb://127.0.0.1:27017/mentormentees")
  .then(async () => {
    const goalsList = [
        { title: 'Learn React Hooks deeply', progress: 75, status: 'in-progress' },
        { title: 'Complete first Full-Stack App', progress: 40, status: 'in-progress' },
        { title: 'Understand System Design', progress: 10, status: 'pending' },
        { title: 'Improve CSS and Tailwind skills', progress: 90, status: 'in-progress' },
        { title: 'Contribute to Open Source', progress: 5, status: 'pending' }
    ];

    // Bulk update all users to have these goals if they don't have any
    await User.updateMany(
        { $or: [{ goals: { $exists: false } }, { goals: { $size: 0 } }] },
        { $set: { goals: goalsList } }
    );

    const users = await User.find({});
    
    if (users.length > 0) {
        // Create matching sessions
        for (let i = 0; i < users.length; i++) {
            const user = users[i];
            const existingSessions = await Session.find({ participants: user._id });
            if (existingSessions.length === 0) {
                const nextUser = users[(i + 1) % users.length];
                await Session.create({
                    date: new Date(Date.now() + 86400000 * 2), // 2 days from now
                    time: '14:00',
                    topic: 'System Architecture Deep Dive',
                    participants: user._id === nextUser._id ? [user._id] : [user._id, nextUser._id],
                    meetingLink: 'https://meet.google.com/xyz-1234-uvw'
                });
                await Session.create({
                    date: new Date(Date.now() + 86400000 * 5), // 5 days from now
                    time: '10:00',
                    topic: 'Resume & Portfolio Review',
                    participants: user._id === nextUser._id ? [user._id] : [user._id, nextUser._id],
                    meetingLink: 'https://meet.google.com/abc-9876-zyx'
                });
            }
        }
    }

    console.log("Seeding mock goals and sessions completed successfully!");
    process.exit(0);
  })
  .catch(err => {
    console.log(err);
    process.exit(1);
  });
