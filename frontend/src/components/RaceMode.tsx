import React, { useState, useEffect, useRef } from 'react';
import { io, Socket } from 'socket.io-client';
import { RacePlayer, RaceRoom } from '../types';
import { Play, Users, Share2, Trophy, CheckCircle2, XCircle, RefreshCw } from 'lucide-react';
import { useAppStore } from '../stores/useAppStore';

const SERVER_URL = 'http://localhost:3001';

const RaceMode: React.FC = () => {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [room, setRoom] = useState<RaceRoom | null>(null);
  const [usernameInput, setUsernameInput] = useState('');
  const [roomId, setRoomId] = useState('');
  const [input, setInput] = useState('');
  const [isStarted, setIsStarted] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const startTimeRef = useRef<number>(0);
  const { user } = useAppStore();

  useEffect(() => {
    const newSocket = io(SERVER_URL, {
      transports: ['websocket', 'polling']
    });

    newSocket.on('connect', () => {
      setIsConnected(true);
    });

    newSocket.on('disconnect', () => {
      setIsConnected(false);
    });

    newSocket.on('roomUpdate', (updatedRoom: RaceRoom) => {
      setRoom(updatedRoom);
      setCountdown(updatedRoom.countdown);
      if (updatedRoom.isStarted && !isStarted) {
        setIsStarted(true);
        startTimeRef.current = Date.now();
        setTimeout(() => inputRef.current?.focus(), 100);
      }
    });

    setSocket(newSocket);

    return () => {
      newSocket.disconnect();
    };
  }, []);

  const createRoom = () => {
    const username = user ? user.username : usernameInput;
    if (!username.trim()) return;
    socket?.emit('createRoom', username);
  };

  const joinRoom = () => {
    const username = user ? user.username : usernameInput;
    if (!username.trim() || !roomId.trim()) return;
    socket?.emit('joinRoom', roomId, username);
  };

  const startGame = () => {
    socket?.emit('startGame');
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!room || !isStarted) return;
    const newInput = e.target.value;
    
    if (newInput.length > room.text.length) {
      return;
    }

    setInput(newInput);

    const progress = Math.round((newInput.length / room.text.length) * 100);
    const timeElapsed = Math.max((Date.now() - startTimeRef.current) / 1000, 1);
    const wpm = Math.round((newInput.length / 5) / (timeElapsed / 60));
    const finished = newInput === room.text;

    if (finished) {
      setIsFinished(true);
    }

    socket?.emit('updateProgress', progress, wpm, finished);
  };

  const getCharClass = (index: number, char: string) => {
    if (!room) return 'text-gray-500';
    if (index < input.length) {
      return input[index] === room.text[index] ? 'text-green-400' : 'text-red-400';
    } else if (index === input.length) {
      return 'relative';
    }
    return 'text-gray-500';
  };

  const resetGame = () => {
    setInput('');
    setIsFinished(false);
    setIsStarted(false);
    socket?.emit('resetGame');
  };

  if (!room) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-8">
        <div className="text-center space-y-2">
          <Users className="w-16 h-16 text-purple-500 mx-auto" />
          <h2 className="text-3xl font-bold text-white">Race Mode</h2>
          <p className="text-gray-400">Create a room or join an existing one</p>
        </div>

        <div className="flex flex-col items-center gap-4 w-full max-w-md">
          <input
            type="text"
            placeholder="Enter your username"
            value={user ? user.username : usernameInput}
            onChange={(e) => setUsernameInput(e.target.value)}
            disabled={!!user}
            className={`w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors ${
              user ? 'opacity-60 cursor-not-allowed' : ''
            }`}
          />

          <div className="flex gap-4 w-full">
            <button
              onClick={createRoom}
              disabled={(!user && !usernameInput.trim()) || !isConnected}
              className="flex-1 px-6 py-3 bg-purple-600 hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-xl font-semibold transition-colors"
            >
              Create Room
            </button>
          </div>

          <div className="flex items-center gap-4 w-full">
            <input
              type="text"
              placeholder="Room ID"
              value={roomId}
              onChange={(e) => setRoomId(e.target.value)}
              className="flex-1 px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
            />
            <button
              onClick={joinRoom}
              disabled={(!user && !usernameInput.trim()) || !roomId.trim() || !isConnected}
              className="px-6 py-3 bg-gray-700 hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-xl font-semibold transition-colors"
            >
              Join
            </button>
          </div>

          <div className={`flex items-center gap-2 ${isConnected ? 'text-green-400' : 'text-red-400'}`}>
            <div className={`w-3 h-3 rounded-full ${isConnected ? 'bg-green-400 animate-pulse' : 'bg-red-400'}`} />
            <span>{isConnected ? 'Connected' : 'Disconnected'}</span>
          </div>
        </div>
      </div>
    );
  }

  if (countdown > 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <div className="text-9xl font-bold text-purple-500 animate-bounce">
          {countdown}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center min-h-[60vh] space-y-8 px-4" onClick={() => inputRef.current?.focus()}>
      <div className="w-full max-w-4xl flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h3 className="text-xl font-semibold text-white">Room: {room.id}</h3>
          <button
            onClick={() => navigator.clipboard.writeText(room.id)}
            className="p-2 text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg"
          >
            <Share2 className="w-5 h-5" />
          </button>
        </div>
        {!room.isStarted && room.players.length > 1 && (
          <button
            onClick={startGame}
            className="px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-semibold flex items-center gap-2"
          >
            <Play className="w-5 h-5" />
            Start Game
          </button>
        )}
      </div>

      <div className="w-full max-w-4xl space-y-6">
        {room.players.map((player, index) => (
          <div key={player.id} className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div 
                  className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-white"
                  style={{ backgroundColor: player.color }}
                >
                  {player.username[0].toUpperCase()}
                </div>
                <span className="text-white font-semibold">{player.username}</span>
                {player.isFinished && (
                  <Trophy className="w-5 h-5 text-yellow-400" />
                )}
              </div>
              <span className="text-purple-400 font-mono">{player.wpm} WPM</span>
            </div>
            <div className="h-6 bg-gray-800 rounded-full overflow-hidden">
              <div 
                className="h-full transition-all duration-100 rounded-full"
                style={{ 
                  width: `${player.progress}%`,
                  backgroundColor: player.color
                }}
              />
            </div>
          </div>
        ))}
      </div>

      {room.isStarted && (
        <div className="w-full max-w-4xl">
          <div className="text-2xl leading-relaxed text-gray-300 font-mono">
            {room.text.split('').map((char, index) => (
              <span key={index} className={getCharClass(index, char)}>
                {char}
                {index === input.length && (
                  <span className="absolute left-0 top-0 h-full w-0.5 bg-purple-500 animate-pulse" />
                )}
              </span>
            ))}
          </div>
        </div>
      )}

      {room.isStarted && (
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={handleInputChange}
          className="opacity-0 absolute -z-10"
          autoFocus
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck="false"
        />
      )}

      {isFinished && (
        <div className="flex flex-col items-center gap-4">
          <h3 className="text-2xl font-bold text-white">You finished!</h3>
          <button
            onClick={resetGame}
            className="flex items-center gap-2 px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-semibold"
          >
            <RefreshCw className="w-5 h-5" />
            Play Again
          </button>
        </div>
      )}
    </div>
  );
};

export default RaceMode;
