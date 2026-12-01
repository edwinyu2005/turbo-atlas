import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { UserProgress } from '../types/brand';
import { soundEngine } from '../utils/soundEngine';

const STORAGE_KEY = 'turbo_atlas_progress_v1';

export const DEFAULT_PROGRESS: UserProgress = {
  completedPitStops: {},
  completedBrands: [],
  unlockedCards: [],
  earnedBadges: [],
  wishlistBrands: [],
  xp: 0,
  showdownWins: 0,
  soundEnabled: true,
  readAloudEnabled: true,
  showVideos: true,
};

export interface DriverRank {
  title: string;
  emoji: string;
  minXp: number;
  nextXp: number | null;
}

export const DRIVER_RANKS: DriverRank[] = [
  { title: 'Rookie Spotter', emoji: '👀', minXp: 0, nextXp: 150 },
  { title: 'Pit Crew Pro', emoji: '🔧', minXp: 150, nextXp: 400 },
  { title: 'Track Test Driver', emoji: '🏎️', minXp: 400, nextXp: 800 },
  { title: 'Chief Mechanic', emoji: '⚙️', minXp: 800, nextXp: 1300 },
  { title: 'World Turbo Legend', emoji: '🏆', minXp: 1300, nextXp: null },
];

export function getDriverRank(xp: number): DriverRank {
  let current = DRIVER_RANKS[0];
  for (const r of DRIVER_RANKS) {
    if (xp >= r.minXp) current = r;
  }
  return current;
}

interface ProgressContextValue {
  progress: UserProgress;
  rank: DriverRank;
  markPitStopDone: (brandId: string, stopIndex: number) => void;
  completeBrandSession: (
    brandId: string,
    cardIds: string[],
    badgeId: string
  ) => void;
  toggleWishlist: (brandId: string) => void;
  recordShowdownWin: () => void;
  addBonusXp: (amount: number) => void;
  toggleSound: () => void;
  toggleReadAloud: () => void;
  toggleVideos: () => void;
  resetProgress: () => void;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

function loadStoredProgress(): UserProgress {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    return { ...DEFAULT_PROGRESS, ...parsed };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export const ProgressProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [progress, setProgress] = useState<UserProgress>(loadStoredProgress);

  useEffect(() => {
    soundEngine.setEnabled(progress.soundEnabled);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // ignore storage quota issues
    }
  }, [progress]);

  const markPitStopDone = (brandId: string, stopIndex: number) => {
    setProgress((prev) => {
      const existing = prev.completedPitStops[brandId] ?? [];
      if (existing.includes(stopIndex)) return prev;
      return {
        ...prev,
        completedPitStops: {
          ...prev.completedPitStops,
          [brandId]: [...existing, stopIndex],
        },
        xp: prev.xp + 20,
      };
    });
  };

  const completeBrandSession = (
    brandId: string,
    cardIds: string[],
    badgeId: string
  ) => {
    setProgress((prev) => {
      const alreadyDone = prev.completedBrands.includes(brandId);
      const nextBrands = alreadyDone
        ? prev.completedBrands
        : [...prev.completedBrands, brandId];
      const nextCards = Array.from(new Set([...prev.unlockedCards, ...cardIds]));
      const nextBadges = Array.from(new Set([...prev.earnedBadges, badgeId]));
      return {
        ...prev,
        completedBrands: nextBrands,
        unlockedCards: nextCards,
        earnedBadges: nextBadges,
        xp: prev.xp + (alreadyDone ? 25 : 120),
      };
    });
  };

  const toggleWishlist = (brandId: string) => {
    setProgress((prev) => {
      const exists = prev.wishlistBrands.includes(brandId);
      return {
        ...prev,
        wishlistBrands: exists
          ? prev.wishlistBrands.filter((id) => id !== brandId)
          : [...prev.wishlistBrands, brandId],
      };
    });
  };

  const recordShowdownWin = () => {
    setProgress((prev) => ({
      ...prev,
      showdownWins: prev.showdownWins + 1,
      xp: prev.xp + 60,
    }));
  };

  const addBonusXp = (amount: number) => {
    if (amount <= 0) return;
    setProgress((prev) => ({
      ...prev,
      xp: prev.xp + amount,
    }));
  };

  const toggleSound = () => {
    setProgress((prev) => ({ ...prev, soundEnabled: !prev.soundEnabled }));
  };

  const toggleReadAloud = () => {
    setProgress((prev) => ({
      ...prev,
      readAloudEnabled: !prev.readAloudEnabled,
    }));
  };

  const toggleVideos = () => {
    setProgress((prev) => ({ ...prev, showVideos: !prev.showVideos }));
  };

  const resetProgress = () => {
    setProgress(DEFAULT_PROGRESS);
  };

  const rank = useMemo(() => getDriverRank(progress.xp), [progress.xp]);

  return (
    <ProgressContext.Provider
      value={{
        progress,
        rank,
        markPitStopDone,
        completeBrandSession,
        toggleWishlist,
        recordShowdownWin,
        addBonusXp,
        toggleSound,
        toggleReadAloud,
        toggleVideos,
        resetProgress,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
};

export function useProgress(): ProgressContextValue {
  const ctx = useContext(ProgressContext);
  if (!ctx) {
    throw new Error('useProgress must be used inside ProgressProvider');
  }
  return ctx;
}
