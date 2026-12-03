import { useRef, useState, type CSSProperties, type PointerEvent, type Ref } from 'react';
import HandCard from './HandCard';
import { cardFaceSrc, type PlayerCard } from './cards';
import './Hand.css';

type DragState = {
  card: PlayerCard;
  x: number;
  y: number;
  width: number;
  height: number;
  offsetX: number;
  offsetY: number;
};

type HandProps = {
  cards: PlayerCard[];
  onPlay: (card: PlayerCard) => void;
  handRef: Ref<HTMLDivElement>;
};

function archStyle(index: number, count: number): CSSProperties {
  const mid = (count - 1) / 2;
  const offset = index - mid;
  return {
    '--tilt': `${offset * 8}deg`,
    '--drop': `${Math.abs(offset) * 0.9}rem`,
    '--z': String(count - Math.round(Math.abs(offset))),
  } as CSSProperties;
}

const PLAY_DROP = '[data-drop="play"]';

export default function Hand({ cards, onPlay, handRef }: HandProps) {
  const dragRef = useRef<DragState | null>(null);
  const [drag, setDrag] = useState<DragState | null>(null);

  const setDragState = (next: DragState | null) => {
    dragRef.current = next;
    setDrag(next);
  };

  const startDrag = (card: PlayerCard, event: PointerEvent<HTMLButtonElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.setPointerCapture(event.pointerId);
    setDragState({
      card,
      x: event.clientX,
      y: event.clientY,
      width: rect.width,
      height: rect.height,
      offsetX: event.clientX - rect.left,
      offsetY: event.clientY - rect.top,
    });
  };

  const moveDrag = (event: PointerEvent<HTMLButtonElement>) => {
    const current = dragRef.current;
    if (!current) return;
    setDragState({
      ...current,
      x: event.clientX,
      y: event.clientY,
    });
  };

  const finishDrag = (clientX: number, clientY: number, play: boolean) => {
    const current = dragRef.current;
    if (!current) return;
    setDragState(null);
    if (!play) return;
    const hit = document.elementFromPoint(clientX, clientY);
    if (hit?.closest(PLAY_DROP)) onPlay(current.card);
  };

  const endDrag = (event: PointerEvent<HTMLButtonElement>) => {
    finishDrag(event.clientX, event.clientY, true);
  };

  const cancelDrag = () => {
    finishDrag(0, 0, false);
  };

  return (
    <div className="Hand" ref={handRef}>
      {cards.map((card, index) => (
        <HandCard
          key={card.id}
          card={card}
          style={archStyle(index, cards.length)}
          dimmed={drag?.card.id === card.id}
          onPointerDown={(event) => startDrag(card, event)}
          onPointerMove={moveDrag}
          onPointerUp={endDrag}
          onPointerCancel={cancelDrag}
        />
      ))}
      {drag && (
        <div
          className="HandCardDrag"
          style={{
            width: drag.width,
            height: drag.height,
            left: drag.x - drag.offsetX,
            top: drag.y - drag.offsetY,
          }}
        >
          <img src={cardFaceSrc[drag.card.kind]} alt="" />
        </div>
      )}
    </div>
  );
}
