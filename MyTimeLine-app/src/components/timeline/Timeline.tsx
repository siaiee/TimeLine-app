import React, { useState, useEffect } from 'react';
import { useTimelineStore } from '../../stores';
import { getCurrentTime, timeToPercent } from '../../utils';
import { TimeLabels } from './TimeLabels';
import { BeakerView } from './BeakerView';
import { ZoneInfo } from './ZoneInfo';
import { EmptyState } from './EmptyState';
import type { TimeZone } from '../../types';

export const Timeline: React.FC = () => {
  const { zones } = useTimelineStore();
  const [currentTime, setCurrentTime] = useState(getCurrentTime());
  const [selectedZone, setSelectedZone] = useState<TimeZone | null>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(getCurrentTime());
    }, 60000);
    return () => clearInterval(interval);
  }, []);

  const currentPercent = timeToPercent(currentTime);

  return (
    <div className="timeline-wrapper">
      <TimeLabels />
      <BeakerView
        zones={zones}
        currentPercent={currentPercent}
        onZoneClick={setSelectedZone}
      />
      <div className="info-panel">
        {selectedZone ? (
          <ZoneInfo zone={selectedZone} onClose={() => setSelectedZone(null)} />
        ) : (
          <EmptyState />
        )}
      </div>
    </div>
  );
};