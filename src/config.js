// Cấu hình. Để trống mục nào thì tính năng đó tự tắt, trang vẫn chạy bình thường.
// Hướng dẫn điền xem file README.md.
export const CONFIG = {
  // 1) Nhận đơn qua Google Sheets: dán link "Web app" của Apps Script
  SHEET_URL: "https://script.google.com/macros/s/AKfycby3d1OSIbfdlAF7v8CQMFoPyTu4TZbzYI3gdOmRCgJqMDa8miKSLqI-W3o6VKKaP6z5/exec",

  // 1b) Nhận email thông báo đơn mới qua EmailJS (lấy 3 giá trị ở emailjs.com, xem README)
  EMAIL: {
    to: "dauvanhao210304@gmail.com",
    serviceId: "service_izrh587",
    templateId: "template_h7ur4fc",
    publicKey: "OT_pIWKyC9qunQLU5"
  },

  // 2) Thanh toán chuyển khoản QR (VietQR)
  BANK: {
    bankId: "970422", // MB Bank (mã BIN 970422)
    accountNo: "0335560304",
    accountName: "DAU VAN HAO"
  },

  // 3) Đăng nhập Google + lưu thông tin khách (Firebase)
  FIREBASE: {
    apiKey: "AIzaSyBSxOSA_doQSu6tktBRowfBcxn06CPdaVI",
    authDomain: "h-meal-1f27a.firebaseapp.com",
    projectId: "h-meal-1f27a",
    appId: "1:596185376258:web:c98d6d7175a5b0dcace91b"
  }
};
