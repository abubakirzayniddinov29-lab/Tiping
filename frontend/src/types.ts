export type Theme = 'dark' | 'light' | 'neon' | 'purple' | 'ocean' | 'forest';
export type CaretStyle = 'line' | 'block' | 'blink';
export type TestMode = 'time' | 'words' | 'quote' | 'zen';
export type Language = 'en' | 'uz';

export interface TestResult {
  wpm: number;
  accuracy: number;
  errors: number;
  time: number;
  timestamp: number;
  mode: TestMode;
  duration: number;
}

export interface User {
  id: string;
  username: string;
  email: string;
  bestWpm: number;
  testsCompleted: number;
}

export interface RacePlayer {
  id: string;
  username: string;
  progress: number;
  wpm: number;
  isFinished: boolean;
  color: string;
}

export interface RaceRoom {
  id: string;
  players: RacePlayer[];
  text: string;
  isStarted: boolean;
  countdown: number;
}
