/**
 * NEURAL LEARN - 신청 폼을 구글시트에 저장하는 Apps Script
 *
 * 사용법은 같은 폴더의 SETUP_구글시트연동.md 파일을 참고하세요.
 */

// 데이터를 저장할 시트 이름 (없으면 자동 생성됨)
var SHEET_NAME = 'Enrollments';

/**
 * 웹앱으로 POST 요청이 들어오면 실행됩니다.
 * main.html의 폼에서 보낸 데이터를 시트 한 줄로 추가합니다.
 */
function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(30000); // 동시 요청 충돌 방지

  try {
    var data = JSON.parse(e.postData.contents);

    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName(SHEET_NAME);

    // 시트가 없으면 만들고 헤더 추가
    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME);
      sheet.appendRow(['Timestamp', 'Name', 'Email', 'Message']);
    }

    sheet.appendRow([
      new Date(),
      data.name || '',
      data.email || '',
      data.message || ''
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ result: 'success' }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ result: 'error', message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);

  } finally {
    lock.releaseLock();
  }
}

/**
 * 브라우저에서 웹앱 URL을 열었을 때 동작 확인용 (선택)
 */
function doGet() {
  return ContentService
    .createTextOutput('NEURAL LEARN endpoint is running.')
    .setMimeType(ContentService.MimeType.TEXT);
}
