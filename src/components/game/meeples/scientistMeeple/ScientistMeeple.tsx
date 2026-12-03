import { useId, useState } from 'react';
import './ScientistMeeple.css';

export default function ScientistMeeple() {
    const uid = useId().replace(/:/g, '');
    const hatMaskId = `${uid}-hat-mask`;
    const [isAnimating, setIsAnimating] = useState(false);

    return (
        <svg
            onMouseEnter={() => setIsAnimating(true)}
            onAnimationEnd={() => setIsAnimating(false)}
            className={`scientist-meeple-svg ${isAnimating ? 'animating' : ''}`}
            viewBox="0 0 173 232"
            fill="none"
        >
            <defs>
                <mask id={hatMaskId}>
                    <path d="M48 48H113.5V75H88.5L80 64L70.5 75H48V48Z" fill="white" />
                </mask>
            </defs>

            <path d="M162 217.5L151 223.5L114.5 115L125.5 109L162 217.5Z" fill="#D3932F"/>
            <circle cx="92.5" cy="64.5" r="55.5" fill="#D3932F"/>
            <path d="M11 223.5L47.5 114.5L114.5 115L151 223.5H11Z" fill="#F9B218"/>
            <circle cx="81.5" cy="70.5" r="55.5" fill="#F9B218"/>

            <path d="M66 185V191.5" strokeWidth="3" stroke="black"/>
            <path d="M66 165V171.5" strokeWidth="3" stroke="black"/>
            <path d="M66 145V151.5" strokeWidth="3" stroke="black"/>
            <path d="M76 118V200M85 148H88M88 148H103M88 148V141.5" strokeWidth="3" stroke="black"/>

            <path d="M48 48H113.5V75H88.5L80 64L70.5 75H48V48Z" strokeWidth="3" stroke="black"/>
            
            <g mask={`url(#${hatMaskId})`}>
                <path className="shine-effect" d="M55 52H68L62 71H52L55 52Z" fill="white" fillOpacity="1"/>
            </g>
        </svg>
    );
}