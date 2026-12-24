import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { supabase } from '../lib/supabase.js';

const AuthContext = createContext(null);

async function run(request) {
  const { data, error } = await request;
  if (error) throw error;
  return data;
}

export function AuthProvider({ children }) {
  // undefined: 확인 중, null: 로그아웃, 객체: 로그인
  const [user, setUser] = useState(undefined);

  useEffect(() => {
    // 구독하면 저장된 로그인 상태를 처음에 한 번, 그 뒤로는 바뀔 때마다 알려 준다.
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser((previous) => {
        const next = session?.user ?? null;
        return previous && next && previous.id === next.id ? previous : next; // 토큰만 갱신되면 다시 그리지 않는다
      });
    });
    return () => data.subscription.unsubscribe();
  }, []);

  const value = useMemo(
    () => ({
      user,
      checking: user === undefined,
      signIn: (email, password) => run(supabase.auth.signInWithPassword({ email, password })),
      signUp: (email, password) => run(supabase.auth.signUp({ email, password })),
      signInAsGuest: () => run(supabase.auth.signInAnonymously()),
      signOut: () => run(supabase.auth.signOut({ scope: 'local' })),
    }),
    [user],
  );

  return <AuthContext value={value}>{children}</AuthContext>;
}

export const useAuth = () => useContext(AuthContext);
