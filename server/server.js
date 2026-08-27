const express = require('express');
const cors = require('cors');
const { createServer } = require('http');
const { Server } = require('socket.io');

const configureSockets = require('./sockets');
const startServer = require('./listen');

const PORT = 3000;
const CLIENT_ORIGIN = 'http://localhost:4200';

const app = express();

app.use(
  cors({
    origin: CLIENT_ORIGIN
  })
);

const httpServer = createServer(app);

const io = new Server(httpServer, {
  cors: {
    origin: CLIENT_ORIGIN,
    methods: ['GET', 'POST']
  }
});

configureSockets(io);
startServer(httpServer, PORT);