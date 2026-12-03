import type { MeepleType } from '../../../data/meeples';
import Meeple from '../meeples/Meeple';
import './MiniBoard.css';

const CELLS = Array.from({ length: 16 }, (_, index) => `cell-${index}`);

type MiniBoardProps = {
  occupants: Partial<Record<string, MeepleType>>;
};

export default function MiniBoard({ occupants }: MiniBoardProps) {
  return (
    <div className="MiniBoardWrapper" aria-hidden="true">
      {CELLS.map((id, index) => {
        const meeple = occupants[id];
        const row = Math.floor(index / 4);
        const col = index % 4;
        const className = [
          'MiniCell',
          !meeple && row === 3 ? 'isLast' : '',
          row === 0 && col === 0 ? 'isTopLeft' : '',
          row === 0 && col === 3 ? 'isTopRight' : '',
          row === 3 && col === 0 ? 'isBottomLeft' : '',
          row === 3 && col === 3 ? 'isBottomRight' : '',
        ].filter(Boolean).join(' ');

        return (
          <div key={id} className={className}>
            {meeple && (
              <div className="MiniMeepleWrapper">
                <Meeple type={meeple} />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
