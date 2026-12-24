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

### CRUD 진입 경로

```
/stretches ─ 카드 클릭 ─→ /stretches/:id ─ 수정 ─→ /stretches/:id/edit ─ 저장 ─→ /stretches/:id
     │                         └─ 삭제 → 정말 삭제하기 ─→ /stretches
     └─ 기록하기 ─→ /stretches/new ─ 저장 ─→ /stretches/:id
```

## 배포 사이트 실행 기록

2026-12-25에 https://stretch-log.vercel.app 에서 게스트로 로그인해 실행한 결과입니다. 데이터는 실제 Supabase에 저장됩니다.

| 순서 | 한 일 | 결과 |
| --- | --- | --- |
| 1 조회 | `/stretches` 접속 | 예시 루틴 3건 표시. `?part=neck`에서는 1건 |
| 2 검증 | 빈 폼으로 저장 | "제목을 입력해 주세요." 등 오류 3개, 저장되지 않음 |
| 3 등록 | "의자에서 종아리 늘리기", 다리, 3분 저장 | `/stretches/5`로 이동 |
| 4 수정 | 3분을 5분으로 변경 | "루틴을 수정했습니다.", 상세에 5분 표시 |
| 5 삭제 | 삭제 → 정말 삭제하기 | "루틴을 삭제했습니다.", 목록이 다시 3건 |
| 6 삭제 확인 | `/stretches/5` 직접 접속 | "없거나 삭제된 루틴입니다." |
| 7 새로고침 | 다른 시험 기록(`/stretches/4`)의 상세에서 새로고침 | 같은 내용 유지 |
| 8 권한 | 남의 글(`/stretches/1`) 열기 | 수정·삭제 버튼이 없음 |

| 등록 | 수정 | 삭제 |
| --- | --- | --- |
| ![등록 후 상세 화면](docs/crud-1-create.jpg) | ![5분으로 수정된 화면](docs/crud-2-update.jpg) | ![삭제 후 목록](docs/crud-3-delete.jpg) |

## 폴더 구조

```
src/
├── pages/       라우트 하나에 화면 하나. 데이터를 부르고 결과에 따라 이동한다
├── components/  재사용 UI. props만 받아 그린다
├── hooks/       useAsync(조회 상태), useStretches(데이터별 조회), useForm(폼 상태)
├── contexts/    전역 상태: 로그인 사용자, 알림
└── lib/         Supabase 요청, 검증, 오류 문구
supabase/schema.sql   테이블과 권한 규칙
docs/                 배포 사이트 실행 화면
tests/                자동 테스트
```

| 폴더 | 대표 파일 | 하는 일 |
| --- | --- | --- |
| `pages/` | `StretchNewPage.jsx` | 폼을 띄우고, 저장되면 상세로 이동 |
| `components/` | `StretchForm.jsx` | 입력칸과 버튼을 그림. 저장 방법은 모름 |
| `hooks/` | `useForm.js` | 입력값·오류·제출 중 상태를 관리 |
| `lib/` | `stretches.js` | Supabase 요청 함수 |

---

## 설계 설명

### 1. 컴포넌트를 나눈 기준

컴포넌트는 화면을 **이름 붙은 조각**으로 나눠, 한 번 만든 것을 여러 곳에서 쓰고 고칠 곳을 한 곳으로 모으기 위해 필요합니다. 다음 중 하나에 해당하면 나눴습니다.

1. **두 곳 이상에서 쓴다**: `Button`, `Field`, `BodyPartPicker`, `BodyMap`, `StretchForm`(등록·수정)
2. **바뀌는 이유가 다르다**: `StretchForm`은 입력 규칙이, `StretchNewPage`는 저장 뒤 이동할 곳이 바뀔 때 고친다
3. **모든 화면이 같아야 한다**: `AsyncView`, `Loading`, `ErrorState`, `EmptyState`

| 컴포넌트 | 주요 props | 달라지는 것 | 쓰는 곳 |
| --- | --- | --- | --- |
| `Button` | `variant`, `busy`, `to` | 모양, 비활성화와 진행 문구, 링크/버튼 | 거의 모든 화면 |
| `Field` | `label`, `error`, `multiline` | 라벨, 오류 표시, input/textarea | 로그인, 목록 검색, 등록·수정 |
| `BodyPartPicker` | `value`, `allLabel` | 선택된 부위, '전체' 유무 | 홈, 목록, 등록·수정 |
| `BodyMap` | `selected`, `size` | 색이 켜지는 부위, 크기 | 홈, 카드, 상세, 등록·수정 |
| `AsyncView` | `result`, `empty` | 로딩/에러/빈 상태/성공 화면 | 목록, 상세, 수정, 내 기록 |
| `ErrorState`, `EmptyState`, `Loading` | `message`, `title`, `label` | 안내 문구와 다시 시도 버튼 | `AsyncView`와 각 페이지 |
| `StretchList`, `StretchCard` | `stretches`, `stretch` | 보여 줄 데이터 | 목록, 내 기록 |
| `StretchForm` | `initial`, `onSubmit` | 등록/수정 | 등록, 수정 |
| `FormError` | `message` | 요청 실패 문구 | 폼, 상세, 내 기록 |

페이지는 `pages/`에만, UI는 `components/`에만 둡니다. UI 컴포넌트는 Supabase를 부르지 않습니다.

### 2. props와 state, 상태를 둔 위치

- **props**는 부모가 준 값이라 받은 쪽에서 바꾸지 않습니다. **state**는 컴포넌트가 기억하는 값이고, 바뀌면 다시 렌더링됩니다.
- 데이터는 props로 **아래로**, 변경 요청은 `onChange` 같은 함수로 **위로** 흐릅니다. `BodyPartPicker`는 선택값을 직접 갖지 않고 부모에게 알리기만 해서, 홈·목록·폼에서 모두 쓸 수 있습니다.

예: `StretchForm`에서 `initial`, `submitLabel`, `onSubmit`은 페이지가 준 **props**이고, 입력 중인 제목과 오류는 `useForm`이 기억하는 **state**입니다.

| 상태 | 둔 곳 | 이유 |
| --- | --- | --- |
| 폼 입력값·오류·제출 중 | `useForm` (폼 안) | 그 폼만 쓴다 |
| 목록·상세 데이터, 로딩·에러 | `useAsync` (페이지) | 그 화면만 쓴다 |
| 부위 필터 | 주소의 `?part=` | 새로고침, 뒤로 가기, 링크 공유에도 유지 |
| 검색어 | 목록 페이지 state | 글자마다 바뀌고 공유할 필요가 없다 |
| 로그인 사용자, 알림 | Context | 여러 화면이 함께 쓰고, 화면이 바뀌어도 남아야 한다 |

훅은 **화면과 상관없이 되풀이되는 상태 관리**를 기준으로 나눴습니다.

- `useAsync`: 로딩·성공·실패 전환을 화면마다 다시 쓰지 않으려고 분리
- `useStretches`, `useMyStretches`, `useStretch`: 화면이 "무엇을 조회하는지"만 알면 되도록 분리
- `useForm`: 로그인 폼과 루틴 폼이 같은 제출 흐름을 쓰도록 분리

필터된 목록은 state로 두지 않습니다. 원본과 조건으로 **계산할 수 있는 값**을 따로 저장하면 둘이 어긋날 수 있기 때문입니다.

### 3. useEffect와 데이터 요청

`useEffect`는 **화면을 그린 뒤** 실행되고, 의존성 배열의 값이 바뀌면 다시 실행됩니다. 서버 요청처럼 렌더링 밖의 일을 여기서 합니다. 아래는 `src/hooks/useAsync.js`의 핵심입니다.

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

```
화면 열기 → 로딩 ─ 데이터 있음 → 성공
              ├── 데이터 없음 → 빈 상태
              └── 요청 실패   → 에러 ─ 다시 시도 → 로딩
```

폼은 `src/lib/validate.js`의 규칙을 통과해야 저장 요청을 보냅니다. 제목은 1~40자, 부위는 필수, 시간은 1~60 사이의 정수, 동작 순서는 1~1000자입니다. DB에도 같은 범위의 제약을 걸었습니다.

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

나머지 흐름도 같은 구조입니다.

- **목록**: `StretchListPage` → `useStretches` → `listStretches()` → `AsyncView` → `StretchList`
- **수정**: `StretchEditPage` → `useStretch(id)`로 기존 값 조회 → `StretchForm` → `updateStretch()` → 상세로 이동
- **삭제**: `StretchDetailPage` → 확인 버튼 → `deleteStretch()` → 목록으로 이동

상태 변경이 화면 변경으로 이어지는 다른 지점:

| 사용자가 한 일 | 상태를 바꾸는 함수 | 다시 그려지는 곳 |
| --- | --- | --- |
| 부위 필터 선택 | `setPart` | 목록 |
| 검색어 입력 | `setQuery` | 목록 |
| 폼에서 부위 선택 | `setValue('body_part', …)` | 인체 그림과 미리보기 |
| 삭제 누르기 | `setConfirming(true)` | "정말 삭제하기" 버튼 |
| 로그인 | `AuthContext`의 사용자 변경 | 상단 메뉴 |

### 6. Supabase를 고른 이유와 연동하며 어려웠던 점

Firebase와 비교해 Supabase를 골랐습니다.

- **데이터 모양이 표에 맞는다**: 루틴은 제목·부위·시간처럼 항목이 정해져 있습니다. Postgres에서는 "시간은 1~60" 같은 규칙을 DB에 직접 걸 수 있습니다.
- **서버를 따로 만들지 않아도 된다**: 브라우저가 DB에 바로 요청하고, 누가 무엇을 할 수 있는지는 RLS가 판단합니다.
- **로그인과 DB가 이어져 있다**: 로그인한 사용자 번호(`auth.uid()`)를 권한 규칙에서 그대로 씁니다.

| 어려웠던 점 | 원인 | 해결 |
| --- | --- | --- |
| 배포하면 접속 정보를 못 읽을 상황이었다 | Vite는 `VITE_`로 시작하는 값만 읽는데, Vercel 연동은 `NEXT_PUBLIC_SUPABASE_` 이름으로 등록한다 | 코드의 이름을 맞추고 `vite.config.js`의 `envPrefix`에 지정했다 |
| 관리자 키가 브라우저에 섞일 위험 | 연동이 DB 비밀번호와 관리자 키도 함께 등록한다 | 공개용 이름만 허용하고, 배포된 파일에 비밀값이 없는지 확인했다 |
| 권한이 없는 수정·삭제가 성공처럼 보인다 | RLS에 막히면 오류 없이 0건이 돌아온다 | 결과가 비면 실패로 처리했다 (`requireRow`) |
| 실패해도 `catch`로 가지 않는다 | Supabase는 예외 대신 `{ error }`를 돌려준다 | `run()`에서 예외로 바꿨다 |

### 7. 안전하게 만들기 위해 신경 쓴 것

- **권한은 DB에서 막는다**: 수정 버튼을 숨기는 것은 안내일 뿐입니다. 조회는 누구나, 등록은 로그인 사용자, 수정·삭제는 작성자만 되도록 RLS 정책을 걸었습니다.
- **조용한 실패를 드러낸다**: RLS에 막힌 수정·삭제는 오류 없이 0건으로 끝납니다. 결과가 비면 실패로 바꿔 화면에 알립니다.
- **설정이 빠지면 알려 준다**: 환경변수가 없으면 흰 화면 대신 무엇을 등록해야 하는지 보여 줍니다.

## 보너스 과제

- [x] **전역 상태**: `AuthContext`(로그인 사용자), `ToastContext`(알림)
- [x] **성능 최적화**: 검색 결과 계산에 `useMemo`, 카드에 `React.memo`. 검색어를 입력해도 내용이 같은 카드는 다시 그리지 않음
- [x] **인증과 보호 라우트**: 이메일·게스트 로그인, `ProtectedRoute`. 로그인 뒤 원래 가려던 화면으로 이동
