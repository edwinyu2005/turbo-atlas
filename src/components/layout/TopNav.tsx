import React, { useState } from 'react';
import {
  Globe2,
  Wrench,
  Flag,
  Swords,
  Trophy,
  Volume2,
  VolumeX,
  Settings,
  X,
} from 'lucide-react';
import { useProgress } from '../../context/ProgressContext';
import { DEEP_BRANDS } from '../../data/brands';
import { soundEngine } from '../../utils/soundEngine';

export type AppTab = 'atlas' | 'workshop' | 'arcade' | 'showdown' | 'garage';

interface TopNavProps {
  activeTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
  inSession?: boolean;
}

export const TopNav: React.FC<TopNavProps> = ({
  activeTab,
  onSelectTab,
  inSession,
}) => {
  const {
    progress,
    rank,
    toggleSound,
    toggleVideos,
    toggleReadAloud,
    resetProgress,
  } = useProgress();
  const [settingsOpen, setSettingsOpen] = useState(false);

  const navItems: Array<{
    id: AppTab;
    label: string;
    icon: React.ReactNode;
    badge?: string;
  }> = [
    { id: 'atlas', label: 'World Atlas', icon: <Globe2 className="w-4 h-4" /> },
    {
      id: 'workshop',
      label: 'Mechanics Lab',
      icon: <Wrench className="w-4 h-4" />,
    },
    {
      id: 'arcade',
      label: 'Race & Drive',
      icon: <Flag className="w-4 h-4" />,
    },
    {
      id: 'showdown',
      label: 'Stat Showdown',
      icon: <Swords className="w-4 h-4" />,
    },
    {
      id: 'garage',
      label: 'Garage & Passport',
      icon: <Trophy className="w-4 h-4" />,
      badge: `${progress.unlockedCards.length}`,
    },
  ];

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(progress, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'turbo-atlas-progress.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-slate-950/90 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-2.5">
          {/* Logo */}
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onSelectTab('atlas');
            }}
            className="flex items-center gap-2.5 text-left cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-slate-950 font-black text-xl shadow-lg group-hover:scale-105 transition">
              🏎️
            </div>
            <div>
              <div className="font-display font-bold text-lg sm:text-xl leading-none text-white">
                Turbo <span className="text-amber-400">Atlas</span>
              </div>
              <div className="text-[11px] text-slate-400 font-semibold">
                World Cars, Trucks & Mechanics
              </div>
            </div>
          </button>

          {/* Main Tabs */}
          <nav className="flex flex-wrap items-center gap-1.5 order-3 lg:order-2 w-full lg:w-auto justify-center">
            {navItems.map((item) => {
              const isActive = !inSession && activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    onSelectTab(item.id);
                  }}
                  className={`px-3 sm:px-4 py-2 rounded-2xl text-xs sm:text-sm font-bold flex items-center gap-1.5 border transition cursor-pointer ${
                    isActive
                      ? 'bg-amber-400 text-slate-950 border-amber-300 shadow-md'
                      : 'bg-slate-900 text-slate-200 border-slate-700/80 hover:border-slate-500'
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                  {item.badge && Number(item.badge) > 0 && (
                    <span
                      className={`px-1.5 py-0.5 rounded-full text-[10px] font-extrabold ${
                        isActive
                          ? 'bg-slate-950 text-amber-300'
                          : 'bg-amber-400/20 text-amber-300'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* XP Pill + Sound + App Settings */}
          <div className="flex items-center gap-2 order-2 lg:order-3">
            <div className="hidden sm:flex items-center gap-2 bg-slate-900 border border-slate-700 rounded-2xl px-3 py-1.5">
              <span className="text-base">{rank.emoji}</span>
              <div className="leading-tight">
                <div className="text-[11px] font-extrabold text-amber-300">
                  {rank.title}
                </div>
                <div className="font-mono-tech text-[10px] text-slate-400">
                  {progress.xp} XP • {progress.completedBrands.length}/{DEEP_BRANDS.length} Brands
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={toggleSound}
              aria-label={progress.soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
              className="p-2.5 rounded-2xl bg-slate-900 border border-slate-700 text-slate-200 hover:border-slate-500 cursor-pointer"
            >
              {progress.soundEnabled ? (
                <Volume2 className="w-4 h-4 text-emerald-400" />
              ) : (
                <VolumeX className="w-4 h-4 text-rose-400" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setSettingsOpen(true)}
              aria-label="App Settings"
              className="p-2.5 rounded-2xl bg-slate-900 border border-slate-700 text-slate-200 hover:border-slate-500 cursor-pointer"
            >
              <Settings className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* App Settings Modal */}
      {settingsOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSettingsOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-slate-900 border border-slate-700 rounded-3xl p-6 space-y-4 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-xl font-bold text-white">
                ⚙️ App & Audio Settings
              </h3>
              <button
                type="button"
                onClick={() => setSettingsOpen(false)}
                className="p-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 text-sm">
              <label className="flex items-center justify-between p-3 rounded-2xl bg-slate-800/80 border border-slate-700 cursor-pointer">
                <span>
                  <strong className="block text-white">YouTube Video Clips</strong>
                  <span className="text-xs text-slate-400">
                    Toggle Action Theater embeds (off for offline road trips!)
                  </span>
                </span>
                <input
                  type="checkbox"
                  checked={progress.showVideos}
                  onChange={toggleVideos}
                  className="w-5 h-5 accent-amber-400"
                />
              </label>

              <label className="flex items-center justify-between p-3 rounded-2xl bg-slate-800/80 border border-slate-700 cursor-pointer">
                <span>
                  <strong className="block text-white">Engine & Horn Sound FX</strong>
                  <span className="text-xs text-slate-400">
                    Synthesized revs, air brakes & turbo flutter
                  </span>
                </span>
                <input
                  type="checkbox"
                  checked={progress.soundEnabled}
                  onChange={toggleSound}
                  className="w-5 h-5 accent-amber-400"
                />
              </label>

              <label className="flex items-center justify-between p-3 rounded-2xl bg-slate-800/80 border border-slate-700 cursor-pointer">
                <span>
                  <strong className="block text-white">Co-Pilot Read-Aloud Button</strong>
                  <span className="text-xs text-slate-400">
                    Show voice narration button inside sessions
                  </span>
                </span>
                <input
                  type="checkbox"
                  checked={progress.readAloudEnabled}
                  onChange={toggleReadAloud}
                  className="w-5 h-5 accent-amber-400"
                />
              </label>
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              <button
                type="button"
                onClick={handleExport}
                className="flex-1 py-2.5 px-3 rounded-xl bg-sky-500/20 border border-sky-400/50 text-sky-200 font-bold text-xs cursor-pointer hover:bg-sky-500/30"
              >
                Export Progress JSON
              </button>
              <button
                type="button"
                onClick={() => {
                  if (window.confirm('Reset all unlocked cards, badges, and XP?')) {
                    resetProgress();
                  }
                }}
                className="flex-1 py-2.5 px-3 rounded-xl bg-rose-500/20 border border-rose-400/50 text-rose-200 font-bold text-xs cursor-pointer hover:bg-rose-500/30"
              >
                Reset Progress
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
