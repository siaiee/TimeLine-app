import React from 'react';
import { formatDate } from '../../utils';
import { ThemeSelector } from '../theme/ThemeSelector';

export const Header: React.FC = () => {
  return (
    <header className="app-header">
      <div className="header-content">
        <div className="header-info">
          <h1 className="app-title">Мой таймлайн</h1>
          <p className="app-date">{formatDate()}</p>
        </div>
        <ThemeSelector />
      </div>
    </header>
  );
};