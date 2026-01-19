import React from 'react';
import type { Theme } from '../../types';
import { useThemeStore } from '../../stores';

export const ThemeSelector: React.FC = () => {
  const { theme, setTheme } = useThemeStore();

  const themes: { name: Theme; emoji: string; label: string }[] = [
    { name: 'sakura', emoji: '🌸', label: 'Сакура' },
    { name: 'cloud', emoji: '☁️', label: 'Облака' },
    { name: 'minimal', emoji: '⚪', label: 'Минимал' },
  ];

  return (
    <div className="theme-selector-compact">
      {themes.map((t) => (
        <button
          key={t.name}
          onClick={() => setTheme(t.name)}
          className={`theme-button-compact ${theme === t.name ? 'active' : ''}`}
          aria-label={t.label}
        >
          {t.emoji}
        </button>
      ))}
    </div>
  );
};