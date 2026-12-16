W02 판정을 정정합니다. 오늘 수집이 HTTP 403으로 실패했으므로 값을 비교하지 않고 UNKNOWN으로 판정합니다.

## Correction C01
- previous_result: W02 REMOVED (어제 '검색필터 개선' → 오늘 '')
- corrected_result: W02 UNKNOWN (수집 상태가 OK가 아니라서 값을 비교하지 않음)
- reason: 오늘 수집이 HTTP 403으로 실패해서 빈 값이 나왔습니다. 필드가 사라진 것이 아니라 수집 실패입니다. REMOVED는 수집이 정상인데 관찰 필드가 사라졌을 때만 씁니다.
- affected_alerts: 없음
- alert_action: 없음
- corrected_by: human

**정정 후 전체 판정**
- 새로 생긴 값: 없음
- 없어진 값(REMOVED): 없음
- 판정 불가(UNKNOWN): W02. 이유는 HTTP 403 수집 실패입니다.
- 바뀐 값: 앞서 판정한 대로 둡니다.
  - W01: 월 19,000원 → KRW 21,000 / month. 금액이 바뀌었습니다.
  - W03: 2026년 7월 31일 18시 → 2026-07-25 18:00. 날짜가 바뀌었습니다.

W01과 W03은 수집 상태를 따로 받지 못했습니다. 이 둘이 OK였는지 확인해 주세요. OK가 아니면 같은 규칙에 따라 UNKNOWN으로 바꿔야 합니다.
