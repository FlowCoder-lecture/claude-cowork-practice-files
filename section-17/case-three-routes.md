## Raw W02-WEB
- item_id: changelog-2026-0721
- 제목: 알림 묶음 설정 추가
- 게시: 2026-07-21 08:00 +0900

## Raw W02-RSS
- item_id: changelog-2026-0721
- 제목: 알림 묶음 설정 추가
- 게시: 2026-07-21T08:00:00+09:00

## Raw W02-MCP
- item_id: changelog-2026-0721
- 제목: 알림 묶음 설정 추가
- 게시: 2026-07-21 08:00 Asia/Seoul

## 게시 시각 정규화

| 경로 | 받은 표기 | 통일 형식 |
|---|---|---|
| WEB | 2026-07-21 08:00 +0900 | 2026-07-21T08:00:00+09:00 |
| RSS | 2026-07-21T08:00:00+09:00 | 2026-07-21T08:00:00+09:00 |
| MCP | 2026-07-21 08:00 Asia/Seoul | 2026-07-21T08:00:00+09:00 |

세 경로 모두 같은 시각입니다. Asia/Seoul은 +09:00이고, 서머타임이 없습니다.

## Snapshot W02
- observed_value: 알림 묶음 설정 추가
- observed_via: WEB, RSS, MCP
- preferred_source: RSS
- corroborated_by: WEB, MCP
- status: OK

세 경로의 item_id(changelog-2026-0721)가 같아서 항목 하나로 묶었습니다. 제목과 게시 시각도 세 경로에서 일치해서 status는 OK로 두었습니다.
