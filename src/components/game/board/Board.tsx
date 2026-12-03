import './Board.css';
import { useMemo, useState } from 'react';
import {
  boardThemes,
  resolveSlot,
  themeSrc,
  type BoardThemeId,
  type ItemSize,
} from '../../../data/themes/boardThemes';
import {
  MeepleColorMap,
  meepleLogoSrc,
  type MeepleType,
  type SpecialMeepleType,
} from '../../../data/meeples';
import BoardTile from './BoardTile';

type Cell = {
  id: string;
  row: number;
  col: number;
  tileRotation: 'Left' | 'Right';
  fill: string;
  fillColor: string;
  outline: string;
  exit: string;
  item1: string;
  item1Width: ItemSize;
  item1Height: ItemSize;
  item2: string;
  item2Width: ItemSize;
  item2Height: ItemSize;
  item3: string;
  item3Width: ItemSize;
  item3Height: ItemSize;
  item4?: string;
  item4Width?: ItemSize;
  item4Height?: ItemSize;
  logo?: string;
  meeple?: MeepleType;
};

type BoardProps = {
  themeId?: BoardThemeId;
  lastFourRows?: SpecialMeepleType[];
  occupants?: Partial<Record<string, MeepleType>>;
};

const DEFAULT_LAST_ROW: SpecialMeepleType[] = ['Activist', 'Drifter', 'Academic', 'Politician'];
const EMPTY_OCCUPANTS: Partial<Record<string, MeepleType>> = {};

export default function Board({
  themeId = 'default',
  lastFourRows = DEFAULT_LAST_ROW,
  occupants = EMPTY_OCCUPANTS,
}: BoardProps) {
  const theme = boardThemes[themeId];
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const toggleRoom = (id: string) => {
    setSelectedIds((current) =>
      current.includes(id) ? current.filter((roomId) => roomId !== id) : [...current, id],
    );
  };

  const cells = useMemo(() => {
    return Array.from({ length: 16 }, (_, i) => {
      const row = Math.floor(i / 4);
      const col = i % 4;
      const tileRotation = col % 2 === 0 ? 'Right' : 'Left';
      const id = `cell-${i}`;
      const base = {
        id,
        row,
        col,
        tileRotation,
        fill: themeSrc(themeId, theme.fill),
        outline: themeSrc(themeId, theme.outline),
        exit: themeSrc(themeId, theme.exit),
      };

      if (row !== 3) {
        const item1 = resolveSlot(themeId, theme.normalRoom.item1);
        const item2 = resolveSlot(themeId, theme.normalRoom.item2);
        const item3 = resolveSlot(themeId, theme.normalRoom.item3);

        return {
          ...base,
          fillColor: theme.fillColor,
          item1: item1.src,
          item1Width: item1.width,
          item1Height: item1.height,
          item2: item2.src,
          item2Width: item2.width,
          item2Height: item2.height,
          item3: item3.src,
          item3Width: item3.width,
          item3Height: item3.height,
        } satisfies Cell;
      }

      const meepleType = lastFourRows[col];
      const special = theme.specialRoom[meepleType];
      const item1 = resolveSlot(themeId, special.item1);
      const item2 = resolveSlot(themeId, special.item2);
      const item3 = resolveSlot(themeId, special.item3);
      const item4 = resolveSlot(themeId, special.item4);

      return {
        ...base,
        fillColor: MeepleColorMap[meepleType],
        logo: meepleLogoSrc(meepleType),
        item1: item1.src,
        item1Width: item1.width,
        item1Height: item1.height,
        item2: item2.src,
        item2Width: item2.width,
        item2Height: item2.height,
        item3: item3.src,
        item3Width: item3.width,
        item3Height: item3.height,
        item4: item4.src,
        item4Width: item4.width,
        item4Height: item4.height,
      } satisfies Cell;
    });
  }, [themeId, theme, lastFourRows]);

  return (
    <div className='BoardWrapper'>
      <img
        className='BoardBase'
        src={themeSrc(themeId, theme.boardBackground)}
        alt="board"
      />

      <div className='BoardGrid'>
        {cells.map((cell) => (
          <div key={cell.id} className='BoardCell'>
            <BoardTile
              tileRotation={cell.tileRotation}
              fill={cell.fill}
              fillColor={cell.fillColor}
              outline={cell.outline}
              exit={cell.exit}
              item1={cell.item1}
              item1Width={cell.item1Width}
              item1Height={cell.item1Height}
              item2={cell.item2}
              item2Width={cell.item2Width}
              item2Height={cell.item2Height}
              item3={cell.item3}
              item3Width={cell.item3Width}
              item3Height={cell.item3Height}
              item4={cell.item4}
              item4Width={cell.item4Width}
              item4Height={cell.item4Height}
              logo={cell.logo}
              meeple={occupants[cell.id]}
              selected={selectedIds.includes(cell.id)}
              onSelect={() => toggleRoom(cell.id)}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
