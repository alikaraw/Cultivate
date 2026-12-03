import type { CSSProperties } from 'react';
import { GAME_CHARACTERS } from './characters';
import MiniBoard from './MiniBoard';
import PlayerPortrait from './PlayerPortrait';
import type { PlayerSummary } from './players';
import './PlayerCard.css';

type PlayerCardProps = {
  player: PlayerSummary;
};

export default function PlayerCard({ player }: PlayerCardProps) {
  const character = GAME_CHARACTERS[player.character];

  return (
    <div
      className="PlayerCardWrapper"
      style={{
        '--player-surface': character.surface,
        '--player-surface-deep': character.surfaceDeep,
        '--player-ink': character.ink,
      } as CSSProperties}
    >
      <div className="PlayerHeaderWrapper">
        <p className="PlayerName">{player.name}</p>
        <p className="PlayerPoints">
          {player.points}
          <span>pts</span>
        </p>
        <p className="PlayerMeeples">
          {player.meeples}/16
          <span>meeples</span>
        </p>
      </div>
      <div className="PlayerBodyWrapper">
        <PlayerPortrait character={character} />
        <MiniBoard occupants={player.occupants} />
      </div>
    </div>
  );
}
