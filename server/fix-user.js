const mongoose = require('mongoose');
const User = require('./models/User');
const bcrypt = require('bcryptjs');

mongoose.connect("mongodb://127.0.0.1:27017/mentormentees")
  .then(async () => {
    const email = "deepikaramesh2205@gmail.com";
    let user = await User.findOne({ email });
    if (user) {
        console.log(`Found user: ${user.email}, original role: ${user.role}`);
        const salt = await bcrypt.genSalt(10);
        const hashedPw = await bcrypt.hash('password123', salt);
        
        // Use updateOne to bypass any other schema validation errors temporarily
        await User.updateOne({ email }, { 
            $set: { 
                password: hashedPw,
                role: 'mentee' // Set it explicitly to mentee
            } 
        });
        console.log("Password set to 'password123' and role to 'mentee' for", email);
    } else {
        console.log("User not found.");
    }
    process.exit(0);
  })
  .catch(err => {
    console.log(err);
    process.exit(1);
  });
