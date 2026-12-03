import { useId, useState } from 'react';

type PlaceholderMeepleProps = {
    className: string;
    fill: string;
    shade: string;
};

export default function PlaceholderMeeple({ className, fill, shade }: PlaceholderMeepleProps) {
    const uid = useId().replace(/:/g, '');
    const leftLens = `${uid}-left-lens`;
    const rightLens = `${uid}-right-lens`;
    const [isAnimating, setIsAnimating] = useState(false);

    return (
        <svg
            onMouseEnter={() => setIsAnimating(true)}
            onAnimationEnd={() => setIsAnimating(false)}
            className={`${className} ${isAnimating ? 'animating' : ''}`}
            viewBox="0 0 173 232"
            fill="none"
        >
            <path d="M92 0L162.148 208.5H21.8519L92 0Z" fill={shade} />
            <path d="M148 208L150.321 214.5H151.393L162.219 208.438L162 208H148Z" fill={shade} />
            <circle cx="92.5" cy="55.5" r="55.5" fill={shade} />
            <path d="M81 6L151.148 214.5H10.8519L81 6Z" fill={fill} />
            <circle cx="81.5" cy="61.5" r="55.5" fill={fill} />

            <g className="detail-group">
                <use href={`#${leftLens}`} stroke="black" />
                <use href={`#${rightLens}`} stroke="black" />
                <rect x="75" y="49" width="13" height="3" fill="black" />
            </g>

            <path d="M53 112L80.5918 133.734M80.5918 133.734L105 113.035M80.5918 133.734V186" strokeWidth="3" stroke="black" />
            <path d="M71 176V182.5" strokeWidth="3" stroke="black" />
            <path d="M71 156V162.5" strokeWidth="3" stroke="black" />
            <path d="M71 136V142.5" strokeWidth="3" stroke="black" />

            <defs>
                <path id={leftLens} d="M75.5 52C75.5 59.4558 69.4558 65.5 62 65.5C54.5442 65.5 48.5 59.4558 48.5 52C48.5 44.5442 54.5442 38.5 62 38.5C69.4558 38.5 75.5 44.5442 75.5 52Z" strokeWidth="3" />
                <path id={rightLens} d="M114.5 52C114.5 59.4558 108.456 65.5 101 65.5C93.5442 65.5 87.5 59.4558 87.5 52C87.5 44.5442 93.5442 38.5 101 38.5C108.456 38.5 114.5 44.5442 114.5 52Z" strokeWidth="3" />
            </defs>
        </svg>
    );
}
