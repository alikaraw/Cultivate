import './BankPanel.css';

import BankItem from './BankItem';
import { MeepleByType } from '../meeples/Meeple';

export default function BankPanel() {
  return (
    <div className='BankPanelWrapper'>
      <p className='BankTitle'>Bank</p>

      <div className='BankSectionWrapper'>
        <p className='BankSectionDetails'>3<span>pts</span></p>
        <BankItem name="Celebrity" infoMode="specific" meepleSvg={<MeepleByType.Celebrity />} />
        <BankItem name="Politicion" infoMode="specific" meepleSvg={<MeepleByType.Politician />} />
      </div>

      <div className='BankSectionWrapper'>
        <p className='BankSectionDetails'>2<span>pts</span></p>
        <BankItem name="Scientist" infoMode="specific" meepleSvg={<MeepleByType.Scientist />} />
        <BankItem name="Academic" infoMode="specific" meepleSvg={<MeepleByType.Academic />} />
      </div>

      <div className='BankSectionWrapper'>
        <p className='BankSectionDetails'>1<span>pts</span></p>
        <BankItem name="Activist" infoMode="specific" meepleSvg={<MeepleByType.Activist />} />
        <BankItem name="Drifter" infoMode="specific" meepleSvg={<MeepleByType.Drifter />} />
        <BankItem name="Youth" infoMode="specific" meepleSvg={<MeepleByType.Youth />} />
      </div>

      <div className='BankSectionWrapper BankSectionPenalty'>
        <p className='BankSectionDetails'>-4<span>pts</span></p>
        <BankItem name="Investigator" infoMode="specific" meepleSvg={<MeepleByType.Investigator />} />
      </div>
    </div>
  )
}
