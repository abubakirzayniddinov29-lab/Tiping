import React from 'react';
import { Clock, Type, Quote, Infinity } from 'lucide-react';
import { useAppStore } from '../stores/useAppStore';
import { TestMode } from '../types';

const SoloModeOptions: React.FC = () => {
  const {
    testMode, setTestMode,
    timeOption, setTimeOption,
    wordOption, setWordOption
  } = useAppStore();

  const modes: { value: TestMode; label: string; icon: React.ReactNode }[] = [
    { value: 'time', label: 'Time', icon: <Clock className="w-5 h-5" /> },
    { value: 'words', label: 'Words', icon: <Type className="w-5 h-5" /> },
    { value: 'quote', label: 'Quote', icon: <Quote className="w-5 h-5" /> },
    { value: 'zen', label: 'Zen', icon: <Infinity className="w-5 h-5" /> },
  ];

  const timeOptions = [15, 30, 60, 120];
  const wordOptions = [10, 25, 50, 100];

  return (
    <div className="flex flex-col items-center gap-6 py-8">
      <div className="flex items-center gap-2 bg-gray-900 rounded-xl p-1">
        {modes.map((mode) => (
          <button
            key={mode.value}
            onClick={() => setTestMode(mode.value)}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg transition-all ${
              testMode === mode.value
                ? 'bg-purple-600 text-white shadow-lg'
                : 'text-gray-400 hover:text-white hover:bg-gray-800'
            }`}
          >
            {mode.icon}
            {mode.label}
          </button>
        ))}
      </div>

      {testMode === 'time' && (
        <div className="flex items-center gap-2">
          {timeOptions.map((t) => (
            <button
              key={t}
              onClick={() => setTimeOption(t)}
              className={`px-4 py-2 rounded-lg font-mono transition-all ${
                timeOption === t
                  ? 'bg-purple-600 text-white'
                  : 'text-gray-400 hover:text-white hover:bg-gray-800'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      )}

      {testMode === 'words' && (
        <div className="flex items-center gap-2">
          {wordOptions.map((w) => (
            <button
              key={w}
              onClick={() => setWordOption(w)}
              className={`px-4 py-2 rounded-lg font-mono transition-all ${
                wordOption === w
                  ? 'bg-purple-600 text-white'
                  : 'text-gray-400 hover:text-white hover:bg-gray-800'
              }`}
            >
              {w}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default SoloModeOptions;
