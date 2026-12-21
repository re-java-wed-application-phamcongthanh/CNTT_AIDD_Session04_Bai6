# Lời giao cho từng bước

Họ tên: Phạm Công Thành
Lớp: CNTT

Mỗi bước một khung bốn phần, nhỏ hơn khung tổng ở `THIET_KE.md`. Khung bước sau phải nói rõ bước trước đã xong những gì (đó là phần Bối cảnh của nó). Tiêu chí mỗi bước 3 đến 6 gạch. Commit khung của bước **trước khi giao** (`Yêu cầu bước K`); đã commit thì không sửa khối `text` đó nữa, câu sửa gửi thêm cho agent thì ghi vào nhật ký.

## Bước 1

```text
Mục tiêu: Thêm tùy chọn `--han <YYYY-MM-DD>` ở cuối lệnh `add` trong `todo.js` để lưu hạn của việc vào `todos.json`.
Bối cảnh: `todo.js` ở thư mục gốc hiện có ba lệnh `add`, `list`, `done`, lưu dữ liệu trong `todos.json` (`{ nextId, tasks }`). Hiện tại `add` nhận mọi tham số sau `add` làm tên việc, chưa tách `--han`.
Ràng buộc: Chỉ sửa `todo.js`. Không cài gói npm ngoài. Giữ nguyên `list` và `done`. Nếu không có `--han` thì hành vi, câu in ra và object lưu trong `todos.json` giữ y như cũ (không thêm trường `due`). Ngày sau `--han` phải đúng dạng `YYYY-MM-DD` và có thật trên lịch; tên việc trước `--han` không được rỗng.
Tiêu chí hoàn thành:
- `node todo.js add Đặt phòng họp --han 2026-12-20` in `Đã thêm #1: Đặt phòng họp (hạn 2026-12-20)` và lưu `due: "2026-12-20"` trong `todos.json`.
- `node todo.js add Gửi lịch demo --han 2026-12-21` in `Đã thêm #2: Gửi lịch demo (hạn 2026-12-21)` khi tên có nhiều từ không cần dấu nháy.
- `node todo.js add Việc thường` in `Đã thêm #3: Việc thường` và object lưu không có khóa `due`.
- `node todo.js add A --han 2026-02-30` in một dòng lỗi ra stderr, thoát mã 1 và giữ nguyên `todos.json`.
- `node todo.js add A --han` in một dòng lỗi ra stderr, thoát mã 1 và giữ nguyên `todos.json`.
```

## Bước 2

```text
Mục tiêu: ...
Bối cảnh: ...
Ràng buộc: ...
Tiêu chí hoàn thành:
- ...
```

## Bước 3

```text
Mục tiêu: ...
Bối cảnh: ...
Ràng buộc: ...
Tiêu chí hoàn thành:
- ...
```
