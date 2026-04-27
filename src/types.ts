/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Odds {
  home: number;
  draw: number;
  away: number;
}

export interface Match {
  id: string;
  homeTeam: string;
  awayTeam: string;
  startTime: string;
  league: string;
  odds: Odds;
  sport: string;
  isLive?: boolean;
  score?: string;
  minute?: string;
  aiScorePrediction?: string;
}

export type Category = 'Popular' | 'Live Now' | 'Upcoming' | 'Leagues' | 'Virtuals';

export interface Bet {
  matchId: string;
  team: string; // '1', 'X', '2'
  odds: number;
  matchName: string;
}
