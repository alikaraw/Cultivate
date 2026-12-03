import { cardBackSrc, cardFaceSrc, type PlayerCard } from './cards';
import './DrawFlight.css';

export type FlightBox = {
  left: number;
  top: number;
  width: number;
  height: number;
};

type DrawFlightProps = {
  card: PlayerCard;
  flipped: boolean;
  moving: boolean;
  from: FlightBox;
  to: FlightBox;
};

export default function DrawFlight({ card, flipped, moving, from, to }: DrawFlightProps) {
  const spot = moving ? to : from;

  return (
    <div
      className={`DrawFlight${flipped ? ' isFlipped' : ''}${moving ? ' isMoving' : ''}`}
      style={{
        left: spot.left,
        top: spot.top,
        width: from.width,
        height: from.height,
      }}
    >
      <div className="DrawFlightSpin">
        <img className="DrawFlightBack" src={cardBackSrc} alt="" />
        <img className="DrawFlightFace" src={cardFaceSrc[card.kind]} alt="" />
      </div>
    </div>
  );
}
