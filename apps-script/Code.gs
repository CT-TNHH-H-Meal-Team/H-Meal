// Dán vào Google Sheets: Tiện ích mở rộng > Apps Script.
function doPost(e) {
  var o = JSON.parse(e.postData.contents);
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName("Đơn hàng") || ss.insertSheet("Đơn hàng");
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(["Thời gian", "Mã đơn", "Họ tên", "SĐT", "Địa chỉ", "Sản phẩm", "Tổng tiền", "Thanh toán", "Email"]);
  }
  var items = o.items.map(function (i) { return i.name + " x" + i.qty; }).join(", ");
  sheet.appendRow([
    o.createdAt, o.code, o.customer.name, "'" + o.customer.phone, o.customer.address,
    items, o.total, o.payment === "qr" ? "Chuyển khoản QR" : "Thanh toán khi nhận", o.email
  ]);
  return ContentService.createTextOutput("ok");
}
