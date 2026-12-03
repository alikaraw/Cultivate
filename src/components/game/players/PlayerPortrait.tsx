import { characterSrc, type GameCharacter } from './characters';
import './PlayerPortrait.css';

type PlayerPortraitProps = {
  character: GameCharacter;
};

export default function PlayerPortrait({ character }: PlayerPortraitProps) {
  return (
    <div className="PlayerPortraitWrapper">
      <img src={characterSrc(character.id)} alt={character.label} draggable={false} />
    </div>
  );
}
