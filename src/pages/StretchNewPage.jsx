import { useNavigate } from 'react-router-dom';
import StretchForm from '../components/StretchForm.jsx';
import { useToast } from '../contexts/ToastContext.jsx';
import { createStretch } from '../lib/stretches.js';

export default function StretchNewPage() {
  const navigate = useNavigate();
  const showToast = useToast();

  async function handleSubmit(values) {
    const created = await createStretch(values);
    showToast('루틴을 저장했습니다.');
    navigate(`/stretches/${created.id}`, { replace: true });
  }

  return (
    <>
      <h1>루틴 기록하기</h1>
      <StretchForm submitLabel="저장하기" cancelTo="/stretches" onSubmit={handleSubmit} />
    </>
  );
}
