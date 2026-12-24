import { useState } from 'react';
import AsyncView from '../components/AsyncView.jsx';
import Button from '../components/Button.jsx';
import FormError from '../components/FormError.jsx';
import { EmptyState } from '../components/StatusViews.jsx';
import StretchList from '../components/StretchList.jsx';
import { useAuth } from '../contexts/AuthContext.jsx';
import { useMyStretches } from '../hooks/useStretches.js';
import { toMessage } from '../lib/errors.js';

export default function ProfilePage() {
  const { user, signOut } = useAuth();
  const result = useMyStretches(user.id);
  const [error, setError] = useState('');

  return (
    <>
      <div className="page-head">
        <div>
          <h1>내 기록</h1>
          <p>{user.email || '게스트'}</p>
        </div>
        <Button variant="quiet" onClick={() => signOut().catch((reason) => setError(toMessage(reason)))}>
          로그아웃
        </Button>
      </div>
      <FormError message={error} />
      <AsyncView
        result={result}
        empty={
          <EmptyState title="아직 기록한 루틴이 없습니다.">
            <Button to="/stretches/new">첫 루틴 기록하기</Button>
          </EmptyState>
        }
      >
        {(stretches) => <StretchList stretches={stretches} />}
      </AsyncView>
    </>
  );
}
