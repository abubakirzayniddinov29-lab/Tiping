import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Theme, CaretStyle, TestMode, Language, TestResult, User } from '../types';

interface AppState {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  caretStyle: CaretStyle;
  setCaretStyle: (style: CaretStyle) => void;
  soundEnabled: boolean;
  setSoundEnabled: (enabled: boolean) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  testMode: TestMode;
  setTestMode: (mode: TestMode) => void;
  timeOption: number;
  setTimeOption: (time: number) => void;
  wordOption: number;
  setWordOption: (words: number) => void;
  testHistory: TestResult[];
  addTestResult: (result: TestResult) => void;
  user: User | null;
  setUser: (user: User | null) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      theme: 'dark',
      setTheme: (theme) => set({ theme }),
      caretStyle: 'line',
      setCaretStyle: (style) => set({ caretStyle: style }),
      soundEnabled: false,
      setSoundEnabled: (enabled) => set({ soundEnabled: enabled }),
      language: 'en',
      setLanguage: (lang) => set({ language: lang }),
      testMode: 'time',
      setTestMode: (mode) => set({ testMode: mode }),
      timeOption: 30,
      setTimeOption: (time) => set({ timeOption: time }),
      wordOption: 50,
      setWordOption: (words) => set({ wordOption: words }),
      testHistory: [],
      addTestResult: (result) => set((state) => ({ 
        testHistory: [...state.testHistory, result].slice(-50) 
      })),
      user: null,
      setUser: (user) => set({ user }),
    }),
    {
      name: 'typing-app-storage',
    }
  )
);
