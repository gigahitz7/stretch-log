import Button from '../components/Button.jsx';
import { EmptyState } from '../components/StatusViews.jsx';

export default function NotFoundPage() {
  return (
    <EmptyState title="페이지를 찾을 수 없습니다.">
      <p>주소가 바뀌었거나 잘못 입력되었습니다.</p>
      <Button to="/">홈으로</Button>
    </EmptyState>
  );
}
