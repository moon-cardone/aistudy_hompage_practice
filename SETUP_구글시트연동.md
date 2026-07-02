# 구글시트 연동 설정 가이드

`main.html`의 신청 폼(Join the Waitlist)에 입력한 내용을 구글시트에 자동 저장하는 방법입니다.
서버나 비용 없이, 구글 계정만 있으면 됩니다.

---

## 1단계 — 구글시트 만들기

1. https://sheets.google.com 접속 → **빈 스프레드시트** 새로 만들기
2. 시트 이름을 알아보기 쉽게 바꿔도 됩니다 (예: `NEURAL LEARN 신청`)
   - 첫 줄 헤더는 직접 안 만들어도 됩니다. 스크립트가 자동으로 추가합니다.

## 2단계 — Apps Script 코드 붙여넣기

1. 시트 상단 메뉴에서 **확장 프로그램(Extensions) → Apps Script** 클릭
2. 열린 편집기의 기존 코드(`function myFunction() {}`)를 **전부 지우기**
3. 같은 폴더의 **`apps-script.gs`** 파일 내용을 **전부 복사**해서 붙여넣기
4. 상단 💾(저장) 아이콘 클릭

## 3단계 — 웹앱으로 배포하기

1. 편집기 오른쪽 위 **배포(Deploy) → 새 배포(New deployment)** 클릭
2. 톱니바퀴(⚙️) 아이콘 → **웹 앱(Web app)** 선택
3. 설정값:
   - **설명**: 아무거나 (예: `neural learn form`)
   - **다음 사용자로 실행(Execute as)**: **나(Me)**
   - **액세스 권한이 있는 사용자(Who has access)**: **모든 사용자(Anyone)**  ← 꼭 이걸로!
4. **배포(Deploy)** 클릭
5. 처음엔 권한 승인 창이 뜹니다:
   - **액세스 승인** → 본인 구글 계정 선택
   - "Google에서 확인하지 않은 앱" 경고 → **고급(Advanced)** → **(안전하지 않음으로 이동)** 클릭 → **허용**
   - (이건 본인이 만든 스크립트라서 안전합니다)
6. 배포 완료 후 나오는 **웹 앱 URL**을 복사합니다.
   - `https://script.google.com/macros/s/......../exec` 형태입니다.

## 4단계 — main.html에 URL 넣기

1. `main.html` 파일을 엽니다.
2. 아래 줄을 찾습니다 (스크립트 하단, 350줄 부근):
   ```js
   const GAS_URL = 'YOUR_APPS_SCRIPT_WEB_APP_URL';
   ```
3. `YOUR_APPS_SCRIPT_WEB_APP_URL` 부분을 방금 복사한 웹 앱 URL로 교체합니다:
   ```js
   const GAS_URL = 'https://script.google.com/macros/s/AKfy..../exec';
   ```
4. 저장합니다.

## 5단계 — 테스트

1. `main.html`을 브라우저로 엽니다.
2. **GET STARTED** 버튼을 누르면 신청 폼으로 이동합니다.
3. 이름·이메일을 입력하고 **SUBMIT REQUEST** 클릭.
4. `// SUCCESS: 신청이 접수되었습니다.` 메시지가 뜨면 성공.
5. 구글시트로 돌아가 보면 `Enrollments` 시트에 새 줄이 추가되어 있습니다.

---

## 자주 묻는 것

**Q. 폼 항목을 추가/변경하고 싶어요.**
- `main.html`의 폼 `<input>`을 추가하고, JS의 `data = { ... }` 객체에 필드를 넣으세요.
- `apps-script.gs`의 `appendRow([...])`와 헤더 행에도 같은 항목을 추가하면 됩니다.

**Q. 코드를 고쳤는데 반영이 안 돼요.**
- Apps Script를 수정했다면 **배포 → 배포 관리 → 편집(연필) → 새 버전 → 배포**로 다시 배포해야 합니다.
  (URL은 그대로 유지됩니다.)

**Q. `// ERROR: Apps Script URL이 설정되지 않았습니다.` 가 떠요.**
- 4단계에서 `GAS_URL`을 실제 URL로 바꾸지 않은 경우입니다.

**Q. 저장은 되는데 성공 메시지가 안 떠요.**
- `no-cors` 방식이라 응답 내용을 읽지 못해도 저장은 정상 동작합니다. 시트에 데이터가 쌓이면 정상입니다.
