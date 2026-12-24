const AUTH_MESSAGES = {
  invalid_credentials: '이메일 또는 비밀번호가 맞지 않습니다.',
  user_already_exists: '이미 가입한 이메일입니다. 로그인해 주세요.',
  email_exists: '이미 가입한 이메일입니다. 로그인해 주세요.',
  email_not_confirmed: '메일함에서 가입 확인을 먼저 해 주세요.',
  email_address_invalid: '사용할 수 없는 이메일 주소입니다.',
  weak_password: '더 긴 비밀번호를 사용해 주세요.',
  anonymous_provider_disabled: '지금은 게스트로 시작할 수 없습니다. 이메일로 가입해 주세요.',
  over_request_rate_limit: '요청이 너무 많습니다. 잠시 뒤 다시 시도하세요.',
  over_email_send_rate_limit: '확인 메일을 너무 많이 보냈습니다. 잠시 뒤 다시 시도하세요.',
};

/** 어떤 오류든 사용자가 다음에 할 일을 알 수 있는 문장으로 바꾼다. */
export function toMessage(error) {
  if (AUTH_MESSAGES[error?.code]) return AUTH_MESSAGES[error.code];
  if (error?.message === 'NO_PERMISSION' || error?.code === '42501') {
    return '작성자만 수정하거나 삭제할 수 있습니다. 로그인한 계정을 확인하세요.';
  }
  if (/fetch|network/i.test(error?.message ?? '')) {
    return '서버에 연결하지 못했습니다. 인터넷 연결을 확인하고 다시 시도하세요.';
  }
  return '요청에 실패했습니다. 다시 시도하세요.';
}
