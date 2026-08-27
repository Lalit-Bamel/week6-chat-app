module.exports = function startServer(httpServer, port) {
  httpServer.listen(port, () => {
    console.log(`Socket.IO server listening at http://localhost:${port}`);
  });
};