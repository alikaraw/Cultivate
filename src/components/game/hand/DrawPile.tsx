import type { Ref } from 'react';
import { cardBackSrc } from './cards';
import './DrawPile.css';

type DrawPileProps = {
  count: number;
  pileRef: Ref<HTMLDivElement>;
};

export default function DrawPile({ count, pileRef }: DrawPileProps) {
  const shown = Math.min(count, 3);

  return (
    <div className="DrawPile" ref={pileRef}>
      {shown === 0 ? (
        <div className="DrawPileEmpty" />
      ) : (
        Array.from({ length: shown }, (_, index) => {
          const depth = shown - 1 - index;
          return (
            <img
              key={depth}
              className="DrawPileCard"
              src={cardBackSrc}
              alt=""
              draggable={false}
              style={{ transform: `translate(${depth * 4}px, ${depth * 4}px)` }}
            />
          );
        })
      )}
    </div>
  );
}
