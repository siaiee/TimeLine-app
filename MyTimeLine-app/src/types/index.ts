export type Theme = 'sakura' | 'cloud' | 'minimal';

export interface TimeZone {
  id: string;
  title: string;
  startTime: string;
  endTime: string;
  color: string;
  notes: string;
}

export interface ColorOption {
  value: string;
  label: string;
}