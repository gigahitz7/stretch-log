import { BODY_PARTS } from '../lib/bodyParts.js';

const SHAPES = {
  neck: <rect x="54" y="38" width="12" height="16" rx="5" />,
  shoulder: <path d="M34 66q0-12 14-12h24q14 0 14 12v6H34z" />,
  back: <rect x="42" y="74" width="36" height="42" rx="6" />,
  wrist: (
    <>
      <rect x="21" y="112" width="13" height="16" rx="6" />
      <rect x="86" y="112" width="13" height="16" rx="6" />
    </>
  ),
  hip: <path d="M42 118h36l4 20H38z" />,
  leg: (
    <>
      <rect x="39" y="140" width="18" height="74" rx="8" />
      <rect x="63" y="140" width="18" height="74" rx="8" />
    </>
  ),
};

/** 고른 부위만 색이 켜지는 인체 그림. 목록 필터, 폼 미리보기, 카드에서 함께 쓴다. */
export default function BodyMap({ selected, size = 'large' }) {
  const label = BODY_PARTS.find((part) => part.value === selected)?.label;
  return (
    <svg className={`body-map body-map--${size}`} viewBox="0 0 120 220" role="img" aria-label={label ? `${label} 위치` : '몸 전체'}>
      <circle cx="60" cy="22" r="16" />
      <rect x="23" y="70" width="10" height="42" rx="5" />
      <rect x="87" y="70" width="10" height="42" rx="5" />
      {Object.entries(SHAPES).map(([part, shape]) => (
        <g key={part} className={part === selected ? 'is-on' : undefined}>
          {shape}
        </g>
      ))}
    </svg>
  );
}
