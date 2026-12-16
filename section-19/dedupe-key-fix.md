새 키 규칙은 `watch_id|current_normalized`입니다.

**키 재계산**

| 대상 | 계산 | 새 키 |
|---|---|---|
| A01 (기존) | W01 + 현재 값 `KRW 21000 monthly` | `W01\|KRW 21000 monthly` |
| 오늘 후보 | W01 + 현재 값 `KRW 23000 monthly` | `W01\|KRW 23000 monthly` |

**비교 결과:** 두 키가 다릅니다. 따라서 **SUPPRESSED가 아니고 NEW로 즉시 알림 대상**입니다. 이전 판정(SUPPRESSED)은 이 규칙에서는 뒤집힙니다.

**alert_state.md에서 고칠 구역: A01**

```
## A01
- dedupe_key: W01|KRW 21000 monthly
- watch_id: W01
- first_alerted_at: 2026-07-19 10:30 Asia/Seoul
- last_alerted_at: 2026-07-19 10:30 Asia/Seoul
- delivery_status: SENT
```

바뀌는 줄은 `dedupe_key` 하나입니다. 나머지 필드와 A01의 내용(19000→21000)은 그대로 둡니다.

**새로 더할 구역: A02**

```
## A02
- dedupe_key: W01|KRW 23000 monthly
- watch_id: W01
- first_alerted_at: 2026-07-26 <알림 발송 시각> Asia/Seoul
- last_alerted_at: 2026-07-26 <알림 발송 시각> Asia/Seoul
- delivery_status: PENDING
(A02의 내용: 기본 요금 KRW 21000 monthly → KRW 23000 monthly)
```

- A02의 번호는 A01 다음 순번으로 가정했습니다.
- 발송 시각은 아직 알 수 없어서 자리표시자로 두었습니다. 실제 발송 후에 채우고 `delivery_status`를 SENT로 바꾸면 됩니다.
- 알림을 아직 보내지 않았으므로 `delivery_status`는 PENDING으로 적었습니다.

