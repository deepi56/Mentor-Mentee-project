const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

const PORT = 5000;

app.use(cors());
app.use(express.json());

// MongoDB connection
  mongoose.connect("mongodb://127.0.0.1:27017/mentormentees")
  .then(() => console.log("MongoDB Connected Successfully"))
  .catch(err => console.log(err));

// Routes
app.use("/api/auth", require("./routes/auth"));
app.use("/api/match", require("./routes/match"));
app.use("/api/sessions", require("./routes/session"));
app.use("/api/messages", require("./routes/message"));
app.use("/api/forums", require("./routes/forum"));
app.use("/api/users", require("./routes/user"));

app.get("/", (req, res) => {
  res.send("MentorMentees backend with API & Socket running");
});

// Socket.io config
io.on("connection", (socket) => {
  socket.on("join_chat", (userId) => {
    socket.join(userId);
  });

  socket.on("send_message", (data) => {
    io.to(data.receiverId).emit("receive_message", data);
  });

  socket.on("disconnect", () => {
    // console.log("User disconnected", socket.id);
  });
});

server.listen(PORT, () => {
  console.log(`Server & Socket.io running on http://localhost:${PORT}`);
});
