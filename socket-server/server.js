const express = require("express");
const { createServer } = require("http");
const { Server } = require("socket.io");

const app = express();
app.use(express.json());

// bikin HTTP + Socket.IO server
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: { origin: "*" } // biar bisa diakses dari React
});

// socket client connect
io.on("connection", (socket) => {
  console.log("✅ Client connected:", socket.id);
});

// endpoint untuk Laravel
app.post("/emit-checkout", (req, res) => {
  const { patientName, drugName, quantity } = req.body;

  console.log("📢 Emit checkout:", req.body);

  // broadcast ke semua React client
  io.emit("checkout", { patientName, drugName, quantity });

  res.json({ success: true });
});

// jalanin server di port 3000
httpServer.listen(3000, () => {
  console.log("🚀 Socket.IO server running at http://localhost:3000");
});
