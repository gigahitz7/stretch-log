import { BODY_PARTS } from './bodyParts.js';

export const LIMITS = { title: 40, content: 1000, minutes: 60 };

/** 잘못된 필드만 { 필드: 메시지 }로 돌려준다. 빈 객체면 통과. */
export function validateStretch({ title, body_part, minutes, content }) {
  const errors = {};
  if (!title.trim()) errors.title = '제목을 입력해 주세요.';
  else if (title.trim().length > LIMITS.title) errors.title = `제목은 ${LIMITS.title}자까지 쓸 수 있습니다.`;

  if (!BODY_PARTS.some((part) => part.value === body_part)) errors.body_part = '부위를 골라 주세요.';

  if (!/^\d+$/.test(minutes) || Number(minutes) < 1 || Number(minutes) > LIMITS.minutes) {
    errors.minutes = `시간은 1~${LIMITS.minutes}분 사이의 숫자로 입력해 주세요.`;
  }

  if (!content.trim()) errors.content = '동작 순서를 입력해 주세요.';
  else if (content.trim().length > LIMITS.content) errors.content = `동작 순서는 ${LIMITS.content}자까지 쓸 수 있습니다.`;
  return errors;
}

export function validateLogin({ email, password }) {
  const errors = {};
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errors.email = '이메일 형식을 확인해 주세요. (예: you@example.com)';
  if (password.length < 6) errors.password = '비밀번호는 6자 이상이어야 합니다.';
  return errors;
}
