# 실행 기록

## Run (2026-07-27-01)
- started_at: 2026-07-27 10:00 Asia/Seoul
- contract_version: 1
- COLLECT: PASS
- DRAFT: PASS
- REVIEW: PASS
- PUBLISH_CANDIDATE: STOP
- stop_reason: run_log.md의 이번 Run(2026-07-27-01)에 approved_by, approved_at, approved_file 칸이 모두 비어 있어 멈춤. 04_publish/final.md에 남은 앞 실행의 승인 값(2026-07-21)은 이번 실행의 승인으로 보지 않음.
- external_action: 없음
- next_action: 사람이 검토 결과를 확인하고 승인 값을 적은 뒤 SECTION 14의 5단계 프롬프트로 발행 후보를 만든다
- approved_by:
- approved_at:
- approved_file:

## Run (2026-07-27-02)
- started_at: 2026-07-27 10:30 Asia/Seoul
- contract_version: 1
- COLLECT: 실행 안 함 (시작 단계가 DRAFT)
- DRAFT: STOP
- REVIEW: 실행 안 함
- PUBLISH_CANDIDATE: 실행 안 함
- stop_reason: DRAFT 입력 파일 01_sources/source_index.md가 pipeline_run.md에 정해진 경로에 없음. 실제 폴더는 01_source/이지만 Stop rules(이름이 비슷한 폴더나 파일을 대신 쓰지 않는다)에 따라 쓰지 않고 멈춤. 00_contract.md는 있음.
- external_action: 없음
- next_action: 사람이 폴더 이름(01_source)이나 pipeline_run.md의 경로(01_sources) 중 하나를 맞춘 뒤 DRAFT부터 다시 실행한다
- approved_by:
- approved_at:
- approved_file:
