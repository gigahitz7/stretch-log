-- Supabase 대시보드 > SQL Editor에 붙여 넣고 한 번 실행합니다.
create table public.stretches (
  id bigint generated always as identity primary key,
  user_id uuid default auth.uid() references auth.users (id) on delete cascade,
  title text not null check (char_length(trim(title)) between 1 and 40),
  body_part text not null check (body_part in ('neck', 'shoulder', 'wrist', 'back', 'hip', 'leg')),
  minutes integer not null check (minutes between 1 and 60),
  content text not null check (char_length(trim(content)) between 1 and 1000),
  created_at timestamptz not null default now()
);

-- 조회는 누구나, 등록은 로그인한 사람, 수정과 삭제는 작성자만
alter table public.stretches enable row level security;

create policy "누구나 조회" on public.stretches
  for select to anon, authenticated using (true);
create policy "본인 이름으로 등록" on public.stretches
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "작성자만 수정" on public.stretches
  for update to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "작성자만 삭제" on public.stretches
  for delete to authenticated using ((select auth.uid()) = user_id);

revoke all on public.stretches from anon, authenticated;
grant select on public.stretches to anon, authenticated;
grant insert, update, delete on public.stretches to authenticated;

-- 첫 화면이 비어 보이지 않게 넣는 예시 (작성자가 없어 아무도 수정할 수 없음)
insert into public.stretches (user_id, title, body_part, minutes, content) values
  (null, '모니터 앞 목 옆선 늘리기', 'neck', 2, E'등을 펴고 앉습니다.\n오른손으로 머리를 살짝 감싸 오른쪽으로 기울입니다.\n15초 유지하고 반대쪽도 반복합니다.'),
  (null, '문틀에 기대 가슴 열기', 'shoulder', 3, E'문틀에 팔꿈치를 어깨 높이로 댑니다.\n한 발을 앞으로 내디디며 가슴을 천천히 엽니다.\n20초씩 세 번 반복합니다.'),
  (null, '키보드 쉬는 시간 손목 풀기', 'wrist', 1, E'팔을 앞으로 뻗고 손바닥을 바깥으로 향합니다.\n반대 손으로 손가락을 몸 쪽으로 가볍게 당깁니다.\n양쪽을 15초씩 합니다.');
