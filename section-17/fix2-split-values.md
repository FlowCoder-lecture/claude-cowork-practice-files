id: W01
snapshot_date: 2026-07-18
status: OK

observed_value:
  value: 기본 월 19,000원
  source: WEB 가격표
  read_at: 2026-07-18 09:00

current_value:
  value: 기본 월 19,000원
  source: WEB 가격표
  read_at: 2026-07-18 09:00

announced_value:
  value: 기본 월 21,000원
  effective_date: 2026-07-19
  source: RSS 공지
  read_at: 2026-07-18T09:30:00+09:00

- `observed_value`와 `current_value`는 WEB 가격표(09:00 수집)에서 읽은 19,000원입니다.
- `announced_value`에는 RSS 공지의 21,000원과 적용일 7월 19일을 함께 적었습니다. 공지는 같은 날 09:30에 게시됐습니다.
- 7월 19일 값은 넣지 않았습니다. 그날 가격표를 다시 읽은 뒤 그날 스냅샷에 적으시면 됩니다.
- `read_at`은 WEB은 수집 시각, RSS는 게시 시각을 썼습니다. RSS를 실제로 읽은 시각이 게시 시각과 다르면 그 시각으로 바꿔 주세요.
