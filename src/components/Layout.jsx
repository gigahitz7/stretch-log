import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext.jsx';

/** 공통 헤더. key가 바뀌면 main이 새로 그려지면서 화면 전환 애니메이션이 실행된다. */
export default function Layout() {
  const { user } = useAuth();
  const { pathname } = useLocation();
  return (
    <>
      <header className="header">
        <Link to="/" className="logo">
          쭉쭉
        </Link>
        <nav aria-label="주 메뉴">
          <NavLink to="/stretches" end>
            루틴
          </NavLink>
          <NavLink to="/stretches/new">기록하기</NavLink>
          {user ? <NavLink to="/profile">내 기록</NavLink> : <NavLink to="/login">로그인</NavLink>}
        </nav>
      </header>
      <main key={pathname} className="page">
        <Outlet />
      </main>
    </>
  );
}
