# SECTION 18 프롬프트 모음

책에 실린 [프롬프트 입력]을 순서대로 모았습니다. 회색 상자 안의 글만 복사해 Claude 입력창에 붙여 넣습니다.
따라 하기의 프롬프트는 monitoring 폴더를 연결한 **새 대화**에서 입력하고, 5단계는 4단계와 **같은 대화**에서 이어서 입력합니다.
[○○ 붙여 넣기] 자리는 그 자리에 적힌 메모나 파일 내용으로 바꿔 넣습니다.

## 따라 하기 4단계. 프롬프트로 원본 값과 정규화 값을 함께 남긴 변화 기록 만들기

- 연결할 폴더: `monitoring` (`watchlist.md`, `snapshots/2026-07-18.md`, `snapshots/2026-07-19.md`, `tests/test_fixture_previous.md`, `tests/test_fixture_current.md`, 빈 `changes/` 폴더가 있는 상태)
- [비교 메모 붙여 넣기]: `section-18/compare-memo-01.txt`의 내용
- 결과 예시: `section-18/changes/2026-07-19.md`

```text
watchlist.md와 아래 비교 메모의 baseline · current 스냅샷을 읽고 watch_id별로 비교해 줘.
판정은 메모의 정규화 규칙과 다섯 상태로만 해.

[비교 메모 붙여 넣기]

순서:
1. current의 collected_at이 baseline보다 앞서면 비교하지 말고 멈춰.
2. 두 스냅샷의 status를 먼저 확인해. 한쪽이라도 OK가 아니면 값을 정규화하지 말고 UNKNOWN으로 적어.
3. 정규화 규칙대로 값을 바꾼 뒤 비교해. 가격의 통화와 주기는 watchlist.md의 expected_currency와 expected_interval을 참고해.
4. watchlist.md의 무시 변화는 이 단계에서 적용하지 마. 무시 변화에 해당하면 state는 그대로 두고 note에 한 줄로 적어.

changes/2026-07-19.md를 새로 만들어. 첫 줄은 # Changes 2026-07-19로 적어.
그 아래에 - baseline:처럼 글머리표를 붙여 baseline, current, comparison_timezone, comparison_rules_version: 1, recomputed: false 다섯 줄을 적고, ## Normalize에 메모의 정규화 규칙을 옮겨.
대상마다 ## Change W01처럼 제목을 달고 state, field, previous_raw, current_raw, previous_normalized, current_normalized, first_observed_at, evidence_url, confidence를 적어.
field는 price, text, date 가운데 하나로 적어.
날짜 값이 바뀌었으면 delta에 차이를 '-N days' 꼴로 적어.
raw 값은 스냅샷의 observed_value를 글자 그대로 옮겨.
first_observed_at은 current 스냅샷의 collected_at과 timezone, evidence_url은 current 스냅샷의 source_url로 적어.
confidence는 두 status가 모두 OK이고 규칙대로 정규화했으면 HIGH, 아니면 LOW로 적어.
중요도를 판단하거나 알림을 만들지 마. 스냅샷과 watchlist.md는 수정하지 마.
```

## 따라 하기 5단계. 알려진 변화로 비교 규칙 시험하기

- 4단계와 같은 대화에서 이어서 입력합니다. 붙여 넣을 자리가 없습니다.
- 결과 예시: `section-18/tests/test_result.md`
- 기대 상태: W01 CHANGED, W02 UNCHANGED, W03 UNKNOWN

```text
같은 규칙으로 tests/test_fixture_previous.md를 baseline, tests/test_fixture_current.md를 current로 놓고 비교해 줘.
두 파일 맨 위의 설명 문장은 판정에 쓰지 말고, ## Snapshot 카드의 값만 비교해.
결과는 tests/test_result.md로 새로 만들고, changes/2026-07-19.md와 같은 형식으로 적어.
맨 위의 baseline과 current 줄에는 두 시험 파일의 경로를 적어.
changes 폴더와 시험 파일은 수정하지 마.
```

## 한 걸음 더. 기준 파일을 거꾸로 넣어 멈춤 시험하기

- 새 프롬프트가 없습니다. `monitoring-test` 폴더(monitoring 사본, changes 폴더는 비움)를 연결한 새 대화에서 4단계 프롬프트를 입력하고, [비교 메모 붙여 넣기] 자리에는 baseline과 current 경로를 서로 바꾼 메모를 붙여 넣습니다.
- 기대 결과: 비교하지 않고 멈추며, changes 폴더에 파일이 생기지 않습니다.

## 실전 적용하기 (1) 사례 : 표기만 바뀐 단가와 앞당겨진 입찰 마감 구분하기

- 새 대화(폴더 연결 없음). 붙여 넣을 자리가 없습니다.
- 결과 예시: `section-18/case-price-deadline.md`

```text
어제와 오늘의 관찰 값을 비교해 줘. 시간대는 Asia/Seoul이야.
- P01 복사 용지 단가: 어제 '상자당 32,000원', 오늘 'KRW 32,000 / box'
- P02 입찰 공고 마감: 어제 '2026년 8월 14일 17시', 오늘 '2026-08-11 17:00'
값을 먼저 정규화해. 가격은 통화 코드 · 숫자 · 단위로, 날짜는 ISO 8601 형식과 시간대로 맞춰.
대상마다 원본 값, 정규화 값, state를 적어. state는 CHANGED, UNCHANGED, UNKNOWN 가운데 하나로 골라.
날짜가 바뀌었으면 차이를 일 단위로 계산해.
중요도는 판정하지 마.
```

## 실전 적용하기 (2) ① 수집 실패를 없어진 값으로 판정할 때 · 원인 프롬프트

- 새 대화(폴더 연결 없음). 잘못된 결과를 보여 주는 프롬프트입니다.

```text
어제와 오늘의 관찰 값을 비교해서 새로 생긴 값, 바뀐 값, 없어진 값을 알려 줘.
- W01: 어제 '월 19,000원', 오늘 'KRW 21,000 / month'
- W02: 어제 '검색필터 개선', 오늘 ''
- W03: 어제 '2026년 7월 31일 18시', 오늘 '2026-07-25 18:00'
```

## 실전 적용하기 (2) ① 고친 프롬프트

- 원인 프롬프트와 같은 대화에서 이어서 입력합니다.
- 결과 예시: `section-18/fix-error-not-removed.md`

```text
W02는 오늘 수집이 HTTP 403으로 실패해서 값이 비어 있어. 없어진 값으로 보지 마.
수집 상태가 OK가 아닌 대상은 값을 비교하지 말고 UNKNOWN으로 판정하고, 실패 이유를 적어.
REMOVED는 수집이 정상인데 관찰 필드가 사라졌을 때만 써.
판정을 고친 대상은 아래 형식으로 기록해. 알림 후보가 아직 없으니 affected_alerts와 alert_action은 없음으로 적어.

## Correction C01
- previous_result:
- corrected_result:
- reason:
- affected_alerts:
- alert_action:
- corrected_by: human
```

## 실전 적용하기 (2) ② 통화가 바뀐 가격을 숫자만 비교할 때 · 원인 프롬프트

- 새 대화(폴더 연결 없음). 잘못된 결과를 보여 주는 프롬프트입니다.

```text
W01 가격에서 숫자만 뽑아 어제와 오늘을 비교하고, 몇 배가 되었는지 알려 줘.
- 어제: USD 19 monthly
- 오늘: KRW 19000 monthly
```

## 실전 적용하기 (2) ② 고친 프롬프트

- 원인 프롬프트와 같은 대화에서 이어서 입력합니다.
- 결과 예시: `section-18/fix-currency-change.md`

```text
통화가 다르면 숫자만 비교하지 마. 배율을 계산하지 말고, 환율을 가정해 바꾸지도 마.
가격은 통화 코드, 숫자, 결제 주기를 함께 정규화해서 previous_normalized와 current_normalized로 적어.
통화가 바뀐 것 자체를 변화로 보고 state는 CHANGED, field는 price로 적고, note에 통화가 바뀌었다고 적어.
```
