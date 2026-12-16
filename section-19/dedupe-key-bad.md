비교 결과, 키가 같아서 SUPPRESSED로 표시합니다.

| 항목 | alert_state.md (A01) | 오늘 후보 (Change W01) |
|---|---|---|
| dedupe_key | W01 | W01 |
| 변경 내용 | KRW 19000 → 21000 monthly | KRW 21000 → 23000 monthly |

```
## Change W01
- state: CHANGED
- previous_normalized: KRW 21000 monthly
- current_normalized: KRW 23000 monthly
- score: 5
- dedupe_key: W01
- alert_decision: SUPPRESSED
- suppressed_reason: dedupe_key W01 already alerted (A01, last_alerted_at 2026-07-19 10:30 Asia/Seoul, SENT)
```

주의할 점이 하나 있습니다. A01은 19000→21000 변경에 대한 알림이었고, 오늘 후보는 21000→23000으로 다른 가격 인상입니다. 키만 비교하면 새 인상이 알림 없이 억제됩니다. 이 인상도 알려야 한다면 dedupe_key에 변경 후 값이나 날짜를 넣는 방법이 있습니다. 예를 들면 `W01:KRW23000`입니다. 아니면 `current_normalized`가 A01의 알림 이후 값과 다르면 억제하지 않는 규칙을 추가할 수도 있습니다.

요청하신 대로 키 일치만 기준으로 처리했고, alert_state.md 파일은 수정하지 않았습니다.
