import { createClient } from '@supabase/supabase-js';

// 이름은 Vercel의 Supabase 연동이 자동으로 등록하는 환경변수와 같다.
const url = import.meta.env.NEXT_PUBLIC_SUPABASE_URL;
const key = import.meta.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

// 환경변수가 빠지면 흰 화면 대신 설정 안내를 보여 주기 위해 App에서 확인한다.
export const isConfigured = Boolean(url && key);
export const supabase = isConfigured ? createClient(url, key) : null;
