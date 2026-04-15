const mongoose = require('mongoose');
const User = require('./models/User');
const bcrypt = require('bcryptjs');

mongoose.connect("mongodb://127.0.0.1:27017/mentormentees")
  .then(async () => {
    const users = await User.find({});
    console.log("Found users:");
    
    for (let u of users) {
        console.log(`- Email: ${u.email} | Role: ${u.role}`);
        const salt = await bcrypt.genSalt(10);
        u.password = await bcrypt.hash('password123', salt);
        try {
            await u.save();
        } catch(err) {
            console.error("Error saving user:", u.email, err.message);
        }
    }
    
    console.log("Password reset script finished.");
    process.exit(0);
  })
  .catch(err => {
    console.log(err);
    process.exit(1);
  });
