import { toMessage } from '../lib/errors.js';
import { EmptyState, ErrorState, Loading } from './StatusViews.jsx';

/**
 * useAsync의 결과를 로딩/에러/빈 상태/성공 중 하나로 그린다.
 * 모든 페이지가 이 컴포넌트를 쓰므로 상태 처리 방식이 화면마다 달라지지 않는다.
 */
export default function AsyncView({ result, empty, children }) {
  const { status, data, error, reload } = result;
  if (status === 'loading') return <Loading />;
  if (status === 'error') return <ErrorState message={toMessage(error)} onRetry={reload} />;
  if (data === null || (Array.isArray(data) && data.length === 0)) return empty ?? <EmptyState />;
  return children(data);
}
