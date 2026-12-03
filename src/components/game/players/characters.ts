export type GameCharacterId =
  | 'scientist'
  | 'academic'
  | 'politician'
  | 'activist'
  | 'drifter';

export type GameCharacter = {
  id: GameCharacterId;
  label: string;
  file: string;
  color: string;
  surface: string;
  surfaceDeep: string;
  ink: string;
};

export const GAME_CHARACTERS: Record<GameCharacterId, GameCharacter> = {
  scientist: {
    id: 'scientist',
    label: 'Scientist',
    file: 'scientist.png',
    color: '#E6B325',
    surface: '#F8E7A8',
    surfaceDeep: '#F3D56A',
    ink: '#6B4E10',
  },
  academic: {
    id: 'academic',
    label: 'Academic',
    file: 'academic.png',
    color: '#3B82C4',
    surface: '#D3E6F8',
    surfaceDeep: '#A9CEF0',
    ink: '#1A3F66',
  },
  politician: {
    id: 'politician',
    label: 'Politician',
    file: 'politician.png',
    color: '#A06BC4',
    surface: '#EBD8F5',
    surfaceDeep: '#D4B4E8',
    ink: '#4E2A66',
  },
  activist: {
    id: 'activist',
    label: 'Activist',
    file: 'activist.png',
    color: '#5C9A3A',
    surface: '#D7EEC4',
    surfaceDeep: '#B7D99A',
    ink: '#2E531C',
  },
  drifter: {
    id: 'drifter',
    label: 'Drifter',
    file: 'drifter.png',
    color: '#E08A45',
    surface: '#F8D7BE',
    surfaceDeep: '#F0BE96',
    ink: '#6A3A16',
  },
};

export function characterSrc(id: GameCharacterId) {
  return `${import.meta.env.BASE_URL}assets/images/characters/${GAME_CHARACTERS[id].file}`;
}
