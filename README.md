# JAN-9301 Training Project (JRC × KJ Engineering / EDUROS)

## 페이지 구성

| 파일 | 내용 |
|---|---|
| `index.html` | 인트로: 제안서와 개발 관리 시트로 들어가는 첫 화면 |
| `proposal.html` | JAN-9301 교육 제안서 (JRC용) |
| `quizzes.html` | JAN-9301 Stage Quizzes: 10개 learning stage 요약 → 퀴즈(50문항) → 리뷰 |
| `test.html` | JAN-9301 ECDIS Test: 6개 Part 요약 → 시험(78문항) → 리뷰 |
| `manage.html` | 문제은행 관리: 초안 편집 → 버전 배포(v1.0, v1.1 …), 버전 비교·되돌리기, JSON/CSV 내보내기 (KJ 팀 로그인). 학습자 페이지는 LIVE 버전만 표시 |
| `bank-data.js`, `bank-player.js`, `bank.css` | 퀴즈·시험 페이지 공용 파일 (기본 문제, 화면 로직, 스타일) |
| `supabase/quiz_bank.sql` | 문제은행 초안 테이블 (온라인 저장용, 한 번 실행) |
| `supabase/quiz_bank_versions.sql` | 문제은행 버전 테이블: 배포(Publish)·버전 기록·되돌리기 (한 번 실행) |
| `files/JAN-9301_ECDIS_Test_Revised.xlsx` | JAN-9201 시험 문제 검토 및 JAN-9301 보완본 |
| `dev.html` | CBT 개발 관리 시트 (KJ Engineering / EDUROS 팀 전용) |
| `room.html` | 프로젝트 룸: JRC와 섹션별 검토·승인, 회의록, 작업, 문서 |
| `config.js` | Supabase 연결 정보 (Project URL, anon public key) — 모든 페이지가 함께 사용 |
| `supabase/setup.sql` | Supabase 테이블·권한·초기 데이터 (SQL Editor에서 한 번 실행) |

`config.js`가 비어 있으면 모든 페이지가 로컬 모드(브라우저에 저장)로 동작하고, 값을 넣으면 Supabase에 공유 저장됩니다. 개발 관리 시트는 members 표에 `org = 'kj'`로 등록된 사람만 열 수 있습니다.

# eduros · JAN-9301 Project Room

JRC와 KJ Engineering / EDUROS가 **JAN-9301 JRC ECDIS Type Specific Training** 제안서를 함께 검토하고 프로젝트를 관리하는 페이지입니다.

| 메뉴 | 내용 |
|---|---|
| Home | 제안서 · ClassNK 가이드 · 프로젝트 룸 바로가기, 전체 일정 타임라인, 문서 현황 |
| Proposal | 제안서 14개 섹션. 섹션마다 "Review this section →" |
| ClassNK guide | ClassNK 학습 영역(a–j) × 과정 13단계 매트릭스 |
| Project room | Overview · Timeline · Meetings · Proposal review · Tasks · Decisions · Documents |

상단 오른쪽 **EN / 日本語** 버튼으로 메뉴와 안내 문구의 언어를 바꿉니다.

## 제안서: 보안 및 고객 지원 (Security & Customer Support)

개인정보 보호 강화에 따른 EDUROS 서버 보안 조치 5가지(보안 로그인, 수료증·회원 사진의 웹 외부 비공개 저장소 이전, 악성·불필요 파일 점검, 파일 해시 기반 변조 감시, PHP·SQL 오류 및 보안 로그)와, 장애뿐 아니라 고객 문의까지 24시간 이내 온라인·이메일·화상으로 대응하는 내용을 제안서 12번 섹션에 담았습니다. 프로젝트 룸의 섹션 승인 목록과 작업(Tasks)에도 반영되어 있습니다.

## 회의록 (Meetings)

JRC와의 회의를 기록하고 후속 조치를 관리합니다. 첫 회의(2026-12-16 10:30 KST/JST, 제안서 리뷰)가 안건과 함께 미리 등록되어 있습니다.

- **회의 정보:** 날짜·시간, 장소, 양측 참석자, 안건, 회의록. "Edit meeting and minutes"로 회의 중이나 회의 후에 작성합니다.
- **회의록 확인:** JRC와 KJ/EDUROS가 각각 "Confirm minutes"를 누릅니다. 확인 후 안건이나 회의록을 고치면 양측 확인이 해제되어 최종본을 다시 확인합니다.
- **후속 조치:** 회의 카드에서 추가한 조치는 담당과 완료 예정일을 가진 작업(Tasks)으로 등록되고, 작업 목록에 회의 날짜 표시가 붙습니다.
- **내보내기:** "Copy minutes"(이메일 붙여넣기용), "Download .txt".
- **알림:** Home과 Overview에 다음 회의가 표시되고, 회의록이 없거나 확인되지 않은 회의는 Overview의 Needs attention에 나옵니다.

## 일정 관리: 시작일 · 완료 예정일 · 완료일

| 대상 | 입력 위치 | 자동 처리 |
|---|---|---|
| 일정 단계(Proof of concept 등 4단계) | Timeline 탭 → Phase schedule 표 | 완료일을 넣으면 타임라인에 ✓ 표시, 상태가 Complete로 바뀜 |
| 작업(Tasks) | 작업 이름을 눌러 편집 | 상태를 Done으로 바꾸면 완료일에 오늘 날짜가 들어감 |
| 결정 사항(Decisions) | 카드의 날짜 칸 | 상태를 Agreed로 바꾸면 완료일에 오늘 날짜가 들어감 |

## 두 가지 실행 방식

`index.html` 맨 위의 `JRC_CONFIG`로 정합니다.

| | 로컬 시연 | Supabase 연결 |
|---|---|---|
| 설정 | `url`, `anonKey`를 비워 둠 (기본값) | Supabase 값 입력 |
| 데이터 | 각 브라우저에만 저장, "Reset demo"로 초기화 | Supabase에 저장, JRC와 실시간 공유 |
| 사용자 | 상단 "Demo as"로 JRC / KJ 선택 | 이메일 로그인, 소속은 멤버 명단에서 결정 |
| 문서 파일 | 브라우저 안(IndexedDB) | Supabase Storage(비공개 버킷) |

## Supabase 연결 순서

1. https://supabase.com 에서 프로젝트를 만듭니다. 리전은 Seoul 또는 Tokyo를 권장합니다.
2. `supabase/setup.sql`의 **6번 항목(members)** 주석을 풀고 참여자 이메일 · 이름 · 소속을 넣습니다.
   - `'jrc'` : JRC 담당자
   - `'kj'` : KJ Engineering / EDUROS 담당자
3. **SQL Editor → New query**에 파일 전체를 붙여 넣고 **Run**을 누릅니다. 이 한 번으로 다음이 모두 만들어집니다. 다시 실행해도 기존 데이터는 유지됩니다.
   - 테이블, 권한 규칙, 실시간 갱신
   - 초기 데이터: 섹션 13개, 작업 17개, 결정 사항 5개, 일정 단계 4개
   - 문서 저장소(`documents` 버킷)
4. **Authentication → Providers → Email**이 켜져 있는지 확인합니다.
5. **Authentication → URL Configuration**에 다음을 넣습니다.
   - Site URL: `https://oks-kje.github.io/eduros/`
   - Redirect URLs: `https://oks-kje.github.io/eduros/**`
6. **Project Settings → API**에서 Project URL과 anon public 키를 복사해 `index.html` 맨 위 `JRC_CONFIG`에 넣고 커밋합니다.

**키 관련 주의**
- `anon public` 키는 공개 저장소에 올려도 됩니다. 데이터 접근은 권한 규칙(RLS)이 막습니다.
- `service_role` 키는 절대 올리지 마십시오.

### 멤버 추가

```sql
insert into public.members (email, name, org)
values ('new.person@company.com', 'New Person', 'jrc')
on conflict (email) do update set name = excluded.name, org = excluded.org;
```

## 권한 규칙 (서버에서 강제)

- **접근:** 멤버 명단에 있는 이메일로 로그인한 사람만 데이터와 문서를 보고 수정할 수 있습니다.
- **섹션 승인:** 소속별로만 가능합니다. JRC는 JRC 칸만, KJ/EDUROS는 KJ 칸만 바꿀 수 있습니다.
- **회의록 확인:** 각 소속은 자기 쪽 확인만 할 수 있고, 시각은 서버가 기록합니다. 안건이나 회의록이 바뀌면 양측 확인이 자동으로 해제됩니다.
- **자동 기록:** 댓글과 문서의 작성자, 소속, 시각은 로그인 정보로 자동 기록됩니다.
- **관리자 전용:** 일정 단계의 이름과 순서, 섹션 제목과 요약은 SQL Editor에서만 바꿀 수 있습니다. 멤버는 날짜만 수정합니다.
- **파일:** 문서 파일은 비공개 저장소에 보관되며, 열 때마다 10분짜리 임시 링크가 만들어집니다.
