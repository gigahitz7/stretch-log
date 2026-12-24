# 쭉쭉: 스트레칭 루틴 기록장

> 대전 코디세이 AI 올인원 1기 · AI/SW 도구학습 1-2 미션

부위별 스트레칭 루틴을 등록·조회·수정·삭제하는 React SPA입니다. 데이터는 Supabase(원격 Postgres)에 저장합니다.

- **배포 URL**: https://stretch-log.vercel.app
- **저장소**: https://github.com/gigahitz7/stretch-log

## 기술 스택

React 19, React Router 7, Supabase(DB·Auth), Vite, 순수 CSS, Vitest + Testing Library. 배포는 Vercel.

## 실행 방법

Node.js 22 이상이 필요합니다.

```bash
git clone https://github.com/gigahitz7/stretch-log.git
cd stretch-log
npm install
cp .env.example .env   # 값을 채운다 (아래 설정 참고)
npm run dev            # 개발 서버
npm test               # 자동 테스트
npm run build          # 배포용 빌드
```

### Supabase 설정

1. Supabase에서 새 프로젝트를 만든다.
2. SQL Editor에서 [`supabase/schema.sql`](supabase/schema.sql)을 한 번 실행한다.
3. Authentication 설정에서 익명 로그인(Anonymous sign-ins)을 켠다. 가입 확인 메일 없이 바로 쓰려면 Confirm email을 끈다.
4. 프로젝트 URL과 publishable key를 `.env`에 넣는다. 배포 환경에는 Vercel의 Supabase 연동이 같은 이름으로 자동 등록한다.

| 이름 | 값 |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | 프로젝트 URL |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | publishable key |

`.env`는 `.gitignore`에 있어 GitHub에 올라가지 않습니다. `vite.config.js`의 `envPrefix`에 따라 `NEXT_PUBLIC_SUPABASE_`로 시작하는 공개용 값만 브라우저 코드에 포함됩니다. DB 비밀번호와 관리자 키는 이름이 달라 들어가지 않습니다. 실제 보호는 DB의 권한 규칙(RLS)이 맡습니다.

## 라우트

| 주소 | 화면 | 로그인 |
| --- | --- | --- |
| `/` | 홈: 뻐근한 부위 고르기 | |
| `/login` | 로그인, 회원가입, 게스트 시작 | |
| `/stretches` | 목록, 부위 필터, 검색 | |
| `/stretches/:id` | 상세, 삭제 | 삭제는 작성자만 |
| `/stretches/new` | 등록 | 필요 |
| `/stretches/:id/edit` | 수정 | 작성자만 |
| `/profile` | 내 기록, 로그아웃 | 필요 |
| 그 밖의 주소 | Not Found | |

## 폴더 구조

```
src/
├── pages/       라우트 하나에 화면 하나. 데이터를 부르고 결과에 따라 이동한다
├── components/  재사용 UI. props만 받아 그린다
├── hooks/       useAsync(조회 상태), useStretches(데이터별 조회), useForm(폼 상태)
├── contexts/    전역 상태: 로그인 사용자, 알림
└── lib/         Supabase 요청, 검증, 오류 문구
supabase/schema.sql   테이블과 권한 규칙
tests/                자동 테스트
```

---

## 설계 설명

### 1. 컴포넌트를 나눈 기준

컴포넌트는 화면을 **이름 붙은 조각**으로 나눠, 한 번 만든 것을 여러 곳에서 쓰고 고칠 곳을 한 곳으로 모으기 위해 필요합니다. 다음 중 하나에 해당하면 나눴습니다.

1. **두 곳 이상에서 쓴다**: `Button`, `Field`, `BodyPartPicker`, `BodyMap`, `StretchForm`(등록·수정)
2. **바뀌는 이유가 다르다**: `StretchForm`은 입력 규칙이, `StretchNewPage`는 저장 뒤 이동할 곳이 바뀔 때 고친다
3. **모든 화면이 같아야 한다**: `AsyncView`, `Loading`, `ErrorState`, `EmptyState`

| 컴포넌트 | 주요 props | 달라지는 것 |
| --- | --- | --- |
| `Button` | `variant`, `busy`, `to` | 모양, 비활성화와 진행 문구, 링크/버튼 |
| `Field` | `label`, `error`, `multiline` | 라벨, 오류 표시, input/textarea |
| `BodyPartPicker` | `value`, `allLabel` | 선택된 부위, '전체' 유무 |
| `BodyMap` | `selected`, `size` | 색이 켜지는 부위, 크기 |
| `AsyncView` | `result`, `empty` | 로딩/에러/빈 상태/성공 화면 |
| `ErrorState`, `EmptyState`, `Loading` | `message`, `title`, `label` | 안내 문구와 다시 시도 버튼 |
| `StretchList`, `StretchCard` | `stretches`, `stretch` | 보여 줄 데이터 |
| `StretchForm` | `initial`, `onSubmit` | 등록/수정 |
| `FormError` | `message` | 요청 실패 문구 |

페이지는 `pages/`에만, UI는 `components/`에만 둡니다. UI 컴포넌트는 Supabase를 부르지 않습니다.

### 2. props와 state, 상태를 둔 위치

- **props**는 부모가 준 값이라 받은 쪽에서 바꾸지 않습니다. **state**는 컴포넌트가 기억하는 값이고, 바뀌면 다시 렌더링됩니다.
- 데이터는 props로 **아래로**, 변경 요청은 `onChange` 같은 함수로 **위로** 흐릅니다. `BodyPartPicker`는 선택값을 직접 갖지 않고 부모에게 알리기만 해서, 홈·목록·폼에서 모두 쓸 수 있습니다.

| 상태 | 둔 곳 | 이유 |
| --- | --- | --- |
| 폼 입력값·오류·제출 중 | `useForm` (폼 안) | 그 폼만 쓴다 |
| 목록·상세 데이터, 로딩·에러 | `useAsync` (페이지) | 그 화면만 쓴다 |
| 부위 필터 | 주소의 `?part=` | 새로고침, 뒤로 가기, 링크 공유에도 유지 |
| 검색어 | 목록 페이지 state | 글자마다 바뀌고 공유할 필요가 없다 |
| 로그인 사용자, 알림 | Context | 여러 화면이 함께 쓰고, 화면이 바뀌어도 남아야 한다 |

필터된 목록은 state로 두지 않습니다. 원본과 조건으로 **계산할 수 있는 값**을 따로 저장하면 둘이 어긋날 수 있기 때문입니다.

### 3. useEffect와 데이터 요청

`useEffect`는 **화면을 그린 뒤** 실행되고, 의존성 배열의 값이 바뀌면 다시 실행됩니다. 서버 요청처럼 렌더링 밖의 일을 여기서 합니다.

```js
useEffect(() => {
  let ignore = false;
  setState({ status: 'loading', data: null, error: null });
  load().then(/* ignore가 false일 때만 성공·실패 저장 */);
  return () => { ignore = true; };
}, [load, attempt]);
```

- `load`: 상세 페이지에서는 `useCallback(() => getStretch(id), [id])`입니다. `id`가 바뀌면 `load`도 바뀌어 새로 조회합니다. `useCallback`이 없으면 렌더링마다 새 함수가 되어 요청이 끝없이 반복됩니다.
- `attempt`: "다시 시도"를 누르면 1 늘어 다시 실행됩니다.
- **정리 함수**: 1번 글을 불러오는 중에 2번 글로 옮기면, 늦게 온 1번 응답이 2번 화면을 덮을 수 있습니다. `ignore`로 버립니다.

조회는 화면이 열리면 저절로 일어나야 하므로 `useEffect`에서, 등록·수정·삭제는 사용자가 눌렀을 때만 일어나야 하므로 이벤트 함수에서 합니다.

### 4. 로딩 / 에러 / 빈 상태

`useAsync`가 상태를 만들고 `AsyncView`가 그립니다. 목록·상세·수정·내 기록이 모두 이 한 쌍을 씁니다.

| 상태 | 조건 | 화면 |
| --- | --- | --- |
| 로딩 | 응답 전 | 스피너 |
| 에러 | 요청 실패 | "요청에 실패했습니다. 다시 시도하세요." + 다시 시도 |
| 빈 상태 | 빈 배열 또는 없는 id | "표시할 데이터가 없습니다." + 다음에 할 일 |
| 성공 | 데이터 있음 | 내용 |

### 5. 기능 하나가 연결되는 과정: 루틴 등록

```
/stretches/new 접속
  → 라우팅    ProtectedRoute가 로그인 확인 → StretchNewPage
  → 컴포넌트  StretchForm이 useForm의 values로 입력칸을 그림
  → 이벤트    글자 입력 → setValue → values 변경 → 입력칸과 미리보기가 다시 그려짐
  → 이벤트    저장하기 → 검증 → submitting=true → 버튼이 "저장하는 중…"으로 바뀌고 잠김
  → 원격 저장 createStretch() → Supabase insert
  → 성공      전역 알림 표시 + 상세 페이지로 이동
  → 실패      submitError 변경 → 폼 위에 이유 표시, 입력값은 유지
```

상태 변경이 화면 변경으로 이어지는 다른 지점: 부위 필터·검색어 → 목록, 부위 선택 → 인체 그림, 삭제 → 확인 버튼, 로그인 → 메뉴.

### 6. 안전하게 만들기 위해 신경 쓴 것

- **권한은 DB에서 막는다**: 수정 버튼을 숨기는 것은 안내일 뿐입니다. 조회는 누구나, 등록은 로그인 사용자, 수정·삭제는 작성자만 되도록 RLS 정책을 걸었습니다.
- **조용한 실패를 드러낸다**: RLS에 막힌 수정·삭제는 오류 없이 0건으로 끝납니다. 결과가 비면 실패로 바꿔 화면에 알립니다.
- **설정이 빠지면 알려 준다**: 환경변수가 없으면 흰 화면 대신 무엇을 등록해야 하는지 보여 줍니다.

## 보너스 과제

- [x] **전역 상태**: `AuthContext`(로그인 사용자), `ToastContext`(알림)
- [x] **성능 최적화**: 검색 결과 계산에 `useMemo`, 카드에 `React.memo`. 검색어를 입력해도 내용이 같은 카드는 다시 그리지 않음
- [x] **인증과 보호 라우트**: 이메일·게스트 로그인, `ProtectedRoute`. 로그인 뒤 원래 가려던 화면으로 이동
