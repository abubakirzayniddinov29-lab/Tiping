import React from 'react';
import { X, Palette, Type, Volume2, Globe } from 'lucide-react';
import { useAppStore } from '../stores/useAppStore';
import { Theme, CaretStyle, Language } from '../types';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose }) => {
  const {
    theme, setTheme,
    caretStyle, setCaretStyle,
    soundEnabled, setSoundEnabled,
    language, setLanguage
  } = useAppStore();

  if (!isOpen) return null;

  const themes: { value: Theme; label: string; color: string }[] = [
    { value: 'dark', label: 'Dark', color: 'bg-gray-900' },
    { value: 'light', label: 'Light', color: 'bg-white' },
    { value: 'neon', label: 'Neon', color: 'bg-purple-900' },
    { value: 'purple', label: 'Purple', color: 'bg-violet-900' },
    { value: 'ocean', label: 'Ocean', color: 'bg-blue-900' },
    { value: 'forest', label: 'Forest', color: 'bg-green-900' },
  ];

  const carets: { value: CaretStyle; label: string }[] = [
    { value: 'line', label: 'Line' },
    { value: 'block', label: 'Block' },
    { value: 'blink', label: 'Blink' },
  ];

  const languages: { value: Language; label: string }[] = [
    { value: 'en', label: 'English' },
    { value: 'uz', label: 'O\'zbekcha' },
  ];

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50" onClick={onClose}>
      <div 
        className="bg-gray-900 rounded-2xl p-8 w-full max-w-2xl max-h-[80vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-white">Settings</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-800 rounded-lg transition-colors">
            <X className="w-6 h-6 text-gray-400" />
          </button>
        </div>

        <div className="space-y-8">
          <section>
            <div className="flex items-center gap-3 mb-4">
              <Palette className="w-6 h-6 text-purple-400" />
              <h3 className="text-xl font-semibold text-white">Theme</h3>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {themes.map((t) => (
                <button
                  key={t.value}
                  onClick={() => setTheme(t.value)}
                  className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all ${
                    theme === t.value 
                      ? 'border-purple-500 bg-gray-800' 
                      : 'border-gray-800 hover:border-gray-700'
                  }`}
                >
                  <div className={`w-12 h-12 rounded-lg ${t.color} border-2 border-gray-700`} />
                  <span className="text-gray-300 font-medium">{t.label}</span>
                </button>
              ))}
            </div>
          </section>

          <section>
            <div className="flex items-center gap-3 mb-4">
              <Type className="w-6 h-6 text-purple-400" />
              <h3 className="text-xl font-semibold text-white">Caret Style</h3>
            </div>
            <div className="flex gap-3">
              {carets.map((c) => (
                <button
                  key={c.value}
                  onClick={() => setCaretStyle(c.value)}
                  className={`px-6 py-3 rounded-lg border-2 transition-all ${
                    caretStyle === c.value 
                      ? 'border-purple-500 bg-purple-600 text-white' 
                      : 'border-gray-800 text-gray-400 hover:border-gray-700'
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </section>

          <section>
            <div className="flex items-center gap-3 mb-4">
              <Volume2 className="w-6 h-6 text-purple-400" />
              <h3 className="text-xl font-semibold text-white">Sound</h3>
            </div>
            <button
              onClick={() => setSoundEnabled(!soundEnabled)}
              className={`w-full px-6 py-4 rounded-lg border-2 flex items-center justify-between transition-all ${
                soundEnabled 
                  ? 'border-green-500 bg-green-900/30' 
                  : 'border-gray-800 bg-gray-800'
              }`}
            >
              <span className="text-gray-300">Keyboard Sounds</span>
              <div className={`w-12 h-6 rounded-full transition-colors ${
                soundEnabled ? 'bg-green-500' : 'bg-gray-600'
              }`}>
                <div className={`w-5 h-5 bg-white rounded-full transition-transform ${
                  soundEnabled ? 'translate-x-6' : 'translate-x-0.5'
                }`} />
              </div>
            </button>
          </section>

          <section>
            <div className="flex items-center gap-3 mb-4">
              <Globe className="w-6 h-6 text-purple-400" />
              <h3 className="text-xl font-semibold text-white">Language</h3>
            </div>
            <div className="flex gap-3">
              {languages.map((l) => (
                <button
                  key={l.value}
                  onClick={() => setLanguage(l.value)}
                  className={`px-6 py-3 rounded-lg border-2 transition-all ${
                    language === l.value 
                      ? 'border-purple-500 bg-purple-600 text-white' 
                      : 'border-gray-800 text-gray-400 hover:border-gray-700'
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;
