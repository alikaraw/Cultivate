import './BankItem.css';

export type InfoMode = 'specific' | 'vague' | 'none';

export interface BankItem {
    name: string;
    infoMode?: InfoMode;
    meepleSvg?: React.ReactNode;
}

export default function BankItem({
  name,
  infoMode = 'none',
  meepleSvg
}: BankItem) {
  return (
    <div className='BankItemWrapper'>
        <div className="MeepleAvatarWrapper">
            {meepleSvg}
            {infoMode === 'specific' && (
                <span className='MeepleCount'>6/12</span>
            )}
        </div>
        <p className="MeepleName">{name}</p>
        {infoMode === 'vague' && (
          <p className="meeple-details vague">Encrypted dossier. Details obscured...</p>
        )}
    </div>
  );
}
