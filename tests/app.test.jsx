import { cleanup, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import AsyncView from '../src/components/AsyncView.jsx';
import StretchForm from '../src/components/StretchForm.jsx';
import { useAsync } from '../src/hooks/useAsync.js';
import { validateStretch } from '../src/lib/validate.js';

afterEach(cleanup);
const valid = { title: '목 풀기', body_part: 'neck', minutes: '3', content: '천천히' };

describe('validateStretch', () => {
  it('올바른 값은 통과한다', () => expect(validateStretch(valid)).toEqual({}));
  it.each([
    ['title', '   '],
    ['title', '가'.repeat(41)],
    ['body_part', ''],
    ['minutes', '0'],
    ['minutes', '61'],
    ['minutes', '1.5'],
    ['content', ''],
  ])('%s = "%s"는 그 필드만 오류', (name, value) => {
    expect(Object.keys(validateStretch({ ...valid, [name]: value }))).toEqual([name]);
  });
});

function Probe({ load }) {
  const result = useAsync(load);
  return <AsyncView result={result}>{(data) => <p>{data.join()}</p>}</AsyncView>;
}

describe('조회 상태', () => {
  it('로딩 → 에러 → 다시 시도 → 성공', async () => {
    const load = vi.fn().mockRejectedValueOnce(new Error('x')).mockResolvedValueOnce(['완료']);
    render(<Probe load={load} />);
    expect(screen.getByText('불러오는 중…')).toBeTruthy();
    await userEvent.click(await screen.findByText('다시 시도'));
    expect(await screen.findByText('완료')).toBeTruthy();
  });

  it('빈 목록이면 빈 상태를 보여 준다', async () => {
    render(<Probe load={async () => []} />);
    expect(await screen.findByText('표시할 데이터가 없습니다.')).toBeTruthy();
  });

  it('늦게 도착한 이전 응답은 버린다', async () => {
    let finishOld;
    const oldLoad = () => new Promise((resolve) => { finishOld = resolve; });
    const newLoad = async () => ['새 글'];
    const { rerender } = render(<Probe load={oldLoad} />);
    rerender(<Probe load={newLoad} />);
    await screen.findByText('새 글');
    finishOld(['예전 글']);
    await new Promise((resolve) => setTimeout(resolve, 10));
    expect(screen.queryByText('예전 글')).toBeNull();
  });
});

describe('StretchForm', () => {
  const show = (onSubmit) =>
    render(<MemoryRouter><StretchForm submitLabel="저장하기" cancelTo="/" onSubmit={onSubmit} /></MemoryRouter>);

  it('빈 값이면 제출하지 않고 오류를 보여 준다', async () => {
    const onSubmit = vi.fn();
    show(onSubmit);
    await userEvent.click(screen.getByText('저장하기'));
    expect(screen.getByText('제목을 입력해 주세요.')).toBeTruthy();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('제출 중에는 버튼을 막고, 실패하면 입력값을 지키며 알린다', async () => {
    let fail;
    show(() => new Promise((_resolve, reject) => { fail = reject; }));
    await userEvent.type(screen.getByLabelText('제목'), '목 풀기');
    await userEvent.click(screen.getByLabelText('목'));
    await userEvent.type(screen.getByLabelText('동작 순서'), '천천히');
    await userEvent.click(screen.getByText('저장하기'));
    expect(screen.getByText('저장하는 중…').disabled).toBe(true);
    fail(new TypeError('Failed to fetch'));
    expect((await screen.findByRole('alert')).textContent).toContain('연결하지 못했습니다');
    await waitFor(() => expect(screen.getByLabelText('제목').value).toBe('목 풀기'));
  });
});
