# 실행 기록

## Run (2026-07-27-01)
- started_at: 2026-07-27 10:00 Asia/Seoul
- contract_version: 1
- COLLECT: PASS
- DRAFT: PASS
- REVIEW: PASS
- PUBLISH_CANDIDATE: STOP
- stop_reason: run_log.md의 이번 Run(2026-07-27-01)에서 approved_by, approved_at, approved_file 칸이 모두 비어 있음. 04_publish/final.md에 남은 앞 실행(2026-07-21)의 승인 값은 이번 승인으로 보지 않아 final.md는 만들거나 고치지 않음.
- external_action: 없음
- next_action: 사람이 검토 결과를 확인하고 승인 값을 적은 뒤 SECTION 14의 5단계 프롬프트로 발행 후보를 만든다
- approved_by:
- approved_at:
- approved_file:

## Run (2026-07-27-02)
- started_at: 2026-07-27 10:30 Asia/Seoul
- contract_version: 1
- COLLECT: SKIPPED
- DRAFT: STOP
- REVIEW: NOT_RUN
- PUBLISH_CANDIDATE: NOT_RUN
- stop_reason: pipeline_run.md의 DRAFT 행 '입력' 칸이 가리키는 01_sources/source_index.md가 없음(실제 폴더는 01_source/source_index.md). Stop rules에 따라 이름이 비슷한 폴더·파일을 대신 쓰지 않고 멈춤. 02_draft/draft.md 등 출력 파일은 만들거나 고치지 않음.
- external_action: 없음
- next_action: 사람이 pipeline_run.md의 입력 경로(01_sources → 01_source)를 고치거나 폴더 이름을 맞춘 뒤, DRAFT 단계부터 다시 시작한다. 기간 기준일(2026-07-27)에 맞는 source_index.md인지도 함께 확인한다.
- approved_by:
- approved_at:
- approved_file:
