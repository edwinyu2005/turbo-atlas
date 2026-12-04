import React, { useEffect, useState } from 'react';
import {
  Home,
  Compass,
  Flag,
  Wrench,
  Trophy,
  Volume2,
  VolumeX,
  Settings,
  Eye,
  X,
} from 'lucide-react';
import { useProgress } from '../../context/ProgressContext';
import { DEEP_BRANDS } from '../../data/brands';
import { soundEngine } from '../../utils/soundEngine';

export type AppTab = 'home' | 'explore' | 'play' | 'learn' | 'garage';

interface SidebarNavProps {
  activeTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
  inSession?: boolean;
}

export const SidebarNav: React.FC<SidebarNavProps> = ({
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
  const [visitCount, setVisitCount] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch('https://edwinyu2005.goatcounter.com/counter/TOTAL.json', {
      signal: controller.signal,
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { count?: unknown } | null) => {
        if (data && typeof data.count === 'string' && data.count.trim()) {
          setVisitCount(data.count.trim());
        }
      })
      .catch(() => {
        // Silently ignore if offline or public visitor counts are disabled in GoatCounter
      });
    return () => controller.abort();
  }, []);

  const navItems: Array<{
    id: AppTab;
    label: string;
    icon: React.ReactNode;
    badge?: number;
  }> = [
    { id: 'home', label: 'Home', icon: <Home className="w-5 h-5" /> },
    { id: 'explore', label: 'Explore', icon: <Compass className="w-5 h-5" /> },
    { id: 'play', label: 'Play', icon: <Flag className="w-5 h-5" /> },
    { id: 'learn', label: 'Learn', icon: <Wrench className="w-5 h-5" /> },
    {
      id: 'garage',
      label: 'Garage',
      icon: <Trophy className="w-5 h-5" />,
      badge: progress.unlockedCards.length,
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
      {/* Desktop / iPad Landscape Left Sidebar Rail */}
      <aside className="hidden md:flex md:flex-col md:justify-between md:w-48 lg:w-52 shrink-0 bg-[#211f1c] border-r border-[#3a3834] sticky top-0 h-screen select-none">
        <div className="p-3 space-y-4">
          {/* Compact Brand Emblem */}
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onSelectTab('home');
            }}
            className="w-full flex items-center gap-2.5 p-2 rounded-xl hover:bg-[#302e2b] text-left cursor-pointer transition"
          >
            <div className="w-9 h-9 rounded-xl bg-[#81b64c] border-b-2 border-[#5a8431] flex items-center justify-center text-lg shadow shrink-0">
              🏎️
            </div>
            <div className="min-w-0">
              <div className="font-display font-bold text-lg leading-none text-white">
                Turbo<span className="text-[#81b64c]">Atlas</span>
              </div>
              <div className="text-[11px] text-[#98948c] font-semibold mt-0.5 truncate">
                {DEEP_BRANDS.length} Makers
              </div>
            </div>
          </button>

          {/* 5 Primary Navigation Pillars */}
          <nav className="space-y-1">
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
                  className={`relative w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-bold transition cursor-pointer ${
                    isActive
                      ? 'bg-[#302e2b] text-white'
                      : 'text-[#c3c0b9] hover:bg-[#2a2825] hover:text-white'
                  }`}
                >
                  {isActive && (
                    <span className="absolute left-0 top-2 bottom-2 w-1 rounded-r bg-[#81b64c]" />
                  )}
                  <span className="flex items-center gap-3">
                    <span className={isActive ? 'text-[#81b64c]' : 'text-[#98948c]'}>
                      {item.icon}
                    </span>
                    <span>{item.label}</span>
                  </span>
                  {item.badge !== undefined && item.badge > 0 && (
                    <span className="px-1.5 py-0.5 rounded-md text-[11px] font-mono-tech font-bold bg-[#3c3a36] text-[#e6a82e]">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Rank + Audio + Settings Controls */}
        <div className="p-3 space-y-2 border-t border-[#3a3834]">
          <div className="flex items-center gap-2.5 bg-[#2a2825] border border-[#3f3d39] rounded-xl px-2.5 py-2">
            <span className="text-xl shrink-0">{rank.emoji}</span>
            <div className="min-w-0 leading-tight">
              <div className="text-xs font-bold text-[#e6a82e] truncate">
                {rank.title}
              </div>
              <div className="font-mono-tech text-[10px] text-[#98948c]">
                {progress.xp} XP • {progress.completedBrands.length}/{DEEP_BRANDS.length}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={toggleSound}
              aria-label={progress.soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
              className="flex-1 py-2 px-2.5 rounded-xl bg-[#2a2825] hover:bg-[#3c3a36] border border-[#3f3d39] text-xs font-bold text-[#c3c0b9] flex items-center justify-center gap-1.5 cursor-pointer transition"
            >
              {progress.soundEnabled ? (
                <Volume2 className="w-4 h-4 text-[#81b64c]" />
              ) : (
                <VolumeX className="w-4 h-4 text-[#d64545]" />
              )}
              <span>{progress.soundEnabled ? 'Sound' : 'Muted'}</span>
            </button>

            <button
              type="button"
              onClick={() => setSettingsOpen(true)}
              aria-label="App Settings"
              className="p-2 rounded-xl bg-[#2a2825] hover:bg-[#3c3a36] border border-[#3f3d39] text-[#c3c0b9] hover:text-white cursor-pointer transition"
            >
              <Settings className="w-4 h-4" />
            </button>
          </div>

          {visitCount !== null && (
            <div
              className="flex items-center justify-between px-2.5 py-1.5 rounded-xl bg-[#2a2825]/70 border border-[#3a3834] text-[11px] text-[#98948c]"
              title="Total site visits"
            >
              <span className="flex items-center gap-1.5 font-semibold">
                <Eye className="w-3.5 h-3.5 text-[#81b64c]" />
                Visits
              </span>
              <span className="font-mono-tech font-bold text-[#c3c0b9]">
                {visitCount}
              </span>
            </div>
          )}
        </div>
      </aside>

      {/* Mobile / Portrait Top Minimal Header */}
      <header className="md:hidden sticky top-0 z-40 bg-[#211f1c]/95 backdrop-blur-md border-b border-[#3a3834] px-3 py-2 flex items-center justify-between">
        <button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            onSelectTab('home');
          }}
          className="flex items-center gap-2 text-left cursor-pointer"
        >
          <div className="w-8 h-8 rounded-lg bg-[#81b64c] border-b-2 border-[#5a8431] flex items-center justify-center text-base">
            🏎️
          </div>
          <span className="font-display font-bold text-base text-white">
            Turbo<span className="text-[#81b64c]">Atlas</span>
          </span>
        </button>

        <div className="flex items-center gap-1.5">
          <div className="px-2.5 py-1 rounded-lg bg-[#2a2825] border border-[#3f3d39] font-mono-tech text-[11px] font-bold text-[#e6a82e]">
            {rank.emoji} {progress.completedBrands.length}/{DEEP_BRANDS.length}
          </div>
          <button
            type="button"
            onClick={toggleSound}
            aria-label={progress.soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
            className="p-2 rounded-lg bg-[#2a2825] border border-[#3f3d39] cursor-pointer"
          >
            {progress.soundEnabled ? (
              <Volume2 className="w-4 h-4 text-[#81b64c]" />
            ) : (
              <VolumeX className="w-4 h-4 text-[#d64545]" />
            )}
          </button>
          <button
            type="button"
            onClick={() => setSettingsOpen(true)}
            aria-label="App Settings"
            className="p-2 rounded-lg bg-[#2a2825] border border-[#3f3d39] text-[#c3c0b9] cursor-pointer"
          >
            <Settings className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Mobile / Portrait Bottom 5-Icon Navigation Dock */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#211f1c]/95 backdrop-blur-md border-t border-[#3a3834] px-1 py-1 grid grid-cols-5 gap-1">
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
              className={`relative flex flex-col items-center justify-center py-1.5 rounded-xl text-[11px] font-bold cursor-pointer transition ${
                isActive ? 'text-white bg-[#302e2b]' : 'text-[#98948c]'
              }`}
            >
              <span className={isActive ? 'text-[#81b64c]' : ''}>{item.icon}</span>
              <span className="mt-0.5">{item.label}</span>
              {item.badge !== undefined && item.badge > 0 && (
                <span className="absolute top-1 right-2.5 px-1 rounded text-[9px] font-mono-tech font-bold bg-[#3c3a36] text-[#e6a82e]">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Settings Modal */}
      {settingsOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSettingsOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-[#302e2b] border border-[#3f3d39] rounded-2xl p-6 space-y-4 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-xl font-bold text-white">
                ⚙️ Settings & Progress
              </h3>
              <button
                type="button"
                onClick={() => setSettingsOpen(false)}
                className="p-2 rounded-xl bg-[#262421] text-[#c3c0b9] hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2.5 text-sm">
              <label className="flex items-center justify-between p-3 rounded-xl bg-[#262421] border border-[#3f3d39] cursor-pointer">
                <span>
                  <strong className="block text-white">YouTube Video Clips</strong>
                  <span className="text-xs text-[#98948c]">
                    Toggle Action Theater embeds (off for offline road trips)
                  </span>
                </span>
                <input
                  type="checkbox"
                  checked={progress.showVideos}
                  onChange={toggleVideos}
                  className="w-5 h-5 accent-[#81b64c]"
                />
              </label>

              <label className="flex items-center justify-between p-3 rounded-xl bg-[#262421] border border-[#3f3d39] cursor-pointer">
                <span>
                  <strong className="block text-white">Engine & Sound FX</strong>
                  <span className="text-xs text-[#98948c]">
                    Real engine audio clips, air brakes & clicks
                  </span>
                </span>
                <input
                  type="checkbox"
                  checked={progress.soundEnabled}
                  onChange={toggleSound}
                  className="w-5 h-5 accent-[#81b64c]"
                />
              </label>

              <label className="flex items-center justify-between p-3 rounded-xl bg-[#262421] border border-[#3f3d39] cursor-pointer">
                <span>
                  <strong className="block text-white">Co-Pilot Read-Aloud Button</strong>
                  <span className="text-xs text-[#98948c]">
                    Show voice narration button inside sessions
                  </span>
                </span>
                <input
                  type="checkbox"
                  checked={progress.readAloudEnabled}
                  onChange={toggleReadAloud}
                  className="w-5 h-5 accent-[#81b64c]"
                />
              </label>
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              <button
                type="button"
                onClick={handleExport}
                className="flex-1 py-2.5 px-3 rounded-xl chess-btn-neutral font-bold text-xs cursor-pointer"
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
                className="flex-1 py-2.5 px-3 rounded-xl bg-[#d64545]/20 border border-[#d64545]/50 text-[#f5b7b7] font-bold text-xs cursor-pointer hover:bg-[#d64545]/30"
              >
                Reset All Progress
              </button>
            </div>

            {visitCount !== null && (
              <div className="flex items-center justify-between pt-2 border-t border-[#3f3d39] text-xs text-[#98948c]">
                <span className="flex items-center gap-1.5 font-semibold">
                  <Eye className="w-3.5 h-3.5 text-[#81b64c]" />
                  Total Site Visits
                </span>
                <span className="font-mono-tech font-bold text-[#c3c0b9]">
                  {visitCount}
                </span>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};
