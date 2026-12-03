export type CardKind = 'blank';

export type PlayerCard = {
  id: string;
  kind: CardKind;
};

export const cardFaceSrc: Record<CardKind, string> = {
  blank: '/assets/images/face_card.png',
};

export const cardBackSrc = '/assets/images/back_card.png';