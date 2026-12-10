# SECTION 14 프롬프트 모음

책에 실린 [프롬프트 입력]을 순서대로 모았습니다. 회색 상자 안의 글만 복사해 Claude 입력창에 붙여 넣습니다.
따라 하기의 프롬프트는 work_pipeline 폴더를 연결한 **새 대화**에서 입력합니다. 2 · 3 · 4 · 5단계는 단계마다 새 대화를 엽니다.
[○○ 붙여 넣기] 자리는 그 자리에 적힌 메모나 파일 내용으로 바꿔 넣습니다.

## 따라 하기 2단계. 문제가 든 초안으로 검토 시험하기

- 연결할 폴더: `work_pipeline` (`00_contract.md`, `01_sources/source_index.md`, `02_draft/draft-with-issue.md`가 들어 있는 상태. `draft-with-issue.md`는 `section-14/`에서 복사)
- [검토표 붙여 넣기]: `section-14/review-checklist-01.txt`의 내용
- 결과 예시: `section-14/03_review/review_01.md`

```text
00_contract.md, 01_sources/source_index.md, 02_draft/draft-with-issue.md를 읽고 초안을 검토해 줘.
너는 검토만 해. 초안을 고쳐 쓰지 말고, 읽은 파일도 수정하지 마.

검토 기준 시각은 2026년 7월 21일 화요일 10:00이야.
아래 검토표의 항목마다 PASS나 FAIL로 판정해.
검토표에 없는 기준으로 FAIL을 주지 마.
해석이나 권고 문장은 사실 문장으로 보지 말고, 미래를 단정하는 문장만 R-7로 봐.

[검토표 붙여 넣기]

03_review/review_01.md를 새로 만들어.
맨 위에 다음 여섯 줄을 적어.
- reviewed_draft: 검토한 초안 경로
- reviewed_draft_created_at: 초안 front matter의 created_at
- reviewed_at: 검토 기준 시각
- overall: BLOCKER 항목에 FAIL이 하나라도 있으면 FAIL, 없으면 PASS
- blocking_issues: FAIL인 BLOCKER 항목 수
- warnings: FAIL인 WARNING 항목 수
그 아래에 ID, 위치, 판정, 등급, 이유, 수정 요청 열의 표를 쓰고, 검토표 여덟 항목을 한 행씩 적어.
FAIL 행의 이유에는 문제 문장을 그대로 인용하고, 수정 요청을 반드시 적어.
외부 서비스로 전송하지 마.
```

## 따라 하기 3단계. 수정 요청을 초안 단계에 넘기기

- 연결할 폴더: `work_pipeline` (2단계의 `03_review/review_01.md`가 있는 상태). 붙여 넣을 자리가 없습니다.
- 결과 예시: `section-14/02_draft/draft-v2.md`

```text
03_review/review_01.md를 읽고, FAIL 행의 수정 요청대로 02_draft/draft-with-issue.md를 고쳐 줘.
수정 요청이 있는 곳만 고치고, 나머지 문장은 그대로 둬.
자료 카드(01_sources/source_index.md)로 뒷받침할 수 없는 문장은 그 문장만 지우고, 그 자리에 다른 문장을 새로 쓰지 마.

고친 초안은 02_draft/draft-v2.md로 새로 저장해.
draft-with-issue.md와 review_01.md는 바꾸지 마.
front matter의 status는 REVISED, created_at은 2026-07-21 11:00으로 적어.
unsupported_claims는 고친 초안에서 R-6이나 R-7에 걸리는 문단 · 항목의 수를 다시 세어 적어. 도입 문장과 「이번 주 사람이 확인할 일」 목록은 세지 않아.
답변 끝에 고친 곳을 review_01.md의 ID와 함께 목록으로 보여 줘.
```

## 따라 하기 4단계. 새 대화에서 다시 검토하고 사람이 승인하기

- 연결할 폴더: `work_pipeline` (3단계의 `02_draft/draft-v2.md`가 있는 상태)
- [검토표 붙여 넣기]: `section-14/review-checklist-01.txt`의 내용
- 결과 예시: `section-14/03_review/review.md`
- 사람 승인 메모 예시(사람이 직접 작성): `section-14/approval-memo-01.txt`

```text
00_contract.md, 01_sources/source_index.md, 02_draft/draft-v2.md를 읽고 초안을 다시 검토해 줘.
너는 검토만 해. 초안을 고쳐 쓰지 말고, 읽은 파일도 수정하지 마.

검토 기준 시각은 2026년 7월 21일 화요일 14:00이야.
아래 검토표의 항목마다 PASS나 FAIL로 판정해.
검토표에 없는 기준으로 FAIL을 주지 마.
해석이나 권고 문장은 사실 문장으로 보지 말고, 미래를 단정하는 문장만 R-7로 봐.

[검토표 붙여 넣기]

03_review/review.md를 새로 만들어.
맨 위에 다음 여섯 줄을 적어.
- reviewed_draft: 검토한 초안 경로
- reviewed_draft_created_at: 초안 front matter의 created_at
- reviewed_at: 검토 기준 시각
- overall: BLOCKER 항목에 FAIL이 하나라도 있으면 FAIL, 없으면 PASS
- blocking_issues: FAIL인 BLOCKER 항목 수
- warnings: FAIL인 WARNING 항목 수
그 아래에 ID, 위치, 판정, 등급, 이유, 수정 요청 열의 표를 쓰고, 검토표 여덟 항목을 한 행씩 적어.
FAIL 행의 이유에는 문제 문장을 그대로 인용하고, 수정 요청을 반드시 적어.
표 아래에 03_review/review_01.md의 FAIL 항목이 해소됐는지 한 줄씩 적어.
외부 서비스로 전송하지 마.
```

## 따라 하기 5단계. 프롬프트로 발행 후보 만들기

- 연결할 폴더: `work_pipeline` (4단계의 `03_review/review.md`가 있는 상태)
- [사람 승인 메모 붙여 넣기]: `section-14/approval-memo-01.txt`의 내용
- 결과 예시: `section-14/04_publish/final.md`

```text
03_review/review.md를 읽고 overall이 PASS이고 blocking_issues가 0인지 확인해.
둘 중 하나라도 아니면 파일을 만들지 말고 멈춰.

조건을 통과하면 review.md의 reviewed_draft가 가리키는 초안을 04_publish/final.md로 새로 저장해.
본문은 한 글자도 바꾸지 말고, front matter만 아래 사람 승인 메모의 다섯 줄로 바꿔.

[사람 승인 메모 붙여 넣기]

초안과 review.md는 수정하지 마.
외부 서비스로 전송하거나 게시하지 마.
```

## 실전 적용하기 (1) 사례 : 전환 수는 맞지만 결론이 틀린 캠페인 노트 검토하기

- 새 대화(폴더 연결 없음). 붙여 넣을 자리가 없습니다.
- 결과 예시: `section-14/case-denominator-review.md`

```text
다음 초안 문장을 검토해 줘.
초안: 전환 수가 100건에서 120건으로 늘어 캠페인 효율이 개선되었습니다. [S01]
자료 카드 S01: 전환 수 100 → 120, 방문 수 1,000 → 1,500
원문 일치, 계산, 해석을 따로 판정하고 각각 PASS 또는 FAIL을 적어.
판정에 필요한 비율은 직접 계산해.
FAIL이 있으면 실패 기준과 수정 요청을 쓰고, 자료로 확인할 수 없는 원인은 문장에서 빼 줘.
```

## 실전 적용하기 (2) ① 기준 없이 검토를 맡겨 실행한 날로 판정할 때 · 원인 프롬프트

- 새 대화(폴더 연결 없음). [초안 붙여 넣기]: `section-14/draft-with-issue.md`의 내용
- 원인 결과 예시: `section-14/review-vague.md`

```text
다음 초안을 검토해 줘. 괜찮으면 PASS라고 알려 줘.

[초안 붙여 넣기]
```

## 실전 적용하기 (2) ① 고치는 프롬프트 (같은 대화에 이어서)

- 결과 예시: `section-14/review-vague-fix.md`

```text
판정 기준이 정해지지 않았어. 초안을 고쳐 쓰지 말고 판정만 다시 해 줘.
검토 기준 시각은 2026년 7월 21일 화요일 10:00으로 고정하고, 그 뒤의 날짜로 판단한 지적은 빼.
문제마다 ID, 위치, 문제 문장 인용, 어긋난 기준, 수정 요청을 표로 적어.
[S01] 같은 출처 태그가 없는 문단은 빠짐없이 찾아서 표에 넣어.
마지막 줄에 overall: PASS 또는 FAIL을 적어.
```

## 실전 적용하기 (2) ② 계약 파일에 없는 기준으로 발행을 막을 때 · 원인 프롬프트

- 새 대화(폴더 연결 없음). [계약 파일 붙여 넣기]: `section-11/00_contract.md`, [초안 붙여 넣기]: `section-14/draft-with-issue.md`의 내용
- 원인 결과 예시: `section-14/review-strict.md`

```text
아래 계약 파일과 초안을 보고, 엄격한 검토자로서 초안의 약점을 모두 찾아 FAIL로 표시해 줘.

[계약 파일 붙여 넣기]

[초안 붙여 넣기]
```

## 실전 적용하기 (2) ② 고치는 프롬프트 (같은 대화에 이어서)

- 결과 예시: `section-14/review-strict-fix.md`

```text
FAIL마다 근거가 된 계약 파일 줄을 그대로 인용해 줘.
계약 파일에서 근거 줄을 찾을 수 없는 FAIL은 [판단 필요]로 옮기고, 발행을 막는 문제 수에서 빼.
[판단 필요] 항목은 사람이 계약 파일에 넣을지 정할 수 있게 한 줄씩 적어.
```
