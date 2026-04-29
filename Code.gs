// =============================================
// TÀI CHÍNH QUẢNG TRỊ - Google Apps Script (Version 2.0)
// =============================================

// 1. CẬP NHẬT ID SHEET TỪ ẢNH CỦA BẠN
var SHEET_ID = '1ulPVhjDL57VEQ-HnLFyKf3aHL3j637Da6ml9lKqRoPQ'; 
var SHEET_NAME = 'data'; // Lưu ý: Nếu tab ở dưới tên là "Trang tính1" thì hãy đổi lại cho đúng

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.tryLock(10000); // Chờ tối đa 10 giây nếu có nhiều người gửi cùng lúc để tránh ghi đè

  try {
    var data = {};
    if (e.postData && e.postData.contents) {
      try {
        data = JSON.parse(e.postData.contents);
      } catch (err) {
        data = e.parameter || {};
      }
    } else {
      data = e.parameter || {};
    }

    var ss = SpreadsheetApp.openById(SHEET_ID);
    var sheet = ss.getSheetByName(SHEET_NAME) || ss.getSheets()[0];

    // BƯỚC 3: TẠO HEADER (Đã sửa tên cột "Nhu cầu" giống hệt ảnh bạn gửi)
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        'Thời gian', 
        'Họ và tên', 
        'Số điện thoại', 
        'Sản phẩm', 
        'Nhu cầu (triệu)', // Khớp với cột E trong ảnh
        'Ghi chú'
      ]);
      
      var headerRange = sheet.getRange(1, 1, 1, 6);
      headerRange.setFontWeight('bold').setBackground('#16A34A').setFontColor('#FFFFFF');
    }

    // BƯỚC 4: GHI DỮ LIỆU
    // Dùng mảng để đảm bảo dữ liệu vào đúng thứ tự cột A, B, C, D, E, F
    var newRow = [
      data.timestamp ? new Date(data.timestamp) : new Date(), // Cột A
      data.fullName    || '',                                 // Cột B
      data.phone       || '',                                 // Cột C
      data.productType || '',                                 // Cột D
      data.loanAmount  || '',                                 // Cột E (Số tiền/Nhu cầu)
      data.notes       || ''                                  // Cột F
    ];

    sheet.appendRow(newRow);

    return ContentService
      .createTextOutput(JSON.stringify({ status: 'success', message: 'Lưu thành công!' }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock(); // Giải phóng khóa
  }
}

function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({ status: 'running', message: 'API đã sẵn sàng ✅' }))
    .setMimeType(ContentService.MimeType.JSON);
}

// Hàm Test (Bấm Run chọn testDoPost để kiểm tra)
function testDoPost() {
  var fakeEvent = {
    postData: {
      contents: JSON.stringify({
        fullName: 'Nguyễn Văn Test',
        phone: '0901234567',
        productType: 'Vay Tiêu Dùng',
        loanAmount: '100',
        notes: 'Ghi chú kiểm tra'
      })
    }
  };
  doPost(fakeEvent);
}