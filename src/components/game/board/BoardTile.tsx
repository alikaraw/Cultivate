import './BoardTile.css';
import { useMemo } from 'react';
import type { ItemSize } from '../../../data/themes/boardThemes';
import type { MeepleType } from '../../../data/meeples';
import Meeple from '../meeples/Meeple';

type BoardTileProps = {
    tileRotation?: 'Left' | 'Right';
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
    selected?: boolean;
    onSelect?: () => void;
};

const createRandomOffset = (maxShift: number = 3, maxRotate: number = 1) => {
    const randomX = Math.floor(Math.random() * (maxShift * 2 + 1)) - maxShift;
    const randomY = Math.floor(Math.random() * (maxShift * 2 + 1)) - maxShift;
    const randomRotate = (Math.random() * (maxRotate * 2)) - maxRotate;

    return {
        transform: `translate(${randomX}px, ${randomY}px) rotate(${randomRotate.toFixed(2)}deg)`,
    };
};

const scaleClass = (axis: 'Width' | 'Height', size: ItemSize) =>
    `${axis}${size.charAt(0).toUpperCase()}${size.slice(1)}`;

const itemClass = (slot: string, width: ItemSize, height: ItemSize) =>
    `TileItem ${slot} ${scaleClass('Width', width)} ${scaleClass('Height', height)}`;

export default function BoardTile({
    tileRotation,
    fill,
    fillColor,
    outline,
    exit,
    item1,
    item1Width,
    item1Height,
    item2,
    item2Width,
    item2Height,
    item3,
    item3Width,
    item3Height,
    item4,
    item4Width,
    item4Height,
    logo,
    meeple,
    selected = false,
    onSelect,
}: BoardTileProps) {
    const fillStyle = useMemo(() => createRandomOffset(2.5, 1), []);
    const item1Style = useMemo(() => createRandomOffset(1, 1), []);
    const item2Style = useMemo(() => createRandomOffset(1, 1), []);
    const item3Style = useMemo(() => createRandomOffset(1, 1), []);
    const item4Style = useMemo(() => createRandomOffset(1, 1), []);
    const outlineStyle = useMemo(() => createRandomOffset(1, 0.5), []);

    return (
        <button
            type="button"
            className={`BoardTileWrapper ${tileRotation ?? ''} ${selected ? 'Selected' : ''}`}
            aria-pressed={selected}
            onClick={onSelect}
        >
            <div
                className="RoomFill"
                style={{
                    ...fillStyle,
                    backgroundColor: fillColor,
                    WebkitMaskImage: `url(${fill})`,
                    maskImage: `url(${fill})`,
                    maskRepeat: 'no-repeat',
                    maskPosition: 'center',
                    maskSize: 'contain',
                }}
            />

            <img className={itemClass('Item1', item1Width, item1Height)} src={item1} alt="Item 1" style={item1Style} />
            <img className={itemClass('Item2', item2Width, item2Height)} src={item2} alt="Item 2" style={item2Style} />
            <img className={itemClass('Item3', item3Width, item3Height)} src={item3} alt="Item 3" style={item3Style} />
            {item4 && item4Width && item4Height && (
                <img className={itemClass('Item4', item4Width, item4Height)} src={item4} alt="Item 4" style={item4Style} />
            )}
            {logo && <img className="RoomLogo" src={logo} alt="Room logo" />}
            {meeple && (
                <div className="RoomMeeple" aria-label={meeple}>
                    <Meeple type={meeple} />
                </div>
            )}

            <img className="Stairs" src={exit} alt="Stairs" />
            <img
                className='RoomOutline'
                src={outline}
                alt="Room Outline"
                style={outlineStyle}
            />
        </button>
    );
}
