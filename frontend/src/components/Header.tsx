import React, { useState } from 'react';
import { Trophy, User, Settings, Play, Type, LogOut } from 'lucide-react';
import { useAppStore } from '../stores/useAppStore';
import LoginModal from './LoginModal';

interface HeaderProps {
  currentView: 'solo' | 'race';
  setCurrentView: (view: 'solo' | 'race') => void;
  setShowSettings: (show: boolean) => void;
}

const Header: React.FC<HeaderProps> = ({ currentView, setCurrentView, setShowSettings }) => {
  const { user, setUser } = useAppStore();
  const [showLogin, setShowLogin] = useState(false);

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <>
      <header className="w-full px-6 py-4 flex items-center justify-between border-b border-gray-800 bg-gray-900/50 backdrop-blur-sm">
        <div className="flex items-center gap-2">
          <Type className="w-8 h-8 text-purple-500" />
          <h1 className="text-2xl font-bold text-white">MonkeyRacer</h1>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={() => setCurrentView('solo')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
              currentView === 'solo' 
                ? 'bg-purple-600 text-white' 
                : 'text-gray-400 hover:text-white hover:bg-gray-800'
            }`}
          >
            <Play className="w-4 h-4" />
            Solo
          </button>
          <button
            onClick={() => setCurrentView('race')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
              currentView === 'race' 
                ? 'bg-purple-600 text-white' 
                : 'text-gray-400 hover:text-white hover:bg-gray-800'
            }`}
          >
            <Trophy className="w-4 h-4" />
            Race
          </button>
        </div>

        <div className="flex items-center gap-4">
          <button 
            onClick={() => setShowSettings(true)}
            className="p-2 text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg transition-colors"
          >
            <Settings className="w-6 h-6" />
          </button>
          {user ? (
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 px-4 py-2 bg-gray-800 rounded-lg">
                <User className="w-5 h-5 text-gray-400" />
                <span className="text-white">{user.username}</span>
              </div>
              <button
                onClick={handleLogout}
                className="p-2 text-gray-400 hover:text-red-400 hover:bg-gray-800 rounded-lg transition-colors"
              >
                <LogOut className="w-6 h-6" />
              </button>
            </div>
          ) : (
            <button
              onClick={() => setShowLogin(true)}
              className="px-6 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-semibold transition-colors"
            >
              Log In
            </button>
          )}
        </div>
      </header>
      <LoginModal isOpen={showLogin} onClose={() => setShowLogin(false)} />
    </>
  );
};

export default Header;
