import { useEffect, useRef, useState } from "react";
import "./Game.css";

import BankPanel from "../../components/game/bank/BankPanel";
import Board from "../../components/game/board/Board";
import DrawFlight, { type FlightBox } from "../../components/game/hand/DrawFlight";
import DrawPile from "../../components/game/hand/DrawPile";
import Hand from "../../components/game/hand/Hand";
import PlayPile from "../../components/game/hand/PlayPile";
import type { PlayerCard } from "../../components/game/hand/cards";
import PlayersPanel from "../../components/game/players/PlayersPanel";
import { DEMO_PLAYERS } from "../../components/game/players/players";

const STARTER_HAND: PlayerCard[] = [
  { id: "card-1", kind: "blank" },
  { id: "card-2", kind: "blank" },
  { id: "card-3", kind: "blank" },
  { id: "card-4", kind: "blank" },
  { id: "card-5", kind: "blank" },
];

const STARTER_DECK: PlayerCard[] = Array.from({ length: 12 }, (_, index) => ({
  id: `deck-${index + 1}`,
  kind: "blank",
}));

const FLIP_MS = 800;
const MOVE_MS = 460;

type Flight = {
  card: PlayerCard;
  flipped: boolean;
  moving: boolean;
  from: FlightBox;
  to: FlightBox;
};

export default function Game() {
  const [cards, setCards] = useState<PlayerCard[]>(STARTER_HAND);
  const [deck, setDeck] = useState<PlayerCard[]>(STARTER_DECK);
  const [flight, setFlight] = useState<Flight | null>(null);
  const deckRef = useRef(STARTER_DECK);
  const flightRef = useRef(false);
  const pileRef = useRef<HTMLDivElement>(null);
  const handRef = useRef<HTMLDivElement>(null);

  const playCard = (card: PlayerCard) => {
    setCards((current) => current.filter((item) => item.id !== card.id));
    if (flightRef.current || deckRef.current.length === 0) return;

    const [drawn, ...rest] = deckRef.current;
    const fromRect = pileRef.current?.getBoundingClientRect();
    const handRect = handRef.current?.getBoundingClientRect();
    if (!fromRect || !handRect || !drawn) return;

    deckRef.current = rest;
    setDeck(rest);
    flightRef.current = true;
    setFlight({
      card: drawn,
      flipped: false,
      moving: false,
      from: {
        left: fromRect.left,
        top: fromRect.top,
        width: fromRect.width,
        height: fromRect.height,
      },
      to: {
        left: handRect.left + handRect.width / 2 - fromRect.width / 2,
        top: handRect.top + handRect.height * 0.35,
        width: fromRect.width,
        height: fromRect.height,
      },
    });
  };

  useEffect(() => {
    if (!flight || flight.flipped) return;
    const frame = requestAnimationFrame(() => {
      setFlight((current) => current && { ...current, flipped: true });
    });
    return () => cancelAnimationFrame(frame);
  }, [flight]);

  useEffect(() => {
    if (!flight?.flipped || flight.moving) return;
    const timer = window.setTimeout(() => {
      setFlight((current) => current && { ...current, moving: true });
    }, FLIP_MS);
    return () => window.clearTimeout(timer);
  }, [flight]);

  useEffect(() => {
    if (!flight?.moving) return;
    const drawn = flight.card;
    const timer = window.setTimeout(() => {
      setCards((current) => [...current, drawn]);
      flightRef.current = false;
      setFlight(null);
    }, MOVE_MS);
    return () => window.clearTimeout(timer);
  }, [flight]);

  return (
    <div className="GameUIWrapper">
      <div className="CenterColumn">
        <Board occupants={{
          'cell-1': 'Activist',
          'cell-2': 'Drifter',
          'cell-3': 'Youth',
          'cell-4': 'Investigator',
          'cell-6': 'Celebrity',
          'cell-7': 'Politician',
          'cell-5': 'Academic',
          'cell-10': 'Scientist',
          'cell-14': 'Academic'
        }} />
        <Hand cards={cards} onPlay={playCard} handRef={handRef} />
      </div>
      <div className="LeftRail">
        <BankPanel />
        <div className="PileRow">
          <DrawPile count={deck.length} pileRef={pileRef} />
          <PlayPile />
        </div>
        <div className="SideActions">
          <button type="button" className="SideAction">Exchange meeples</button>
          <button type="button" className="SideAction">Discard cards</button>
        </div>
      </div>
      <div className="RightRail">
        <PlayersPanel players={DEMO_PLAYERS} />
      </div>
      {flight && (
        <DrawFlight
          card={flight.card}
          flipped={flight.flipped}
          moving={flight.moving}
          from={flight.from}
          to={flight.to}
        />
      )}
    </div>
  );
}
