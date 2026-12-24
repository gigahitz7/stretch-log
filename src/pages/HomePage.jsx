import { useState } from 'react';
import BodyMap from '../components/BodyMap.jsx';
import Button from '../components/Button.jsx';
import BodyPartPicker from '../components/BodyPartPicker.jsx';
import { bodyPartLabel } from '../lib/bodyParts.js';

export default function HomePage() {
  const [part, setPart] = useState('neck');
  return (
    <div className="hero">
      <div>
        <h1>
          지금 어디가
          <br />
          뻐근한가요?
        </h1>
        <p className="lead">부위를 고르면 다른 사람들이 기록한 스트레칭 루틴을 볼 수 있어요.</p>
        <BodyPartPicker legend="뻐근한 부위" name="home-part" value={part} onChange={setPart} />
        <Button to={`/stretches?part=${part}`}>{bodyPartLabel(part)} 루틴 보기</Button>
      </div>
      <BodyMap selected={part} />
    </div>
  );
}
