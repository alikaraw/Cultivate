import { useId, useState } from 'react';
import './AcademicMeeple.css';

export default function AcademicMeeple() {
    const uid = useId().replace(/:/g, '');
    const leftLens = `${uid}-left-lens`;
    const rightLens = `${uid}-right-lens`;
    const [isAnimating, setIsAnimating] = useState(false);

    return (
        <svg
            onMouseEnter={() => setIsAnimating(true)}
            onAnimationEnd={() => setIsAnimating(false)}
            className={`academic-meeple-svg ${isAnimating ? 'animating' : ''}`}
            viewBox="0 0 173 232"
            fill="none"
        >
            <path d="M162 217.5L151 223.5L114.5 115L125.5 109L162 217.5Z" fill="#2368A1"/>
            <circle cx="92.5" cy="64.5" r="55.5" fill="#2368A1"/>
            <path d="M11 223.5L47.5 114.5L114.5 115L151 223.5H11Z" fill="#4092D6"/>
            <circle cx="81.5" cy="70.5" r="55.5" fill="#4092D6"/>

            <g className="glasses-group">
                <use href={`#${leftLens}`} stroke="black"/>
                <use href={`#${rightLens}`} stroke="black"/>
                <rect x="80" y="57" width="13" height="3" fill="black"/>
            </g>

            <g className="bowtie-group">
                <path d="M86.5 113.5L100 120V107L86.5 113.5ZM86.5 113.5L73 107V120L86.5 113.5Z" strokeWidth="3" stroke="black"/>
            </g>

            <path d="M58 120L85.5918 141.734M85.5918 141.734L110 121.035M85.5918 141.734V194" strokeWidth="3" stroke="black"/>
            <path d="M76 184V190.5" strokeWidth="3" stroke="black"/>
            <path d="M76 164V170.5" strokeWidth="3" stroke="black"/>
            <path d="M76 144V150.5" strokeWidth="3" stroke="black"/>

            <defs>
                <path id={leftLens} d="M80.5 60C80.5 67.4558 74.4558 73.5 67 73.5C59.5442 73.5 53.5 67.4558 53.5 60C53.5 52.5442 59.5442 46.5 67 46.5C74.4558 46.5 80.5 52.5442 80.5 60Z" strokeWidth="3"/>
                <path id={rightLens} d="M119.5 60C119.5 67.4558 113.456 73.5 106 73.5C98.5442 73.5 92.5 67.4558 92.5 60C92.5 52.5442 98.5442 46.5 106 46.5C113.456 46.5 119.5 52.5442 119.5 60Z" strokeWidth="3"/>
            </defs>
        </svg>
    );
}
