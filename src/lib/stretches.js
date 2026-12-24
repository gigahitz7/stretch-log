// 원격 데이터 요청은 모두 이 파일에 모은다. 화면은 Supabase를 직접 부르지 않는다.
import { supabase } from './supabase.js';

const table = () => supabase.from('stretches');

// Supabase는 실패해도 예외를 던지지 않고 { error }를 돌려준다. 여기서 예외로 바꿔 흐름을 통일한다.
async function run(query) {
  const { data, error } = await query;
  if (error) throw error;
  return data;
}

export function listStretches() {
  return run(table().select('*').order('id', { ascending: false }));
}

export function listMyStretches(userId) {
  return run(table().select('*').eq('user_id', userId).order('id', { ascending: false }));
}

/** 없는 id면 null */
export async function getStretch(id) {
  if (!/^\d{1,15}$/.test(id)) return null;
  return run(table().select('*').eq('id', id).maybeSingle());
}

export function createStretch(values) {
  return run(table().insert(values).select().single());
}

// 권한 규칙(RLS)에 막힌 수정과 삭제는 오류 없이 0건으로 끝난다. 결과가 비었으면 실패로 알린다.
export async function updateStretch(id, values) {
  return requireRow(await run(table().update(values).eq('id', id).select().maybeSingle()));
}

export async function deleteStretch(id) {
  return requireRow(await run(table().delete().eq('id', id).select().maybeSingle()));
}

function requireRow(row) {
  if (!row) throw new Error('NO_PERMISSION');
  return row;
}
