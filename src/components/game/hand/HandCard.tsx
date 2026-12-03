import type { CSSProperties, PointerEvent } from 'react';
import { cardFaceSrc, type PlayerCard } from './cards';
import './HandCard.css';

type HandCardProps = {
  card: PlayerCard;
  dimmed: boolean;
  style: CSSProperties;
  onPointerDown: (event: PointerEvent<HTMLButtonElement>) => void;
  onPointerMove: (event: PointerEvent<HTMLButtonElement>) => void;
  onPointerUp: (event: PointerEvent<HTMLButtonElement>) => void;
  onPointerCancel: () => void;
};

export default function HandCard({
  card,
  dimmed,
  style,
  onPointerDown,
  onPointerMove,
  onPointerUp,
  onPointerCancel,
}: HandCardProps) {
  return (
    <button
      type="button"
      className={`HandCard${dimmed ? ' isDragging' : ''}`}
      style={style}
      aria-label="Card"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerCancel}
    >
      <img src={cardFaceSrc[card.kind]} alt="" draggable={false} />
    </button>
  );
}
