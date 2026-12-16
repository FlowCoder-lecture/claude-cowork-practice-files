[실패 기록]

**증상 1**
- 증상: 「A4 용지 2상자 / 도현 / 대기」를 등록 버튼으로 한 번 등록했는데 같은 줄이 두 개 생김.
- 관련 조각: 등록
- 원인 후보: `setupForm();`이 두 번 호출됩니다. 처음 호출 뒤에, "상태 변경 조각을 붙일 때 추가한 줄" 주석 아래에서 `setupForm();`과 `setupList();`를 다시 호출합니다. 그 결과 `form.addEventListener("submit", (event) => addRequest(event))`가 두 번 붙습니다. 제출 한 번에 `addRequest`가 두 번 실행되고, `requests.unshift({ id: createId(), ... })`도 두 번 실행됩니다. `createId()`는 호출할 때마다 새 id를 만듭니다. 그래서 같은 내용인데 id가 다른 줄이 두 개 생깁니다.
- 수정할 파일과 부분: `app.js`의 맨 아래 초기화 구간입니다. `setupForm()`이 한 번만 호출되도록 중복 호출을 정리합니다. `setupList()` 호출은 남겨야 합니다.
- 건드리지 않을 부분: `addRequest` 본문, `setupList`, `changeStatus`, `createId`, `saveRequests`, `loadRequests`.
- 고친 뒤 다시 할 시험:
  1. 시험 전에 localStorage의 `supply-board-v1`을 지웁니다. 지우지 않으면 이전 시험에서 저장된 중복 줄이 남아 결과가 섞입니다.
  2. 같은 내용(A4 용지 2상자 / 도현 / 대기)을 등록 버튼으로 한 번 등록해서 줄이 한 개만 생기는지 봅니다.
  3. 제목을 비운 채 등록해서 안내 문구가 한 번만 나오는지 봅니다.
  4. 상태 변경 select가 여전히 동작하는지 봅니다.

**증상 2**
- 증상: 요청 두 건 등록 → 첫 요청의 줄 하나를 「완료」로 변경 → 한 건 더 등록 → 새로 고침하면 처음 두 요청과 「완료」는 남고, 마지막 요청은 두 줄 모두 사라짐.
- 관련 조각: 저장 복원. 불러오기는 정상이고, 등록 시점에 저장이 빠져 있습니다. 수정 위치는 등록 쪽 코드입니다.
- 원인 후보: `addRequest` 안에 `saveRequests()` 호출이 없습니다. `requests.unshift(...); render(); message.textContent = ...`에서 끝납니다. 저장은 `changeStatus`의 `item.status = event.target.value; saveRequests();`에서만 일어납니다.
  - 시험 순서와 맞춰 보면 이렇습니다. 처음 두 요청은 등록 때 저장되지 않았습니다. 「완료」 변경 때 `saveRequests()`가 `requests` 전체를 저장하면서 함께 저장됐습니다. 마지막 요청은 그 뒤에 등록돼서 저장되지 않았고, 새로 고침 때 사라졌습니다.
  - `loadRequests()`는 저장된 항목을 정상 복원했습니다. 그래서 불러오기 쪽 문제로 보이지 않습니다.
- 수정할 파일과 부분: `app.js`의 `addRequest`에서 `requests.unshift(...)` 뒤, `render()` 앞이나 뒤에 `saveRequests()`를 한 번 호출합니다.
- 건드리지 않을 부분: `saveRequests`와 `loadRequests` 본문, 저장 키 `"supply-board-v1"`, `changeStatus`, 그리고 증상 1에서 고치는 초기화 구간입니다.
- 고친 뒤 다시 할 시험:
  1. 증상 1을 먼저 고치고, localStorage를 비운 상태에서 시작합니다.
  2. 요청 두 건을 등록하고, 상태를 바꾸지 않은 채 새로 고쳐서 두 건이 남는지 봅니다.
  3. 원래 순서대로 다시 합니다. 두 건 등록 → 한 건을 「완료」로 변경 → 한 건 더 등록 → 새로 고침. 세 건과 「완료」 상태가 모두 남아야 합니다.
  4. 저장 직후 `localStorage.getItem("supply-board-v1")`로 마지막 요청이 들어 있는지 직접 확인합니다.

**[확인 필요]**
- `render()`의 내용이 일부에 없습니다. 목록 항목에 `data-id`가 붙는지, 상태 select가 어떻게 그려지는지 알 수 없습니다. 그래서 `changeStatus`의 `event.target.dataset.id`가 항상 올바른 항목을 찾는지는 확인할 수 없습니다.
- `changeStatus`는 `find` 결과가 없을 때를 처리하지 않습니다. 이 메모의 증상과는 관계없어서 원인으로 쓰지 않았습니다.
- 메모에는 Chrome이라고만 적혀 있습니다. 시험 시작 때 localStorage가 비어 있었는지 알 수 없습니다. 증상 2의 설명은 시작 상태가 비어 있었다는 가정에 기댑니다.
- HTML(`#request-form`, `#request-list`, `#form-message`)은 일부에 없어서 확인하지 못했습니다.
