import React, { useState, useEffect } from 'react';
import { useAppStore } from './stores/useAppStore';
import Header from './components/Header';
import SettingsModal from './components/SettingsModal';
import SoloModeOptions from './components/SoloModeOptions';
import TypingTest from './components/TypingTest';
import RaceMode from './components/RaceMode';
import { Theme } from './types';

const themeClasses: Record<Theme, string> = {
  dark: 'bg-gray-950',
  light: 'bg-gray-100',
  neon: 'bg-purple-950',
  purple: 'bg-violet-950',
  ocean: 'bg-blue-950',
  forest: 'bg-green-950',
};

function App() {
  const { theme } = useAppStore();
  const [currentView, setCurrentView] = useState<'solo' | 'race'>('solo');
  const [showSettings, setShowSettings] = useState(false);

  useEffect(() => {
    document.documentElement.className = themeClasses[theme];
  }, [theme]);

  return (
    <div className={`min-h-screen ${themeClasses[theme]} transition-colors duration-300`}>
      <Header 
        currentView={currentView}
        setCurrentView={setCurrentView}
        setShowSettings={setShowSettings}
      />

      <main className="px-4 pb-12">
        {currentView === 'solo' ? (
          <>
            <SoloModeOptions />
            <TypingTest />
          </>
        ) : (
          <RaceMode />
        )}
      </main>

      <SettingsModal 
        isOpen={showSettings}
        onClose={() => setShowSettings(false)}
      />
    </div>
  );
}

export default App;
