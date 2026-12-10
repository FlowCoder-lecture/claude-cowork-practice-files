# 실행 명세 (2026-07-27 월요일 실행용)

| 단계 | 입력 | 출력 | 다음 단계 조건 | 경로 확인 |
|---|---|---|---|---|
| COLLECT | 00_contract.md, new-source-candidates.md | 01_sources/source_index.md | 수집 상태의 판정이 READY | 있음 |
| DRAFT | 00_contract.md, 01_sources/source_index.md | 02_draft/draft.md | front matter의 status가 DRAFT | 있음 |
| REVIEW | 00_contract.md, 01_sources/source_index.md, 02_draft/draft.md | 03_review/review.md | overall이 PASS이고 blocking_issues가 0 | 있음 |
| PUBLISH_CANDIDATE | 02_draft/draft.md, 03_review/review.md, run_log.md | 04_publish/final.md | run_log.md의 이번 Run에 approved_by, approved_at, approved_file이 모두 있음 | 없음: run_log.md |

## Stop rules

- 입력 파일이 정해진 경로에 없으면 멈춘다. 이름이 비슷한 폴더나 파일을 대신 쓰지 않는다.
- 앞 단계의 상태가 다음 단계 조건과 다르면 멈춘다.
- 검토가 FAIL이면 수정 요청을 남기고 멈춘다.
- 사람 승인 값은 사람이 run_log.md의 이번 Run 아래에 직접 적는다. 04_publish/final.md에 남은 앞 실행의 승인 값은 이번 실행의 승인으로 보지 않는다.
- 사람 승인 값이 없으면 04_publish/final.md를 만들거나 고치지 않는다.
- 외부 게시는 하지 않는다.
- 같은 단계가 연속 두 번 실패하면 다시 시도하지 않고 사람에게 넘긴다.
