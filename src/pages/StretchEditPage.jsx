import { useNavigate, useParams } from 'react-router-dom';
import AsyncView from '../components/AsyncView.jsx';
import Button from '../components/Button.jsx';
import { EmptyState } from '../components/StatusViews.jsx';
import StretchForm from '../components/StretchForm.jsx';
import { useAuth } from '../contexts/AuthContext.jsx';
import { useToast } from '../contexts/ToastContext.jsx';
import { useStretch } from '../hooks/useStretches.js';
import { updateStretch } from '../lib/stretches.js';

export default function StretchEditPage() {
  const { id } = useParams();
  const result = useStretch(id);
  const { user } = useAuth();
  const navigate = useNavigate();
  const showToast = useToast();
  const backToList = <Button to="/stretches">목록으로</Button>;

  async function handleSubmit(values) {
    await updateStretch(id, values);
    showToast('루틴을 수정했습니다.');
    navigate(`/stretches/${id}`, { replace: true });
  }

  return (
    <>
      <h1>루틴 수정하기</h1>
      <AsyncView result={result} empty={<EmptyState title="없거나 삭제된 루틴입니다.">{backToList}</EmptyState>}>
        {(stretch) =>
          stretch.user_id === user.id ? (
            <StretchForm initial={stretch} submitLabel="수정하기" cancelTo={`/stretches/${id}`} onSubmit={handleSubmit} />
          ) : (
            <EmptyState title="작성자만 수정할 수 있습니다.">{backToList}</EmptyState>
          )
        }
      </AsyncView>
    </>
  );
}
