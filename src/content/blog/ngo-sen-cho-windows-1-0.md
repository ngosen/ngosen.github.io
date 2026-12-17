---
title: "Ngó Sen cho Windows 1.0.0"
description: "Ngó Sen cho Windows dùng chung lõi gõ với Ngó Sen trên Linux, có Cứu chữ, gõ tắt và chuyển mã."
pubDate: 2026-12-17
draft: true
---

Mình phát hành Ngó Sen cho Windows version 1.0.0. Đây là bộ gõ tiếng Việt dùng chung lõi gõ với Ngó Sen trên Linux, có Telex, VNI, VIQR và bàn phím Microsoft. Ngó Sen gõ qua Text Services Framework (TSF), hệ thống bộ gõ có sẵn của Windows. Đây là version thử cho Windows 10 và 11 (64-bit).

## Đổi Anh/Việt và cứu chữ gõ nhầm

Bấm rồi thả `Ctrl+Shift` để chuyển giữa tiếng Anh và tiếng Việt. Bạn cũng có thể click biểu tượng `V` hoặc `E` trên thanh tác vụ. Muốn đổi phím chuyển sang `Alt+Z` hay `Ctrl+Space`, vào trang “Phím” trong cửa sổ cài đặt.

Nếu quên bật tiếng Việt và gõ `tieengs vieetj`, bấm phím chuyển sang tiếng Việt thì Cứu chữ đổi đoạn đó thành `tiếng việt`. Ngó Sen chỉ đổi khi mọi từ đều nhận dấu và cả đoạn không có từ tiếng Anh thông dụng. Gõ `check this` thì chữ giữ nguyên. Nếu muốn lấy lại đoạn vừa gõ, bấm `Esc` trong vòng 5 giây.

Cứu chữ cần đọc lại được chữ trong ô đang gõ, như trong Notepad hoặc ô nhập văn bản trên trang web. Đoạn vừa gõ chỉ được giữ đến lúc bạn click chuột, bấm phím tắt, phím mũi tên hoặc `Enter`. Cứu chữ không chạy trong terminal, trình soạn code như VS Code hay Notepad++, Zalo, app Java, ô mật khẩu, ô số hay thanh địa chỉ. Tính năng này cũng không chạy với VIQR hoặc khi bạn chuyển sang tiếng Việt bằng biểu tượng trên thanh tác vụ.

## Giữ từ tiếng Anh và sửa chữ khi bấm Space

Nếu đang bật tiếng Việt và gõ `issue`, Ngó Sen trả lại đúng `issue` khi bạn bấm `Space`. Ở những ô gõ mà `Backspace` xoá lại được chữ, `Space` còn bỏ phím thừa trong `dduowjcd` để ra `được` và tách `coongty` thành `công ty`.

## Gõ tắt và chuyển mã

Trong trang “Gõ tắt”, bạn có thể đặt chữ tắt cho cụm từ hay dùng rồi bấm `Space` hoặc dấu câu để bung cụm từ. Chữ viết tắt khi chat cũng có sẵn. Chẳng hạn, ở ô gõ mà `Backspace` xoá lại được chữ, gõ `ko` rồi bấm `Space` sẽ ra `không`, còn `dc` ra `được`.

Nếu có đoạn văn dùng `TCVN3` hoặc `VNI Windows`, bạn có thể dán vào trang “Chuyển mã”, chọn bảng mã nguồn rồi sao chép kết quả sang `Unicode`.

## Cài đặt

Tải file `NgoSen-Setup-1.0.0.exe` từ [release v1.0.0 trên GitHub](https://github.com/ngosen/wingosen/releases/tag/v1.0.0). Chạy file từ chính tài khoản bạn dùng để gõ, không cần mở bằng quyền quản trị viên (Windows có thể hỏi quyền khi cài phần dùng chung cho máy). Nếu máy chưa có tiếng Việt trong danh sách ngôn ngữ, hãy khởi động lại Windows, hoặc đăng xuất rồi đăng nhập lại, một lần sau khi cài. Xem thêm [hướng dẫn cài đặt Ngó Sen cho Windows](/ngo-sen-cho-windows/cai-dat/).

## Báo lỗi

Nếu gặp lỗi khi cài hoặc khi gõ, bạn có thể mở issue ở [repo Ngó Sen cho Windows](https://github.com/ngosen/wingosen/issues).
