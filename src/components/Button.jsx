import { Link } from 'react-router-dom';

/** to가 있으면 이동 링크, 없으면 버튼. busy면 누를 수 없고 진행 문구를 보여 준다. */
export default function Button({ to, variant = 'primary', busy = false, busyText = '처리 중…', children, ...rest }) {
  const className = `button button--${variant}`;
  if (to) {
    return (
      <Link to={to} className={className} {...rest}>
        {children}
      </Link>
    );
  }
  return (
    <button type="button" className={className} disabled={busy} {...rest}>
      {busy ? busyText : children}
    </button>
  );
}
