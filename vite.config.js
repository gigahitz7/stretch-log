import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [react()],
  // 이 이름으로 시작하는 값만 브라우저 코드에 들어간다. 연동이 함께 넣는 DB 비밀번호와 관리자 키는 제외된다.
  envPrefix: ['NEXT_PUBLIC_SUPABASE_'],
  test: { environment: 'jsdom', globals: true },
});
