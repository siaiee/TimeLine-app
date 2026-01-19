//хранение зон и тем
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Theme, TimeZone } from '../types/index';

interface ThemeStore {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

interface TimelineStore {
  zones: TimeZone[];
  addZone: (zone: TimeZone) => void;
  updateZone: (id: string, updates: Partial<TimeZone>) => void;
  deleteZone: (id: string) => void;
}

export const useThemeStore = create<ThemeStore>()(
  persist(
    (set) => ({
      theme: 'sakura',
      setTheme: (theme) => set({ theme }),
    }),
    { name: 'theme-storage' }
  )
);

export const useTimelineStore = create<TimelineStore>()(
  persist(
    (set) => ({
      zones: [],
      addZone: (zone) =>
        set((state) => ({
          zones: [...state.zones, zone].sort(
            (a, b) => a.startTime.localeCompare(b.startTime)
          ),
        })),
      updateZone: (id, updates) =>
        set((state) => ({
          zones: state.zones
            .map((z) => (z.id === id ? { ...z, ...updates } : z))
            .sort((a, b) => a.startTime.localeCompare(b.startTime)),
        })),
      deleteZone: (id) =>
        set((state) => ({ zones: state.zones.filter((z) => z.id !== id) })),
    }),
    { name: 'timeline-storage' }
  )
);