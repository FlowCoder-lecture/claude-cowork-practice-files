**1. 실제 파일 이름** (방금 다시 조회한 결과)
```
index.html
Styles.css
app.js
CLAUDE.md
project-contract.md
screen-spec.md
local-check.md
tests/acceptance.md
```

**2. index.html이 부르는 이름** (원문 그대로)
- 7행: `<link rel="stylesheet" href="styles.css">`
- 51행: `<script src="app.js"></script>`

**3. 한 글자씩 비교**

| 부르는 이름 | 실제 파일 | 결과 |
|---|---|---|
| `styles.css` | `Styles.css` | **다름**: 첫 글자가 소문자 `s`와 대문자 `S`입니다. 나머지 `tyles.css`는 같습니다. |
| `app.js` | `app.js` | 같음 |

다른 곳은 `styles.css`의 첫 글자 하나입니다.

**4. 사람이 할 일**
- **지금 바로:** 공개 주소를 직전 정상 버전 **deploy-001**로 되돌려 주세요. 되돌리기는 사람이 호스팅 화면에서 직접 해야 합니다. 저는 배포 권한이 없고 CLAUDE.md상 승인도 필요합니다.
- **그다음, 바꿀 파일 이름 하나:** `Styles.css` → `styles.css`
  - 이 Mac은 대소문자를 구분하지 않아서 한 번에 바꾸면 이름이 안 바뀔 수 있습니다. `mv Styles.css tmp.css && mv tmp.css styles.css`처럼 임시 이름을 거치세요.
  - 이름을 바꾼 뒤 재배포하고 A1과 실패했던 시험을 다시 실행하세요. 이 절차는 계약서의 복구 규칙에 나옵니다.

**내 컴퓨터에서는 멀쩡했던 이유**
- macOS의 기본 디스크 설정은 파일 이름의 대소문자를 구분하지 않습니다. 브라우저가 `styles.css`를 요청해도 `Styles.css`가 열려서 CSS가 정상 적용됩니다.
- 공개 서버는 대소문자를 구분하는 것으로 보입니다. 이 경우 `styles.css`라는 파일이 없다고 판단해 404를 돌려주고, 브라우저는 CSS 없이 HTML만 그립니다. 그래서 글자만 보입니다.
- 공개 서버가 실제로 404를 돌려줬는지는 확인하지 못했습니다. 브라우저 개발자 도구의 Network 탭에서 `styles.css`가 404인지 보면 확정할 수 있습니다.
- 제가 앞서 한 `styles.css` 쓰기는 이 Mac에서 `Styles.css`를 덮어쓰기만 했습니다. 내용은 원본과 같게 저장했고, 파일 이름은 바뀌지 않았습니다. 이 요청 이후로는 어떤 파일도 고치지 않았습니다.
