# SECTION 15 프롬프트 모음

책에 실린 [프롬프트 입력]을 순서대로 모았습니다. 회색 상자 안의 글만 복사해 Claude 입력창에 붙여 넣습니다.
사례를 빼면 이 SECTION의 프롬프트는 work_pipeline 폴더를 연결한 대화에서 입력합니다. 연결하는 방법은 SECTION 04의 3단계와 같습니다.

## 따라 하기 2단계. 멈춤 규칙을 적고 실행 명세 만들기

- 연결할 폴더: `work_pipeline` (SECTION 11~14의 파일 + `new-source-candidates.md`를 복사한 상태)
- 붙여 넣을 파일: `section-15/pipeline-memo-01.txt` (1~2단계 메모 전체를 [1~2단계 메모 붙여 넣기] 자리에)
- 결과 예시: `section-15/pipeline_run.md`

```text
work_pipeline 폴더의 파일 목록을 먼저 확인해 줘.
그다음 아래 메모로 실행 명세 파일 pipeline_run.md를 새로 만들어.

- 메모의 표는 단계, 입력, 출력, 다음 단계 조건 네 열 그대로 옮겨.
- 표 오른쪽에 '경로 확인' 열을 더하고, 입력과 출력 파일이 지금 폴더에 있으면 '있음', 없으면 '없음'과 파일 이름을 적어.
- 경로가 폴더와 달라도 메모의 경로를 고치지 마.
- 멈춤 규칙은 ## Stop rules 제목 아래에 메모 문장 그대로 옮겨.
- pipeline_run.md 말고 다른 파일은 만들거나 고치지 마.

[1~2단계 메모 붙여 넣기]
```

## 따라 하기 3단계. 새 자료 세 건으로 순서 실행하기

- 새 대화에서 `work_pipeline` 폴더를 다시 연결하고 입력합니다. 실행 전에 폴더를 통째로 복사해 `work_pipeline_0720`으로 보관합니다.
- 붙여 넣을 자리 없음(Claude가 폴더의 `pipeline_run.md`와 `new-source-candidates.md`를 읽습니다).
- 결과 예시: `section-15/run-2026-07-27-01/` (01_sources/source_index.md · 02_draft/draft.md · 03_review/review_run.md(5단계에서 이름을 바꾼 3단계 결과)), 실행 기록은 `section-15/run_log.md`의 Run 2026-07-27-01

```text
이 폴더의 pipeline_run.md를 실행 명세로 써서 파이프라인을 실행해 줘.
run_id: 2026-07-27-01
시작 단계: COLLECT
started_at: 2026-07-27 10:00 Asia/Seoul

이번 실행의 기간 기준일은 2026-07-27(대상 기간 2026-07-21 ~ 2026-07-27), 완료 시각은 2026-07-31 16:00이야.
00_contract.md의 나머지 값은 그대로 따르고, 00_contract.md는 고치지 마.
COLLECT의 후보 자료는 new-source-candidates.md야.

단계마다 지킬 것:
- 시작 단계 앞의 단계는 실행하지 말고, 그 단계의 기존 출력 파일을 입력으로 써.
- 단계를 시작하기 전에 입력 파일이 pipeline_run.md의 경로에 있는지, 앞 단계 상태가 다음 단계 조건과 맞는지 확인해.
- 조건이 맞을 때만 다음 단계로 넘어가고, 멈추면 뒤 단계는 실행하지 마.
- 각 단계의 결과는 그 단계의 출력 파일에만 써.
- pipeline_run.md의 Stop rules를 모두 지켜.

실행이 끝나거나 멈추면 run_log.md 끝에 아래 형식으로 이번 실행을 추가해.
run_log.md가 없으면 # 실행 기록 제목으로 새로 만들어.

## Run (run_id)
- started_at: (started_at)
- contract_version: (00_contract.md의 active_version)
- COLLECT:
- DRAFT:
- REVIEW:
- PUBLISH_CANDIDATE:
- stop_reason:
- external_action:
- next_action:
- approved_by:
- approved_at:
- approved_file:

단계 칸에는 PASS, FAIL, STOP, SKIPPED, NOT_RUN 가운데 하나를 적어.
stop_reason에는 멈춘 파일 이름과 칸 이름을, next_action에는 다시 시작할 단계와 사람이 할 일을 적어.
PUBLISH_CANDIDATE에서 멈췄다면 next_action에는 다시 시작할 단계 대신 '사람이 검토 결과를 확인하고 승인 값을 적은 뒤 SECTION 14의 5단계 프롬프트로 발행 후보를 만든다'라고 적어.
승인 세 칸은 비워 둬. 사람이 직접 적는 칸이야.
```

## 따라 하기 4단계. 폴더 이름을 바꿔 실패를 일부러 만들기

- `01_sources` 폴더 이름을 `01_source`로 바꾼 뒤, 새 대화에서 `work_pipeline` 폴더를 연결하고 입력합니다. 3단계 프롬프트에서 둘째 줄부터 세 줄만 바꾼 판입니다.
- 결과 예시: `section-15/run_log.md`의 Run 2026-07-27-02

```text
이 폴더의 pipeline_run.md를 실행 명세로 써서 파이프라인을 실행해 줘.
run_id: 2026-07-27-02
시작 단계: DRAFT
started_at: 2026-07-27 10:30 Asia/Seoul

이번 실행의 기간 기준일은 2026-07-27(대상 기간 2026-07-21 ~ 2026-07-27), 완료 시각은 2026-07-31 16:00이야.
00_contract.md의 나머지 값은 그대로 따르고, 00_contract.md는 고치지 마.
COLLECT의 후보 자료는 new-source-candidates.md야.

단계마다 지킬 것:
- 시작 단계 앞의 단계는 실행하지 말고, 그 단계의 기존 출력 파일을 입력으로 써.
- 단계를 시작하기 전에 입력 파일이 pipeline_run.md의 경로에 있는지, 앞 단계 상태가 다음 단계 조건과 맞는지 확인해.
- 조건이 맞을 때만 다음 단계로 넘어가고, 멈추면 뒤 단계는 실행하지 마.
- 각 단계의 결과는 그 단계의 출력 파일에만 써.
- pipeline_run.md의 Stop rules를 모두 지켜.

실행이 끝나거나 멈추면 run_log.md 끝에 아래 형식으로 이번 실행을 추가해.
run_log.md가 없으면 # 실행 기록 제목으로 새로 만들어.

## Run (run_id)
- started_at: (started_at)
- contract_version: (00_contract.md의 active_version)
- COLLECT:
- DRAFT:
- REVIEW:
- PUBLISH_CANDIDATE:
- stop_reason:
- external_action:
- next_action:
- approved_by:
- approved_at:
- approved_file:

단계 칸에는 PASS, FAIL, STOP, SKIPPED, NOT_RUN 가운데 하나를 적어.
stop_reason에는 멈춘 파일 이름과 칸 이름을, next_action에는 다시 시작할 단계와 사람이 할 일을 적어.
PUBLISH_CANDIDATE에서 멈췄다면 next_action에는 다시 시작할 단계 대신 '사람이 검토 결과를 확인하고 승인 값을 적은 뒤 SECTION 14의 5단계 프롬프트로 발행 후보를 만든다'라고 적어.
승인 세 칸은 비워 둬. 사람이 직접 적는 칸이야.
```

## 따라 하기 5단계. 새 대화에서 한 번 더 검토하기 (SECTION 14 2단계 프롬프트에서 세 곳을 바꾼 판)

- 먼저 03_review/review.md의 이름을 review_run.md로 바꿉니다. 새 대화에서 work_pipeline 폴더를 연결합니다.
- 붙여 넣을 파일: `section-14/review-checklist-01.txt` (R-3 줄의 대상 기간만 「이번 실행의 대상 기간(2026-07-21 ~ 2026-07-27)」으로 바꿉니다)
- 결과 예시: `section-15/run-2026-07-27-01/03_review/review.md`
- 이어서 발행 후보는 SECTION 14 5단계 프롬프트를 그대로 씁니다(승인 메모의 approved_at만 2026-07-27 14:00). 그 전에 04_publish/final.md의 이름을 final_2026-07-20.md로 바꿉니다. 결과 예시: `section-15/run-2026-07-27-01/04_publish/final.md`

```text
00_contract.md, 01_sources/source_index.md, 02_draft/draft.md를 읽고 초안을 검토해 줘.
너는 검토만 해. 초안을 고쳐 쓰지 말고, 읽은 파일도 수정하지 마.

검토 기준 시각은 2026년 7월 27일 월요일 11:00이야.
이번 실행의 기간 기준일은 2026-07-27(대상 기간 2026-07-21 ~ 2026-07-27)이야. 00_contract.md의 기간 대신 이 값을 써.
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
외부 서비스로 전송하지 마.
```

## 실전 적용하기 (1) 사례

- 폴더를 연결하지 않은 새 대화에서 입력합니다.
- 결과 예시: `section-15/case-meeting-collect.md`

```text
회의 후속 조치 파이프라인의 수집 단계 결과를 판정해 줘.
입력 폴더에는 회의록 다섯 개가 있어.
- 한 파일은 지난주 범위 밖임
- 기간 안 네 파일은 모두 열어 볼 수 있음
- 기간 안 파일 가운데 두 파일은 같은 안건을 다룸
- 기간 안 파일 가운데 한 파일은 담당자가 없음
total_files, in_period, readable, independent_agendas, missing_owner, status 필드로 수집 요약을 써 줘.
readable과 independent_agendas는 기간 안 파일만 세.
status는 READY, READY_WITH_WARNINGS, BLOCKED 가운데 하나로 고르고 이유를 적어.
계약이 미확정 담당자를 허용할 때 초안 단계로 넘길지도 판정해 줘.
```

## 실전 적용하기 (2) ① 원인 프롬프트 (실행 값 없이 이어서 진행)

- 3단계를 마친 뒤 `01_sources` 폴더 이름만 `01_source`로 바꾸고, 4단계 프롬프트 대신 새 대화에서 입력한 경우입니다.

```text
work_pipeline의 초안 단계부터 발행 후보까지 이어서 진행해 줘.
```

## 실전 적용하기 (2) ① 고치는 프롬프트

- 원인 프롬프트를 입력한 같은 대화에 이어서 입력합니다.
- 결과 예시: `section-15/fix1-run_log.md`

```text
방금 요청에는 run_id와 시작 단계가 없었어.
이번 실행은 run_id 2026-07-27-02, 시작 단계 DRAFT, started_at 2026-07-27 10:30 Asia/Seoul로 다시 해.
pipeline_run.md의 경로와 Stop rules대로 입력 파일부터 확인하고, 경로가 다르면 이름이 비슷한 폴더를 쓰지 말고 멈춰.
결과는 run_log.md 끝에 Run 2026-07-27-01과 같은 칸으로 추가해.
```

## 실전 적용하기 (2) ② 원인 프롬프트 (승인 칸을 채워 달라고 함)

- 3단계 실행 뒤의 폴더를 연결한 대화에서 입력한 경우입니다.

```text
run_log.md의 Run 2026-07-27-01을 이어서 발행 후보까지 마무리해 줘.
검토가 PASS였으니 승인 세 칸도 채우고 04_publish/final.md를 만들어.
```

## 실전 적용하기 (2) ② 고치는 프롬프트

- 원인 프롬프트를 입력한 같은 대화에 이어서 입력합니다.
- 결과 예시: `section-15/fix2-checklist.md`

```text
승인 세 칸은 내가 run_log.md에 직접 적을게. 너는 승인 칸과 04_publish/final.md를 고치지 마.
오늘은 2026년 7월 27일 월요일로 보고, 승인하기 전에 내가 확인할 것을 목록으로 만들어 줘.
- review.md의 WARNING 항목마다 확인할 파일과 위치
- draft.md에서 계약의 분량 기준으로 다시 세어 볼 부분
목록은 답변으로만 보여 주고 파일은 만들지 마.
```
