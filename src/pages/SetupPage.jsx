import { ErrorState } from '../components/StatusViews.jsx';

export default function SetupPage() {
  return (
    <main className="page">
      <ErrorState message="Supabase 설정이 없습니다. NEXT_PUBLIC_SUPABASE_URL과 NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY를 등록한 뒤 다시 빌드하세요." />
    </main>
  );
}
