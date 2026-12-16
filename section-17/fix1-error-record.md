# Snapshots 2026-07-20

## Snapshot W01
- observed_value: KRW 21,000 / month
- source_type: WEB
- source_url: https://example.com/service-a/pricing
- source_published_at: 2026-07-19 (시간대 표기 없음)
- collected_at: 2026-07-20 09:00
- timezone: Asia/Seoul
- status: OK
- evidence: 가격표 '기본' 행의 'KRW 21,000 / month' 값, 응답 200 정상
- error_message: 없음

## Snapshot W02
- observed_value: 검색 필터 개선
- source_type: RSS
- source_url: https://example.com/service-b/changelog/feed
- source_published_at: 2026-07-14T08:00:00+09:00
- collected_at: 2026-07-20 09:02
- timezone: Asia/Seoul
- status: OK
- evidence: 피드 맨 위 항목 제목, 응답 200 정상
- error_message: 없음

## Snapshot W03
- observed_value:
- source_type: WEB
- source_url: https://example.com/agency-c/notice/2026-support
- source_published_at:
- collected_at: 2026-07-20 10:00
- timezone: Asia/Seoul
- status: ERROR
- evidence: 값을 읽지 못함
- error_message: 403 접근 거부 (10:00 첫 시도, 10:05 다시 시도 모두 같음)

W03의 `observed_value`와 `source_published_at`은 비워 뒀습니다. 어제 값인 `2026-07-25 18:00`은 W03 어디에도 남기지 않았습니다.

앞서 "세 대상 모두 값을 빈칸 없이 채워 줘"라고 하셨는데, W03의 두 칸은 이번 지시대로 비워 둔 것입니다.
