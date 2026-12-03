import PlayerCard from './PlayerCard';
import type { PlayerSummary } from './players';
import './PlayersPanel.css';

type PlayersPanelProps = {
  players: PlayerSummary[];
};

export default function PlayersPanel({ players }: PlayersPanelProps) {
  return (
    <div className="PlayersPanelWrapper">
      {players.slice(0, 5).map((player) => (
        <PlayerCard key={player.id} player={player} />
      ))}
    </div>
  );
}
