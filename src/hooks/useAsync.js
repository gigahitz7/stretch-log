import { useCallback, useEffect, useState } from 'react';

/**
 * 비동기 조회의 로딩/성공/실패 상태를 한 곳에서 관리한다.
 * load는 useCallback으로 감싸 넘긴다. load가 바뀌거나 reload()를 부르면 다시 조회한다.
 */
export function useAsync(load) {
  const [state, setState] = useState({ status: 'loading', data: null, error: null });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    // 1번 글을 불러오는 중에 2번 글로 이동하면, 늦게 도착한 1번 응답은 버린다.
    let ignore = false;
    setState({ status: 'loading', data: null, error: null });
    load().then(
      (data) => {
        if (!ignore) setState({ status: 'success', data, error: null });
      },
      (error) => {
        if (!ignore) setState({ status: 'error', data: null, error });
      },
    );
    return () => {
      ignore = true;
    };
  }, [load, attempt]);

  const reload = useCallback(() => setAttempt((count) => count + 1), []);
  return { ...state, reload };
}
