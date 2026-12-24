import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import AsyncView from '../components/AsyncView.jsx';
import BodyMap from '../components/BodyMap.jsx';
import Button from '../components/Button.jsx';
import FormError from '../components/FormError.jsx';
import { EmptyState } from '../components/StatusViews.jsx';
import { useAuth } from '../contexts/AuthContext.jsx';
import { useToast } from '../contexts/ToastContext.jsx';
import { useStretch } from '../hooks/useStretches.js';
import { bodyPartLabel } from '../lib/bodyParts.js';
import { toMessage } from '../lib/errors.js';
import { deleteStretch } from '../lib/stretches.js';

export default function StretchDetailPage() {
  const { id } = useParams();
  const result = useStretch(id);
  const { user } = useAuth();
  const showToast = useToast();
  const navigate = useNavigate();
  const [confirming, setConfirming] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState('');

  async function handleDelete() {
    setDeleting(true);
    setDeleteError('');
    try {
      await deleteStretch(id);
      showToast('루틴을 삭제했습니다.');
      navigate('/stretches', { replace: true });
    } catch (error) {
      setDeleteError(toMessage(error));
      setDeleting(false);
    }
  }

  return (
    <AsyncView
      result={result}
      empty={
        <EmptyState title="없거나 삭제된 루틴입니다.">
          <Button to="/stretches">목록으로</Button>
        </EmptyState>
      }
    >
      {(stretch) => (
        <article className="detail">
          <BodyMap selected={stretch.body_part} />
          <div>
            <h1>{stretch.title}</h1>
            <p className="lead">
              {bodyPartLabel(stretch.body_part)}, {stretch.minutes}분
            </p>
            <ol className="steps">
              {stretch.content
                .split('\n')
                .filter((line) => line.trim())
                .map((line, index) => (
                  <li key={index}>{line}</li>
                ))}
            </ol>
            <p className="field__hint">통증이 느껴지면 바로 멈추세요.</p>
            <FormError message={deleteError} />
            <div className="actions">
              <Button to="/stretches" variant="quiet">
                목록으로
              </Button>
              {user && user.id === stretch.user_id && !confirming && (
                <>
                  <Button to={`/stretches/${id}/edit`} variant="quiet">
                    수정
                  </Button>
                  <Button variant="danger" onClick={() => setConfirming(true)}>
                    삭제
                  </Button>
                </>
              )}
              {confirming && (
                <>
                  <Button variant="quiet" onClick={() => setConfirming(false)}>
                    삭제 취소
                  </Button>
                  <Button variant="danger" busy={deleting} busyText="삭제하는 중…" onClick={handleDelete}>
                    정말 삭제하기
                  </Button>
                </>
              )}
            </div>
          </div>
        </article>
      )}
    </AsyncView>
  );
}
