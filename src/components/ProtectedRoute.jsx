import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext.jsx';
import { Loading } from './StatusViews.jsx';

/** 로그인해야 볼 수 있는 라우트를 감싼다. 로그인 뒤 원래 가려던 곳으로 돌려보낸다. */
export default function ProtectedRoute() {
  const { user, checking } = useAuth();
  const { pathname } = useLocation();
  if (checking) return <Loading label="로그인 상태를 확인하는 중…" />;
  if (!user) return <Navigate to="/login" replace state={{ from: pathname }} />;
  return <Outlet />;
}
