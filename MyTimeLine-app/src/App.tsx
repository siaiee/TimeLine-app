import React from 'react';
import { ThemeProvider } from './components/providers/ThemeProvider';
import { Header } from './components/layout/Header';
import { Timeline } from './components/timeline/Timeline';
import { AddZoneButton } from './components/timeline/AddZoneButton';
import './styles/app.css';

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <div className="app-container">
        <div className="app-content">
          <Header />
          <div className="timeline-container">
            <Timeline />
            <AddZoneButton />
          </div>
        </div>
      </div>
    </ThemeProvider>
  );
};

export default App;