module.exports = (io) => {
  io.on("connection", (socket) => {
    console.log("Client connected");

    socket.on("dashboard:update", (data) => {
      socket.broadcast.emit("dashboard:sync", data);
    });

    socket.on("disconnect", () => {
      console.log("Client disconnected");
    });
  });
};
