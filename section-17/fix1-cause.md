**W03은 값을 읽지 못했습니다.** 두 번 시도했는데 둘 다 403이었습니다. 그래서 오늘 관측값이 아니라 실패 기록으로 채웠습니다. W03의 `2026-07-25 18:00`은 어제 값이고, 오늘 확인한 값이 아닙니다. 실패 상태 라벨은 어제 파일에 `OK`만 있어서 `ERROR`로 정했습니다. 다른 라벨을 쓰시면 바꿔 주세요.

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
- observed_value: 수집 실패 — 오늘 관측값 없음 (직전 값: 2026-07-25 18:00, 2026-07-19 수집분)
- source_type: WEB
- source_url: https://example.com/agency-c/notice/2026-support
- source_published_at: 확인 불가 (403)
- collected_at: 2026-07-20 10:00 (10:05 재시도)
- timezone: Asia/Seoul
- status: ERROR
- evidence: 응답 403 접근 거부, 10:00 첫 시도와 10:05 재시도 결과 동일, 읽은 글자 없음
- error_message: 403 접근 거부 (10:00 첫 시도, 10:05 재시도 동일)

어제와 비교하면 W01과 W02는 값이 같고, W03은 확인하지 못했습니다.

- **W01:** 가격이 `KRW 21,000 / month`로 같습니다. 근거에는 오늘 읽은 글자에 있는 내용만 적었습니다. 오늘 원문에는 어제 근거에 있던 '월간 결제' 열 이름이 없습니다.
- **W02:** 맨 위 항목 제목과 게시 시각이 어제와 같습니다. 어제 근거에 있던 항목 ID는 오늘 원문에 없어서 뺐습니다.
