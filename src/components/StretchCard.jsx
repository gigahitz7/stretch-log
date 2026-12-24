import { memo } from 'react';
import { Link } from 'react-router-dom';
import { bodyPartLabel } from '../lib/bodyParts.js';
import BodyMap from './BodyMap.jsx';

/** memo: 검색어를 입력할 때 내용이 그대로인 카드는 다시 그리지 않는다. */
const StretchCard = memo(function StretchCard({ stretch }) {
  return (
    <li>
      <Link to={`/stretches/${stretch.id}`} className="card">
        <BodyMap selected={stretch.body_part} size="small" />
        <span className="card__text">
          <strong>{stretch.title}</strong>
          <span>
            {bodyPartLabel(stretch.body_part)}, {stretch.minutes}분
          </span>
        </span>
      </Link>
    </li>
  );
});

export default StretchCard;
