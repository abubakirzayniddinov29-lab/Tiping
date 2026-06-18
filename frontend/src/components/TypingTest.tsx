import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useAppStore } from '../stores/useAppStore';
import { generateWords, getRandomQuote } from '../utils/words';
import { TestResult } from '../types';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler } from 'chart.js';
import { Line } from 'react-chartjs-2';
import { RefreshCw, Trophy, Clock, Type, Quote, CheckCircle2, XCircle, Play, Settings } from 'lucide-react';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler);

const TypingTest = () => {
  const { 
    theme, caretStyle, soundEnabled, language, testMode, 
    timeOption, wordOption, addTestResult, user, setUser 
  } = useAppStore();

  const [fullText, setFullText] = useState('');
  const [input, setInput] = useState('');
  const [totalErrors, setTotalErrors] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [wpmHistory, setWpmHistory] = useState<{ time: number; wpm: number }[]>([]);
  const [result, setResult] = useState<TestResult | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const startRef = useRef<number>(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const errorsRef = useRef(0);

  const initTest = useCallback(() => {
    let newText: string;
    if (testMode === 'quote') {
      const quote = getRandomQuote();
      newText = quote.text;
    } else if (testMode === 'zen') {
      newText = generateWords(100, language).join(' ');
    } else if (testMode === 'words') {
      newText = generateWords(wordOption, language).join(' ');
    } else {
      newText = generateWords(200, language).join(' ');
    }
    setFullText(newText);
    setInput('');
    setTotalErrors(0);
    errorsRef.current = 0;
    setTimeLeft(testMode === 'time' ? timeOption : 0);
    setIsActive(false);
    setIsFinished(false);
    setWpmHistory([]);
    setResult(null);
    setTimeout(() => inputRef.current?.focus(), 100);
  }, [testMode, timeOption, wordOption, language]);

  useEffect(() => {
    initTest();
  }, [initTest]);

  const calculateWpm = useCallback(() => {
    const timeElapsed = Math.max((Date.now() - startRef.current) / 1000, 1);
    const words = input.length / 5;
    return Math.round((words / timeElapsed) * 60);
  }, [input]);

  const endTest = useCallback(() => {
    setIsActive(false);
    setIsFinished(true);
    if (timerRef.current) clearInterval(timerRef.current);

    const timeElapsed = testMode === 'time' 
      ? timeOption 
      : Math.max((Date.now() - startRef.current) / 1000, 1);
    const accuracy = input.length > 0 
      ? Math.round(((input.length - totalErrors) / input.length) * 100) 
      : 100;
    const wpm = calculateWpm();

    const testResult: TestResult = {
      wpm,
      accuracy,
      errors: totalErrors,
      time: timeElapsed,
      timestamp: Date.now(),
      mode: testMode,
      duration: timeElapsed
    };
    setResult(testResult);
    addTestResult(testResult);

    if (user) {
      const updatedUser = {
        ...user,
        bestWpm: Math.max(user.bestWpm, wpm),
        testsCompleted: user.testsCompleted + 1
      };
      setUser(updatedUser);
    }
  }, [testMode, timeOption, totalErrors, calculateWpm, addTestResult, input, user, setUser]);

  useEffect(() => {
    if (isActive && testMode === 'time') {
      timerRef.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            endTest();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isActive, testMode, endTest]);

  useEffect(() => {
    if (isActive) {
      const interval = setInterval(() => {
        setWpmHistory(prev => [
          ...prev,
          { 
            time: Math.floor((Date.now() - startRef.current) / 1000), 
            wpm: calculateWpm() 
          }
        ]);
      }, 500);
      return () => clearInterval(interval);
    }
  }, [isActive, calculateWpm]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!isActive && !isFinished && e.key.length === 1) {
      setIsActive(true);
      startRef.current = Date.now();
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newInput = e.target.value;
    
    if (newInput.length > fullText.length) {
      return;
    }

    // Calculate errors: only count when a new character is wrong, not every mismatch
    if (newInput.length > input.length) {
      const idx = newInput.length - 1;
      if (newInput[idx] !== fullText[idx]) {
        errorsRef.current++;
        setTotalErrors(errorsRef.current);
      }
    }

    setInput(newInput);

    // Check if test is complete
    if ((testMode === 'words' || testMode === 'quote') && newInput === fullText) {
      endTest();
    }
  };

  const getCharClass = (index: number, char: string) => {
    if (index < input.length) {
      return input[index] === fullText[index] ? 'text-green-400' : 'text-red-400';
    } else if (index === input.length) {
      return 'relative';
    }
    return 'text-gray-500';
  };

  const chartData = {
    labels: wpmHistory.map(h => `${h.time}s`),
    datasets: [
      {
        label: 'WPM',
        data: wpmHistory.map(h => h.wpm),
        borderColor: '#8b5cf6',
        backgroundColor: 'rgba(139, 92, 246, 0.1)',
        fill: true,
        tension: 0.4,
      },
    ],
  };

  if (isFinished && result) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-5xl font-bold text-white flex items-center justify-center gap-2">
            {result.wpm} <span className="text-2xl text-gray-400">WPM</span>
          </h1>
          {user && (
            <div className="text-purple-400 font-semibold flex items-center justify-center gap-2">
              <Trophy className="w-6 h-6" />
              Best: {user.bestWpm} WPM
            </div>
          )}
          <div className="flex items-center justify-center gap-8 text-xl">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-6 h-6 text-green-400" />
              <span className="text-gray-300">{result.accuracy}% accuracy</span>
            </div>
            <div className="flex items-center gap-2">
              <XCircle className="w-6 h-6 text-red-400" />
              <span className="text-gray-300">{result.errors} errors</span>
            </div>
          </div>
        </div>

        <div className="w-full max-w-2xl h-64 bg-gray-900 rounded-xl p-4">
          <Line data={chartData} options={{ responsive: true, maintainAspectRatio: false }} />
        </div>

        <button 
          onClick={initTest}
          className="flex items-center gap-2 px-8 py-4 bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-xl font-semibold transition-colors"
        >
          <RefreshCw className="w-6 h-6" />
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-8" onClick={() => inputRef.current?.focus()}>
      <div className="flex items-center gap-4">
        {testMode === 'time' && (
          <div className="flex items-center gap-2 text-3xl font-mono text-white">
            <Clock className="w-8 h-8" />
            {timeLeft}
          </div>
        )}
        {isActive && (
          <div className="text-3xl font-mono text-purple-400">
            {calculateWpm()} WPM
          </div>
        )}
      </div>

      <div className="w-full max-w-4xl">
        <div className="text-2xl md:text-3xl leading-relaxed text-gray-300 font-mono select-none">
          {fullText.split('').map((char, index) => (
            <span key={index} className={getCharClass(index, char)}>
              {char}
              {index === input.length && (
                <span className={`absolute left-0 top-0 h-full w-0.5 bg-purple-500 ${caretStyle === 'blink' ? 'animate-pulse' : ''} ${caretStyle === 'block' ? 'w-6 bg-purple-500/30' : ''}`} />
              )}
            </span>
          ))}
        </div>
      </div>

      <input
        ref={inputRef}
        type="text"
        value={input}
        onChange={handleInputChange}
        onKeyDown={handleKeyDown}
        className="opacity-0 absolute -z-10"
        autoFocus
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="off"
        spellCheck="false"
      />

      <button 
        onClick={initTest}
        className="flex items-center gap-2 px-6 py-3 bg-gray-800 hover:bg-gray-700 text-gray-300 rounded-lg transition-colors"
      >
        <RefreshCw className="w-5 h-5" />
        Reset
      </button>
    </div>
  );
};

export default TypingTest;
