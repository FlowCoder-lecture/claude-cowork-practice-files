# Changes 2026-07-19

- baseline: tests/test_fixture_previous.md
- current: tests/test_fixture_current.md
- comparison_timezone: Asia/Seoul
- comparison_rules_version: 1
- recomputed: false

## Normalize

- price: 통화 코드 + 숫자 + 결제 주기 (예: KRW 19000 monthly). 통화와 주기는 지우지 않고, 환율로 바꾸지 않는다.
- date: YYYY-MM-DDTHH:MM:SS+09:00. 시간대 표기가 없으면 스냅샷 카드의 timezone을 쓴다.
- text: 양끝 공백 제거, 연속 공백 하나로 축소. 낱말과 문장부호는 지우지 않는다.

## Change W01

- state: CHANGED
- field: price
- previous_raw: KRW 21,000 / month
- current_raw: KRW 23,500 / month
- previous_normalized: KRW 21000 monthly
- current_normalized: KRW 23500 monthly
- first_observed_at: 2026-07-20 09:00 Asia/Seoul
- evidence_url: https://example.com/service-a/pricing
- confidence: HIGH
- note: 통화(KRW)와 주기(monthly)는 watchlist.md의 expected_currency, expected_interval과 같음

## Change W02

- state: UNCHANGED
- field: text
- previous_raw: 검색 필터 개선
- current_raw: 검색  필터 개선
- previous_normalized: 검색 필터 개선
- current_normalized: 검색 필터 개선
- first_observed_at: 2026-07-20 09:02 Asia/Seoul
- evidence_url: https://example.com/service-b/changelog/feed
- confidence: HIGH
- note: 연속 공백을 하나로 줄이면 값이 같아짐 (watchlist.md의 무시 변화에도 해당)

## Change W03

- state: UNKNOWN
- field: date
- previous_raw: 2026-07-25 18:00
- current_raw: (비어 있음)
- previous_normalized: (없음, current status가 ERROR라 정규화하지 않음)
- current_normalized: (없음, status ERROR이고 값이 비어 있음)
- first_observed_at: 2026-07-20 10:00 Asia/Seoul
- evidence_url: https://example.com/agency-c/notice/2026-support
- confidence: LOW
- note: current status ERROR (error_message: expected field not found)
