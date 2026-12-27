---
title: "Ngó Sen cho Windows 1.0.0"
description: "Version đầu tiên của Ngó Sen cho Windows dùng chung lõi gõ với Ngó Sen trên Linux, có sửa chữ gõ sai, gõ tắt và chuyển mã."
pubDate: 2026-12-17
updatedDate: 2026-12-27
outdated: "Bài viết về version 1.0.0. Ở version 1.8.1, mục “Gõ chữ › Cách chuyển Anh/Việt” có ba lựa chọn gồm “Theo Windows”, “Kiểu UniKey” và “Chỉ Ngó Sen”. Cài mới dùng “Theo Windows” và giữ phím của Windows, mặc định là Win+Space và Alt+Shift. Bạn có thể chọn Ctrl+Shift, Alt+Z hoặc phím khác trong trang “Gõ chữ”. Mục “Kiểu gõ” cho chọn Telex, VNI hoặc Telex + VNI. “Sửa chữ gõ sai” nằm ở trang “Gõ chữ” và “Bung chữ viết tắt khi chat” nằm ở trang “Gõ nhanh”. Cả hai tắt sẵn khi cài mới. Nếu cài mới hoặc cập nhật, hãy tải version mới nhất."
outdatedLink:
  href: /ngo-sen-cho-windows/ban-phat-hanh/
  label: Các version của Ngó Sen cho Windows
draft: false
---

Mình phát hành Ngó Sen cho Windows version 1.0.0. Bộ gõ dùng chung lõi gõ với Ngó Sen trên Linux và đưa chữ vào app qua Text Services Framework (TSF) có sẵn của Windows. Đây là version thử cho Windows 10 từ version 1903 và Windows 11 (x64).

## Đổi Anh/Việt bằng phím của Windows

Ngó Sen luôn gõ tiếng Việt. Khi cần gõ tiếng Anh, bạn chuyển sang bàn phím tiếng Anh (ENG) của Windows. Trình cài đặt đặt `Ctrl+Shift` làm phím đổi ngôn ngữ của Windows và trình gỡ trả lại thiết lập trước đó. Bạn cũng có thể chọn bàn phím bằng `Win+Space` hoặc click biểu tượng `V`/`E` cạnh đồng hồ.

Menu ở khay hệ thống hoặc thanh ngôn ngữ có “Kiểu gõ”, “Bảng mã”, “Gõ tắt” và “Cài đặt…”. Telex là kiểu gõ mặc định. Có thêm VNI, VIQR, Telex + VNI, Telex + VNI + VIQR và bàn phím Microsoft.

## Giữ từ tiếng Anh và sửa chữ khi bấm Space

Gõ `issue` bằng Telex rồi bấm `Space`, Ngó Sen trả lại đúng chữ `issue`. Ở ô gõ mà `Backspace` có thể lấy lại chữ, dấu cách còn bỏ phím thừa trong `dduowjcd` để ra `được` và tách `coongty` thành `công ty`.

Trong trang “Đoán chữ”, “Sửa chữ gõ sai” bật sẵn. Gõ `xem phmi` rồi bấm `Space` thì ra `xem phim`. “Đoán dấu” tắt sẵn vì có thể đổi cả chữ bạn cố ý gõ không dấu. Khi bật, `toi di hoc` có thể thành `toi đi học`. Bấm `Backspace` ngay sau dấu cách để lấy lại chữ vừa gõ. Đoán chữ không chạy trong Word, PowerPoint, terminal (kể cả terminal trong VS Code), Zalo, app Java và một số app khác.

## Gõ tắt và chuyển mã

Trong trang “Gõ tắt”, bạn có thể đặt `vn` thành `Việt Nam`, rồi gõ `vn` và bấm `Space` để bung cụm từ. Gõ tắt không chạy trong ô tìm kiếm của Start và các app chạy cách ly (app-container). Chữ viết tắt khi chat bật sẵn. Ở ô gõ mà `Backspace` có thể lấy lại chữ, `ko` thành `không` và `dc` thành `được` khi bấm dấu cách.

Nếu cần gõ vào tài liệu dùng phông `.VnTime` hoặc `VNI-Times`, chọn TCVN3 (ABC) hoặc VNI Windows trong menu “Bảng mã”. Muốn đổi chữ có sẵn sang Unicode, dán đoạn chữ vào trang “Chuyển mã”, chọn bảng mã nguồn rồi sao chép kết quả.

## Cài đặt

Tải file `NgoSen-Setup-1.0.0.exe` từ [release v1.0.0 trên GitHub](https://github.com/ngosen/wingosen/releases/tag/v1.0.0) và mở từ tài khoản Windows bạn dùng để gõ. File cài chưa có chữ ký số. Nếu SmartScreen hiện cảnh báo, chọn “Thông tin thêm” rồi “Vẫn chạy”. Windows hỏi quyền quản trị viên để cài phần dùng chung cho máy.

Nếu máy chưa từng có tiếng Việt trong danh sách ngôn ngữ, hãy đăng xuất rồi đăng nhập lại hoặc khởi động lại một lần sau khi cài. Xem [cách cài và gỡ Ngó Sen cho Windows](/ngo-sen-cho-windows/cai-dat/).

## Báo lỗi

Nếu gặp lỗi, gửi các phím bạn đã gõ và kết quả bạn thấy qua [mẫu báo lỗi trên GitHub](https://github.com/ngosen/wingosen/issues/new/choose).
