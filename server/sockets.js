module.exports = function configureSockets(io) {
  io.on('connection', (socket) => {
    console.log(`Client connected: ${socket.id}`);

    socket.on('message', (message) => {
      console.log(`Message received: ${message}`);

      io.emit('message', message);
    });

    socket.on('disconnect', () => {
      console.log(`Client disconnected: ${socket.id}`);
    });
  });
};