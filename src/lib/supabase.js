import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

// 환경변수가 빠지면 흰 화면 대신 설정 안내를 보여 주기 위해 App에서 확인한다.
export const isConfigured = Boolean(url && key);
export const supabase = isConfigured ? createClient(url, key) : null;
