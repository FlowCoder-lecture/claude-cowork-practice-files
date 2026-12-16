# 연습용 기본 파일

본인 업무 데이터가 마땅치 않아도 책과 같은 결괏값을 확인하며 따라 할 수 있도록, 실습 입력에 쓰는 파일을 SECTION별로 모았습니다. 각 SECTION의 미리보기 준비물에서 여기 있는 파일명을 안내합니다.

## 어디에 풀어 놓습니까

압축을 푼 폴더를 컴퓨터 어디에 두어도 됩니다. 다만 실습 폴더와는 따로 두시기 바랍니다. 이 폴더는 원본 보관용이고, 실습은 아래 다섯 개의 실습 폴더에서 진행합니다.

| 실습 폴더 | 쓰는 곳 | 만드는 SECTION |
|---|---|---|
| `mini-agent` | PART 1 전체 | SECTION 01 |
| `morning-briefing` | CHAPTER 3과 부록 F 확장 워크숍 | SECTION 06 |
| `work_pipeline` | CHAPTER 4 | SECTION 11 |
| `monitoring` | CHAPTER 5 | SECTION 16 |
| `request-board` | PART 3 | SECTION 20 |

파일을 옮길 때는 아래 표의 「복사할 위치」를 그대로 따르십시오. 폴더 이름의 글자 하나만 달라도 다음 SECTION이 파일을 찾지 못합니다.

## 두 가지 파일을 구분해 주십시오

- **입력** - 그 SECTION에서 독자가 직접 준비해야 하는 데이터입니다. 이 파일이 없으면 실습을 시작할 수 없습니다.
- **이어 하기** - 앞 SECTION에서 만드는 결과물의 완성 예시입니다. 앞 SECTION을 건너뛰었거나 결과가 책과 달라져 다음 단계로 넘어가기 어려울 때만 쓰십시오. 먼저 직접 만들어 보고, 막혔을 때 꺼내는 편이 남는 것이 많습니다.

- **결과 예시·프롬프트** - 책의 프롬프트를 실행했을 때 나온 출력값과, 책에 실린 프롬프트를 복사하기 쉽게 모은 파일입니다. 출력값의 문장은 실행할 때마다 조금씩 달라지므로 항목이 같은지만 비교하십시오.

## 함께 알아 두실 것

- 이 페이지를 브라우저의 자동 번역으로 보면 파일 내용이 다른 말로 바뀌어 보입니다(예: `Code`가 `암호`로 표시). 번역을 끄고 보시거나, 초록색 `Code` 단추의 `Download ZIP`으로 내려받아 메모장에서 여십시오.

- 파일 안의 회사 이름, 사람 이름, 주소는 모두 가상의 값입니다. `example.com`과 `example.invalid`는 문서 예시용 주소라서 실제로 열리지 않습니다. 링크를 직접 열어 확인하는 단계는 공개된 실제 자료로 실습할 때 진행하십시오.
- 날짜는 연습용으로 고정해 두었습니다. 책과 같은 결괏값을 보려면 이 날짜를 그대로 쓰시고, 본인 업무로 옮길 때 실제 날짜로 바꾸십시오.

| 묶음 | 고정한 날짜 |
|---|---|
| CHAPTER 3 아침 브리핑 | 오늘 2026-07-23(목), 직전 실행 2026-07-22(수) |
| CHAPTER 4 업무 파이프라인 | 기간 기준일 2026-07-20(월), 완료 시각 2026-07-24(금) 16:00. SECTION 15의 새 실행은 기간 기준일 2026-07-27(월), 완료 시각 2026-07-31(금) 16:00 |
| CHAPTER 5 모니터링 | baseline 2026-07-18, current 2026-07-19 |
| PART 3 업무 요청 정리판 | 계약 검토 2026-07-20, 배포 2026-07-20 |

- 실제 업무 데이터로 옮길 때는 `00_contract.md`의 `주제`, `watchlist.md`의 원본 URL, 계약서의 완료 시각을 반드시 본인 값으로 바꿔 적으십시오. 예시 값을 그대로 두면 뒤 SECTION의 검토자가 판정할 수 없다고 되돌립니다.

## PART 1 - 실습 폴더 `mini-agent`

| SECTION | 파일 | 구분 | 어느 단계의 입력인지 | 복사할 위치 |
|---|---|---|---|---|
| 01 | `section-01/warmup-partner-emails.txt` | 입력 | 웜업 프롬프트의 `[여기에 메일 세 통 붙여 넣기]` | 붙여 넣기용이라 저장하지 않아도 됩니다 |
| 01 | `section-01/repeat-work-list.txt` | 입력 | 1단계 반복 업무 적기, 4단계 프롬프트의 `[여기에 업무 목록 붙여 넣기]` | 붙여 넣기용이라 저장하지 않아도 됩니다 |
| 01 | `section-01/work-card-01.md` | 이어 하기 | SECTION 02·03의 준비물 | `mini-agent/` |
| 01 | `section-01/case-partnership-work-card.md` | 결과 예시 | 사례 「제휴 요청 검토 자동화하기」 프롬프트의 출력값 | 비교용이라 저장하지 않아도 됩니다 |
| 01 | `section-01/prompts.md` | 프롬프트 | SECTION 01의 [프롬프트 입력] 모음 | 복사용이라 저장하지 않아도 됩니다 |
| 02 | `section-02/task-memo-01.txt` | 입력 | 5단계 프롬프트의 `[작업 메모 붙여 넣기]` | 붙여 넣기용이라 저장하지 않아도 됩니다 |
| 02 | `section-02/surface-map-01.md` | 이어 하기 | SECTION 03의 준비물과 프롬프트 입력 | `mini-agent/` |
| 02 | `section-02/permission-boundary-01.md` | 결과 예시 | [한 걸음 더] 권한 경계 프롬프트의 출력값 | 비교용이라 저장하지 않아도 됩니다 |
| 02 | `section-02/case-campaign-surface-map.md` | 결과 예시 | 사례 「캠페인 회고」 프롬프트의 출력값 | 비교용이라 저장하지 않아도 됩니다 |
| 02 | `section-02/prompts.md` | 프롬프트 | SECTION 02의 [프롬프트 입력] 모음 | 복사용이라 저장하지 않아도 됩니다 |
| 03 | `section-03/contract-memo-01.txt` | 이어 하기 | 1~5단계에서 적는 계약 메모, 6단계 프롬프트의 `[계약 메모 붙여 넣기]` | 붙여 넣기용이라 저장하지 않아도 됩니다 |
| 03 | `section-03/agent-contract-mini.md` | 이어 하기 | 6단계 프롬프트의 출력값, SECTION 04~06의 준비물과 `[agent-contract-mini.md 내용 붙여 넣기]` | `mini-agent/` |
| 03 | `section-03/instruction-lines-01.md` | 결과 예시 | [한 걸음 더] 지침 파일로 옮길 네 줄 프롬프트의 출력값 | 비교용이라 저장하지 않아도 됩니다 |
| 03 | `section-03/case-inquiry-contract.md` | 결과 예시 | 사례 「지원자 문의를 네 범주로 나누는 계약서 쓰기」 프롬프트의 출력값 | 비교용이라 저장하지 않아도 됩니다 |
| 03 | `section-03/case-inquiry-contract-fix-cause.md` · `section-03/case-inquiry-contract-fix1.md` · `section-03/case-inquiry-contract-fix2.md` | 결과 예시 | 잘못된 결과를 바로잡는 대화 ①·②의 원인 출력과 고친 출력값 | 비교용이라 저장하지 않아도 됩니다 |
| 03 | `section-03/prompts.md` | 프롬프트 | SECTION 03의 [프롬프트 입력] 모음 | 복사용이라 저장하지 않아도 됩니다 |
| 04 | `section-04/inbox.txt` | 입력 | 4단계 프롬프트가 읽는 입력 파일 | `mini-agent/` |
| 04 | `section-04/tests/inbox-empty.txt` | 입력 | 판정 연습 시험 B(빈 입력) | `mini-agent/tests/` |
| 04 | `section-04/tests/inbox-ambiguous.txt` | 입력 | 판정 연습 시험 C(모호한 기한) | `mini-agent/tests/` |
| 04 | `section-04/run-memo-01.txt` | 이어 하기 | 2단계에서 계약서로부터 찾은 실행 값 메모 | 붙여 넣기용이라 저장하지 않아도 됩니다 |
| 04 | `section-04/today-requests-v1.md` · `section-04/today-requests-v2.md` | 결과 예시 | 4단계·6단계 프롬프트의 출력 파일 | 비교용이라 저장하지 않아도 됩니다 |
| 04 | `section-04/check-v1.md` | 결과 예시 | 6단계 검토 기록 양식을 채운 예 | 비교용이라 저장하지 않아도 됩니다 |
| 04 | `section-04/result-empty.md` · `section-04/result-ambiguous-v2.md` | 결과 예시 | 판정 연습 시험 B·C의 출력 파일 | 비교용이라 저장하지 않아도 됩니다 |
| 04 | `section-04/today-requests-fix-cause.md` · `section-04/today-requests-fix1.md` · `section-04/today-requests-fix2.md` | 결과 예시 | 잘못된 결과를 바로잡는 대화 ①·②의 원인 출력과 고친 출력값 | 비교용이라 저장하지 않아도 됩니다 |
| 04 | `section-04/result-ambiguous.md` | 결과 예시 | 판정 연습 시험 C를 규칙 없이 실행한 출력 파일 | 비교용이라 저장하지 않아도 됩니다 |
| 04 | `section-04/result-normal-v2.md` · `section-04/result-empty-v2.md` | 결과 예시 | 규칙을 넣은 뒤 시험 A·B를 다시 실행한 출력 파일 | 비교용이라 저장하지 않아도 됩니다 |
| 04 | `section-04/case-reader-sort.md` | 결과 예시 | 사례 「독자 제안 여섯 건을 30분 안에 분류하기」 프롬프트의 출력값 | 비교용이라 저장하지 않아도 됩니다 |
| 04 | `section-04/prompts.md` | 프롬프트 | SECTION 04의 [프롬프트 입력] 모음 | 복사용이라 저장하지 않아도 됩니다 |
| 05 | `section-05/runtime-memo-01.txt` | 이어 하기 | 1~4단계에서 적는 실행 조건 메모, 5단계 프롬프트의 `[실행 조건 메모 붙여 넣기]` | 붙여 넣기용이라 저장하지 않아도 됩니다 |
| 05 | `section-05/runtime-decision.md` | 이어 하기 | 5단계 프롬프트의 출력값, SECTION 06 6단계 프롬프트의 `[runtime-decision.md 내용 붙여 넣기]` | `mini-agent/` |
| 05 | `section-05/case-monday-report-runtime.md` | 결과 예시 | 사례 「월요일 현황 보고를 온라인 단계와 내 컴퓨터 단계로 나누기」 프롬프트의 출력값 | 비교용이라 저장하지 않아도 됩니다 |
| 05 | `section-05/case-monday-report-runtime-fix-cause.md` · `section-05/case-monday-report-runtime-fix1.md` · `section-05/case-monday-report-runtime-fix2.md` | 결과 예시 | 잘못된 결과를 바로잡는 대화 ①·②의 원인 출력과 고친 출력값 | 비교용이라 저장하지 않아도 됩니다 |
| 05 | `section-05/prompts.md` | 프롬프트 | SECTION 05의 [프롬프트 입력] 모음 | 복사용이라 저장하지 않아도 됩니다 |
| 06 | `section-06/data-policy-sample.md` | 입력 | 준비물의 데이터·보안 정책과 연결 후보 서비스 목록 | `mini-agent/` |
| 06 | `section-06/briefing-rules.md` | 이어 하기 | 1단계 아침 브리핑 반복 기준, 5단계 프롬프트의 `[briefing-rules.md 내용 붙여 넣기]`, SECTION 09 검토 기준 | `morning-briefing/` |
| 06 | `section-06/connector-permissions.md` | 이어 하기 | 3단계 커넥터 권한표(미니 에이전트용). SECTION 08 2단계는 이 표와 같은 방식으로 아침 브리핑 권한을 새로 적음, SECTION 25에서 다시 씀 | `mini-agent/` |
| 06 | `section-06/CLAUDE.md` | 이어 하기 | 5단계 아침 브리핑 폴더의 지침 파일 | `morning-briefing/` |
| 06 | `section-06/environment-memo-01.txt` | 이어 하기 | 1~4단계에서 적는 환경 메모, 6단계 프롬프트의 `[환경 메모 붙여 넣기]` | 붙여 넣기용이라 저장하지 않아도 됩니다 |
| 06 | `section-06/environment-check.md` | 이어 하기 | 6단계 프롬프트의 출력값 | `mini-agent/` |
| 06 | `section-06/case-team-leader-environment.md` | 결과 예시 | 사례 「팀 리더의 아침 점검에 필요한 연결만 남기기」 프롬프트의 출력값 | 비교용이라 저장하지 않아도 됩니다 |
| 06 | `section-06/case-team-leader-environment-fix-cause.md` · `section-06/case-team-leader-environment-fix1.md` · `section-06/case-team-leader-environment-fix2.md` | 결과 예시 | 잘못된 결과를 바로잡는 대화 ①·②의 원인 출력과 고친 출력값 | 비교용이라 저장하지 않아도 됩니다 |
| 06 | `section-06/prompts.md` | 프롬프트 | SECTION 06의 [프롬프트 입력] 모음 | 복사용이라 저장하지 않아도 됩니다 |

`section-04/tests/inbox-empty.txt`는 내용이 없는 파일입니다. 편집기에서 열면 아무것도 보이지 않는 것이 정상입니다.

## CHAPTER 3과 부록 F 확장 워크숍 - 실습 폴더 `morning-briefing`

| SECTION | 파일 | 구분 | 어느 단계의 입력인지 | 복사할 위치 |
|---|---|---|---|---|
| 07 | `section-07/completion-memo-01.txt` | 이어 하기 | 1~3단계에서 적는 완료 기준 메모, 4단계 프롬프트와 잘못된 결과를 바로잡는 대화 ① 고치는 프롬프트의 `[완료 기준 메모 붙여 넣기]` | 붙여 넣기용이라 저장하지 않아도 됩니다 |
| 07 | `section-07/completion.md` | 이어 하기 | 4단계 프롬프트의 출력값, SECTION 08~10의 판정 기준, 부록 F 워크숍 1 | `morning-briefing/` |
| 07 | `section-07/case-store-morning-check.md` | 결과 예시 | 사례 「온라인 쇼핑몰의 아침 점검 완료 기준 세우기」 프롬프트의 출력값 | 비교용이라 저장하지 않아도 됩니다 |
| 07 | `section-07/completion-fix1-cause.md` · `section-07/completion-fix1.md` · `section-07/completion-fix2-cause.md` · `section-07/completion-fix2.md` | 결과 예시 | 잘못된 결과를 바로잡는 대화 ①·②의 원인 출력과 고친 출력값 | 비교용이라 저장하지 않아도 됩니다 |
| 07 | `section-07/prompts.md` | 프롬프트 | SECTION 07의 [프롬프트 입력] 모음 | 복사용이라 저장하지 않아도 됩니다 |
| 08 | `section-08/source-lines-01.txt` | 이어 하기 | 1~3단계에서 적는 수집 메모(커넥터를 연결하지 않았거나 읽지 못한 서비스는 이 파일의 줄로 채움), 5단계 프롬프트의 `[수집 메모 붙여 넣기]` | 붙여 넣기용이라 저장하지 않아도 됩니다 |
| 08 | `section-08/sources.md` | 이어 하기 | 5단계 프롬프트의 출력 파일, SECTION 09·10의 브리핑 자료 | `morning-briefing/` |
| 08 | `section-08/case-support-lead-sources.md` | 결과 예시 | 사례 「고객지원 파트장의 아침 확인 자료를 서비스별로 나누기」 프롬프트의 출력값 | 비교용이라 저장하지 않아도 됩니다 |
| 08 | `section-08/source-lines-02.txt` | 입력 | 잘못된 결과를 바로잡는 대화 ① 원인 프롬프트의 `[수집 메모 붙여 넣기]` | 붙여 넣기용이라 저장하지 않아도 됩니다 |
| 08 | `section-08/sources-fix1-cause.md` · `section-08/sources-fix1.md` · `section-08/sources-fix2.md` | 결과 예시 | 잘못된 결과를 바로잡는 대화 ①의 원인 출력과 ①·②의 고친 출력값 | 비교용이라 저장하지 않아도 됩니다 |
| 08 | `section-08/prompts.md` | 프롬프트 | SECTION 08의 [프롬프트 입력] 모음(3단계 Gmail·Slack·Notion 판 포함) | 복사용이라 저장하지 않아도 됩니다 |
| 09 | `section-09/calendar-line.md` | 결과 예시 | 2단계 일정 한 줄 프롬프트의 답변 | 비교용이라 저장하지 않아도 됩니다 |
| 09 | `section-09/brief.md` | 이어 하기 | 3단계 프롬프트의 출력 파일, SECTION 10의 준비물(어제와 오늘 비교에는 쓰지 않음), 부록 F 워크숍 준비물 | `morning-briefing/` |
| 09 | `section-09/review-report.md` | 결과 예시 | 4단계 새 대화 검토의 출력 파일 | 비교용이라 저장하지 않아도 됩니다 |
| 09 | `section-09/brief-with-error.md` | 입력 | 5단계 검토 시험과 잘못된 결과를 바로잡는 대화 ①의 검토 대상, 6단계와 바로잡는 대화 ②의 고칠 파일 | `morning-briefing/tests/` |
| 09 | `section-09/review-report-error.md` | 결과 예시 | 5단계 검토 시험의 출력 파일(6단계 프롬프트가 읽는 검토 결과) | 비교용이라 저장하지 않아도 됩니다 |
| 09 | `section-09/brief-fixed.md` | 결과 예시 | 6단계 프롬프트의 출력 파일 | 비교용이라 저장하지 않아도 됩니다 |
| 09 | `section-09/review-report-fixed.md` | 결과 예시 | 6단계 끝 고친 파일 다시 검토의 출력 파일 | 비교용이라 저장하지 않아도 됩니다 |
| 09 | `section-09/case-handover-review.md` | 결과 예시 | 사례 「야간 근무 기록으로 쓴 인수인계 세 줄 검토하기」 프롬프트의 출력값 | 비교용이라 저장하지 않아도 됩니다 |
| 09 | `section-09/review-fix-cause.md` · `section-09/review-fix1.md` · `section-09/brief-fix-cause.md` · `section-09/brief-fix2.md` | 결과 예시 | 잘못된 결과를 바로잡는 대화 ①·②의 원인 출력과 고친 출력값 | 비교용이라 저장하지 않아도 됩니다 |
| 09 | `section-09/prompts.md` | 프롬프트 | SECTION 09의 [프롬프트 입력] 모음 | 복사용이라 저장하지 않아도 됩니다 |
| 10 | `section-10/brief-2026-07-22.md` | 입력 | 준비물의 어제 브리핑, 4단계 직접 실행에서 비교하는 앞 파일 | `morning-briefing/` |
| 10 | `section-10/schedule-memo-01.txt` | 이어 하기 | 1~3단계에서 적는 예약 운영 메모, 4단계 프롬프트의 `[예약 운영 메모 붙여 넣기]` | 붙여 넣기용이라 저장하지 않아도 됩니다 |
| 10 | `section-10/brief-2026-07-23.md` · `section-10/change-log.md` | 결과 예시 | 4단계에서 예약 지침을 한 번 직접 실행한 출력 파일 | 비교용이라 저장하지 않아도 됩니다 |
| 10 | `section-10/change-log-rerun.md` | 결과 예시 | 5단계에서 같은 프롬프트를 다시 보내 멈춘 뒤의 change-log.md | 비교용이라 저장하지 않아도 됩니다 |
| 10 | `section-10/sources-two-failures.md` | 입력 | 5단계 끝 기록 조건 예(Slack · Notion 줄이 수집 실패인 sources.md) | 시험할 때만 sources.md 대신 둡니다 |
| 10 | `section-10/change-log-two-failures.md` | 결과 예시 | 위 파일로 4단계 지침을 실행했을 때의 change-log.md | 비교용이라 저장하지 않아도 됩니다 |
| 10 | `section-10/delivery-log.md` | 결과 예시 | [한 걸음 더] 「세 번 연속 정상 뒤 나에게만 보내기」에서 쌓이는 기록의 예(가상의 값) | 비교용이라 저장하지 않아도 됩니다 |
| 10 | `section-10/case-shipping-schedule.md` | 결과 예시 | 사례 「출고 현황 요약을 컴퓨터가 켜진 시각에 예약하기」 프롬프트의 출력값 | 비교용이라 저장하지 않아도 됩니다 |
| 10 | `section-10/case-direct-send-fix-cause.md` · `section-10/case-direct-send-fix1.md` · `section-10/case-early-schedule-fix-cause.md` · `section-10/case-early-schedule-fix2.md` | 결과 예시 | 잘못된 결과를 바로잡는 대화 ①·②의 원인 출력과 고친 출력값 | 비교용이라 저장하지 않아도 됩니다 |
| 10 | `section-10/prompts.md` | 프롬프트 | SECTION 10의 [프롬프트 입력] 모음 | 복사용이라 저장하지 않아도 됩니다 |
| 워크숍 | `workshop/sources.md` | 입력 | 워크숍 3 블라인드 검토 세트의 원본 입력 | 워크숍용 새 폴더 |
| 워크숍 | `workshop/sample-a.md` ~ `sample-d.md` | 입력 | 워크숍 3의 검토 대상 네 개 | 같은 폴더 |
| 워크숍 | `workshop/blind-review-answers.md` | 정답표 | 검토를 마친 뒤 대조 | 같은 폴더 |
| 워크숍 | `workshop/operations-log.md` | 입력 | 워크숍 4 마지막 분석 프롬프트 | 같은 폴더 |

SECTION 09의 `brief-with-error.md`는 결과 예시 brief.md에서 제목의 날짜와 1번 줄의 장소, 두 곳을 일부러 바꾼 파일입니다. 5단계에서 검토하면 기준 1과 기준 5가 수정 필요로 나오고 나머지 다섯 기준은 통과로 나오는 것이 정상입니다.

SECTION 10부터는 브리핑을 날짜를 붙인 brief-YYYY-MM-DD.md로 날마다 새로 저장합니다. 날짜가 없는 SECTION 09의 brief.md와 tests 폴더의 파일은 지우지 말고 그대로 두십시오. 어제와 오늘 비교에는 쓰이지 않습니다.

`workshop/blind-review-answers.md`는 검토를 마친 뒤에 여십시오. 먼저 읽으면 블라인드 검토가 되지 않습니다.

`workshop/sources.md`는 SECTION 08의 것과 한 줄이 다릅니다. Slack 항목이 `수집 실패`로 되어 있어야 「수집 실패를 없음으로 표시」한 오류를 판정할 수 있기 때문입니다.

## CHAPTER 4 - 실습 폴더 `work_pipeline`

| SECTION | 파일 | 구분 | 어느 단계의 입력인지 | 복사할 위치 |
|---|---|---|---|---|
| 11 | `section-11/candidate-memo-01.txt` | 이어 하기 | 1~3단계에서 적는 후보 비교 메모, 4단계 프롬프트의 `[후보 비교 메모 붙여 넣기]` | 붙여 넣기용이라 저장하지 않아도 됩니다 |
| 11 | `section-11/contract-step4.md` | 결과 예시 | 4단계 프롬프트의 출력값(필수 구성 줄을 고치기 전) | 비교용이라 저장하지 않아도 됩니다 |
| 11 | `section-11/contract-test-01.md` | 결과 예시 | 5단계 실패 예시로 계약을 시험한 프롬프트의 출력값 | 비교용이라 저장하지 않아도 됩니다 |
| 11 | `section-11/00_contract.md` | 이어 하기 | 6단계에서 저장하는 계약 파일(필수 구성 줄을 5단계 작업메모대로 고친 판), SECTION 12~15 전 단계의 판정 기준 | `work_pipeline/` |
| 11 | `section-11/case-meeting-actions-contract.md` | 결과 예시 | 사례 「회의 후속 조치 보고를 판정할 수 있는 계약으로 바꾸기」 프롬프트의 출력값 | 비교용이라 저장하지 않아도 됩니다 |
| 11 | `section-11/case-meeting-actions-fix-cause.md` · `section-11/case-meeting-actions-fix1.md` · `section-11/case-meeting-actions-fix2.md` | 결과 예시 | 잘못된 결과를 바로잡는 대화 ①의 원인 출력과 ①·②의 고친 출력값 | 비교용이라 저장하지 않아도 됩니다 |
| 11 | `section-11/prompts.md` | 프롬프트 | SECTION 11의 [프롬프트 입력] 모음 | 복사용이라 저장하지 않아도 됩니다 |
| 12 | `section-12/source-candidates-raw.md` | 입력 | 5단계 프롬프트가 읽는 수집 후보 목록, 잘못된 결과를 바로잡는 대화 ①·② 원인 프롬프트의 `[source-candidates-raw.md 내용 붙여 넣기]` | `work_pipeline/` |
| 12 | `section-12/collect-memo-01.txt` | 이어 하기 | 2~3단계에서 정한 값을 정리한 수집 메모, 5단계 프롬프트의 `[수집 메모 붙여 넣기]` | 붙여 넣기용이라 저장하지 않아도 됩니다 |
| 12 | `section-12/01_sources/source_index.md` | 이어 하기 | 5단계 프롬프트의 출력 파일, SECTION 13~15의 준비물. SECTION 12 실습 중에는 복사하지 말고 비교할 때만 여십시오 | `work_pipeline/01_sources/` |
| 12 | `section-12/case-duplicate-cards.md` | 결과 예시 | 사례 「같은 공지를 다룬 기사 세 건을 독립 자료 한 건으로 세기」 프롬프트의 출력값 | 비교용이라 저장하지 않아도 됩니다 |
| 12 | `section-12/fix1-cause.md` · `section-12/fix1-collect-only.md` · `section-12/fix2-cause.md` · `section-12/fix2-status-format.md` | 결과 예시 | 잘못된 결과를 바로잡는 대화 ①·②의 원인 출력과 고친 출력값 | 비교용이라 저장하지 않아도 됩니다 |
| 12 | `section-12/prompts.md` | 프롬프트 | SECTION 12의 [프롬프트 입력] 모음 | 복사용이라 저장하지 않아도 됩니다 |
| 13 | `section-13/draft-memo-01.txt` | 이어 하기 | 2~3단계에서 정리하는 초안 조건 메모. 같은 값이 4단계 프롬프트에 이미 들어 있습니다 | 확인용이라 저장하지 않아도 됩니다 |
| 13 | `section-13/draft-step4.md` | 결과 예시 | 4단계에서 처음 만든 초안(분량이 하한보다 짧은 예). 5단계에서 이 이름으로 바꿔 남깁니다 | 비교용이라 저장하지 않아도 됩니다 |
| 13 | `section-13/draft-check.md` | 결과 예시 | 5단계 출처 태그와 구조 검사 프롬프트의 출력값 | 비교용이라 저장하지 않아도 됩니다 |
| 13 | `section-13/02_draft/draft.md` | 이어 하기 | 5단계 분량을 늘리는 프롬프트가 draft.md로 저장한 완성본, SECTION 14·15의 준비물 | `work_pipeline/02_draft/` |
| 13 | `section-13/source_index-blocked.md` | 입력 | [한 걸음 더] 멈춤 시험에서 4단계 프롬프트가 읽는 자료 목록(판정 BLOCKED) | `work_pipeline-test/01_sources/`에 `source_index.md`라는 이름으로 |
| 13 | `section-13/result-blocked.md` | 결과 예시 | [한 걸음 더] 멈춤 시험에서 초안을 만들지 않고 멈춘 답변 | 비교용이라 저장하지 않아도 됩니다 |
| 13 | `section-13/case-price-note.md` | 결과 예시 | 사례 「요금 변경 자료 카드 두 장으로 주간 노트 쓰기」 프롬프트의 출력값 | 비교용이라 저장하지 않아도 됩니다 |
| 13 | `section-13/draft-fix1-cause.md` · `section-13/draft-fix1.md` · `section-13/draft-fix2-cause.md` · `section-13/draft-fix2.md` | 결과 예시 | 잘못된 결과를 바로잡는 대화 ①·②의 원인 출력과 고친 출력값 | 비교용이라 저장하지 않아도 됩니다 |
| 13 | `section-13/prompts.md` | 프롬프트 | SECTION 13의 [프롬프트 입력] 모음 | 복사용이라 저장하지 않아도 됩니다 |
| 14 | `section-14/review-checklist-01.txt` | 이어 하기 | 1단계에서 계약 파일로 만드는 검토표, 2·4단계 프롬프트의 `[검토표 붙여 넣기]`, SECTION 15 5단계 재검토 | 붙여 넣기용이라 저장하지 않아도 됩니다 |
| 14 | `section-14/draft-with-issue.md` | 입력 | 2단계 검토 시험의 검토 대상, 잘못된 결과를 바로잡는 대화 ①·②의 `[초안 붙여 넣기]` | `work_pipeline/02_draft/` |
| 14 | `section-14/03_review/review_01.md` | 이어 하기 | 2단계 프롬프트의 출력 파일, 3단계 수정 요청의 입력, SECTION 15의 준비물 | `work_pipeline/03_review/` |
| 14 | `section-14/02_draft/draft-v2.md` | 이어 하기 | 3단계 프롬프트의 출력 파일, 4단계 재검토의 대상, SECTION 15의 준비물 | `work_pipeline/02_draft/` |
| 14 | `section-14/03_review/review.md` | 이어 하기 | 4단계 새 대화 재검토의 출력 파일, 5단계 프롬프트의 입력, SECTION 15의 준비물 | `work_pipeline/03_review/` |
| 14 | `section-14/approval-memo-01.txt` | 이어 하기 | 4단계에서 사람이 적는 승인 메모, 5단계 프롬프트의 `[사람 승인 메모 붙여 넣기]` | 붙여 넣기용이라 저장하지 않아도 됩니다 |
| 14 | `section-14/04_publish/final.md` | 이어 하기 | 5단계 프롬프트의 출력 파일(발행 후보), SECTION 15 5단계에서 final_2026-07-20.md로 이름을 바꾸는 지난주 발행본 | `work_pipeline/04_publish/` |
| 14 | `section-14/case-denominator-review.md` | 결과 예시 | 사례 「전환 수는 맞지만 결론이 틀린 캠페인 노트 검토하기」 프롬프트의 출력값 | 비교용이라 저장하지 않아도 됩니다 |
| 14 | `section-14/review-vague.md` · `section-14/review-vague-fix.md` · `section-14/review-strict.md` · `section-14/review-strict-fix.md` | 결과 예시 | 잘못된 결과를 바로잡는 대화 ①·②의 원인 출력과 고친 출력값 | 비교용이라 저장하지 않아도 됩니다 |
| 14 | `section-14/prompts.md` | 프롬프트 | SECTION 14의 [프롬프트 입력] 모음 | 복사용이라 저장하지 않아도 됩니다 |
| 15 | `section-15/pipeline-memo-01.txt` | 이어 하기 | 1~2단계에서 적는 메모, 2단계 프롬프트의 `[1~2단계 메모 붙여 넣기]` | 붙여 넣기용이라 저장하지 않아도 됩니다 |
| 15 | `section-15/pipeline_run.md` | 결과 예시 | 2단계 프롬프트의 출력 파일(실행 명세) | 비교용이라 저장하지 않아도 됩니다 |
| 15 | `section-15/new-source-candidates.md` | 입력 | 준비물의 새 자료 세 건, 3단계 순서 실행의 수집 후보 | `work_pipeline/` |
| 15 | `section-15/run-2026-07-27-01/01_sources/source_index.md` · `section-15/run-2026-07-27-01/02_draft/draft.md` · `section-15/run-2026-07-27-01/03_review/review_run.md` | 결과 예시 | 3단계 순서 실행의 수집 · 초안 · 검토 출력 파일(검토 파일은 5단계에서 review_run.md로 이름을 바꾼 것) | 비교용이라 저장하지 않아도 됩니다 |
| 15 | `section-15/run_log.md` | 이어 하기 | 3·4단계 실행 기록(Run 2026-07-27-01과 Run 2026-07-27-02), SECTION 25의 최근 실행 기록 | `work_pipeline/` |
| 15 | `section-15/run-2026-07-27-01/03_review/review.md` | 결과 예시 | 5단계 새 대화 재검토의 출력 파일(PASS) | 비교용이라 저장하지 않아도 됩니다 |
| 15 | `section-15/run-2026-07-27-01/04_publish/final.md` | 결과 예시 | 5단계에서 승인 값을 적은 뒤 SECTION 14 5단계 프롬프트로 만든 발행 후보 | 비교용이라 저장하지 않아도 됩니다 |
| 15 | `section-15/case-meeting-collect.md` | 결과 예시 | 사례 「회의록 다섯 개를 후속 조치 파이프라인에 넣기」 프롬프트의 출력값 | 비교용이라 저장하지 않아도 됩니다 |
| 15 | `section-15/fix1-run_log.md` · `section-15/fix2-checklist.md` | 결과 예시 | 잘못된 결과를 바로잡는 대화 ①·②의 고친 출력값 | 비교용이라 저장하지 않아도 됩니다 |
| 15 | `section-15/prompts.md` | 프롬프트 | SECTION 15의 [프롬프트 입력] 모음(5단계 새 대화 재검토 프롬프트 포함) | 복사용이라 저장하지 않아도 됩니다 |

같은 단계의 결과가 두 판으로 들어 있는 곳이 있습니다. SECTION 11의 `contract-step4.md`는 4단계 출력 그대로이고, `00_contract.md`는 필수 구성 줄 하나를 고쳐 저장한 완성본입니다. SECTION 13의 `draft-step4.md`는 분량이 하한보다 짧게 나온 4단계 출력이고, `02_draft/draft.md`는 분량을 늘려 저장한 완성본입니다. 다음 SECTION으로 이어 갈 때는 완성본을 쓰십시오.

SECTION 14의 `draft-with-issue.md`에는 검토자가 찾아야 할 문제가 일부러 들어 있습니다. SECTION 13의 완성본 draft.md에서 업무 영향 구역의 영향 항목 끝(질문 목록 앞)에 출처 태그 없이 단정하는 문장 한 줄만 더한 파일입니다. 2단계에서 판정하면 overall이 FAIL이고, 그 한 문장이 출처 추적(R-6)과 근거 없는 단정(R-7)에 함께 걸려 blocking_issues가 2로 나오는 경우가 많고, R-7 하나로만 판정해 1이 나오기도 합니다. 어느 쪽이든 overall은 FAIL입니다. 어떤 문장인지는 2단계 결과를 본 뒤에 확인하십시오.

SECTION 15의 `run-2026-07-27-01` 폴더는 결과 예시를 실행 하나로 묶어 둔 것입니다. 실습 폴더에는 이런 폴더가 생기지 않고, 순서 실행은 `work_pipeline`의 01_sources · 02_draft · 03_review 파일을 새 결과로 바꿉니다. 3단계 순서 실행은 발행 직전에 멈추는 것이 정상입니다. 5단계에서 새 대화로 다시 검토하고, 사람이 승인 값을 적은 뒤 지난주 final.md의 이름을 바꾸고 SECTION 14 5단계 프롬프트로 발행 후보를 만듭니다. 이 폴더의 04_publish/final.md가 그렇게 만든 결과 예시입니다.

## CHAPTER 5 - 실습 폴더 `monitoring`

| SECTION | 파일 | 구분 | 어느 단계의 입력인지 | 복사할 위치 |
|---|---|---|---|---|
| 16 | `section-16/watch-memo-01.txt` | 이어 하기 | 1~5단계에서 적는 관찰 메모, 6단계 프롬프트의 `[관찰 메모 붙여 넣기]` | 붙여 넣기용이라 저장하지 않아도 됩니다 |
| 16 | `section-16/watchlist-step6.md` | 결과 예시 | 6단계 프롬프트의 출력값(7단계에서 기준선을 승인하기 전) | 비교용이라 저장하지 않아도 됩니다 |
| 16 | `section-16/watchlist.md` | 이어 하기 | 7단계에서 기준선을 승인하고 8단계에서 저장하는 관찰 목록, SECTION 17~19의 준비물과 판정 기준 | `monitoring/` |
| 16 | `section-16/case-frequency-table.md` | 결과 예시 | 사례 「세 대상의 변화 속도로 첫 확인 주기를 다르게 정하기」 프롬프트의 출력값 | 비교용이라 저장하지 않아도 됩니다 |
| 16 | `section-16/fix1-cause.md` · `section-16/fix1-split-cards.md` · `section-16/fix2-cause.md` · `section-16/fix2-monthly-baseline.md` | 결과 예시 | 잘못된 결과를 바로잡는 대화 ①·②의 원인 출력과 고친 출력값 | 비교용이라 저장하지 않아도 됩니다 |
| 16 | `section-16/prompts.md` | 프롬프트 | SECTION 16의 [프롬프트 입력] 모음 | 복사용이라 저장하지 않아도 됩니다 |
| 17 | `section-17/raw/2026-07-18_W01_web.txt` · `section-17/raw/2026-07-18_W02_rss.txt` · `section-17/raw/2026-07-18_W03_web.txt` · `section-17/raw/2026-07-19_W01_web.txt` · `section-17/raw/2026-07-19_W02_rss.txt` · `section-17/raw/2026-07-19_W03_web.txt` | 입력 | 2단계에서 폴더째 넣는 수집 원문 여섯 개, 6단계 프롬프트가 읽는 입력 | `monitoring/raw/` |
| 17 | `section-17/snapshot-memo-01.txt` | 이어 하기 | 3~4단계에서 적는 스냅샷 메모, 6단계 프롬프트의 `[스냅샷 메모 붙여 넣기]`([한 걸음 더]에서는 collected_at 줄을 빼고 붙여 넣음) | 붙여 넣기용이라 저장하지 않아도 됩니다 |
| 17 | `section-17/snapshots/2026-07-18.md` · `section-17/snapshots/2026-07-19.md` | 이어 하기 | 6단계 프롬프트의 출력 파일, SECTION 18 비교의 baseline과 current. SECTION 17 실습 중에는 복사하지 말고 비교할 때만 여십시오 | `monitoring/snapshots/` |
| 17 | `section-17/tests/test_fixture_previous.md` · `section-17/tests/test_fixture_current.md` | 입력 | 7단계에서 넣는 시험 파일, SECTION 18 5단계 비교 규칙 시험의 baseline과 current | `monitoring/tests/` |
| 17 | `section-17/case-three-routes.md` | 결과 예시 | 사례 「같은 변경 기록을 세 경로에서 받아 스냅샷 한 건으로 묶기」 프롬프트의 출력값 | 비교용이라 저장하지 않아도 됩니다 |
| 17 | `section-17/fix1-raw-2026-07-20.txt` | 입력 | 잘못된 결과를 바로잡는 대화 ① 원인 프롬프트의 `[fix1-raw-2026-07-20.txt 내용 붙여 넣기]` | 붙여 넣기용이라 저장하지 않아도 됩니다 |
| 17 | `section-17/fix1-cause.md` · `section-17/fix1-error-record.md` · `section-17/fix2-cause.md` · `section-17/fix2-split-values.md` | 결과 예시 | 잘못된 결과를 바로잡는 대화 ①·②의 원인 출력과 고친 출력값 | 비교용이라 저장하지 않아도 됩니다 |
| 17 | `section-17/prompts.md` | 프롬프트 | SECTION 17의 [프롬프트 입력] 모음 | 복사용이라 저장하지 않아도 됩니다 |
| 18 | `section-18/compare-memo-01.txt` | 이어 하기 | 1~3단계에서 적는 비교 메모, 4단계 프롬프트의 `[비교 메모 붙여 넣기]` | 붙여 넣기용이라 저장하지 않아도 됩니다 |
| 18 | `section-18/changes/2026-07-19.md` | 이어 하기 | 4단계 프롬프트의 출력 파일, SECTION 19 5·6단계가 읽는 변화 기록 | `monitoring/changes/` |
| 18 | `section-18/tests/test_result.md` | 결과 예시 | 5단계에서 시험 파일 두 개를 비교한 출력 파일 | 비교용이라 저장하지 않아도 됩니다 |
| 18 | `section-18/case-price-deadline.md` | 결과 예시 | 사례 「표기만 바뀐 단가와 앞당겨진 입찰 마감 구분하기」 프롬프트의 출력값 | 비교용이라 저장하지 않아도 됩니다 |
| 18 | `section-18/fix-error-not-removed.md` · `section-18/fix-currency-change.md` | 결과 예시 | 잘못된 결과를 바로잡는 대화 ①·②의 고친 출력값 | 비교용이라 저장하지 않아도 됩니다 |
| 18 | `section-18/prompts.md` | 프롬프트 | SECTION 18의 [프롬프트 입력] 모음 | 복사용이라 저장하지 않아도 됩니다 |
| 19 | `section-19/alert-rules-memo-01.txt` | 이어 하기 | 1~4단계에서 적는 알림 규칙 메모, 5·6단계 프롬프트의 `[알림 규칙 메모 붙여 넣기]` | 붙여 넣기용이라 저장하지 않아도 됩니다 |
| 19 | `section-19/alerts/2026-07-19.md` | 결과 예시 | 5단계 프롬프트의 출력 파일에 6단계 다시 실행의 「# 다시 실행」 구역이 덧붙은 판 | 비교용이라 저장하지 않아도 됩니다 |
| 19 | `section-19/alert_state.md` | 이어 하기 | 5단계 프롬프트의 출력 파일(6단계 뒤에도 같음), SECTION 25에서 자동화의 실행 기록을 점검할 때 다시 씀. SECTION 19 실습 중에는 복사하지 말고 비교할 때만 여십시오 | `monitoring/` |
| 19 | `section-19/case-daily-limit.md` | 결과 예시 | 사례 「하루 한 건으로 줄인 알림에서 같은 점수 두 건 가운데 하나 고르기」 프롬프트의 출력값 | 비교용이라 저장하지 않아도 됩니다 |
| 19 | `section-19/gate-bad.md` · `section-19/gate-fix.md` · `section-19/dedupe-key-bad.md` · `section-19/dedupe-key-fix.md` | 결과 예시 | 잘못된 결과를 바로잡는 대화 ①(게이트)·②(중복 키)의 원인 출력과 고친 출력값 | 비교용이라 저장하지 않아도 됩니다 |
| 19 | `section-19/prompts.md` | 프롬프트 | SECTION 19의 [프롬프트 입력] 모음 | 복사용이라 저장하지 않아도 됩니다 |

SECTION 16의 결과는 두 판으로 들어 있습니다. `watchlist-step6.md`는 6단계 출력 그대로라 세 카드의 baseline_status가 DRAFT이고 승인 기록의 확인한 사람과 시각 칸이 비어 있습니다. `watchlist.md`는 7단계에서 사람이 기준선을 확인해 HUMAN_APPROVED로 바꾸고 승인 기록을 채운 완성본입니다. 다음 SECTION으로 이어 갈 때는 완성본을 쓰십시오.

SECTION 17은 `raw` 폴더를 통째로 `monitoring` 폴더 바로 아래에 넣고, 빈 `snapshots` 폴더에서 시작합니다. `fix1-error-record.md`는 연습용 날짜(7월 20일)의 스냅샷이라 `monitoring` 폴더에 저장하지 않습니다.

두 스냅샷으로 비교하면 세 대상이 모두 `CHANGED`로 나옵니다. W02는 같은 항목 안의 띄어쓰기 수정(「검색필터 개선」이 「검색 필터 개선」으로 바뀜)이라 watchlist.md의 무시 변화에 해당하지만, SECTION 18은 무시 변화를 적용하지 않고 state를 그대로 둔 채 note에만 적습니다. 이 변화는 SECTION 19가 점수 -3으로 「기록」에 보내 알림에서 뺍니다. 그래서 즉시 알림 후보는 W01과 W03 두 건입니다.

시험 파일 두 개로 비교하면 차례로 `CHANGED`, `UNCHANGED`, `UNKNOWN`이 나옵니다. `test_result.md`의 첫 줄은 `# Changes 2026-07-19`로 나올 수 있습니다. 시험 결과라는 것은 tests 폴더에 있다는 점과 baseline · current 줄의 시험 파일 경로로 구분합니다. 다른 값이 나오면 SECTION 18 2단계의 정규화 규칙과 3단계의 상태 정의를 먼저 확인하십시오. W03이 `REMOVED`로 나오면 상태 검사가 비교보다 뒤에 있는 것입니다.

SECTION 19의 `alerts/2026-07-19.md`는 6단계까지 실행한 뒤의 파일이라 아래쪽에 「# 다시 실행」 구역이 함께 있습니다. 다시 실행에서는 W01과 W03이 중복으로 억제되고 `alert_state.md`는 바뀌지 않습니다. SECTION 19를 시작할 때 `monitoring` 폴더에 alerts 폴더나 `alert_state.md`가 이미 있으면 다른 이름으로 옮겨 두십시오. 5단계 첫 실행은 `alert_state.md`가 없어 「대조할 이력 없음」으로 시작하는 것이 정상입니다.

## PART 3 - 실습 폴더 `request-board`

| SECTION | 파일 | 구분 | 어느 단계의 입력인지 | 복사할 위치 |
|---|---|---|---|---|
| 20 | `section-20/contract-memo-01.txt` | 이어 하기 | 1~4단계에서 적는 계약 메모 열한 줄, 5단계 프롬프트의 `[계약 메모 붙여 넣기]` | 붙여 넣기용이라 저장하지 않아도 됩니다 |
| 20 | `section-20/contract-step5.md` | 결과 예시 | 5단계 프롬프트의 출력값(6단계에서 검토해 저장하기 전) | 비교용이라 저장하지 않아도 됩니다 |
| 20 | `section-20/project-contract.md` | 이어 하기 | 6단계에서 계약 상태를 APPROVED로 바꿔 저장하는 계약서, 7단계 프롬프트가 읽는 파일, SECTION 21~24의 판정 기준, SECTION 25의 점검 자료 | `request-board/` |
| 20 | `section-20/CLAUDE.md` | 이어 하기 | 7단계 프롬프트의 출력 파일, `request-board` 폴더를 연결한 모든 대화의 지침 | `request-board/` |
| 20 | `section-20/tests/acceptance.md` | 이어 하기 | 7단계 프롬프트의 출력 파일, SECTION 21~24에서 번호를 바꾸지 않고 쓰는 합격 시험 A1~A6 | `request-board/tests/` |
| 20 | `section-20/contract-review-01.md` | 결과 예시 | [한 걸음 더] 계약서만 읽은 검토자 질문 프롬프트의 출력값 | 비교용이라 저장하지 않아도 됩니다 |
| 20 | `section-20/case-request-scope.md` | 결과 예시 | 사례 「회의 뒤 붙은 요구 다섯 개를 이번 버전과 다음 버전으로 나누기」 프롬프트의 출력값 | 비교용이라 저장하지 않아도 됩니다 |
| 20 | `section-20/case-contract-login-cause.md` · `section-20/case-contract-login-fix.md` · `section-20/case-acceptance-vague-cause.md` · `section-20/case-acceptance-fix.md` | 결과 예시 | 잘못된 결과를 바로잡는 대화 ①(계약)·②(합격 시험)의 원인 출력과 고친 출력값 | 비교용이라 저장하지 않아도 됩니다 |
| 20 | `section-20/prompts.md` | 프롬프트 | SECTION 20의 [프롬프트 입력] 모음 | 복사용이라 저장하지 않아도 됩니다 |
| 21 | `section-21/screen-memo-01.txt` | 이어 하기 | 1~5단계에서 적는 화면 메모, 6단계 프롬프트의 `[screen-memo-01.txt 내용 붙여 넣기]` | 붙여 넣기용이라 저장하지 않아도 됩니다 |
| 21 | `section-21/screen-spec-step6.md` | 결과 예시 | 6단계 프롬프트의 출력 파일(상태 전이표를 더하기 전) | 비교용이라 저장하지 않아도 됩니다 |
| 21 | `section-21/sample-list-data.txt` | 입력 | 7단계 프롬프트의 `[sample-list-data.txt 내용 붙여 넣기]`(세 줄) | 붙여 넣기용이라 저장하지 않아도 됩니다 |
| 21 | `section-21/screen-spec.md` | 이어 하기 | 7단계에서 상태 전이표와 샘플 목록 확인을 더한 화면 명세, SECTION 22 구현의 입력. SECTION 21 실습 중에는 복사하지 말고 비교할 때만 여십시오 | `request-board/` |
| 21 | `section-21/case-table-budget.md` | 결과 예시 | 사례 「다섯 열 표로 그린 비품 대여 목록을 카드형으로 되돌리기」 프롬프트의 출력값 | 비교용이라 저장하지 않아도 됩니다 |
| 21 | `section-21/fix1-cause-screen-spec.md` · `section-21/fix1-screen-spec.md` · `section-21/fix2-cause-screen-spec.md` · `section-21/fix2-screen-spec.md` | 결과 예시 | 잘못된 결과를 바로잡는 대화 ①·②의 고치기 전 파일과 고친 뒤 파일 | 비교용이라 저장하지 않아도 됩니다 |
| 21 | `section-21/prompts.md` | 프롬프트 | SECTION 21의 [프롬프트 입력] 모음 | 복사용이라 저장하지 않아도 됩니다 |
| 22 | `section-22/slice-memo-01.txt` | 이어 하기 | 2단계에서 적는 조각 메모에 사본 규칙을 더한 판. 같은 값이 3~5단계 프롬프트에 이미 들어 있습니다 | 확인용이라 저장하지 않아도 됩니다 |
| 22 | `section-22/slice1-reply.md` · `section-22/slice2-reply.md` · `section-22/slice3-reply.md` | 결과 예시 | 3·4·5단계 프롬프트의 답변 | 비교용이라 저장하지 않아도 됩니다 |
| 22 | `section-22/local-check-draft.md` | 결과 예시 | 5단계에서 처음 만들어진 local-check.md(결과 칸이 빈 판) | 비교용이라 저장하지 않아도 됩니다 |
| 22 | `section-22/request-board/index.html` · `section-22/request-board/styles.css` · `section-22/request-board/app.js` | 이어 하기 | 3~5단계 프롬프트로 만드는 코드 세 파일, SECTION 23·24의 준비물. SECTION 22 실습 중에는 복사하지 말고 비교할 때만 여십시오 | `request-board/`(SECTION 23을 이 파일로 시작할 때는 `request-board-release-1/`) |
| 22 | `section-22/request-board/local-check.md` | 이어 하기 | 6단계에서 사람이 여섯 시험을 모두 PASS로 적은 기록의 예, SECTION 23 1·2단계가 읽는 시험 기록 | `request-board/`(SECTION 23을 이 파일로 시작할 때는 `request-board-release-1/`) |
| 22 | `section-22/case-symptoms.txt` | 입력 | 사례 프롬프트의 `[case-symptoms.txt 내용 붙여 넣기]` | 붙여 넣기용이라 저장하지 않아도 됩니다 |
| 22 | `section-22/case-failure-record.md` | 결과 예시 | 사례 「두 번 등록되고 사라지는 비품 요청을 조각별로 나눠 고치기」 프롬프트의 출력값 | 비교용이라 저장하지 않아도 됩니다 |
| 22 | `section-22/failed-a3/app.js` | 입력 | 잘못된 결과를 바로잡는 대화 ①에서 A3이 실패하는 app.js(상태를 바꾼 뒤 저장하는 부분만 뺀 판) | `request-board-failed-a3/`에 `app.js`라는 이름으로, `section-22/request-board`의 index.html · styles.css와 함께 |
| 22 | `section-22/fix1-cause.md` · `section-22/fix1.md` · `section-22/fix2-cause.md` · `section-22/fix2.md` | 결과 예시 | 잘못된 결과를 바로잡는 대화 ①·②의 원인 출력과 고친 출력값(②의 원인 출력은 기능을 더하지 않은 실행의 답변) | 비교용이라 저장하지 않아도 됩니다 |
| 22 | `section-22/prompts.md` | 프롬프트 | SECTION 22의 [프롬프트 입력] 모음 | 복사용이라 저장하지 않아도 됩니다 |
| 23 | `section-23/release-manifest.txt` | 결과 예시 | 2단계 프롬프트의 출력 파일(배포 전 파일 목록) | 비교용이라 저장하지 않아도 됩니다 |
| 23 | `section-23/release-check-step3.md` | 결과 예시 | 3단계 프롬프트의 출력 파일(배포 점검표의 빈칸 판) | 비교용이라 저장하지 않아도 됩니다 |
| 23 | `section-23/release-check.md` | 이어 하기 | 4~6단계에서 배포와 시험을 마친 뒤 채운 점검표의 예, 7단계 판정 프롬프트가 읽는 기록, SECTION 24의 준비물, SECTION 25의 점검 자료 | `request-board-release-1/`(8단계에서 `request-board/`에도 복사) |
| 23 | `section-23/release-judge.md` | 결과 예시 | 7단계 배포 완료 판정 프롬프트의 출력값 | 비교용이라 저장하지 않아도 됩니다 |
| 23 | `section-23/local-check-not-run.md` | 입력 | [한 걸음 더] 멈춤 시험에서 2단계 프롬프트가 읽는 시험 기록(결과 칸이 빈 판) | `request-board-release-test/`에 `local-check.md`라는 이름으로 |
| 23 | `section-23/result-stop.md` | 결과 예시 | [한 걸음 더] 멈춤 시험에서 목록을 만들지 않고 멈춘 답변 | 비교용이라 저장하지 않아도 됩니다 |
| 23 | `section-23/case-event-rollback.md` | 결과 예시 | 사례 「행사 안내 페이지의 실패 두 건을 캐시와 실제 실패로 나누기」 프롬프트의 출력값 | 비교용이라 저장하지 않아도 됩니다 |
| 23 | `section-23/fix1-cause.md` · `section-23/fix1.md` · `section-23/fix2-cause.md` · `section-23/fix2-check.md` | 결과 예시 | 잘못된 결과를 바로잡는 대화 ①·②의 원인 출력과 고친 출력값(①의 원인 출력은 시험 결과 칸을 비워 둔 실행의 답변) | 비교용이라 저장하지 않아도 됩니다 |
| 23 | `section-23/prompts.md` | 프롬프트 | SECTION 23의 [프롬프트 입력] 모음 | 복사용이라 저장하지 않아도 됩니다 |
| 24 | `section-24/monitor-memo-01.txt` | 이어 하기 | 1~2단계 메모 열한 줄에 공개 주소와 복구 담당 줄을 더한 열두 줄, 4단계 프롬프트의 `[모니터링 메모 붙여 넣기]` | 붙여 넣기용이라 저장하지 않아도 됩니다 |
| 24 | `section-24/samples/page-normal.txt` · `section-24/samples/page-one-missing.txt` · `section-24/samples/access-failure.txt` | 입력 | 3단계에서 넣는 정상 · 주의 · 실패 샘플, 5단계 판정 시험의 입력 | `request-board/samples/` |
| 24 | `section-24/samples-extra/page-with-instruction.txt` | 입력 | [한 걸음 더] 페이지 안의 지시문 시험의 입력(3단계에서 폴더째 복사) | `request-board/samples-extra/` |
| 24 | `section-24/monitor-contract.md` | 이어 하기 | 4단계 프롬프트의 출력 파일, 5단계 판정 규칙, SECTION 25의 점검 자료 | `request-board/` |
| 24 | `section-24/sample-check.md` | 결과 예시 | 5단계 프롬프트의 출력 파일(실습 폴더에서는 `samples/sample-check.md`) | 비교용이라 저장하지 않아도 됩니다 |
| 24 | `section-24/sample-check-extra.md` | 결과 예시 | [한 걸음 더] 프롬프트의 출력 파일(실습 폴더에서는 `samples/sample-check-extra.md`) | 비교용이라 저장하지 않아도 됩니다 |
| 24 | `section-24/case-false-alarm.md` | 결과 예시 | 사례 「화면 제목을 바꾼 다음 날 아침의 장애 알림 판정하기」 프롬프트의 출력값 | 비교용이라 저장하지 않아도 됩니다 |
| 24 | `section-24/monitor-fix1-cause.md` · `section-24/monitor-fix1.md` · `section-24/monitor-fix2-cause.md` · `section-24/monitor-fix2.md` | 결과 예시 | 잘못된 결과를 바로잡는 대화 ①의 원인 출력과 고친 출력값, ②의 고치기 전 monitor-contract.md와 고친 판 | 비교용이라 저장하지 않아도 됩니다 |
| 24 | `section-24/prompts.md` | 프롬프트 | SECTION 24의 [프롬프트 입력] 모음(6단계 예약 지침 포함) | 복사용이라 저장하지 않아도 됩니다 |
| 25 | `section-25/risk-register.md` | 이어 하기 | SECTION 26 검토 패키지의 05번 파일 | `request-board/` |
| 26 | `section-26/failure-log.md` | 입력 | 검토 패키지의 06번 파일 | `review-package-v1/` |
| 26 | `section-26/rollback.md` | 입력 | 검토 패키지의 08번 파일 | `review-package-v1/` |

같은 단계의 결과가 두 판으로 들어 있는 곳이 있습니다. SECTION 20의 `contract-step5.md`는 5단계 출력 그대로이고, `project-contract.md`는 6단계에서 계약 상태 한 줄을 DRAFT에서 APPROVED로 바꿔 저장한 완성본입니다. SECTION 21의 `screen-spec-step6.md`는 6단계 출력이고, `screen-spec.md`는 7단계에서 상태 전이표와 샘플 목록 확인을 더한 완성본입니다. SECTION 22의 `local-check-draft.md`는 5단계에서 처음 만들어진 결과 칸이 빈 기록이고, `request-board/local-check.md`는 브라우저에서 시험한 뒤 사람이 결과 칸을 채운 예시입니다. SECTION 23의 `release-check-step3.md`는 3단계의 빈칸 판이고, `release-check.md`는 배포와 시험을 마친 뒤 채운 기록의 예시입니다. 이 예시는 결과를 표 대신 목록으로 적어 빈칸 판과 칸 모양이 다릅니다. 다음 SECTION으로 이어 갈 때는 완성본을 쓰십시오.

SECTION 22의 `request-board` 폴더에 든 코드 세 파일은 이 책을 만들며 실행해 얻은 코드입니다. 같은 프롬프트라도 실행할 때마다 코드가 달라지므로 내 결과와 다를 수 있습니다. 바로잡는 대화 ①의 `failed-a3/app.js`는 이 폴더의 `app.js`에서 상태를 바꾼 뒤 저장하는 부분만 뺀 판이라 A3이 실패합니다. 내가 만든 index.html과는 맞지 않을 수 있으므로 연습용 index.html · styles.css와 함께 쓰십시오.

SECTION 23의 `local-check-not-run.md`는 SECTION 22의 `local-check-draft.md`와 같은 내용이라 결과 칸이 모두 비어 있습니다. [한 걸음 더] 멈춤 시험에서 이 파일로 2단계 프롬프트를 실행하면 release-manifest.txt가 만들어지지 않는 것이 정상입니다.

SECTION 23의 `release-check.md`에 적힌 공개 주소는 열리지 않는 예시 주소(example.invalid)입니다. 이 기록으로 7단계를 판정하면 첫째 증거가 「없음」, 판정이 「배포 미완료」로 나오는 것이 정상입니다. SECTION 24 6단계의 점검 지침도 연습용 주소로 실행하면 실패가 나옵니다. 직접 배포했다면 확인한 실제 주소와 배포 식별자로 바꿔 적으십시오.

## 실제 업무로 옮길 때

연습 파일로 한 번 끝까지 따라 했다면, 같은 파일 이름을 그대로 두고 내용만 본인 업무 값으로 바꾸십시오. 파일 이름은 단계 사이의 계약이라서, 이름을 유지하면 프롬프트를 다시 쓰지 않아도 됩니다. 한 번에 여러 값을 바꾸지 말고 한 항목씩 바꾼 뒤 결과를 확인하시기 바랍니다.
