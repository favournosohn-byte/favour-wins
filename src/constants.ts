import { Match } from './types';

export const MOCK_MATCHES: Match[] = [
  {
    id: '1',
    homeTeam: 'Arsenal',
    awayTeam: 'Manchester City',
    startTime: '2026-04-27T19:00:00Z',
    league: 'English Premier League',
    sport: 'Football',
    odds: { home: 2.45, draw: 3.40, away: 2.85 },
    isLive: true,
    score: '1 - 1',
    minute: "72'",
    aiScorePrediction: '2 - 1'
  },
  {
    id: '2',
    homeTeam: 'Real Madrid',
    awayTeam: 'Barcelona',
    startTime: '2026-04-27T20:00:00Z',
    league: 'La Liga',
    sport: 'Football',
    odds: { home: 1.95, draw: 3.60, away: 3.80 },
    isLive: false,
    aiScorePrediction: '2 - 2'
  },
  {
    id: '3',
    homeTeam: 'Bayern Munich',
    awayTeam: 'Dortmund',
    startTime: '2026-04-27T18:30:00Z',
    league: 'Bundesliga',
    sport: 'Football',
    odds: { home: 1.55, draw: 4.20, away: 5.50 },
    isLive: true,
    score: '3 - 0',
    minute: "45+2'",
    aiScorePrediction: '3 - 1'
  },
  {
    id: '4',
    homeTeam: 'Lakers',
    awayTeam: 'Warriors',
    startTime: '2026-04-28T02:00:00Z',
    league: 'NBA',
    sport: 'Basketball',
    odds: { home: 1.80, draw: 12.00, away: 2.10 },
    isLive: false,
    aiScorePrediction: '112 - 108'
  },
  {
    id: '5',
    homeTeam: 'Liverpool',
    awayTeam: 'Chelsea',
    startTime: '2026-04-28T19:45:00Z',
    league: 'English Premier League',
    sport: 'Football',
    odds: { home: 1.65, draw: 3.90, away: 4.80 },
    isLive: false,
    aiScorePrediction: '2 - 0'
  },
  {
    id: '6',
    homeTeam: 'Djokovic',
    awayTeam: 'Alcaraz',
    startTime: '2026-04-28T14:00:00Z',
    league: 'ATP Finals',
    sport: 'Tennis',
    odds: { home: 1.75, draw: 0, away: 2.15 },
    isLive: false
  },
  {
    id: '7',
    homeTeam: 'Celtics',
    awayTeam: 'Bucks',
    startTime: '2026-04-27T22:00:00Z',
    league: 'NBA',
    sport: 'Basketball',
    odds: { home: 1.50, draw: 15.00, away: 2.70 },
    isLive: true,
    score: '84 - 78',
    minute: 'Q3'
  }
];

export const CATEGORIES = [
  'Popular', 'Live Now', 'Upcoming', 'Virtuals', 'Jackpot'
];

export const SPORTS = [
  { name: 'Football', icon: '⚽' },
  { name: 'Basketball', icon: '🏀' },
  { name: 'Tennis', icon: '🎾' },
  { name: 'Ice Hockey', icon: '🏒' },
  { name: 'Cricket', icon: '🏏' }
];
