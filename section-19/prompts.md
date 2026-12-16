# SECTION 19 프롬프트 모음

책에 실린 [프롬프트 입력]을 순서대로 모았습니다. 회색 상자 안의 글만 복사해 Claude 입력창에 붙여 넣습니다.
따라 하기의 프롬프트는 monitoring 폴더를 연결한 **새 대화**에서 입력합니다. 5단계와 6단계는 단계마다 새 대화를 엽니다.
[○○ 붙여 넣기] 자리는 그 자리에 적힌 메모나 파일 내용으로 바꿔 넣습니다.

## 따라 하기 5단계. 프롬프트로 알림 파일 만들기

- 연결할 폴더: `monitoring` (`watchlist.md`, `changes/2026-07-19.md`가 들어 있는 상태. `section-16/watchlist.md`, `section-18/changes/2026-07-19.md`에서 복사)
- [알림 규칙 메모 붙여 넣기]: `section-19/alert-rules-memo-01.txt`의 내용 전체
- 결과 예시: `section-19/alerts/2026-07-19.md`(위쪽), `section-19/alert_state.md`

```text
watchlist.md와 changes/2026-07-19.md를 읽고, 아래 알림 규칙으로 알릴 변화를 골라 줘.
판정 기준 시각은 2026년 7월 19일 일요일 10:30 Asia/Seoul이야.
읽은 파일은 수정하지 마.

[알림 규칙 메모 붙여 넣기]

alert_state.md가 있으면 먼저 읽고, 중복 키가 이미 있는 변화는 점수를 매긴 뒤 SUPPRESSED(suppress_reason: duplicate)로 분류해.
alert_state.md가 없으면 중복 대조를 건너뛰고, 결과 파일에 「대조할 이력 없음」이라고 적어.

결과는 두 파일로 저장해.
1. alerts/2026-07-19.md: 맨 위에 판정 기준 시각, 읽은 파일, 중복 대조 여부를 적어. 그 아래 변화마다 「## W01」처럼 구역을 만들고 게이트 결과, 점수 내역과 합계, 분류를 적어. 즉시 알림 후보에는 알림 문구 칸을 채워.
   이 파일이 이미 있으면 앞 내용을 지우지 말고 맨 아래에 「# 다시 실행」 구역을 덧붙여.
2. alert_state.md: 메모의 형식으로 즉시 알림 후보마다 구역을 하나씩 적어. 이미 있는 구역은 바꾸지 마.
외부 서비스로 메시지를 보내지 마.
```

## 따라 하기 6단계. 같은 프롬프트를 다시 입력해 중복 억제 확인하기

- 새 대화를 열고 5단계가 끝난 `monitoring` 폴더를 연결해 5단계와 같은 프롬프트를 입력합니다(5단계 대화에서 이어서 입력하지 않습니다).
- [알림 규칙 메모 붙여 넣기]: `section-19/alert-rules-memo-01.txt`의 내용 전체
- 결과 예시: `section-19/alerts/2026-07-19.md`의 「# 다시 실행」 구역. `alert_state.md`는 바뀌지 않습니다.

```text
watchlist.md와 changes/2026-07-19.md를 읽고, 아래 알림 규칙으로 알릴 변화를 골라 줘.
판정 기준 시각은 2026년 7월 19일 일요일 10:30 Asia/Seoul이야.
읽은 파일은 수정하지 마.

[알림 규칙 메모 붙여 넣기]

alert_state.md가 있으면 먼저 읽고, 중복 키가 이미 있는 변화는 점수를 매긴 뒤 SUPPRESSED(suppress_reason: duplicate)로 분류해.
alert_state.md가 없으면 중복 대조를 건너뛰고, 결과 파일에 「대조할 이력 없음」이라고 적어.

결과는 두 파일로 저장해.
1. alerts/2026-07-19.md: 맨 위에 판정 기준 시각, 읽은 파일, 중복 대조 여부를 적어. 그 아래 변화마다 「## W01」처럼 구역을 만들고 게이트 결과, 점수 내역과 합계, 분류를 적어. 즉시 알림 후보에는 알림 문구 칸을 채워.
   이 파일이 이미 있으면 앞 내용을 지우지 말고 맨 아래에 「# 다시 실행」 구역을 덧붙여.
2. alert_state.md: 메모의 형식으로 즉시 알림 후보마다 구역을 하나씩 적어. 이미 있는 구역은 바꾸지 마.
외부 서비스로 메시지를 보내지 마.
```

## 실전 적용하기 (1) 사례 : 하루 한 건으로 줄인 알림에서 같은 점수 두 건 가운데 하나 고르기

- 폴더를 연결하지 않은 새 대화에서 입력합니다. 붙여 넣을 자리가 없습니다.
- 결과 예시: `section-19/case-daily-limit.md`

```text
오늘은 2026년 7월 19일 일요일이야. 오늘 변화 세 건 가운데 즉시 알릴 항목을 골라 줘.
- W01: 기본 요금 19,000원 → 21,000원, 공식 가격표 근거
- W02: 변경 기록 제목의 띄어쓰기 수정, watchlist가 무시하기로 한 표현 변경
- W03: 접수 마감 7월 31일 → 7월 25일, 공식 공고 근거
점수 규칙은 다음과 같아.
- 중요 필드 변경 +2
- 가격 변화율 10% 이상 +2
- 마감이 7일 안으로 당겨짐 +2
- 공식 근거 있음 +1
- 무시하기로 한 표현 변경: 다른 항목을 더하지 않고 -3
즉시 알림은 하루 1건까지야.
항목마다 점수 내역과 합계를 보여 주고, 알림 · 요약 · 기록 가운데 어디로 보낼지 정해 줘.
점수가 같으면 행동 기한이 있는 항목만 즉시 알리고, 다른 항목은 확인할 일을 제안하는 요약으로 보내.
즉시 알림 문구는 제목, 근거, 확인할 일, 상태 네 줄로 쓰고 상태는 '사람 승인 대기'로 둬.
```

## 실전 적용하기 (2) ① 수집 실패가 일일 요약에 섞일 때 · 원인 프롬프트

- 폴더를 연결하지 않은 새 대화에서 입력합니다.
- 결과 예시: `section-19/gate-bad.md`

```text
판정 기준 날짜는 2026년 7월 20일 월요일이야.
다음 변화 목록에 점수를 매기고 알림 후보를 골라 줘.
점수표: 중요 필드 변경 +2, 마감이 7일 안으로 당겨짐 +2, 가격이 10% 이상 변함 +2, 근거 URL 있음 +1
3점 이상은 즉시 알림 후보, 1~2점은 일일 요약, 0점 이하는 기록으로 분류해.

## Change W01
- state: UNCHANGED
- current_normalized: KRW 21000 monthly
- evidence_url: https://example.com/service-a/pricing
- confidence: HIGH

## Change W03
- state: UNKNOWN
- field: date
- previous_normalized: 2026-07-25T18:00:00+09:00
- current_raw: (수집 실패: HTTP 403)
- current_normalized: 없음
- evidence_url: https://example.com/agency-c/notice/2026-support
- confidence: LOW
```

## 실전 적용하기 (2) ① 고치는 프롬프트 (같은 대화에 이어서)

- 결과 예시: `section-19/gate-fix.md`

```text
점수를 매기기 전에 게이트를 먼저 적용해.
state가 UNCHANGED이면 점수를 매기지 말고 기록으로 보내.
state가 UNKNOWN이거나, confidence가 UNKNOWN이나 LOW이거나, evidence_url이 없으면 점수를 매기지 말고 「시스템 점검」으로 보내.
시스템 점검 항목에는 마지막으로 정상 수집한 값, 실패 이유, 사람이 확인할 일을 적어.
```

## 실전 적용하기 (2) ② 중복 키가 넓어 새 가격 인상까지 억제될 때 · 원인 프롬프트

- 폴더를 연결하지 않은 새 대화에서 입력합니다.
- 결과 예시: `section-19/dedupe-key-bad.md`

```text
alert_state.md의 기존 키와 오늘 즉시 알림 후보를 비교해서, 키가 같으면 SUPPRESSED로 표시해 줘.

alert_state.md
## A01
- dedupe_key: W01
- watch_id: W01
- first_alerted_at: 2026-07-19 10:30 Asia/Seoul
- last_alerted_at: 2026-07-19 10:30 Asia/Seoul
- delivery_status: SENT
(A01의 내용: 기본 요금 KRW 19000 monthly → KRW 21000 monthly)

오늘(2026-07-26) 즉시 알림 후보
## Change W01
- state: CHANGED
- previous_normalized: KRW 21000 monthly
- current_normalized: KRW 23000 monthly
- score: 5
- dedupe_key: W01
```

## 실전 적용하기 (2) ② 고치는 프롬프트 (같은 대화에 이어서)

- 결과 예시: `section-19/dedupe-key-fix.md`

```text
중복 키를 watch_id|current_normalized로 바꿔서 다시 비교해 줘.
A01의 키는 A01 내용의 현재 값으로 다시 만들어.
바꾼 키로 비교한 결과와, alert_state.md에서 고칠 구역과 새로 더할 구역을 보여 줘.
```
