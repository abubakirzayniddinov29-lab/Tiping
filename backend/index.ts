import express from 'express';
import http from 'http';
import { Server, Socket } from 'socket.io';
import cors from 'cors';

const app = express();
app.use(cors());
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
});

interface RacePlayer {
  id: string;
  username: string;
  progress: number;
  wpm: number;
  isFinished: boolean;
  color: string;
}

interface RaceRoom {
  id: string;
  players: RacePlayer[];
  text: string;
  isStarted: boolean;
  countdown: number;
  startTime?: number;
}

const rooms: Map<string, RaceRoom> = new Map();

const raceTexts = [
  'The quick brown fox jumps over the lazy dog. Programming is the art of telling a computer what to do through a series of instructions.',
  'Success is not final, failure is not fatal: it is the courage to continue that counts. Every great developer you know got there by solving problems they were unqualified to solve.',
  'The only way to learn a new programming language is by writing programs in it. Practice makes perfect, and perfection comes with persistence.',
  'Innovation distinguishes between a leader and a follower. Technology is best when it brings people together and makes their lives easier.',
  'Code is like humor. When you have to explain it, it\'s bad. Clean code reads like well-written prose and tells a story.'
];

const colors = [
  '#8b5cf6', '#06b6d4', '#10b981', '#f59e0b', '#ef4444', 
  '#ec4899', '#6366f1', '#14b8a6', '#f97316', '#84cc16'
];

function generateRoomId(): string {
  return Math.random().toString(36).substring(2, 8).toUpperCase();
}

function getRandomText(): string {
  return raceTexts[Math.floor(Math.random() * raceTexts.length)];
}

io.on('connection', (socket: Socket) => {
  console.log('A user connected:', socket.id);

  socket.on('createRoom', (username: string) => {
    const roomId = generateRoomId();
    const newRoom: RaceRoom = {
      id: roomId,
      players: [{
        id: socket.id,
        username,
        progress: 0,
        wpm: 0,
        isFinished: false,
        color: colors[0]
      }],
      text: getRandomText(),
      isStarted: false,
      countdown: 0
    };
    rooms.set(roomId, newRoom);
    socket.join(roomId);
    io.to(roomId).emit('roomUpdate', newRoom);
    console.log(`Room ${roomId} created by ${username}`);
  });

  socket.on('joinRoom', (roomId: string, username: string) => {
    const room = rooms.get(roomId);
    if (!room) {
      socket.emit('error', 'Room not found');
      return;
    }
    if (room.isStarted) {
      socket.emit('error', 'Race already started');
      return;
    }
    if (room.players.length >= 10) {
      socket.emit('error', 'Room is full');
      return;
    }

    const existingColors = room.players.map(p => p.color);
    const availableColor = colors.find(c => !existingColors.includes(c)) || colors[room.players.length % colors.length];

    room.players.push({
      id: socket.id,
      username,
      progress: 0,
      wpm: 0,
      isFinished: false,
      color: availableColor
    });

    socket.join(roomId);
    io.to(roomId).emit('roomUpdate', room);
    console.log(`${username} joined room ${roomId}`);
  });

  socket.on('startGame', () => {
    const room = Array.from(rooms.values()).find(r => 
      r.players.some(p => p.id === socket.id)
    );
    if (!room || room.isStarted) return;

    room.countdown = 3;
    io.to(room.id).emit('roomUpdate', room);

    const countdownInterval = setInterval(() => {
      room.countdown--;
      if (room.countdown <= 0) {
        clearInterval(countdownInterval);
        room.isStarted = true;
        room.startTime = Date.now();
      }
      io.to(room.id).emit('roomUpdate', room);
    }, 1000);
  });

  socket.on('updateProgress', (progress: number, wpm: number, isFinished: boolean) => {
    const room = Array.from(rooms.values()).find(r => 
      r.players.some(p => p.id === socket.id)
    );
    if (!room) return;

    const player = room.players.find(p => p.id === socket.id);
    if (player) {
      player.progress = progress;
      player.wpm = wpm;
      player.isFinished = isFinished;
    }

    io.to(room.id).emit('roomUpdate', room);
  });

  socket.on('resetGame', () => {
    const room = Array.from(rooms.values()).find(r => 
      r.players.some(p => p.id === socket.id)
    );
    if (!room) return;

    room.isStarted = false;
    room.countdown = 0;
    room.text = getRandomText();
    room.players.forEach(player => {
      player.progress = 0;
      player.wpm = 0;
      player.isFinished = false;
    });

    io.to(room.id).emit('roomUpdate', room);
  });

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
    rooms.forEach((room, roomId) => {
      const playerIndex = room.players.findIndex(p => p.id === socket.id);
      if (playerIndex !== -1) {
        room.players.splice(playerIndex, 1);
        if (room.players.length === 0) {
          rooms.delete(roomId);
        } else {
          io.to(roomId).emit('roomUpdate', room);
        }
      }
    });
  });
});

const PORT = 3001;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
