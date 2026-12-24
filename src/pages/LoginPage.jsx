import { useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import Button from '../components/Button.jsx';
import Field from '../components/Field.jsx';
import FormError from '../components/FormError.jsx';
import { useAuth } from '../contexts/AuthContext.jsx';
import { useForm } from '../hooks/useForm.js';
import { toMessage } from '../lib/errors.js';
import { validateLogin } from '../lib/validate.js';

export default function LoginPage() {
  const { user, signIn, signUp, signInAsGuest } = useAuth();
  const location = useLocation();
  const [isSignUp, setIsSignUp] = useState(false);
  const [notice, setNotice] = useState('');
  const [guestBusy, setGuestBusy] = useState(false);
  const [guestError, setGuestError] = useState('');

  const { values, errors, submitting, submitError, setValue, handleSubmit } = useForm({
    initialValues: { email: '', password: '' },
    validate: validateLogin,
    onSubmit: async ({ email, password }) => {
      setNotice('');
      const { session } = await (isSignUp ? signUp : signIn)(email.trim(), password);
      if (!session) setNotice('확인 메일을 보냈습니다. 메일의 링크를 누른 뒤 로그인해 주세요.');
    },
  });

  async function handleGuest() {
    setGuestBusy(true);
    setGuestError('');
    try {
      await signInAsGuest();
    } catch (error) {
      setGuestError(toMessage(error));
      setGuestBusy(false);
    }
  }

  // 로그인 성공 → 전역 user 변경 → 이 줄이 다시 실행되며 이동한다.
  if (user) return <Navigate to={location.state?.from ?? '/stretches'} replace />;

  const title = isSignUp ? '회원가입' : '로그인';
  return (
    <div className="narrow">
      <h1>{title}</h1>
      <form className="form" onSubmit={handleSubmit} noValidate>
        <FormError message={submitError} />
        {notice && <p role="status">{notice}</p>}
        <Field
          label="이메일"
          name="email"
          type="email"
          autoComplete="email"
          value={values.email}
          onChange={(value) => setValue('email', value)}
          error={errors.email}
        />
        <Field
          label="비밀번호"
          name="password"
          type="password"
          autoComplete={isSignUp ? 'new-password' : 'current-password'}
          value={values.password}
          onChange={(value) => setValue('password', value)}
          error={errors.password}
        />
        <Button type="submit" busy={submitting} busyText="확인하는 중…">
          {title}
        </Button>
      </form>
      <Button variant="quiet" onClick={() => setIsSignUp((previous) => !previous)}>
        {isSignUp ? '이미 계정이 있어요' : '계정이 없어요'}
      </Button>
      <hr />
      <FormError message={guestError} />
      <p>가입 없이 등록, 수정, 삭제를 써 볼 수 있어요. 로그아웃하면 게스트 기록은 더 이상 수정할 수 없습니다.</p>
      <Button variant="quiet" busy={guestBusy} busyText="시작하는 중…" onClick={handleGuest}>
        게스트로 시작
      </Button>
    </div>
  );
}
