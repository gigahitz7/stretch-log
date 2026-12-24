import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import AsyncView from '../components/AsyncView.jsx';
import BodyPartPicker from '../components/BodyPartPicker.jsx';
import Button from '../components/Button.jsx';
import Field from '../components/Field.jsx';
import { EmptyState } from '../components/StatusViews.jsx';
import StretchList from '../components/StretchList.jsx';
import { useStretches } from '../hooks/useStretches.js';

export default function StretchListPage() {
  const result = useStretches();
  // 부위는 주소에 두어 새로고침, 뒤로 가기, 링크 공유를 해도 유지한다.
  const [params, setParams] = useSearchParams();
  const part = params.get('part') ?? '';
  // 검색어는 state에 둔다. 주소 변경은 한 박자 늦게 반영되어 한글 입력이 끊길 수 있다.
  const [query, setQuery] = useState('');

  function setPart(value) {
    setParams(value ? { part: value } : {}, { replace: true });
  }

  function clearFilters() {
    setPart('');
    setQuery('');
  }

  const visible = useMemo(() => {
    const keyword = query.trim().toLowerCase();
    return (result.data ?? []).filter(
      (stretch) =>
        (!part || stretch.body_part === part) &&
        (!keyword || `${stretch.title} ${stretch.content}`.toLowerCase().includes(keyword)),
    );
  }, [result.data, part, query]);

  return (
    <>
      <div className="page-head">
        <h1>스트레칭 루틴</h1>
        <Button to="/stretches/new">기록하기</Button>
      </div>
      <div className="filters">
        <BodyPartPicker legend="부위" name="part" allLabel="전체" value={part} onChange={setPart} />
        <Field label="검색" type="search" value={query} onChange={setQuery} placeholder="제목이나 동작" />
      </div>
      <AsyncView result={result} empty={<EmptyState><Button to="/stretches/new">첫 루틴 기록하기</Button></EmptyState>}>
        {() =>
          visible.length > 0 ? (
            <StretchList stretches={visible} />
          ) : (
            <EmptyState title="조건에 맞는 루틴이 없습니다.">
              <Button variant="quiet" onClick={clearFilters}>
                조건 지우기
              </Button>
            </EmptyState>
          )
        }
      </AsyncView>
    </>
  );
}
