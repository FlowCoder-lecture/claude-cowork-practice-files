판정: READY
유효 자료 수: 3건

```yaml
- id: S01
  title: 서비스 A 예약 실행 기능 단계적 제공 안내
  published: 2026-07-15
  provider: 서비스 A 공식 공지
  url: https://example.com/service-a/notice/2026-07-15
  summary: 일부 상위 요금제 계정에 예약 실행 기능을 단계적으로 제공합니다. 범위는 계정마다 다를 수 있고, 무료 요금제는 제외됩니다.
  status: VALID

- id: S02
  title: 공공부문 생성형 AI 이용 지침 개정
  published: 2026-07-16
  provider: 공공기관 C 공식 문서
  url: https://example.com/agency-c/guideline/v3
  summary: 개인정보가 포함된 자료를 외부 생성형 AI 도구에 입력하지 않도록 하는 조항을 새로 넣었습니다. 시행일은 2026-09-01입니다.
  status: VALID

- id: S03
  title: 서비스 B 변경 기록 2026-07-17
  published: 2026-07-17
  provider: 서비스 B 공식 변경 기록
  url: https://example.com/service-b/changelog/2026-07-17
  summary: 파일 연결 도구의 기본 권한을 읽기 전용으로 바꿉니다. 쓰기 권한은 사용자가 직접 켜야 합니다.
  status: VALID

- id: S04
  title: 서비스 A, 예약 실행 기능 연다
  published: 2026-07-18
  provider: 매체 D
  url: https://example.com/media-d/article/2026-07-18
  summary: 7월 15일 서비스 A 공지를 옮긴 기사입니다. 공지 외의 새 사실은 없습니다.
  duplicate_of: S01
  status: DUPLICATE

- id: S05
  title: 요금이 곧 오른다고 함
  published: null
  provider: 커뮤니티 사용자
  url: https://example.com/community/thread/8821
  summary: 화면 캡처 한 장과 함께 다음 달부터 모든 사용자의 가격이 오른다는 글입니다.
  status: REJECTED
  reject_reason: 게시일 표기가 없고 원문 링크도 없어 원문을 찾을 수 없습니다.
```

- 유효 자료는 S01, S02, S03입니다. 중복(S04)과 반려(S05)는 세지 않았습니다.
- S04는 날짜와 출처가 있어 반려 조건에는 해당하지 않습니다. 그래서 `duplicate_of: S01`을 붙이고, 상태는 `DUPLICATE`로 따로 적었습니다. `DUPLICATE`는 제가 정한 값이니, 쓰는 상태값이 정해져 있으면 알려 주세요.
- 업무 동향 요약은 지웠습니다. 카드와 원문 대조(6단계)는 사람이 하시면 됩니다.
