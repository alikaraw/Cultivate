import type { ComponentType } from 'react';
import type { MeepleType } from '../../../data/meeples';
import YouthMeeple from './youthMeeple/YouthMeeple';
import DrifterMeeple from './drifterMeeple/DrifterMeeple';
import ActivistMeeple from './activistMeeple/ActivistMeeple';
import AcademicMeeple from './academicMeeple/AcademicMeeple';
import ScientistMeeple from './scientistMeeple/ScientistMeeple';
import PoliticianMeeple from './politicianMeeple/PoliticianMeeple';
import CelebrityMeeple from './celebrityMeeple/CelebrityMeeple';
import InvestigatorMeeple from './investigatorMeeple/InvestigatorMeeple';

export const MeepleByType: Record<MeepleType, ComponentType> = {
    Youth: YouthMeeple,
    Drifter: DrifterMeeple,
    Activist: ActivistMeeple,
    Academic: AcademicMeeple,
    Scientist: ScientistMeeple,
    Politician: PoliticianMeeple,
    Celebrity: CelebrityMeeple,
    Investigator: InvestigatorMeeple,
};

export default function Meeple({ type }: { type: MeepleType }) {
    const Component = MeepleByType[type];
    return <Component />;
}
