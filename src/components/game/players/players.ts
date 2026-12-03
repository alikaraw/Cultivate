import type { GameCharacterId } from './characters';
import type { MeepleType } from '../../../data/meeples';

export type PlayerSummary = {
  id: string;
  name: string;
  character: GameCharacterId;
  points: number;
  meeples: number;
  occupants: Partial<Record<string, MeepleType>>;
};

export const DEMO_PLAYERS: PlayerSummary[] = [
  {
    id: 'player-1',
    name: 'Ali',
    character: 'scientist',
    points: 4,
    meeples: 13,
    occupants: {
      'cell-0': 'Scientist',
      'cell-1': 'Youth',
      'cell-5': 'Celebrity',
    },
  },
  {
    id: 'player-2',
    name: 'Guest 2',
    character: 'academic',
    points: 6,
    meeples: 12,
    occupants: {
      'cell-2': 'Academic',
      'cell-3': 'Activist',
      'cell-6': 'Drifter',
      'cell-7': 'Politician',
    },
  },
  {
    id: 'player-3',
    name: 'Guest 3',
    character: 'politician',
    points: 2,
    meeples: 14,
    occupants: {
      'cell-8': 'Celebrity',
      'cell-9': 'Investigator',
    },
  },
  {
    id: 'player-4',
    name: 'Guest 4',
    character: 'activist',
    points: 9,
    meeples: 11,
    occupants: {
      'cell-10': 'Youth',
      'cell-11': 'Scientist',
      'cell-14': 'Activist',
    },
  },
  {
    id: 'player-5',
    name: 'Guest 5',
    character: 'drifter',
    points: 1,
    meeples: 10,
    occupants: {
      'cell-4': 'Drifter',
      'cell-12': 'Investigator',
      'cell-13': 'Politician',
      'cell-15': 'Academic',
    },
  },
];
