const users = {}; // Stores socket.id => username
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static('public'));

// io.on('connection', (socket) => {
//   console.log('A user connected');

//   socket.on('chat message', (msg) => {
//     io.emit('chat message', msg);
//   });

//   socket.on('disconnect', () => {
//     console.log('User disconnected');
//   });
// });
// io.on('connection', (socket) => {
//   console.log('A user connected');

//   // Save username for this socket
//   socket.on('set username', (name) => {
//     socket.username = name;
//     io.emit('user event', `${name} joined the chat 👤`);
//   });

//   socket.on('chat message', (msg) => {
//     io.emit('chat message', msg);
//   });

//   socket.on('disconnect', () => {
//     if (socket.username) {
//       io.emit('user event', `${socket.username} left the chat 🚪`);
//     }
//   });
// });
io.on('connection', (socket) => {
  socket.on('set username', (name) => {
    socket.username = name;
    users[socket.id] = name;

    // Notify others
    io.emit('user event', `${name} joined the chat 👤`);
    io.emit('online users', Object.values(users)); // ✅ Send current list
  });

  socket.on('chat message', (msg) => {
    io.emit('chat message', msg);
  });

  socket.on('disconnect', () => {
    if (socket.username) {
      io.emit('user event', `${socket.username} left the chat 🚪`);
      delete users[socket.id];
      io.emit('online users', Object.values(users)); // ✅ Update list
    }
  });
});
server.listen(3000, () => {
  console.log('Listening on http://localhost:3000');
});