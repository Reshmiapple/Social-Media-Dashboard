const http = require("http");
const app = require("./app");
const connectDB = require("./config/db");
const { Server } = require("socket.io");

require("dotenv").config();
connectDB();

const server = http.createServer(app);

const io = new Server(server, {
  cors: { origin: "*" }
});

require("./sockets")(io);

const PORT = process.env.PORT || 5000;
server.listen(PORT, () =>
  console.log(`Server running on port ${PORT}`)
);
