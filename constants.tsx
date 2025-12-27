
import { RideData } from './types';

export const MOCK_HOURLY_DATA: RideData[] = Array.from({ length: 24 }, (_, i) => ({
  hour: i,
  rides: Math.floor(Math.random() * 500) + (i > 7 && i < 10 || i > 16 && i < 20 ? 800 : 200),
  avgFare: 15 + Math.random() * 20,
  avgDistance: 5 + Math.random() * 10,
  weekday: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][Math.floor(Math.random() * 7)]
}));

export const WEEKDAY_DATA = [
  { day: 'Mon', rides: 4500 },
  { day: 'Tue', rides: 4200 },
  { day: 'Wed', rides: 4800 },
  { day: 'Thu', rides: 5100 },
  { day: 'Fri', rides: 7200 },
  { day: 'Sat', rides: 8500 },
  { day: 'Sun', rides: 6900 },
];

export const DISTANCE_BUCKETS = [
  { range: '0-2km', count: 1200 },
  { range: '2-5km', count: 3500 },
  { range: '5-10km', count: 2800 },
  { range: '10-20km', count: 1100 },
  { range: '20km+', count: 400 },
];
