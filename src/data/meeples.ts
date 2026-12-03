export type SpecialMeepleType =
  | 'Youth'
  | 'Drifter'
  | 'Activist'
  | 'Academic'
  | 'Scientist'
  | 'Politician'
  | 'Celebrity';

export type MeepleType = SpecialMeepleType | 'Investigator';

export const MeepleColorMap: Record<SpecialMeepleType, string> = {
  Youth: '#ED468E',
  Drifter: '#ED341E',
  Activist: '#38914D',
  Academic: '#0160E0',
  Scientist: '#FE9B14',
  Politician: '#9B5CB7',
  Celebrity: '#E3152B',
};

export const MeepleLogoMap: Record<SpecialMeepleType, string> = {
  Youth: 'Youth.svg',
  Drifter: 'Drifter.svg',
  Activist: 'Activist.svg',
  Academic: 'Academic.svg',
  Scientist: 'Scientist.svg',
  Politician: 'Politician.svg',
  Celebrity: 'Celebrity.svg',
};

export function meepleLogoSrc(type: SpecialMeepleType) {
  return `${import.meta.env.BASE_URL}assets/images/meepleLogos/${MeepleLogoMap[type]}`;
}
